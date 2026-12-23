/* ==========================================================================
   THE DAILY SPARK - content
   --------------------------------------------------------------------------
   Every word the site shows lives in this one file: holidays, seasons,
   greetings, quotes, surprises, and each theme's colors and emoji.

   HOW TO EDIT
     - Change any text between the "quotation marks".
     - To add a quote, copy a line, paste it below, and change the words.
     - Every item in a list ends with a comma.
     - If your text contains a double quote, put a backslash before it:
         "She said \"hello\" and waved."
     - Save the file and refresh the page. That's it. There is no build step.

   If the page goes blank after an edit, a comma or quotation mark is
   probably missing near the line you changed.

   A NOTE ON TONE
     Everything here is original and written to be friendly at work. Please
     keep it that way: nothing about coworkers, religion, or politics, and no
     quotations credited to real people.
   ========================================================================== */

window.SPARK_CONTENT = {

  /* ------------------------------------------------------------------------
     SETTINGS
     ------------------------------------------------------------------------ */
  settings: {
    /* A holiday's theme starts showing this many days before the holiday. */
    countdownDays: 7,

    /* How many dates to list in the "On the Horizon" card. */
    horizonCount: 3,

    /* The line added after a quote when someone copies it. */
    copyCredit: "The Daily Spark"
  },

  /* The three kinds of surprise, with the label and emoji shown for each. */
  surpriseTypes: {
    joke:  { label: "Joke",     emoji: "😄" },
    fact:  { label: "Fun fact", emoji: "💡" },
    boost: { label: "Pep talk", emoji: "💛" }
  },

  /* The small greeting above the page title, chosen by the time of day. */
  timeGreetings: {
    morning: "Good morning",
    afternoon: "Good afternoon",
    evening: "Good evening"
  },


  /* ========================================================================
     HOLIDAYS
     ------------------------------------------------------------------------
     Each holiday has:
       id             a short name with no spaces (used behind the scenes)
       name           the name shown on the page
       when           the date. Two ways to write it:
                        a fixed date ......... { month: 12, day: 25 }
                        a moving date ........ { month: 11, weekday: "Thursday", which: 4 }
                        ("which" is 1, 2, 3, 4, or "last")
       emoji          the large picture in the welcome section
       confetti       the small pictures that float around it
       colors         two accent colors for dark mode and two for light mode.
                      Dark-mode colors should be light and bright.
                      Light-mode colors should be deep, so text stays readable.
       greetingToday  shown on the day itself
       greetingSoon   shown during the countdown
       quotes         the Daily Spark quotes for this holiday
       surprises      "Surprise Me" items. type is "joke", "fact", or "boost".
       jokes          optional. Add "jokes: false" for a solemn day.

     TO ADD A HOLIDAY: copy one whole block, from its opening { to its closing },
     paste it into the list, and change the details.

     Tip: eight quotes per holiday means no repeats during the countdown week.
     Tip: country-flag emoji do not display on Windows, so they are not used.
     ======================================================================== */
  holidays: [

    /* ---------------- New Year's Day ---------------- */
    {
      id: "new-years-day",
      name: "New Year's Day",
      when: { month: 1, day: 1 },
      emoji: "🌅",
      confetti: ["✨", "🗓️", "🌟", "🎉"],
      colors: { dark: ["#f5c451", "#9db4ff"], light: ["#8a5a00", "#3b4fc4"] },
      greetingToday: "Happy New Year! A fresh calendar and a clean slate. Wishing you a bright start.",
      greetingSoon: "A brand-new year is almost here, with plenty of fresh pages ahead.",
      quotes: [
        "A new year is just 365 chances to try the good idea.",
        "Fresh calendar, same wonderful you. Now with more blank pages.",
        "Resolution: be kind, drink water, and label the leftovers.",
        "You don't need a new you. The current one is off to a great start.",
        "Start the year the way you'd like it to go: one good, doable thing at a time.",
        "January is a blank document. No pressure. Just type the first word.",
        "May your year be full of green lights, good news, and pens that work.",
        "This year's goal: more \"we did it\" and fewer \"per my last email.\""
      ],
      surprises: [
        { type: "joke",  text: "My New Year's resolution is 1920 by 1080. I plan to keep it sharp." },
        { type: "joke",  text: "I resolved to be more organized this year. Step one: find where I wrote down step two." },
        { type: "fact",  text: "The earliest known New Year celebrations go back about 4,000 years to ancient Babylon, where the new year began in spring." },
        { type: "fact",  text: "In Britain and its American colonies, the year officially began in late March until 1752. January 1 is the newcomer." },
        { type: "boost", text: "You already made it through a whole year of days. You know how to do this." },
        { type: "boost", text: "Pick one small thing to look forward to this week. That's your first win of the year." }
      ]
    },

    /* ---------------- Valentine's Day ---------------- */
    {
      id: "valentines-day",
      name: "Valentine's Day",
      when: { month: 2, day: 14 },
      emoji: "💝",
      confetti: ["💗", "🍫", "💌", "🌹"],
      colors: { dark: ["#ff8fb3", "#ffc2d4"], light: ["#b3204f", "#7d2a66"] },
      greetingToday: "Happy Valentine's Day! Today is a good day to tell someone they're appreciated.",
      greetingSoon: "Valentine's Day is around the corner. A fine excuse for kindness and chocolate.",
      quotes: [
        "Appreciation is the nicest thing you can put in writing.",
        "Roses are red, violets are blue, this team is better because it has you.",
        "Kind words cost nothing and somehow fit every budget.",
        "The best valentine is a sincere \"thank you, that really helped.\"",
        "Do the work with heart. People can tell.",
        "A little kindness goes a long way. A lot of kindness goes even further.",
        "Chocolate is temporary. Being a great teammate lasts. (Chocolate is still welcome.)",
        "Today's assignment: tell one person what they do well."
      ],
      surprises: [
        { type: "joke",  text: "My heart says chocolate. My calendar says 2:00 meeting. My heart wins this round." },
        { type: "joke",  text: "Roses are red, my inbox is too. Forty-two unread, and one is from you." },
        { type: "fact",  text: "Your heart beats roughly 100,000 times a day. It's working hard for you, so maybe take the stairs as a thank-you." },
        { type: "fact",  text: "Candies with little messages printed on them go back to the 1860s. The heart shape came along a few decades later." },
        { type: "boost", text: "Somebody at work is quietly glad you're on the team. Probably several somebodies." },
        { type: "boost", text: "Send one kind message today. No occasion needed. Well, technically there is one." }
      ]
    },

    /* ---------------- St. Patrick's Day ---------------- */
    {
      id: "st-patricks-day",
      name: "St. Patrick's Day",
      when: { month: 3, day: 17 },
      emoji: "☘️",
      confetti: ["🍀", "🌈", "☘️", "✨"],
      colors: { dark: ["#5fdb8f", "#f5c451"], light: ["#12703a", "#8a5a00"] },
      greetingToday: "Happy St. Patrick's Day! Wishing you a little luck and a lot of green lights.",
      greetingSoon: "St. Patrick's Day is on the way. Time to find something green to wear.",
      quotes: [
        "Luck is lovely. Preparation is luck you packed yourself.",
        "May your coffee be strong and your meetings be short.",
        "You don't need a four-leaf clover. You've got a good plan and a great team.",
        "The real pot of gold is an empty inbox at 4:59.",
        "Make your own luck: show up, pitch in, save your file.",
        "Some days you find the rainbow. Some days you hold the umbrella. Both matter.",
        "Good fortune favors whoever double-checks the attachment.",
        "Wearing green: optional. Being golden: already handled."
      ],
      surprises: [
        { type: "joke",  text: "I wore green to the meeting today. Nobody pinched me, but someone did circle back." },
        { type: "joke",  text: "My luck today: a parking spot, a working pen, and the end of the tape roll on the first try. Quitting while I'm ahead." },
        { type: "fact",  text: "Chicago has dyed its river green for St. Patrick's Day since 1962." },
        { type: "fact",  text: "The word \"shamrock\" comes from an Irish word meaning \"little clover.\"" },
        { type: "boost", text: "You've got more than luck going for you. You've got follow-through." },
        { type: "boost", text: "Consider this your lucky sign: today is a good day to try the thing." }
      ]
    },

    /* ---------------- Memorial Day ----------------
       A day of remembrance, so this theme stays reflective.
       "jokes: false" keeps the year-round jokes out of Surprise Me while
       this theme is showing. You can add that line to any theme. */
    {
      id: "memorial-day",
      name: "Memorial Day",
      when: { month: 5, weekday: "Monday", which: "last" },
      jokes: false,
      emoji: "🕊️",
      confetti: ["⭐", "🌿", "🤍", "⭐"],
      colors: { dark: ["#9dbcff", "#ff9d9d"], light: ["#1f4fa8", "#a8322d"] },
      greetingToday: "Today is Memorial Day, a day to remember and honor those who gave their lives in service.",
      greetingSoon: "Memorial Day is approaching. It's a time for remembrance and gratitude.",
      quotes: [
        "Remembering is a quiet way of saying thank you.",
        "Gratitude looks back so that we can look ahead.",
        "Some debts can't be repaid. They can be remembered, and honored in how we live.",
        "Take a quiet moment today. It's a small thing, and it matters.",
        "We carry forward what others gave everything to protect.",
        "A long weekend, and a longer memory.",
        "Honor the past by being good to the people around you today.",
        "Freedom is easy to take for granted. Remembering is how we don't."
      ],
      surprises: [
        { type: "fact",  text: "Memorial Day was originally known as Decoration Day, for the tradition of decorating graves with flowers and flags." },
        { type: "fact",  text: "A National Moment of Remembrance is observed at 3:00 p.m. local time on Memorial Day." },
        { type: "fact",  text: "On Memorial Day, the U.S. flag is traditionally flown at half-staff until noon, then raised to full staff." },
        { type: "fact",  text: "Memorial Day has been observed on the last Monday of May since 1971." },
        { type: "boost", text: "If you know someone who is remembering a loved one this week, a kind word goes a long way." },
        { type: "boost", text: "However you spend the long weekend, we hope it includes rest and good company." }
      ]
    },

    /* ---------------- Independence Day ---------------- */
    {
      id: "independence-day",
      name: "Independence Day",
      when: { month: 7, day: 4 },
      emoji: "🎆",
      confetti: ["🎇", "⭐", "🌭", "✨"],
      colors: { dark: ["#ff8a8a", "#9dbcff"], light: ["#b3261e", "#1f4fa8"] },
      greetingToday: "Happy Fourth of July! Wishing you sunshine, good food, and a sky full of sparkle.",
      greetingSoon: "Independence Day is almost here. Cookout season is officially at its peak.",
      quotes: [
        "Be the sparkler at the picnic: small, bright, and impossible not to smile at.",
        "Big things start when a few people agree on a bold idea and put it in writing.",
        "Independence is great. Teamwork is how the potluck gets done.",
        "Aim high. That's where the fireworks are.",
        "Summer rule: work hard, then go find a lawn chair.",
        "Freedom tastes a lot like something off the grill.",
        "A good team is like a good fireworks show: everyone gets a moment to shine.",
        "Dream big, be kind, and bring a side dish."
      ],
      surprises: [
        { type: "joke",  text: "What's the best part of a meeting on the Fourth of July? There isn't one. Enjoy the day." },
        { type: "joke",  text: "My grilling style is a lot like my email style: flip it quickly and hope for the best." },
        { type: "fact",  text: "The Declaration of Independence was adopted on July 4, 1776, but most delegates didn't sign it until about a month later." },
        { type: "fact",  text: "By one industry estimate, Americans eat around 150 million hot dogs over the Fourth of July." },
        { type: "boost", text: "You're allowed to fully unplug on a day off. The inbox will keep." },
        { type: "boost", text: "Little sparks add up to big shows. Keep adding yours." }
      ]
    },

    /* ---------------- Labor Day ---------------- */
    {
      id: "labor-day",
      name: "Labor Day",
      when: { month: 9, weekday: "Monday", which: 1 },
      emoji: "🛠️",
      confetti: ["⛱️", "🧰", "🍔", "😎"],
      colors: { dark: ["#ffb454", "#7dd3c8"], light: ["#8f4a00", "#0f6b63"] },
      greetingToday: "Happy Labor Day! Today celebrates the people who do the work, and that includes you. Rest up.",
      greetingSoon: "Labor Day weekend is coming, a well-earned pause for everyone who keeps things running.",
      quotes: [
        "Rest is not the opposite of work. It's part of doing it well.",
        "Here's to the people who show up, pitch in, and make it happen.",
        "Good work deserves a good break. Take yours without apology.",
        "Behind everything that runs smoothly is somebody who cared.",
        "You've earned the long weekend. Yes, all of it.",
        "The best productivity tip of the week: put the laptop away.",
        "Work matters. So do hammocks.",
        "Every job well done started with someone deciding to do it properly."
      ],
      surprises: [
        { type: "joke",  text: "Out-of-office message drafted, proofread, and scheduled. Finest work I've done all week." },
        { type: "joke",  text: "Labor Day agenda. Item one: sit. Item two: snacks. Meeting adjourned." },
        { type: "fact",  text: "The first Labor Day parade was held in New York City on September 5, 1882." },
        { type: "fact",  text: "Labor Day became a U.S. federal holiday in 1894. Oregon had already made it official in 1887." },
        { type: "boost", text: "The work you do matters to people you may never meet." },
        { type: "boost", text: "Rest like it's your job this weekend. You're very qualified." }
      ]
    },

    /* ---------------- Halloween ---------------- */
    {
      id: "halloween",
      name: "Halloween",
      when: { month: 10, day: 31 },
      emoji: "🎃",
      confetti: ["👻", "🍬", "🦇", "🕸️"],
      colors: { dark: ["#ff9a3d", "#c3a4fa"], light: ["#a34700", "#5b34b0"] },
      greetingToday: "Happy Halloween! May your day be more treats than tricks.",
      greetingSoon: "Halloween is creeping closer. The candy bowl is getting nervous.",
      quotes: [
        "Be brave. The scariest part of any task is usually just opening the file.",
        "Today's goal: more treats than tricks.",
        "No costume required. You're already somebody's favorite character.",
        "Deadlines are like ghosts: much less scary once you turn the lights on.",
        "Eat the fun-size candy. It's called balance.",
        "Every great idea starts as a slightly spooky \"what if?\"",
        "Good teams are like good costumes: they come together at the last minute and somehow it works.",
        "If the to-do list looks frightening, start with the smallest monster."
      ],
      surprises: [
        { type: "joke",  text: "What's a ghost's favorite part of a presentation? The boo-llet points." },
        { type: "joke",  text: "My costume this year is \"person who read the entire email thread.\" Pure fantasy." },
        { type: "joke",  text: "I'm not saying the office candy bowl is haunted, but it does empty itself every afternoon around three." },
        { type: "fact",  text: "The first jack-o'-lanterns were carved from turnips, not pumpkins." },
        { type: "fact",  text: "Candy corn dates back to the 1880s and was once sold under the name \"Chicken Feed.\"" },
        { type: "boost", text: "Whatever is haunting your to-do list, you're scarier. In a good way." }
      ]
    },

    /* ---------------- Thanksgiving ---------------- */
    {
      id: "thanksgiving",
      name: "Thanksgiving",
      when: { month: 11, weekday: "Thursday", which: 4 },
      emoji: "🦃",
      confetti: ["🥧", "🍂", "🌽", "🧡"],
      colors: { dark: ["#f5a45d", "#e6c56b"], light: ["#8a4513", "#735500"] },
      greetingToday: "Happy Thanksgiving! Wishing you good food, good company, and a comfortable chair.",
      greetingSoon: "Thanksgiving is nearly here. It's a good week to notice what's going right.",
      quotes: [
        "Gratitude turns an ordinary Thursday into a pretty good one.",
        "Thankful for good people, good food, and the mute button.",
        "Say the thank-you out loud. It tastes better shared.",
        "There's always room at the table for one more idea.",
        "Count the good things. Start with the easy ones. The list gets longer than you'd think.",
        "A grateful team is a strong team. Also a well-fed one, ideally.",
        "The best leftovers are the kind words people remember.",
        "Thankful for the helpers, the fixers, and the \"I've got it\" people."
      ],
      surprises: [
        { type: "joke",  text: "I'm thankful for stretchy waistbands and meetings that could have been pies." },
        { type: "joke",  text: "My Thanksgiving plan is the same as my project plan: start with the sides and work up to the big thing." },
        { type: "fact",  text: "Thanksgiving has been a U.S. national holiday since 1863. It settled on the fourth Thursday of November in 1941." },
        { type: "fact",  text: "The giant character balloons joined New York's Thanksgiving parade in 1927, three years after the first parade." },
        { type: "fact",  text: "Generally, only male turkeys gobble. Hens make softer clucks and yelps." },
        { type: "boost", text: "Someone is thankful for something you did this year and may not have said so. Consider it said." }
      ]
    },

    /* ---------------- Christmas ---------------- */
    {
      id: "christmas",
      name: "Christmas",
      when: { month: 12, day: 25 },
      emoji: "🎄",
      confetti: ["❄️", "🎁", "⭐", "🍪"],
      colors: { dark: ["#ff8a8a", "#5fd08a"], light: ["#b3261e", "#166a3a"] },
      greetingToday: "Merry Christmas to all who celebrate, and a warm, restful day to everyone.",
      greetingSoon: "Christmas is almost here. Warm wishes to everyone celebrating, and a cozy week to all.",
      quotes: [
        "The best gifts don't need wrapping: patience, kindness, and a well-timed snack.",
        "May your days be merry, bright, and free of \"quick questions.\"",
        "Be the reason someone believes in the good cookies.",
        "Twinkle lights prove that small bright things add up.",
        "The season runs on kindness. Cocoa helps.",
        "Good cheer is the one thing that multiplies when you give it away.",
        "Wrap up the year gently. You did a lot.",
        "Peace on the calendar, goodwill in the inbox."
      ],
      surprises: [
        { type: "joke",  text: "I wrapped up three projects this week. Tape, paper, a bow, the works." },
        { type: "joke",  text: "The festive-sweater contest has no losers. Only people with different definitions of \"too much tinsel.\"" },
        { type: "joke",  text: "My holiday diet is very balanced: a cookie in each hand." },
        { type: "fact",  text: "\"Jingle Bells\" was the first song played from space. Two astronauts performed it on a harmonica and sleigh bells in December 1965." },
        { type: "fact",  text: "Reindeer are the only deer in which females grow antlers as well as males." },
        { type: "boost", text: "You've given a lot this year. It's fine to receive a little rest." }
      ]
    },

    /* ---------------- New Year's Eve ---------------- */
    {
      id: "new-years-eve",
      name: "New Year's Eve",
      when: { month: 12, day: 31 },
      emoji: "🥂",
      confetti: ["🎉", "✨", "🕛", "🎊"],
      colors: { dark: ["#c9aeff", "#f5c451"], light: ["#5b34b0", "#8a5a00"] },
      greetingToday: "Happy New Year's Eve! One last page of the calendar. Make it a good one.",
      greetingSoon: "The year is winding down. Time to look back, wrap up, and get ready to turn the page.",
      quotes: [
        "Before you plan the next year, give this one a round of applause.",
        "Look how far you've come. Now imagine what's next.",
        "Countdowns are better with good company.",
        "You don't have to finish the year perfectly. You just have to finish it.",
        "Close the tabs. Close the laptop. Close out the year.",
        "Whatever this year taught you, you get to keep it.",
        "The last page of a calendar is still a page. Write something nice on it.",
        "Here's to the wins, the lessons, and the things that turned out fine after all."
      ],
      surprises: [
        { type: "joke",  text: "I'm staying up until midnight this year. Or 9:30. It's midnight somewhere." },
        { type: "joke",  text: "My year in review: many emails, several snacks, a few triumphs. Five stars, would do again." },
        { type: "fact",  text: "\"Auld Lang Syne\" translates roughly to \"old long since,\" or more naturally, \"for old times' sake.\"" },
        { type: "fact",  text: "In Spain, it's traditional to eat twelve grapes at midnight, one for each chime of the clock." },
        { type: "fact",  text: "The ball in New York's Times Square first dropped to welcome 1908." },
        { type: "boost", text: "You made it through every single day of this year. That's a 100% completion rate." }
      ]
    }

  ],


  /* ========================================================================
     SEASONS
     ------------------------------------------------------------------------
     Shown whenever no holiday is within the countdown window.
     "starts" is the first day of the season. These are the simple
     calendar-month seasons for the Northern Hemisphere. Change the dates
     if you'd prefer the solstices and equinoxes.

     greetings: one is chosen each day, in rotation.
     ======================================================================== */
  seasons: [

    /* ---------------- Winter ---------------- */
    {
      id: "winter",
      name: "Winter",
      starts: { month: 12, day: 1 },
      emoji: "❄️",
      confetti: ["☃️", "❄️", "☕", "🧣"],
      colors: { dark: ["#8fd3ff", "#cdd8ff"], light: ["#0b5f8a", "#3b4fc4"] },
      greetings: [
        "Bundle up. It's a good day for warm drinks and bright ideas.",
        "Cold outside, cozy in here. Glad you stopped by.",
        "Winter days are short, so let's make this one count."
      ],
      quotes: [
        "Winter is proof that things can be quiet and still be growing.",
        "Warm drink, warm heart, cold hands. That's the season.",
        "No two snowflakes are alike, and they still manage to work together beautifully.",
        "Short days are just an excuse to shine a little earlier.",
        "Layer up: sweater, scarf, positive attitude.",
        "Even the longest winter is just spring taking its time.",
        "Be the warm spot in someone's chilly morning.",
        "Fresh snow and fresh starts have a lot in common. Go make some tracks."
      ],
      surprises: [
        { type: "joke",  text: "Winter workplace mystery: the thermostat. Many have touched it. None have understood it." },
        { type: "joke",  text: "I'm not cold. I'm just holding my coffee with both hands for emotional reasons." },
        { type: "fact",  text: "Snowflakes are six-sided because of the way water molecules lock together as they freeze." },
        { type: "fact",  text: "Earth is actually closest to the sun in early January. Northern winter comes from the planet's tilt, not its distance." },
        { type: "fact",  text: "Emperor penguins huddle together for warmth and take turns in the middle. Teamwork at its coziest." },
        { type: "boost", text: "It gets dark early this time of year, so be extra kind to yourself. Tea counts." }
      ]
    },

    /* ---------------- Spring ---------------- */
    {
      id: "spring",
      name: "Spring",
      starts: { month: 3, day: 1 },
      emoji: "🌷",
      confetti: ["🌱", "🐝", "🌼", "☔"],
      colors: { dark: ["#7fe0a0", "#ffb3d1"], light: ["#12703a", "#a8326b"] },
      greetings: [
        "Spring is in the air. A fresh start looks good on everyone.",
        "Longer days, lighter jackets, brighter ideas.",
        "Things are blooming out there. Hope your day does too."
      ],
      quotes: [
        "Spring is nature's way of saying, \"Let's try that again.\"",
        "Bloom where your desk is planted.",
        "Open a window. Let a new idea in.",
        "Growth is rarely dramatic. Mostly it's just showing up for the sunlight.",
        "Every big tree was once a seed that didn't overthink it.",
        "Spring cleaning tip: start with the folder named \"Misc.\"",
        "The days are getting longer. So is your list of things going well.",
        "Rainy days are just the world watering your plans."
      ],
      surprises: [
        { type: "joke",  text: "Spring cleaning update: I moved one pile to a different, better pile." },
        { type: "joke",  text: "My allergies and I have agreed to disagree about spring." },
        { type: "fact",  text: "That fresh smell after rain has a name: petrichor." },
        { type: "fact",  text: "Tulips keep growing after they're cut, sometimes by more than an inch in the vase." },
        { type: "fact",  text: "Honeybees tell each other where the flowers are with a move called the waggle dance." },
        { type: "boost", text: "You're allowed to start fresh on any day of the week. Today is available." }
      ]
    },

    /* ---------------- Summer ---------------- */
    {
      id: "summer",
      name: "Summer",
      starts: { month: 6, day: 1 },
      emoji: "☀️",
      confetti: ["😎", "🍉", "🌊", "🍦"],
      colors: { dark: ["#ffd166", "#6fd8e4"], light: ["#8a5a00", "#0b6b78"] },
      greetings: [
        "The sunshine is on. Hope your day is as bright as the weather.",
        "Summer mode: sunglasses optional, good mood recommended.",
        "Long days, warm light. Make a little time to enjoy it."
      ],
      quotes: [
        "Summer rule: finish strong, then find some shade.",
        "Sunshine is free. Help yourself at lunch.",
        "Be like a long summer day: generous with your light.",
        "Iced coffee: because enthusiasm should be refreshing.",
        "Work like it's Monday. Smile like it's a Friday in July.",
        "Good ideas grow faster with a little sunlight and fresh air.",
        "Take your break outside. The spreadsheet can't follow you there.",
        "Summer reminds us that things are allowed to be easy sometimes."
      ],
      surprises: [
        { type: "joke",  text: "The office is 64 degrees and it's 90 outside. I have dressed for neither." },
        { type: "joke",  text: "Summer Fridays are a state of mind. My mind left at noon." },
        { type: "fact",  text: "Watermelon is about 92% water. It's a snack and a drink in one." },
        { type: "fact",  text: "The Eiffel Tower grows by as much as six inches in summer, as its iron expands in the heat." },
        { type: "fact",  text: "A firefly's glow is \"cold light.\" Nearly all of the energy becomes light instead of heat." },
        { type: "boost", text: "Drink some water. Yes, right now. You're basically a houseplant with a calendar." }
      ]
    },

    /* ---------------- Fall ---------------- */
    {
      id: "fall",
      name: "Fall",
      starts: { month: 9, day: 1 },
      emoji: "🍂",
      confetti: ["🍁", "🎃", "☕", "🌰"],
      colors: { dark: ["#ff9f5a", "#e6c56b"], light: ["#9a4208", "#735500"] },
      greetings: [
        "Crisp air, cozy sweaters. Fall has arrived.",
        "The leaves are turning, and so is a brand-new day.",
        "It's sweater weather, the coziest time to get things done."
      ],
      quotes: [
        "Fall is proof that change can be beautiful.",
        "Let go of what's weighing you down. The trees do it every year and look great.",
        "Sweater weather: when comfort and productivity finally agree.",
        "Be like a tree in autumn: bold colors, no apologies.",
        "Pumpkin spice and everything on the to-do list.",
        "Crisp mornings make for sharp ideas.",
        "Harvest season: time to notice everything that's grown since spring.",
        "A warm mug and a clear plan. That's the whole recipe."
      ],
      surprises: [
        { type: "joke",  text: "I don't always rake leaves, but when I do, the wind schedules a follow-up." },
        { type: "joke",  text: "Fall wardrobe update: I am now 70% sweater." },
        { type: "fact",  text: "Leaves don't really turn yellow and orange. Those colors are there all along and show once the green fades." },
        { type: "fact",  text: "Most pumpkin spice contains no pumpkin. It's usually cinnamon, nutmeg, ginger, and cloves." },
        { type: "fact",  text: "Squirrels forget where they buried some of their acorns, and accidentally plant new trees." },
        { type: "boost", text: "You've grown a lot since the start of the year. Take a second to notice it." }
      ]
    }

  ],


  /* ========================================================================
     YEAR-ROUND
     ------------------------------------------------------------------------
     These mix in with the seasonal quotes on ordinary days, and they fill
     out "Another Spark" and "Surprise Me" all year long.
     ======================================================================== */
  yearRound: {

    quotes: [
      "Small progress is still progress. Tiny sparks still light the room.",
      "You don't have to finish everything today. You just have to start something.",
      "Be the reason someone's inbox feels a little less scary.",
      "Today's forecast: a 100% chance of figuring it out.",
      "A good day rarely announces itself. It usually sneaks in behind one good decision.",
      "\"Done\" is a beautiful word. Say it often.",
      "Kindness is the one meeting that never runs long.",
      "Momentum loves a to-do list with one thing crossed off.",
      "Hold the work with care and yourself with a little humor.",
      "The best time for a deep breath was five minutes ago. The second-best time is now.",
      "Somewhere between \"not started\" and \"done\" is \"doing great.\" You are there.",
      "Curiosity is just enthusiasm with a question mark.",
      "A short walk fixes more problems than a long worry.",
      "Your future self is already grateful for whatever you finish today.",
      "Big goals are just small tasks wearing a trench coat.",
      "Ask the question. Someone else in the room is hoping you will.",
      "Progress isn't always loud. Sometimes it's just one less tab open.",
      "Be the kind of teammate who makes Monday feel like a soft Thursday.",
      "A thank-you takes five seconds and lasts all day.",
      "Mistakes are just drafts with good intentions.",
      "Not every day is a highlight reel. Some days are rehearsal, and those count too.",
      "Bring your whole brain, half a snack, and a sense of humor.",
      "One clear priority beats ten urgent maybes.",
      "Every hard day you've had so far has ended. That's an excellent track record.",
      "Good ideas often arrive disguised as \"this might be silly, but...\"",
      "Water the plants. Water yourself. Then answer the email.",
      "A calm \"let me look into that\" is a superpower.",
      "Energy is contagious. Bring the good kind.",
      "Celebrate the small wins. They're the ones that add up.",
      "Whatever today holds, you don't have to carry all of it at once.",
      "Learning something new is just being pleasantly confused for a while.",
      "Begin anywhere. The middle will find you.",
      "Lunch is not a reward. It's a requirement. Go eat.",
      "The spreadsheet will still be there after you stretch.",
      "Good work is a team sport, and you're a great draft pick.",
      "Enthusiasm doesn't need permission.",
      "Leave things a little better than you found them, including the mood.",
      "Patience is just confidence taking its time.",
      "Nobody was born knowing where the good pens are kept. We all learn.",
      "The best kind of busy leaves room for a laugh.",
      "Do one thing today that tomorrow's you will high-five you for.",
      "You can't pour from an empty mug. Refill accordingly."
    ],

    surprises: [
      /* ---- Jokes ---- */
      { type: "joke",  text: "I told my spreadsheet a joke. It didn't laugh, but it did excel." },
      { type: "joke",  text: "My to-do list and I have an understanding: I write things down, and it judges me silently." },
      { type: "joke",  text: "I asked the printer for one page. It gave me seventeen and a lesson in humility." },
      { type: "joke",  text: "The stapler is the only thing in this office that truly holds it together." },
      { type: "joke",  text: "I finally organized my desktop. Everything is now in a folder called \"Stuff.\"" },
      { type: "joke",  text: "My password is so strong that it won't even let me in." },
      { type: "joke",  text: "I have a great joke about Wi-Fi, but I'm not sure it will connect." },
      { type: "joke",  text: "I turned on my out-of-office reply by accident. Best seven minutes of my week." },
      { type: "joke",  text: "The office plant has been here longer than any of us and has never once missed a day. A true professional." },
      { type: "joke",  text: "My chair has a lever that does something. Nobody knows what. We respect it." },
      { type: "joke",  text: "I have 47 browser tabs open. One of them is playing music. We may never know which." },
      { type: "joke",  text: "Pens are like socks: there were definitely more of them yesterday." },
      { type: "joke",  text: "I told the vending machine my problems. It gave me change." },
      { type: "joke",  text: "Breaking news: local person opens laptop, forgets why. More at eleven." },

      /* ---- Fun facts ---- */
      { type: "fact",  text: "Honey never spoils. Jars found in ancient tombs were still edible after thousands of years." },
      { type: "fact",  text: "Octopuses have three hearts." },
      { type: "fact",  text: "Botanically speaking, bananas are berries and strawberries are not." },
      { type: "fact",  text: "A group of flamingos is called a flamboyance." },
      { type: "fact",  text: "The dot over a lowercase i or j has a name: a tittle." },
      { type: "fact",  text: "The # symbol is also called an octothorpe." },
      { type: "fact",  text: "In 1947, engineers found an actual moth stuck in a computer and taped it into the logbook. It was a real bug." },
      { type: "fact",  text: "A day on Venus lasts longer than a year on Venus." },
      { type: "fact",  text: "Wombats produce cube-shaped droppings. Nature has a sense of humor." },
      { type: "fact",  text: "Scotland's national animal is the unicorn." },
      { type: "fact",  text: "The word \"salary\" traces back to the Latin word for salt." },
      { type: "fact",  text: "The glue on sticky notes began as a failed attempt at a super-strong adhesive." },
      { type: "fact",  text: "The first webcam was set up to watch a coffee pot, so people could check whether it was empty before walking over." },
      { type: "fact",  text: "Bubble wrap was originally invented as textured wallpaper." },
      { type: "fact",  text: "Hummingbirds can fly backwards." },
      { type: "fact",  text: "Sharks have been around longer than trees." },

      /* ---- Pep talks ---- */
      { type: "boost", text: "You're doing better than you think. Truly." },
      { type: "boost", text: "Unclench your jaw, drop your shoulders, and take one slow breath. There you go." },
      { type: "boost", text: "Someone was glad to see your name pop up today." },
      { type: "boost", text: "Whatever you're stuck on, you've solved harder." },
      { type: "boost", text: "Reminder: you're allowed to be proud of ordinary good work." },
      { type: "boost", text: "Go refill your water. This message will wait." },
      { type: "boost", text: "That thing you've been putting off? Five minutes of it counts." },
      { type: "boost", text: "Your questions make the whole team smarter. Keep asking." },
      { type: "boost", text: "Look away from the screen for twenty seconds. Your eyes say thanks." },
      { type: "boost", text: "You bring something to this place that nobody else does." },
      { type: "boost", text: "It's okay if today is a \"just the essentials\" day." },
      { type: "boost", text: "Stand up and stretch toward the ceiling. You've just been promoted to tallest version of yourself." }
    ]
  },


  /* ========================================================================
     FESTIVUS EASTER EGG
     ------------------------------------------------------------------------
     On December 23 a plain aluminum pole quietly appears in the welcome
     section. Pressing it opens a small window with the items below.
     The grievances are aimed at objects, never at people.
     Set "enabled" to false to switch it off.
     ======================================================================== */
  festivus: {
    enabled: true,
    when: { month: 12, day: 23 },
    teaser: "What's with the pole?",
    title: "Happy Festivus!",
    subtitle: "A little celebration for the rest of us.",
    poleText: "No tinsel. No lights. Just one plain aluminum pole, admired for its excellent strength-to-weight ratio.",
    startText: "Choose a tradition above.",

    grievances: [
      "I've got a problem with the printer. It knows what it did.",
      "To the pen that ran out mid-signature: I expected more from you.",
      "The office chair that slowly sinks all day. We've noticed.",
      "Tape dispenser, where does the end of the tape go? Explain yourself.",
      "To the low-battery warning: your timing is always so dramatic.",
      "The microwave clock has been blinking 12:00 since spring. Enough.",
      "Dear software update: \"later\" meant later.",
      "To the one squeaky wheel on the cart: you're not as funny as you think.",
      "The vending machine and row B4. A long pattern of broken promises."
    ],

    feats: [
      "Today's feat of strength: carry your coffee, laptop, and notebook through a door without setting anything down.",
      "Today's feat of strength: open a new ream of paper without a paper cut.",
      "Today's feat of strength: resist the candy bowl until at least 2:00.",
      "Today's feat of strength: clear the paper jam on the first try.",
      "Today's feat of strength: close every browser tab you no longer need."
    ],

    miracles: [
      "The meeting ended ten minutes early. It's a Festivus miracle!",
      "The printer worked on the first try. It's a Festivus miracle!",
      "Someone refilled the coffee without being asked. It's a Festivus miracle!",
      "Inbox zero, however briefly. It's a Festivus miracle!",
      "A parking spot right by the door. It's a Festivus miracle!"
    ]
  }

};
