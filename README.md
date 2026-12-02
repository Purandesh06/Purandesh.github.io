# Cybersecurity Portfolio

A static portfolio website (HTML, CSS and JavaScript). It needs no backend, database or build step.

## Folder structure

```
portfolio/
├── index.html        page content (name, projects, blog, education, toolkit, resume, contact)
├── css/
│   └── style.css     colours, fonts and layout (colours are at the top)
├── js/
│   └── main.js       tabs, "declassify" bars and light/dark theme switch
├── images/
│   └── README.txt    put photo.jpg and resume.pdf here
└── README.md
```

## Run it on your computer

Double-click `index.html`, or run `npx serve` inside the folder and open the address it prints.

## What to edit

| To change | Open | Look for |
|---|---|---|
| Name, intro, projects, education, links | `index.html` | the text you want to change |
| Your photo | `index.html` + `images/` | the comment above `class="photo"` |
| Your resume | `images/resume.pdf` | add your PDF here, or swap in a Drive link in the Resume section of `index.html` |
| Project links | `index.html` | the "View on GitHub" links in the Projects section |
| Colours | `css/style.css` | `--bg`, `--accent` and the other variables at the top |
| Tab behaviour | `js/main.js` | the `show()` function |

## Put it online with GitHub Pages

1. Create a new public repository on GitHub.
2. Upload everything in this folder (keep the folder structure), or use `git add .`, `git commit` and `git push`.
3. Go to **Settings > Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Your site goes live at `https://yourusername.github.io/repo-name` in a minute or two.

## About a backend

A portfolio only shows information, so it does not need one, and GitHub Pages cannot run a backend anyway. If you later want a working contact form, you can add a free service such as Formspree or Web3Forms without writing server code.
