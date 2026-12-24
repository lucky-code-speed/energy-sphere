# v1.5 Stage 1 - Experience upgrade (home page)

## Replaced files
- src/app/globals.css            design tokens (navy / teal / flame), animations, reduced-motion support
- src/app/page.tsx               new 9-section home page
- src/components/layout/Header.tsx   logo mark, scroll effect, active underline, CTA, mobile menu
- src/components/layout/Footer.tsx   3-column footer with disclaimer

## New files
- src/components/ui/Reveal.tsx           scroll-reveal animation (IntersectionObserver)
- src/components/ui/SectionHeading.tsx   shared section title component
- src/data/media.ts                      image registry (paths + alt text)
- src/data/home.ts                       journey steps, sourced statistics, barrel yield, equipment, scenarios, quiz, roadmap
- src/features/home/components/*         HeroSection, ValueChainFlow, KpiTicker, JourneyOfABarrel,
                                         IndustryInNumbers, SegmentShowcase, EquipmentShowcase,
                                         BeforeAfterDigital, DashboardPreview, KnowledgeQuiz, AboutPoc
- public/images/home/*.webp              9 AI-generated images (about 1.5 MB in total)

## Home page sections
1. Hero - full-bleed image, animated value-chain diagram, simulated KPI ticker
2. Journey of a Barrel - 7-step timeline with key assets and business insights
3. Industry in Numbers - sourced statistics (EIA, IGU) + "what one barrel becomes" chart
4. Segment Showcase - image cards linking to upstream / midstream / downstream
5. Equipment Showcase - carousel: drilling rig, beam pump, compressor station, tank farm, distillation column
6. Before and After Digital - 4 tabbed scenarios linked to solutions
7. Operations Preview - KPI cards, production trend, asset status bars
8. Knowledge Quiz - 3 questions with explanations and score
9. About this POC - pillars, tech stack, roadmap, closing call to action

## What to test
- [ ] Home page loads, hero image shows, ticker scrolls (pauses on hover)
- [ ] "Start the journey" scrolls to the timeline
- [ ] Equipment arrows scroll the carousel; swipe works on mobile
- [ ] Scenario tabs switch content
- [ ] Quiz: answer all 3, see score, "Try again" resets
- [ ] Source links open EIA / IGU pages in a new tab
- [ ] Header: menu works below 1024px; underline marks current page
- [ ] Width 320px: no horizontal page scrolling
- [ ] OS "reduce motion" setting turns animations off
- [ ] npm run lint and npm run build pass

## Notes
- Images are AI-generated (Microsoft Copilot) and do not show real facilities.
- Operational numbers are simulated; industry statistics are real and cited.
