# Ascend

A planner, habit tracker and journal that installs from the browser and works offline. No account, no server: everything stays on your phone.

## What it does

- **Today, on one screen:** the one thing that matters, your prayers, habits, tasks, this week's goals and a short reflection.
- **Focus timer:** 15 to 90 minutes. The minutes are added to your day and, if you like, to a habit such as "Read". After each session it offers a break, and a longer one after every fourth. It keeps running if you lock the phone or close the app. A chime sounds when the time is up. In another app you get a notification where the phone allows it. Turn on "Keep the screen on" for an exact chime.
- **Prayer times, worked out on the phone with no internet,** for any place. It follows the published methods of Morocco's Ministry of Habous, Algeria, Tunisia, Egypt, Saudi Arabia (Umm al-Qura), the Emirates, Qatar, Kuwait, Jordan and Palestine, Turkey and Indonesia, and the usual international ones. For 68 cities in Morocco, Tunisia, Jordan, Palestine and the Emirates it uses each ministry's own point and horizon allowance. It also shows the time to the next prayer, the Hijri date and a Qibla compass, and can save the next 30 days of prayer times to your phone's calendar.
- **Progress:**
  - how far you have climbed;
  - the last seven days against the week before;
  - a month calendar of how much of each day got done (tap a day to look back, or to tick what you forgot);
  - each habit over 30 days, and your best weekday;
  - your mood, and what tends to come with your better days.
- **Tasks that understand days:**
  - Write "call Sam friday", "dentist on 12 Jan", "in 2 weeks" or "someday", and the task lands on that day.
  - Start a task with `!` to make it the day's one thing.
  - One tap brings over the tasks left open on the last few days.
- **Journal:** for each day, week, month and year, with a recap of each period, what you wrote a month and a year ago, search, and an export as text.
- **On a keyboard:** 1 to 5 switch tabs, N adds a task, F opens the focus timer.
- **From the home screen icon (Android):** long-press it to start a focus session or write in your journal.

## Put it online (GitHub Pages, free)

1. Create an account at github.com.
2. Make a new **public** repository called `ascend`.
3. Choose "uploading an existing file". Drag in everything **inside** this folder, including the `fonts` and `icons` folders, then commit.
4. Open Settings, then Pages. Under "Branch" pick `main` and `/ (root)`, then Save.
5. After a minute or two the app is at `https://YOUR-NAME.github.io/ascend/`.

## Install it on a phone

- **Android (Chrome):** open the link, open the menu, then "Add to Home screen" or "Install app".
- **iPhone (Safari):** open the link, tap Share, then "Add to Home Screen".

Open it once with internet. After that it works without.

## Updating

Upload the new files over the old ones. The next time the app is opened with internet it fetches what changed, and it uses the new version from the launch after that. People's data is not touched.

If you add a new file, also add it to the list at the top of `sw.js` and change the name in `CACHE` there, so the file works offline too.

## Prayer times, honestly

The times come from the position of the sun, worked out on the phone in its own time zone. Where a country publishes its method, the app follows it: the same angles, the minutes the ministry adds for safety, and the way it rounds. Even so, check the times once against your local mosque, and use Fine-tune in the prayer settings for any that differ.

- For Turkey, Diyanet's adjustments differ from city to city, so the times can be a few minutes off.
- The Hijri date follows the Umm al-Qura calendar. If your country sees the new moon a day later or earlier, change "Today's Hijri date" in the prayer settings.

## Good to know

- Each person's plan stays in their own browser. There is no server and no account.
- Clearing browser data deletes the plan. Use You, then Save a backup. Once there are a couple of weeks to lose, Today asks for a backup about once a month.
- Reminders go through the phone's calendar. In the Habits tab, save the habit times or the prayer times as a calendar file, then open it.

## Credits

- Icons: Lucide (ISC licence).
- Fonts: Figtree and Gabarito (SIL Open Font License).
- `horizons.js`: the ministries' city points and horizon allowances come from [mihrab-methods](https://github.com/MihrabHQ/mihrab-methods), whose authors fitted them to the ministries' published timetables. That file stays under the Mozilla Public License 2.0.
