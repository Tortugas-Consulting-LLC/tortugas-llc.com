# Tortugas Consulting, LLC - Website

Modern Hugo-based website with Tailwind CSS, deployed via GitHub Actions.

## Overview

Complete rebuild of tortugas-llc.com, migrated from Assemble.io to Hugo with modern tooling.

**Live Site**: https://tortugas-llc.com

## Tech Stack

- **Hugo** v0.158+ (Extended) - Static site generator
- **Tailwind CSS** v3.4 - Utility-first CSS
- **Vanilla JavaScript** - No jQuery
- **GitHub Actions** - Automated deployment
- **GitHub Pages** - Hosting

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Visit http://localhost:1313 to preview the site.

## Project Structure

```
├── config/           # Hugo configuration
├── content/          # Markdown content
│   ├── _index.md
│   ├── about.md
│   └── portfolio/    # 6 portfolio projects
├── layouts/          # HTML templates
├── assets/           # CSS, JS, images
└── static/           # Static assets
```

## Content Management

### Add Portfolio Project

```bash
hugo new portfolio/project-name.md
```

Edit frontmatter:
```yaml
---
title: "Project Name"
technologies: [PHP, React]
services: [Development, Architecture]
website: "https://example.com"
---
```

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/): `type: summary`, in the
imperative and lowercase, such as `fix: stop the menu wrapping on phones`. An optional scope names
the area, as in `feat(work): add a golf drawing`.

| Type | Use for |
| --- | --- |
| `feat` | Something visitors will notice: pages, sections, drawings, design changes |
| `fix` | A bug, broken link or layout problem |
| `content` | Wording and case studies only |
| `docs`, `style`, `refactor`, `perf`, `build`, `ci`, `chore` | Their usual meanings |

## Deployment

Automatic deployment on push to `master`:

```bash
git push origin master
```

GitHub Actions builds and deploys to https://tortugas-llc.com

## Features

- Modern responsive design
- Carapace brand identity in the Tide palette (tokens in `tailwind.config.js` and `assets/css/main.css`; source kit in Tortugas-Consulting-LLC/logos)
- Mobile-first responsive layout
- SEO optimized
- Fast static site generation
- Automated CI/CD

## URLs (Preserved for SEO)

- `/` - Homepage
- `/about/` - About
- `/portfolio/` - Portfolio
- `/kansas-life/`, `/young-life-wichita/`, etc. - Projects

## Legacy

Old Assemble.io site preserved in `legacy` branch.

## Contact

**Tortugas Consulting, LLC**
- Email: projects@tortugas-llc.com

---

Built with [Hugo](https://gohugo.io/) and [Tailwind CSS](https://tailwindcss.com/)

## Nib, the mascot

The drawings are inline SVG files in `assets/nib`, added to a page with
`{{ partial "nib.html" "<name>" }}`. In each file, the `.an` group is the part that moves;
`assets/css/main.css` sets the movement per drawing (`.s-<name>`). Movement stops for visitors
who prefer reduced motion.

A work page picks its drawing and background with `scene` and `tint` in its front matter,
where `tint` is the name of a ground color, such as `leaf`.

The [logos repository](https://github.com/Tortugas-Consulting-LLC/logos) is the source for the
brand: read its `BRAND.md` and `nib/NIB.md` first. `assets/css/tokens.css`, `assets/logo`, the
favicons and the fonts are copies from it.

Fonts are Caprasimo and Figtree, self-hosted in `static/fonts` under the SIL Open Font License.
