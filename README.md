# The Daily Spark

*A little inspiration. A little laughter. A brighter workday.*

The Daily Spark is a small, friendly dashboard to open at the start of the workday. It shows the date, a quote of the day, a "Surprise Me" button with jokes, fun facts and pep talks, and a look that changes with the holidays and seasons.

It is a plain website: HTML, CSS and JavaScript. There is nothing to install and no build step. It collects no information about visitors and has no analytics.

Made by Andy Jafuta.

---

## What's in this folder

| File | What it does | Will you edit it? |
| --- | --- | --- |
| `index.html` | The page's skeleton | Rarely |
| `styles.css` | Layout, fonts, and the page's base colors | Sometimes |
| `js/content.js` | **Every quote, greeting, holiday, surprise, and theme color** | Often |
| `js/dates.js` | The date rules: which theme shows on which day | Rarely |
| `js/app.js` | Makes the buttons work and fills in the page | Rarely |
| `assets/favicon.svg` | The small icon in the browser tab | Rarely |
| `.nojekyll` | An empty file that tells GitHub to publish the files as they are | Never |

---

## 1. Put the files on GitHub

You need a GitHub repository. This project uses one named `The_Daily_Spark`.

**In the browser (easiest)**

1. Open the repository on github.com.
2. On an empty repository, click **uploading an existing file**. On one that already has files, click **Add file**, then **Upload files**.
3. Drag in `index.html`, `styles.css`, `README.md`, and the `js` and `assets` folders. Drag the folders themselves so the files stay inside them.
4. Scroll down and click **Commit changes**.

The `.nojekyll` file is hidden on most computers. It is optional, so don't worry if it doesn't come along.

**With Git (if you prefer the command line)**

```bash
git init
git add .
git commit -m "Add The Daily Spark"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/The_Daily_Spark.git
git push -u origin main
```

## 2. Turn on GitHub Pages

1. In the repository, click **Settings**.
2. In the left menu, click **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Set **Branch** to `main` and the folder to `/ (root)`, then click **Save**.
5. Wait a minute or two. Refresh the Pages screen until it shows "Your site is live at ..."

GitHub Pages is free for public repositories.

## 3. Find and share the address

The address follows this pattern:

```
https://YOUR-USERNAME.github.io/REPOSITORY-NAME/
```

For this project that is:

```
https://jabudda.github.io/The_Daily_Spark/
```

Type the repository name exactly as it is spelled, capital letters included. The same address also appears at the top of **Settings > Pages** once the site is live. Copy it and share it wherever you like.

After the first setup, every change you commit to `main` publishes itself within a minute or two.

---

## 4. Edit the content

Almost everything lives in **`js/content.js`**. Open it in any text editor, or click the pencil icon on github.com to edit it right in the browser.

Three rules cover nearly every edit:

- Text goes between `"quotation marks"`.
- Every item in a list ends with a comma.
- If your text contains a double quote, put a backslash in front of it: `"She said \"hello\" and waved."`

If the page shows a message about `content.js` after an edit, a comma or quotation mark is missing near the line you changed.

### Quotes

Each holiday and season has a `quotes` list. There is also a large `yearRound` list near the bottom of the file.

```js
quotes: [
  "Small progress is still progress. Tiny sparks still light the room.",
  "Your new quote goes here.",
],
```

To add one, copy a line, paste it, and change the words. To remove one, delete its line.

Changing a list also changes which quote lands on which day, so today's quote may change when you save.

### Greetings

- Holidays have two: `greetingToday` (shown on the day) and `greetingSoon` (shown during the countdown).
- Seasons have a `greetings` list. The site rotates through it, one per day.
- `timeGreetings` near the top holds "Good morning", "Good afternoon", and "Good evening".

### Surprises

Each surprise has a `type` and a `text`:

```js
{ type: "joke",  text: "I told my spreadsheet a joke. It didn't laugh, but it did excel." },
{ type: "fact",  text: "Octopuses have three hearts." },
{ type: "boost", text: "You're doing better than you think. Truly." },
```

The type must be `joke`, `fact`, or `boost`. The labels and emoji shown for each type are set in `surpriseTypes` near the top of the file.

### Holidays

Each holiday is one block between `{` and `}`. To add a holiday, copy a whole block, paste it into the `holidays` list, and change the details.

The date is the `when` line. There are two ways to write it:

```js
when: { month: 12, day: 25 }                          // a fixed date
when: { month: 11, weekday: "Thursday", which: 4 }    // the 4th Thursday of November
when: { month: 5,  weekday: "Monday", which: "last" } // the last Monday of May
```

A holiday's theme starts 7 days before the date. Change `countdownDays` in `settings` to adjust that.

For a solemn observance, add `jokes: false` to its block (Memorial Day has this). The year-round jokes then stay out of "Surprise Me" while that theme is showing.

To remove a holiday, delete its whole block.

### Seasons

Seasons show whenever no holiday is close. Each has a `starts` date. They are set to December 1, March 1, June 1, and September 1.

### Colors

**Holiday and season colors** are in `js/content.js`, inside each theme:

```js
colors: { dark: ["#ff8a8a", "#5fd08a"], light: ["#b3261e", "#166a3a"] },
```

Each mode has two colors: the main accent, then a second accent. For text to stay readable:

- **Dark mode** colors should be light and bright.
- **Light mode** colors should be deep and rich.

Searching the web for "color picker" gives you a tool for choosing codes like `#ff8a8a`. Searching for "contrast checker" lets you confirm a color is readable. Aim for a ratio of at least 4.5 against the card background (`#181b26` in dark mode, `#ffffff` in light mode).

**The page's own colors** (backgrounds, cards, text) are at the very top of `styles.css`, under "1. Colors and settings". Dark mode comes first, then light mode.

### Emoji

Each theme has one large `emoji` and a short `confetti` list of small ones. Replace them with any emoji you like. Country flags don't display on Windows, so the site avoids them.

### The Festivus Easter egg

On December 23, a plain aluminum pole appears in the welcome section. Pressing it opens a small window with playful grievances (aimed at printers and pens, never at people), feats of strength, and miracles. Edit the lists in the `festivus` block at the bottom of `js/content.js`, or set `enabled: false` to turn it off.

---

## 5. Preview on your own computer

**Quickest:** double-click `index.html`. It opens in your browser and everything works.

**Closer to the real thing:** run a small local web server. On a Mac, open Terminal in this folder and run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. Press `Control + C` in Terminal to stop it.

### Preview any date

Add `?date=YYYY-MM-DD` to the end of the address to see the site as it will look on another day:

```
index.html?date=2026-10-31        Halloween
index.html?date=2026-11-20        the Thanksgiving countdown
index.html?date=2026-12-23        the Festivus Easter egg
```

This works on the live site too. A banner at the top reminds you that you are looking at a preview.

---

## How the date rules work

1. If today **is** a holiday, that holiday's theme shows.
2. If a holiday is **7 days away or less**, its theme shows with a countdown. When two are close, the nearer one wins.
3. Otherwise the current **season** shows.

Memorial Day, Labor Day, and Thanksgiving are calculated each year. The days around New Year work across the year boundary: on December 28, New Year's Day counts as 4 days away.

The quote of the day is the same for everyone on a given date and stays the same all day. During a holiday countdown each day gets a different quote. On ordinary days the site works through about 50 quotes before any of them repeats.

---

## Accessibility

- Every button works with the keyboard, and keyboard focus is clearly outlined.
- Text and button colors were checked against the WCAG AA contrast standard in both modes, for every theme.
- Decorative emoji are hidden from screen readers. New quotes and surprises are announced.
- Motion is gentle. A **Pause motion** button stops it, and it is off automatically for visitors whose device is set to reduce motion.
- Nothing relies on color alone. Surprise types are written out in words, and countdowns are written as text.

## Privacy

The site has no analytics, no cookies, no sign-in, and loads nothing from other websites. Two preferences (light or dark mode, and motion on or off) are saved in the visitor's own browser so the site remembers them next time. They never leave that browser.

---

## Limitations

- **Dates come from the visitor's device.** If a computer's clock or time zone is wrong, the theme will be too. People in different time zones change over at their own midnight.
- **Seasons assume the Northern Hemisphere** and use simple month-based dates.
- **The holiday list is U.S.-centered** and is only a starter set. Holidays that follow the moon or another calendar (Easter, Lunar New Year, Diwali, Hanukkah, Eid) change date every year and are not built in. You could add one by updating its fixed date each year.
- **Actual dates only.** The site doesn't know when a workplace observes a holiday on a nearby weekday.
- **Emoji look different on each device.** Windows, Mac, and phones each draw them in their own style.
- **The copy button** needs a reasonably modern browser. If copying is blocked, the site says so and the quote can be selected by hand.
- **JavaScript is required.** Without it, the page shows a short note instead of the day's content.
- **Editing a quote list reshuffles the schedule,** so today's quote can change after you save.

## Ideas for later

- More observances, chosen with your team.
- A "quote archive" page showing the past week.
- A way for coworkers to suggest quotes (a shared form, with you adding the good ones).
- Custom illustrations for each theme in place of emoji.
- A Southern Hemisphere option for seasons.
- A print-friendly "quote card" for a desk or bulletin board.
- An installable version that also works offline.
