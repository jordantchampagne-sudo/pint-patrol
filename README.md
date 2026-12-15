# Pint Patrol

Pint Patrol is a polished React Native brewery discovery app built with Expo. It uses live data from Open Brewery DB and lets users browse breweries by country, region/state/province, and city or discover a random brewery.

## Phase 2 status

Pint Patrol currently includes the complete Search, Results, and Details flow:

- Linked Country, State/Province/Region, and City selectors
- Open Brewery DB search results
- Closed-brewery filtering
- Horizontal brewery `FlatList`
- Previous/next brewery controls and result counter
- Brewery details with address, phone, brewery type, and website
- Random brewery discovery
- Loading, validation, empty, and connection error states
- Expo Vector Icons and responsive Flexbox layouts
- React Navigation stack navigation
- Axios with `async/await`
- Reusable components and a custom API hook
- Dark, Light, Classic, and Community themes with safe-area-aware compact Search layouts
- Pip-Pip's rotating beer facts and tap-to-open beer glossary
- Alcohol resources using the searched country automatically, clickable phone numbers, and fixed Back navigation

## Project proposal

See [PintPatrolProposal.md](PintPatrolProposal.md) for the Phase 1 proposal, including objectives, target users, user stories, planned screens, technical plan, and development timeline.

For ideas planned after the course submission, see the [Pint Patrol 2.0 roadmap](PINT_PATROL_2_ROADMAP.md).

## API

[Open Brewery DB](https://www.openbrewerydb.org/) provides the live brewery data. The planned app will let users search by country, state/province/region, and city, browse matching breweries, and view a brewery's details. A "Random Brewery" button will skip the search and open a surprise brewery's details directly.

- [API documentation](https://www.openbrewerydb.org/documentation)
- Base URL: `https://api.openbrewerydb.org/v1`
- Example search: [Breweries in Vancouver, Canada](https://api.openbrewerydb.org/v1/breweries?by_city=vancouver&by_country=canada)

API coverage varies by location. Some region and city combinations may contain no breweries. Brewery requests currently use only the first page of up to 200 records, so location choices and results can be incomplete.

## Features

### Brewery Search

Users select a country, then a state/province/region, and finally a city. Search Breweries is disabled until all three are selected and remains disabled while location data or search results are loading. Changing a parent selection clears its dependent selections and disables Search again. Random Brewery remains independent. The app requests live location-specific breweries from Open Brewery DB.

After opening a random brewery, Back loads its city's open breweries before returning to Results; Back from Results returns to Search. The location must include a city, region, and country. If the lookup fails or location data is missing, Details stays open with an explanation and a route back to Search; failed lookups can also be retried. City results keep the random brewery even if the API omits it from the first page.

Disabled Search keeps its normal theme color at reduced opacity rather than changing to grey.

Empty location fields stay blank. Each brewery menu starts with a blank option to remove its selection; clearing Country also clears Region and City, and clearing Region also clears City. The blank option has a screen-reader label but no visible text or icon. There is no extra reset-button row on Search. Clearing makes no brewery request, and late location responses cannot restore cleared selections.

State, province, and region options use full names followed by recognised abbreviations or subdivision codes in parentheses, such as "New South Wales (NSW)", "Ontario (ON)", and "California (CA)". The original API values are retained for requests, and the expanded labels are used in Results. Countries with numeric subdivision codes display those codes; unmatched API labels stay unchanged rather than inventing an acronym.

The bundled regional-name snapshot comes from [country-region-data](https://github.com/country-regions/country-region-data), an ISO-3166-2-based dataset, retrieved December 12, 2026. Its MIT notice is preserved in `src/data/REGION_DATA_LICENSE.txt`. It is a label lookup, not a replacement for the API's available locations.

Regional menus and selected fields use bundled flag images where available, with small initials badges elsewhere. The 62 stylized regional flags come from [square-flags](https://github.com/kapowaz/square-flags), converted to PNG for React Native; the MIT notice is retained in `assets/flags/regions/LICENSE.txt`. Flags are bundled locally, not fetched while using the app.

City options and selected city values use a small location pin. Flags, initials badges, and pins have a white backing and dark outline; badges and pins use dark foregrounds for consistent contrast across themes. Dropdown fields have stronger theme-specific borders. Menu choices are rounded, filled buttons using the theme's primary action color and white labels; selected choices use its secondary action color, a contrasting outline, and a checkmark. Long labels wrap within the buttons. Empty clearing choices remain free of visible text and symbols, and Alcohol Support's menus retain neutral colors.

Ontario additionally uses the [actual Ontario flag](https://commons.wikimedia.org/wiki/File:Flag_of_Ontario.svg), released into the public domain by its SVG author, Kooma. Its source notice is included alongside the regional flag license.

Redundant brewery listings are deduplicated only when normalized names, full addresses (including unit fields), city/region/country, postal codes, type, and contact information agree. Name normalization handles punctuation, case, whitespace, "Co"/"Company", and common legal suffixes. At least a phone number or website is required. Different addresses, units, types, or contact records remain separate, as do incomplete or uncertain records. This removes the duplicate BentSpoke listing in Braddon without merging unrelated breweries.

A December 12, 2026 audit of the official 12,758-record bulk dataset identified 35 high-confidence duplicate groups containing 38 redundant records. Four same-name/address groups with conflicting metadata were retained for further verification. The audit also identified 174 multi-location name groups that must remain separate; the app does not deduplicate by brand name alone. The bulk file was used for offline investigation only and is not bundled in the app or fetched during searches.

### Themes and Pride flag documentation

Light uses a pale lavender page, white cards, purple outlines/speech bubbles, teal headings and primary actions, and dark body text. This shared palette prevents Details from introducing unrelated grey/green fills. Pip-Pip's transparent header artwork is unclipped, with longer, slightly thicker holding arms.

See the [Community mode and Pride flag guide](docs/COMMUNITY_MODE.md) for all 25 rendered flags, their represented communities, commonly cited meanings, variant notes, verified educational/community links, and a comparison of the four themes. The Pride flags are not mapped to countries or languages.

Every mode's Results footer links to the same **Community & accessibility resources** page, using the searched country, region, and city. Its two categories are **LGBTQIA+** and **Disability & accessibility**; Keggie Hops appears beside the disability category heading. LGBTQIA+ links include verified national coverage for Canada, the US, UK, and Australia; provincial/state entries for Alberta, BC, Ontario, and NSW; a Calgary-specific entry; and international/online communities. Disability links include Canada disability benefits, the ADA National Network, Scope (England/Wales), People with Disability Australia, and the International Disability Alliance. Missing geographic coverage is explained rather than invented. Alcohol Support stays directly accessible, separate and neutral. See the guide for the exact organisations and scope.

### Brewery Results

The Results screen uses a horizontal `FlatList` to display brewery cards. Users can swipe or use previous/next controls, and open a brewery's full details.

View Details uses an eye icon and an accessible label identifying the brewery. Open Brewery DB does not supply price ranges; brewery types are not used to invent dollar-sign price ratings.

Results shows Pip emerging from a magnifying-glass search symbol in every mode, without another fact ticker. "Pint Patrol" uses the shared brand accent, with "Brewery Results" beneath in normal text. Search, Results, Details, and Glossary display all 25 country flags in Light, Dark, and Classic, matched by 25 Pride flags in Community.

Search places 12 flags on each side of the beer logo and one centrally below: Progress in Community, or the selected country (the first listed country before selection) otherwise. Results, Details, and Glossary wrap flags above the fixed Back-area divider. Compact Search uses smaller flag drawings to preserve the phone layout. Country, region, and Pride flag drawings use a consistent 3:2 rectangle, so some national and regional artwork is stretched rather than shown in its official proportions. The Bermuda and Bahamas flag images are sourced from [Flagpedia's free CDN](https://flagpedia.net/download/api), based on Wikimedia Commons artwork.

Community uses a rainbow crescent moon in its theme selector and themed Back controls, plus rainbow lens, screen, card, badge, action, and navigation frames. Other themes have no Pride flags or rainbow frames. Alcohol Support remains neutral. The mode selector stays on Search only.

Back controls keep their arrow and label, adding the selected theme's symbol: sun in Light, moon in Dark, beer mug in Classic, and a rainbow crescent moon in Community. Results, Details, and Glossary share this behavior. Alcohol Support has no extra theme symbol.

Results can scroll vertically on smaller screens so brewery actions remain reachable below the expanded flag area. The horizontal carousel retains its paging, arrows, and counter, with its height measured from the rendered cards. Flags, Back, and Alcohol Support remain outside the scrolling content.

Results and Details use the same safe-area handling as Search, keeping their header logo below the status bar and Back above the system navigation area.

### Brewery Banter

**Pip-Pip** uses **they/them** pronouns. Their name combines **Pint Information Pal** and **Pride-Inspired Pint**; they are the same friendly pint mascot in every mode. In the app's fictional story, they were born in a brewery and know brewing firsthand. This does not associate them with a particular real brewery. Older development notes may call them Pip or Pip the Pint. Internal component names such as `PipScene` remain unchanged.

Search includes Pip-Pip, a smiling, foamy pint mascot with arms and legs, their dog Muggsy Wort, made from a keg and a beer glass beside a small fence, and Keggie Hops, a three-legged cat with a beer-glass body perched in a tree. Sky and ground extend across the Brewery Banter card behind the readable heading and speech bubbles; Community adds a rainbow collar for the dog. Previous/next arrows use the theme's primary button colour, with one Play/Pause button in the secondary colour centered between them. It shows the action available: Pause during playback and Play while paused. Keggie introduces Pip-Pip as a pint in their separate glossary hint, and Muggsy introduces the fact arrows. There is no fact counter. The icon-only controls have 36-point circles, 44-point touch targets, and accessibility labels. The 212 short facts in `src/data/beerFacts.js` advance every 45 seconds with a 400 ms slide-and-fade entrance. Swipe the bubble horizontally or use the arrows to browse; manual browsing pauses rotation until Play is pressed. Resuming starts a fresh 45-second interval without skipping the current fact. Rotation pauses while Search is off-screen or the app is in the background, and reduced-motion settings disable the animation. Facts are bundled locally and make no extra API requests.

Pip-Pip's fact bubble measures the fact bank at the current screen width and font scale, reserving enough room for the longest fact so the scene stays in place as facts change. The bubble can resize when the screen or accessibility text size changes; scrolling remains available when the content needs more room.

In Light, Dark, and Classic, the pets appear below Pip-Pip against one ground color, with pixel-style grass, small barley and hop silhouettes, subtle shadows, and a simple theme-colored scene outline. Classic has extra hop silhouettes. Keggie and the tree sit between the left and center controls, while the pets' speech bubbles are staggered. Tree foliage and fence wood use a coordinated palette for each theme. On compact screens in every theme, the companions' shorter hints flank Pip-Pip, with the pets below. Larger Community layouts retain their Pride backdrop and distinct arrangement.

#### Fact references

`src/data/beerFactReferences.js` stores scholarly source titles, authors, publication years, DOI/URLs, and the batch review date. It adds 12 source-checked facts and begins auditing the original bank. A fact absent from `beerFactReferences` has not yet been source-checked; the whole bank must not be presented as verified. References are stored separately so the existing string-based ticker remains unchanged. Further additions should be short, source-supported paraphrases without claims that drinking alcohol is beneficial.

Pip-Pip has a small themed backdrop: purple sky and green ground in Dark, pale purple and pale green in Light, and a warm tan sky with muted harvest-green ground in Classic. Their foam, glass, and feet outlines match their limbs and the main mug accent: pink in Dark, purple in Light, and amber in Classic. The lighter ground in Light and Classic keeps their feet distinct. They have no bow tie.

The widened sky has a crescent moon in Dark, a sun in Light, a beer mug in Classic, and a rainbow crescent moon in Community. The Search scene uses a vertically flipped six-color Pride backdrop with a Progress Pride chevron; the moon remains upright, and the chevron includes the trans colors. Other Progress Pride flags retain their standard orientation.

Community's theme selector, closed dropdown fields, dropdown choices, action buttons, and Back buttons have complete rounded Pride rainbow borders; circular navigation/playback controls have complete rainbow rings. Unavailable dropdown fields have dimmer frames. Centers keep their solid high-contrast fills, with no inset stripe crossing the labels or icons. Pip has a matching rainbow frame with a dark backing and dark artwork keylines to separate them from the Pride scenery. These decorations do not intercept taps or increase layout height; the other themes and neutral Alcohol Support controls are unchanged.

The shared Back control and main content align to a 520-point maximum width with 22-point side padding. Brewery, detail, glossary, and community cards use rounded 12-point corners and consistent interior spacing while retaining their theme-specific accents. Alcohol Support remains deliberately neutral.

Pip's full Banter card and speech bubble also have rainbow borders in Community. The three Banter speech bubbles share a light cream surface and dark text in Community. A larger gap below Pip's bubble keeps its tail separate from the rainbow scenery.

Pip stands inside a static interdimensional portal in Community: a rainbow outer ring, cyan/pink inner rings, a dark center, and small sparkles, preserving contrast without extra motion or height. The Pint Patrol mug logo also has a rainbow ring in this theme.

Community Search has a full-screen rainbow frame and six small flags flanking the mug logo, three per side: sunset lesbian, trans, pansexual, Progress Pride, bisexual, and nonbinary. Flags are drawn locally with native views and stacked within the existing header height, so no image downloads or extra header rows are needed.

Rainbow frames use explicit absolute positioning on native and web. React Native's current `StyleSheet` no longer exports `absoluteFillObject`; using it would collapse the frames and displace the foreground icons/artwork on Android.
The Banter backdrop and fence posts also use explicit absolute positioning so the scenery fills its container on Android.

The stylized Progress Pride flag and scenery chevron credit Daniel Quasar's 2018 design. The designer's [official site](https://progress.gay/) now releases the design under [CC0](https://creativecommons.org/publicdomain/zero/1.0/), allowing commercial and noncommercial use.

Dark's speech bubble and tail use a lighter charcoal fill and mint outline for clearer separation from the card. Light and Classic retain their existing bubble colors.

The Search "Pint Patrol" heading uses green accents in Dark and Light, and Classic's deeper brown accent to distinguish it from the amber beer glass.

### Beer Glossary

Tap Pip on Search to open an alphabetically ordered glossary of beer terms, including terms from the fact bank. Keggie's speech bubble points visitors to Pip-Pip. There is no separate menu link. The page keeps the current theme, and its fixed top Back button returns to Search without resetting filters or the current fact. Terms and definitions are bundled locally in `src/data/beerGlossary.js`; opening the glossary makes no API requests. Fact rotation pauses while the glossary is open.

The glossary has all 25 flags in the fixed, full-width Back area: Pride flags in Community and country flags otherwise. Community adds a full-screen rainbow frame and rainbow-edged heading. Term cards use a restrained speech-bubble-coloured outline and themed left accent instead of a rainbow border on every entry. A Progress Pride scene beside Back fills the remaining width and shows Pip-Pip emerging from their portal, with a rainbow crescent moon at the lower right. The shared `PipScene` artwork keeps Search and Glossary consistent without adding another fact ticker. Definitions stay on solid backgrounds and the list remains scrollable.

### Brewery Details

Details displays the brewery name, type, address, and phone number, without brewery photos. Names retain the API spelling and are smaller than Pint Patrol: 20 versus 24 points normally, 18 versus 20 on compact phones, and 16 versus 17 on narrow phones.

"Pint Patrol" and "Brewery Details" are centred against the screen, independently of Back's width. Narrow phones use a smaller Back control; unusually narrow screens or larger accessibility text use a stacked title layout rather than overlapping navigation. Pip-Pip sits beneath Back, holding two smaller, faceless `beer-sharp` mugs with their handles aligned to their hands. The speech bubble "I got one for both of us! Cheers!" wraps beside them. Their invitation, "Tap my bubble! I know a few languages.", opens a language sheet without leaving the brewery. Compact layouts keep all 25 flags and 44-point action targets, with scrolling retained for long records or larger text.

The sheet shows all 25 country flags in every mode, including Community, with 44-point touch targets. Tap a flag to translate the greeting and its toast; repeat taps cycle that country's available languages. Explicit language buttons also appear for the selected country. For example, Canada cycles English/French, while Belgium cycles Dutch/French/German/English. Bahamas and Bermuda currently offer English. Shared languages use the same translation rather than duplicated country-specific copies. English remains available as the original UI language, not a claim about a country's official languages. Country flags in Details' Back area also support direct taps; Pride flags remain identity decorations and do not represent languages.

There are 17 bundled starter UI translations, not complete national or regional coverage. Japanese, Korean, and Mandarin show native text alongside romaji, romanization, and pinyin respectively, both in the bubble and sheet. The US flag offers English and Spanish. Language review is still recommended before release, especially for Gaelic copy. Translation makes no network requests, changes no brewery data, and does not translate the rest of the app. Closing the sheet retains the chosen greeting while Details remains mounted.

South Africa currently offers English and Afrikaans, not full coverage of its [12 official languages](https://www.gov.za/about-sa/south-africas-people). Other spoken-language translations await reliable copy and native-speaker review; South African Sign Language requires signed content rather than a written substitute. University studies provide [Northern Sotho drinking-language context](https://ulspace.ul.ac.za/items/70f81559-3e92-4e6c-b754-c7e721b572b2) and [Sepedi social-communication context](https://wiredspace.wits.ac.za/items/d332b3c6-ca72-47dd-981f-249efc4da95f/full), but do not verify this custom greeting or a universal toast. Do not infer a person's drinking preferences from their language or flag.

Results shows the brewery card and paging controls before Pip-Pip's magnifying-glass guide. Brewery cards share a measured height at each screen width and text scale; names and addresses are limited to two lines there, with full details on the Details screen. Pip-Pip has longer, thicker arms in this pose and on Search, while Details retains its separate mug-holding pose. Community retains its rainbow screen/card/bubble frames; other themes retain their palettes without Pride decorations. Phone links open the dialer without placing calls automatically; invalid numbers or failures show a manual-dial message. Missing numbers show `Unavailable`. Website uses a globe icon and brewery-specific accessible label; failed opening shows the URL, and missing websites remain disabled.

### Brewing Basics and Beyond with Pip-Pip

Pip-Pip's Results speech bubble says: "I was born in a brewery! Tap me to behold Brewing Basics and Beyond!" Tap the bubble or their magnifying glass to open **Brewing Basics and Beyond with Pip-Pip**, a floating guide. Native Ionicons/views and the shared mascot illustrate ten steps: ingredients, malting, milling, mashing, lautering, boiling, cooling, fermentation, conditioning, and packaging. At step 10, **Beyond!** starts a separate bank of **101 source-backed entries**: industry statistics, malt trade, archaeological history, a documented bottle record, and three attributed public-domain Shakespeare quotes. The step counter stays at 10; a separate fact counter tracks the bank. Next cycles through the bank and wraps to its first entry. Previous at the first fact returns to packaging. Done closes at any point, and reopening starts at step one without changing the selected brewery.

All titles and descriptions are measured at the current width/font scale; their largest heights reserve consistent space so text, illustrations, and controls do not jump between entries. Inactive measuring text is hidden from assistive technology. Prev uses the existing secondary action color; Next/Done use primary, with 44-point targets and wrapping at larger font sizes. Community adds rainbow sheet/button/icon frames and Pip-Pip's Pride portal. They alternate welcoming, pointing, and two-handed emphasis gestures, with a brief pause and smooth return; reduced-motion settings disable them and the stage itself stays fixed. The sheet is a sibling of the Results content, never nested in a navigation link. Background pointer/accessibility access is blocked while open; resource links also remain disabled through dismissal on web/iOS. Android's native modal window blocks input until it closes.

Beyond entries link to their references in an external browser. Statistics are bundled, dated snapshots, not live updates or drinking recommendations. Rankings state their scope: EU beer exports by volume are not worldwide malt exports by value; HS 110710 covers unroasted malt only. The 1993 Guinness bottle is a record display, not a retail-size claim. Lowest-consumption, smallest retail bottle and most-expensive claims are excluded until adequately verified. References include Kirin, Eurostat, World Bank WITS/UN Comtrade, Stanford, Princeton, Guinness World Records and the Folger Shakespeare Library.

The guide is generic: no brewery name or API record is passed into it. Methods and styles vary. Packaging covers both CO2 carbonation and nitrogen used in nitro beers, often alongside CO2. It notes prepared malt, extract brewing, and spontaneous fermentation rather than implying every brewery follows one recipe. The copy is original educational UI content, not additional Open Brewery DB data. Native illustrations are the working fallback for any later custom artwork.

### Source-attributed beer knowledge database

`data/beerKnowledge.sql` defines normalized SQLite tables for styles, characteristics, flavour/aroma profiles, their style associations, glassware, food pairings, terminology, history, serving recommendations, Beyond entries and historical quotes. `KnowledgeRecords` holds original summaries and `verified`, `book_only` or `unverified` status; the many-to-many `RecordSources` table preserves attribution and section/page locators. Literal public-domain quotations are stored separately from summaries. Foreign keys and range checks protect relationships and measurements.

The initial seed contains three independently checked BJCP 2021 styles (German Pils, Irish Stout and American IPA), their ABV/IBU/SRM ranges, and original sensory summaries. These are guideline-specific ranges, not universal boundaries or ABV data for an Open Brewery DB listing. Pairing, glassware and serving tables remain unseeded pending evidence. The handbook metadata supplied for **The Beer Drinker's Handbook, Kevin Trahar (2002)** is registered as `user_provided`; no unseen claim is attributed to it. Book-derived claims require actual supplied material, source attribution and a locator, and remain `book_only` until corroborated.

The database is an offline reference deliverable, not a replacement for the live API and not yet integrated into the app. Build a new SQLite file using Node 22.13+ with its built-in SQLite support (validated on Node 24; no additional packages):

```powershell
node tools\buildBeerKnowledge.mjs "$env:TEMP\pint-patrol-beer-knowledge.sqlite"
```

The builder adds the current Beyond bank with normalized sources and checks that every knowledge record has attribution. `BeyondEntries.ReferenceYear` preserves the statistical/event year separately from a source's publication year. Use a new output path; the builder refuses to overwrite an existing database. Validate database behaviour with `node --test tests/beerKnowledge.test.mjs`, or run all tests with `node --test tests/*.test.mjs`.

### External handoff and API field coverage

The main flow is Search → Results → Details. Website hands off to the operating system's external URL handler (normally the browser); the web build opens a separate tab with `noopener`. There is no embedded website WebView, and returning to Pint Patrol retains the navigation stack.

At the end of brewery Details, **Please don't drink and drive** and **View local ride resources** open the Get home safely page with advice and local ride links. The page uses the brewery's country, region and city, not device GPS. Links appear only when those fields match a checked service area. The initial examples are ACT Cabs and Limoz's drive-your-own-car service for Braddon, ACT, and Taxi Official Brussels for Anderlecht; no Calgary listing is included. Other locations show general guidance and an explicit coverage gap. Providers are independent, availability and fares may change, and links open external websites. The operator coverage and representative Open Brewery DB locations were checked on 2026-12-12.

Results/Details display `name`, `brewery_type`, `address_1`, `city`, `state_province`, `postal_code`, `country`, `phone`, and `website_url`; `id` identifies list items. Metadata supplies location choices/counts. The app does not currently display `address_2`/`address_3` or use `latitude`/`longitude` for maps. `state`/`street` are legacy duplicates in the API. Open Brewery DB does not provide beer menus, ABV, prices, opening hours, or review ratings, so the app does not invent them.

### Alcohol Support

A discreet text link in the Results footer opens a plain Alcohol Support page, keeping support separate from Pip and freeing space on Search. The link is also present for empty results. The support page has no decorative icons, mascot, mode selector, or country dropdown; neutral light/dark colors follow the app's current mode. It automatically uses the searched country if supported and clearly explains when only international resources can be shown. England and Scotland use NHS resources. Health Canada and SAMHSA resources are provided for Canada and the United States; other locations are explicitly marked as awaiting national-resource verification, with SMART Recovery international meetings and Family & Friends support available as alternatives. There are no direct A.A. or Al-Anon links. Independent government resources may describe multiple treatment or support approaches. The page also includes medical information from NIAAA and a brief medical note; the resource review date is in "About these resources."

Resources live in `src/data/alcoholSupport.js`. The page does not request or save health information. External sites have their own privacy policies. It is general information, not medical advice or an emergency service. Opening errors are shown with a retry/manual-browser instruction. Contact details and coverage should be rechecked before release.

Resource links are blue and underlined in both neutral modes. Verified Drinkline and SAMHSA numbers have tap-to-dial links that open the phone dialer rather than placing a call automatically. Dialer failures show the number for manual dialing; calling availability and charges depend on location and provider.

A shared arrow-and-Back control stays fixed at the top-left outside the scrolling content, within the device safe area. Results, Details, Beer Glossary, and Alcohol Support use the same compact control instead of a large bottom Back button; Support retains its neutral colors.

The main support page uses compact resource names, clickable numbers, and a brief medical note. Full descriptions, contact hours, the review date, and privacy information are available in an optional "About these resources" panel. Scrolling remains available for small screens, accessibility text sizes, and errors.

There is no support-country dropdown. A blank searched country shows international resources only.

On Results, "Concerned about alcohol use? View available resources" uses the theme's normal text color and semibold text with one continuous bottom border instead of relying on native text-decoration rendering. The API attribution is a smaller italic caption using each theme's accent: amber in Classic, purple in Light, pink in Dark, and orange in Community. Blue links are reserved for the neutral support page.

## Contributions

This is a solo project, not a group project.

Jordan Champagne is responsible for the project proposal, design decisions, wireframes, app development, API integration, testing, documentation, repository management, and presentation.

GitHub Copilot and Microsoft Copilot were used as development and drafting assistants. GitHub Copilot also assisted with the scripted demonstration recordings and captions. The project author directed and reviewed the design, source code, proposal, documentation, feature scope, and presentation.

## Screenshots and wireframes

### Search screen design iterations

These are phone-width web captures of the Search screen, not screenshots from Expo Go:

| Dark | Light | Classic |
| --- | --- | --- |
| ![Dark Search screen with centered theme selector](docs/search-dark-centered-controls.png) | ![Light Search screen with centered theme selector](docs/search-light-centered-controls.png) | ![Classic Search screen with centered theme selector](docs/search-classic-centered-controls.png) |

More captures: [Classic with foamy beer icons](docs/search-classic-foamy-mugs.png), [Classic with tulip and stange glasses](docs/search-classic-tulip-stange.png), [Classic with a keg and pint glass](docs/search-classic-keg.png), [earlier Classic](docs/search-classic-earthy.png), [Dark with shaded disabled fields](docs/search-dark-disabled-fields.png), [earlier Dark with contrasting buttons](docs/search-dark-contrasting-buttons.png), [Dark with purple buttons](docs/search-dark-green-lavender.png), [Light with black selector text](docs/search-light-black-select.png), [wireframe-inspired Light](docs/search-light-wireframe.png), and [sky-blue Light](docs/search-light-blue.png).

Design notes:

- The Phase 1 wireframe used "Discover Delightful Draught." The current Search screen uses the clearer "Discover Your Next Brewery" and places the larger Pint Patrol name above the logo.
- Dark originally used green and raspberry buttons. A lavender-button experiment with dark text was rejected after feedback; a later version used two purple buttons. The current version pairs green and purple buttons with white text and a green title.
- Light evolved from a craft-paper look to sky blue and white. After feedback that it lacked contrast, a more vivid sky-blue version was tried. The current Light palette instead draws from the wireframe-inspired design, while Classic uses beer-inspired cream, amber, and brown.
- Light uses black selector values and chevrons for more definition; shaded backgrounds still distinguish unavailable fields.
- Dark uses white selector values and chevrons, with lighter boxes for available fields and darker boxes for unavailable fields instead of fading their text.
- The main header uses a sharp foamy beer icon, while the Classic theme selector uses an outlined variant.
- The app name and tagline use different colors for visual hierarchy. The random action uses a globe and question mark, and the Search footer moves toward the bottom when extra screen space is available.
- The theme selector is centered, with its selected option matching the enlarged Search beer icon. Additional space above the fields and larger action icons improve the Search layout.
- These are ongoing visual experiments, not final approved designs.

### Android Community alignment regression

[Original Expo Go screenshot before the alignment fix](docs/search-community-android-alignment-before.jpg). This records the missing rainbow frames and displaced logo, Pip, and playback icons on Android, not the corrected layout. The fix replaces the unsupported `StyleSheet.absoluteFillObject` with explicit absolute positioning; the original attachment was copied unchanged.

### Phase 1 wireframes

The following are design wireframes, not screenshots of implemented screens.

Wireframes created using [Whimsical](https://whimsical.com/).

Planned screen flow: **Brewery Search > Brewery Results > Brewery Details**.

![Pint Patrol wireframes showing the Search, Results, and Details screens with user-flow notes](Wireframes/PintPatrolWireframes.png)

- [Wireframe overview (PDF)](Wireframes/PintPatrolWireframes.pdf)
- [Brewery Search](Wireframes/PintPatrolBrewerySearch.png)
- [Brewery Results](Wireframes/PintPatrolBreweryResults.png)
- [Brewery Details](Wireframes/PintPatrolBreweryDetails.png)

## Project structure

- `App.js` - application root and React Navigation stack
- `index.js` - Expo registration entry point
- `src/screens/` - Search, Results, Details, Beer Glossary, and Alcohol Support screens
- `src/components/` - reusable header, selector, brewery card, Pip/fact strip, and navigation controls
- `src/data/` - beer facts, scholarly references, glossary definitions, and alcohol resources
- `src/hooks/useApiData.js` - reusable API loading/error state hook
- `src/api/breweryApi.js` - Axios API client and brewery requests

## Technical implementation

- React Native and Expo SDK 58
- React 19
- React Navigation native stack
- Axios with `async/await`
- Open Brewery DB REST API
- `useState`, `useReducer`, and `useEffect`
- Custom `useApiData` hook
- `FlatList`, `Modal`, `Pressable`, and `StyleSheet`
- Expo Vector Icons
- React Native `Linking`
- Flexbox and max-width layouts for responsive presentation

## Visual design

All application themes use the same text-color roles: `brand` for page headings, brewery names, counters, and embedded phone links; `greenLight` for field labels, section headings, and brewery types; `text` for body copy and addresses; `textMuted` for secondary notes; and `raspberryPale` for imagery and API credits. Button labels stay white, field values retain their dedicated selection color for contrast, and errors use `danger`. Community's additional decorations do not change these roles. Alcohol Support keeps the same primary/secondary/error hierarchy in its deliberately neutral palette, with blue resource links.

Pint Patrol's theme controls appear in Light, Dark, Classic, Community order: wireframe-inspired teal and purple, charcoal with green and purple, beer-inspired cream and amber, and purple with distinct rainbow accents. The selector extends wider than the fields and wraps into two rows on very narrow screens or with larger text. Community's selector symbol is the same dark-centered rainbow crescent moon used throughout its scenery and navigation. Dark remains the default. Country selector options use bundled flag images for supported countries.

Search, Results, Details, and Beer Glossary share theme-defined brand/title accents and primary/secondary button colors. Dark uses mint titles, deep green primary actions, and purple secondary actions; Light uses teal titles/actions and purple secondary actions; Classic uses deep brown titles/secondary actions and amber primary actions. Community keeps purple backgrounds with ruby primary actions, blue secondary actions and selection fields, green highlights, a teal fact bubble, cream companion bubbles, gold titles, and orange mug/credit accents, plus visible Pride/trans colors in Pip's scenery. Disabled action buttons keep their theme color with reduced opacity. Community, like Dark, uses a light status bar. Alcohol Support intentionally remains neutral light/dark with blue resource links, using neutral dark colors in Community.

Location fields show their label and dropdown arrow without redundant "Select" placeholders; selected locations and loading text remain visible. Search uses a compact layout when the safe-area height is below 850 points: smaller header and actions, single-row location fields, a smaller Banter mascot, reduced top/card padding, and tighter speech bubbles with 16-point line spacing while retaining 13-point fact text. Playback controls retain 44-point touch targets. Scrolling remains available for unusually small screens, longer facts, larger accessibility fonts, and error messages rather than clipping content.

## Testing checklist

Before the final submission, verify the following on Expo Go and the web build:

- Country, region, and city selections load correctly
- Search stays disabled until all three locations are selected, disables again when a parent changes, and prevents duplicate searches while loading
- Blank menu options remove the appropriate selections without fetching unfiltered breweries; clearing Country resets all three, and clearing during loading stays cleared after the old request finishes
- Region labels show full names and recognised abbreviations/codes while searches use the original API values
- Region menus show matching flags or initials badges, and blank clear options remain visually empty
- Duplicate brewery listings collapse without merging different addresses or contact records
- Search results and random brewery requests work
- Closed breweries are excluded
- The brewery counter tracks swipes and arrow controls
- View Details navigates to the selected brewery
- Missing phone numbers show `Unavailable`
- Brewery phone numbers open the dialer without automatically calling; failures show the number for manual dialing
- Website URLs open correctly
- Missing websites disable the Website button
- Offline and service-error states are understandable
- Back navigation returns to the previous screen
- The app remains usable on small and large phone sizes
- Brewery Banter advances after 45 seconds; swipes/arrows pause it and Play resumes it
- Brewery Banter pauses off-screen/in the background and avoids animation with reduced motion enabled
- Tapping Pip opens the alphabetized glossary in the current theme; its fixed Back button preserves Search filters and the current fact
- The underlined Results footer link opens Alcohol Support with the searched country; Back preserves Results, and Search has no support link competing with Pip
- Support uses the searched country without another dropdown; a blank search country shows international resources; "About these resources" opens and closes; Back remains visible while scrolling
- Support uses neutral colors without mascot, Pride decorations, or mode controls; missing national resources and failed links are clearly explained
- Verified support numbers open the phone dialer; dialer failures offer manual dialing

## Post-submission portfolio: UNO Q kiosk

After the course submission, Pint Patrol can become a touchscreen brewery-discovery kiosk.

Potential kiosk enhancements include:

- Export the Expo web build and serve it locally on an UNO Q single-board computer
- Launch Chromium in kiosk mode with a 3D-printed touchscreen enclosure
- Add a full-screen attract or idle screen
- Add an inactivity timeout that returns from Details or Results to Search
- Increase button and touch target sizes for kiosk use
- Add a dedicated "Surprise Me" random-brewery mode
- Generate and display a QR code for the selected brewery website

The kiosk expansion will remain separate from the Phase 2 course deadline. Course grade verification and final submission remain the priority.

## Run the app

Open a terminal (such as PowerShell). Navigate to the Pint Patrol project folder, then run these commands to start the app in Expo Go:

```
npm install
npx expo start
```

When the QR code appears, open the project in Expo Go. Keep your phone and computer on the same Wi-Fi network.

## Troubleshooting

If `npm` or `npx` is not recognized, install Node.js LTS, close and reopen the terminal, then try again.

If Expo Go cannot connect, confirm your phone and computer are on the same Wi-Fi network. Expo normally selects the local network automatically; if needed, stop the server with `Ctrl+C` and force LAN mode:

```
npx expo start --lan
```

For an Android phone, USB can be another option if Wi-Fi is unreliable. This requires USB debugging and Android Platform-Tools (`adb`). Connect the phone, approve the USB debugging prompt, stop the Expo server with `Ctrl+C`, then run:

```
adb devices
adb reverse tcp:8081 tcp:8081
npx expo start --localhost
```

On some Samsung Galaxy phones, Auto Blocker can block USB commands. If ADB cannot connect, open **Settings > Security and privacy > Auto Blocker** and long-press Auto Blocker to open its settings. Enable **Turn on automatically** if you want it to turn back on 30 minutes after you turn it off; otherwise, it stays off.

Press `a` in the Expo terminal to open the app on the connected phone. Optionally, run `scrcpy` in another terminal to mirror and control the phone while testing; it does not replace Expo or `adb`.

If Expo Go shows stale code or the bundle seems stuck, stop the server with `Ctrl+C`, then restart Expo and clear Metro's cache:

```
npx expo start --clear
```

This rebuilds the cache; it does not delete project files or phone data.

If Expo says the port is already in use, another development server may still be running. Stop it with `Ctrl+C` in its terminal if you no longer need it, or start Expo on a different port:

```
npx expo start --port 8082
```

Expo normally uses port `8081`. You can also choose another available port, such as `8002`. Scan the new QR code after restarting, since the connection address has changed.

For Android USB testing, the forwarded port must match Expo's port. For example, with port `8082`, run `adb reverse tcp:8082 tcp:8082` before starting `npx expo start --localhost --port 8082`.

## More help

If the steps above do not resolve the issue, see:

- [Expo Go setup](https://docs.expo.dev/get-started/start-developing/)
- [Expo troubleshooting](https://docs.expo.dev/troubleshooting/overview/)
- [Android Platform-Tools installation (`adb`)](https://developer.android.com/tools/releases/platform-tools)

## Optional: Record an Android demo

With scrcpy installed and your Android phone connected through USB debugging, run this in another terminal to mirror and record the phone:

```
scrcpy --record=pint-patrol-demo.mp4
```

Press `Ctrl+C` in that terminal to stop recording. The MP4 is saved in the terminal's current folder. This does not record your computer's microphone; record presentation narration separately.

- [Official scrcpy setup and usage](https://github.com/Genymobile/scrcpy)
- [scrcpy recording options](https://github.com/Genymobile/scrcpy/blob/master/doc/recording.md)

### Alternative: Record with Microsoft Teams

For a demo with microphone narration:

1. In Teams, open **Calendar**, select **Meet now**, and join the meeting by yourself. The button's location may vary by Teams version.
2. Open the app on your phone and mirror it with scrcpy.
3. Share the scrcpy window in the meeting and turn on your microphone.
4. Start the Teams recording, then demonstrate and explain the app.
5. Stop recording when finished. Once Teams finishes processing it, check playback and download the recording if your account permits it.

Recording availability and download permissions depend on your account and meeting policy. Make a short test recording first to confirm the app screen and narration are captured. Share only the app window and hide phone notifications to avoid recording unrelated information.
