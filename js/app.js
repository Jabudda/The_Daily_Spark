/* ==========================================================================
   THE DAILY SPARK - page behavior
   --------------------------------------------------------------------------
   This file puts the right words on the page and makes the buttons work.

     - The words come from js/content.js
     - The date decisions come from js/dates.js

   Contents
     1. Setup and small helpers
     2. Which day is it? (including the ?date= preview)
     3. Theme: colors, emoji, floating accents
     4. Welcome section
     5. Daily Spark and "Another Spark"
     6. Seasonal Surprise
     7. On the Horizon
     8. Copy buttons
     9. Light/dark mode and motion
    10. Festivus Easter egg
    11. Start everything, and refresh at midnight
   ========================================================================== */

(function () {
  "use strict";

  /* ========================================================================
     1. SETUP AND SMALL HELPERS
     ======================================================================== */

  var content = window.SPARK_CONTENT;
  var dates = window.SparkDates;
  var root = document.documentElement;

  /* Shorthand for "find the element with this id". */
  function byId(id) {
    return document.getElementById(id);
  }

  /* If js/content.js has a typo, it fails to load. Say so plainly instead of
     leaving a blank page. */
  if (!content || !dates) {
    byId("daily-quote").textContent =
      "The Daily Spark couldn't load its content. Check js/content.js for a missing comma or quotation mark.";
    return;
  }

  /* Everything the page needs to remember while it is open. */
  var state = {
    today: null,        // the date being shown
    todayKey: "",       // that date as text, e.g. "2026-12-23"
    isPreview: false,   // true when ?date= is in the address
    choice: null,       // the theme decision from dates.pickTheme()
    dailyQuote: "",
    bonusQueue: [],     // quotes waiting for "Another Spark"
    surpriseQueue: [],  // items waiting for "Surprise Me"
    festivusQueues: {}
  };

  /* Saved settings live in the visitor's own browser and nowhere else.
     (They are read back by the small script at the top of index.html.) */
  function saveSetting(name, value) {
    try {
      window.localStorage.setItem(name, value);
    } catch (error) {
      /* Storage can be switched off. The site still works; the choice
         simply won't be remembered. */
    }
  }

  /* Mix a list into a random order (a new order every time). */
  function shuffle(list) {
    var result = list.slice();
    for (var i = result.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var held = result[i];
      result[i] = result[j];
      result[j] = held;
    }
    return result;
  }

  /* Swap plain typewriter quotes for curly ones: "this" displays as “this”,
     and apostrophes curl too. You can type ordinary quotes in content.js
     and still get tidy typography on the page. */
  function tidyQuotes(text) {
    return String(text)
      .replace(/(^|[\s(\[])"/g, "$1\u201C") // a quote that starts a word opens
      .replace(/"/g, "\u201D")              // every other double quote closes
      .replace(/(^|[\s(\[\u201C])'/g, "$1\u2018")
      .replace(/'/g, "\u2019");
  }

  /* Put text into an element, with tidy quotes. */
  function setText(element, text) {
    element.textContent = tidyQuotes(text);
  }

  /* Build an element with a class name and some text. */
  function makeElement(tag, className, text) {
    var element = document.createElement(tag);
    if (className) {
      element.className = className;
    }
    if (text) {
      setText(element, text);
    }
    return element;
  }

  /* Read a short message aloud for screen-reader users. */
  function announce(message) {
    var status = byId("status");
    status.textContent = "";
    window.setTimeout(function () {
      status.textContent = message;
    }, 50);
  }

  /* "Today", "Tomorrow", or "In 5 days". */
  function describeDaysAway(daysAway) {
    if (daysAway === 0) {
      return "Today";
    }
    if (daysAway === 1) {
      return "Tomorrow";
    }
    return "In " + daysAway + " days";
  }


  /* ========================================================================
     2. WHICH DAY IS IT?
     ------------------------------------------------------------------------
     Normally this is simply the visitor's own calendar date.

     To preview any other day, add ?date=YYYY-MM-DD to the address, like:
         index.html?date=2026-10-31
     ======================================================================== */

  function readToday() {
    var requested = new URLSearchParams(window.location.search).get("date");
    var parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(requested || "");

    if (parts) {
      var year = Number(parts[1]);
      var month = Number(parts[2]);
      var day = Number(parts[3]);
      var preview = dates.makeDate(year, month, day);

      // Ignore impossible dates such as February 31.
      if (preview.getMonth() === month - 1 && preview.getDate() === day) {
        return { date: preview, isPreview: true };
      }
    }

    return { date: dates.startOfDay(new Date()), isPreview: false };
  }

  function showPreviewBanner() {
    var banner = byId("preview-banner");
    banner.hidden = !state.isPreview;

    if (state.isPreview) {
      byId("preview-date").textContent = state.today.toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      });
      // Same page, without the ?date= part.
      byId("preview-reset").setAttribute("href", window.location.pathname);
    }
  }


  /* ========================================================================
     3. THEME: COLORS, EMOJI, FLOATING ACCENTS
     ======================================================================== */

  /* Where the small floating emoji sit around the big one. Positions are
     percentages of the illustration area. "tilt" is in degrees, and
     "duration" and "delay" are in seconds. */
  var CONFETTI_SPOTS = [
    { left: 6,  top: 10, size: 1.1,  tilt: -12, duration: 6.5, delay: 0 },
    { left: 80, top: 4,  size: 0.9,  tilt: 10,  duration: 7.5, delay: 1.2 },
    { left: 88, top: 56, size: 1.2,  tilt: 14,  duration: 6,   delay: 0.6 },
    { left: 74, top: 82, size: 0.85, tilt: -8,  duration: 8,   delay: 2 },
    { left: 14, top: 72, size: 1,    tilt: 8,   duration: 7,   delay: 1.6 },
    { left: 0,  top: 42, size: 0.8,  tilt: -16, duration: 8.5, delay: 0.9 }
  ];

  function applyTheme() {
    var theme = state.choice.theme;

    // Hand the theme's colors to styles.css.
    root.style.setProperty("--accent-dark", theme.colors.dark[0]);
    root.style.setProperty("--accent-2-dark", theme.colors.dark[1]);
    root.style.setProperty("--accent-light", theme.colors.light[0]);
    root.style.setProperty("--accent-2-light", theme.colors.light[1]);
    root.setAttribute("data-theme", theme.id);

    byId("theme-emoji").textContent = theme.emoji;

    // Scatter the small emoji around the big one.
    var confetti = byId("confetti");
    confetti.replaceChildren();
    CONFETTI_SPOTS.forEach(function (spot, index) {
      var piece = document.createElement("span");
      piece.textContent = theme.confetti[index % theme.confetti.length];
      piece.style.left = spot.left + "%";
      piece.style.top = spot.top + "%";
      piece.style.setProperty("--size", spot.size);
      piece.style.setProperty("--tilt", spot.tilt + "deg");
      piece.style.setProperty("--duration", spot.duration + "s");
      piece.style.setProperty("--delay", spot.delay + "s");
      confetti.appendChild(piece);
    });
  }


  /* ========================================================================
     4. WELCOME SECTION
     ======================================================================== */

  function showTimeGreeting() {
    var hour = new Date().getHours();
    var greetings = content.timeGreetings;
    var text = greetings.evening;

    if (hour < 12) {
      text = greetings.morning;
    } else if (hour < 17) {
      text = greetings.afternoon;
    }

    setText(byId("time-greeting"), text);
  }

  function showWelcome() {
    var choice = state.choice;
    var theme = choice.theme;

    // The day and date, written the way the visitor's own device prefers.
    var dateElement = byId("today-date");
    dateElement.textContent = state.today.toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    dateElement.setAttribute("datetime", state.todayKey);

    var greeting;
    var bannerText;
    var count = byId("banner-count");
    count.hidden = true;

    if (choice.kind === "holiday" && choice.daysAway === 0) {
      // The holiday itself.
      greeting = theme.greetingToday;
      bannerText = "Today is " + theme.name;
    } else if (choice.kind === "holiday") {
      // The countdown: a big number, then "days until ...".
      greeting = theme.greetingSoon;
      count.textContent = choice.daysAway;
      count.hidden = false;
      bannerText = (choice.daysAway === 1 ? "day" : "days") + " until " + theme.name;
    } else {
      // An ordinary day: rotate through the season's greetings.
      var position = dates.dayNumber(state.today) % theme.greetings.length;
      greeting = theme.greetings[position];
      bannerText = theme.name + " edition";
    }

    setText(byId("greeting"), greeting);
    byId("banner-emoji").textContent = theme.emoji;
    setText(byId("banner-text"), bannerText);
  }


  /* ========================================================================
     5. DAILY SPARK AND "ANOTHER SPARK"
     ======================================================================== */

  function showDailySpark() {
    state.dailyQuote = dates.pickDailyQuote(content, state.choice, state.today);
    setText(byId("daily-quote"), state.dailyQuote);

    // A new day starts with no bonus quotes showing.
    byId("bonus-area").replaceChildren();
    state.bonusQueue = [];
  }

  /* Line up every other quote, in random order. Quotes from the current
     theme go at the end of the line because the line is served from the end,
     so themed quotes come up first. */
  function buildBonusQueue() {
    var isNotTodaysQuote = function (quote) {
      return quote !== state.dailyQuote;
    };
    var themed = state.choice.theme.quotes.filter(isNotTodaysQuote);
    var general = content.yearRound.quotes.filter(isNotTodaysQuote);
    return shuffle(general).concat(shuffle(themed));
  }

  /* Show one more quote underneath. The daily quote above is left alone. */
  function showAnotherSpark() {
    if (state.bonusQueue.length === 0) {
      state.bonusQueue = buildBonusQueue();
    }
    var quote = state.bonusQueue.pop();

    var block = makeElement("div", "bonus");
    block.appendChild(makeElement("p", "bonus-label", "Bonus spark"));
    block.appendChild(makeElement("blockquote", "", quote));

    var copyButton = makeElement("button", "btn btn-small");
    copyButton.type = "button";
    copyButton.appendChild(makeElement("span", "btn-text", "Copy this one"));
    copyButton.addEventListener("click", function () {
      copyQuote(copyButton, quote);
    });
    block.appendChild(copyButton);

    byId("bonus-area").replaceChildren(block);
  }


  /* ========================================================================
     6. SEASONAL SURPRISE
     ======================================================================== */

  function resetSurprise() {
    state.surpriseQueue = [];
    byId("surprise-output").replaceChildren(
      makeElement("p", "surprise-placeholder", "Go on. Press the button.")
    );
  }

  /* Line up the surprises: the current theme's own items are served first,
     then the year-round ones. A theme marked "jokes: false" in content.js
     leaves the year-round jokes out. */
  function buildSurpriseQueue() {
    var theme = state.choice.theme;
    var general = content.yearRound.surprises;

    if (theme.jokes === false) {
      general = general.filter(function (item) {
        return item.type !== "joke";
      });
    }

    return shuffle(general).concat(shuffle(theme.surprises));
  }

  function showSurprise() {
    if (state.surpriseQueue.length === 0) {
      state.surpriseQueue = buildSurpriseQueue();
    }
    var item = state.surpriseQueue.pop();
    var kind = content.surpriseTypes[item.type] || { label: "Surprise", emoji: "✨" };

    // The kind is written out ("Joke", "Fun fact") so it never depends on
    // color or on the emoji alone.
    var label = makeElement("p", "surprise-type");
    var emoji = makeElement("span", "", kind.emoji);
    emoji.setAttribute("aria-hidden", "true");
    label.appendChild(emoji);
    label.appendChild(document.createTextNode(kind.label));

    var block = makeElement("div", "surprise-item");
    block.appendChild(label);
    block.appendChild(makeElement("p", "surprise-text", item.text));

    byId("surprise-output").replaceChildren(block);
  }


  /* ========================================================================
     7. ON THE HORIZON
     ======================================================================== */

  function showHorizon() {
    var list = byId("horizon-list");
    var upcoming = dates
      .upcomingHolidays(content.holidays, state.today)
      .slice(0, content.settings.horizonCount);

    list.replaceChildren();

    upcoming.forEach(function (entry) {
      var item = document.createElement("li");

      var emoji = makeElement("span", "horizon-emoji", entry.holiday.emoji);
      emoji.setAttribute("aria-hidden", "true");

      var details = document.createElement("div");
      details.appendChild(makeElement("p", "horizon-name", entry.holiday.name));
      details.appendChild(
        makeElement(
          "p",
          "horizon-date",
          entry.date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })
        )
      );

      item.appendChild(emoji);
      item.appendChild(details);
      item.appendChild(makeElement("span", "horizon-when", describeDaysAway(entry.daysAway)));
      list.appendChild(item);
    });
  }


  /* ========================================================================
     8. COPY BUTTONS
     ======================================================================== */

  /* Put text on the clipboard. Returns a promise of true (worked) or false. */
  function copyText(text) {
    // The modern way. Browsers only allow it on https pages and on localhost.
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () {
          return true;
        },
        function () {
          return copyTextTheOldWay(text);
        }
      );
    }
    return Promise.resolve(copyTextTheOldWay(text));
  }

  /* A fallback for older browsers and for pages opened straight from a folder. */
  function copyTextTheOldWay(text) {
    var previousFocus = document.activeElement;
    var box = document.createElement("textarea");
    box.value = text;
    box.setAttribute("readonly", "");
    box.style.position = "fixed";
    box.style.top = "0";
    box.style.opacity = "0";
    document.body.appendChild(box);
    box.select();

    var worked = false;
    try {
      worked = document.execCommand("copy");
    } catch (error) {
      worked = false;
    }

    document.body.removeChild(box);
    if (previousFocus && previousFocus.focus) {
      previousFocus.focus(); // put the keyboard focus back on the button
    }
    return worked;
  }

  /* Copy a quote, then show "Copied!" on the button for two seconds. */
  function copyQuote(button, quote) {
    // Wrap the quote in curly double quotes. Any quotes inside it become
    // single quotes, so the result reads correctly when pasted.
    var inner = tidyQuotes(quote).replace(/\u201C/g, "\u2018").replace(/\u201D/g, "\u2019");
    var text = "\u201C" + inner + "\u201D \u2014 " + content.settings.copyCredit;

    copyText(text).then(function (worked) {
      if (!worked) {
        announce("Copying didn't work in this browser. You can select the quote and copy it by hand.");
        return;
      }

      var label = button.querySelector(".btn-text");
      if (!button.dataset.originalLabel) {
        button.dataset.originalLabel = label.textContent;
      }

      button.classList.add("is-copied");
      label.textContent = "Copied!";
      announce("Quote copied to the clipboard.");

      window.clearTimeout(button.resetTimer);
      button.resetTimer = window.setTimeout(function () {
        button.classList.remove("is-copied");
        label.textContent = button.dataset.originalLabel;
      }, 2000);
    });
  }


  /* ========================================================================
     9. LIGHT/DARK MODE AND MOTION
     ------------------------------------------------------------------------
     Both choices are remembered in the visitor's browser (localStorage).
     Nothing is sent anywhere.
     ======================================================================== */

  var PAGE_COLORS = { dark: "#0e1016", light: "#f4f1ea" };

  function setMode(mode, remember) {
    var otherMode = mode === "dark" ? "light" : "dark";
    root.setAttribute("data-mode", mode);

    // The button names what pressing it will do.
    byId("mode-label").textContent = otherMode === "light" ? "Light mode" : "Dark mode";
    byId("mode-toggle").setAttribute("aria-label", "Switch to " + otherMode + " mode");

    // Tint the browser's own toolbar on phones to match.
    var themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute("content", PAGE_COLORS[mode]);
    }

    if (remember) {
      saveSetting("dailySpark.mode", mode);
    }
  }

  function setMotion(motion, remember) {
    root.setAttribute("data-motion", motion);

    var label = motion === "on" ? "Pause motion" : "Play motion";
    byId("motion-label").textContent = label;
    byId("motion-toggle").setAttribute("aria-label", label);

    if (remember) {
      saveSetting("dailySpark.motion", motion);
    }
  }


  /* ========================================================================
     10. FESTIVUS EASTER EGG
     ------------------------------------------------------------------------
     On December 23 a small pole button appears in the welcome section.
     ======================================================================== */

  function showFestivusButton() {
    var festivus = content.festivus;
    var isTheDay =
      Boolean(festivus && festivus.enabled) && dates.isSameMonthAndDay(festivus.when, state.today);

    byId("festivus-button").hidden = !isTheDay;

    if (isTheDay) {
      setText(byId("festivus-teaser"), festivus.teaser);
      setText(byId("festivus-title"), festivus.title);
      setText(byId("festivus-subtitle"), festivus.subtitle);
      setText(byId("festivus-pole-text"), festivus.poleText);
    }
  }

  function openFestivus() {
    var dialog = byId("festivus-dialog");
    setText(byId("festivus-output"), content.festivus.startText);

    if (typeof dialog.showModal === "function") {
      dialog.showModal(); // keeps keyboard focus inside; Esc closes it
    } else {
      dialog.setAttribute("open", ""); // very old browsers
    }
  }

  /* Each button in the window shows the next item from its own list. */
  function showFestivusItem(listName) {
    var queue = state.festivusQueues[listName];
    if (!queue || queue.length === 0) {
      queue = shuffle(content.festivus[listName]);
      state.festivusQueues[listName] = queue;
    }
    setText(byId("festivus-output"), queue.pop());
  }


  /* ========================================================================
     11. START EVERYTHING, AND REFRESH AT MIDNIGHT
     ======================================================================== */

  /* Work out the day and fill in every section. */
  function showEverything() {
    var now = readToday();
    state.today = now.date;
    state.isPreview = now.isPreview;
    state.todayKey = dates.dateKey(state.today);
    state.choice = dates.pickTheme(content, state.today);

    showPreviewBanner();
    applyTheme();
    showTimeGreeting();
    showWelcome();
    showDailySpark();
    resetSurprise();
    showHorizon();
    showFestivusButton();
  }

  /* If the page is left open overnight, switch to the new day by itself. */
  function checkForNewDay() {
    showTimeGreeting();
    if (!state.isPreview && dates.dateKey(new Date()) !== state.todayKey) {
      showEverything();
    }
  }

  function connectButtons() {
    byId("another-spark").addEventListener("click", showAnotherSpark);
    byId("surprise-button").addEventListener("click", showSurprise);

    byId("copy-quote").addEventListener("click", function () {
      copyQuote(byId("copy-quote"), state.dailyQuote);
    });

    byId("mode-toggle").addEventListener("click", function () {
      var current = root.getAttribute("data-mode");
      setMode(current === "dark" ? "light" : "dark", true);
    });

    byId("motion-toggle").addEventListener("click", function () {
      var current = root.getAttribute("data-motion");
      setMotion(current === "on" ? "off" : "on", true);
    });

    // Festivus
    var dialog = byId("festivus-dialog");
    byId("festivus-button").addEventListener("click", openFestivus);

    dialog.querySelectorAll("[data-festivus]").forEach(function (button) {
      button.addEventListener("click", function () {
        showFestivusItem(button.getAttribute("data-festivus"));
      });
    });

    // Clicking the dimmed area outside the window closes it.
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }

  // The saved mode and motion were already applied in index.html before the
  // page appeared. Here the button labels are brought in line with them.
  setMode(root.getAttribute("data-mode") === "light" ? "light" : "dark", false);
  setMotion(root.getAttribute("data-motion") === "off" ? "off" : "on", false);

  connectButtons();
  showEverything();

  window.setInterval(checkForNewDay, 60 * 1000);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      checkForNewDay();
    }
  });
})();
