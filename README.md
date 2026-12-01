# Career Achievers — Public Website

A responsive public-facing institute website built with Next.js App Router, TypeScript, Tailwind CSS and Lucide SVG icons. This is intentionally separate from the student/teacher portal.

## Run locally

Requirements: Node.js 20.9+ (Node 22 LTS recommended) and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm start
```

## Pages

- `/` — Home
- `/about` — About, mission, vision, values and faculty
- `/courses` — Course overview
- `/careers` — Careers and candidate interest form
- `/reviews` — Student and parent reviews
- `/contact` — Contact details and enquiry form
- `/enquiry` — Main enquiry page

The navbar is: Home · About · Courses · Careers · Student Reviews · Contact · Enquire Now. There is no login button on the public website.

## Brand system

- Green: `#16A34A`
- Purple: `#8B2CBF`
- Navy: `#0F172A`
- Lavender: `#F3F0FF` (soft surface)
- White: `#FFFFFF`

The logo is served from `public/ca-logo.svg`. It is an SVG wrapper containing the supplied original logo artwork so the mark is preserved faithfully. Interface icons are inline SVGs rendered by `lucide-react`.

## Placeholder content — replace before publishing

Search the project for square-bracketed text (`[ ... ]`). These are editorial placeholders, not real institute claims.

| Location | Placeholder text | Replace with |
|---|---|---|
| `app/page.tsx` | `[1,000+]` | Verified total number of students guided. Remove if you cannot substantiate it. |
| `app/page.tsx` | `[50+]` | Verified number of educators/faculty. |
| `app/page.tsx` | `[95%]` | Verified success rate, with a clear definition and time period. Do not publish an unsupported percentage. |
| `app/about/page.tsx` | `[Add a short introduction ...]` | Institute founding year, founder, location, experience and teaching approach. |
| `app/about/page.tsx` | `[Write 1–2 sentences ...]` | Your actual mission statement. |
| `app/about/page.tsx` | `[Describe the future ...]` | Your actual vision statement. |
| `app/about/page.tsx` | `[List the values ...]` | Your real institutional values. |
| `app/about/page.tsx` | `[Faculty Member 1]` etc. | Faculty names, subjects, qualifications/experience and approved bios. |
| `app/courses/page.tsx` | `[Programme / subject]`, `[Who this programme is for]`, `[Format and duration]` | Actual additional programmes, eligibility, mode and duration. |
| `app/careers/page.tsx` | `[Subject Teacher / Faculty]` | A current real vacancy, role type, location, requirements and responsibilities. Remove the card if there are no vacancies. |
| `app/reviews/page.tsx` | `[Student Name ...]`, `[Course / Batch]`, `[Add a genuine ...]` | Real testimonials, exact approved wording, student/parent attribution and permission to publish. Never invent reviews. |
| `components/Footer.tsx` | `[Institute Address], [City]` | Full official postal address. |
| `components/Footer.tsx` | `+91 [Phone Number]` | Public institute phone number. |
| `components/Footer.tsx` | `[Email Address]`, `hello@example.com` | Official monitored email address; update `mailto:` links too. |
| `app/contact/page.tsx` | `[Full institute address]`, `[City]`, `[PIN code]` | Official address and PIN code. |
| `app/contact/page.tsx` | `+91 [Phone Number]` | Official phone number. |
| `app/contact/page.tsx` | `[Official Email Address]` | Official email address. |
| `app/contact/page.tsx` | `[Days], [Opening time] – [Closing time]` | Actual office hours and holiday schedule. |
| `app/contact/page.tsx` | `Map embed placeholder` | Replace the map placeholder with the institute's verified Google Maps embed. |

### Other content to verify

Course cards currently describe JEE, NEET, Foundation and an additional programme at a high level. Confirm that each is actually offered. Add exact subject combinations, class eligibility, batch timings, course duration, fees (if you want them public), start dates and admission requirements.

The social links in `components/Footer.tsx` are `#` placeholders. Replace them with official Instagram, Facebook and YouTube URLs, or remove the icons.

## Forms and launch checklist

The enquiry/contact and careers forms currently provide client-side validation and a demo success state only. They do **not** send, store or email submissions. Before launch, connect a backend/API route or trusted form service, add server-side validation, spam protection, privacy notice/consent, and a secure process for handling personal information. Do not collect resumes until secure storage and access controls are configured.

Before publishing:

1. Replace all square-bracket placeholders.
2. Remove or substantiate every statistic and success-rate claim.
3. Publish only real testimonials with permission.
4. Confirm courses, vacancies, faculty credentials and contact details.
5. Connect forms and test delivery end-to-end.
6. Add the privacy policy, terms and cookie notice if applicable.
7. Add the final domain, metadata, favicon and social preview assets.


## Motion and visual design update

The public website now includes a lightweight motion layer without adding another animation dependency:

- Scroll-triggered reveal transitions for section content and cards.
- Staggered card entrance timing.
- Floating hero illustration elements and soft ambient pulse.
- Animated hero gradient and subtle dotted texture.
- Lift, scale, gradient-sheen and shadow transitions on buttons.
- Elevated card hover states and animated icon tiles.
- Active navigation underline and animated mobile navigation panel.
- Accessible focus-visible states and reduced-motion support.

The effects are defined in `app/globals.css`. `components/MotionEffects.tsx` uses the browser's `IntersectionObserver` to reveal content as it enters the viewport. No third-party animation library is required.
