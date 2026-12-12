# Mayur's portfolio (Next.js)

**Live site:** https://mayur-patel-eight.vercel.app

Dark, cinematic portfolio (huge silver PORTFOLIO title with your photo in front) built with:

- **React 19 + Next.js 16** (App Router)
- **Tailwind CSS 4** for styling, with automatic dark mode
- **GSAP + ScrollTrigger** for smooth entrance, scroll and floating animations (turned off for visitors who prefer reduced motion)
- **Web3Forms** for the contact form: messages are emailed straight to you, no database or server needed

## Run it on your computer

You need Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # optional: the Web3Forms key is already in data/site.js
npm run dev                  # open http://localhost:3000
```

The site works without the key. The contact form will just say it is not set up yet.

## Make it yours

Almost everything personal is in **`data/site.js`**: name, headline, intro, bio, email, GitHub, LinkedIn, skills and projects.

- **Photo**: the hero uses `public/mayur.png`, a cut-out with a transparent background. It was made from your original photo with the background removed and turned black and white. To change it, cut out a new photo (for example with remove.bg or Canva) and save it as `public/mayur.png`. Set `photo: ''` in `data/site.js` to show a placeholder figure instead.
- **Resume**: put `resume.pdf` in `public/`.
- **Projects**: edit the `projects` list in `data/site.js`. Screenshots live in `public/projects/` and are set with `image:`. A project without one shows a simple drawing from `components/ProjectArt.jsx`.
- **Animations**: all in `components/Motion.jsx`. Add `data-reveal` to anything you want to fade in on scroll, or `data-stagger` to a list.

## Contact form (Web3Forms, free)

Messages from the form are emailed to you by Web3Forms. Your access key is already set as `web3formsKey` in `data/site.js`, so it works with no extra setup. The key is designed to be public.

To use a different form, change `web3formsKey`, or add `NEXT_PUBLIC_WEB3FORMS_KEY` in Vercel (Settings, Environment Variables) and redeploy.

## Upload to GitHub (web)

1. Create a new repository on github.com (for example `portfolio`), and leave it empty.
2. Click "uploading an existing file", then drag in **everything inside** the `portfolio-next` folder, including `.gitignore` (turn on "show hidden files" if you can't see it). Don't upload `node_modules` or `.next` if you have them.
3. Commit.

## Update the live site

Change files in the GitHub repo (open a file and click the pencil to edit, or "Add file" then "Upload files" to replace one with the same name and path). Each commit makes Vercel rebuild and redeploy automatically in about a minute.

## Deploy on Vercel (free)

1. Push this folder to a GitHub repository (`.env.local` is ignored, so your password stays private).
2. On vercel.com, choose Add New, then Project, and import the repository.
3. Deploy. You get a `your-project.vercel.app` link you can share and add a custom domain to later.

## Project structure

```
app/
  layout.js          fonts, metadata
  page.js            the page, section by section
  globals.css        Tailwind theme (colours, light and dark)
components/          Nav, Hero, About, Skills, Projects, Resume, Contact, Footer, Motion
data/site.js         your content
```
