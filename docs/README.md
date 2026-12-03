# Kenya 2030: Close the Gap – team log

A web workbook for the Year 7 Kenya 2030 project. Students choose their form (7A–7G), open their team's case file (6 development indicators) and fill in their log in tabs: Our team, Case file, Steps 1–2, Step 3 strategies, Steps 4–5 plan, Step 6 pitch, Checklist (with teacher sign-off), Mark scheme and Key words.

## Files
| File | What it does |
|---|---|
| `docs/index.html` | The page |
| `docs/style.css` | The design |
| `docs/app.js` | Content (case files, checklist, mark scheme) and how the log works |
| `docs/config.js` | **Your settings: Firebase config, collection name** |
| `firestore.rules` | Firestore security rules |
| `firebase.json` | Firebase Hosting + rules setup |

## Connect Firebase
1. In the Firebase console, open your project (or create one) and add a **Web app**.
2. Copy its config into `docs/config.js` (replace `null`).
3. Turn on **Firestore Database** (Build → Firestore Database → Create database).
4. Copy the contents of `firestore.rules` into Firestore → **Rules**, then **Publish**.

Each team saves to one document, e.g. `kenya2030/7C_2`. If two teams in a form do the same indicator, the teacher view's **＋ Add another group** button adds e.g. *Infant Mortality 2* (`kenya2030/7C_2_2`) with its own password; the list of extra groups is kept in `kenya2030/_groups`. Every box saves on its own and updates live, so teammates on different iPads do not overwrite each other.

## Put it online (choose one)
**GitHub Pages**: push this repo to GitHub → Settings → Pages → Source: *Deploy from a branch* → Branch `main`, folder `/docs` → Save. Your link appears after a minute or two.

**Firebase Hosting**: install the Firebase CLI, then in this folder run:
```
firebase login
firebase use --add      # pick your project
firebase deploy
```

Note: the site uses JavaScript modules, so it will not work by double-clicking `index.html`. Open it through GitHub Pages, Firebase Hosting, or a local server (`npx serve docs`).

## Editing content
- Case files (indicator, figures, snapshot, research tasks, search ideas): `const DATA` in `app.js`.
- Forms: `FORMS` in `app.js`.
- Checklist, pitch rules, pitch planner, mark scheme, key words: the arrays near the top of `app.js`.
- Teacher sign-off: open a team's log from the Teacher view and tick the box under each step on the Checklist. Students only see whether a step is signed off.
