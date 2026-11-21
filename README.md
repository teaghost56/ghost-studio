# Ghost Studio — portfolio

Plain HTML, CSS and JavaScript. No installation, no build step.

## Open it on your computer

Double-click `index.html`. That's it.

## Put it online with GitHub Pages

1. Create a free account on github.com and sign in.
2. Click **+** (top right) → **New repository**. Name it `ghost-studio`, keep it **Public**, click **Create repository**.
3. On the new page, click **uploading an existing file**.
4. Open this folder on your computer, select **everything inside it** (`index.html`, `project.html`, `404.html`, the `assets` and `images` folders, and this README), and drag it all into the browser window.
5. Click **Commit changes**.
6. Go to **Settings** → **Pages**. Under *Branch*, choose **main** and **/ (root)**, then click **Save**.
7. Wait one or two minutes and refresh. Your site is live at
   `https://YOUR-USERNAME.github.io/ghost-studio/`

To update the site later, open the repository, click **Add file → Upload files**, drag in the changed files and commit. GitHub republishes automatically.

## Where to edit things

| What | File |
|---|---|
| Email, social links, booking line | `assets/js/data.js` → `GS_SITE` |
| Website projects | `assets/js/data.js` → `GS_WEB` |
| Social media projects | `assets/js/data.js` → `GS_SOCIAL` |
| Colours, fonts, spacing | `assets/css/style.css` (top of the file) |
| Studio text, process steps | `assets/js/main.js` → `steps`, `services`, `studio` |

Each project gets its own page automatically at `project.html?p=project-slug`.

### Adding a project

Copy one project block in `data.js`, paste it below, and change the `slug`, `name`, `brief`, `summary` and the rest. The card appears on the home page and its page works straight away.

### Using real screenshots

Drawn mockups are shown by default. To use your own images, put them in the `images` folder and add them to the project in `data.js`:

```js
images: {
  desktop: 'images/olea-desktop.webp',
  mobile: 'images/olea-mobile.webp',
  full: 'images/olea-full-page.webp',
},
```

For social posts, add `image: 'images/rove-post-01.webp'` to any post or story.

Save images as WebP or JPG, about 2000px wide for desktop and 1000px for mobile.

## Files

```
index.html        Home page
project.html      Project page (filled in from data.js)
404.html          Page shown for broken links on GitHub Pages
assets/css/       style.css
assets/js/        data.js (content), ui.js (mockups and cards), main.js (pages)
images/           Your screenshots
```
