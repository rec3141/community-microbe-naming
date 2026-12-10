// Plain-language text for each microbe, keyed by MAG id (see communities/_template/narratives.js).
// Facts about where each microbe was found come from site_data.js: the 37 expedition samples
// (September 2025; each library counted once), with cells per litre as the page computes them
// (for ice: per litre of melted ice). Gene facts come from each genome's annotation.
// Other regions: all 709 samples mapped to the 10 genomes; the page compares 211 sea-water and
// sea-ice samples from elsewhere (178 Churchill Marine Observatory, 19 Churchill estuary, 14 with no site).
window.NARRATIVES = {
  "lorbin_007": {
    cardFact: "It lives inside old sea ice that has lasted through more than one summer.",
    eco: "Some sea ice melts every summer. Some survives, year after year, and becomes thick, old ice. This microbe lives inside the ice itself. At the Nansen Sound ice station in September 2025, the old (multi-year) ice held the most: about 31 million of its cells in a litre of melted ice. Younger ice cut from the same floe held fewer, about 4 to 8 million in a litre. Thin new ice that was just forming had only a trace. We did not find it in any of the 28 sea-water samples, including the water right under the ice. So it seems to need the ice: the tiny channels of very salty, very cold water that run through a floe.",
    ecoMore: [
      ["Where exactly did we find it?", "In all four ice cores from the Nansen Sound ice station (12 September 2025) and, in tiny amounts, in thin new ice (grease and pancake ice) farther along Nansen Sound the next day. It was not in any sea-water sample, and not in glacier ice."],
      ["Is it found anywhere else?", "We also looked for it in 211 sea-water and sea-ice samples from other places, most of them from Hudson Bay at Churchill, Manitoba, about 2,000 km to the south. It was not in any of them. So far it is known only from the Queen Elizabeth Islands."],
      ["What is it like inside sea ice?", "As sea water freezes, the salt is pushed out of the ice crystals. It collects in a maze of tiny channels and pockets filled with brine, water much saltier and colder than the sea. Ice algae and bacteria live in these channels."],
      ["How do we know it is a new species?", "Its genome is almost complete (about 99%). Its closest known relative, a genome from sea ice in the Central Arctic Ocean, shares about 94% of its DNA letters. Two genomes need about 95% or more to count as the same species."]
    ],
    fn: "It swims with a tail (a flagellum). It gets energy from small sulfur compounds and from DMSP, a chemical made by ice algae, and it can use urea for nitrogen. It carries many cold-shock proteins and pumps in salts that act like antifreeze, which helps it live in cold, salty brine.",
    fnMore: [
      ["Sulfur energy (Sox genes)", "A complete set of Sox enzymes lets it pull energy out of thiosulfate, a small sulfur compound, turning it into harmless sulfate."],
      ["DMSP (dmdA, dddP, dddD)", "Ice algae make DMSP to protect themselves from salt and cold. When they leak or die, microbes like this one eat it. Breaking DMSP down can release DMS, the gas that gives the sea its smell."],
      ["Cold-shock proteins (cspA)", "Small proteins that keep the cell's genetic messages from tangling up when it gets very cold. This genome has at least five of them."],
      ["Glycine betaine and ectoine pumps", "Pumps that bring in small molecules that balance the salt outside the cell, so the cell does not shrivel in brine."]
    ]
  },
  "lorbin_115": {
    cardFact: "It carries five genes for proteins that grab onto ice crystals.",
    eco: "This microbe lives in sea ice. At the Nansen Sound ice station in September 2025 it was in every ice core we cut: about 37 million of its cells in a litre of melted ice near the top of the young ice, 26 million near the bottom, and 18 million in the old ice. In the water right under the ice it dropped to about 1 million in a litre, and we did not find it in any other sea-water sample. It also showed up in small amounts in thin new ice farther along Nansen Sound. It glides along surfaces instead of swimming, and it carries genes for proteins that stick to ice.",
    ecoMore: [
      ["Where exactly did we find it?", "In all four ice cores from the Nansen Sound ice station (12 September 2025), in the water just under that ice, and in new grease, pancake and grey ice in Nansen Sound on 13 and 16 September. It was in 8 of our 37 samples. It was not in glacier ice."],
      ["Is it found anywhere else?", "We also looked for it in 211 sea-water and sea-ice samples from other places, most of them from Hudson Bay at Churchill, Manitoba, about 2,000 km to the south. It was not in any of them. So far it is known only from the Queen Elizabeth Islands."],
      ["What do ice-binding proteins do?", "They stick to the surface of ice crystals. That can stop the crystals from growing, or help the cell hold onto the ice. Many sea-ice microbes and algae make them."],
      ["How do we know it is the same species everywhere we found it?", "The DNA reads from the ice samples match its genome at about 98%, and those from new ice at about 95%. Two genomes need about 95% or more to count as the same species."]
    ],
    fn: "It eats starch-like sugars that algae store, and proteins. A light-catching pump in its outer layer may give it extra energy when sunlight shines through the ice. It glides instead of swimming, and it makes biotin (vitamin B7).",
    fnMore: [
      ["Ice-binding proteins (DUF3494)", "Five of its proteins carry the same ice-binding part. Some look like long sticky threads on the outside of the cell."],
      ["Proteorhodopsin", "A light-driven pump, a little like a solar panel. It uses sunlight to push charged particles out of the cell, and the cell uses that push to make energy. Its genome also has the genes to make the orange pigment the pump needs."],
      ["Sugar scissors (GH16, GH17, GH13)", "Enzymes that cut laminarin and starch-like sugars, the food that algae store, into small pieces the cell can take in."],
      ["Gliding (gld genes)", "Instead of a tail, it moves by sliding along surfaces, which suits life in the narrow channels of the ice."]
    ]
  },
  "vamb_3151": {
    cardFact: "It has tiny gas bubbles inside its cell and a light-driven pump.",
    eco: "This microbe belongs to a group that was first found in polar sea ice. We found it only in ice. In September 2025, at the Nansen Sound ice station, the old (multi-year) ice held about 59 million of its cells in a litre of melted ice, more than any other microbe on this site in any sample. Younger ice from the same floe held about 2 to 6 million in a litre. We did not find it in thin new ice, in glacier ice, or in any of the 28 sea-water samples. Its genome has genes for gas bubbles inside the cell, like the first members of its group, and a pump that catches sunlight.",
    ecoMore: [
      ["Where exactly did we find it?", "In all four ice cores from the Nansen Sound ice station (12 September 2025), and nowhere else among our 37 samples."],
      ["Is it found anywhere else?", "We also looked for it in 211 sea-water and sea-ice samples from other places, most of them from Hudson Bay at Churchill, Manitoba, about 2,000 km to the south. It was not in any of them. So far it is known only from the Queen Elizabeth Islands."],
      ["What are gas vesicles?", "Tiny hollow bubbles made of protein inside the cell. They can make a cell float. The first members of this group, found in Antarctic and Arctic sea ice, were described as full of gas bubbles."],
      ["How do we know it is a new species?", "Its genome is about 97% complete. It belongs to a group (genus) that already has a name, but its DNA is too different from the known species to be one of them. The reads from the ice match its genome at about 96 to 99%."]
    ],
    fn: "It swims with a tail, eats small molecules dissolved in the brine, and uses urea for nitrogen. A light-driven pump can give it extra energy from sunlight. It can also make most of vitamin B12 and store food as little beads of plastic-like PHB.",
    fnMore: [
      ["Xanthorhodopsin", "A light-driven pump in the cell's skin. Relatives from Arctic and Antarctic sea ice have the same kind of pump, and in them it was shown to work."],
      ["Gas vesicle genes (gvp)", "A cluster of genes for building gas bubbles inside the cell."],
      ["Carbon monoxide (cox genes)", "Enzymes that can use tiny amounts of carbon monoxide, which forms when sunlight hits dissolved material in sea water."],
      ["Many jumping genes (transposases)", "Its genome holds about 170 'jumping genes' that can copy themselves around. Its close relatives are known for this too."]
    ]
  },
  "metabat_1213": {
    cardFact: "It lives inside another cell and takes energy from its host.",
    eco: "This microbe cannot live on its own. Its genome is small, about 1.5 million letters, half the size of most other microbes on this site, because it has lost the genes to make most of its own building blocks. Instead, it lives inside another, larger cell and borrows from it. We do not yet know which cell is its host. We found it in brand-new sea ice in Nansen Sound in mid-September 2025: about 10 million of its cells in a litre of melted grey ice, and 2 to 3 million in grease and pancake ice. It was not in the older ice cores, and it was in only one sea-water sample, in Eureka Sound, in a tiny amount.",
    ecoMore: [
      ["What is new ice?", "When the sea starts to freeze in autumn, it first makes slushy grease ice, then round plates called pancake ice, then thin grey ice. These samples were taken on 13 and 16 September 2025 in Nansen Sound."],
      ["Is it found anywhere else?", "Almost nowhere. We looked in 211 sea-water and sea-ice samples from other places. It turned up only once, in a tiny trace, in a sea-water sample from another trip in September 2025."],
      ["How does it borrow energy?", "It has five pumps that pull ATP, the cell's energy currency, out of its host. It also has a needle-like machine (a type IV secretion system) that can push proteins into the host. Its relatives in the group called Rickettsiales all live inside other cells."],
      ["Is it harmful?", "We don't know its host. Some members of its wider family cause disease in people and are spread by ticks and lice. This one comes from sea ice, and its closest relatives are known only from DNA found in sea and lake water."]
    ],
    fn: "It makes very little for itself. It has no way to break down sugar from scratch, and it cannot make most amino acids or the building blocks of DNA. It takes them, and energy, from the cell it lives in. It still breathes oxygen and keeps the second half of the citric acid cycle.",
    fnMore: [
      ["ATP/ADP translocase (tlc)", "A pump that swaps the host's fresh ATP for the microbe's used ADP. It is the clearest sign of a life inside another cell."],
      ["Type IV secretion (vir genes)", "A tube that can move proteins from the microbe into its host."],
      ["A small genome", "About 1,500 genes. Free-living sea bacteria on this site have 2,000 to 6,000."]
    ]
  },
  "lorbin_003": {
    cardFact: "It eats methanol with an enzyme that needs rare-earth metals.",
    eco: "This microbe lives in the water right under the sea ice. At the Nansen Sound ice station in September 2025, the water just below the ice held about 18 million of its cells in a litre. The bottom of the ice above it held about 3 million, and thin new ice in Nansen Sound held 1 to 2 million. In open water it was rare. It makes its living on methanol, the simplest alcohol, which algae and other living things release in small amounts. Its genome is almost finished: just 5 pieces of DNA.",
    ecoMore: [
      ["Where exactly did we find it?", "In the water under the ice and the bottom of the ice at the Nansen Sound ice station (12 September), in new grease, pancake and grey ice and the water under it in Nansen Sound (13 and 16 September), and in a little open water in Eureka Sound. In all, 8 of our 37 samples. Not in the old ice or in glacier ice."],
      ["Is it found anywhere else?", "We also looked for it in 211 sea-water and sea-ice samples from other places, most of them from Hudson Bay at Churchill, Manitoba, about 2,000 km to the south. It was not in any of them. So far it is known only from the Queen Elizabeth Islands."],
      ["What are rare-earth metals doing in a microbe?", "Its enzyme for eating methanol, called XoxF, needs a rare-earth metal such as lanthanum or cerium to work. The same metals are used in phone screens and magnets."],
      ["How do we know it is a new species?", "Its genome is complete and very clean (100% complete, 0.2% contamination). It belongs to a named group, but its DNA is too different from the known species to be one of them. The reads match its genome at about 97 to 99%."]
    ],
    fn: "It eats one-carbon foods: methanol and methylamines. It turns them into energy and into the building blocks of its cell. It swims with a tail, uses urea and nitrate for nitrogen, and can make vitamin B12.",
    fnMore: [
      ["Methanol dehydrogenase (xoxF)", "Three copies of the enzyme that grabs methanol. It works with a helper molecule called PQQ, and the cell has genes to make that too."],
      ["Formaldehyde handling (fae, mch, hps)", "Eating methanol makes formaldehyde, which is toxic. Two separate pathways quickly turn it into energy or into sugar."],
      ["Vitamin B12 (cob genes)", "Most of the genes to make B12. Algae and many other living things need B12 but cannot make it."]
    ]
  },
  "lorbin_083": {
    cardFact: "It carries two different light-catching proteins and cannot swim.",
    eco: "This microbe lives at the boundary of ice and sea. In September 2025 it was most common in the water just under the ice at the Nansen Sound ice station, about 5 million of its cells in a litre, and in brand-new slushy and pancake ice in Nansen Sound, about 3 to 4 million in a litre. It cannot swim. It just drifts, and it may top up its energy with light: it carries two different light-catching proteins and the genes for orange carotene pigments. Its genome is in just 2 pieces of DNA.",
    ecoMore: [
      ["Where exactly did we find it?", "In 6 of our 37 samples, all in Nansen Sound: the water under the ice and the bottom of the ice at the ice station (12 September), new grease and pancake ice (13 September), and grey ice and the water under it (16 September). Not in the old ice or in glacier ice."],
      ["Is it found anywhere else?", "We also looked for it in 211 sea-water and sea-ice samples from other places, most of them from Hudson Bay at Churchill, Manitoba, about 2,000 km to the south. It was not in any of them. So far it is known only from the Queen Elizabeth Islands."],
      ["Who are its relatives?", "The only named member of its group was found in the dark dust holes (cryoconite) on top of a glacier in the Alps. This one lives in sea ice and the water under it."],
      ["How do we know it is the same species everywhere we found it?", "The DNA reads from each sample match its genome at about 96 to 97%. Two genomes need about 95% or more to count as the same species."]
    ],
    fn: "It eats small dissolved foods and starch-like sugars. It has two light-catching proteins: a rhodopsin and a heliorhodopsin, whose job is still a puzzle to scientists. It makes glycine betaine, a natural antifreeze, from choline.",
    fnMore: [
      ["Rhodopsin and heliorhodopsin", "Two kinds of light-catching proteins. Some rhodopsins pump charged particles to make energy, some sense light. Heliorhodopsins were discovered in 2018 and nobody knows yet exactly what they do."],
      ["Carotenoid genes", "Genes to make orange and yellow pigments, which protect against too much light and help build the light-catching proteins."],
      ["Glycine betaine (betA, betB)", "It turns choline into glycine betaine, which balances the salt and cold of the brine."]
    ]
  },
  "metabat_1066": {
    cardFact: "It has a gene for a protein that grabs ice, right next to genes for gas bubbles.",
    eco: "This microbe lives in the top of the sea and in new ice. It was most common in Nansen Sound in mid-September 2025: about 4.5 million of its cells in a litre of the water under thin grey ice, and about 3 million in a litre of melted grease and pancake ice. It was also in the green layer at 40 m and in the water under the ice at the ice station. We found it in 10 of our 37 samples, in Nansen Sound, Otto Fjord and Eureka Sound. It has a light-driven pump, a gene for a protein that sticks to ice, and it can make vitamin B12.",
    ecoMore: [
      ["Where exactly did we find it?", "In 6 of 28 sea-water samples (Nansen Sound, Otto Fjord, Eureka Sound) and in new grease, pancake and grey ice in Nansen Sound. Not in the old ice or in glacier ice."],
      ["Is it found anywhere else?", "We also looked for it in 211 sea-water and sea-ice samples from other places, most of them from Hudson Bay at Churchill, Manitoba, about 2,000 km to the south. It was not in any of them. So far it is known only from the Queen Elizabeth Islands."],
      ["What does a protein that sticks to ice do?", "It sticks to the surface of ice crystals and can stop them from growing. Its gene sits right next to genes for gas bubbles (gas vesicles), which might help the cell float up toward the ice."],
      ["How do we know it is the same species everywhere we found it?", "The DNA reads match its genome at about 98%. Two genomes need about 95% or more to count as the same species."]
    ],
    fn: "It eats small molecules such as methylamines, the source of a fishy smell. A light-driven pump gives it extra energy from sunlight. It swims with a tail and can make vitamin B12.",
    fnMore: [
      ["Xanthorhodopsin", "A light-driven pump in the cell's skin that turns sunlight into extra energy."],
      ["Methylamine dehydrogenase (mauA, mauB)", "An enzyme that strips energy from methylamine, a small nitrogen-carrying molecule released by dying sea life."],
      ["Vitamin B12 (cob genes)", "Most of the genes to make B12, a vitamin that algae need but cannot make."],
      ["Ice-binding protein", "One gene for a protein that sticks to ice crystals."]
    ]
  },
  "comebin_1303": {
    cardFact: "It has 15 enzymes that cut sulfate tags off algae sugars.",
    eco: "This microbe was in almost half of our samples: 16 of 37. It was most common in the green layer, 30 to 40 m down, where tiny algae grow best: about 6 million of its cells in a litre in Otto Fjord and about 3.5 million in Eureka Sound. It was also in every young-ice core at the Nansen Sound ice station and in new ice. It eats the sugars that algae make, and it has many enzymes to cut them up, including ones that remove the sulfate tags most microbes cannot get past. It has a big genome, about 7 million letters.",
    ecoMore: [
      ["Where exactly did we find it?", "In 10 of 28 sea-water samples, in Otto Fjord, Eureka Sound and Nansen Sound, most often at 20 to 40 m, and in the young ice, new ice and grey ice of Nansen Sound. Not in the old ice or in glacier ice."],
      ["Is it found anywhere else?", "Almost nowhere. We looked in 211 sea-water and sea-ice samples from other places. It turned up only once, in a tiny amount, in sea water from the Churchill Marine Observatory on Hudson Bay, Manitoba, about 2,000 km to the south."],
      ["What is the green layer?", "A layer of water, often 20 to 50 m down in Arctic summer, where there is still enough light and more nutrients than at the surface. Tiny algae grow best there, so their sugars are there too. Scientists call it the chlorophyll maximum."],
      ["How do we know it is the same species everywhere we found it?", "The DNA reads match its genome at about 96 to 99%. Two genomes need about 95% or more to count as the same species."]
    ],
    fn: "It eats algae sugars. It has about 140 enzymes for building and cutting sugars, and 15 sulfatases that remove sulfate tags. It glides instead of swimming. A light-driven pump may give it extra energy, and it can take energy from hydrogen sulfide too.",
    fnMore: [
      ["Sulfatases", "Algae put sulfate 'tags' on their sugars, which makes them hard to eat. Sulfatases cut the tags off. This genome has 15 of them."],
      ["Sugar scissors (CAZymes)", "Enzymes for cutting algae sugars such as fucose-rich and mannose-rich chains."],
      ["Rhodopsin and blh", "A light-catching pump, and right next to it the gene that makes its pigment from carotene."],
      ["Sulfide:quinone oxidoreductase (sqr)", "An enzyme that takes energy from hydrogen sulfide, the rotten-egg gas."]
    ]
  },
  "lorbin_136": {
    cardFact: "It cuts alginate, the slippery sugar in kelp.",
    eco: "This microbe lives near the surface. It was one of the most widespread microbes on this site, in 15 of our 37 samples, and it was most common at 2 m: about 23 million of its cells in a litre in Otto Fjord, 20 million in Nansen Sound and 14 million in Eureka Sound, in September 2025. It was also in the water under the ice and in new ice. It belongs to a group of sea bacteria known for eating the sugars made by algae and seaweed. Its genome has enzymes to cut alginate, the slippery sugar in kelp, and laminarin, the food that algae store.",
    ecoMore: [
      ["Where exactly did we find it?", "In 10 of 28 sea-water samples in all three areas, most at the surface and in the green layer, and in new ice, grey ice and young ice in Nansen Sound. Not in the old ice or in glacier ice."],
      ["Is it found anywhere else?", "Yes. We looked in 211 sea-water and sea-ice samples from other places. It turned up in 6 of 178 samples from the Churchill Marine Observatory on Hudson Bay, Manitoba, about 2,000 km to the south: in sea water and in the bottom of sea ice. There it was much rarer than in the Queen Elizabeth Islands."],
      ["What is alginate?", "A slippery, jelly-like sugar that makes up much of the cell walls of kelp and other brown seaweeds. It is also used to thicken ice cream and toothpaste."],
      ["How do we know it is the same species everywhere we found it?", "The DNA reads match its genome at about 98%. Two genomes need about 95% or more to count as the same species."]
    ],
    fn: "It eats algae and seaweed sugars, swims with a tail and uses urea for nitrogen. It also has a gene for breaking down alkanes, oil-like molecules.",
    fnMore: [
      ["Alginate lyases (PL6, PL17)", "Enzymes that cut alginate chains into small pieces."],
      ["Laminarinase (GH16)", "An enzyme that cuts laminarin, the sugar that algae store for food."],
      ["Alkane monooxygenase (alkB)", "An enzyme that starts breaking down alkanes, which are found in oil and are also made in small amounts by algae."]
    ]
  },
  "dastool-metabat_1141_sub": {
    cardFact: "It stores nitrogen for later in a protein-like chain, like a pantry.",
    eco: "This microbe lives where tiny algae grow best: the green layer of the sea. It was most common in the green layer of Nansen Sound, about 6 million of its cells in a litre, and at 20 to 30 m in Eureka Sound, about 2 million in a litre, in September 2025. Near the surface there was much less, and we did not find it in the deeper samples or in the ice cores. It eats the small molecules that algae release and can take extra energy from a sulfur compound. It also saves nitrogen for later.",
    ecoMore: [
      ["Where exactly did we find it?", "In 5 of 28 sea-water samples, from the surface to 30 m, in Nansen Sound and Eureka Sound, and a trace in grey ice in Nansen Sound. Not in the ice cores or in glacier ice."],
      ["Is it found anywhere else?", "Yes. We looked in 211 sea-water and sea-ice samples from other places. It turned up in 8 of 178 samples from the Churchill Marine Observatory on Hudson Bay, Manitoba, about 2,000 km to the south: in sea water and in the top and bottom of sea ice, always in small amounts."],
      ["How does it store nitrogen?", "It builds cyanophycin, a chain of two amino acids, when nitrogen is plentiful and breaks it down when nitrogen runs low."],
      ["How do we know it is the same species everywhere we found it?", "The DNA reads match its genome at about 96 to 98%. Two genomes need about 95% or more to count as the same species."]
    ],
    fn: "It eats small molecules that algae leave behind: urea, taurine, methylamines and DMSP. It takes extra energy from thiosulfate and carbon monoxide, can breathe when oxygen is low, and makes vitamin B12.",
    fnMore: [
      ["Cyanophycin (cphA, cphB)", "Genes to build and break down a nitrogen store."],
      ["Two urease sets", "Enzymes that split urea to get nitrogen."],
      ["Sox genes", "A complete set for taking energy from thiosulfate, a small sulfur compound."],
      ["Vitamin B12 (cob genes)", "A complete pathway to make B12."]
    ]
  }
};

// Existing genera of the five microbes that are new species in a named genus. From LPSN
// (https://lpsn.dsmz.de, read 2026-12-07); paper titles from Crossref by DOI.
window.GENERA = {
 "Nonlabens": {
  "full": "Nonlabens Lau et al. 2005",
  "etym": "Non.la'bens. L. prep. non, not; L. pres. part. labens, gliding; N.L. masc. n. Nonlabens, non-gliding",
  "gloss": "not gliding",
  "status": "validly published under the ICNP",
  "gender": "masculine",
  "type": "Nonlabens tegetincola",
  "ref": "Lau SCK, Tsoi MMY, Li X, Plakhotnikova I, Dobretsov S, Wong PK, Pawlik JR, Qian PY (2005) Nonlabens tegetincola gen. nov., sp. nov., a novel member of the family Flavobacteriaceae isolated from a microbial mat in a subtropical estuary. Int J Syst Evol Microbiol 55:2279–2283.",
  "doi": "10.1099/ijs.0.63810-0"
 },
 "Octadecabacter": {
  "full": "Octadecabacter Gosink et al. 1998",
  "etym": "Oc.ta.de.ca.bac'ter. Gr. num. oktô, the number eight; Gr. fem. n. dekas, the number ten; N.L. masc. n. bacter, rod; N.L. masc. n. Octadecabacter, an 18-carbon fatty acid-containing rod",
  "gloss": "rod with an 18-carbon fatty acid",
  "status": "validly published under the ICNP",
  "gender": "masculine",
  "type": "Octadecabacter arcticus",
  "ref": "Gosink J, Herwig R, Staley J (1997) Octadecabacter arcticus gen. nov., sp. nov., and O. antarcticus, sp. nov., nonpigmented, psychrophilic gas vacuolate bacteria from polar sea ice and water. Syst Appl Microbiol 20:356–365.",
  "doi": "10.1016/S0723-2020(97)80003-3"
 },
 "Methylotenera": {
  "full": "Methylotenera Kalyuzhnaya et al. 2006",
  "etym": "Me.thy.lo.te'ne.ra. N.L. neut. n. methylum, the methyl group radical; from French masc. n. méthyle; from French masc. n. méthylène; from Gr. neut. n. methy, wine; from Gr. fem. n. hylê, wood; N.L. neut. n. methyl, pertaining to the methyl radical; L. fem. adj. tenera, delicate; N.L. fem. n. Methylotenera, a methyl group-oxidizing delicate bacterium",
  "gloss": "delicate methyl-group eater",
  "status": "validly published under the ICNP",
  "gender": "feminine",
  "type": "Methylotenera mobilis",
  "ref": "Kalyuzhnaya MG, Bowerman S, Lara JC, Lidstrom ME, Chistoserdova L (2006) Methylotenera mobilis gen. nov., sp. nov., an obligately methylamine-utilizing bacterium within the family Methylophilaceae. Int J Syst Evol Microbiol 56:2819–2823.",
  "doi": "10.1099/ijs.0.64191-0"
 },
 "Alpinimonas": {
  "full": "Alpinimonas Schumann et al. 2012",
  "etym": "Al.pi.ni'mo.nas. L. masc. adj. alpinus, of or pertaining to the Alps, Alpine; L. fem. n. monas, a unit, monad; N.L. fem. n. Alpinimonas, an Alpine unit (bacterium), a bacterium isolated from the Alps",
  "gloss": "unit from the Alps",
  "status": "validly published under the ICNP",
  "gender": "feminine",
  "type": "Alpinimonas psychrophila",
  "ref": "Schumann P, Zhang DC, Redzic M, Margesin R (2012) Alpinimonas psychrophila gen. nov., sp. nov., an actinobacterium of the family Microbacteriaceae isolated from alpine glacier cryoconite. Int J Syst Evol Microbiol 62:2724–2730.",
  "doi": "10.1099/ijs.0.036160-0"
 },
 "Ascidiaceihabitans": {
  "full": "Ascidiaceihabitans Kim et al. 2014",
  "etym": "As.ci.di.a.ce.i.ha'bi.tans. N.L. neut. n. Ascidiacea, name of a zoological class; L. pres. part. habitans, a dweller, an inhabitant; N.L. masc. n. Ascidiaceihabitans, Ascidiacea dweller",
  "gloss": "sea-squirt dweller",
  "status": "validly published under the ICNP",
  "gender": "masculine",
  "type": "Ascidiaceihabitans donghaensis",
  "ref": "Kim YO, Park S, Nam BH, Lee C, Park JM, Kim DG, Yoon JH (2014) Ascidiaceihabitans donghaensis gen. nov., sp. nov., isolated from the golden sea squirt Halocynthia aurantium. Int J Syst Evol Microbiol 64:3970–3975.",
  "doi": "10.1099/ijs.0.066399-0"
 }
};
