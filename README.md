# Way to Health website

Marketing site for Penn Way to Health.

- [Hugo](https://gohugo.io) builds the pages from `site/content` and `site/layouts`
- [Tailwind CSS v4](https://tailwindcss.com) styles them; the design tokens are in `site/assets/css/main.css`
- `site/assets/js/main.js` handles the menus and the project filter, with no libraries
- [Decap CMS](https://decapcms.org) (formerly Netlify CMS) runs at `/admin`
- Netlify deploys it, with a preview for every pull request

## Working on it

Needs Node 22 or later. Hugo installs with the other packages.

```
npm install
npm run dev            # local server with live reload
npm run build          # production build into dist/
npm run build:preview  # the same, including drafts and future posts
```

Set `ga4` in `site/hugo.toml` to turn on Google Analytics.

## TO DOs
- [x] ~~Create base website template in hugo and netlify~~
- [x] ~~Add images and ensure views are responsive~~
- [x] ~~Create home page~~
- [x] ~~Wire up existing / modified content~~
- [x] ~~Add pulled content from blog, press and publications~~
- [x] ~~Create solution pages (overall)~~
- [x] Wire up existing / modified / new content
- [x] ~~Solution page for health systems~~
- [x] ~~Wire up existing / modified / ~~new content
- [x] ~~Solution page for health plans~~
- [x] ~~Wire up existing / modified /~~new content
- [x] ~~Solution page for researchers~~
- [x] ~~Wire up existing / modified / new content~~
- [x] ~~Projects page. This is an ongoing task. ~~
- [x] ~~Wire up existing / modified / new content~~
- [x] ~~Create about page~~
- [x] ~~Wire up existing / modified / new content~~
- [x] ~~Create press and publications highlights page~~
- [x] ~~Create press page~~
- [x] ~~Wire up existing / modified / new content~~
- [x] ~~Create publications page~~
- [x] ~~Wire up existing / modified / new content~~
- [x] ~~Create company blog page~~
- [x] ~~Wire up existing / modified /new content ~~
- [x] ~~Create engg blog page~~ Not doing as separate
- [x] ~~Create team page~~
- [x] ~~Wire up existing / modified / new content~~
- [x] ~~Add FAQ page (needed?)~~ - not doing
- [x] ~~Add Modules / platform page~~
- [x] ~~Wire up existing / modified / ~~new content
- [x] ~~Add search to case studies~~
- [x] ~~Need a 404 page. In place but need to get Hugo to use the designed page instead of the default. Done with designed page~~
- [x] ~~Add content for company blog~~
- [x] ~~Use isotope for landing and case study page~~
- [x] ~~Get isotope based tabs to work~~
- [x] ~~Add content for ABC.~~ Merged with blog content. 
- [x] ~~Rationalize content to use the same terminology re condition, outcome, intervention. Especially platform features used. ~~
- [x] ~~Fix formatting with individual markdown pages
- [x] ~~Show platform features used boxes in individual project pages
- [ ] Add page for devices under Platform
- [ ] Add page for integrations under Platform.
- [ ] Add release notes page
- [ ] Migrate to actual domain name
- [x] ~~Add GA tags~~
- [ ] Turn on indexing
- [ ] Verify front-end checklist (https://github.com/thedaviddias/Front-End-Checklist)
- [x] ~~Create images for each section of platform page~~
- [ ] Add search to publications. Maybe add Algolia later
- [ ] Add preview to content editor
- [ ] Site per study
- [ ] Anti-portfolio page
