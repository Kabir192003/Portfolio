// Case-study content. Every page renders through CaseStudyTemplate.
// Copy rules: no em dashes; every claim should be checkable against the live
// product, the repo or a cited source; planned metrics are labelled as such.
export const projectsData = {
    project1: {
        title: `Trek Mate`,
        v2: {
            names: { discovery: 'The gap', decisions: 'Making the maths legible', final: 'The store', iterations: 'Trade-offs' },
            preview: { image: `./trekmate-v3/tm3-hero.jpg` },
            process: [
                { title: `Frame the job`, text: `Decide what to carry, not just what to buy.` },
                { title: `Competitor gap`, text: `Stores sell single items; pack apps sell nothing.` },
                { title: `Data model`, text: `Measured weights and like-for-like attributes.` },
                { title: `Design system`, text: `A field-instrument look, checked for WCAG AA.` },
                { title: `Calm the planner`, text: `Show the three swaps worth making.` },
                { title: `Test end to end`, text: `Scripted run from swap to checkout.` }
            ],
            overview: {
                summary: `Trek Mate is an outdoor gear store for people who plan trips around weight. Its centre is the Pack Planner: set the trip, add gear from the store or what you already own, and see your base weight live, what's missing for those conditions, and which lighter swaps are worth making, ranked by what each gram saved costs you.`,
                problem: `Hikers plan in one tool and shop in another. Pack apps add up weights but sell nothing; stores sell one product at a time and quote the maker's weight. "Is this lighter tent worth it for my pack?" gets worked out in a spreadsheet.`,
                role: `Visual design direction and backend: the field-instrument design system and look, plus the product data model and the pack, readiness and swap-pricing logic every screen reads from.`,
                team: `Team of four.`,
                timeline: `2026 · concept to live build`,
                stats: [
                    { value: `−1.90 kg`, label: `Top 3 swaps on the sample pack, for $379` },
                    { value: `25`, label: `Products with measured and listed weight` },
                    { value: `10`, label: `Screens, all sharing one live pack` }
                ]
            },
            discovery: {
                title: `Nobody helped people decide what to change`,
                intro: `We compared gear stores, cottage-gear marketplaces and pack-weight apps on one question: who helps you decide what to carry?`,
                findings: [
                    { title: `Stores sell single products`, text: `Every listing stands alone, with the maker's quoted weight, and a cart totals your price, never your weight.`, ledTo: `Weight shown as a measurement everywhere: our scale, the maker's claim, and the alternatives.` },
                    { title: `Pack apps sell nothing`, text: `LighterPack and Packstack understand a whole pack, but you type every weight by hand and they suggest no swaps.`, ledTo: `The planner lives inside the store and reads real product data.` },
                    { title: `Hikers already do the maths`, text: `The ultralight community prices swaps as dollars per ounce saved, in spreadsheets.`, ledTo: `Swaps ranked by cost per gram saved, computed for you.` }
                ]
            },
            decisionsTitle: `Designing at the level of the pack`,
            decisions: [
                {
                    image: `./trekmate-v3/tm3-planner.jpg`,
                    title: `The trip first, then the gear`,
                    considered: `Start with a product list, or start with the trip.`,
                    chose: `Nights, people, season and the overnight low come first, because they define what "right" means: a bag warm enough, a tent big enough.`,
                    why: `A product only looks light or heavy next to what it replaces, for a specific trip.`
                },
                {
                    image: `./trekmate-v3/tm3-swaps.jpg`,
                    title: `Swaps you can trust`,
                    considered: `Suggest the lightest item in each category, or only like-for-like swaps priced by what you own.`,
                    chose: `Tents must sleep the party, bags must suit the low, packs must hold enough. A swap costs the full price if you own the item, the difference if you haven't bought either.`,
                    why: `A lighter bag that won't keep you warm isn't a saving, and "cost per gram" is only honest if the cost is real.`
                },
                {
                    image: `./trekmate-v3/tm3-shop.jpg`,
                    title: `Shopping that knows what you carry`,
                    considered: `Standard filters, or filters only a pack-aware store can offer.`,
                    chose: `"Lighter than what I carry" and "Fits my trip" filters, and every card shows the difference against the item it would replace.`,
                    why: `A buying decision becomes a packing decision.`
                }
            ],
            iterationsTitle: `Subtraction did most of the work`,
            iterations: [
                { title: `A planner that showed everything`, feedback: `Once the logic worked, every row had a swap suggestion, a quantity stepper and a worn toggle. Accurate and exhausting.`, change: `Only the three best-value swaps appear inline; other rows get a quiet "See a lighter option" link, and controls appear on hover or focus while staying visible on touch screens.` },
                { title: `Never suggest paying twice`, feedback: `Replaced gear vanished, and the planner could suggest buying something you'd just bought.`, change: `Replaced items move to a gear closet, and purchases count as owned after checkout.` },
                { image: `./trekmate-v3/tm3-mobile.jpg`, title: `Built for the phone at the trailhead`, feedback: `Controls hidden behind hover on desktop don't exist on a phone.`, change: `On a phone the live base weight docks at the bottom, controls are touch-sized, and everything hidden behind hover is simply visible.` }
            ],
            final: {
                title: `The live store`,
                note: `Screenshots of the live product. Every number on screen traces back to one calculation.`,
                screens: [
                    { image: `./trekmate-v3/tm3-hero.jpg`, title: `A homepage that opens on your pack`, note: `Your trip, base weight, weight class and the best two swaps, before you scroll.` },
                    { image: `./trekmate-v3/tm3-product.jpg`, title: `What does this change?`, note: `Measured against listed weight, packed size and field-test days, and the saving against your current item.` },
                    { image: `./trekmate-v3/tm3-basecamp.jpg`, title: `Base Camp`, note: `Base weight over time against the class thresholds, and a to-do list for the next trip.` },
                    { image: `./trekmate-v3/tm3-swaps.jpg`, title: `The swaps worth making`, note: `Ranked by cost per 100 g saved, with a readiness list that flags what's missing.` }
                ]
            },
            outcomes: {
                title: `A store built around the decision, not the transaction`,
                results: [
                    `Live: ten screens from the homepage to Base Camp, all reading from one pack.`,
                    `On the sample pack, the top three swaps take base weight from 7.99 kg to 6.09 kg for $379.`,
                    `Verified with a scripted end-to-end run in a real browser, from swap and undo to checkout and Base Camp.`,
                    `Text colours checked against WCAG AA, keyboard-reachable controls, reduced-motion support, tested down to 390 px.`
                ],
                limitations: [
                    `Not running with real customers, so success measures are planned, not results.`,
                    `A 25-product sample catalogue from seven makers.`
                ],
                next: [
                    `Measure planner-to-cart, grams saved per order and returns on weight-led purchases.`
                ],
                reflection: `The hardest design work was subtraction. Once the store could compute every swap, the temptation was to show all of it, and the planner only became good when it showed the three worth making. The deeper lesson was the reframe: people don't decide what to buy, they decide what to carry.`
            }
        },
        glance: { problem: `Hikers plan their pack in one app and shop in another, and work out whether a lighter item is worth it in a spreadsheet.`, did: `In a team of four, I led the visual design direction and built the backend: the product data model and the pack, readiness and swap logic behind every screen.`, shipped: `A live gear store with a Pack Planner that shows your base weight and ranks lighter swaps by cost per gram saved.`, result: `On the sample pack, the top three swaps take base weight from 7.99 kg to 6.09 kg for $379, verified end to end in a real browser.` },
        problemStatement: `People trying to carry less plan in one place and shop in another. Pack apps add up weights but sell nothing; gear stores sell one product at a time and quote the maker's weight. So the real question, "is this lighter tent worth the money for my pack?", gets worked out by hand in a spreadsheet.`,
        tagline: `An outdoor gear store built around one calculation: what each gram you save will cost you`,
        category: `E-commerce · Product Design`,
        timeline: `Team of four · concept to live build`,
        role: `Visual design direction and backend, in a team of four: the design system and look, plus the data model and the pack and swap logic every screen reads from`,
        liveLink: `https://kabir192003.github.io/Trek-Mate/`,
        overview: [
            `Trek Mate is an outdoor gear store for people who plan trips around weight. It sells gear from seven independent makers, and every listing leads with what decides a purchase on trail: what it weighed on our scale, what the maker claims, how small it packs and how many days it spent with field testers.`,
            `Its centre is the Pack Planner. You set the trip (nights, people, season, the overnight low), add gear from the store or anything you already own, and Trek Mate shows your base weight live, what is missing for those conditions, and which lighter swaps are worth making, ranked by what each gram saved costs you.`,
            `We built it as a team of four. I led the visual design direction, from the field-instrument design system to how weight reads on every screen, and implemented the backend: the product data model and the pack, readiness and swap-pricing logic that all ten screens read from, from the homepage to Base Camp, so a change in one place shows up everywhere.`
        ],
        impactMetrics: [
            { label: `Top 3 swaps on the sample pack, for $379`, value: `−1.90 kg` },
            { label: `Products, measured and listed weight`, value: `25` },
            { label: `Screens, all sharing one live pack`, value: `10` }
        ],
        tools: [`Positioning & UX`, `Design system`, `React · TypeScript · Vite`, `Live on GitHub Pages`],
        users: [
            { who: `Weight-conscious backpackers`, need: `Know what their whole kit weighs, where the weight sits, and where money saves the most grams.` },
            { who: `Hikers moving up a level`, need: `Go from day hikes to overnights without buying the wrong thing twice, with a clear list of what is missing for the trip.` },
            { who: `Independent makers`, need: `A storefront that sells on measured quality and field evidence, where a small workshop can beat a big brand on the numbers.` }
        ],
        problem: `Shopping for a lighter pack is split across two kinds of tool that don't talk to each other. Gear stores, from big-box retailers to cottage-gear marketplaces, list each product on its own with the maker's quoted weight, and a cart totals your price, never your weight. Pack-weight apps like LighterPack and Packstack understand a whole pack, but they sell nothing and suggest nothing: you type every weight in by hand, and Packstack, for one, doesn't connect to any store or recommend lighter swaps. Hikers bridge the gap with spreadsheets that work out dollars per ounce saved, a metric the ultralight community uses to decide whether an upgrade is worth it, while forum threads regularly report gear arriving heavier than its listed weight. The decision people actually make, "what should I change in my pack, and what will it cost me?", has no home.`,
        differentiator: {
            status: `Live`,
            title: `The Pack Planner`,
            body: `Plan your whole pack inside the store. Add gear from the catalogue or anything you already own, set the trip, and Trek Mate shows your base weight live, flags what is missing for those conditions, and ranks lighter swaps by cost per gram saved.`,
            points: [
                `Base weight, worn weight, weight class and a breakdown by system, updated as you plan.`,
                `Like-for-like swaps only: a lighter tent must still sleep your party, a lighter bag must still be warm enough for the trip's low, a lighter pack must still hold enough for the nights.`,
                `A swap's real cost depends on what you own: the full price if you already have one, the price difference if you haven't bought either yet.`,
                `One action buys only what is missing; after checkout those items count as owned, so the planner never suggests paying twice.`
            ]
        },
        solution: `I designed Trek Mate around the job, not the transaction. Nobody wants a tent; they want a pack light enough for the trip without wasting money. That reframing changes what the store is for: it should help people decide what to carry, then sell them only the pieces that change the answer. So weight is presented everywhere as a measurement, not a spec: the number from our scale, beside the maker's claim, positioned against every like-for-like alternative. The pack follows you through the whole store: the header carries your live base weight, shop filters can show only gear lighter than what you carry, product pages say exactly what an item would replace, and the cart says what an order does to your pack. The hardest part was restraint. The system can compute every swap and every gap, but showing all of it at once would bury the one decision that matters, so the interface leads with the few numbers worth acting on and keeps the rest one tap away.`,
        principles: [
            { title: `Decide at the level of the pack`, desc: `A product only looks light or heavy next to what it replaces, so every screen keeps showing that comparison.` },
            { title: `Every number must be checkable`, desc: `Weights say where they came from, savings show their maths, and all of them trace back to one calculation.` },
            { title: `Show the decision, not the data`, desc: `Lead with the base weight, the gaps and the best three swaps. Everything else is one tap away.` },
            { title: `The quiet screens carry the brand`, desc: `Empty states, the cart, checkout and Base Camp get the same voice and care as the homepage.` }
        ],
        process: [
            { step: `01`, title: `Frame the job, not the store`, desc: `Wrote the core job before any screen: when I'm planning a trip, I want to see what my whole kit weighs and where the weight is, so I can spend money where it saves the most.` },
            { step: `02`, title: `Map the gap competitors leave`, desc: `Compared gear stores, cottage-gear marketplaces and pack-weight apps on one question: who helps you decide what to change? Stores sell single products, pack apps know your pack but sell nothing, and hikers bridge the two with dollars-per-ounce spreadsheets.` },
            { step: `03`, title: `Model the data the promise needs`, desc: `Gave every product a measured and a listed weight, packed size, a field-test record and like-for-like attributes (capacity, temperature rating, volume), so filters and swaps compare things that do the same job.` },
            { step: `04`, title: `Write the rules before the screens`, desc: `Defined base weight, the weight classes, trip readiness checks and swap pricing as pure functions in one module, so every number the interface shows has a single, testable source.` },
            { step: `05`, title: `Design a system, then the pages`, desc: `Built a field-instrument design system first: Archivo and IBM Plex Mono, a forest, ember and stone palette with every text pair checked for WCAG AA, and weight presented as a readout rather than a spec line.` },
            { step: `06`, title: `Calm the planner`, desc: `The first pass showed a swap, a quantity stepper and a worn toggle on every row. I cut it back: only the three best swaps appear inline, the rest sit behind "See a lighter option", and row controls appear on hover or focus.` },
            { step: `07`, title: `Ship it, then verify it`, desc: `Ran a scripted end-to-end session in a real browser: swap and undo, apply three, add your own gear, search, pack-aware filters, unit switching, checkout, and the order appearing in Base Camp.` },
            { step: `08`, title: `Use AI to build faster, not to decide`, desc: `Used an AI coding assistant to move quickly through implementation, while the positioning, the swap rules and the cuts to the interface were product decisions made and checked by hand. A model can generate a planner; it can't tell you which three numbers deserve the screen.` }
        ],
        designDecisions: [
            {
                image: `./trekmate-v3/tm3-hero.jpg`,
                title: `A homepage that opens on your pack`,
                description: `Instead of a seasonal promotion, the hero shows a live readout of your own pack: trip, base weight, weight class, a breakdown bar and the best two swaps with their combined saving and cost. The product's whole argument is visible, and true for you, before you scroll.`
            },
            {
                image: `./trekmate-v3/tm3-planner.jpg`,
                title: `The trip first, then the gear`,
                description: `Nights, people, season and the overnight low come before any gear, because they define what "right" means: whether a bag is warm enough, a tent big enough, a pack roomy enough. Gear is grouped by system, owned kit sits alongside store items, and the base weight reads like an instrument, with its class on a scale and the distance to the next one.`
            },
            {
                image: `./trekmate-v3/tm3-swaps.jpg`,
                title: `Swaps you can trust, and only the ones worth making`,
                description: `Every suggestion is like-for-like and priced by what you own, then ranked by cost per 100 g saved. The readiness list checks the pack against the trip, here flagging missing water treatment. Only the top three swaps appear inline; the rest wait behind a quiet link, so the planner stays calm with ten items or forty.`
            },
            {
                image: `./trekmate-v3/tm3-shop.jpg`,
                title: `Shopping that knows what you carry`,
                description: `"Lighter than what I carry" and "Fits my trip" are filters no ordinary store can offer, because no ordinary store knows your pack. Every card shows the weight from our scale, where it sits between the lightest and heaviest like-for-like option, and the difference against the item it would replace.`
            },
            {
                image: `./trekmate-v3/tm3-product.jpg`,
                title: `Product pages that answer "what does this change?"`,
                description: `Measured against listed weight, packed size and field-test days sit above the fold. The In your pack panel states the saving against your current item, the cost per gram, and what happens to the old one, with a one-tap swap. A buying decision becomes a packing decision.`
            },
            {
                image: `./trekmate-v3/tm3-basecamp.jpg`,
                title: `Base Camp: progress, not just orders`,
                description: `The account opens on base weight over time, drawn against the class thresholds, then a short to-do list for the next trip pulled from the readiness checks and the best swap. Orders, a gear closet and settings follow. It gives returning customers a reason to come back that isn't a sale.`
            },
            {
                image: `./trekmate-v3/tm3-mobile.jpg`,
                title: `Built for the phone at the trailhead`,
                description: `On a phone the live base weight docks at the bottom of the planner, controls stay touch-sized, and everything hidden behind hover on desktop is simply visible. The weight chip in the header follows you through the whole store.`
            }
        ],
        challenges: [
            {
                title: `A planner that could show everything, and shouldn't`,
                solution: `Once the logic worked, the first screen showed a swap suggestion, a quantity stepper and a worn toggle on every single row. It was accurate and exhausting. I kept the computation and changed what surfaces: the three best-value swaps appear inline, every other row gets a quiet "See a lighter option" link, and row controls appear on hover or keyboard focus while staying visible on touch screens.`
            },
            {
                title: `Making the cost of a swap honest`,
                solution: `"Cost per gram saved" is only meaningful if the cost is real. If you already own a tent, replacing it costs the full price of the new one; if the old one was only a planned purchase, you pay the difference. The planner prices every swap that way, keeps replaced gear in a closet rather than deleting it, and marks purchases as owned after checkout, so it never suggests paying twice.`
            },
            {
                title: `Like-for-like or nothing`,
                solution: `A lighter sleeping bag that won't keep you warm isn't a saving. Swaps are filtered by the trip: tents must sleep the party, bags must be rated for the overnight low, packs must hold enough for the nights. On a three-night trip the 28 L daypack is never offered as a replacement for a 65 L pack, however light it is.`
            }
        ],
        metrics: {
            intro: `The product is live but not running with real customers, so these are the measures I'd put on the dashboard at launch, not results.`,
            items: [
                { name: `Planner to cart`, why: `Share of planning sessions that end with at least one swap in the cart. The core bet is that deciding at the pack level drives purchases.` },
                { name: `Grams saved per order`, why: `Average weight removed from a customer's pack by what they bought. The number the brand should be proudest of.` },
                { name: `Returns on weight-led buys`, why: `If measured weights and like-for-like swaps work, fewer purchases should come back for being heavier or wrong.` },
                { name: `Return visits to a saved pack`, why: `Whether the planner becomes the place people keep their kit, which is what makes the store worth coming back to.` }
            ]
        },
        outcomes: [
            `Live at the link above: ten screens from the homepage to Base Camp, all reading from the same pack state.`,
            `The Pack Planner works end to end. On the sample pack, the top three swaps take base weight from 7.99 kg to 6.09 kg for $379, and every number on screen traces back to one calculation.`,
            `Every product carries measured and listed weight, packed size, a field-test record and like-for-like attributes, so filters and swaps compare things that do the same job.`,
            `Verified with a scripted end-to-end run in a real browser, from swap and undo through checkout to the order appearing in Base Camp, with no console errors.`,
            `Accessible by construction: text colour pairs checked against WCAG AA, keyboard-reachable controls with visible focus, reduced-motion support, and layouts tested down to a 390 px phone.`
        ],
        reflections: `The hardest design work here was subtraction. Once the store could compute everything (every swap, every delta, every gap), the temptation was to show all of it, and the planner only became good when it showed the three swaps worth making and kept the rest one tap away. The deeper lesson was the reframe: a gear store usually competes on catalogue and price, but the decision people actually make is what to carry. Designing for that decision, rather than the transaction, is what gave Trek Mate a reason to exist.`,

        heroImage: `./trekmate-v3/tm3-hero.jpg`
    },
    project2: {
        title: `Work Hive`,
        v2: {
            order: ['ds', 'discovery', 'decisions', 'review', 'final', 'outcomes'],
            names: { review: 'Walkthrough, Dec 2026' },
            review: {
                title: `Using it as a job seeker showed four problems. All four are fixed.`,
                intro: `I went back to the live demo as a job seeker and worked through real tasks: find a product design role, open it, check who replied to my endorsement requests. This was a persona walkthrough against the live build, not a study with outside participants. Sessions with job seekers are next.`,
                items: [
                    { severity: `High`, title: `Search ignored what you typed`, found: `The field opened with "Product Designer" already in it, yet listed all 111 roles. Pressing Enter did nothing.`, change: `The field starts empty, Enter searches, and a query matches title, function and skills. The heading says what it matched.`, fixed: true },
                    { severity: `Medium`, title: `Every listing read the same`, found: `105 of 111 demo roles shared one template sentence, so the cards could not be told apart.`, change: `Each listing now describes its own scope, drawn from the role's function, industry and skills.`, fixed: true },
                    { severity: `Medium`, title: `A job title where a person belongs`, found: `"Category Head, Apparel Group sent a message", next to blank grey avatars. On a product about trusting people, faceless activity undercut the idea.`, change: `Activity names a person, with their role underneath, and every avatar shows initials.`, fixed: true },
                    { severity: `Medium`, title: `Small targets and crowded chrome`, found: `Save and dismiss were 26 by 24 pixel icons. The logo hung over the section nav, and below 1,180 pixels the top bar scrolled sideways.`, change: `36 pixel labelled buttons, the logo inside the bar, and the account links collapse to icons on smaller laptops.`, fixed: true }
                ]
            },
            preview: { image: `./workhive/search.jpg` },
            designSystem: {
                name: `IBM Carbon Design System`,
                href: `https://carbondesignsystem.com/`,
                title: `Carbon's patterns, Work Hive's own look`,
                intro: `I used IBM’s Carbon Design System as the foundation for the visual direction. A hiring platform has a lot in common with enterprise software: dense information, complex filters, repeated actions and forms that need to feel predictable. Carbon gave us a consistent starting point rather than designing those patterns from scratch.`,
                foundations: [
                    { title: `Typography and layout`, text: `Structured navigation, aligned grids, clear hierarchy and IBM Plex Mono for metadata and scores. Figtree gives the main interface a more approachable voice.` },
                    { title: `Reusable interaction patterns`, text: `Primary and secondary buttons, filter controls, toggles, tabs, form fields and data tables follow a consistent hierarchy across screens.` },
                    { title: `Work Hive’s own identity`, text: `I adapted the foundation with an amber accent, charcoal navigation, candidate-focused job cards and bespoke endorsement and match-strength indicators.` }
                ],
                note: `Carbon informed the design language and component patterns. The production UI uses custom React components and styles rather than the Carbon React component library.`,
                evidence: [
                    { image: `./workhive/search.jpg`, title: `Search and filtering`, note: `Structured navigation, repeatable cards, tags and action hierarchy adapted to the job-search workflow.` },
                    { image: `./workhive/apply.jpg`, title: `Application form`, note: `Consistent field labels, grouped inputs, a toggle and a single dominant submit action.` },
                    { image: `./workhive/cost.jpg`, title: `Cost of living`, note: `A structured comparison layout with summary tiles and tabular data to make financial differences easier to scan.` }
                ]
            },
            overview: {
                summary: `Work Hive is a hiring platform built on proof. Candidates search and apply as usual, but every application can carry a short, named endorsement from someone who actually worked with them, written for that specific job. As a team of five we took it from research to a working product. I set the visual direction on IBM Carbon's foundations, designed the screens and built the backend.`,
                problem: `Recruiters skim self-reported resumes they find hard to trust. The proof they do trust, a reference, usually arrives at the very end, for finalists only, after most decisions are made.`,
                role: `Visual design direction and screen design on IBM Carbon foundations, plus the backend: Supabase schema, Row Level Security, auth and resume storage.`,
                team: `Team of five.`,
                timeline: `2025 to 2026 · wireframes, high fidelity, then a production build`,
                collab: `We researched and mapped the candidate journey together, then took the product through three fidelity stages, wireframes, high fidelity and a working build, walking every flow before moving on. Because I owned both the visual language and the data underneath it, design choices and what the backend could support were settled in the same conversation rather than handed over.`,
                stats: [
                    { value: `3`, label: `Fidelity stages: wireframe, high fidelity, production` },
                    { value: `18`, label: `Screens designed on IBM Carbon foundations` },
                    { value: `20`, label: `Database tables protected by Row Level Security` }
                ]
            },
            process: [
                { title: `Research`, text: `Compared job boards, LinkedIn and reference checks: when does real proof appear?` },
                { title: `Personas and journey`, text: `A job seeker and a recruiter; the candidate journey mapped in FigJam to find the low point.` },
                { title: `Wireframes`, text: `Low-fidelity layouts for search, network and cost of living.` },
                { title: `High fidelity`, text: `A first visual pass with the amber brand, walked flow by flow.` },
                { title: `Carbon foundations`, text: `Production design on Carbon's grid, type and patterns, adapted to Work Hive.` },
                { title: `Build and test`, text: `18 screens on a real backend; flows and data privacy tested.` }
            ],
            discovery: {
                title: `We mapped where confidence drops`,
                intro: `We compared how job boards, LinkedIn and employer reference checks handle proof, then turned what we learned into two personas and a candidate journey map. The map made the problem visible: confidence drops at the moment of applying, exactly where proof is missing.`,
                visuals: [
                    { image: `./workhive/journey-map.svg`, caption: `Candidate journey map, redrawn from our FigJam board. The application stage is the low point.` },
                    { image: `./workhive/personas.svg`, caption: `Two personas: the person applying and the person deciding.` }
                ],
                findings: [
                    { title: `"Will my application even be noticed?"`, text: `The low point of the journey. Candidates apply into silence with nothing but self-reported claims, while recruiters like Emma struggle to trust unverified profiles.`, ledTo: `Endorsements requested for the specific job and attached to the application.` },
                    { title: `"Is this company good? Is the salary fair?"`, text: `At the consideration stage, people compare roles using ratings and salary data they can't verify.`, ledTo: `Ratings labelled by their source, shown with their distribution, and salary insights.` },
                    { title: `"Is this the right move for my life?"`, text: `The final decision depends on money and relocation as much as on the role itself.`, ledTo: `Cost of living and relocation tools that lead with the candidate's own currency.` }
                ]
            },
            decisionsTitle: `The decisions that shaped Work Hive`,
            decisions: [
                {
                    image: `./workhive/search.jpg`,
                    title: `Build on IBM Carbon, not from scratch`,
                    short: `Enterprise patterns for a data-dense product, adapted to our brand.`,
                    considered: `Design every pattern ourselves, use a consumer UI kit, or build on an enterprise design system.`,
                    chose: `IBM Carbon's foundations: its grid, type hierarchy and patterns for navigation, filters, forms and data tables, adapted with an amber accent, charcoal navigation and our own endorsement and match components.`,
                    why: `A hiring platform behaves like enterprise software: dense information, many filters, repeated actions and forms that must feel predictable. Carbon's patterns are proven for exactly that and built with accessibility in mind, which let us spend our design time on what was genuinely new: the endorsement experience.`
                },
                {
                    image: `./workhive/apply.jpg`,
                    title: `Endorsements scoped to the job`,
                    short: `Proof travels with the application, from the first click.`,
                    considered: `Generic recommendations on a profile, or endorsements requested for a specific role and company.`,
                    chose: `An endorsement is requested from the job itself or during Apply; the endorser sees exactly what they're vouching for and states how they know the candidate.`,
                    why: `It answers the journey's low point directly. A hiring team reads proof in context, for this role, instead of a compliment written years ago for no job in particular.`
                },
                {
                    image: `./workhive/ratings.jpg`,
                    title: `Ratings that say who gave them`,
                    short: `Every score labelled by its source, with its distribution.`,
                    considered: `One star average per company, or scores labelled by source.`,
                    chose: `Each score is labelled as verified employee reviews or aggregated public sources, and shown with its distribution and the number of reviews.`,
                    why: `A 4.71 means little without knowing where it came from. Labelling the source lets candidates decide how much to trust it.`
                },
                {
                    image: `./workhive/cost.jpg`,
                    title: `Money questions come first`,
                    short: `Currency is the first control, not a buried setting.`,
                    considered: `Salary as one more form field, or the candidate's currency as the first control.`,
                    chose: `Salary, cost of living and relocation lead with the candidate's currency and answer the real question: what salary would match my current life in the new city?`,
                    why: `A move is a financial decision before it is a career one, so the tool starts with the number people actually need.`
                }
            ],
            iterationsTitle: `Wireframe, high fidelity, production`,
            iterations: [
                {
                    images: [{ src: `./workhive/wf-search.jpg`, label: `Wireframe` }, { src: `./workhive/hifi-search.jpg`, label: `High fidelity` }, { src: `./workhive/search.jpg`, label: `Production`, tone: `after` }],
                    title: `Search: from placeholder cards to a clear decision`,
                    feedback: `Early cards held placeholder text and three equal buttons, and matching was a single on/off toggle.`,
                    change: `Production cards lead with role, company and freshness, show match strength and how many people can endorse you, and make Get Endorsed the one primary action. "Get Vouched" became the plainer "Get Endorsed", and matching became a set of clear toggles for salary, profile, experience and skills.`
                },
                {
                    images: [{ src: `./workhive/wf-network.jpg`, label: `Wireframe` }, { src: `./workhive/hifi-network.jpg`, label: `High fidelity` }, { src: `./workhive/connections.jpg`, label: `Production`, tone: `after` }],
                    title: `From a network map to an explained match`,
                    feedback: `The bubble map of companies was eye-catching, but it showed a match percentage without saying why the match was good.`,
                    change: `Production shows the match with a plain-language reason (people in your network who worked there), gauges for skills, experience and salary, and the same three actions as search.`
                },
                {
                    images: [{ src: `./workhive/wf-cost.jpg`, label: `Wireframe` }, { src: `./workhive/hifi-cost.jpg`, label: `High fidelity` }, { src: `./workhive/cost.jpg`, label: `Production`, tone: `after` }],
                    title: `Cost of living: from a form to an answer`,
                    feedback: `The first versions asked for six inputs before showing anything useful.`,
                    change: `Production compares two cities side by side, currency first, with summary tiles that answer the real question and a category table underneath.`
                },
                {
                    title: `A new account was stuck`,
                    feedback: `Endorsements depend on connections, so a brand-new account with none couldn't use the core loop at all.`,
                    change: `We added an Add connection flow, with suggested people on the platform or someone added by hand, so the loop works for every new user, not only a seeded demo account.`
                },
                {
                    title: `A privacy claim, tested`,
                    feedback: `Access rules are easy to get subtly wrong, and the interface alone can't prove that private data stays private.`,
                    change: `I signed up a second account and queried the backend directly. The data layer only counted as done once another person's applications, messages and profile came back empty.`
                }
            ],
            final: {
                title: `The working product`,
                note: `Screenshots of the deployed product, with a seeded demo account for anyone who doesn't want to sign up.`,
                screens: [
                    { image: `./workhive/apply.jpg`, title: `Apply Direct, with proof attached`, note: `Two steps, a real resume upload and an optional endorsement request for this exact job.` },
                    { image: `./workhive/connections.jpg`, title: `An explained match`, note: `Why this match, in plain language, with skills, experience and salary fit.` },
                    { image: `./workhive/ratings.jpg`, title: `Ratings with their source`, note: `Verified reviews and public sources kept apart, each with its distribution.` },
                    { image: `./workhive/profile.jpg`, title: `A profile built around proof`, note: `Endorsement score, endorsements received and given, then the usual fields.` }
                ]
            },
            outcomes: {
                title: `A working loop, designed and built as a team`,
                results: [
                    `18 screens designed on IBM Carbon foundations, adapted with Work Hive's own identity and components.`,
                    `The core loop works end to end: search, apply with a real resume, request an endorsement, watch the score move.`,
                    `Every screen backed by real data, and private data verified as private from a second account.`
                ],
                limitations: [
                    `Cold start: endorsements need connections, and connections need users. The add-connection flow eases it, but a real launch would need a seeded network, such as one employer's alumni.`,
                    `Not yet tested with real hiring teams, so success measures are planned, not results.`,
                    `The live build is the candidate side; the hiring-team view is designed for but not built.`,
                    `Carbon shaped the design language and patterns; the UI uses our own React components rather than the Carbon component library.`
                ],
                next: [
                    `Five usability sessions with job seekers on search and the endorsement request.`,
                    `Design the hiring-team view, where an endorsement proves its value.`,
                    `Measure the share of applications with an endorsement and how often teams reply.`
                ],
                reflection: `Starting from Carbon taught me how much a design system frees a team: once navigation, forms and tables were settled, our discussions moved to the problem that mattered, making proof trustworthy. The journey map did the same for our priorities. Seeing the low point at the application stage turned "add endorsements somewhere" into the centre of the product.`
            }
        },
        glance: { problem: `Recruiters skim self-reported resumes, and the strongest proof, a colleague who will vouch for you, arrives last.`, did: `In a team of five, I led the visual design direction using IBM Carbon as a foundation and built the backend: the Postgres schema on Supabase, Row Level Security on all 20 tables, auth and resume storage.`, shipped: `A live hiring platform with 18 screens where named, job-specific endorsements travel with each application.`, result: `Every screen on real Postgres tables, and the security boundary tested from a second account.` },
        problemStatement: `Hiring runs on self-reported resumes that recruiters skim quickly and find hard to trust. The strongest signal, a colleague who will vouch for your work, usually appears only at the reference check near the end, after most decisions are made. Work Hive moves that proof to the front of the application.`,
        tagline: `A hiring platform where named, job-specific endorsements from real colleagues travel with your application`,
        category: `Product Design · UX Research · IBM Carbon`,
        timeline: `Team of five · prototype first, then a production build`,
        role: `Visual design direction and backend, in a team of five: adapting IBM Carbon for Work Hive, plus the Supabase schema, Row Level Security, auth and storage`,
        liveLink: `https://kabir192003.github.io/WorkHive/`,
        overview: [
            `Work Hive is a hiring platform built on one idea: a short, named endorsement from someone who actually worked with you, written for the specific job you're applying to, tells a recruiter more than another line on a resume. Candidates search and apply as usual, but every application can carry proof: who is vouching, how they know you, and what they saw you do.`,
            `We built it as a team of five. I led the visual design direction using IBM Carbon as a foundation, adapting it to Work Hive’s identity, and implemented the backend. The product spans eighteen screens: search with thirteen refine facets, Apply Direct with resume upload, endorsement requests and messaging, a network you can grow, company ratings, and salary, cost-of-living and relocation tools for candidates weighing a move.`,
            `We worked in two stages on purpose. First a high-fidelity prototype, to walk every flow and find where the experience broke before writing a backend. Then the production build: a real Postgres database on Supabase, email and password accounts, Row Level Security enforced in the database rather than assumed in the interface, and storage for resumes, so everything a candidate does is still there when they come back.`
        ],
        impactMetrics: [
            { label: `Screens on a real, persisted backend`, value: `18` },
            { label: `Companies & jobs in a real database`, value: `100 / 111` },
            { label: `Database tables, every one RLS-protected`, value: `20` }
        ],
        tools: [`IBM Carbon Design System`, `React · Vite · React Router`, `Supabase: Postgres, Auth, Storage`, `Row Level Security policies`, `GitHub Actions → GitHub Pages`],
        users: [
            { who: `Candidates`, need: `Stand out with proof rather than adjectives, and know what a move is really worth before they say yes.` },
            { who: `Endorsers`, need: `Vouch for a former colleague in a couple of minutes, for a role they can see, without writing a full reference letter.` },
            { who: `Hiring teams`, need: `A signal they can weigh at a glance: who vouched, how they know the candidate and for which role. The live build is the candidate side; this is who the proof is written for.` }
        ],
        problem: `Every hiring channel asks candidates to describe themselves. Job boards collect resumes and cover letters, which are claims. LinkedIn adds social proof, but both of its forms are weak at the moment of applying: skill endorsements are one-click ticks from anyone in your network, and recommendations are written once, for no particular role, and sit on a profile rather than on an application. The proof hiring teams actually trust, a reference from someone who managed or worked with you, is usually collected by reference-check tools at the end, for finalists only, after most decisions have been made. So the strongest signal arrives last, and most candidates never get to use it.`,
        differentiator: {
            status: `Live`,
            title: `Endorsements scoped to the job, attached to the application`,
            body: `On Work Hive an endorsement is requested for a specific role at a specific company, and it travels with that application. The endorser sees exactly what they're vouching for, writes a short quote and states how they know the candidate, so a hiring team reads proof in context instead of a generic compliment.`,
            points: [
                `Requested from the job itself or during Apply, so the request carries the role and the company.`,
                `Every endorsement names the endorser and their role, and states the basis: how they worked together.`,
                `Accepted endorsements move a visible endorsement score, so candidates can watch their proof build.`,
                `Requests and replies live in one message thread per endorser, so nothing gets lost between apps.`
            ]
        },
        solution: `I framed Work Hive as a trust problem, not a listings problem. Job search is a solved interaction; what's broken is the evidence. So the product is organised around one loop: find a role, apply with real proof, watch that proof build. Everything else (ratings, salaries, relocation costs, mentorship) earns its place by helping a candidate decide whether a role is worth that effort. I also treated the honesty of the interface as a requirement. A filter that returns the same six jobs teaches people that filters don't work, so the catalogue had to be large and varied enough (100 companies, 111 jobs) for every facet to change what you see. And a product that asks people for their applications, resumes and private messages has to earn that trust in its architecture: per-account data is isolated by Row Level Security in the database itself, and I verified the boundary with a second, unrelated account instead of trusting the code that defined it.`,
        principles: [
            { title: `Proof over claims`, desc: `Wherever the interface asks candidates to describe themselves, it also offers a way to show it: a named endorsement, a real resume, a stated basis.` },
            { title: `Every control changes something real`, desc: `A facet, toggle or calculator that does nothing is worse than no control at all. If it ships, it reads and writes real data.` },
            { title: `Money questions come first`, desc: `Salary, cost of living and relocation lead with the candidate's currency, because a move is a financial decision before it is a career one.` },
            { title: `Trust is a property of the system`, desc: `Privacy is enforced where the data lives, not where a button is hidden, and claims about it are tested rather than assumed.` }
        ],
        process: [
            { step: `01`, title: `Frame the trust problem`, desc: `Mapped what each side needs to believe: candidates need to be seen, endorsers need it to be quick, hiring teams need a signal they can weigh. The gap sat between those three, not inside the job list.` },
            { step: `02`, title: `Map the alternatives`, desc: `Compared job boards, LinkedIn endorsements and recommendations, and employer-side reference checks by when the proof appears and who controls it. All three put real proof late, or nowhere.` },
            { step: `03`, title: `Prototype the loops, then walk them`, desc: `Built a high-fidelity prototype first as a team, then clicked every path as a candidate and logged what happened against what the UI promised. It surfaced the gaps cheaply: dead-end applies, ratings that ignored the selected company, a network a new user couldn't grow.` },
            { step: `04`, title: `Make the data honest before the screens`, desc: `Modelled 100 companies and 111 jobs with enough variety that search and all thirteen facets return genuinely different results, so the design could be judged against something real.` },
            { step: `05`, title: `Schema and security boundary first`, desc: `Mapped every screen to the tables it needs, split public reference data from private per-account data, and wrote Row Level Security for all twenty tables before touching the frontend.` },
            { step: `06`, title: `Wire every screen, not just the demo path`, desc: `Settings toggles, onboarding steps and the add-connection flow got the same real persistence as search and apply, so the product doesn't only feel finished in the parts a demo covers.` },
            { step: `07`, title: `Verify the claim independently`, desc: `Signed up a second account and queried the API directly to confirm it could not read the first account's applications, messages or profile.` },
            { step: `08`, title: `Pair with AI on the schema, verify without it`, desc: `Used an AI coding assistant for the mechanical parts: drafting the schema, generating seed data, scaffolding policies. The security claim only counted once it was checked independently of the tool that helped write it.` }
        ],
        designDecisions: [
            {
                image: `./workhive/search.jpg`,
                title: `Search that respects the decision being made`,
                description: `Each card leads with what a candidate weighs first (role, company, location, freshness) and ends with the two signals only Work Hive has: match strength and how many people in your network can endorse you for this role. There is one primary action, Get Endorsed, because that is the step that changes outcomes.`
            },
            {
                image: `./workhive/apply.jpg`,
                title: `Apply Direct, with proof attached`,
                description: `The conversion moment had to be real and calm: two steps, a real resume upload to storage, and an optional endorsement request scoped to this exact job. The application and the file persist to the account, so they are still there tomorrow, on any device.`
            },
            {
                image: `./workhive/ratings.jpg`,
                title: `Ratings that say who gave them`,
                description: `Every score is labelled with how it was produced (verified employee reviews versus aggregated public sources) and shown with its distribution, so a 4.71 can be weighed rather than taken on faith. Switching company or tab changes the numbers because they are derived from the company you picked.`
            },
            {
                image: `./workhive/connections.jpg`,
                title: `A network you can actually grow`,
                description: `Endorsements depend on connections, so a brand-new account with none would be stuck. An Add connection flow (suggested people already on the platform, or someone added by hand) makes the core loop work for every account, not only a seeded demo user.`
            },
            {
                image: `./workhive/cost.jpg`,
                title: `Currency first, then the answer`,
                description: `Salary, cost of living and relocation are money decisions, so currency is the first control rather than a setting buried in a form. The summary tiles answer the question a candidate actually has: what salary would match my current life in the new city?`
            },
            {
                image: `./workhive/profile.jpg`,
                title: `A profile built around proof`,
                description: `The profile leads with the numbers that matter on Work Hive (endorsement score, endorsements received and given, years in the network) above the usual fields. Skills are labelled as endorsed, and every edit is a real write to a real account.`
            }
        ],
        challenges: [
            {
                title: `Proving the security boundary, not just building it`,
                solution: `Row Level Security policies are easy to write and easy to get subtly wrong: a missing with check clause can let a policy read correctly but write anywhere. I signed up a separate account and queried the API directly rather than through the interface, and only treated the schema as done once applications, messages and profile data belonging to someone else came back empty.`
            },
            {
                title: `A seed file too large to load in one go`,
                solution: `The first generated seed file (278 KB) failed midway in the Supabase SQL editor with an unhelpful parser error. Splitting it by table and removing duplicated arrays that bloated every job row fixed the reliability problem and shrank the file at the same time.`
            }
        ],
        metrics: {
            intro: `Work Hive isn't running with real hiring teams yet, so these are the measures I defined for launch, not results.`,
            items: [
                { name: `Endorsed application rate`, why: `Share of applications that carry at least one accepted endorsement: the core behaviour the product exists to create.` },
                { name: `Request to endorsement time`, why: `Median hours from request to accepted endorsement. If it takes days, candidates will apply without it.` },
                { name: `Replies, endorsed vs not`, why: `The real test of the hypothesis: do hiring teams respond more often when proof is attached?` },
                { name: `Guardrail: endorsement quality`, why: `Share of endorsements under ten words or with no stated basis. Growth that turns proof back into one-click ticks would be a failure.` }
            ]
        },
        outcomes: [
            `All eighteen screens are backed by real, persisted Postgres tables. Nothing resets on reload.`,
            `Verified, not assumed: a second real account could not read the first account's applications, messages or profile through direct API calls.`,
            `The candidate's core loop works end to end against a live database: search, apply with a real resume upload, request an endorsement, get accepted and watch the score move.`,
            `Public and clickable at the link above, with its own Supabase backend and a seeded demo account for anyone who doesn't want to sign up.`
        ],
        reflections: `The distance between a design that looks finished and a product that behaves like one sits in the parts a click-through never shows: the tenth click, and what is still there when you come back tomorrow. Prototyping first found the first kind of gap cheaply; the production build closed the second. The bigger lesson was about trust as a design material. On a platform that asks people for their applications and their colleagues' words, the most important decisions are invisible: where data is isolated, and whether that claim has been tested by something other than the code that wrote it. Next I'd build the hiring-team view, because an endorsement only proves its value on the screen where someone reads it.`,

        heroImage: `./workhive/hero.jpg`
    },
    project3: {
        title: `The Hunger Games`,
        v2: {
            order: ['decisions', 'discovery', 'final', 'outcomes'],
            names: { decisions: 'Method', discovery: 'What I found', final: 'Recommendations', outcomes: 'Reflection' },
            preview: { image: `./hg-mockup.jpg` },
            process: [
                { title: `Heuristic review`, text: `Both apps against Nielsen's ten principles.` },
                { title: `Survey design`, text: `Twenty questions scoped to five journey stages.` },
                { title: `Fieldwork`, text: `48 active users rated each stage and said why.` },
                { title: `Synthesis`, text: `Affinity mapping in FigJam, checked against the scores.` },
                { title: `Recommendations`, text: `Five principles and fixes for both platforms.` }
            ],
            overview: {
                summary: `Swiggy and Zomato do the same job but make opposite bets: one on speed, one on discovery. App-store ratings blend the whole journey into a single star, so they can't show where each app wins or loses people. I ran a mixed-methods study that broke the journey into stages to find out.`,
                problem: `Brand loyalty and single-number ratings hide where, in a five-stage journey, each app actually earns or loses trust.`,
                role: `UX researcher: study design, fieldwork, analysis and recommendations.`,
                team: `Solo.`,
                timeline: `1 month · 2025`,
                stats: [
                    { value: `48`, label: `Active users surveyed` },
                    { value: `800+`, label: `Data points analysed` },
                    { value: `5`, label: `Journey stages, each measured separately` }
                ]
            },
            discovery: {
                title: `Who answered, and how they use these apps`,
                intro: `An expert heuristic review of both apps against Nielsen's ten principles formed the hypothesis; a stage-by-stage survey of active users tested it. Some of the raw survey results:`,
                visual: { images: [{ src: `./p3survey1.png`, label: `Mostly 18 to 24, the core delivery audience` }, { src: `./p3survey3.png`, label: `Swiggy used more often, many use both` }] },
                findings: [
                    { title: `Speed beats depth for delivery`, text: `Swiggy scored 9.2 for speed to checkout against Zomato's 6.8, with much lower reported cognitive load (3.4 vs 7.9).`, ledTo: `Principle: for high-intent tasks, remove steps before adding features.` },
                    { title: `Trust comes from tracking`, text: `Delivery-tracking accuracy was the strongest driver of trust in the survey; one honest status update beat any discovery feature.`, ledTo: `Principle: be truthful about delays before being clever about recommendations.` },
                    { title: `Most people order occasionally`, text: `Most respondents order once a week or less, so nearly every session starts cold, with no habit to lean on.`, ledTo: `Principle: the path to an order must be obvious without relearning the app each time.` }
                ]
            },
            decisionsTitle: `Designing a study that cuts through loyalty`,
            decisions: [
                {
                    image: `./p3survey4.png`,
                    title: `Ask about stages, not brands`,
                    considered: `Ask which app people prefer, or ask about one stage of one task at a time.`,
                    chose: `Twenty questions scoped to onboarding, discovery, checkout, tracking and support, each rating paired with an open "why".`,
                    why: `Overall preference measures loyalty. Stage-level questions measure the interface, and the "why" field is where the actionable detail lives.`
                },
                {
                    image: `./p3survey6.png`,
                    title: `Two lenses before a finding`,
                    considered: `Rely on expert review alone, or on user opinion alone.`,
                    chose: `A finding only counted when the heuristic review and the user evidence pointed the same way.`,
                    why: `Each lens has blind spots: experts miss context, and users report what they remember rather than what they did.`
                },
                {
                    image: `./p3survey9.png`,
                    title: `AI for clustering, people for judgement`,
                    considered: `Cluster 800+ open-text answers by hand, or hand the synthesis to a tool.`,
                    chose: `An AI first pass at clustering, then every theme checked against the raw responses and the stage scores in FigJam before it counted.`,
                    why: `Clustering is mechanical; deciding what a theme means for a product is not.`
                }
            ],
            iterationsTitle: `From hypothesis to recommendation`,
            iterations: [
                { title: `A hypothesis from the expert review`, feedback: `The heuristic pass suggested that, for delivery, speed beats depth.`, change: `The survey was written to test it stage by stage rather than confirm it.` },
                { title: `Promotional overload on Zomato`, feedback: `Users described a home screen of flashing banners that made first navigation overwhelming.`, change: `Recommendation: group promotions into dedicated zones, and adopt Swiggy's auto-applied coupons.` },
                { title: `Fees that appear at the last step`, feedback: `Delivery and surge charges surfacing only at checkout frustrated users on both platforms.`, change: `Recommendation: show the full cost, even as an estimate, earlier in the flow.` },
                { title: `Chatbot loops during a late order`, feedback: `Automated support loops made a bad delivery worse; Swiggy rated slightly higher for reaching a person.`, change: `Recommendation: escalate to a human faster during time-sensitive failures.` }
            ],
            final: {
                title: `What the research found`,
                note: `Photography for illustration; every figure comes from the survey.`,
                screens: [
                    { image: `./hgx1.jpg`, title: `Simplicity vs feature depth`, note: `Swiggy was rated faster largely because of its minimal interface; Zomato carried more load but rewarded it with richer dine-in discovery.` },
                    { image: `./hgx.jpg`, title: `When intent is delivery, speed wins`, note: `Auto-applied coupons and a short checkout won clearly in the "hungry and in a rush" case.` },
                    { image: `./hgx2.jpg`, title: `Trust comes from transparency`, note: `Tracking that is honest about delays did more for trust than any feature.` },
                    { image: `./p3survey10.png`, title: `Overall experience`, note: `Many rated both apps equally good; Swiggy was chosen more often for its clean interface, speed and delivery transparency.` }
                ]
            },
            outcomes: {
                title: `Five principles and prioritised recommendations`,
                results: [
                    `800+ data points synthesised into five principles for high-frequency transactional apps.`,
                    `A clear signal: for delivery, speed to checkout outweighs discovery, and tracking transparency drives trust.`,
                    `Recommendations for both platforms, each framed as problem, evidence and smallest likely fix.`
                ],
                limitations: [
                    `Self-reported survey answers from active urban users: a strong signal, not proof.`,
                    `What people report isn't always what they do.`
                ],
                next: [
                    `Timed, moderated task sessions to measure the speed gap directly.`,
                    `Run fee transparency as a real A/B experiment.`
                ],
                reflection: `This study sharpened a belief I now design by: beautiful UI is irrelevant if the architecture adds friction during a high-intent task. The craft was in the instrument, writing questions that isolate journey stages instead of asking for preference.`
            }
        },
        glance: { problem: `Swiggy and Zomato solve the same problem in opposite ways, and app-store ratings can't show where each one wins or loses people.`, did: `Ran the study alone: a heuristic review of both apps, then a stage-by-stage survey of 48 active users.`, shipped: `Five principles for high-frequency transactional apps and prioritised recommendations for both platforms.`, result: `800+ data points analysed. For delivery, speed to checkout beat discovery features, and tracking was the strongest driver of trust.` },
        problemStatement: `Swiggy and Zomato do the same job but make opposite bets: one on speed, one on discovery. App-store ratings blend the whole journey into a single star, so they can't show where each app wins or loses trust. This study breaks the journey into stages to find out.`,
        tagline: `Swiggy vs Zomato: a mixed-methods study of two apps solving the same problem in opposite ways`,
        category: `UX Research · Comparative Analysis`,
        timeline: `1 month`,
        role: `UX researcher, solo: study design, fieldwork, analysis and recommendations`,
        overview: [
            `I use Swiggy and Zomato daily, and as a designer I couldn't ignore how differently they solve the same problem. One optimises for minimal, frictionless speed; the other leans into feature depth and discovery. I wanted evidence on which bet serves users better, and where in the journey the difference is actually felt.`,
            `I designed and ran a mixed-methods study on my own: an expert heuristic evaluation of both apps against Nielsen's ten principles, followed by a stage-by-stage, task-based survey of 48 active users. I synthesised more than 800 data points into five principles for high-frequency transactional apps, plus prioritised recommendations for each platform.`,
            `The goal wasn't to crown a winner. It was to understand the trade-offs between cognitive load, feature richness and trust in a market where switching costs nothing and users decide in seconds.`
        ],
        impactMetrics: [
            { label: `Survey participants`, value: `48` },
            { label: `Data points analysed`, value: `800+` },
            { label: `Core principles`, value: `5` }
        ],
        tools: [`Google Forms`, `FigJam`, `Miro`, `SPSS`, `Notion`],
        problem: `Both platforms sell the same thing in the same cities, so the difference users feel is almost entirely UX. Yet the public signals are blunt: an app-store rating averages onboarding, discovery, checkout, tracking and support into one number, and brand loyalty colours every answer to "which app do you prefer?". The useful question was narrower: at which stage of the journey does each approach win or lose people, and which specific interactions drive that?`,
        differentiator: {
            status: `Method`,
            title: `Ask about stages, not brands`,
            body: `Asking which app people prefer measures loyalty, so the survey never asked it. Every question was scoped to one stage of one task, and every score was paired with an open-text reason, so a satisfaction gap could be traced to a specific interaction.`,
            points: [
                `Five journey stages: onboarding, discovery, checkout, delivery tracking and support.`,
                `Every rating paired with an open "why" field, where the actionable detail lived.`,
                `Expert review first to form a hypothesis, user survey second to test it.`,
                `A finding counted only when both lenses pointed the same way.`
            ]
        },
        solution: `I triangulated two lenses. The heuristic evaluation was the expert lens: where each interface breaks established usability principles, stage by stage. The survey was the user lens: how 48 active users actually rated each stage, and why. Splitting the journey into five discrete stages, instead of asking for an overall preference, stopped brand loyalty from masking problems in individual features. The scores told me what users preferred; the open-text answers told me why. Findings became recommendations only when both lenses agreed, and each recommendation was written for the team that would ship it: the problem, the evidence and the smallest change likely to fix it.`,
        principlesTitle: `Research principles`,
        principles: [
            { title: `Ask about stages, not brands`, desc: `Overall preference measures loyalty. Stage-level questions measure the interface.` },
            { title: `Every score needs a reason`, desc: `A 6.8 is a symptom. The open-text answer next to it is the diagnosis.` },
            { title: `Two lenses before a finding`, desc: `An issue counted when the expert review and the user evidence agreed, not when either said so alone.` },
            { title: `Say what the data can't`, desc: `Forty-eight self-reported responses are a strong signal, not proof. The limits are part of the result.` }
        ],
        process: [
            { step: `01`, title: `Form a hypothesis from expert review`, desc: `Ran a heuristic evaluation of both apps against Nielsen's ten principles across five journey stages, and came away with one working hypothesis: for delivery, speed beats depth.` },
            { step: `02`, title: `Design an instrument that cuts through loyalty`, desc: `Wrote a 20-question survey that isolates each stage of the journey, pairing rating scales with open-text reasons so every score could be explained.` },
            { step: `03`, title: `Collect from real, active users`, desc: `Gathered responses from 48 active urban users of both apps, capturing satisfaction and pain points stage by stage.` },
            { step: `04`, title: `Synthesise in the open`, desc: `Clustered open-text answers into themes with affinity mapping in FigJam, then read every theme against the stage scores before it became a finding.` },
            { step: `05`, title: `Turn findings into recommendations`, desc: `Framed each recommendation as the problem, the evidence and the smallest change likely to fix it, for both platforms.` },
            { step: `06`, title: `AI-assisted clustering, human-owned judgement`, desc: `Used an AI tool for a first pass at clustering 800+ open-text data points, mechanical work it does faster than a person. Every theme was checked against the raw responses and weighed against the scores before it counted; the clustering was assisted, the judgement wasn't.` }
        ],
        designDecisions: [
            {
                image: `./hgx1.jpg`,
                title: `Simplicity vs feature depth`,
                description: `Users rated Swiggy noticeably faster to use, largely because of its minimal interface. Zomato carried higher cognitive load but rewarded it with richer discovery for dine-in. Neither is objectively better: each is optimised for a different intent, and the cost appears when an app serves the wrong one.`
            },
            {
                image: `./hgx.jpg`,
                title: `When intent is delivery, speed to checkout wins`,
                description: `For delivery, users put frictionless completion ahead of exploration. Swiggy's auto-applied coupons and short checkout won clearly in the "hungry and in a rush" case, the strongest signal in the study.`
            },
            {
                image: `./hgx2.jpg`,
                title: `Trust comes from transparency, not features`,
                description: `Delivery-tracking accuracy was the biggest driver of trust in the whole survey. Users found Swiggy's tracking more reliable and more honest about delays; one truthful status update did more for trust than any discovery feature.`
            }
        ],
        challenges: [
            {
                title: `Promotional overload made Zomato's home screen exhausting`,
                solution: `Users described a home screen cluttered with ads and flashing banners, which made first navigation overwhelming. Recommendation: keep the promotions but group them into dedicated zones instead of scattering them through the feed, and adopt the auto-applied coupon pattern that already removes friction from Swiggy's checkout.`
            },
            {
                title: `Charges that appear only at the last step`,
                solution: `Delivery fees and surge charges that surface only at checkout, after a user has committed, were a recurring frustration on both platforms. Recommendation: show the full cost, even as an estimate, earlier in the flow. No amount of checkout polish recovers trust once a surprise fee has broken it.`
            },
            {
                title: `Support loops that make a bad delivery worse`,
                solution: `Users criticised automated chatbot loops when orders ran late, and Swiggy rated slightly higher for handing over to a human. Recommendation for both: escalate to a person faster during time-sensitive failures, because a chatbot loop is the wrong tool at the exact moment trust is most fragile.`
            }
        ],
        metrics: {
            title: `What I'd test next`,
            intro: `A survey shows what people report. The next round would measure what they do.`,
            items: [
                { name: `Task timing`, why: `Timed, moderated sessions on the same delivery task in both apps, to confirm the speed gap users reported.` },
                { name: `Fee transparency A/B`, why: `An early cost estimate versus fees revealed at checkout, measured by checkout abandonment.` },
                { name: `Tracking honesty`, why: `Whether proactive delay messages change satisfaction for late orders compared with silent tracking.` },
                { name: `Support handover time`, why: `Time to reach a human during a failed delivery, against satisfaction after the incident.` }
            ]
        },
        outcomes: [
            `Synthesised 800+ data points from 48 participants into five principles for high-frequency transactional apps.`,
            `Found a clear signal that speed to checkout outweighs discovery features when intent is delivery, with tracking transparency as the strongest driver of trust.`,
            `Delivered prioritised, evidence-backed recommendations for both platforms, each framed as problem, evidence and smallest likely fix.`
        ],
        reflections: `This study sharpened a belief I now design by: beautiful UI is irrelevant if the architecture adds friction during a high-intent task. The craft I learned was in the instrument, writing questions that isolate journey stages instead of asking for preference. The limits matter too: 48 self-reported responses from active urban users are a strong signal, not proof, and what people report isn't always what they do. Next I'd add moderated, timed task sessions to measure behaviour directly, and run the fee-transparency change as a real experiment.`,

        heroImage: `./food.jpg`,
        quantData: [
            {
                label: `Task efficiency (speed to checkout)`,
                bars: [
                    { brand: `Swiggy`, value: 9.2 },
                    { brand: `Zomato`, value: 6.8 }
                ]
            },
            {
                label: `Reported cognitive load (lower is better)`,
                bars: [
                    { brand: `Swiggy`, value: 3.4 },
                    { brand: `Zomato`, value: 7.9 }
                ]
            },
            {
                label: `Navigation clarity (discovery phase)`,
                bars: [
                    { brand: `Swiggy`, value: 8.5 },
                    { brand: `Zomato`, value: 7.1 }
                ]
            }
        ]
    },
    project5: {
        title: `This or That`,
        v2: {
            preview: { image: `./tot2/d-poll.jpg` },
            order: ['discovery', 'decisions', 'final', 'outcomes'],
            names: { discovery: 'The insight', decisions: 'The rule, applied', final: 'The result', outcomes: 'What I learned' },
            overview: {
                summary: `This or That lets people post a decision they're stuck on and have the community vote. The first version showed the running score before you voted, and research shows that pulls later votes toward whoever is ahead. I redesigned it around one rule: vote first, then see the crowd.`,
                problem: `A poll is only worth something if the votes are independent. Showing the tally first quietly breaks that.`,
                role: `Research and product design on the redesign, which I also built.`,
                team: `Team of four on the first version, solo on the redesign.`,
                timeline: `Feb to May 2026 first version · Nov 2026 redesign`,
                stats: [
                    { value: `1`, label: `Rule the whole redesign follows` },
                    { value: `6`, label: `Published sources behind it` },
                    { value: `25+`, label: `Beta testers on the first version` }
                ]
            },
            discovery: {
                title: `Showing the score changes the score`,
                visual: { images: [{ src: `./tot2/d-feed.jpg`, label: `Before you vote: only the count` }, { src: `./tot2/d-feed-voted.jpg`, label: `After: the split, the verdict, n`, tone: `after` }] },
                findings: [
                    { title: `Visible tallies distort outcomes`, text: `In the MusicLab study, seeing download counts made results more unequal and less predictable. In another experiment, one early upvote raised the chance of the next positive rating by about 32%.`, ledTo: `Results and arguments stay hidden until you vote.` },
                    { title: `Small samples lie`, text: `Sorting by raw percentage ranks 2 out of 2 above 100 out of 101.`, ledTo: `No verdict under 10 votes, and n is always on screen.` },
                    { title: `Lurkers still matter`, text: `Some people only want to see outcomes. Forcing a vote would push them to vote at random.`, ledTo: `A "just show me" option that records a non-vote.` }
                ]
            },
            decisionsTitle: `Every screen follows from vote first`,
            decisions: [
                { image: `./tot2/d-feed.jpg`, title: `A feed that shows the count, not the winner`, text: `Cards show the question, two big options and how many people have voted. Not who is winning. Your vote reflects your view, not the counter's.` },
                { image: `./tot2/d-poll.jpg`, title: `Results called like elections`, text: `One bar with a dashed 50% line, and a plain verdict: Too early, Too close, Leaning or Landslide. With two options, one bar and one sentence say everything.` },
                { image: `./tot2/d-ask.jpg`, title: `Help people ask better questions`, text: `A live preview of the card and a five-point check as you type: is it a question, are the options distinct, do they fit on a button. Better questions drive more votes than any feed tweak.` }
            ],
            final: {
                title: `The redesigned app`,
                note: `Sample content: the people and decisions are fictional.`,
                screens: [
                    { phones: [`./tot2/m-feed.jpg`, `./tot2/m-poll.jpg`, `./tot2/m-ask.jpg`, `./tot2/m-profile.jpg`], title: `On a phone`, note: `Every percentage is printed as text, and THIS and THAT differ in lightness as well as hue, so they stay distinct for colour-blind users.` }
                ]
            },
            outcomes: {
                title: `Let research set the rule, not taste`,
                results: [`The redesign is live. It has no usage data yet: the 25+ beta testers used the first version.`],
                next: [`Measure time to first vote and how often people pick "just show me", to see what vote-first costs in participation.`],
                reflection: `Hiding the tally is a tiny interface decision with a large effect on whether the numbers mean anything. I'd rather make one change like that than ten cosmetic ones.`
            }
        },
        glance: { problem: `The first version worked, but it showed the live tally before you voted (so later votes copied the crowd), looked generic, and had security problems serious enough to block a public launch.`, did: `Audited every file, researched how crowds influence each other, then redesigned and rebuilt the product: research, product design and full-stack engineering.`, shipped: `A live two-sided decision app: vote first and then see the split, arguments grouped by side, verdicts called like an election, and a hardened Node and Postgres backend.`, result: `9 problem areas found (4 critical) and fixed, design grounded in 6 peer-reviewed or primary sources, 7 screens on desktop and mobile, 32 integration tests.` },
        problemStatement: `This or That lets people post a decision they're stuck on and have the community vote. The first version worked, but it showed the running score before you voted, which research shows pulls later votes toward the leader. It also looked generic, displayed placeholder numbers, and had a committed database password and stored cross-site scripting. The redesign asked one question: what would a poll look like if every vote had to be honest?`,
        tagline: `A community decision app, redesigned around one finding: people vote differently once they can see the crowd`,
        category: `Product Redesign · Research · Interaction Design`,
        timeline: `Feb to May 2026 first build (team of four) · Nov 2026 redesign`,
        role: `Research, product design and full-stack engineering. Technical lead on the first build, sole designer and engineer on the redesign`,
        liveLink: `https://this-or-that-smoky.vercel.app/home.html`,
        cover: `./tot2/tot-mockup.jpg`,
        overview: [
            `This or That is a community decision app. You post a two-sided choice you're stuck on ("Lisbon or Porto for a first long weekend?"), other people vote, and you see where the crowd lands. It started as a CS7025 team project at Trinity College Dublin, where I was technical lead on a team of four, and the first version was used by more than 25 beta testers.`,
            `This case study is about what came next. I went back and read every file of that first version: 6 controllers, 6 route files, 7 pages, a 2,223-line stylesheet, the schema and the seed scripts. The structure was sound, but I found 9 problem areas, 4 of them critical. Then I researched how crowds influence each other, and redesigned and rebuilt the product around what that research says.`,
            `The redesign is live. The screens below are from it, shown on sample content: the people and decisions are fictional and generated for demonstration.`
        ],
        impactMetrics: [
            { label: `Problem areas in the audit, 4 critical`, value: `9` },
            { label: `Peer-reviewed or primary sources behind the design`, value: `6` },
            { label: `Integration tests against real Postgres`, value: `32` }
        ],
        tools: [`Research`, `Product design`, `Node.js`, `Express`, `Postgres (Supabase)`, `Vanilla JS`, `Zod`, `Helmet`],
        users: [
            { who: `Askers`, need: `An honest read on a decision they're stuck on, from people who weren't nudged by the votes already cast.` },
            { who: `Voters`, need: `Questions worth answering, one tap to take part, and a reason to come back: finding out what the asker chose.` },
            { who: `Lurkers`, need: `A way to see results without voting, without that view distorting the data for everyone else.` }
        ],
        problem: `A poll is only worth something if the votes are independent. The first version showed live percentages before you voted, and the research on social influence says that is the main threat to a poll's usefulness: in Salganik, Dodds and Watts' MusicLab study, letting people see download counts made outcomes more unequal and harder to predict, and in Muchnik, Aral and Taylor's experiment a single early upvote raised the chance of the next positive rating by about 32%. On top of that, the app had real problems: the production database password was committed to the repo, usernames and avatars reached innerHTML unescaped, the schema was out of sync with the code so a fresh install failed at sign-up, most topic picks were silently dropped, votes and comments shared one row, and the hero's "1,240 active votes" and the leaderboard were hard-coded.`,
        differentiator: {
            status: `Live`,
            title: `Vote first, then see the crowd`,
            body: `Results and arguments stay hidden until you vote. Everything else in the redesign follows from that rule: the binary format, the split bar, the verdict labels and the ranking.`,
            points: [
                `The feed shows only how many votes a decision has, never who is ahead, until you vote. Lurkers can choose "Just show me the results", which records a non-vote so the data stays clean.`,
                `Strictly two sides, drawn as one split bar with a dashed 50% line borrowed from election-night graphics, so every result reads at a glance.`,
                `Results are called like elections: Too early to call under 10 votes, Too close to call within 6 points, Leaning, and Landslide at 70% or more. One rule set on the server, used everywhere.`,
                `Arguments are grouped by side and ranked by the Wilson lower bound of "convincing" marks, so a reader meets the best case for each option instead of a pile-on.`
            ]
        },
        solution: `I treated the redesign as three problems in order: make it safe, make it honest, then make it feel like a product with a point of view. Safe meant secrets out of code, validation at the edge, a strict content security policy, rate limits, ownership checks and a database that enforces its own integrity. Honest meant designing from the research: hide the tally until you vote, never call a result on a small sample, always show n. And a point of view meant rejecting the defaults that make an app look generated (a purple gradient hero, Inter, three identical feature cards) for a visual system with two flat inks that always mean the same thing: denim for THIS, marigold for THAT. The product opens on a real feed with a decision you can vote on in the first screen.`,
        principlesTitle: `Principles from the research`,
        principles: [
            { title: `Independence first`, desc: `Nothing on screen tells you how others voted until you've voted.` },
            { title: `Honest numbers`, desc: `Always show n. Never call a result on a small sample.` },
            { title: `One tap to take part`, desc: `Voting never needs a page load, a confirmation or an account prompt mid-flow.` },
            { title: `Close the loop`, desc: `Askers report what they chose in the end, so voters learn whether their advice was taken.` }
        ],
        process: [
            { step: `01`, title: `Audit every file`, desc: `Read the whole first version and logged 9 problem areas by severity. The 4 critical ones: a committed production database password, stored cross-site scripting, a schema out of sync with the code, and topics that silently did nothing.` },
            { step: `02`, title: `Research how crowds behave`, desc: `Read the experiments on social influence (Salganik 2006, Muchnik 2013, Lorenz 2011). All three point the same way: visible tallies pull votes toward the leader. That became the core rule.` },
            { step: `03`, title: `Check the claims I wanted to make`, desc: `A meta-analysis of 63 conditions found the choice-overload effect is close to zero, so "fewer choices are better" is not why it's binary. The real reason is legibility: one bar, one margin, one verdict.` },
            { step: `04`, title: `Borrow ranking that already works`, desc: `"Rising" uses activity from the last 48 hours over (age + 2)^1.5, like Hacker News' time decay, and arguments rank by the Wilson lower bound so 2 out of 2 never beats 100 out of 101.` },
            { step: `05`, title: `Design a system that isn't a default`, desc: `Two inks with fixed meanings, a condensed scoreboard face for numbers, a newsroom grotesk for text and a mono for counts. The first cobalt was too heavy in review, so it became a calmer denim that still passes AA.` },
            { step: `06`, title: `Design seven screens`, desc: `Feed, poll detail, ask, profile, mobile feed, onboarding and a system sheet, on desktop and mobile, in light and dark.` },
            { step: `07`, title: `Rebuild the backend to enforce the design`, desc: `Node, Express and Postgres on Supabase: votes separate from arguments, a composite foreign key so an option from another poll can't be used, row locks so counters never drift, and row-level security that shuts out the public API.` },
            { step: `08`, title: `Test it, and say where AI helped`, desc: `32 integration tests against a real Postgres, including 30 simultaneous voters on one poll. I designed the canvas in Claude Design and used AI assistants on the code; the audit, the research and the decisions were mine.` }
        ],
        designDecisions: [
            {
                image: `./tot2/d-feed.jpg`,
                title: `A feed that shows the count, not the winner`,
                description: `Each card shows the question, its context, two tappable options and only the number of votes so far, with "the split shows after you pick". Lenses (For you, Rising, Fresh, Needs votes, Saved) are real queries, which the first version's feeds were not: "New" used to call the same endpoint as "For you".`
            },
            {
                image: `./tot2/d-feed-voted.jpg`,
                title: `One tap, and the split slides in`,
                description: `Voting needs no page load. After the tap, the card turns into the split bar with its verdict, the sample size and the margin, and tells you whether you sided with the majority. You can switch or undo for 10 minutes, then the vote locks.`
            },
            {
                image: `./tot2/d-poll.jpg`,
                title: `A results desk, not a pie chart`,
                description: `The poll page reads like election night: big percentages on each side, a verdict ("Too close to call"), the margin and n, and a chart of how the split moved over time. Arguments sit below in columns for each side, sorted by how convincing readers found them.`
            },
            {
                image: `./tot2/d-ask.jpg`,
                title: `Help people ask better questions`,
                description: `The composer shows a live preview of how voters will see the question, and a five-point question check: is it a question, are the options distinct, do they fit on a button, is there context, is a topic chosen. Well-written prompts are what drive participation.`
            },
            {
                image: `./tot2/d-profile.jpg`,
                title: `A record, not a vanity page`,
                description: `The profile shows your decision record: votes cast, decisions asked, how often you side with the majority overall and by topic, and decisions waiting for you to report what you chose. It replaces hard-coded placeholders ("Kelly", ID TT-2025-00421) in the first version.`
            },
            {
                image: `./tot2/d-onboarding.jpg`,
                title: `Topics that actually work`,
                description: `In the first version the interface offered 16 topics while the database held 6 differently named ones, so most picks were silently dropped. Now there are 12 topics, each tile shows an example question so the choice is concrete, and the feed starts from your picks.`
            }
        ],
        flows: [
            {
                title: `On a phone, one decision at a time`,
                desc: `The mobile layout keeps the same rules with a bottom bar for Decide, Saved, Ask and Record. Every percentage is printed as text as well as drawn, and THIS and THAT differ in lightness, not only hue, so they stay distinct for colour-blind users.`,
                steps: [
                    { image: `./tot2/m-feed.jpg`, caption: `The feed: vote count only, until you pick` },
                    { image: `./tot2/m-poll.jpg`, caption: `After voting: the split, verdict and margin` },
                    { image: `./tot2/m-ask.jpg`, caption: `Ask: THIS and THAT, in their own inks` },
                    { image: `./tot2/m-profile.jpg`, caption: `Your record, and how often you side with the crowd` }
                ]
            }
        ],
        challenges: [
            {
                title: `Hiding results without losing the lurkers`,
                solution: `Hiding the tally makes browsing less satisfying for someone who only wants outcomes. Rather than give in, every card has "Just show me the results", which records a non-vote. Lurkers are served, and the independence of the votes is kept.`
            },
            {
                title: `Security problems in a working app`,
                solution: `The first version ran, which made its problems easy to miss: a production database password base64-encoded in the config beside a hard-coded JWT secret, usernames and avatars reaching innerHTML, and votes not checked against their poll. Each one maps to an OWASP Top 10 (2025) category and a fix that is now tested: secrets only from the environment, textContent everywhere, a strict CSP, and a composite foreign key so the database itself rejects a vote for the wrong poll.`
            },
            {
                title: `Counters that stay right under load`,
                solution: `Vote counts are stored per option for fast feeds, which risks drift when many people vote at once. Voting locks the poll row in the same transaction as the vote, and a test fires 30 simultaneous voters at one poll to prove the totals stay exact.`
            },
            {
                title: `Not claiming what the evidence doesn't support`,
                solution: `It would have been easy to justify the binary format with "fewer choices are better". The meta-analysis says the effect is close to zero, so the case study doesn't claim it. Marketing benchmarks for poll engagement had no sources, so I didn't use them either.`
            }
        ],
        metrics: {
            intro: `The redesign has just shipped, so these are the measures I'd hold it to, not results.`,
            items: [
                { name: `Time to first vote`, why: `Seconds from opening the app to a first vote. One-tap participation should keep this low.` },
                { name: `Peek rate`, why: `Share of views that use "Just show me the results" instead of voting. Too high, and the vote-first rule is costing participation.` },
                { name: `Outcome reports`, why: `Share of closed decisions where the asker reports what they chose. This is the loop that brings voters back.` },
                { name: `Too-early share`, why: `Share of decisions still under 10 votes when they close. A sign that feeds are not spreading attention well.` }
            ]
        },
        outcomes: [
            `Redesigned and rebuilt a working team project into a product with a point of view: vote first, then see the crowd.`,
            `Fixed all 9 problem areas from the audit, including the 4 critical ones, each now covered by a test.`,
            `Grounded every major design decision in published research, and said plainly where the evidence did not support a claim.`,
            `Shipped a hardened backend: environment-only secrets, validation with zod, a strict CSP, rate limits, row locks and row-level security, with 32 integration tests against real Postgres.`,
            `Live at the link above, with the full audit and research write-up in the repository.`
        ],
        reflections: `The most useful thing I did on this project was go back to something that already worked and read all of it. A running app hides its problems well: the committed password, the unescaped usernames and the topics that silently did nothing were all invisible from the interface. The second lesson was letting research set the core rule instead of taste. Hiding the tally until you vote is a small interface decision with a large effect on whether the product's numbers mean anything. Next I'd measure the peek rate and time to first vote with real users, to see what the vote-first rule costs in participation.`,

        heroImage: `./tot2/tot-mockup.jpg`
    },
    project6: {
        title: `StyleBook AI`,
        v2: {
            names: { review: 'Walkthrough, Dec 2026', review2: 'User testing, Aug 2026' },
            order: ['ds', 'discovery', 'decisions', 'review2', 'review', 'final', 'outcomes'],
            review2: {
                title: `20 people used it. Here is what they valued and asked for.`,
                intro: `On 24 August 2026, 20 people used StyleBook at Trinity Business School: first-time users and design students, professional designers, React, Tailwind and Flutter developers, an accessibility specialist, freelancers and an agency owner. For each I noted what they valued, what got in the way and what they suggested, then checked every suggestion against the product.`,
                items: [
                    { severity: `What they valued`, title: `One place, AI plus control`, foundLabel: `Liked`, found: `A complete system in one place, AI generation next to manual Studio controls, developer-ready exports, and contrast verification built in.`, changeLabel: `Kept`, change: `These stay the core of the product.` },
                    { severity: `Already there`, title: `Several asks were already built`, foundLabel: `Asked for`, found: `Example prompts for people facing an empty box, measured contrast ratios rather than claims, Flutter and Tailwind exports, and a dashboard of named projects.`, changeLabel: `Result`, change: `All four already existed. The lesson was discoverability: people asked for things they had not found.` },
                    { severity: `Fixed`, title: `Get to the generator faster`, foundLabel: `Asked for`, found: `Time-pressed users wanted direct access instead of a long intro before they could type a brief.`, change: `The intro now runs in about 1.2 seconds, once per session, and the brief box is the first thing on the page.`, fixed: true },
                    { severity: `Next`, title: `Control, proof and handover`, foundLabel: `Asked for`, found: `Lock individual tokens and regenerate the rest; simulate colour-vision deficiency; preview a storefront, not just swatches; share a branded style guide with a client.`, change: `Token locking first, since designers asked for it most directly, then colour-vision simulation.`, fixed: false }
                ]
            },
            review: {
                title: `Using it as a designer with a real brief`,
                intro: `I went back to the live product as a designer with a brief ("a calm, premium skincare brand for Gen Z") and generated, edited and previewed a system. This was a persona walkthrough against the live build, not a study with outside participants.`,
                items: [
                    { severity: `High`, title: `Accent text was never checked`, found: `The verifier repaired body text, muted text and buttons, but the preview also uses the accent as text: the active nav item, soft badges, tabs. A light teal accent read at about 3.3:1, below AA, in a product that promises verified contrast.`, change: `A separate accent-for-text token is now repaired to 5:1 against the surface, keeping the hue. Every accent-as-text style uses it.`, fixed: true },
                    { severity: `Medium`, title: `Held on a blank intro`, found: `The "undesigned" intro ran for nearly three seconds on every visit, before you could type a brief.`, change: `About 1.2 seconds, and only on the first visit of a session.`, fixed: true },
                    { severity: `Low`, title: `A label on top of content`, found: `The fixed "tokens 00/24" counter sat over the hero's palette caption.`, change: `It appears only once the hero has scrolled away.`, fixed: true },
                    { severity: `Open`, title: `Taste varies run to run`, found: `One skincare brief returned two near-identical whites in a five-colour palette; another returned warm umbers that fit the brief well.`, change: `Penalise near-duplicate swatches in the repair step, and show two options when a palette looks weak.`, fixed: false }
                ]
            },
            links: [{ label: `Figma plugin ↗`, href: `https://www.figma.com/community/plugin/1672744768973480438` }],
            preview: { image: `./stylebook/sb-landing-after.jpg` },
            process: [
                { title: `Competitor analysis`, text: `Colour, type, token and AI tools each solved one slice.` },
                { title: `Survey 200+ designers`, text: `Confirmed the scattered workflow was shared, not just ours.` },
                { title: `Three directions per screen`, text: `Annotated wireframes for the landing page, AI page and Studio.` },
                { title: `Token architecture`, text: `A week on four layers before building the editor.` },
                { title: `AI with verification`, text: `The model drafts, code measures and repairs, the person decides.` },
                { title: `Audit and ship`, text: `Accessibility audit, then the published Figma plugin.` }
            ],
            overview: {
                summary: `StyleBook AI turns a written brand description into a complete design system you can edit and export. The interesting part is not that it uses AI. It is that nothing the AI proposes reaches the user unchecked: every colour pair is measured in code, repaired if it fails, and explained from the real numbers, while the person stays in control of every decision.`,
                problem: `Setting up a design system means separate tools for colour, type and accessibility, and checking everything by hand. AI generators can draft one in seconds, but they state contrast ratios they never calculated.`,
                role: `Project lead: product direction, UX design and technical implementation, bringing research and usability feedback from the team into every stage.`,
                team: `Four people at Trinity College Dublin. My M.Sc. capstone.`,
                timeline: `3 weeks research, 9 weeks build · Summer 2026`,
                stats: [
                    { value: `1.02:1`, label: `Worst AI contrast caught in testing, now repaired automatically` },
                    { value: `0`, label: `Silent substitutions: failures are reported, never hidden` },
                    { value: `200+`, label: `Designers surveyed before we built` },
                    { value: `9 + Figma`, label: `Code export formats, plus a published Figma plugin` }
                ]
            },
            discovery: {
                title: `The workflow was scattered, and AI made it fast but untrustworthy`,
                intro: `Before designing anything we mapped the tools designers already use, surveyed more than 200 designers to check the problem was shared, and then tested AI generation itself to see where it broke.`,
                findings: [
                    { title: `Every tool stops at one slice`, text: `Palette tools never check colour against real type. Font tools show a typeface on a blank page. Token tools assume a design system already exists. AI interface generators hand back a picture, not a system.`, ledTo: `One path from brief to tokens to Figma and code, with the connection between stages as the product.` },
                    { title: `Designers felt the scatter`, text: `The 200+ designer survey confirmed that jumping between apps for fonts, colours and accessibility was a shared frustration, not just mine.`, ledTo: `Scope set around the whole system, with a browsable library that works even without AI.` },
                    { title: `The model asserts, it doesn't measure`, text: `In testing, the generator produced body text at 1.02:1 contrast, nearly invisible, and separately claimed a button passed 4.5:1 when it measurably did not.`, ledTo: `A hard rule: the AI drafts, code verifies, and the person decides.` }
                ]
            },
            decisionsTitle: `Designing for trust, control and failure`,
            decisions: [
                {
                    image: `./stylebook/sb-journey.svg`,
                    title: `Where the AI sits in the flow`,
                    short: `The AI drafts, code checks every claim, the person decides.`,
                    considered: `Let the model output a finished system; use a rules engine with no AI; or let the AI draft inside checks.`,
                    chose: `The AI drafts from a shortlist of real colours and fonts, code verifies every claim, and the person reviews and decides.`,
                    why: `A brief like "calm, premium, Gen Z" needs a model to hold everything in view at once, but only code can be trusted with arithmetic, and only the user knows if it feels like their brand.`
                },
                {
                    image: `./stylebook/sb-verified.png`,
                    title: `Verified, not claimed`,
                    short: `Contrast measured and repaired in code, never asserted by the model.`,
                    considered: `Prompt the model harder to get contrast right; show a warning; or measure and repair in code.`,
                    chose: `Measure every colour pair with real WCAG maths, repair by changing lightness while keeping hue, and regenerate the written rationale from the measured numbers.`,
                    why: `Better prompting reduced errors but could not guarantee them away. A panel that shows each change, by how much and why, lets people trust the output without trusting the model.`
                },
                {
                    image: `./stylebook/sb-studio.png`,
                    title: `The person stays in control`,
                    short: `Accept the first pass, or edit any token in Studio.`,
                    considered: `Auto-apply the AI's system, or make people edit raw tokens before they see anything.`,
                    chose: `Two speeds: accept the first pass and export in a minute, or open any token in Studio, edit it against a realistic interface, and watch the rationale update.`,
                    why: `Founders want a credible start; designers want control. Neither path should slow the other, and every edit is undoable.`
                },
                {
                    image: `./stylebook/sb-tokens.svg`,
                    title: `A token architecture that makes edits land`,
                    short: `Four layers, so one edit changes everything it should.`,
                    considered: `A flat list of tokens, or layered tokens with roles and overrides.`,
                    chose: `Four layers: raw tokens, semantic roles, an alias layer components read, and per-component overrides on top.`,
                    why: `A colour is only right next to a typeface, at a size, on a surface. Layers let one change flow through ten components in both themes. I spent a full week on this before building the editor.`
                }
            ],
            iterationsTitle: `What changed, and why`,
            iterations: [
                {
                    images: [{ src: `./stylebook/sb-wf-landing-v1.jpg`, label: `Direction A · prompt merged into the hero`, tone: `after` }, { src: `./stylebook/sb-wf-landing-v2.jpg`, label: `Direction B · canvas-first before/after` }, { src: `./stylebook/sb-wf-landing-v3.jpg`, label: `Direction C · the scroll story, refined` }],
                    title: `Three directions for every key screen`,
                    feedback: `Before committing, we wireframed three directions for each key screen (the landing page, the AI page and Studio) and annotated every one with what changed and why.`,
                    change: `For the landing page, Direction A won: the prompt moved into the hero so people could try the product straight away. The same comparison shaped the AI page and Studio.`
                },
                {
                    images: [{ src: `./stylebook/sb-wf-studio-v1.jpg`, label: `Studio A · accordion rail` }, { src: `./stylebook/sb-wf-studio-v2.jpg`, label: `Studio B · controls in a bottom drawer` }, { src: `./stylebook/sb-wf-studio-v3.jpg`, label: `Studio C · sticky sidebar (shipped)`, tone: `after` }],
                    title: `Studio: where should the controls live?`,
                    feedback: `Editing tokens needs many controls, but the live preview is what tells you whether a change works.`,
                    change: `We compared an accordion rail, a bottom drawer and a sticky sidebar, each annotated, to balance control density against preview space. Direction C shipped: a sticky sidebar of controls, with the live preview filling the rest.`
                },
                {
                    images: [{ src: `./stylebook/sb-landing-before.jpg`, label: `Before · July: a 16,500 px scroll story, no prompt on the page` }, { src: `./stylebook/sb-landing-after.jpg`, label: `After · a working prompt in the first screen`, tone: `after` }],
                    title: `The landing page buried the product`,
                    feedback: `The first version told a "watch a page come to life" story over 16,500 px of scrolling. There was no prompt box anywhere on it: to try the generator you had to find the button in the nav.`,
                    change: `We put a live, working prompt directly in the hero, 605 px from the top, and kept the story underneath as optional depth.`
                },
                {
                    title: `Vague generations, then unsafe ones`,
                    feedback: `Early outputs read as generic, and later ones failed contrast while claiming to pass.`,
                    change: `I redesigned the prompt to break each brief into its parts and added a shortlisting step so the model chooses from about 1,900 real colours and fonts. Then the verification loop above caught what was left.`
                },
                {
                    title: `Figma export that looked right but wasn't`,
                    feedback: `The first export rebuilt layout from token values on the server, and was subtly wrong everywhere.`,
                    change: `The shipped plugin reads the real rendered geometry from the browser. Measuring reality fixed most fidelity problems at once.`
                },
                {
                    title: `Fixing the reported bug, not the convenient one`,
                    feedback: `A teammate reported outline buttons vanishing in dark mode. The quick fix darkened every border in the app.`,
                    change: `A narrower role used only where a border is a control's whole boundary. The button went from 1.32:1 to 3.04:1, and nothing else moved. A later accessibility audit also fixed muted text at 1.8:1 in about 200 places and a mobile nav unreachable below 640 px.`
                }
            ],
            final: {
                title: `The shipped product`,
                note: `Screenshots of the live product. Try it, or import a system into Figma with the published plugin.`,
                screens: [
                    { image: `./stylebook/sb-hero.png`, title: `A number that has to be true`, note: `The 13.0:1 contrast figure in the hero is computed live from whatever palette is on screen, because a tool that measures can't fake its own shop window.` },
                    { image: `./stylebook/sb-verified.png`, title: `The verification panel`, note: `Which tokens were adjusted, by how much, and why, in plain language written from the measured values.` },
                    { image: `./stylebook/sb-studio.png`, title: `Studio`, note: `Edit any token against a realistic product page; ten components follow in four interaction states, light and dark.` },
                    { image: `./stylebook/sb-colors.png`, title: `A library that works without AI`, note: `Nearly 2,000 named shades to browse and filter, so the product was useful even in weeks the pipeline broke.` }
                ]
            },
            outcomes: {
                title: `Shipped, published, and honest about the gaps`,
                results: [
                    `A live product that goes from a brief to a checked, editable system exported to 9 code formats, PDF or Figma.`,
                    `The StyleBook Import plugin published to the Figma Community after a review that included a security disclosure.`,
                    `Every AI-proposed colour pair is measured before anyone sees it; anything that can't be repaired is reported as a deviation.`,
                    `28 passing tests, and a formal accessibility audit with its failures fixed.`,
                    `Presented at a three-day public showcase.`
                ],
                limitations: [
                    `Too new for usage data, so success measures are planned, not results.`,
                    `No rate limiting on the AI endpoint yet.`,
                    `No automated accessibility testing in the build, and no testing with assistive-technology users.`
                ],
                next: [
                    `Measure brief-to-first-export time and how often the verifier has to repair the model.`,
                    `Test with screen-reader and keyboard-only users.`,
                    `Add rate limiting and automated accessibility checks to the pipeline.`
                ],
                reflection: `The habit I'll carry furthest is verifying instead of asserting. It started as a rule about a language model's arithmetic and became how I work: measure the rendered result, then make the claim. Next time I'd also pair with teammates on the first features rather than splitting the build into clean slices from day one, so more of the team understands how the pieces connect.`
            }
        },
        glance: { problem: `Setting up a design system means juggling separate tools for colour, type and accessibility, and checking everything by hand.`, did: `My idea. Surveyed 200+ designers with the team, then led four people as project lead and wrote nearly all of the code (207 of 212 commits).`, shipped: `A live app that turns a written brand brief into a checked design system, exporting to 9 code formats and to Figma through a published plugin.`, result: `Every AI-proposed colour pair is measured and repaired in code. Presented at a three-day public showcase.` },
        problemStatement: `Designers juggle a different app for every part of a design system: one for colour, another for fonts, another for accessibility. Nothing connected those steps, so checking happened by hand across separate tools. StyleBook AI turns one written brand description into a single verified, exportable system.`,
        tagline: `A written brand description in, a verified, exportable design system out. Built and shipped with a team of four.`,
        category: `AI Product · Design Systems · Team Lead`,
        timeline: `9 weeks build, 3 weeks research · Summer 2026`,
        role: `Project lead for a team of four: product direction, UX design and technical implementation`,
        liveLink: `https://stylebook.site`,
        overview: [
            `StyleBook AI takes a plain-language brand description, such as "a calm, premium skincare brand aimed at Gen Z", and returns a complete design system: a colour palette with each colour assigned a role, a heading and body font pairing, a type scale, spacing and radius values, and styling for ten interface components. Every part is editable by hand, and the finished system exports as production code in nine formats or imports straight into Figma as editable components, through a plugin I built and published to the Figma Community.`,
            `It was my idea. I pitched it to a team of four at Trinity College Dublin and led it as project manager and lead engineer: I chose the stack, wrote the architecture and carried out the implementation across the AI pipeline, the token system, the live editor, the export formats, authentication, the database and the Figma plugin. Of 212 commits, 207 are mine. That says a lot about where the building happened and little about where the thinking happened, because two teammates' research and testing shaped several of the decisions I'm proudest of.`,
            `The bet underneath StyleBook is that design decisions are only correct in relation to each other: a colour is right or wrong next to a typeface, at a size, on a surface. So the system, not the individual swatch, had to be the unit of work.`
        ],
        impactMetrics: [
            { label: `Colours, fonts & themes in the library`, value: `1,922 / 1,933 / 90` },
            { label: `Export formats, plus Figma & PDF`, value: `9` },
            { label: `Designers surveyed`, value: `200+` }
        ],
        tools: [`Next.js 14 · TypeScript · Tailwind`, `Google Gemini for generation`, `Supabase · Zustand · Zod`, `Figma Plugin API`],
        users: [
            { who: `Founders and solo builders`, need: `A credible, accessible design system from a description, without hiring a designer or learning token tooling.` },
            { who: `Product designers`, need: `A strong first pass they can take control of, edit in context and send to Figma or code without rebuilding it.` },
            { who: `Developers`, need: `Tokens in a format their stack already reads, so the design arrives as code rather than as a picture.` }
        ],
        problem: `Every comparable tool covers one piece of the problem and stops. Palette tools like Coolors or Realtime Colors give you five colours with no way to check them against real type. Typography tools like Google Fonts or Fontjoy show a typeface on a blank page, disconnected from any colour decision. Design-token infrastructure like Tokens Studio assumes a design system, and a design team, already exist. AI interface generators like v0 or Uizard produce a screen, not a system, and hand back a picture or a slab of code rather than a token layer a product can grow on. Nothing spans the full path from a written description to something exportable, and the team's market research confirmed it: the honest positioning was the connection between those stages, not any single stage.`,
        differentiator: {
            status: `Live`,
            title: `Measured, not claimed`,
            body: `StyleBook's edge isn't that it uses AI. It's that nothing the AI proposes reaches the user unchecked. Every colour pair is measured in code with the same contrast maths the interface renders, repaired if it fails, and the written rationale is regenerated from the real numbers, so the explanation can never contradict the result.`,
            points: [
                `Contrast measured with real WCAG maths, never asserted by the model.`,
                `Failing colours repaired by adjusting lightness while keeping hue, so the brand intent survives.`,
                `Anything that can't be saved is reported as a deviation, never silently swapped.`,
                `One path from brief to tokens to Figma and code, instead of four tools and a spreadsheet.`
            ]
        },
        solution: `A brief like "calm, premium, Gen Z" isn't something a rules engine can act on: the tone words imply dozens of decisions about hue, contrast, type weight and spacing that only make sense together. That's the honest case for a generative model here: it can hold the whole brief in view and propose something coherent across every dimension at once. But proposing coherent options isn't the same as being correct about them, so the product draws a hard line between two roles. The AI interprets and drafts: it reads the brief, proposes a first system and writes the reasoning. The person owns intent and judgement: they state the brief, read the verification panel, and decide whether the result really reads as the brand before accepting it, editing it or asking for another pass. The model never certifies its own homework. To keep it choosing from real options, a shortlisting step samples a capped, rotating set from a library of nearly 2,000 colours and over 1,900 fonts, so it can't invent a typeface with no file to load. The result opens in Studio, an editor built around a realistic rendered page rather than a sheet of swatches, and leaves through nine code formats or a Figma plugin that reads real rendered geometry instead of reconstructing layout from token values.`,
        principles: [
            { title: `The system is the unit of work`, desc: `A colour is only right next to a typeface, at a size, on a surface. Every screen edits decisions in context, never in isolation.` },
            { title: `Measure, don't assert`, desc: `Any number the product shows, including the contrast ratio in its own hero, is computed live. The model drafts; code verifies.` },
            { title: `Two speeds, one tool`, desc: `Accept the first pass and export in a minute, or open any token and take full control. Neither path makes the other slower.` },
            { title: `Useful without the AI`, desc: `The browsable library works with zero generation, so the product had value even in weeks the pipeline was broken.` }
        ],
        process: [
            { step: `01`, title: `Analyse what already exists`, desc: `Before designing anything, I studied the competitors: the tools designers already use for colour, type and accessibility. Each does one slice of the job well. Nothing on the market did the whole job in one place.` },
            { step: `02`, title: `Name the problem, then survey 200+ designers`, desc: `To set up one design system you jump between many different apps: one for fonts, one for colours, another for accessibility, and more. We surveyed more than 200 designers to check that this scattered workflow was a shared problem, not just mine, and that gap became the brief.` },
            { step: `03`, title: `Pitch the idea, then build it with the team`, desc: `StyleBook AI was my own idea. I pitched it to the team, they received it well, and we committed to building it together, with me leading the work.` },
            { step: `04`, title: `Split scope by what could ship first`, desc: `Debated a narrower "nice colour tool" against the fuller pipeline. Chose to build the browsable library first, since it works with zero AI, and treat generation as a layer on top, so there was always something real to show, even mid-build.` },
            { step: `05`, title: `Get the token architecture right first`, desc: `A full quiet week (week 5) went into the layering model alone: raw palette values feeding derived semantic roles, feeding an alias layer that components actually read, with per-component overrides on top. Getting that order wrong would have been expensive to unwind later.` },
            { step: `06`, title: `Make the AI's claims checkable, not trustable`, desc: `After the generator produced body text at 1.02:1 contrast, and separately claimed a button passed 4.5:1 when it measurably didn't, every colour pair the model proposes is measured and repaired in code, and the written explanation is regenerated from the real numbers afterwards.` },
            { step: `07`, title: `Rebuild the landing page around the product`, desc: `The first version was a scroll-driven narrative that buried the generator below a story. The shipped version puts a live, working prompt box directly in the hero, with the story kept underneath as optional depth.` },
            { step: `08`, title: `Match reality instead of modelling it`, desc: `The first Figma export reconstructed layout from token values on the server and was subtly wrong throughout. The version that shipped reads real rendered geometry from the browser: a specific, transferable lesson about measuring over modelling.` },
            { step: `09`, title: `Audit, then ship the plugin`, desc: `A formal accessibility pass found and fixed real failures (muted text at 1.8:1 in about 200 places, a mobile nav unreachable below 640px) before the Figma plugin went through Figma's own review, which included a security disclosure and a reviewer-requested screen recording.` }
        ],
        designDecisions: [
            {
                image: `./stylebook/sb-hero.png`,
                title: `A hero built like a printer's proof, with a number that has to be true`,
                description: `The landing page reads like a press sheet: registration marks, a stepped headline, a live prompt box wired to the real generator. The 13.0:1 contrast figure in the hero isn't decoration; it is computed live from whatever palette is on screen. Hardcoding it would have been easier and nobody would have noticed, but a tool whose whole argument is that it measures rather than asserts can't have a fake measurement in its own shop window.`
            },
            {
                image: `./stylebook/sb-verified.png`,
                title: `Verified, not claimed: the mechanic the product is built on`,
                description: `Every generated system ships with a panel that shows its work: which tokens were adjusted, by how much, and why. "colors.primary asked for #d0c9c3, shipped #af815a... saturation was 12%, too washed out to read as an action colour." The panel exists because the alternative, a model writing confidently about numbers it never calculated, is exactly what makes AI design tools untrustworthy. It was a real bug I hit in testing, not a hypothetical.`
            },
            {
                image: `./stylebook/sb-studio.png`,
                title: `Studio: a live product page, not a sheet of swatches`,
                description: `Editing happens against a realistic rendered interface, here a member dashboard for the generated "Aether Skincare" brand, because a colour or a component only shows whether it works once it sits next to the others in a real layout. The interface supports two mental models at once: someone who just wants a usable system accepts the first pass and exports without opening a token panel; someone who wants control edits any value and watches the rationale update to explain what changed, instead of going stale next to a number it no longer describes. Making all ten components, in four interaction states, in light and dark, genuinely follow an edited token took longer than getting the first version on screen.`
            },
            {
                image: `./stylebook/sb-colors.png`,
                title: `The colour wall: a library built to be browsed`,
                description: `Nearly 2,000 shades, hung salon-style with names, hex values and mood tags, searchable and filterable by family. It exists because generation was always meant to be a layer on top of something that works without it: building the library first meant there was real, usable product even in weeks when the pipeline was broken.`
            }
        ],
        challenges: [
            {
                title: `Making AI output trustworthy`,
                solution: `The hardest problem in the project. During testing the generator produced body text at 1.02:1 contrast, very nearly invisible, and separately wrote reasoning claiming a button met 4.5:1 when it measurably didn't. The fix was to stop trusting the model on anything measurable: every colour pair is measured in code, repaired by adjusting lightness while preserving hue, and the explanation is regenerated from the real numbers. If a colour can't be saved that way, the system reports it as a deviation instead of silently substituting something the user never chose.`
            },
            {
                title: `Matching Tokens Studio's exact export format`,
                solution: `Tokens Studio's documentation describes its JSON shape loosely enough that a plausible reading still produces a file that imports without error and simply shows nothing: no stack trace, no error to chase. It took about six attempts over three days, comparing our output property by property against a reference export known to import correctly, until the exact mismatch surfaced.`
            },
            {
                title: `Fixing the reported bug instead of the convenient one`,
                solution: `A teammate reported outline buttons disappearing in dark mode. The first fix, raising every border in the app to 3:1, technically worked but made every card, table and modal border about two and a half times darker in both themes: an unrequested redesign that also broke a deliberate rule separating control borders from decorative hairlines. The right fix was narrower: a separate role used only where a border is a control's entire boundary. The outline button went from 1.32:1 to 3.04:1 in dark mode, and card borders didn't move. The fix that makes a symptom disappear isn't always the right one, and the difference is usually only visible if you measure something nobody asked about.`
            }
        ],
        metrics: {
            intro: `StyleBook is live but too new for meaningful usage data, so these are the measures I'd hold it to.`,
            items: [
                { name: `Brief to first export`, why: `Minutes from typing a brief to exporting tokens. The whole promise is collapsing four tools into one path.` },
                { name: `Repairs per generation`, why: `How often the verifier has to fix the model. A rising number means prompting or shortlisting has drifted.` },
                { name: `Edits after generation`, why: `How much people change the first pass, read in both directions: zero edits can mean trust or indifference, so it pairs with export rate.` },
                { name: `Figma import success`, why: `Share of plugin imports that complete with no manual fixes. Portability is only real if it works the first time.` }
            ]
        },
        outcomes: [
            `Shipped a working, publicly deployed application: 1,922 colours, 1,933 fonts and 90 themes across 12 categories, 9 code export formats plus PDF and Figma, 10 editable components with 4 interaction states each, and 28 passing tests across a 32-route TypeScript codebase.`,
            `Published the StyleBook Import plugin to the Figma Community after a review that included a security disclosure and a reviewer-requested screen recording, and rebuilt the export pipeline to measure real rendered DOM geometry rather than reconstruct layout, which fixed most fidelity problems at once.`,
            `Ran a formal accessibility audit that found and fixed real failures (muted text at 1.8:1 in roughly 200 places, a mobile nav unreachable below 640px), on top of accessibility built into the token layer from the start.`,
            `Presented at a three-day public showcase, giving the same full technical walkthrough to every visitor regardless of background. The recurring response was that people hadn't seen a tool go from a description to a checked, editable, exportable system, and several suggested it had genuine commercial potential.`
        ],
        reflections: `The habit I'll carry furthest is verifying instead of asserting. It started as a narrow decision not to trust a language model's arithmetic and became a general one: it's why the accessibility audit measured real rendered values instead of trusting a colour's name, why the privacy policy was written only after reading the validation code it describes, and why every factual claim in the report behind this project was checked against the codebase first. The honest gaps are worth naming too: there's no rate limiting on the AI endpoint yet, no automated accessibility testing in the build pipeline, and no testing with real assistive-technology users, which is the standard that matters and the one I can't claim. Next time I'd pair on the first two or three features rather than splitting the build into clean vertical slices from day one; my split shipped the product in nine weeks but left me as the only person who understood how the pieces connected.`,

        heroImage: `./stylebook/sb-hero-bg.jpg`
    },
    project7: {
        title: `PawFect`,
        v2: {
            order: ['discovery', 'iterations', 'decisions', 'final', 'outcomes'],
            names: { discovery: 'The brief', iterations: 'Three design passes', decisions: 'Promises the app keeps', final: 'The app', outcomes: 'Reflection' },
            cap: { iterations: 3 },
            preview: { image: `./pawfect/pf-cover.jpg` },
            process: [
                { title: `Research`, text: `Market analysis and customer research with the clinic.` },
                { title: `Jobs and rules`, text: `Six capability areas, written as rules engineers could build.` },
                { title: `Prioritise by frequency`, text: `Daily needs got tabs; billing appears in context.` },
                { title: `Three design passes`, text: `Template, then native, then native with varied layouts.` },
                { title: `Through QA`, text: `Worked with engineers from discovery to release.` }
            ],
            overview: {
                summary: `PawFect is a pet care app for a veterinary and grooming clinic in Hyderabad. It puts the whole relationship between an owner, their dog and the clinic in one place: booking, a digital health passport, reminders worked out from the record, chat with the clinic team, and every price shown before you pay.`,
                problem: `A dog's care was spread across a paper vaccine book, WhatsApp, phone calls and a bill that arrived last. Owners missed boosters and met prices too late; the clinic spent its day on the phone.`,
                role: `Product Associate at DreamWeavers. I owned the product requirements (research, use cases, specifications, priorities) and contributed to the UI through direction and critique.`,
                team: `DreamWeavers product team with engineers, for a client clinic.`,
                timeline: `Feb to Aug 2025`,
                stats: [
                    { value: `6`, label: `Capability areas from one clinic brief` },
                    { value: `30+`, label: `Screens in one working prototype` },
                    { value: `1`, label: `Visit for everything a dog is due` }
                ]
            },
            discovery: {
                title: `The admin was the problem, for owners and for the clinic`,
                intro: `I led the market analysis and customer research: what owners juggle today, where the clinic loses time, and what other pet apps leave out.`,
                findings: [
                    { title: `Care lives in places that don't talk`, text: `Vaccine history in a paper book, reminders on WhatsApp, booking by phone in clinic hours, aftercare on paper. The next booster date was a guess.`, ledTo: `A health passport that works out what's due from the record.` },
                    { title: `Prices arrive too late`, text: `Costs came up at the counter, often after the work was done, and estimates waited on a phone call.`, ledTo: `Every price shown for the dog's size before booking, and estimates approved in the app.` },
                    { title: `The clinic pays for the friction`, text: `Late boosters, slots lost to no-shows, and reception tied up with routine questions.`, ledTo: `Goals the clinic could measure: boosters on time, fewer calls, refilled slots, faster payment.` }
                ]
            },
            decisionsTitle: `Turning a long feature list into a few promises`,
            decisions: [
                {
                    phones: [{ src: `./pawfect/pf-home-tall.jpg`, scroll: true }],
                    title: `Structure by how often owners need it`,
                    considered: `A tab for every feature in the brief, or a structure ranked by frequency of use.`,
                    chose: `Daily care and doses, weekly messages and monthly bookings earned the five tabs; billing appears in context, on Home or a visit, when there's something to pay.`,
                    why: `Billing happens a few times a year. Giving it a permanent tab would cost space every owner needs every day.`
                },
                {
                    phones: [{ src: `./pawfect/pf-book-service-tall.jpg`, scroll: true }, { src: `./pawfect/pf-vaccines.jpg` }],
                    title: `Price before commitment, everything due in one visit`,
                    considered: `Quote at the counter as before, or show prices and what's due while booking.`,
                    chose: `Every service is priced for the dog's size before booking, and anything else the dog is due for this month is offered in the same visit, with its price.`,
                    why: `It answers the two complaints at once: no surprise bills, and no extra trips for a booster the app already knew was due.`
                },
                {
                    phones: [{ src: `./pawfect/pf-chat.jpg` }],
                    title: `Safe before convenient`,
                    considered: `Make chat the main way to reach the clinic, or keep a clear line for emergencies.`,
                    chose: `Chat says plainly it isn't for emergencies, the 24-hour line is one tap away, urgent symptoms during booking prompt a call, and results appear only after a vet has reviewed them.`,
                    why: `An app that makes the clinic easy to message must not become where emergencies go.`
                }
            ],
            iterationsTitle: `Three design passes`,
            iterations: [
                { title: `Pass 1: it worked, but looked like a template`, feedback: `A trendy display font, cream backgrounds and pastel tiles on every card. Nothing felt like a real product.`, change: `Moved to native iOS conventions so the app feels familiar on first use.` },
                { title: `Pass 2: native, but every section a list`, feedback: `Adopting iOS conventions went too far: every section became the same grouped list, like a settings screen.`, change: `Kept the native treatment and gave each section a layout suited to its job.` },
                { title: `Pass 3: one calm home screen`, feedback: `The brief asked Home to hold eight kinds of information at once.`, change: `Ordered them by urgency and gave each its own shape: a swipeable row for what needs action, today's doses, one bold card for the next visit, lighter rows for the rest.` }
            ],
            final: {
                title: `The prototype`,
                note: `Screens from the PawFect design, shown on sample data for a household with two dogs. Longer screens scroll inside the frame.`,
                screens: [
                    { phones: [`./pawfect/pf-book-time.jpg`, `./pawfect/pf-book-details.jpg`, `./pawfect/pf-book-confirm.jpg`, `./pawfect/pf-book-done.jpg`], title: `Booking in four steps`, note: `Who and what, when, details, confirm, with the total and time pinned to the bottom the whole way.` },
                    { phones: [`./pawfect/pf-appointment.jpg`, `./pawfect/pf-queue.jpg`, `./pawfect/pf-health.jpg`, `./pawfect/pf-care.jpg`], title: `On the day, and every day`, note: `Check in from the car park and watch a live queue; a health passport that works out what's next; today's doses and tasks.` },
                    { phones: [`./pawfect/pf-billing.jpg`, `./pawfect/pf-estimate-approve.jpg`, `./pawfect/pf-pay.jpg`], title: `Money without the awkward conversation`, note: `Approve an estimate within its range, then pay by UPI in two taps and send the insurance claim.` }
                ]
            },
            outcomes: {
                title: `Requirements the build and QA could check`,
                results: [
                    `Requirements for all six areas of the brief, written as jobs, rules and use cases engineering could build and QA could test.`,
                    `Every rule designed into the screens: boosters 12 months after the last dose, prices by dog size, free cancellation up to 24 hours before, waitlist offers, estimate approval.`,
                    `30+ screens following native iOS conventions, with payments shaped around how Hyderabad pays: UPI first.`
                ],
                limitations: [
                    `A client prototype: I can't report live usage or clinic results here.`,
                    `I contributed to the UI rather than owning it; my ownership was the requirements.`
                ],
                next: [
                    `Measure boosters given on time, bookings made without a call, cancelled slots refilled and days to payment.`
                ],
                reflection: `Owning the requirements taught me that a long feature list usually hides a few promises. PawFect's came down to three: you'll always know what your dog needs, you'll never be surprised by a price, and the clinic is one message away. Every requirement and every screen had to keep one of them.`
            }
        },
        glance: { problem: `A dog's care is spread across a paper vaccine book, WhatsApp and phone calls, and the bill arrives last.`, did: `As Product Associate at DreamWeavers I owned the requirements: market and customer research, use cases, specifications and priorities, and contributed to the UI.`, shipped: `A 30+ screen app for a Hyderabad vet and grooming clinic: booking, a digital health passport, reminders from the record, chat and UPI payments.`, result: `Requirements for all six areas of the brief, written as rules engineering could build and QA could test.` },
        problemStatement: `A dog's care is spread across a paper vaccination book, WhatsApp reminders, the clinic's phone line and a bill that only arrives at the end. Owners miss boosters and find out the price too late, while the clinic spends its day on the phone. PawFect puts the whole relationship between an owner, their dog and their clinic into one app.`,
        tagline: `A pet care app for a veterinary and grooming clinic in Hyderabad: book in a few taps, carry a digital health passport, and see every price before you pay`,
        category: `Mobile App · Product Requirements · UX`,
        timeline: `Feb to Aug 2025 · DreamWeavers, Hyderabad`,
        role: `Product Associate at DreamWeavers. Owned the product requirements and contributed to the UI design`,
        cover: `./pawfect/pf-cover.jpg`,
        device: `phone`,
        overview: [
            `PawFect is a mobile app for a pet care clinic in Hyderabad that offers vet care and grooming for dogs, and was a client project during my time at DreamWeavers. It gives the clinic's clients one place to book visits and check in on arrival, keep each dog's full health record in a digital passport, get reminders that come from that record, message the clinic team, and approve or pay costs by UPI.`,
            `As a Product Associate, I owned the product requirements. I led the market analysis and customer research, turned the clinic's brief into six capability areas (a personalised home, booking, the health passport, care reminders, chat and payments), wrote what each had to do and the rules behind it as use cases and specifications, set the priorities with the engineers, and reviewed every screen against them. I also contributed to the UI design, mainly through direction and critique on each design pass.`,
            `The screens below cover more than 30 screens across those six areas, shown on sample data for a household in Kompally with two dogs.`
        ],
        impactMetrics: [
            { label: `Capability areas from one clinic brief`, value: `6` },
            { label: `Screens in one working prototype`, value: `30+` },
            { label: `Visit for everything a dog is due`, value: `1` }
        ],
        tools: [`Market analysis`, `Product requirements`, `Use cases and specs`, `UX flows`, `UI design (contributor)`],
        users: [
            { who: `Dog owners`, need: `Know what each dog needs and when, book without phoning, and never be surprised by a bill.` },
            { who: `New puppy owners`, need: `Get through the puppy vaccines, worming and a first groom with a prompt at the right moment, instead of a pile of leaflets.` },
            { who: `The clinic team`, need: `Fewer missed boosters and no-shows, fewer routine calls to reception, estimates approved before the day and invoices paid without chasing.` }
        ],
        problem: `Keeping a dog healthy is mostly admin, and it lives in places that don't talk to each other. The vaccination history is in a paper book, so the next booster date is a guess. Booking means calling during clinic hours or sending a WhatsApp message someone has to answer, and moving a slot means doing it all again. Medicine instructions and aftercare advice are handed over on paper and forgotten. Costs come up at the counter, often after the work is done. The clinic carries the cost of all this: boosters given late or not at all, slots lost to no-shows that a waitlist could have filled, reception tied up with questions an app could answer, and estimates waiting on a phone call. The brief asked for one app that fixes this for owners while taking load off the clinic.`,
        differentiator: {
            status: `Working prototype`,
            title: `Everything due, in one visit`,
            body: `PawFect knows what each dog is due for because it works it out from the record: every booster falls due 12 months after its last dose, and flea, worm, dental and grooming routines follow their own intervals. So booking doesn't start from a blank form. When an owner books, anything else that dog is due for in the coming month is offered as part of the same visit, with its price, so one trip covers it.`,
            points: [
                `Booster dates are calculated from the vaccination history, never typed in twice, so they move on by themselves when a dose is recorded, including one given at another clinic.`,
                `Booking a consultation for a dog with an overdue booster and a due dental check offers both, priced for that dog's size. A booster visit covers every booster that is due, for one fee.`,
                `If the best slot is days away, owners can join a waitlist. When someone cancels, the earlier slot is offered to them first, and they decide whether to move.`,
                `On the day, owners check in from the car park and watch their place in a live queue, so a nervous dog can wait outside until it's their turn.`
            ]
        },
        solution: `I wrote the requirements around the owner's jobs and the clinic's rules, not around screens. The brief listed a lot of features, so I sorted them by how often an owner would need them: doses and care tasks daily, messages weekly, bookings monthly, billing a few times a year. That frequency shaped the structure. Home, Visits, Health, Care and Chat became the five tabs, and billing appears in context, on Home or a visit, when there is something to pay or approve, rather than taking a permanent tab. Every requirement carried a rule the build could implement and the clinic could check: a booster is due 12 months after the last dose; every service is priced for the dog's size before booking; cancelling is free up to 24 hours before; nothing over ₹1,000 goes ahead without the owner's approval. For the interface, I pushed for an app that feels familiar on first use by following native iOS conventions, and for restraint on the home screen, which the brief asked to hold eight different kinds of information.`,
        principlesTitle: `Principles I set`,
        principles: [
            { title: `Work it out from the record`, desc: `Due dates, supply left and reminders are calculated from what the clinic has recorded, so nothing is entered twice and nothing drifts.` },
            { title: `Price before commitment`, desc: `Every service shows its price for the dog's size before booking. Bigger work arrives as an estimate the owner approves or declines in the app.` },
            { title: `Lead with the next action`, desc: `Home opens on what needs attention, each item with one clear action. Everything else is one tap away.` },
            { title: `Safe before convenient`, desc: `Chat says it is not for emergencies, booking flags urgent symptoms with a prompt to call, and results appear only once a vet has reviewed them.` }
        ],
        process: [
            { step: `01`, title: `Research the market and the clinic's clients`, desc: `Led the market analysis and customer research: what owners juggle today, where the clinic loses time, and what other pet apps leave out. It set the clinic's goals: fewer missed boosters and no-shows, fewer routine calls, estimates approved before the day, invoices paid without chasing.` },
            { step: `02`, title: `Write requirements as jobs and rules`, desc: `Broke the brief into six capability areas. For each one I wrote the owner's jobs, the clinic's rules and what done looks like, such as "if a dog has vaccination history, show the next date a year after the last dose".` },
            { step: `03`, title: `Prioritise by how often it's needed`, desc: `Ranked every capability by how often an owner would use it. Daily care and doses earned a tab; billing became contextual, appearing on Home and in visits when there is something to pay.` },
            { step: `04`, title: `Model a real household`, desc: `Specified the sample data: a four-year-old Golden Retriever recovering from surgery with a skin allergy, and a seven-month-old Beagle finishing her puppy course. Every screen could then be reviewed in realistic states: overdue, due soon, recovering, running low.` },
            { step: `05`, title: `Map the flows and their edge cases`, desc: `Booking in four steps, check-in and the live queue, waitlist offers, refills, estimate approval, payment and insurance claims, each with its awkward cases: a fully booked day, cancelling inside 24 hours, a dog with no insurance.` },
            { step: `06`, title: `Review every design pass`, desc: `The first pass worked but looked like a generic template. The second felt native but turned every section into the same list, like a settings screen. The third kept the native feel and gave each section a layout suited to its job.` },
            { step: `07`, title: `Work with engineering through QA`, desc: `Defined the requirements alongside the engineers from discovery through QA, so every rule had an owner and a test: booster dates, size-based prices, the 24-hour cancellation window, waitlist offers.` },
            { step: `08`, title: `Use LLMs to speed up specs, not to decide`, desc: `Used LLMs to draft specifications and stress-test edge cases faster. The requirements, the priorities and the calls on what to cut stayed product decisions.` }
        ],
        designDecisions: [
            {
                image: `./pawfect/pf-home-tall.jpg`,
                scroll: true,
                title: `A home screen that answers "what does my dog need today?"`,
                description: `Each dog gets a card with its photo and a three-part health summary: vaccines, medicines and weight. Below sits a swipeable row of what needs attention, each with one action: an overdue booster, an earlier groom slot, a refill running low. Then today's doses and tasks with a progress ring, and the next visit as one bold card with check-in. The brief asked Home to hold eight kinds of information; ordering them by urgency, and giving each its own shape, is what keeps it calm.`
            },
            {
                image: `./pawfect/pf-book-service-tall.jpg`,
                scroll: true,
                title: `Prices for your dog, before you pick a time`,
                description: `Booking starts with the dog and the service, and every price is shown for that dog's size, so the grooming price for a Golden Retriever isn't the price for a Beagle. If the dog is due for anything else, the app offers to add it to the same visit with its price. A booster visit covers every booster that is due, for one fee.`
            },
            {
                images: [{ src: `./pawfect/pf-book-time.jpg` }, { src: `./pawfect/pf-visits.jpg` }],
                title: `Real availability, and a waitlist that works for the owner`,
                description: `Owners pick a vet, nurse or groomer, or anyone for the soonest slot, and see real availability day by day. On the waitlist, when someone cancels, the owner is offered the earlier slot first, shown side by side with their current time, and decides whether to take it. Their booking is safe either way.`
            },
            {
                images: [{ src: `./pawfect/pf-appointment.jpg` }, { src: `./pawfect/pf-queue.jpg` }],
                title: `Check in from the car park`,
                description: `On the day, the appointment opens on a single card with the time, the team member and check-in. Once checked in, a live queue shows how many dogs are ahead and roughly how long it will be, so a nervous dog can wait outside until it's their turn. The reminder, directions and what to bring sit below.`
            },
            {
                images: [{ src: `./pawfect/pf-health.jpg` }, { src: `./pawfect/pf-vaccines.jpg` }],
                title: `A health passport that works out what's next`,
                description: `Each dog's passport leads with identity, microchip, insurance and allergies, then vaccines, medicines, conditions, results, weight and surgeries. Booster dates are calculated from the last dose and laid out as a row of due dates, with full history and batch numbers one tap away. Records download as a PDF or share as a link that expires, for travel, boarding or a new vet.`
            },
            {
                images: [{ src: `./pawfect/pf-care.jpg` }, { src: `./pawfect/pf-refill.jpg` }],
                title: `Reminders that come from the record`,
                description: `Care shows the week at a glance, with dots for what is due each day, then today's doses and tasks, anything overdue, what's coming up and the routines that repeat. Completing a recurring task schedules the next one. A refill request goes straight to the prescribing vet, with collection or home delivery chosen up front.`
            },
            {
                image: `./pawfect/pf-chat.jpg`,
                title: `Chat that knows it isn't an emergency line`,
                description: `Messages go to the clinic team, with photos or videos of symptoms. Replies can carry structured cards, like aftercare instructions that are already in the care plan, or a refill moving from requested to approved. The emergency number stays one tap away, and the chat says plainly that it is not for emergencies.`
            },
            {
                images: [{ src: `./pawfect/pf-billing.jpg` }, { src: `./pawfect/pf-estimate-tall.jpg`, scroll: true }],
                title: `No surprises: estimates, invoices and insurance`,
                description: `Billing leads with the outstanding balance and what the insurer could pay back. Estimates show a price range with optional items, and the owner approves or declines in the app, with nothing going ahead until they do. Invoices are paid in a couple of taps by UPI or card, with a receipt and a pre-filled claim form ready for the insurer.`
            }
        ],
        flows: [
            {
                title: `Booking in four steps`,
                desc: `Who and what, when, details, confirm. The total and the chosen time stay pinned to the bottom the whole way, and urgent symptoms stop the flow with a prompt to call the emergency line instead.`,
                steps: [
                    { image: `./pawfect/pf-book-service-tall.jpg`, caption: `The dog and the service, priced for its size` },
                    { image: `./pawfect/pf-book-time.jpg`, caption: `Who to see, the day and the time` },
                    { image: `./pawfect/pf-book-details.jpg`, caption: `What's going on, with photos or video` },
                    { image: `./pawfect/pf-book-confirm.jpg`, caption: `Check the price and confirm` },
                    { image: `./pawfect/pf-book-done.jpg`, caption: `Booked, with what happens next` }
                ]
            },
            {
                title: `Money without the awkward conversation`,
                desc: `Costs are settled in the app before they become a conversation at the counter: approve an estimate with its range in front of you, then pay the invoice and send the claim.`,
                steps: [
                    { image: `./pawfect/pf-billing.jpg`, caption: `Balance and insurance at a glance` },
                    { image: `./pawfect/pf-estimate-approve.jpg`, caption: `Approve an estimate within its range` },
                    { image: `./pawfect/pf-pay.jpg`, caption: `Pay by UPI in two taps` }
                ]
            }
        ],
        gallery: {
            title: `More screens`,
            note: `Shown on sample data. Longer screens scroll inside the frame.`,
            items: [
                { image: `./pawfect/pf-history-tall.jpg`, caption: `Visit history as a timeline`, scroll: true },
                { image: `./pawfect/pf-growth-tall.jpg`, caption: `Puppy growth against the expected range`, scroll: true },
                { image: `./pawfect/pf-surgery-tall.jpg`, caption: `Recovery plan after surgery`, scroll: true },
                { image: `./pawfect/pf-invoice-tall.jpg`, caption: `Invoice with insurance payback`, scroll: true },
                { image: `./pawfect/pf-chatlist-tall.jpg`, caption: `Chat with the clinic team`, scroll: true },
                { image: `./pawfect/pf-prices-tall.jpg`, caption: `Price list by dog size`, scroll: true },
                { image: `./pawfect/pf-clinic-tall.jpg`, caption: `Clinic, hours and team`, scroll: true },
                { image: `./pawfect/pf-notifications.jpg`, caption: `Notifications` }
            ]
        },
        challenges: [
            {
                title: `Eight kinds of information, one calm home screen`,
                solution: `The brief asked Home to show pet profiles, upcoming appointments, pending actions, reminders, quick booking, health alerts, recently viewed records and recommended next steps. At equal weight that is a wall. I ordered them by urgency and gave each a different shape: a swipeable row for the few things that need action, an agenda for today, one bold card for the next visit, and lighter rows below for the rest.`
            },
            {
                title: `From template to product`,
                solution: `The first UI pass worked but read as generic: a trendy display font, cream backgrounds and pastel tiles on every card. The second adopted native iOS conventions and immediately felt more real, then went too far, turning every section into the same grouped list so the app looked like a settings screen. The version shown keeps the native treatment and varies the layout by what each section is for. Naming exactly what made it feel generic was the most useful design feedback in the project.`
            },
            {
                title: `Safety in a convenience app`,
                solution: `An app that makes the clinic easy to message must not become where emergencies go. Chat is labelled as not for emergencies, with the 24-hour line one tap away. Choosing an urgent symptom while booking brings up a prompt to call now instead of a slot. Results only appear once a vet has reviewed them, with the vet's note beside the numbers.`
            }
        ],
        metrics: {
            intro: `How I'd judge whether PawFect is working for the clinic and its clients.`,
            items: [
                { name: `Boosters on time`, why: `Share of boosters given within 30 days of their due date. The clearest sign that the passport and reminders are doing their job.` },
                { name: `Bookings without a call`, why: `Share of appointments booked, moved or cancelled in the app, and the matching drop in routine calls to reception.` },
                { name: `Cancelled slots refilled`, why: `Share of cancellations taken up from the waitlist, turning lost diary time into dogs seen.` },
                { name: `Estimate to decision`, why: `Days from an estimate being sent to the owner's answer, and how often procedures go ahead without a phone chase.` },
                { name: `Days to payment`, why: `Time from invoice to paid, and the share of invoices paid in the app.` }
            ]
        },
        outcomes: [
            `Requirements for all six areas of the clinic's brief, written as jobs, rules and use cases that engineering could build and QA could test.`,
            `Every rule designed into the screens: boosters due 12 months after the last dose, prices by dog size, free cancellation up to 24 hours before, waitlist offers, estimate approval in the app and insurance payback estimates.`,
            `More than 30 screens across booking, the health passport, care reminders, chat and payments, following native iOS conventions so the app feels familiar on first use.`,
            `Payments shaped around how Hyderabad pays: UPI first with cards as a fallback, prices in rupees, and GST shown where it applies.`
        ],
        reflections: `Owning the requirements taught me that a long feature list usually hides a few promises. PawFect's brief came down to three: you'll always know what your dog needs, you'll never be surprised by a price, and the clinic is one message away. Writing every requirement against one of them made it easy to cut what didn't serve them, and gave me a clear standard for reviewing the UI: every screen had to keep those promises, and feel like an app people already know how to use.`,

        heroImage: `./pawfect/pf-cover.jpg`
    },
    projectResearch: {
        title: `Immersive Media Study`,
        tagline: `An IBM-mentored study with 22 people: what changes, psychologically, when a virtual world lets you act instead of only watch.`,
        category: `UX Research · IBM Mentorship · M.Sc. Research`,
        v2: {
            order: ['discovery', 'decisions', 'final', 'iterations', 'outcomes'],
            names: { discovery: 'The question', decisions: 'Method', final: 'Results', iterations: 'How the study changed', outcomes: 'What it means for design' },
            cap: { list: 4, decisions: 4, iterations: 3 },
            preview: { image: `./research/vr-hero.svg` },
            process: [
                { title: `Find the gap`, text: `Reviewed the literature: interactivity drives immersion, but its cost was unmeasured.` },
                { title: `Frame the questions`, text: `Three research questions, the last one asking what designers should do.` },
                { title: `Design the study`, text: `Same people in both conditions, order balanced, ethics approved.` },
                { title: `Build the instrument`, text: `A 16-item questionnaire, piloted with three people and reworded.` },
                { title: `Run 22 sessions`, text: `One to one, about 28 minutes each, on a Meta Quest 3.` },
                { title: `Analyse and translate`, text: `Paired tests, effect sizes, per-person counts, then design observations.` }
            ],
            overview: {
                summary: `My M.Sc. research paper at Trinity College Dublin, completed through the IBM Mentorship Programme. I was one of a small group of students selected for the programme, which paired me with Luna, a UX researcher at IBM. The study asks a question every product team faces in some form: when you give people more control, what do you gain, and what does it cost them? I tested it in VR, where the difference between watching and acting is starkest, with 22 people who each tried both.`,
                problem: `Research shows interactivity is the strongest driver of immersion, but not what it costs. Does the extra mental effort undermine the experience? Designers choosing between passive and interactive experiences had little evidence either way.`,
                role: `Solo researcher. I framed the questions, designed the study and questionnaire, wrote the ethics application, recruited and ran all 22 sessions, and did the analysis and write-up.`,
                team: `Mentored by Luna, UX Researcher at IBM. Supervised by Carol O'Sullivan, Trinity College Dublin. Gareth, course director, M.Sc. Interactive Digital Media.`,
                timeline: `2025 to 2026 · Paper submitted May 2026`,
                collabLabel: `Guidance`,
                collab: `Selection for the IBM Mentorship Programme gave me an industry researcher alongside my academic supervisor, and the two shaped the work in different ways. Carol, my supervisor, guided the academic rigour: the design, the analysis and the writing. Luna brought the industry guidance. Her questions were about what a practitioner could do with each result, which pushed me to turn statistics into design observations a team could act on. Gareth, our course director, was always available to talk through questions along the way.`,
                stats: [
                    { value: `22`, label: `Participants, each in both conditions` },
                    { value: `16`, label: `Item questionnaire I designed and piloted` },
                    { value: `19 / 22`, label: `Rated the experience higher when they could act` },
                    { value: `4`, label: `Design observations for practitioners` }
                ]
            },
            discovery: {
                title: `Interactivity was known to help. Nobody had measured what it costs.`,
                intro: `I started from the literature, looking for the question designers actually face rather than the one that is easiest to study. Three recent papers framed the gap.`,
                findings: [
                    { title: `Interactivity drives immersion`, text: `A 2024 review of presence, flow, immersion and narrative research found interactivity was the most consistent driver across all four traditions.`, ledTo: `RQ1: how does interactivity relate to presence and immersion?` },
                    { title: `But effort has an emotional cost`, text: `A 2025 mixed reality study found higher cognitive load made tasks take 49% longer and raised anxiety and frustration.`, ledTo: `RQ2: does interactivity raise cognitive load, and does that hurt the experience?` },
                    { title: `And the felt experience is under-studied`, text: `A 2025 review of 86 AR experience papers found usability and load are tested often, while emotional and immersive experience is rarely measured.`, ledTo: `RQ3: what can designers take from the difference?` }
                ],
                note: `Sources: Ahn et al. (2024), Wang et al. (2025), Hughes and Karwowski (2025), as cited in the paper.`
            },
            decisionsTitle: `The research decisions that made the results trustworthy`,
            decisions: [
                {
                    image: `./research/vr-design.svg`, wide: true,
                    title: `Test the same people in both conditions`,
                    short: `Each person is their own comparison, which matters with 22 people.`,
                    considered: `Two separate groups, one per condition, which is simpler to run.`,
                    chose: `A within-subjects design: all 22 people tried both conditions in one session and answered the same questionnaire after each.`,
                    why: `People differ widely in how they respond to VR: prior headset use, spatial ease, baseline anxiety. With only 22 people, two groups could differ by chance more than the conditions do. Comparing each person with themselves removes most of that noise.`
                },
                {
                    title: `Balance the order, then check it`,
                    short: `12 people watched first, 10 acted first, and order made no difference.`,
                    considered: `Running every session in the same order, passive then interactive.`,
                    chose: `Counterbalanced the order, then tested whether it mattered before pooling the data.`,
                    why: `If everyone acted second, any gain could just be warming up to the headset. With the order balanced, the order-effect check found no significant difference on any composite (p from .39 to .60), so all 22 could be analysed together.`,
                    points: [{ k: `Watched first`, v: `12 people` }, { k: `Acted first`, v: `10 people` }, { k: `Order effect`, v: `None significant` }]
                },
                {
                    title: `Write one short questionnaire, not four long ones`,
                    short: `16 items in under five minutes, so people answered while the memory was fresh.`,
                    considered: `Established instruments back to back: a presence questionnaire, the System Usability Scale and NASA-TLX.`,
                    chose: `A purpose-built 16-item questionnaire in four sections (cognitive load, usability, comfort and presence, overall experience), drawing on those frameworks. Two items reverse-scored to catch people agreeing by habit. Piloted with three people, then reworded.`,
                    why: `Four full questionnaires after each condition would take longer than the VR itself, and fatigue would blur the answers. The trade-off is that scores can't be compared with published benchmarks, which I state in the limits.`
                },
                {
                    title: `Recruit the public, not VR enthusiasts`,
                    short: `14 of 22 had never used a headset, so results apply to ordinary users.`,
                    considered: `Students from a technology course, who would be quick to recruit and comfortable in VR.`,
                    chose: `General public participants through personal networks, a university pool and community boards, with no experience required.`,
                    why: `Most people who will meet immersive experiences are not specialists. Enthusiasts react differently, so a design observation drawn from them may not hold for everyone else.`
                },
                {
                    title: `Report what didn't move, not just what did`,
                    short: `Effect sizes and person-by-person counts, including the people who went the other way.`,
                    considered: `Reporting the significant results and stopping there.`,
                    chose: `Effect sizes for every measure, item-level results, and how many people scored higher, the same or lower in each.`,
                    why: `A p-value says a difference exists, not how big or how consistent it is. Showing that realism didn't change, and that 5 people found the interactive version less comfortable, is what makes the rest believable.`
                }
            ],
            iterationsTitle: `How the work sharpened`,
            iterations: [
                {
                    title: `The questionnaire, piloted`,
                    feedback: `Three people outside the sample completed the draft questionnaire twice and gave written feedback on how clear each item was.`,
                    change: `I reworded the items they found unclear before any real session, so participants were rating their experience, not puzzling over the wording.`
                },
                {
                    title: `The analysis, made more honest`,
                    feedback: `An early draft leaned on a "flow" score and read every result as a large, uniform win for interactivity.`,
                    change: `The final paper drops flow, which a short questionnaire can't measure directly, reports effect sizes calculated on each person's change, and says plainly where the advantage was partial: clearest on overall experience and effort, weakest on comfort and presence.`
                },
                {
                    title: `From statistics to something a designer can use`,
                    feedback: `Luna's industry guidance kept coming back to one question: what would a practitioner do differently because of this result?`,
                    change: `I rewrote the discussion around design observations, each tied to a specific result, such as calibrating mental demand rather than minimising it, and investing in agency before visual fidelity.`
                }
            ],
            final: {
                title: `What the study found`,
                note: `All figures from the paper's tables. N = 22, 7-point scale where 4 is neutral.`,
                screens: [
                    { image: `./research/vr-results.svg`, title: `Better on every measure when people could act`, note: `Overall experience rose most (3.79 to 4.69). Mental effort rose too but stayed below neutral, so the extra demand read as engagement rather than strain.` },
                    { image: `./research/vr-items.svg`, title: `Agency mattered more than realism`, note: `Feeling in control and knowing what to do rose sharply. Realism barely changed. "I felt overwhelmed" rose least of all the effort items.` },
                    { image: `./research/vr-consistency.svg`, title: `Consistent, but not universal`, note: `19 of 22 people rated the overall experience higher when acting. Comfort and presence was the least consistent, and I report that.` }
                ]
            },
            outcomes: {
                title: `Four observations for designers`,
                results: [
                    `Calibrate effort, don't minimise it. Purposeful demand made the experience better; confusing demand would not.`,
                    `Invest in agency before visual fidelity. Control and clarity moved scores; realism did not. Applied to a product: given the choice between a polished onboarding video and a rough step where people try the feature themselves, this argues for the second.`,
                    `There is a middle ground. Small responsive touches between fully passive and fully interactive may give much of the benefit at lower cost.`,
                    `Design for the people who go the other way. A few found interaction less comfortable, so offer a calmer path.`
                ],
                limitations: [
                    `22 people from a convenience sample: findings are indicative, not general.`,
                    `The questionnaire was built for this study, so scores can't be compared with published benchmarks.`,
                    `The interactive session was longer and visually different, so results describe that experience as a whole, not interactivity alone.`
                ],
                next: [
                    `Replicate with 60 to 80 people, enough to compare first-time and experienced users.`,
                    `Add behavioural or physiological measures alongside self-report.`,
                    `Match session length across conditions to isolate interactivity.`
                ],
                reflection: `The lesson I carry into product work goes beyond VR: giving people control costs them some effort, and that effort is usually worth it when it's the right kind. Doing this alongside an IBM researcher taught me the other half of research, which is making sure every finding ends in a decision someone can make.`
            }
        }
    },
    project8: {
        title: `Settld`,
        v2: {
            order: ['discovery', 'decisions', 'review', 'final', 'iterations', 'outcomes'],
            cap: { list: 4 },
            names: { discovery: 'What students told me', decisions: 'Designing for trust', review: 'Student feedback, Nov to Dec 2026', final: 'The product', iterations: 'What changed' },
            review: {
                title: `47 people used it. Here is what held, what changed and what is next.`,
                intro: `On 29 November 2026 I shared Settld in university student groups and collected feedback from 47 people individually by 3 December: first-years and postgraduates, international and exchange students, people sharing with friends, parents helping, students with mobility, sensory and screen-reader needs, and people working part-time. I checked every suggestion against the live product.`,
                items: [
                    { severity: `Holds up`, title: `Most of the basics were already there`, foundLabel: `Asked for`, found: `A budget that is clearly per person, people kept separate from bedrooms, a search that survives a refresh or the back button, area guidance kept apart from listings, and scam-awareness advice.`, changeLabel: `Result`, change: `All of these already existed: budgets say "your share", people and bedrooms are separate controls, settings live in the link, the home page says "no listings", and there is a Renting safely guide.` },
                    { severity: `Fixed`, title: `"Rent carried forward" meant nothing`, foundLabel: `Asked for`, found: `Students on a strict budget, those arriving in September and parents checking all wanted to know how current a rent was. 158 area figures are older RTB rents brought forward.`, change: `Every rent label now says its quarter: "RTB rent, Q4 2025" or "Older RTB rent (Q4 2023), adjusted".`, fixed: true },
                    { severity: `Fixed`, title: `Near misses were hidden`, foundLabel: `Asked for`, found: `Students with some flexibility wanted to see options just above their limit. With a €1,100 budget, 30 areas were less than €100 over, folded away under a plain "83 areas are over budget".`, change: `The summary now says how many are within €100, without breaking the budget filter.`, fixed: true },
                    { severity: `Open`, title: `What students want next`, foundLabel: `Asked for`, found: `Step-free routes, a second regular trip to a job or placement, evening and weekend journey times, a full monthly cost on every card, and the exact teaching campus for multi-site colleges.`, change: `Step-free data from the NTA first, then an optional second destination and rent plus bills plus travel as one figure.`, fixed: false }
                ]
            },
            preview: { image: `./settld/v2-d-home.jpg` },
            process: [
                { title: `My own problem`, text: `Moving to Dublin, I could not answer where to live.` },
                { title: `Survey 300+ students`, text: `Online and in person, across several universities.` },
                { title: `Check the data`, text: `What open data could honestly support, before any design.` },
                { title: `Design for trust`, text: `Provenance and confidence on every figure.` },
                { title: `Build and back-test`, text: `Rent model checked against 132 published figures.` },
                { title: `Grow the MVP`, text: `Commute lookup, cost of living and the Ask Settld assistant.` }
            ],
            overview: {
                summary: `Settld helps students choose where to live in Dublin before they sign a lease. It ranks 106 areas by your share of the rent, the real journey to college and what is nearby, and every figure says where it came from and how sure we are. Its point of view is that housing decisions are a trust problem, so provenance, confidence and honest uncertainty are product features, not footnotes.`,
                problem: `Students sign leases for places they have never seen, on rent figures and commutes they cannot check. Listing sites show one flat, journey planners one trip, and most numbers online have no source or date.`,
                role: `Everything: research, product and UX, visual design, the open-data pipeline, routing and the build.`,
                team: `Solo.`,
                timeline: `Nov 2026 · Public MVP, pre-launch`,
                stats: [
                    { value: `300+`, label: `Students surveyed across universities` },
                    { value: `106`, label: `Dublin areas, 9 colleges` },
                    { value: `2%`, label: `Median error, rent model back-tested on 132 figures` },
                    { value: `Grounded`, label: `AI assistant that answers only from Settld's data` }
                ]
            },
            discovery: {
                title: `Students didn't lack information. They lacked information they could trust.`,
                intro: `I surveyed more than 300 students from several universities, through a Google Form and in-person conversations, about the housing and commute problems they face. I also mapped the tools they already use and checked what open data could honestly support before designing anything.`,
                findings: [
                    { title: `The questions come together`, text: `Students weren't asking "what is the rent?" but "can I afford it and get to college on time, and is there a cheap supermarket nearby?". Each answer lived in a different tool.`, ledTo: `One area page that leads with the three numbers that decide it.` },
                    { title: `Unsourced numbers break trust`, text: `Rents online had no date or source, so there was no telling a published figure from a guess. Listings show what a landlord wants shown.`, ledTo: `A provenance and confidence label on every figure, and a method page in the open.` },
                    { title: `Open data can carry it, with limits`, text: `RTB rents via the CSO, NTA timetables and live feeds, and OpenStreetMap could support area-level answers, but not exact prices for a specific flat or exact Eircode locations.`, ledTo: `Design for averages, say so plainly, and show uncertainty where the data is thin.` }
                ]
            },
            decisionsTitle: `Designing for trust, and for honest uncertainty`,
            decisions: [
                {
                    image: `./settld/v2-d-detail.jpg`,
                    title: `Every number shows where it came from`,
                    considered: `Show clean numbers and put sources in a footer; hide areas with thin data; or label every figure.`,
                    chose: `Each figure carries a provenance label (Published, Carried forward or Estimated), a confidence level and a source line, right next to the number.`,
                    why: `A rent with no source is worth nothing to someone about to pay a deposit. Showing "Rent estimated, Low confidence" is less tidy, but it lets a student decide how much weight to put on it.`
                },
                {
                    image: `./settld/v2-d-eircode.jpg`,
                    title: `Approximate is not exact, so say so`,
                    considered: `Drop a confident pin where the geocoder guesses, or refuse to show anything for vague Eircodes.`,
                    chose: `Label the result "Approximate location", ask the student to tap the actual building, and recalculate every journey from there.`,
                    why: `For many Eircodes Google only knows the rough area. Pretending to be precise would mislead a renter about a specific home; asking for one tap resolves it.`
                },
                {
                    image: `./settld/v2-chat.jpg`,
                    title: `Ask Settld: a conversational way in, grounded in the app`,
                    considered: `No assistant; a general chatbot; or an assistant that can only answer from Settld's own data and always points back to the page.`,
                    chose: `"Ask Settld", an assistant (Google Gemini) that answers only from the same data and facts the app shows, using tools for area figures, rankings, monthly costs and live departures.`,
                    why: `Students ask in their own words, and their questions cut across pages: "cheapest areas under 30 minutes from UCD?", "how much notice do I give to move out?". A conversation is the shortest path, as long as it can't make things up.`,
                    points: [
                        { k: `Grounded in the knowledge base`, v: `It reads the same areas file the app loads, so it can't drift from what the pages show. Area figures come from tool calls, never from the model's memory. Common facts and simple "next bus from X to Y" questions are answered in code, without AI at all.` },
                        { k: `Communicating uncertainty`, v: `It must say when a rent is estimated, that rents are averages not quotes, and "timetable only" when there's no live time. Under every answer: written by AI, can be wrong, check the linked page.` },
                        { k: `When it can't answer reliably`, v: `It says Settld doesn't cover it and points to the official body (RTB, Threshold, Irish Immigration Service, Citizens Information). Off-topic questions are declined in a sentence. A stop it can't find is said plainly, not guessed, and any link the model invents is stripped before it reaches a student.` },
                        { k: `Moving between chat and app`, v: `Every figure links to the page it comes from, and the panel closes when you follow one, so the chat is a shortcut into the app rather than a replacement for it.` },
                        { k: `Privacy`, v: `Nothing is stored. The panel says questions go to Google and asks students not to share personal details.` }
                    ]
                },
                {
                    image: `./settld/v2-d-stop-live.jpg`,
                    title: `Commute: from a stop number to the next bus`,
                    considered: `A full journey planner first, or a lookup by the number printed on the stop.`,
                    chose: `Stop lookup first: type a stop number or name to see what serves it, the next departures and live delay; add a destination to plan a journey.`,
                    why: `Someone standing at a stop thinks "what's coming from here?", not in route numbers. The lookup matched that moment and reused data the product already had, so it shipped before the planner.`
                }
            ],
            iterationsTitle: `What the data and testing changed`,
            iterations: [
                {
                    title: `Rent figures that looked right and weren't`,
                    feedback: `Some area rents were plausible but didn't hold up when I compared the output against the RTB data line by line.`,
                    change: `A method change, not a patch: scale from published figures, label every rent as Published, Carried forward or Estimated, and back-test the model (132 figures, median error 2.0%). The back-test became a feature on the method page.`
                },
                {
                    title: `A location bug no test caught`,
                    feedback: `One area, Rush, was placed in the wrong spot because a place name matched another one, so its rankings and journeys were quietly wrong. Looking at the map found it.`,
                    change: `Fixed the lookup and added build checks that fail when an area lands outside its expected boundary. A data product needs checks that look at the data, not only the code.`
                },
                {
                    title: `From "no accounts" to an optional one`,
                    feedback: `Shortlists lived only in one browser, so a student couldn't start on a laptop and continue on a phone.`,
                    change: `An optional sign-in whose only job is syncing the shortlist. It asks for no name or email, and the form says exactly that.`
                },
                {
                    title: `From designed to shipped: the stop lookup`,
                    feedback: `Live delay data was only useful if you already knew your route.`,
                    change: `Designed and validated against the timetable data first, then built: the Commute page now looks up any bus, Luas or rail stop by number or name, with live times.`
                }
            ],
            final: {
                title: `The public MVP`,
                note: `Screenshots of the product. It's a public MVP, not yet launched.`,
                screens: [
                    { image: `./settld/v2-d-areas.jpg`, title: `Ranked areas on a map`, note: `Your share of the rent, the 8am journey to college and the walk to Lidl or Aldi on every card, with "Rent estimated" where it applies.` },
                    { image: `./settld/v2-d-cost.jpg`, title: `Cost of living`, note: `A low, typical and high monthly cost for one area: rent, travel, bills, groceries and phone, each one adjustable.` },
                    { image: `./settld/v2-d-work.jpg`, title: `Part-time work`, note: `Minimum wage by age, the hour limits for Stamp 2 students, and where the jobs are, each rule dated and sourced.` },
                    { image: `./settld/v2-d-method.jpg`, title: `How we know`, note: `Every source, how rent is scaled and where the model is weakest. For a tool that asks to be trusted, this page earns it.` },
                    { phones: [`./settld/v2-m-home.jpg`, `./settld/v2-m-areas.jpg`, `./settld/v2-m-stop.jpg`, `./settld/v2-m-cost.jpg`], title: `On a phone, outside the flat`, note: `The same product at phone width: start, ranked areas, commute and cost of living.` }
                ]
            },
            outcomes: {
                title: `Public MVP, pre-launch`,
                results: [
                    `A public MVP covering 106 areas and 9 colleges, built end to end by one person on open data.`,
                    `Commute estimates checked by me against real journeys on 50 occasions; all 50 passed.`,
                    `Presented to the Embassy of India in Ireland, which encouraged developing it further and making it available to students.`,
                    `A rent model back-tested against 132 published figures (median error 2.0%), with a build that fails if the data fails its checks.`,
                    `Ask Settld: an assistant grounded in the app's own data, with code-side guards against invented figures and links.`,
                    `Shipped the stop lookup, cost of living page and optional shortlist sync since the first release.`
                ],
                limitations: [
                    `Pre-launch: no usage numbers yet.`,
                    `Feedback came from people using it on their own; I haven't yet run moderated, task-based sessions.`,
                    `Rents are area averages, not quotes for a specific flat.`
                ],
                next: [
                    `Usability tests with incoming students, then launch.`,
                    `Measure time to a first useful answer, shortlists shared and how often assistant answers lead to a page.`,
                    `Collect anonymous student rent reports to check and enrich the RTB figures.`
                ],
                reflection: `The most important decision in Settld was treating trust as the product. A figure without a source is worth nothing to someone about to pay a deposit, so provenance, confidence and the back-test became features. The same rule shaped the assistant: it is only useful if it can't make things up, so the guardrails matter more than the model.`
            }
        },
        glance: { problem: `Students sign Dublin leases for places they have never seen, on rent figures and commutes they cannot check.`, did: `Surveyed 300+ students across several universities, then designed and built the whole product alone: research, UX, visual design, data pipeline and routing.`, shipped: `A live web app that ranks 106 Dublin areas by your share of the rent, the real journey to college at 8am and nearby groceries and jobs, with the source of every number shown.`, result: `Rent model back-tested against 132 published figures, with a 2% median error. Pre-launch, so no usage numbers yet.` },
        problemStatement: `Every year thousands of students land in Dublin and sign a lease for a place they have never seen, in one of the most expensive rental markets in Europe. The rent figures are scattered, the commute is a guess, and the listing sites only show what a landlord wants shown. Settld lets a student compare Dublin areas on rent, the real timetabled journey to their college, groceries and part-time work, and says where every number came from.`,
        liveLink: `https://which-dublin.vercel.app`,
        tagline: `A free, open-data tool that helps students and renters choose where to live in Dublin before they sign a lease, with the source and confidence of every figure shown`,
        category: `Web App · Product Design · Data · Full Stack`,
        timeline: `Nov 2026 · Solo · Public MVP, pre-launch`,
        role: `Sole designer and builder. Research, product and UX, visual design, data pipeline, routing and front end`,
        device: `desktop`,
        overview: [
            `Settld (built as Which Dublin) is a web app for students and renters choosing where to live in Dublin. You pick your college, how you will live (own one-bed, a room in a shared two, three or four-bed), a monthly budget and how you will travel. It ranks the city's areas for you and shows, for each one, your monthly share of the rent, the real door-to-door journey at 8am, the nearest Lidl, Aldi and Tesco, and where the part-time jobs are.`,
            `I built it because I was the user. Moving to Dublin for my master's, I could not answer the simplest question: if I live here, how long is my journey and what will it really cost me? Everything I found was either a listing site with an agenda or a forum thread from three years ago. Before building, I surveyed more than 300 students from several universities, online and in person, about the housing and commute problems they face, and designed around what they told me.`,
            `It is designed, built and deployed by me alone, on open government data only: no listing scraping, no accounts, no cookies and no tracking. It is live and pre-launch, so I make no claims about usage here, and say plainly below what is shipped and what is only designed.`
        ],
        impactMetrics: [
            { label: `Students surveyed across universities`, value: `300+` },
            { label: `Dublin areas compared`, value: `106` },
            { label: `Median error, 132 rent figures back-tested`, value: `2%` }
        ],
        tools: [`React`, `Vite`, `MapLibre GL`, `Postgres (Neon)`, `GTFS and GTFS-Realtime`, `Own routing engine`, `Vercel`, `User research`, `UX and visual design`],
        users: [
            { who: `Incoming students`, need: `Decide where to live from abroad, before ever seeing the city, and know the real cost and the real commute.` },
            { who: `Renters moving within Dublin`, need: `Check whether the place they are viewing is priced fairly and whether the journey holds up on a wet Monday.` },
            { who: `Students who need to earn`, need: `Know how many hours they may legally work, what that pays and which areas have the jobs.` }
        ],
        problem: `Choosing where to live in Dublin means stitching together five tools that do not agree. A listing site gives you rent for one flat, not an area. A journey planner gives you a route, but not for 8am on a Monday with the delays that really happen. A map shows shops but not whether you can afford the area. Student rules on part-time work and deposits sit on separate official pages. Worse, most of what is online carries no source and no date, so a student cannot tell a published figure from a guess. The result is people signing leases on a number they cannot check, in a market where a bad choice costs a deposit and a year.`,
        differentiator: {
            status: `Live`,
            title: `Every number says where it came from`,
            body: `Settld does not just show figures, it shows how much to trust each one. Every figure carries a label for its provenance (Published, Carried forward or Estimated), a confidence level and a date. Where the data is thin, the app says so, instead of showing a confident number it cannot back up.`,
            points: [
                `Rent comes from the Residential Tenancies Board register through the CSO, and is scaled to the home type you chose. When an area has no current figure it is carried forward or estimated, and is flagged "Rent estimated" with low confidence.`,
                `I back-tested the rent model against 132 published figures: the median error is 2.0%, and 8 in 10 estimates land within 6.3%. The method page shows this, including where it is weakest.`,
                `Journeys come from my own routing over the official NTA timetables, with live delay data from the NTA feed, so a short commute on paper is not shown as reliable if the route runs late.`,
                `The data is validated at build time. If a figure fails a check, the build fails and nothing ships. There are 27 unit tests around the routing and the rent logic.`
            ]
        },
        solution: `I designed Settld around the questions a student actually asks, in the order they ask them. The Start page takes five answers and shows a ranked list and map. Each area opens into one page with the three numbers that decide it (your share of the rent, the journey to your college, the walk to the nearest Lidl or Aldi) and a monthly cost range, with the source one tap away. Around that sit the practical guides a student needs in the same sitting: part-time work rules and pay, a first-weeks checklist, a scam checker and the deposit rules. The visual language is deliberately calm and plain: a deep green, large numbers, and orange reserved for the one action on each screen. The aim was a tool that feels trustworthy before you have read a word of it. I also chose to do the heavy lifting in the browser: the routing runs on the user's own device, which is why the app needs no accounts and stores nothing about the people using it.`,
        principlesTitle: `Principles I set`,
        principles: [
            { title: `Show the source, then the number`, desc: `Every figure carries its provenance, confidence and date. An honest estimate beats a confident guess.` },
            { title: `Answer the question people have`, desc: `Not "what is the rent", but "can I afford this area and get to college on time". The key numbers sit together.` },
            { title: `Nothing to sign up for`, desc: `No accounts, no cookies, no tracking. A shortlist lives in the link and in the browser, so it can be shared with housemates.` },
            { title: `Open data only`, desc: `Government and open sources, no listing scraping. It can be checked, reproduced and kept up to date without a licence.` }
        ],
        process: [
            { step: `01`, title: `Start from my own problem, then test it`, desc: `I moved to Dublin as a student and could not answer where to live and what it would cost me. To check it wasn't just me, I surveyed 300+ students from several universities about the housing and commute problems they face, through a Google Forms survey and in-person conversations. Their answers set the brief: rent they could trust, the real commute, and what is nearby.` },
            { step: `02`, title: `Check the data before designing`, desc: `Before any interface I confirmed what open data could support: RTB rents through the CSO, NTA timetables and live feed, OpenStreetMap for shops and Wikipedia for area context. I only designed what the data could back.` },
            { step: `03`, title: `Choose the smaller, sharper problem`, desc: `I scoped to students first, with nine colleges and 25 home sizes and types, rather than "all renters, everywhere". Narrow enough to get right, and the foundation for widening later.` },
            { step: `04`, title: `Build my own routing`, desc: `Journey planners answer one trip at a time. To rank 106 areas I wrote a Connection Scan Algorithm over the timetable data, which also runs in the browser so nothing about the user's trip leaves their device.` },
            { step: `05`, title: `Design confidence into the interface`, desc: `Labels for Published, Carried forward and Estimated, with confidence levels, became part of every figure, not a footnote.` },
            { step: `06`, title: `Back-test and break my own numbers`, desc: `I checked the rent model against 132 published figures, and the data checks run on every build. Two serious bugs surfaced this way (see below) and both changed the product.` },
            { step: `07`, title: `Design for the phone first`, desc: `Students will often look while standing outside a flat, so the list and map tabs and the Eircode check are built to work properly at phone width, not just shrink.` },
            { step: `08`, title: `Use AI as a tool, not an author`, desc: `I used AI assistants to move faster on code and drafting. The scope, the data choices, the honesty rules and every product decision were mine, and I read and tested what shipped.` }
        ],
        designDecisions: [
            {
                image: `./settld/desktop-start.jpg`,
                title: `Five answers, then a ranked city`,
                description: `The Start page does one job: take five answers (college, how you will live, type of home, budget and travel) and show areas that fit. A live line beneath ("2,843 buses and trams reporting, 13% running 5+ minutes late") shows the real NTA feed is behind it, and the counters (106 areas, 9 colleges, 0 accounts or cookies) say what it is before you scroll. There is a second way in for people who already have a place in mind: an Eircode box that checks one address.`
            },
            {
                image: `./settld/desktop-areas.jpg`,
                title: `One list and map that explain themselves`,
                description: `Areas are ranked for your choices, each as a card with the three numbers that decide it: your monthly share of the rent, the journey to college at 8am and the walk to the nearest Lidl or Aldi. A "Rent estimated" tag sits on any card where the number is not a published one. Filters stay pinned so changing a budget re-ranks the city at once.`
            },
            {
                image: `./settld/desktop-detail.jpg`,
                title: `An area page that shows its working`,
                description: `Tap an area and you get your share of the rent, the journey and the walk first, then a monthly cost range (rent, travel, bills, food and phone) with low, typical and high figures. The rent card states exactly how the figure was derived, and links to how it was worked out and how it compares with other sources. Save and compare sit beside it, with a route to Google Maps for the live trip.`
            },
            {
                image: `./settld/desktop-eircode.jpg`,
                title: `Viewing a flat? Check the actual address`,
                description: `Enter an Eircode and Settld shows the trip from that address to every college, the nearest groceries, bikes and jobs. Because Google only knows roughly where many Eircodes are, the page shows an "Approximate location" tag and asks the user to tap the map at the property. It would have been easy to pin the guess and look precise. I chose to be honest about it.`
            },
            {
                image: `./settld/desktop-work.jpg`,
                title: `Part-time work, with the rules attached`,
                description: `Students need to earn, and the rules are easy to get wrong. The work page gives the minimum wage by age, the weekly hour limits for non-EEA students on Stamp 2 permission, and a slider that turns hours into weekly and monthly pay. Each rule is dated and sourced, and links to the official page it was checked against.`
            },
            {
                image: `./settld/desktop-renting.jpg`,
                title: `A scam checker for the most common traps`,
                description: `Renting safely turns warning signs into a checklist: money before a viewing, a landlord who is "abroad", cash-only payments, pressure to pay today. Tick what applies and it tells you what to do next. Beside it, the plain rules on deposits (two months at most), digs and housing assistance.`
            },
            {
                image: `./settld/desktop-settle.jpg`,
                title: `The first weeks, in a sensible order`,
                description: `Settling in sequences what to do after landing: register with immigration within 90 days, get a Leap card, open a bank account, choose a mobile plan, check the energy rating. Each step has a deadline tag and expands to the detail, so the checklist is short and the depth is there when needed.`
            },
            {
                image: `./settld/desktop-method.jpg`,
                title: `A method page, because trust is the product`,
                description: `How we know lays out every source, how rent is scaled and where the model is weakest, with the back-test results in the open. It is the page most apps hide. For a tool that asks students to rely on its numbers before they sign a lease, it is the page that earns the right to be believed.`
            }
        ],
        flows: [
            {
                title: `On a phone, standing outside the flat`,
                desc: `The same product at phone width: from the first answer, to the ranked list, to checking the exact address of the place you are viewing.`,
                steps: [
                    { image: `./settld/mobile-start.jpg`, caption: `Start, with the Eircode check up front` },
                    { image: `./settld/mobile-areas.jpg`, caption: `Ranked areas, with List and Map tabs` },
                    { image: `./settld/mobile-eircode.jpg`, caption: `Check a specific address on the map` }
                ]
            }
        ],
        challenges: [
            {
                title: `The rent figures that looked right and were not`,
                solution: `Early on, some area rents looked plausible but did not hold up against the published sources. I found it only because I compared the output with the raw RTB data line by line. The fix was a method change, not a patch: scale from the published existing-tenancy figures, label every figure as Published, Carried forward or Estimated, and back-test the whole model. That back-test (132 figures, median error 2.0%) became both the safeguard and a feature on the method page.`
            },
            {
                title: `A geocoding bug that hid in plain sight`,
                solution: `One area, Rush, was placed in the wrong spot because a place name matched a different one. Rankings and journeys for it were quietly wrong. No test caught it; looking at the map did. I fixed the lookup, then added checks that fail the build when an area lands outside its expected boundary. Lesson: a data product needs checks that look at the data, not only at the code.`
            },
            {
                title: `Approximate is not exact, so say so`,
                solution: `Google's geocoder is only accurate to the area for many Eircodes. Dropping a confident pin would have looked polished and misled a renter about a specific building. The page labels the result "Approximate location", asks the user to tap the exact spot, and recalculates from there. Google Maps is used on this page only, with daily caps to keep it free for the people using it.`
            },
            {
                title: `Short on paper is not the same as reliable`,
                solution: `A 20-minute journey that is late one day in four is not a 20-minute journey. I added the live NTA delay feed so the commute is judged on how the route performs, not only the timetable. The live strip on the Start page shows the system's real state at that moment, so the reliability claim can be seen, not just read.`
            },
            {
                title: `A feature I designed but have not shipped: the bus stop lookup`,
                solution: `The delay data was only useful if you already knew the route you cared about, but a person standing at a stop thinks "what is coming from this pole, and is it late?". I designed a lookup by the number printed on the stop: enter it, see every route that serves it with live status, pick one for its path and the ETA at that stop. I weighed it against a full journey planner. The planner needs path reconstruction on top of my routing and is a much bigger build; the stop lookup matches the real moment of use and reuses data I already have (the GTFS stop_code, stop_times and the live feed, which I confirmed against production for bus, Luas and DART). I chose the stop lookup first. It is specified and validated against the data, but it is not in the live build yet, and I would rather say that than imply it is.`
            }
        ],
        metrics: {
            intro: `Settld is pre-launch, so these are the measures I plan to use, not results I can report.`,
            items: [
                { name: `Time to first useful answer`, why: `How quickly someone goes from landing to a ranked list of areas they can act on. The five-answer flow should keep this to under a minute.` },
                { name: `Shortlists created and shared`, why: `The share of visitors who save areas and send the link on. Sharing with a housemate is the clearest sign it is being used to decide.` },
                { name: `Eircode checks per visitor`, why: `Whether people use it while viewing real places, not only while browsing.` },
                { name: `Method page reach`, why: `How many people open how we know. A healthy share would mean the trust labelling is being read, not ignored.` },
                { name: `Reports of a wrong figure`, why: `Feedback flagging a number that does not match reality, fixed and published openly. Each one improves the data.` }
            ]
        },
        outcomes: [
            `A live, deployed product covering 106 Dublin areas, 9 colleges and 25 home sizes and types, built end to end by one person.`,
            `A rent model back-tested against 132 published figures, with a median error of 2.0%, and a build that fails if the data fails its checks.`,
            `My own routing engine over official timetables with live delay data, running in the browser, so there are no accounts, cookies or tracking.`,
            `A design language where every figure carries its source, confidence and date, including on the screens where it would be easier not to.`,
            `Practical guides (part-time work, settling in, renting safely) built from official sources, each dated and linked.`
        ],
        reflections: `The most important decision in Settld was a design one: to treat trust as the product. A rent figure with no source is worth nothing to someone about to pay a deposit, so provenance, confidence and the back-test became features rather than footnotes. The two bugs that shaped it were both found by looking at the output, not the code, which is why I now check data the way I check an interface. The honest gaps matter as well: the 300+ student survey shaped what to build, but it is not the same as watching people use it. It is pre-launch, so I have no usage numbers, I have not yet run usability tests on the built product, and the bus stop lookup is designed but not built. Next I would run task-based tests with incoming students, instrument the plan above, and ship the stop lookup.`,

        heroImage: `./settld/desktop-start.jpg`
    },
};
