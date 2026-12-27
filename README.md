# Karuppasami_S — Developer Portfolio

A modern, dark-themed personal portfolio website built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Typography:** Space Grotesk & Inter

## Project Structure

```text
d:\portfolio
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── src
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── config
    │   └── siteConfig.ts        # Configurable email, Fiverr, LinkedIn, availability & form endpoint
    ├── data
    │   └── portfolioData.ts     # About, skills, projects, services & workflow data
    └── components
        ├── About.tsx
        ├── Contact.tsx
        ├── Footer.tsx
        ├── Hero.tsx
        ├── Navbar.tsx
        ├── OtherProjects.tsx
        ├── ProjectPreview.tsx
        ├── Projects.tsx         # Featured projects + Case Study modal
        ├── SectionHeader.tsx
        ├── Services.tsx
        ├── Skills.tsx
        └── Workflow.tsx
```

## Running Locally

**Prerequisite:** [Node.js](https://nodejs.org/) (v18 or later recommended).

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Configuration Required Before Deployment

Edit [`src/config/siteConfig.ts`](src/config/siteConfig.ts):

1. **Email Address:** Replace `links.email` with your real email and set `isEmailPlaceholder: false`.
2. **Fiverr Profile URL:** Replace `links.fiverr` with your Fiverr profile URL and set `isFiverrPlaceholder: false`.
3. **LinkedIn Profile URL:** Replace `links.linkedin` with your LinkedIn URL and set `isLinkedInPlaceholder: false`.
4. **Contact Form Backend:** Set `contactFormEndpoint` to a form endpoint (such as Formspree or Web3Forms) to enable live form submissions. Without an endpoint configured, the form validates input and prompts visitors to use your email/Fiverr links or copy their message.

## Deployment

You can deploy this Vite React application directly to **Vercel**, **Netlify**, or **GitHub Pages**:

- **Vercel:** Import the repository, keep the default Vite preset (`npm run build`, output directory `dist`), and deploy.
- **Netlify:** Set build command to `npm run build` and publish directory to `dist`.
