# RPN Study — Website Project

A responsive static website for **RPN Study** (`rpnstudy.in`). The project is organised into separate folders so the HTML, CSS, JavaScript and image assets are easy to maintain.

## Project structure

```text
rpnstudy-website/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── images/
│       └── rpnstudy-mark.svg
└── README.md
```

## Preview on your computer

1. Extract the ZIP file.
2. Open the `rpnstudy-website` folder.
3. Double-click `index.html` to open it in a modern browser.
4. Keep the `assets` folder in the same location as `index.html`; the page uses relative paths to load its CSS, JavaScript and logo.

No build tools or package installation are required. Google Fonts load from Google when internet access is available; fallback fonts are included.

## Deploy with GitHub Pages

1. Create a repository, for example `rpnstudy-website`.
2. Upload the **contents** of this folder to the top level of the repository. `index.html` should be at the repository root, with the `assets` folder beside it.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Open the published URL shown by GitHub Pages.

GitHub Pages is for static project sites and is not intended as hosting for an online business, e-commerce site or SaaS service. Review GitHub's current terms before choosing it for a commercial launch.

## Deploy with Cloudflare Pages

1. Sign in at https://dash.cloudflare.com/.
2. Open **Workers & Pages** and create a Pages project.
3. Choose **Connect to Git** and select your GitHub repository.
4. For this plain static site, use no framework and no build command. Set the build output directory to the repository root (`/`).
5. Deploy. Cloudflare will provide a `pages.dev` preview URL.

## Connect `rpnstudy.in`

Add the custom domain inside your hosting provider first, then follow the exact DNS instructions it gives you. The correct records depend on whether you use `rpnstudy.in` or `www.rpnstudy.in`, and where DNS is hosted. Do not delete existing email-related DNS records. If changing nameservers, use only the exact nameservers supplied by the hosting provider.

## Current functionality and limits

The site includes responsive navigation, subject information, feature descriptions and a working three-question sample Mathematics quiz. Quiz scores are only shown in the current browser session and are not saved to an account or database.

This is currently a public information/preview website. It does not yet include student/parent/teacher login, saved progress, a backend database, live classes, payments or an admin panel. Those require a secure backend and should be developed in later phases.
