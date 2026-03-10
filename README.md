# FLaMe Research Lab Website

A Jekyll-based website for the FLaMe (Frontier in Language Understanding and Neural Modeling) Research Lab at IIIT Delhi.

## File Structure

```
flamelab/
├── _config.yml          ← Site settings
├── _layouts/
│   └── default.html     ← Main page template
├── _includes/
│   └── sidebar.html     ← Navigation sidebar
├── _data/
│   ├── news.yml         ← ✏️ Edit this to add news
│   ├── publications.yml ← ✏️ Edit this to add papers
│   └── team.yml         ← ✏️ Edit this to add team members
├── assets/
│   ├── css/main.css
│   ├── js/main.js
│   └── images/          ← 📸 Put photos here
├── index.html           ← Home page
├── research.html        ← Research page
├── publications.html    ← Publications page
├── team.html            ← Team page
├── news.html            ← News page
└── contact.html         ← Join Us page
```

## How to Update Content

### Add a news item → edit `_data/news.yml`
```yaml
- date: "March 11, 2025"
  title: "Paper accepted at ACL 2025"
  body: "Our paper on X has been accepted."
  badge: conf
  badge_text: "ACL 2025"
```

### Add a publication → edit `_data/publications.yml`
```yaml
- year: 2025
  title: "Your Paper Title Here"
  authors: "Author1, Author2"
  venue: "ACL 2025"
  badge: "ACL"
  tags: "2025 mental"
```

### Add a team member → edit `_data/team.yml`
```yaml
# Under phd: section
- name: "Student Name"
  degree: "PhD Student"
  topic: "Research Topic"
  joined: "January 2025"
  image: "assets/images/student.jpg"
  initials: "SN"
```

### Add a photo
1. Upload the image to `assets/images/`
2. Reference it in `_data/team.yml` as `image: "assets/images/filename.jpg"`

## Upload to GitHub

1. Upload ALL these files to your GitHub repo (`flamenlp/flamenlp.github.io`)
2. Make sure GitHub Pages is enabled (Settings → Pages → main branch)
3. Your site will rebuild automatically on every commit
