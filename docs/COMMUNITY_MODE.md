# Community mode and Pride flag guide

[Back to README](../README.md)

Community is Pint Patrol's optional purple-and-gold theme, with rainbow accents, Pip-Pip, and a rainbow crescent moon. Pride flags express inclusion; they do not imply that these communities share a religion, drink alcohol, or endorse this app.

## Shared layout across modes

### Meet Pip-Pip

Pip-Pip uses **they/them** pronouns. They are a friendly pint mascot, not a person whose identity is inferred from the selected theme. Their name combines two playful PIP backronyms: **Pint Information Pal** and **Pride-Inspired Pint**. The same Pip-Pip appears in every mode.

| Mode | Palette | Back symbol | Results and Details flags |
| --- | --- | --- | --- |
| Light | Light surfaces, teal headings, purple accents | Sun | 25 country flags |
| Dark | Charcoal surfaces, green headings, pink accents | Moon | 25 country flags |
| Classic | Cream surfaces, brown headings, amber accents | Beer mug | 25 country flags |
| Community | Purple surfaces, gold headings, rainbow decorations | Rainbow crescent moon | 25 Pride flags |

Text roles and navigation remain consistent. Community adds decorations, not a different meaning for ordinary labels or buttons. Alcohol Support deliberately stays neutral, without Pride flags or theme symbols.

Search, Results, Details, and Glossary display all 25 flags. Search places 12 on each side of the beer logo and Progress centrally below in Community. Other modes use country flags, centring the selected country or the first listed country before selection. Results, Details, and Glossary wrap flags in the Back area. Flag images are displayed in a consistent 3:2 frame and may be stretched.

### Pip-Pip's greeting languages

On Details, Pip-Pip says "I got one for both of us! Cheers!" and invites you to "Tap my bubble! I know a few languages." Tapping the bubble opens a sheet containing all 25 country flags in every mode, without replacing the screen's themed decorations.

Flags and languages have a many-to-many relationship: Canada offers English and French, French is also available through France and Belgium, and Belgium additionally offers Dutch and German. Repeated flag taps cycle available languages; explicit language buttons let you choose directly. English is always available as the original UI copy. The sheet's flag targets are at least 44 points high and wide.

The 17 starter translations cover the greeting and toast only, work offline, and do not imply complete national/regional coverage. Japanese, Korean, and Mandarin include romanization beside their native scripts. The US offers English/Spanish, and Singapore offers English/Mandarin. Translations still need human language review before release. Pride flags represent identities, not countries or languages, and never select a greeting language.

## Reading this guide

- The catalogue follows the order in the app's [flag renderer](../src/components/PrideFlag.js).
- The 25 Pride flags match the **number** of bundled country flags. They are not paired with countries or languages.
- This is not an exhaustive list of queer identities or flags, and order does not indicate importance.
- Identity definitions can overlap. People's own labels and explanations take precedence.
- Sexual attraction, romantic attraction, gender identity, and variations of sex characteristics are different concepts.
- Most are compact native-view interpretations of flag designs. Two-Spirit uses bundled artwork. Colours and proportions may differ slightly.
- Stripe meanings below are commonly cited interpretations, not universal rules. Where meanings or variants are uncertain, this guide says so.
- Community links are informational, not endorsements or partnerships. A broader community organisation is identified as such; it is not presented as a dedicated organisation for every individual identity.

Sources and community pages checked December 12, 2026. Most colour explanations are supported by the [UBC Equity & Inclusion flag guide](https://equity.ubc.ca/pride-flags/). The [Bradbury-Sullivan LGBT Community Center guide](https://bradburysullivancenter.org/education-advocacy/pride-flags/) provides community-based explanations of many represented identities.

## All 25 flags

### 1. Sunset lesbian (`lesbian`)

**Represents:** Lesbian people, including women and some nonbinary people who identify with lesbian community and attraction to women.

**App design and meaning:** Five horizontal stripes: dark orange, light orange, white, pink, and dark rose. This is a simplified version of the seven-stripe sunset design. Its inherited symbolism includes gender nonconformity, independence, community, relationships to womanhood, peace, love, and femininity; the simplified stripes should not be treated as seven separate colour assignments.

**Learn/connect:** [Community center's flag guide](https://bradburysullivancenter.org/education-advocacy/pride-flags/); [pflag Canada](https://pflagcanada.ca/) for broader Canadian peer support.

### 2. Transgender (`trans`)

**Represents:** People whose gender differs from their sex assigned at birth. Trans and intersex are not interchangeable terms.

**App design and meaning:** Light blue, pink, white, pink, light blue. Monica Helms's design uses historically gendered blue and pink, with white including people transitioning or whose gender is neutral or undefined. The flag's symmetry means either orientation keeps the pattern.

**Learn/connect:** [UBC guide](https://equity.ubc.ca/pride-flags/); [pflag Canada](https://pflagcanada.ca/) for broader community support.

### 3. Pansexual (`pansexual`)

**Represents:** Attraction to people of any gender; gender need not determine attraction. This does not mean attraction to every individual.

**App design and meaning:** Pink, yellow, and cyan. Common explanations associate pink with women, yellow with people outside the gender binary, and cyan with men.

**Learn/connect:** [Community center's guide](https://bradburysullivancenter.org/education-advocacy/pride-flags/); [pflag Canada](https://pflagcanada.ca/) for broader support.

### 4. Progress Pride (`progress`)

**Represents:** Broad LGBTQ+ inclusion, with explicit visibility for trans people and queer people of colour.

**App design and meaning:** A six-stripe rainbow with a black, brown, light-blue, pink, and white chevron. Daniel Quasar's design emphasises progress still needed. Black also honours people affected by HIV/AIDS, including those lost, as well as its representation of marginalised communities.

**Variant note:** This is the Progress design, **not** the later intersex-inclusive Progress design containing a yellow triangle and purple circle. Pint Patrol displays the separate intersex flag at number 14.

**Learn/connect:** [Government of Canada's flag history](https://www.canada.ca/en/women-gender-equality/pride-season/pride-flag.html); [community center's guide](https://bradburysullivancenter.org/education-advocacy/pride-flags/).

### 5. Bisexual (`bisexual`)

**Represents:** Attraction to more than one gender, not necessarily in the same way or to the same degree.

**App design and meaning:** Magenta, a narrower purple stripe, and blue, in a 2:1:2 ratio. Common interpretations describe same-gender attraction, attraction across genders, and different-gender attraction. These are not rules restricting bisexuality to only two genders.

**Learn/connect:** [UBC guide](https://equity.ubc.ca/pride-flags/); [pflag Canada](https://pflagcanada.ca/) for broader support.

### 6. Nonbinary (`nonbinary`)

**Represents:** Gender identities that are not exclusively those of a man or a woman.

**App design and meaning:** Yellow, white, purple, and black. Common meanings include genders outside the binary, multiple genders, genders combining or falling between binary categories, and absence of gender.

**Learn/connect:** [UBC guide](https://equity.ubc.ca/pride-flags/); [pflag Canada](https://pflagcanada.ca/) for broader support.

### 7. Rainbow (`rainbow`)

**Represents:** Broad LGBTQ+ pride, diversity, solidarity, and visibility.

**App design and meaning:** The six-stripe red, orange, yellow, green, blue, and violet version. Common meanings are life, healing, sunlight, nature, serenity/harmony, and spirit. This is not Gilbert Baker's original eight-stripe design, which also included pink and turquoise.

**Learn/connect:** [Gilbert Baker Foundation's colour history](https://gilbertbaker.com/rainbow-flag-color-meanings/); [pflag Canada](https://pflagcanada.ca/).

### 8. Philadelphia (`philadelphia`)

**Represents:** Broad LGBTQ+ pride with explicit recognition of Black and brown queer communities.

**App design and meaning:** Black and brown stripes above the six-stripe rainbow. The additional stripes foreground racial inclusion; they do not imply that people of colour were absent from the original rainbow's intended community.

**Learn/connect:** [Community center's flag history](https://bradburysullivancenter.org/education-advocacy/pride-flags/); [Government of Canada's history](https://www.canada.ca/en/women-gender-equality/pride-season/pride-flag.html).

### 9. Asexual (`asexual`)

**Represents:** People experiencing little or no sexual attraction. Asexuality is not the same as chosen celibacy and does not determine romantic orientation.

**App design and meaning:** Black, grey, white, and purple. Common meanings are asexuality, grey-asexual/demisexual experiences, sexuality, and community.

**Learn/connect:** [AVEN: Asexual Visibility and Education Network](https://www.asexuality.org/), a community and educational resource; [UBC guide](https://equity.ubc.ca/pride-flags/).

### 10. Aromantic (`aromantic`)

**Represents:** People experiencing little or no romantic attraction, including aromantic-spectrum experiences. This does not mean inability to love or form meaningful relationships.

**App design and meaning:** Dark green, light green, white, grey, and black. Common explanations connect these with aromanticism, its spectrum, non-romantic relationships, grey/demiromantic experiences, and the diversity of sexual orientations among aromantic people.

**Learn/connect:** [AUREA: Aromantic-spectrum Union for Recognition, Education, and Advocacy](https://www.aromanticism.org/); [UBC guide](https://equity.ubc.ca/pride-flags/).

### 11. Agender (`agender`)

**Represents:** People who describe themselves as genderless or as not having a gender.

**App design and meaning:** Black, grey, white, light green, white, grey, black. Black and white commonly symbolise absence of gender; grey partially genderless experiences; green nonbinary genders.

**Learn/connect:** [UBC guide](https://equity.ubc.ca/pride-flags/); [pflag Canada](https://pflagcanada.ca/) for broader support.

### 12. Genderqueer (`genderqueer`)

**Represents:** People who use genderqueer for experiences outside conventional gender categories. Genderqueer and nonbinary can overlap but are not labels everyone uses interchangeably.

**App design and meaning:** Lavender, white, and green. Marilyn Roxie's design associates these with androgyny, agender experiences, and identities outside the binary.

**Learn/connect:** [UBC guide](https://equity.ubc.ca/pride-flags/); [pflag Canada](https://pflagcanada.ca/) for broader support.

### 13. Genderfluid (`genderfluid`)

**Represents:** People whose experience of gender changes over time. There is no required schedule or combination of genders.

**App design and meaning:** Pink, white, purple, black, and blue. Common meanings include femininity, absence of gender, androgyny, nonbinary genders, and masculinity.

**Learn/connect:** [Community center's guide](https://bradburysullivancenter.org/education-advocacy/pride-flags/); [pflag Canada](https://pflagcanada.ca/) for broader support.

### 14. Intersex (`intersex`)

**Represents:** People born with variations of sex characteristics that do not fit typical medical/social expectations of male or female bodies. Intersex people can have any gender or sexual orientation.

**App design and meaning:** A purple unbroken circle on yellow. Creator Morgan Carpenter explains that the design avoids gender stereotypes and expresses wholeness, bodily autonomy, and the right to self-determination.

**Learn/connect:** [Creator's explanation](https://morgancarpenter.com/intersex-flag/); [community center's guide](https://bradburysullivancenter.org/education-advocacy/pride-flags/).

### 15. Omnisexual (`omnisexual`)

**Represents:** Attraction to all genders, with gender potentially influencing how attraction is experienced. A preference is not required; labels can overlap with bisexual or pansexual experiences.

**App design and meaning:** Light pink, pink, dark purple, purple-blue, and light blue. Common interpretations concern the gender spectrum, femininity, genders outside binary categories, and masculinity.

**Learn/connect:** [UBC guide](https://equity.ubc.ca/pride-flags/); [community center's guide](https://bradburysullivancenter.org/education-advocacy/pride-flags/).

### 16. Polysexual (`polysexual`)

**Represents:** Attraction to multiple, but not necessarily all, genders. Polysexuality is not the same as polyamory.

**App design and meaning:** Pink, green, and blue, commonly associated with attraction to women, nonbinary people, and men.

**Learn/connect:** [Community center's guide](https://bradburysullivancenter.org/education-advocacy/pride-flags/); [pflag Canada](https://pflagcanada.ca/) for broader support.

### 17. Abrosexual (`abrosexual`)

**Represents:** A sexual orientation that changes over time. This is distinct from genderfluidity.

**App design and meaning:** Green, light green, white, light pink, and darker pink. The design represents a fluid orientation; this guide does not claim a universally agreed meaning for each individual stripe.

**Learn/connect:** [Community center's guide](https://bradburysullivancenter.org/education-advocacy/pride-flags/); [pflag Canada](https://pflagcanada.ca/) for broader support.

### 18. Neutrois (`neutrois`)

**Represents:** A neutral or null gender within nonbinary experiences. Some people also identify as agender; others distinguish the labels.

**App design and meaning:** White, green, and black. Common explanations associate white with neutrality, green with being outside binary male/female categories, and black with genderlessness. Individual experiences differ.

**Learn/connect:** [Community-written identity explanation](https://lgbtqia.wiki/wiki/Neutrois); [pflag Canada](https://pflagcanada.ca/) for broader support.

### 19. Androgyne (`androgyne`)

**Represents:** People who identify with a combination of masculine and feminine gender experiences. Gender identity is not inferred from someone's clothing or appearance.

**App design and meaning:** Three **vertical** stripes: pink, purple, and blue. The design is associated with femininity, a blend of feminine/masculine experiences, and masculinity.

**Learn/connect:** [Secondary flag overview](https://globalio.app/identity/pride-and-lgbtq/); [pflag Canada](https://pflagcanada.ca/) for broader support.

### 20. Demisexual (`demisexual`)

**Represents:** People who experience sexual attraction only after an emotional bond develops. A bond does not guarantee attraction.

**App design and meaning:** A black triangle at the left, broad white and grey fields, and a narrow purple stripe. It draws on asexual flag symbolism: asexuality, sexuality, grey/demisexual experiences, and community.

**Learn/connect:** [AVEN](https://www.asexuality.org/); [UBC guide](https://equity.ubc.ca/pride-flags/).

### 21. Demiromantic (`demiromantic`)

**Represents:** People who experience romantic attraction only after an emotional bond develops. This is distinct from demisexuality.

**App design and meaning:** A black left triangle, broad white and grey fields, and a narrow green stripe. It adapts the demisexual layout using aromantic-spectrum colours rather than purple.

**Learn/connect:** [AUREA](https://www.aromanticism.org/); [UBC guide](https://equity.ubc.ca/pride-flags/).

### 22. Aroace (`aroace`)

**Represents:** People who identify with both the aromantic and asexual spectrums, including those who experience this as a combined identity.

**App design and meaning:** The sunset-style orange, yellow, white, light-blue, and dark-blue design. It gives a combined aroace identity its own symbol rather than simply placing two separate flags together. This guide does not assign unverified individual-stripe meanings.

**Learn/connect:** [AUREA](https://www.aromanticism.org/); [AVEN](https://www.asexuality.org/); [community center's guide](https://bradburysullivancenter.org/education-advocacy/pride-flags/).

### 23. Bigender (`bigender`)

**Represents:** People whose identity includes two genders, simultaneously or at different times. Those genders need not be exclusively man and woman.

**App design and meaning:** The seven-stripe pink, light pink, lavender, white, lavender, light blue, and darker blue variant. **Multiple bigender flag designs exist.** This is one version, not a claim that the community has one official flag or universally agreed stripe meanings.

**Learn/connect:** [Secondary flag overview](https://globalio.app/identity/pride-and-lgbtq/); [pflag Canada](https://pflagcanada.ca/) for broader support.

### 24. Two-Spirit (`twoSpirit`)

**Represents:** Some Indigenous people use Two-Spirit to describe their gender, sexuality, spirituality, or community roles. Meanings and traditions vary by person and Nation; it is not a label for non-Indigenous people.

**App design:** A rainbow flag with two feathers, using [Yellow Dog Man Studios' Two-Spirit artwork](https://github.com/Yellow-Dog-Man/PrideFlags), created by ChromaShiba and released under [CC0](https://creativecommons.org/publicdomain/zero/1.0/). It is displayed in the app's shared flag frame. Multiple designs exist; this is not a claim of one universally official Two-Spirit flag.

**Learn/connect:** [The Canadian Encyclopedia: Two-Spirit](https://www.thecanadianencyclopedia.ca/en/article/two-spirit).

### 25. Demigender (`demigender`)

**Represents:** People who experience a partial connection to a gender.

**App design:** Seven mirrored grey, pale yellow, and white stripes. This is one umbrella design; individual experiences and flag variants differ.

**Learn/connect:** [Demigender flag overview](https://queerintheworld.com/demigender-pride-flag/).

## Community resources in the app

In every mode, Results has a **Community & accessibility resources** link beside the direct Alcohol Support destination. The same page offers **LGBTQIA+** and **Disability & accessibility** categories, using the searched country, province/state, and city without another dropdown. Community retains its palette, Pride frames, all 25 flags, and Pip-Pip's portal; its Back button uses a rainbow crescent moon. Support access never depends on the colour theme.

Disability coverage includes Canada disability benefits, the ADA National Network (US), Scope (England/Wales), People with Disability Australia, and the International Disability Alliance. No provincial/local disability directory is bundled yet. Missing coverage is stated explicitly; links are informational, not personal legal/medical advice or emergency services.

Results lets you tap Pip-Pip's magnifying glass or "Brewing Basics and Beyond!" speech bubble to open a floating guide. Ten brewing steps lead into 101 dated, source-backed industry/history entries and public-domain quotes; Next cycles through them while the step counter stays at 10. Prev returns through facts or brewing steps, and Done closes at any time. Community retains rainbow sheet/button/icon frames and Pip-Pip's portal and varied speaker gestures; reduced motion disables gestures. The Results background is blocked while the sheet is open, and the guide is never nested inside a resource link. This is generic educational content, not a claim about a particular brewery's production methods or a drinking recommendation.

Initial verified national coverage is Canada (pflag Canada), the United States (PFLAG), the United Kingdom (Stonewall), and Australia (QLife). Provincial/state entries cover Alberta (Skipping Stone), British Columbia (QMUNITY), Ontario (Rainbow Health Ontario), and New South Wales (ACON). Centre for Sexuality is labelled specifically for Calgary. International/online entries are ILGA World, AVEN, and AUREA.

Matching does not imply complete coverage. A missing entry produces an explicit message and retains international resources; it does not imply that services do not exist. With a country but no region/city, available subnational entries are shown with their geographic labels. Website failures show the URL for manual opening. Alcohol Support remains a separate, neutral destination with its existing national/international coverage.

## Maintenance

When a rendered flag changes, update its design description here. Do not silently replace a variant while leaving its old explanation or accessibility label. Recheck external links before release; community websites and preferred terminology can change.
