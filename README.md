# GiganticLabs website

React + Vite + Tailwind CSS v4 + Framer Motion + Lucide.

## Run
    npm install
    npm run dev        # local dev server
    npm run build      # production build -> dist/
    npm run build:single  # one self-contained index.html -> dist-single/

## Edit content
- `src/data/projects.js`: portfolio projects and filters. Set `image` on a project to replace its concept mockup with an approved screenshot.
- `src/data/site.js`: services, process, FAQ, stats, testimonials, contact details, social links.

## Before launch, replace the placeholders
- Statistics (`stats`): replace the values and set `verified: true`.
- Testimonials: real, approved quotes; set `placeholder: false`.
- Contact email, phone, address (`contactInfo`) and social URLs (`socials`).
- Contact form: copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` to a URL that accepts a JSON POST.
  Without it, the form validates input but tells visitors their message was not sent.
