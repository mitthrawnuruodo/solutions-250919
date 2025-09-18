# Lesson Task: BOM (Part 2)

You’ve now learned about **dialogs**, **timers**, **cookies**, **sessionStorage**, and **localStorage**.
Your task is to practice each of these features by making small demos.

## 1. Dialogs
* Create three buttons:
  * One shows an `alert()` with a message.
  * One uses `confirm()` to ask if the user likes JavaScript, then logs the result.
  * One uses `prompt()` to ask for a name.
    * If a name is entered, log `Hello, [name]!`.
    * If canceled or empty, log `No name entered`.

## 2. Timers
* Create a button “Start Countdown”.
* When clicked, start a countdown from 5 seconds:
  * Log `5`, `4`, `3`, … down to `0`.
  * After reaching `0`, log `Time’s up!`.
* Hint: use `setInterval()` and `clearInterval()`.

## 3. Cookies
* Make three buttons:
  * **Set Cookie** → store a cookie `theme=dark` with `max-age=60` (1 minute).
  * **Show Cookies** → log all cookies. If none exist, log “No cookies found.”
  * **Delete Cookie** → remove the `theme` cookie.

## 4. sessionStorage
* Create a button “**Save Session Item**” → store `sessionStorage.setItem("page", "lessonBOM")`.
* Create another button “**Show Session Item**” → log the value of "`page`", or log “No session item found.”
* Create a button “**Clear Session**” → clear all sessionStorage.

## 5. localStorage
* Make a simple theme toggle:
  * Two buttons: “Dark Mode” and “Light Mode”.
  * Clicking them saves `theme=dark` or `theme=light` in localStorage.
  * Add a button “**Show Theme**” → log the stored theme, or log “No theme saved.”
  * Add a button “**Clear Theme**” → delete the theme from localStorage.

## Bonus Challenges
* Modify the countdown so it starts after 2 seconds (use `setTimeout` before `setInterval`).
* Expand the prompt example: ask for a favorite color, and save it to **localStorage** so it **remembers the next time you reload the page**.
