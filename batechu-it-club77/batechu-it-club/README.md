# BATechU IT Club Portal (نادي IT - جامعة برج العرب التكنولوجية)

Web Development I course project (Project 1: University Club Portal). Plain HTML + CSS + JavaScript, no build step.

## How to run
1. Extract the whole ZIP (do not open files from inside the ZIP).
2. In VS Code: File > Open Folder > choose `batechu-it-club`, click "Trust".
3. Right-click `index.html` > Open with Live Server (or just double-click `index.html`).

## Folder structure (keep it exactly like this)
```
index.html  about.html  events.html  event-details.html  members.html
member-profile.html  registration.html  news.html  article.html
projects.html  gallery.html  contact.html  login.html  404.html
assets/
  css/   style.css (entry) + 01-tokens ... 11-print
  js/    firebase-config.js  data.js  store.js  main.js  components.js
         pages/  one script per page
  img/   photos
```
If a script is missing the page shows a red banner naming the missing file.

## Features
14 pages, EN/AR with RTL, dark/light, search + filters, validated forms, event registration with ticket + calendar file,
accounts (sign up / in), gallery lightbox, command palette (Ctrl+K), responsive.

## Firebase (bonus)
Paste your config in `assets/js/firebase-config.js`. Without it everything is stored in the browser (localStorage).

## Deploy
Upload the whole folder (with `assets/`) to the university server, keeping `index.html` at the root.
