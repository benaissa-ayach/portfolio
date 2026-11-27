# Benaissa Ayach | Developer Portfolio

An internship portfolio for a second-year Digital Development student specializing in Web Full Stack in Rabat, Morocco. It presents Benaissa’s education, skills, and projects, with a downloadable CV and an EmailJS contact form. The interface supports English, French, and Arabic, including right-to-left layout, and saves language and theme preferences in the browser.

## Requirements

- Node.js 22.12 or later and npm for the React and Vite frontend.
- An EmailJS service and template for contact form submissions.

## Run locally

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:5173`. In PowerShell, use `npm.cmd` in place of `npm` if script execution policy blocks the npm launcher.

Fill in the EmailJS settings in `.env.local` to enable contact submissions.

Build and preview the release output with the commands below. Open `/404.html` to preview the error page.

```sh
npm run build
npm run preview
```

## Configure the portfolio

Set the following public build values in `.env.local`, using `.env.example` as a reference. Restart Vite after editing them and rebuild for production.

| Variable | Value |
| --- | --- |
| `VITE_BASE_PATH` | `/` for a root domain or `/repository-name/` for a GitHub Pages project site. |
| `VITE_SITE_URL` | The public site URL, including the project path where applicable. Used for canonical and social preview URLs. |
| `VITE_EMAILJS_SERVICE_ID` | The ID of the EmailJS service connected to your mail provider. |
| `VITE_EMAILJS_TEMPLATE_ID` | The ID of the EmailJS contact template. |
| `VITE_EMAILJS_PUBLIC_KEY` | The public key from your EmailJS account. |

In the EmailJS contact template, set **To Email** to `benaissaayach13@gmail.com` and **Reply-To** to `{{email}}`. The form sends `name`, `email`, `title`, `message`, and `time`. [EmailJS template setup](https://www.emailjs.com/docs/tutorial/creating-email-template/)

Update the project list and its English, French, and Arabic copy in `src/content.js`. Give each project a unique ID and a technology list for filtering. Optional `repository` and `demo` fields add buttons for verified links. Add a `screenshot` field with a filename from `public/` to show an image in the gallery. Keep the CV PDF and social preview in `public/` so Vite includes them in the build.

## Deploy with GitHub Pages

1. Push the source and `package-lock.json` to your GitHub repository. In **Settings → Pages**, set **Source** to **GitHub Actions**.
2. In **Settings → Secrets and variables → Actions → Variables**, set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`. All Vite values are visible in the browser bundle.
3. Open **Actions** and run the Pages workflow in `.github/workflows/pages.yml`. The workflow builds the relative paths for Pages and deploys `dist/`, including `404.html`.

GitHub Pages serves the static site, and the form submits directly to EmailJS. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Vite Pages deployment guide](https://vite.dev/guide/static-deploy.html#github-pages)

For same-host Apache deployments, set `ErrorDocument 404 /404.html` in the virtual host or in `.htaccess` when your host allows it. For Nginx, use `error_page 404 /404.html;` in the server block and have your static location return HTTP 404 for missing assets and paths. GitHub Pages handles the generated error page automatically. [GitHub Pages custom 404 documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site)

## Project layout

```text
portfolio/
├── .github/workflows/pages.yml  GitHub Pages build and deployment
├── api/                        Legacy PHP contact scripts
├── public/                     Portraits, project imagery, social preview, CV, favicon
├── src/                        React components, styles, and localized content
├── .env.example                Frontend configuration template
├── index.html                  HTML entry point and metadata
├── package.json                Frontend dependencies and scripts
├── package-lock.json           Reproducible dependency versions
└── vite.config.js              Vite config and 404 build
```

The CSS3 and Visual Studio Code logos come from [Devicon](https://github.com/devicons/devicon). Other technology brand marks come from [Simple Icons](https://simpleicons.org/).
