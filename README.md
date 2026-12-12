# Mayur's portfolio (Next.js)

Dark, cinematic portfolio (huge silver PORTFOLIO title with your photo in front) built with:

- **React 19 + Next.js 16** (App Router)
- **Tailwind CSS 4** for styling, with automatic dark mode
- **GSAP + ScrollTrigger** for smooth entrance, scroll and floating animations (turned off for visitors who prefer reduced motion)
- **Node.js API route + MongoDB** for the contact form: messages are saved to a `messages` collection

## Run it on your computer

You need Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then put your MongoDB connection string in it
npm run dev                  # open http://localhost:3000
```

The site works without MongoDB. The contact form will just say it is not set up yet.

## Make it yours

Almost everything personal is in **`data/site.js`**: name, headline, intro, bio, email, GitHub, LinkedIn, skills and projects.

- **Photo**: the hero uses `public/mayur.png`, a cut-out with a transparent background. It was made from your original photo with the background removed and turned black and white. To change it, cut out a new photo (for example with remove.bg or Canva) and save it as `public/mayur.png`. Set `photo: ''` in `data/site.js` to show a placeholder figure instead.
- **Resume**: put `resume.pdf` in `public/`.
- **Projects**: edit the `projects` list in `data/site.js`. Screenshots live in `public/projects/` and are set with `image:`. A project without one shows a simple drawing from `components/ProjectArt.jsx`.
- **Animations**: all in `components/Motion.jsx`. Add `data-reveal` to anything you want to fade in on scroll, or `data-stagger` to a list.

## Set up MongoDB (free)

1. Create a free cluster at MongoDB Atlas.
2. Under Database Access, add a user. Under Network Access, allow `0.0.0.0/0` (needed for Vercel).
3. Click Connect, then Drivers, and copy the connection string into `MONGODB_URI` in `.env.local`.
4. Messages appear in the `portfolio` database, `messages` collection.

## Upload to GitHub (web)

1. Create a new repository on github.com (for example `portfolio`), and leave it empty.
2. Click "uploading an existing file", then drag in **everything inside** the `portfolio-next` folder, including `.gitignore` (turn on "show hidden files" if you can't see it). Don't upload `node_modules` or `.next` if you have them.
3. Commit.

## Deploy on Vercel (free)

1. Push this folder to a GitHub repository (`.env.local` is ignored, so your password stays private).
2. On vercel.com, choose Add New, then Project, and import the repository.
3. In Environment Variables, add `MONGODB_URI` (and `MONGODB_DB` if you changed it).
4. Deploy. You get a `your-project.vercel.app` link you can share and add a custom domain to later.

## Project structure

```
app/
  layout.js          fonts, metadata
  page.js            the page, section by section
  globals.css        Tailwind theme (colours, light and dark)
  api/contact/route.js   saves contact messages to MongoDB
components/          Nav, Hero, About, Skills, Projects, Resume, Contact, Footer, Motion
data/site.js         your content
lib/mongodb.js       shared MongoDB connection
```
