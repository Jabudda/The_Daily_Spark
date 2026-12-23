/* ==========================================================================
   THE DAILY SPARK - date rules
   --------------------------------------------------------------------------
   This file answers one question: "Given today's date, what should the
   site show?" It does not touch the page itself (js/app.js does that), so
   every function here can be tested on its own.

   The rules, in order:
     1. If today IS a holiday, show that holiday.
     2. If a holiday is within the countdown window (7 days by default),
        show that holiday with a countdown. The nearest one wins.
     3. Otherwise show the current season.

   All dates use the visitor's own clock and time zone.
   ========================================================================== */

(function () {
  "use strict";

  var WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MS_PER_DAY = 24 * 60 * 60 * 1000;

  /* ------------------------------------------------------------------------
     Small date helpers
     ------------------------------------------------------------------------ */

  /* Build a date at midnight, local time. Months are 1-12 here (not 0-11).
     Day 0 means "the last day of the month before", which is handy for
     finding the end of a month. */
  function makeDate(year, month, day) {
    var date = new Date(0);
    date.setFullYear(year, month - 1, day);
    date.setHours(0, 0, 0, 0);
    return date;
  }

  /* Remove the time of day, leaving just the calendar date. */
  function startOfDay(date) {
    return makeDate(date.getFullYear(), date.getMonth() + 1, date.getDate());
  }

  /* Whole days from one date to another. Counting with UTC keeps the answer
     correct across daylight-saving changes, when a day is 23 or 25 hours. */
  function daysBetween(from, to) {
    var start = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
    var end = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate());
    return Math.round((end - start) / MS_PER_DAY);
  }

  /* A date as text, like "2026-12-23". Used to tell one day from the next. */
  function dateKey(date) {
    var month = String(date.getMonth() + 1).padStart(2, "0");
    var day = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + month + "-" + day;
  }

  /* A steadily rising number for each calendar day (days since Jan 1, 2000). */
  function dayNumber(date) {
    return daysBetween(makeDate(2000, 1, 1), date);
  }

  /* ------------------------------------------------------------------------
     Working out when a holiday falls
     ------------------------------------------------------------------------ */

  /* Turn a "when" rule from js/content.js into a real date in a given year.

       { month: 12, day: 25 }                         -> December 25
       { month: 11, weekday: "Thursday", which: 4 }   -> 4th Thursday of November
       { month: 5,  weekday: "Monday", which: "last" } -> last Monday of May
  */
  function resolveDate(when, year) {
    // A fixed date: nothing to calculate.
    if (typeof when.day === "number") {
      return makeDate(year, when.month, when.day);
    }

    var wanted = WEEKDAYS.indexOf(when.weekday);
    if (wanted === -1) {
      throw new Error("Unknown weekday in content.js: " + when.weekday);
    }

    // "last": start at the final day of the month and step back.
    if (when.which === "last") {
      var lastDay = makeDate(year, when.month + 1, 0); // day 0 = last day of the month before
      var stepBack = (lastDay.getDay() - wanted + 7) % 7;
      return makeDate(year, when.month, lastDay.getDate() - stepBack);
    }

    // 1st, 2nd, 3rd, 4th: find the first matching weekday, then add weeks.
    var firstOfMonth = makeDate(year, when.month, 1);
    var stepForward = (wanted - firstOfMonth.getDay() + 7) % 7;
    return makeDate(year, when.month, 1 + stepForward + (when.which - 1) * 7);
  }

  /* The next time a holiday happens, counting today.
     If this year's date has already passed, it looks at next year. This is
     what makes the days around New Year work: on December 28, New Year's
     Day is 4 days away even though it belongs to a different year. */
  function nextOccurrence(when, today) {
    var date = resolveDate(when, today.getFullYear());
    if (daysBetween(today, date) < 0) {
      date = resolveDate(when, today.getFullYear() + 1);
    }
    return { date: date, daysAway: daysBetween(today, date) };
  }

  /* Every holiday with its next date, soonest first. */
  function upcomingHolidays(holidays, today) {
    return holidays
      .map(function (holiday, index) {
        var next = nextOccurrence(holiday.when, today);
        return { holiday: holiday, date: next.date, daysAway: next.daysAway, order: index };
      })
      .sort(function (a, b) {
        // Soonest first. If two fall on the same day, keep the list order.
        return a.daysAway - b.daysAway || a.order - b.order;
      });
  }

  /* ------------------------------------------------------------------------
     Working out the season
     ------------------------------------------------------------------------ */

  /* The season is whichever one started most recently. In early January no
     season has started yet this year, so the answer is the one that began
     latest last year (winter). */
  function findSeason(seasons, today) {
    var year = today.getFullYear();
    var best = null;
    var bestStart = null;

    // Check last year's start dates as well as this year's.
    [year - 1, year].forEach(function (startYear) {
      seasons.forEach(function (season) {
        var start = makeDate(startYear, season.starts.month, season.starts.day);
        var hasStarted = daysBetween(start, today) >= 0;
        if (hasStarted && (bestStart === null || daysBetween(bestStart, start) > 0)) {
          best = season;
          bestStart = start;
        }
      });
    });

    return best;
  }

  /* ------------------------------------------------------------------------
     The main decision: which theme shows today?
     ------------------------------------------------------------------------
     Returns an object describing the choice:
       kind      "holiday" or "season"
       theme     the matching block from js/content.js
       daysAway  0 on the holiday itself, 1-7 during the countdown
       date      the holiday's date (holidays only)
  */
  function pickTheme(content, today) {
    var windowDays = content.settings.countdownDays;
    var nearest = upcomingHolidays(content.holidays, today)[0];

    if (nearest && nearest.daysAway <= windowDays) {
      return {
        kind: "holiday",
        theme: nearest.holiday,
        daysAway: nearest.daysAway,
        date: nearest.date
      };
    }

    return {
      kind: "season",
      theme: findSeason(content.seasons, today),
      daysAway: null,
      date: null
    };
  }

  /* ------------------------------------------------------------------------
     Choosing the quote of the day
     ------------------------------------------------------------------------
     The quote must be the same all day and the same for every visitor, so
     it cannot be random. Instead the list is shuffled in an order that
     depends only on a "seed" word, and today's date picks a position.
     ------------------------------------------------------------------------ */

  /* Shuffle a list the same way every time for the same seed. */
  function seededShuffle(list, seed) {
    // Turn the seed text into a starting number.
    var state = 2166136261;
    for (var i = 0; i < seed.length; i++) {
      state ^= seed.charCodeAt(i);
      state = Math.imul(state, 16777619);
    }

    // A tiny repeatable random-number maker ("mulberry32").
    function nextRandom() {
      state = (state + 0x6d2b79f5) | 0;
      var t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    // Standard shuffle, working from the end of the list to the start.
    var result = list.slice();
    for (var j = result.length - 1; j > 0; j--) {
      var k = Math.floor(nextRandom() * (j + 1));
      var held = result[j];
      result[j] = result[k];
      result[k] = held;
    }
    return result;
  }

  /* Spread the items of one list evenly through another.
     blend([A, B, C, D, E, F], [x, y]) gives [A, B, x, C, D, E, y, F]-style
     spacing: the second list's items are never bunched together. */
  function blend(mainList, sprinkled) {
    var total = mainList.length + sprinkled.length;
    var result = [];
    var usedMain = 0;
    var usedSprinkled = 0;

    for (var slot = 0; slot < total; slot++) {
      // How many sprinkled items should have appeared by the end of this slot?
      var due = Math.floor(((slot + 1) * sprinkled.length) / total);
      if (due > usedSprinkled) {
        result.push(sprinkled[usedSprinkled++]);
      } else {
        result.push(mainList[usedMain++]);
      }
    }
    return result;
  }

  /* Pick today's quote.

     Holidays: only that holiday's quotes are used. Each day of the countdown
     takes the next quote in the shuffled list, so with 8 quotes and an 8-day
     run (7 days of countdown plus the day itself) nothing repeats.

     Seasons: the year-round quotes are put in one fixed scrambled order, and
     the season's own quotes are spread evenly among them. The site then
     steps through that combined list one day at a time and starts over at
     the end. With about 50 quotes in the mix, a quote will not come back
     for about seven weeks, even when one season hands over to the next. */
  function pickDailyQuote(content, choice, today) {
    var theme = choice.theme;

    if (choice.kind === "holiday") {
      var holidayQuotes = seededShuffle(theme.quotes, theme.id + "-" + choice.date.getFullYear());
      var position = content.settings.countdownDays - choice.daysAway;
      return holidayQuotes[position % holidayQuotes.length];
    }

    var general = seededShuffle(content.yearRound.quotes, "year-round");
    var seasonal = seededShuffle(theme.quotes, theme.id);
    var pool = blend(general, seasonal);
    return pool[dayNumber(today) % pool.length];
  }

  /* Does a "when" rule with a fixed date match today? (Used for Festivus.) */
  function isSameMonthAndDay(when, today) {
    return today.getMonth() + 1 === when.month && today.getDate() === when.day;
  }

  /* Share these functions with js/app.js. */
  window.SparkDates = {
    makeDate: makeDate,
    startOfDay: startOfDay,
    daysBetween: daysBetween,
    dateKey: dateKey,
    dayNumber: dayNumber,
    resolveDate: resolveDate,
    nextOccurrence: nextOccurrence,
    upcomingHolidays: upcomingHolidays,
    findSeason: findSeason,
    pickTheme: pickTheme,
    seededShuffle: seededShuffle,
    pickDailyQuote: pickDailyQuote,
    isSameMonthAndDay: isSameMonthAndDay
  };
})();
