# Content inventory: old site to new site

Made for the Portfolio 2.0 redesign, so nothing valuable is lost. "Shortened" means the facts stayed and the words were cut. The full original text is in git history before this branch.

## Pages and features

| Old | New |
|---|---|
| Single-page home with `#home`, `#projects`, `#work-experience`, `#about`, `#beyond-screen`, `#resume`, `#contact` | Same anchors, redesigned, plus `#m2` |
| `/projects/bullishai` (12 stages) | Same address, 6 chapters. Details are in expandable lists |
| `/experience/portucana` (10 stages) | Same address, 8 chapters. Details are in expandable lists |
| Not available | `/m2` (studio) and `/about` (longer story, education, photos) |
| Contact form, Neon storage, Resend email, two hidden spam traps | Kept. It now reports failure honestly when neither storage nor email works |
| Cmd/Ctrl + K menu | Kept, with more destinations |
| Pop-up viewer for images and PDFs | Kept |
| Not available | Sitemap, robots file, favicon, share images, structured data, page-level canonicals |

## Experience

| Item | New home |
|---|---|
| Portucana, Classroom Support, Community Safety, HEADStart, MyWorship | Experience timeline |
| Aramark, Butcher's Block, KFC, McDonald's | "Earlier customer-facing work" under the timeline |
| Student Support Desk, Handshake AI, Mercor, Outlier AI (from LinkedIn) | Added to the timeline |
| MyWorship | Labelled Volunteer, matching the letter and the resumes |

## Projects

| Item | New home |
|---|---|
| BullishAI: 11 screenshots, video, live link, code | Home feature and case study |
| FlexBeats, Chem-AR, Urban SWAT, QuickTutor, Interactive Portfolio | "And six more" on the home page |
| Apple Website Clone | Renamed "Product page study", with the collaborator credited |
| Chem-AR live demo link | **Not linked**: it returned a 502 error when checked. The code link stays |

## Photos, certificates and documents

| Item | New home |
|---|---|
| Headshot | Home and `/about` |
| Construction site photo | Portucana case study and `/about` |
| Two team recognition photos | Portucana case study and `/about` |
| Certificate of Awesomeness, Certificate of Appreciation (PDF) | Experience, case study and `/about` |
| MyWorship letter, dashboard and mobile screens | Experience (the letter is also on `/about`) |
| Portucana screens, flows, calendar, list and three emails (anonymised) | Case study |
| Three tennis photos | Home. Two were sideways and are now upright. One was a screenshot and is cropped to the photo |
| Three resumes (PDF) | Their own Resume section with page previews, plus menu and footer. Files unchanged; if a PDF changes, export its pages again to `public/resumes/` |
| Employer logos | `public/logos/`, all vector. Aramark, KFC, McDonald’s, Outlier, Handshake and Dalhousie use official artwork. Butcher’s Block, HEADStart, Mercor, MyWorship and Portucana were redrawn from the image files available |
| Education and four learning areas | `/about` |

No original image or document was deleted from `public/`.

## Removed on purpose

Vanta background, glass cards, gradients, theme switching, autoplay carousels, Lenis smooth scrolling and GSAP. These were decoration or libraries, not content.
