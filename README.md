# Sahil Fulsundar portfolio
## Run (Node 18+)
    npm install
    npm run dev       # http://localhost:5173
    npm run build && npm run preview
## Structure
    public/          resume.pdf, favicon.svg, robots.txt, your photo
    src/data/        profile.js, skills.js, projects.js (edit content here)
    src/components/  Navbar, shared UI
    src/sections/    Hero, Profile, Projects, Contact
## Update content
- Photo: add public/profile.jpg (4:5 crop), set photo:"/profile.jpg" in profile.js.
- Resume: replace public/resume.pdf.
- Projects: copy an object in projects.js; cats must match names in filters. Optional: demo, image.
- Skills: edit the arrays in skills.js.
## Deploy on Vercel
Push to GitHub, then vercel.com > Add New > Project > import the repo > Deploy.
## SEO (after first deploy)
- In index.html add <link rel="canonical">, og:url and og:image with your real URL; keep titles there in sync with your details.
- Submit the URL in Google Search Console, and add it to LinkedIn, GitHub and your resume.
## Checklist
- [ ] Build passes
- [ ] Every nav link, filter and button works on phone and desktop
- [ ] Keyboard Tab reaches everything
- [ ] Repo links open and each has a README
- [ ] Resume downloads and is the right version
- [ ] You can explain every number on the page in an interview
