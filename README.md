<div align="center">

<img src="./vantachile-avatar.png" width="176" height="176" alt="vantachile" />

# VANTACHILE

### Car dealership and service center website

A dark, multi page website for a premium dealership in Thessaloniki, with a car catalog, service pages, a loan calculator and every request going to Telegram.

<br />

[![GitHub](https://img.shields.io/badge/GitHub-vantachile-0B1224?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vantachile)
[![Telegram](https://img.shields.io/badge/Telegram-@vantachile-0B1224?style=for-the-badge&logo=telegram&logoColor=2F8CFF)](https://t.me/vantachile)
[![Deployment](https://img.shields.io/badge/Deployment-GitHub%20Pages-0B1224?style=for-the-badge&logo=githubpages&logoColor=2F8CFF)](https://pages.github.com/)

<br />

**Pick a car, book a service and write to us in one tap.**

</div>

---

## Preview

<div align="center">

<img src="./assets/preview/01-home.webp" width="100%" alt="Home page" />

<sub><b>Home</b>: the opening screen and the scroll into featured cars</sub>

<br />
<br />

<img src="./assets/preview/02-inventory.webp" width="100%" alt="Inventory page" />

<sub><b>Inventory</b>: the catalog with its filters and car cards</sub>

<br />
<br />

<img src="./assets/preview/03-vehicle.webp" width="100%" alt="Vehicle page" />

<sub><b>Vehicle page</b>: photos, specifications and the order buttons</sub>

<br />
<br />

<img src="./assets/preview/04-services.webp" width="100%" alt="Service center page" />

<sub><b>Service center</b>: services and the appointment form</sub>

<br />
<br />

<img src="./assets/preview/05-financing.webp" width="100%" alt="Financing page" />

<sub><b>Financing</b>: the loan calculator and the application</sub>

[**Open the live site →**](https://vantachile.github.io/vantachile-auto/)

</div>

---

## Contents

| No. | Section | Description |
|:--:|:--|:--|
| 01 | [Project overview](#01--project-overview) | What the site is |
| 02 | [The idea](#02--the-idea) | What a visitor should be able to do |
| 03 | [Creative direction](#03--creative-direction) | The look and where it comes from |
| 04 | [Interface architecture](#04--interface-architecture) | How the pieces fit |
| 05 | [Image layer](#05--image-layer) | Photography |
| 06 | [Main website](#06--main-website) | Every page in detail |
| 07 | [Motion layer](#07--motion-layer) | Animation |
| 08 | [Panels and menus](#08--panels-and-menus) | Navigation, drawers and galleries |
| 09 | [Visual system](#09--visual-system) | Color and type |
| 10 | [Interaction principles](#10--interaction-principles) | Buttons, forms and messages |
| 11 | [Information architecture](#11--information-architecture) | Site map and visitor paths |
| 12 | [Responsive experience](#12--responsive-experience) | Phones and desktops |
| 13 | [Accessibility and comfort](#13--accessibility-and-comfort) | Current state |
| 14 | [Design decisions](#14--design-decisions) | Choices and reasons |
| 15 | [Development approach](#15--development-approach) | How this auto service site was made |
| 16 | [Working with the project](#16--working-with-the-project) | Setup and editing |
| 17 | [Quality review](#17--quality-review) | Checklist |
| 18 | [Privacy and responsibility](#18--privacy-and-responsibility) | Data and sample content |
| 19 | [Publishing](#19--publishing) | GitHub Pages and previews |
| 20 | [Troubleshooting](#20--troubleshooting) | Common problems |
| 21 | [Credits](#21--credits) | Base template and resources |
| 22 | [Contact](#22--contact) | Where to write |

---

## 01 / Project overview

### One site for sales and service

vantachile is a website for a business that sells premium cars and looks after them. A visitor can browse the catalog, open a car, estimate a monthly payment, ask about a trade in, book service work and write to the team.

Everything runs as static files on GitHub Pages. There is no server, no database and no account system. Telegram is where requests arrive.

### Project details

| Property | Details |
|:--|:--|
| Project name | vantachile |
| Type | Dealership and service center website |
| Location | Thessaloniki, Greece |
| Language | English |
| Currency | US dollars |
| Framework | Next.js 15 with the App Router |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion 11 |
| Hosting | GitHub Pages |
| Contact | [Telegram](https://t.me/vantachile), vantachile@proton.me |

### In numbers

| What | Count |
|:--|--:|
| Cars in the catalog | 8 |
| Services with their own page | 6 |
| Special offers | 4 |
| Team profiles | 4 |
| Client reviews | 4 |
| Showrooms | 1 |

### What the project is not

It is not an online shop. Nothing is paid for on the site, no car is reserved automatically and no loan is approved by it. Each button opens a conversation.

---

## 02 / The idea

### What a visitor came to do

Most people arrive with one of a few goals. They want to see which cars are available, find out what one costs, work out a payment, sell their old car or get theirs serviced. The site gives each goal its own page and a short route to a person.

### Why everything ends in Telegram

A normal form needs a server to receive it, somewhere to store it and someone to check a mailbox. A Telegram link needs none of that. The message is already written when the chat opens, and the visitor decides whether to send it.

### The central idea

> Show the car, answer the obvious questions, then start a chat with the details already filled in.

---

## 03 / Creative direction

### Three ingredients

| Ingredient | Role | Where it shows |
|:--|:--|:--|
| Near black surfaces | A showroom at night | Page background and cards |
| Red accent | Energy and action | Buttons, icons, highlights |
| Chrome grays | Metal and detail | Text, borders, labels |

### Photography

Large car photos carry most of the mood. The interface around them stays quiet so paint colors and shapes stand out.

### Voice

Labels are short. Buttons say what happens next, such as Send Inquiry, Schedule Now or Claim This Offer.

---

## 04 / Interface architecture

### Three layers

```text
+------------------------------------------------------------+
|  LAYER 03   MOTION                                          |
|  entrance animation / reveal on scroll / hover states       |
+------------------------------------------------------------+
|  LAYER 02   PAGES AND COMPONENTS                            |
|  navigation / sections / cards / forms / footer             |
+------------------------------------------------------------+
|  LAYER 01   DATA                                            |
|  lib/config.ts: cars, services, team, offers, contacts      |
+------------------------------------------------------------+
```

| Layer | Responsibility | Change it when |
|:--:|:--|:--|
| 01 | Facts about the business | A car is sold or a price moves |
| 02 | How facts are shown | The layout should change |
| 03 | How things appear | The pace feels wrong |

The most useful habit in this project is to edit `lib/config.ts` first. Many pages read from it, so one change reaches all of them.

---

## 05 / Image layer

### Where photos come from

Car, service and team photos are loaded from Unsplash by URL. The addresses are listed in `lib/config.ts`. Nothing is stored in the repository.

This keeps the project small. It also means a photo can disappear if it is removed at the source, and the pictures may not show the exact car named next to them. A real dealership should use its own photos.

### Image optimization

GitHub Pages cannot resize images on request, so optimization is turned off in `next.config.ts` and the browser loads the files directly.

---

## 06 / Main website

### Navigation

A fixed header with Home, Inventory, Services, Financing, Trade-In, About and Contact. A thin top bar shows Telegram and the city. A red Telegram button stays within reach.

### Home

| Block | What it does |
|:--|:--|
| Hero | Headline, buttons, a quick inventory search and headline numbers |
| Featured cars | A selection from the catalog |
| Services | The service center at a glance |
| Why us | Six reasons with icons |
| Loan calculator | Monthly payment estimate |
| Trade in | Short valuation form |
| Reviews | Sample client stories |
| Contact | Showroom card and message form |

### Inventory

The catalog can be narrowed by search text, make, body type, condition, price range, year and mileage. It can be sorted by featured, newest arrivals, price both ways, year, mileage and horsepower.

| Year | Car | Power | Miles | Price |
|:--:|:--|--:|--:|--:|
| 2024 | Porsche 911 Turbo S Cabriolet | 640 hp | 127 | $249,900 |
| 2024 | Mercedes-AMG GT 63 S E Performance | 831 hp | 342 | $189,900 |
| 2024 | Bentley Continental GT Speed | 650 hp | 89 | $298,500 |
| 2024 | Lamborghini Huracan STO | 640 hp | 203 | $367,500 |
| 2023 | Rolls-Royce Ghost Black Badge | 591 hp | 3,200 | $425,000 |
| 2024 | Ferrari Roma Spider | 612 hp | 156 | $289,000 |
| 2024 | Aston Martin DB12 Volante | 671 hp | 287 | $265,000 |
| 2024 | McLaren 750S Spider | 740 hp | 412 | $339,500 |

### Vehicle page

Each car has its own address. The page shows a photo gallery, key figures (mileage, horsepower, fuel, transmission, drivetrain, year, colors), a description, the equipment list and similar cars. Send Inquiry and Telegram open a chat with a message such as:

```text
Hello! I would like to order the 2024 Porsche 911 Turbo S Cabriolet. Price: $249,900.
```

### Service center

| Service | Price | Time |
|:--|:--|:--|
| Luxury Vehicle Sales | By appointment | Personalized |
| Authorized Service Center | From $195 per hour | Varies |
| Performance Parts and Accessories | Varies | Custom |
| Luxury Financing Solutions | Consultation | 24 to 48 hours |
| Concierge Detailing | From $495 | 4 to 8 hours |
| Climate Controlled Storage | From $595 per month | Monthly |

Every service has a page with a description, what is included and a booking button. The main service page also has an appointment form asking for name, email, car year, make and model, the service, a preferred date and time and a note.

### Financing

The calculator starts with a $250,000 car, $50,000 down, no trade in, 4.99% APR and 60 months, which comes to about $3,773 per month. The formula is the standard amortized loan:

```text
payment = P * r * (1 + r)^n / ((1 + r)^n - 1)

P  amount borrowed
r  monthly interest rate
n  number of months
```

| Tier | Credit score | Sample rate |
|:--|:--|:--|
| Premier | 800 and up | From 3.99% |
| Elite | 750 to 799 | From 4.99% |
| Select | 700 to 749 | From 5.99% |
| Custom | Various | By agreement |

Below the calculator are four steps (Apply Online, Quick Review, Get Approved, Drive Away) and an application form.

### Trade in

Asks for make, model, year, mileage, condition, color, name and email, then writes the Telegram message.

### Specials

Offers can be filtered by vehicle sales, service and financing.

| Offer | Value | Valid until |
|:--|:--|:--|
| Winter Service Special | $299 down to $199 | March 31, 2025 |
| Trade-In Bonus | $1,000 | February 28, 2025 |
| First-Time Buyer Program | Low APR | Ongoing |
| Certified Pre-Owned Sale | Up to $5,000 off | Limited time |

The first two dates have passed. Update or remove them.

### About

The story of the business, core values, the team, awards, the showroom and opening hours. These texts come from the template and are placeholders.

### Contact

Two tabs, general questions and service. It lists Telegram, email, the address and hours, with a link to the map.

### Opening hours shown on the site

| Day | Sales | Service |
|:--|:--|:--|
| Weekdays | 9:00 AM to 8:00 PM | 7:30 AM to 6:00 PM |
| Saturday | 10:00 AM to 6:00 PM | 8:00 AM to 4:00 PM |
| Sunday | By appointment | Closed |

---

## 07 / Motion layer

### How things move

Framer Motion handles the animation. Sections and cards fade and rise when they enter the screen, and most do it only once. Cards and buttons react to hover. Menus and galleries slide or fade when opened.

### Why once

Content that replays its entrance every time you scroll back gets tiring. After the first appearance it stays put.

### A detail for developers

Pages rendered on the server import motion elements from `framer-motion/client`. Importing them the usual way there breaks the build.

---

## 08 / Panels and menus

### Mobile menu

On narrow screens the links move into a panel opened by the menu button.

### Inventory filters

Filters open and close with a button that also shows how many are active. Clear All resets them.

### Vehicle gallery

Photos can be stepped through and opened larger.

### Reviews

Reviews are shown one at a time with controls to move between them.

---

## 09 / Visual system

### Colors

| Role | Value |
|:--|:--|
| Page background | `#0a0a0a` |
| Raised surface | `#171717` |
| Accent | `#ef4444` |
| Muted text | `#a1a1aa` |
| Headings | `#ffffff` |

The full scales live in `tailwind.config.ts`.

### Type

**Montserrat** is used for headings and body text. **JetBrains Mono** is available for technical details.

### Buttons

Primary buttons are solid red with uppercase text. Secondary buttons have an outline.

### Icon

A white V on a dark graphite square, stored in `app/icon.svg`. The icons inside the interface come from Lucide.

---

## 10 / Interaction principles

### One tap to a person

| Where you tap | What the message says |
|:--|:--|
| Send Inquiry on a car | The car name and price |
| Schedule on a service | The service name |
| Claim This Offer | The offer name |
| Schedule Appointment | A request for an appointment |
| Any form | The fields you filled in |

### Visitor stays in control

Telegram opens with a draft. Nothing is sent until the visitor presses Send.

### Required fields

The browser points out required fields that are empty before anything opens.

---

## 11 / Information architecture

```text
/
├── inventory/
│   └── {car}/          8 pages
├── services/
│   └── {service}/      6 pages
├── financing/
├── trade-in/
├── specials/
├── about/
└── contact/
```

### Common paths

1. Home, Inventory, car page, Telegram.
2. Home, calculator, application, Telegram.
3. Services, service page, Telegram.
4. Trade-In, valuation form, Telegram.

---

## 12 / Responsive experience

| Element | Desktop | Phone |
|:--|:--|:--|
| Navigation | Full link row | Menu panel |
| Car cards | Several columns | One column |
| Forms | Fields side by side | Mostly stacked |
| Showroom card | Two columns | One column |

Check the site on a real phone after content changes. Long car names are the first thing to wrap badly.

---

## 13 / Accessibility and comfort

Pages use headings, links and buttons, and most form fields have labels or placeholders.

Still to review:

- Reduced motion preferences.
- Keyboard focus in menus and galleries.
- Labels for fields that only have placeholders.
- Contrast of small gray text.

---

## 14 / Design decisions

### Why many pages?

A car, a service and a loan are different questions. Separate addresses can be shared in a chat and found again.

### Why one data file?

A dealership changes stock often. Keeping the facts in one place makes updates quick.

### Why static hosting?

It is free on GitHub Pages and there is little to maintain.

### Why Telegram labels without the username?

The word Telegram is shorter and reads better on a button. The link still goes to the right account.

---

## 15 / Development approach

### Where it started

The base is **ft-template-automotive**, a Next.js template for car businesses. In its original form it was a fictional dealership called Prestige Motors with showrooms in Beverly Hills, Manhattan and Miami.

### Step by step

**1. New name.** Prestige Motors became vantachile in the titles, description, texts, stock numbers, package name and browser icon.

**2. New place.** Three American showrooms became one in Thessaloniki. Client review locations changed with it. A leftover "Chicago, IL" in the top bar was found on the live site and fixed.

**3. New contacts.** Phone numbers, phone fields and social media icons were removed. Telegram and one email address remain.

**4. Forms that do something.** The template's forms showed a success screen and sent nothing. They now open Telegram with the filled in details.

**5. Order buttons.** Buttons for cars, services, offers and appointments were connected to ready messages.

**6. Safer finance form.** The field for part of a social security number was removed. Date of birth, income and address are left out of the message.

**7. Showroom card.** The narrow card was rebuilt as a wide two column block with a red glow and large buttons.

**8. Static export.** Next.js now produces plain files. Trailing slashes are on so GitHub Pages finds every folder, and the repository name is used as the base path.

**9. Build fix.** The service detail page was changed to use the server friendly version of Framer Motion.

**10. Publishing.** Two workflows were added. One builds the site, the other records the previews in this README.

### What stayed

The page layouts, the component library, the car and service data, the photos and the animation style.

---

## 16 / Working with the project

### Run it locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Run `npm run build` to produce the `out` folder.

### Structure

```text
.github/workflows/
  deploy.yml          builds and publishes
  previews.yml        records the README clips
scripts/record.py     browser recording script
app/                  pages
components/
  layout/             navbar and footer
  sections/           page blocks
  ui/                 button, card, badge, container
lib/
  config.ts           business data
  telegram.ts         message links
assets/preview/       created by the previews workflow
```

### Common edits

| You want to change | Open |
|:--|:--|
| Cars and prices | `lib/config.ts`, `vehicles` |
| Services | `lib/config.ts`, `services` |
| Offers | `lib/config.ts`, `specials` |
| Team and reviews | `lib/config.ts`, `teamMembers` and `testimonials` |
| Address and hours | `lib/config.ts`, `siteConfig` |
| Telegram username | `lib/config.ts` and `lib/telegram.ts` |
| Colors | `tailwind.config.ts` |

### Adding a car

Copy an existing entry, give it a new `id` and `slug`, fill in the figures and photo links, then commit. The new page is created during the build.

---

## 17 / Quality review

### Content

- [ ] Cars match what is really in stock.
- [ ] Prices and rates are current.
- [ ] Sample team, reviews and awards are replaced or removed.
- [ ] Dealer and warranty claims are true.
- [ ] Expired offers are gone.

### Function

- [ ] Every menu link opens.
- [ ] Filters change the list.
- [ ] Each order button opens Telegram with the right text.
- [ ] The map link shows the right place.

### Visual

- [ ] No sideways scrolling on a phone.
- [ ] Photos load on every page.

---

## 18 / Privacy and responsibility

The site stores nothing on a server. Form text is placed in a Telegram link, so it can remain in the browser history of that device. The finance form still has fields for private details even though they are not passed on. Remove them unless you have a real need and a safe way to collect them.

Team members, reviews, business history, statistics and awards are invented template content. Do not present them to customers as fact. Check local rules before advertising loan rates.

Never commit passwords or tokens. The repository and the site are public.

---

## 19 / Publishing

```text
push to main
     |
     v
Deploy to GitHub Pages:  npm ci  >  build  >  publish
     |
     v
Record README previews:  open live site  >  record 5 clips  >  commit
```

### First setup

1. Upload all files to the root of the repository.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Wait for both workflows in the **Actions** tab.

The clips are recorded once. After a design change, open **Record README previews** and press **Run workflow** to record them again.

---

## 20 / Troubleshooting

| Symptom | What to check |
|:--|:--|
| 404 on the site | Pages source is GitHub Actions and the deploy is green |
| Preview images are broken | The previews workflow has finished, then refresh |
| Previews workflow cannot push | Settings → Actions → General → Workflow permissions: read and write |
| Old photos in previews | Run the previews workflow by hand |
| Build fails | Open the first red step in the log |
| New car gives 404 | The `slug` is unique and the deploy ran again |
| Old icon in the tab | Press Ctrl+F5 |

---

## 21 / Credits

### Base template

**ft-template-automotive**. Its readme states that it is provided for use in commercial and personal projects.

### Adaptation

**vantachile**: branding, location, contacts, Telegram flow, showroom card, GitHub Pages setup and previews.

### Resources

Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Lucide, Montserrat, JetBrains Mono, Unsplash photography and Playwright for the previews.

---

## 22 / Contact

<div align="center">

### Looking for a car or a service slot?

<br />

[![Telegram](https://img.shields.io/badge/Telegram-@vantachile-0B1224?style=for-the-badge&logo=telegram&logoColor=2F8CFF)](https://t.me/vantachile)

[![GitHub](https://img.shields.io/badge/GitHub-@vantachile-0B1224?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vantachile)

<br />

vantachile@proton.me

<sub>vantachile / Thessaloniki</sub>

</div>
