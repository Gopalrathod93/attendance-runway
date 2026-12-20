# Attendance Runway

Plan subject-wise attendance. See the minimum classes to attend, how many you can miss and where a target is out of reach.

**[Download ZIP](https://github.com/Gopalrathod93/attendance-runway/archive/refs/heads/main.zip)** · Extract the folder and open **`index.html`** in a modern browser. All calculations run locally. No account, server or package install is needed.

## Try the example

Each line is subject, attended, held, remaining. Change DSD to 8, 20, 10 and see why attending every remaining class is still short of 75%.

Edit the inputs to recalculate. Use **Reset example** to restore the defaults. Save changes before closing the tab. The export button downloads the current result.

## How it works

For each subject, the plan rounds required attendance up to a whole class. The recovery column counts consecutive classes needed from today. A 100% target cannot be recovered after an absence. Classes are equally weighted and no rounding or exemptions are assumed. Use your own institution’s target.

## Development

- `core.js` contains the calculation logic without browser dependencies.
- `app.js` handles input, rendering and export. The page loads both scripts directly.
- Run `node --test test.cjs` with Node.js 20 or newer to check the calculation examples and edge cases.

Built with AI assistance. [Explore the full collection](https://github.com/Gopalrathod93#projects).
