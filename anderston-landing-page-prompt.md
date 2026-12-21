# Commercial Fit-Out Call Funnel Builder Prompt — Anderston Group Ltd

> **Before you build: open items to confirm with Iain.** Everything marked **[CONFIRM]** below is missing from the onboarding form or needs sign-off before launch. Do not guess at these on the live page.
>
> 1. The phone number to show on the page. The form gave 07740 195765, which looks like a mobile. Check Iain is happy for it to be public, or get an office number.
> 2. Years in business and number of completed projects. Also: are we allowed to name Anderson Strathern and Eden Mill on the page, and what was each job (type of space, location)?
> 3. Testimonials, or a Google review rating and count.
> 4. Which project photos to use for the hero. Photography is now supplied (see Part 1, item 8); pick the strongest finished-interior shot.
> 5. Does Anderston offer in-house design, or do they deliver to the client's designer or architect? Or both? This changes the mechanism and FAQ copy.
> 6. Which sectors to lead with: retail, hospitality, office, leisure, other? The form says "key decision maker in a business" only.
> 7. Typical programme length and whether they work out of hours or phase works around live trading. Do not claim either until confirmed.
> 8. Subdomain for the funnel (suggested: `enquire.anderstongroup.co.uk`).

---

## What this is

You are going to build a high-converting landing page funnel for cold traffic: business owners and key decision makers across Scotland who are planning a commercial fit-out or shopfit.

This funnel is designed for Meta Ads, where the visitor does not really know the brand yet.

The visitor is a business owner, managing director, operations director, property or facilities manager, or brand owner. They are responsible for a commercial space (shop, restaurant, bar, office, showroom or similar) and are considering or actively planning a fit-out or refit.

This is a B2B page. The visitor is spending company money, is accountable to others for the result, and cares about opening dates, trading disruption, budget control and whether the finished space matches what was designed.

Make the website visually appealing and aesthetic but still mainly focus on converting and CTAs.

The goal is to turn cold traffic into qualified booked calls with Anderston Group. In month one, the client's stated goal is **a single viable, warm lead for a suitable project with a reasonable budget.** Quality over volume. The page should filter hard.

The funnel must feel human-made, clean, fast, direct, and conversion-focused.

No AI slop.
No fake-looking SaaS design.
No vague copy.
No random graphics.
No unnecessary pages.
No navigation leaks.

---

## PART 1: CLIENT DETAILS

Fill this section before building.

1. **Business name**
   Anderston Group Ltd (use "Anderston Group" on the page).

2. **Offer**
   What service does the company provide?
   Commercial fit-out and shopfitting. A design-led, all-trades main contractor with trades in house and its own full joinery workshop and spray shop.

   **Area** = All of Scotland.

3. **Ideal customer**
   Who should complete the form and book a call?

   Key decision makers in a business (owners, MDs, directors, operations, property or facilities leads) planning a commercial fit-out or shopfit anywhere in Scotland, with a project budget of £25,000 or more.
   (NOTE: sectors not specified on the intake form. **[CONFIRM]** priority sectors on the onboarding call. Until confirmed, write copy that works across retail, hospitality and workplace, and qualify by budget, role and timeline, not by sector.)

4. **Main outcome**
   A commercial space delivered exactly as it was designed: the original design intent protected from drawing to handover. One accountable contractor, trades in house, and bespoke joinery and finishes made in their own workshop and spray shop instead of outsourced.

5. **Main CTA**
   What should the main button say?

   **Book Your Fit-Out Consultation**
   (Alternates for secondary buttons: "Discuss Your Project", "Tell Us About Your Space". Never "Submit", "Learn More" or "Get Started".)

6. **Qualification form/survey embed code**

   Use this exact GHL embed code. Do not change the form ID, attributes or script.

   ```html
   <iframe
       src="https://api.leadconnectorhq.com/widget/form/CYOqh5xNotoSwlq3rIlR"
       style="width:100%;height:100%;border:none;border-radius:8px"
       id="inline-CYOqh5xNotoSwlq3rIlR"
       data-layout="{'id':'INLINE'}"
       data-trigger-type="alwaysShow"
       data-trigger-value=""
       data-activation-type="alwaysActivated"
       data-activation-value=""
       data-deactivation-type="neverDeactivate"
       data-deactivation-value=""
       data-form-name="Anderston Form"
       data-height="697"
       data-layout-iframe-id="inline-CYOqh5xNotoSwlq3rIlR"
       data-form-id="CYOqh5xNotoSwlq3rIlR"
       data-cookie-consent="true"
       data-cookie-consent-provider="auto"
       title="Anderston Form"
   >
   </iframe>
   <script src="https://link.msgsndr.com/js/form_embed.js"></script>
   ```

   Wrap the iframe in a container with `min-height: 697px` (matching `data-height`) so there is no layout shift while the form loads. Load `form_embed.js` once only, at the end of the form section or before `</body>`.

   The redirect to thank-you.html is set in the GHL form settings, not in the page code. **[CONFIRM]** the form's on-submit redirect points to the live thank-you.html URL once the domain is set.

7. **Pricing qualification** (use on the page to filter low-budget traffic)
   Minimum project budget accepted: £25,000.
   Average project value is around £125,000.
   Starting prices per service: not provided.
   Weave the £25,000 minimum into the hero trust strip or an FAQ answer ("What size projects do you take on?") so unqualified traffic self-filters before booking. Do not hide the minimum. It is the qualifier.
   **Never show the client's gross margin on the page. It is internal only.**

8. **Proof**
   Use any of the following:

   - Project photos (supplied, three Google Drive folders, roughly 100 professional photos in total):
     - **Anderson Strathern** (20 photos): https://drive.google.com/drive/folders/1nloZAQ4KLe4ANlBi91i5fG4LOkC_gIlE
     - **Eden Mill** (folder named "GLA_JRRD_Eden Mill", 55+ photos plus an "Eden Mill x BoConcept" PDF): https://drive.google.com/drive/folders/1sxKFpl6HSyWjNX_HLR3P3Hru_mUBZGVW
     - **Highlights** (22 photos, a mix of projects): https://drive.google.com/drive/folders/1-bvx2_8v8RF8ONljafz1F85pSvlrFWQi

     How to use them:
     - The build tool cannot read Google Drive links. Download the chosen photos into `/funnel/images/` before building, and reference them by local path.
     - The originals are 1–11MB each. Resize to a max of 1920px wide (1200px for grid images), export as WebP (with a JPG fallback if needed), and keep each file under about 300KB. Rename files descriptively (e.g. `anderson-strathern-reception.webp`), not camera names like `P1000367-Enhanced-NR-Edit.jpg`.
     - Use 8–12 images across the page, not all 100. Pick finished, well-lit interiors first, then joinery and finish close-ups.
     - Use the best Highlights or Anderson Strathern shot for the hero. Use a mix of all three folders in the proof gallery so it shows range.
     - Write alt text describing what is in each photo.
     - Captions: project name + type of space only, e.g. "Anderson Strathern, office fit-out" or "Eden Mill". **[CONFIRM]** the project type, location and permission to name each client before launch. Until confirmed, use the folder name only and do not invent locations, sizes, programmes or outcomes.
   - Testimonials: **[CONFIRM — not provided]**
   - Google review rating and count: **[CONFIRM — not provided]**
   - Specific project examples with outcomes: Anderson Strathern and Eden Mill are the two named projects. Outcomes, locations and scope: **[CONFIRM — not provided]**
   - Years in business: **[CONFIRM — not provided]**
   - Number of completed projects: **[CONFIRM — not provided]**
   - Average project value: around £125,000 (confirmed on intake form)
   - Coverage: all of Scotland (confirmed)

   **Confirmed trust signals (OK to use):**
   - **CITB Partner**: Anderston runs a CITB-accredited course.
   - **Constructionline** member.
   - In-house trades plus a full joinery workshop and spray shop (confirmed capability, not a badge).

   IMPORTANT: Use only the CITB and Constructionline credentials above. Do not invent or imply any other accreditations, awards, trust marks or badges (no SafeContractor, CHAS, NHBC, Which?, Checkatrade, etc.). Do not recreate official logos from memory. Use text badges, or labelled placeholder slots where the real logo files will go. If proof assets are missing at build time, use clearly labelled image placeholder blocks (minimum 400px tall) and a company credibility block built only from confirmed facts. Never fabricate reviews, ratings, client names, brand names or project counts.

9. **Brand direction**
   Paste brand colours, fonts, logo notes, image links, or visual preferences.

   Design-led, architectural, premium. It should look like a firm that cares about finish and detail, because that is the whole pitch. Think material close-ups (timber, joinery, spray-finished surfaces), finished interiors and confident whitespace. Not a generic "builder" look.
   Use the same colour scheme as this site: https://www.anderstongroup.co.uk. If you are unable to fetch the colours, tell me and I will screenshot the client's main site for you to use as inspiration.
   Instagram for visual reference: https://www.instagram.com/anderstongroup

10. **Tracking codes**

    Google Tag Manager HEAD code:
    [NONE PROVIDED — client has no Meta Pixel installed yet. Meta Business Manager ID for setup: 1665182381752144]

    Google Tag Manager BODY code:
    [NONE PROVIDED]

    Other tracking codes:
    [NONE PROVIDED]

    If no codes are provided, create clearly labelled placeholder comments in every HTML file.

---

## PART 2: FUNNEL STRUCTURE

Build a two-page paid media funnel.

The funnel must contain these exact pages:

**landing.html**
Commercial fit-out and shopfitting landing page with brief sales copy and the qualification form/survey.

**thank-you.html**
Confirmation page telling the prospect that they will receive a call.

Also create:

- privacy.html: simple privacy policy placeholder (UK GDPR wording, company name Anderston Group Ltd).
- terms.html: simple terms of service placeholder.
- styles.css: all styling.
- script.js: lightweight JavaScript for UTM handling, sticky CTA, FAQ accordion, and redirect helpers if needed.

Do not create a React app unless specifically requested.
Do not use Next.js.
Do not use Tailwind unless specifically requested.
Use clean vanilla HTML, CSS, and JavaScript.
Return a full file tree first, then provide the complete code for every file.
Do not leave unfinished sections.

---

## PART 3: FUNNEL FLOW

**Step 1: Landing page**
The prospect lands on: landing.html

The landing page sells the value of working with Anderston Group (through brief copy and multiple project photos) and pushes the visitor to complete the qualification form or to call the number on the site. Use **07740 195765** for now (**[CONFIRM]** this is the number Iain wants displayed before launch).

Every primary CTA must scroll to the form/survey section.
Put the actual form/survey section underneath the hero section.
There must also be a click-to-call phone number placed on the site that a prospect can call.
No navigation menu. Footer links only: Privacy Policy and Terms of Service.

**Step 2: Form/survey completion**
After completing the form on the landing page, qualified prospects are redirected to the thank-you page: thank-you.html

**Step 3: Thank-you page**
One job: make sure the prospect knows they will receive a call and a text to briefly discuss their project, timeline and budget.

Use this structure:

Headline: "Thanks — We'll Be In Touch Shortly"
Subheadline: "Here's what happens next so you know what to expect."

Step 1: "Keep your phone nearby. Someone from Anderston will call you shortly to talk through your space, your timeline and your budget."
Step 2: "You may also get a text from us. Reply to it so we can confirm your details and line up the right person for your project."
Step 3: "If you have drawings, a design pack or photos of the space, have them to hand. It helps us give you a straight answer faster."

Reinforcement line: "We'll be in touch very soon. Make sure your phone is on and you can take a short call."
Help line: "If you don't hear from us within [X hours — CONFIRM], call us directly on 07740 195765."

Images: show 3–4 images of past projects from the supplied photo folders (Part 1, item 8), different from the ones used in the landing page hero.
FAQs: use the same FAQ section that is on the main page.

---

## PART 4: LANDING PAGE COPY STRATEGY

The landing page is for cold traffic.

Assume the visitor:
- Does not know the brand.
- Is a busy decision maker spending business money, and is accountable for the result.
- Has probably been burned before: by a contractor who value-engineered the design into something cheaper, by juggling separate trades, or by a fit-out that ran late and cost them trading days.
- Is probably on mobile, scrolling between meetings.
- Needs a clear reason to trust this company within 5 seconds.

Write at a 6th grade reading level. Professional, not chatty. Plain business English.
Use short sentences.
Use short paragraphs.
One idea per section.
Use "you" and "your business" much more than "we".

Never use hype words like:
Revolutionary
Game-changing
Unlock
Unleash
Supercharge
Elevate
Cutting-edge
Seamless
Transformative
Bespoke solutions (as filler)
Dream (used lazily)

Do not use exclamation marks.

Do not name competitors on the page. (For context only: the client sees Splintr, Thomas Johnston, Allstar Joinery, Fit Out Scotland and Barbour Fit Out as their main competitors. Position against the typical "main contractor who subcontracts everything and waters down the design", without naming anyone.)

If proof is weak or missing, use a company credibility block built only from confirmed facts: average project value (~£125k), all-Scotland coverage, in-house trades, own joinery workshop and spray shop, CITB Partner, Constructionline. Do not invent any other accreditations.

Every section headline must be 8 words or fewer. Every section subline must be 1 sentence maximum. Body copy per section: 3 sentences maximum.

If a section has a real image available, the image IS the content. Copy is a caption, not an explanation.

The page should feel like a premium, design-led fit-out firm's website with multiple CTAs, not a website full of text. Ruthlessly cut any copy that repeats an idea already stated earlier on the page.

---

## PART 5: LANDING PAGE SECTION ORDER

Build landing.html with the following sections in this exact order:

### 1. Hero section
Include:
- Small eyebrow line that qualifies the visitor (e.g. "For businesses across Scotland planning a fit-out or shopfit.").
- Clear headline focused on the outcome for the business, built around design intent (e.g. "Your space, built exactly as it was designed.").
- One-sentence subheadline explaining what the company does and for whom (e.g. "Design-led commercial fit-out and shopfitting, with every trade, our own joinery workshop and our own spray shop under one roof.").
- Primary CTA button.
- Friction-killer line below the button (e.g. "Free. Takes under 2 minutes. No obligation.").
- Small trust strip using confirmed proof only: "Projects from £25,000" · "Covering all of Scotland" · "CITB Partner" · "Constructionline". Add years in business only once confirmed.
- The CTA button should scroll to the form/survey section.

Avoid generic CTAs like: Submit / Learn More / Get Started.
Full-bleed background image (use the strongest finished commercial interior photo from the supplied Highlights or Anderson Strathern folders, see Part 1, item 8).
NO flat colour background in the hero. Dark overlay on the image so text is readable.
Eyebrow line, headline, subline, and CTA centred over the image. Hero must be 90–100vh tall on desktop, 80vh on mobile.
The image does the selling. The copy is minimal.

### 2. Social proof strip
Acceptable formats:
- Review ratings (only if confirmed with client)
- Short client testimonial quote (only if a real one is provided)
- Number of projects completed (only if confirmed)
- Average project value (around £125,000, confirmed)
- Years in business (only if confirmed)
- CITB Partner and Constructionline (confirmed)
- Client brand logos (only if real logos and permission are provided)

Do not create fake logos. Do not invent client names or accreditations. If proof figures are unconfirmed, use placeholder slots clearly marked for replacement.

### 3. Problem section
Describe the pain from the business decision maker's perspective.

Common commercial fit-out pain points:
- The finished space doesn't match the design. Details get "value-engineered" out.
- Juggling a main contractor and a chain of subcontractors nobody fully controls.
- Bespoke joinery and finishes outsourced, so quality and lead times slip.
- Programmes overrunning and pushing back opening or trading dates.
- Nobody owning the problem when something goes wrong.

Use 2 to 4 short blocks.
Make the visitor think: "That is exactly what I'm worried about."
Do not over-dramatise. Do not make it too long.
Maximum 4 pain point blocks. Each block: 5-word bold headline + 1 sentence only.
No more. Use a dark or off-white background to contrast with the hero.

### 4. Mechanism section
Explain what makes Anderston different and why their process works.
Keep it concrete. No vague claims.
This section answers: "Why will this company deliver the design properly when others haven't?"

The client's stated differentiator is: **"We are a design-led business where hitting the original design intent is the most important thing."** They are an all-trades main contractor with trades in house and a full joinery workshop and spray shop.

Build the mechanism around exactly that:
- **Design intent comes first.** The original design is the brief they build to, not a starting point to cut back from.
- **Trades in house.** One contractor, one team, one point of accountability.
- **Own joinery workshop.** Bespoke counters, displays, panelling and fixtures made by their own joiners.
- **Own spray shop.** Finishes controlled in-house, matched to the spec.

Do not invent process steps, guarantees, timeframes, warranties or systems the client has not confirmed. **[CONFIRM]** whether to add "in-house design" or "we work with your designer/architect" once Iain answers open item 5.

Lead with a large, full-width project photo or a 2-column image grid (ideally workshop or spray shop shots next to the finished installed piece). Put the 3–4 differentiator points as short overlaid captions or alongside the image, not as standalone text blocks floating on white.

### 5. How it works
Use exactly 3 steps.
- Step 1: Tell us about your project (takes under 2 minutes).
- Step 2: Book a free consultation call with the team.
- Step 3: Get a clear plan, honest programme and accurate price.

Each step: 4 to 8 word title + one plain sentence.

### 6. What you get from the call
Use 3 to 5 concrete bullets.
Examples:
- A clear view of what your fit-out would involve and how long it would take.
- An honest read on whether your budget matches your design.
- Advice on where in-house joinery and finishes can protect the design.
- Answers to your questions before you commit to anything.
- A straight conversation with no pressure and no hard sell, including whether we are the right fit.

### 7. Proof section
Use the strongest available proof from Part 1.
Priority order:
1. Finished project photography (ideally design render or drawing next to the finished space, showing the design intent was hit).
2. Named client testimonials with project details (business type + location + outcome).
3. Video testimonials if available.
4. Google review screenshots.
5. Credibility figures: average project value, years in business, CITB Partner, Constructionline.

Use 4–5 proof items.

If testimonials are too long, shorten them into punchy cards while preserving the real meaning.
This section must be visually dominant. Use a full-width image gallery or a 2×2 grid of project images.
Each image gets a 1-line caption only (project name + type of space, e.g. "Anderson Strathern, office fit-out"). Use real photos from all three supplied folders (Anderson Strathern, Eden Mill, Highlights). Do NOT skip this section or replace it with text.
No testimonial cards with grey backgrounds and speech marks. If a testimonial is used, overlay it on a project image with a dark background.

### 8. FAQ
Create 4 to 6 FAQ items using an accordion.
Answer real cold-traffic B2B objections.
Suggested questions:
- What happens after I fill in the form?
- We're still at the design stage. Is it too early to talk?
- What size projects do you take on? (Answer: projects start from £25,000, and our average project is around £125,000.)
- Do you work with our designer or architect, or do you design too? (**[CONFIRM]** answer with Iain.)
- What if our budget doesn't match the design? (Answer honestly: we'll tell you early and help you protect the parts of the design that matter most. Don't promise savings.)
- What areas do you cover? (Answer: all of Scotland.)

Keep answers short and honest. Do not over-promise. Do not promise out-of-hours working, fixed programmes or guarantees unless confirmed.

### 9. Form/survey section
Include:
- Short headline (e.g. "Tell us about your project").
- One-sentence reassurance (e.g. "It takes under 2 minutes and there's no obligation.").
- The exact GHL embed code from Part 1 (form ID CYOqh5xNotoSwlq3rIlR).
- Form container with min-height 697px to prevent layout shift.
- Every CTA button on the page should scroll here.

### 10. Final CTA
- Restate the outcome in different words (e.g. "Get the space you designed, not a cheaper version of it.").
- One final CTA button scrolling to the form.
- One friction-killer line.

### 11. Footer
- Business name or logo text: Anderston Group Ltd.
- One-line description (e.g. "Design-led commercial fit-out and shopfitting across Scotland.").
- Privacy Policy link.
- Terms link.
- Copyright.
- No other links.

---

## PART 6: DESIGN DIRECTION

Reference the variation log attached (md file) so layouts and designs are differentiated from previous builds (e.g. the Sawmill Contracts and Kovacs Construction funnels). This is a commercial, design-led brand: it should not look like a homeowner renovation page.

The client's main website is https://www.anderstongroup.co.uk. Please use it as reference and inspiration.

**VISUAL HIERARCHY RULES:**
The page alternates between: full-bleed image section → tight copy section → full-bleed image section.
At least 40% of the page height should be occupied by images or image-based sections.
Never place more than 3 consecutive sections on a plain white or off-white background without breaking them up with an image, a dark section, or a strong colour block.

**HERO:**
Full-bleed image, 90–100vh, dark overlay, centred text.
This is non-negotiable. No flat colour hero.

**TYPOGRAPHY:**
Hero headline: 56px desktop / 36px mobile, bold, white.
Section headlines: 36–42px desktop / 28px mobile.
Body: 17–18px, near-black, max-width 640px, left-aligned.
Generous line-height (1.6–1.7).
A clean, architectural sans-serif fits the design-led positioning. Maximum 2 font families.

**COLOUR:**
Use the same colour scheme for the landing page build as https://www.anderstongroup.co.uk.

**SPACING:**
Section padding: 100px top and bottom on desktop, 60px on mobile.
Never let text touch the edge of the viewport. Minimum 24px padding on mobile.

**BUTTONS:**
Solid filled, not outlined, not ghost.
Full width on mobile.
Hover: darken by 10%, no glow.

**IMAGES:**
Every image section must be full viewport width.
No images inside white cards with borders and drop shadows.
Images should bleed to the edge or be in grid layouts flush to one another.
Use object-fit: cover on all images.
Minimum image section height: 400px. Hero: 90vh.
Favour finished interiors, joinery details, and workshop/spray shop process shots.

**WHAT TO AVOID:**
- Purple, blue, teal gradients.
- Gradient text.
- Glassmorphism.
- Neon glows.
- Emoji in headlines.
- Icon grids (3 icons in a row).
- Grey testimonial cards.
- Abstract 3D shapes.
- Generic hi-vis/hard hat stock photos. This brand sells finish, not building sites.
- Domestic kitchen or house-extension imagery. This is commercial.
- Flat colour hero. The hero MUST have a real or placeholder image background.
- Three-card rows with identical-height cards.
- Animations that delay content appearing.

---

## PART 7: MOBILE REQUIREMENTS

Design mobile-first at 390px width.
Most paid traffic will be mobile.

Requirements:
- Hero CTA visible without excessive scrolling.
- Font sizes readable on mobile.
- Buttons full-width on mobile.
- Form embed usable on mobile.
- Click-to-call phone number easy to tap.
- No horizontal scrolling.
- Sticky bottom CTA appears after scrolling past the hero and scrolls to the form section.
- Fast load on mobile.

---

## PART 8: TRACKING REQUIREMENTS

Install all tracking codes from Part 1 on every HTML page.
HEAD codes inside `<head>`.
BODY codes immediately after opening `<body>`.

No tracking codes have been provided (client has no Meta Pixel yet; Business Manager ID 1665182381752144), so add these placeholder comments to every page:

Inside `<head>`:
```html
<!-- TRACKING: Paste Meta Pixel / GTM HEAD code here (Anderston Group, BM 1665182381752144) -->
```

Immediately after `<body>`:
```html
<!-- TRACKING: Paste GTM BODY (noscript) code here -->
```

On thank-you.html, include a clearly marked conversion event section:
```html
<!-- CONVERSION EVENT: Fire booked-call / qualified-lead conversion here (e.g. fbq('track', 'Schedule') or GTM dataLayer push) -->
```

Do not fire the booked-call conversion event on the landing page.
The form completion on the landing page may fire a lower-intent Lead event only if the tracking code is provided.

---

## PART 9: UTM HANDLING

Preserve UTM parameters across the funnel.

Capture on landing.html:
- utm_source
- utm_medium
- utm_campaign
- utm_content
- utm_term
- fbclid
- gclid
- ttclid
- msclkid

Store in sessionStorage.
Append to internal links from landing.html → thank-you.html.
Pass UTM values into hidden form fields where the embed tool allows.
Add a clear comment where hidden UTM fields should be manually added if the embed does not support them.

---

## PART 10: TECHNICAL REQUIREMENTS

Use:
- Semantic HTML.
- Exactly one `<h1>` per page.
- Proper title tag on every page (e.g. "Commercial Fit-Out & Shopfitting in Scotland | Anderston Group").
- Meta description on every page.
- Accessible buttons and links.
- Responsive CSS.
- Lightweight JavaScript only.
- Lazy-load below-the-fold images or embeds where possible.
- No heavy libraries.
- No unnecessary frameworks.
- No external font overload.

Performance target: fast mobile load. Clean structure. Minimal script weight. No layout shift around form embeds.

---

## PART 11: OUTPUT FORMAT

Return the finished project in this exact format:

File tree first:

```
/funnel
  landing.html
  thank-you.html
  privacy.html
  terms.html
  styles.css
  script.js
```

Then full code for every file:

```
<!-- landing.html -->
FULL CODE HERE

<!-- thank-you.html -->
FULL CODE HERE

<!-- privacy.html -->
FULL CODE HERE

<!-- terms.html -->
FULL CODE HERE

/* styles.css */
FULL CODE HERE

// script.js
FULL CODE HERE
```

Do not stop after the first file.
Do not summarise instead of coding.
Do not ask for approval.
Do not say "I can build this."
Build it now.

---

## PART 12: FINAL CHECK BEFORE ANSWERING

Before giving the final output, check your own work against this list:

- Did you create actual HTML files?
- Did you create CSS?
- Did you create JavaScript?
- Does the thank-you page focus only on confirming the next step?
- Are UTM parameters preserved?
- Are tracking placeholders included?
- Is the page mobile-first?
- Is the copy written from a business decision maker's perspective, not a homeowner's or the contractor's?
- Does the copy reflect genuine commercial fit-out pain points (design intent being diluted, too many subcontractors, outsourced joinery, programme overruns, accountability)?
- Is "design intent comes first" the clear central message?
- Does the page qualify by budget (£25,000+ projects) without hiding the minimum?
- Did you keep the gross margin and competitor names off the page?
- Did you avoid AI-looking design?
- Did you avoid gradients, glassmorphism, neon, fake dashboards, and generic icons?
- Did you use only the confirmed credentials (CITB Partner, Constructionline) and avoid inventing any other accreditations, awards, reviews, client names or project counts?
- Are all unconfirmed items clearly marked as placeholders?
- Did you avoid unnecessary navigation?
- Did you include privacy and terms pages?
- Did you output the full code for every file?
