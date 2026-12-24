# v1.5 Stage 2 - Value Chain Academy

## New routes
- /academy                  Academy hub: hero, 5 module cards, learning outcomes, module structure
- /academy/upstream         Module 1: Exploration and Production
- /academy/midstream        Module 2: Transport, Storage and Processing
- /academy/refining         Module 3: From Crude to Products
- /academy/distribution     Module 4: Distribution and Delivery
- /academy/marketing        Module 5: Marketing and Retail

## Every module contains
Overview + "Did you know?" + key facts (with sources where figures are real),
step-by-step process stages with images, diagrams, equipment table,
engineering disciplines, safety hazards, business model (revenue/cost drivers, KPIs),
digital opportunities linked to Solutions, and previous/next navigation.
A sticky in-page menu jumps between sections.

## Diagrams (SVG, built in code, animated flow lines)
- Well cross-section (upstream)
- Midstream network: pipeline gas, LNG export route, crude oil (midstream)
- Distillation column with product cuts and boiling ranges (refining)
- Before and after refining (refining)
- Primary and secondary distribution network (distribution)
- Pump price breakdown, gasoline vs diesel, with sources (marketing)

## Replaced files
- src/data/media.ts                    adds 5 academy images
- src/components/layout/navLinks.ts    adds "Academy"
- src/components/layout/Header.tsx     CTA button now shows from 1280px (xl) so 8 links fit
- src/app/industry/[segment]/page.tsx  adds "Go deeper" links to Academy modules

## New files
- src/types/academy.ts
- src/data/academy/ (index, upstream, midstream, refining, distribution, marketing)
- src/features/academy/components/ (TopicCard, TopicHero, TopicSubNav, KeyFacts, ProcessStages,
  EquipmentTable, BusinessPanel, TopicPager)
- src/features/academy/diagrams/ (FlowDiagram, DiagramRenderer and 6 diagram components)
- src/app/academy/page.tsx, src/app/academy/[topic]/page.tsx
- public/images/academy/*.webp (5 AI-generated images, about 0.9 MB)

## What to test
- [ ] "Academy" appears in the header; all 5 modules open from /academy
- [ ] Sub-menu links jump to each section and stay visible while scrolling
- [ ] All 6 diagrams render; flow lines animate; diagrams scroll sideways on mobile
- [ ] Previous / next module buttons work; last module links to Asset Explorer
- [ ] /academy/unknown shows the 404 page
- [ ] /industry/downstream shows links to Refining, Distribution and Marketing
- [ ] Source links open in a new tab
- [ ] Width 320px: no horizontal page scrolling (tables and diagrams scroll inside their box)
- [ ] npm run lint and npm run build pass

## Content notes
- Real statistics are cited (EIA, IGU, IEA, API). Boiling ranges are approximate.
- Diesel price split (Sep 2026) comes from EIA data as published by dieselcostpergallon.com;
  gasoline split (Jan 2026) from EIA data as reported by API. Shares change monthly.
- Images are AI-generated (Microsoft Copilot) and do not show real facilities.
