# Counter & To-Do App

A small web app with a counter and a to-do list, built with plain HTML, CSS and JavaScript. It has no dependencies and no build step.

## Features

**Counter**
- Increase, decrease and reset

**To-do list**
- Add a task (blank tasks are ignored)
- Toggle a task between done and not done
- Delete a task
- See how many tasks are done

The counter and tasks are saved in your browser (`localStorage`), so they are still there after a refresh or after closing the browser. They stay in that one browser and are not synced between devices. If the browser blocks storage, the app still works but starts fresh each time.

## Run it

Download or clone this repository, then open `index.html` in a browser.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure |
| `style.css` | Styling |
| `script.js` | Counter and to-do logic |
