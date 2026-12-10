// Plain-language text for each microbe, keyed by MAG id (see communities/_template/narratives.js).
// Facts about where each microbe was found come from site_data.js: 9 seawater-line samples
// (5-9 September 2025; the re-run library counted once), 2 tap-water samples, and the regional
// comparison with the QEI sea-water and ice samples (none of the 14 detected there).
// Gene facts come from each genome's annotation (profiles in ~/qei_inputs/profiles).
window.NARRATIVES = {
  "binette_215": {
    "cardFact": "It carries four different tools for breaking down DMSP, the chemical behind the smell of the sea.",
    "eco": "The Amundsen pumps sea water on board through a pipe that takes it in about 7 metres below the surface. From 5 to 9 September 2025 we filtered that water at 9 stops in the Queen Elizabeth Islands. This microbe was in 7 of the 9. The most was on 8 September: about 2.7 million of its cells in a litre of water. It was not in the hot-water or drinking-water taps, and not in any sea-water or ice sample collected outside the ship on the same trip. So it probably lives inside the ship's seawater pipe, in the slimy film on its walls, and not out in the open sea.",
    "ecoMore": [
      [
        "Where exactly did we find it?",
        "In 7 of the 9 water samples from the ship's seawater line (5 to 9 September 2025). Not in the hot or drinking water taps, and not in sea water or ice collected from outside the ship."
      ],
      [
        "Why would bacteria live in a pipe?",
        "Sea water rushes through the pipe all day, bringing a steady supply of food. Bacteria that can stick to the walls build a slimy layer called a biofilm. They get the food without being washed away. Every ship, water pipe and dock has biofilms like this."
      ],
      [
        "How do we know it is a new species?",
        "Its genome is almost complete. No genome in the world's reference collections shares even 85% of its DNA letters. Two genomes need about 95% or more to count as the same species."
      ]
    ],
    "fn": "It eats small molecules that leak out of algae and other sea life: DMSP, the fishy-smelling methylamines, taurine and choline. It can also break open ring-shaped molecules. It stores extra food as tiny beads of natural plastic.",
    "fnMore": [
      [
        "DMSP (dmdA, dddL, dddP, dddQ)",
        "Algae make DMSP to cope with salt and cold. When they leak or die, bacteria eat it. Some of the tools cut it so that DMS gas is released, which gives the sea its smell. This genome has four different DMSP tools."
      ],
      [
        "Methylamines (trimethylamine monooxygenase and dehydrogenase)",
        "Trimethylamine is what makes old fish smell fishy. This microbe can use it for food and energy."
      ],
      [
        "Choline to glycine betaine (choline dehydrogenase)",
        "It turns choline into glycine betaine, a molecule that balances the salt outside the cell."
      ],
      [
        "Plastic beads (PHB)",
        "Polyhydroxybutyrate is a natural plastic. The cell stores food in it, like a squirrel storing nuts."
      ]
    ]
  },
  "comebin_031": {
    "cardFact": "When oxygen runs short, it can breathe nitrate instead, like a diver switching to a spare tank.",
    "eco": "The Amundsen pumps sea water on board through a pipe that takes it in about 7 metres below the surface. From 5 to 9 September 2025 we filtered that water at 9 stops in the Queen Elizabeth Islands. This microbe was in 7 of the 9. The most was on 9 September: about 3 million of its cells in a litre of water. It was not in the hot-water or drinking-water taps, and not in any sea-water or ice sample collected outside the ship on the same trip. So it probably lives inside the ship's seawater pipe, in the slimy film on its walls, and not out in the open sea.",
    "ecoMore": [
      [
        "Where exactly did we find it?",
        "In 7 of the 9 water samples from the ship's seawater line (5 to 9 September 2025). Not in the hot or drinking water taps, and not in sea water or ice collected from outside the ship."
      ],
      [
        "Why would bacteria live in a pipe?",
        "Sea water rushes through the pipe all day, bringing a steady supply of food. Bacteria that can stick to the walls build a slimy layer called a biofilm. They get the food without being washed away. Every ship, water pipe and dock has biofilms like this."
      ],
      [
        "How is it related to known bacteria?",
        "Its 16S gene, the barcode gene scientists use to sort bacteria, is a 99.9% match to a group of sea bacteria known only by a code (NAC11-7), not by a Latin name. Its whole genome is a new species: no reference genome shares even 85% of its DNA letters."
      ]
    ],
    "fn": "It swims with a tail and eats amino acids, taurine, methylamines and ring-shaped molecules. It makes its own salt-balancing molecule, ectoine, and has most of the genes for making vitamin B12.",
    "fnMore": [
      [
        "Breathing nitrate (narGHI)",
        "Most of the time it breathes oxygen. When oxygen runs low, as it can inside a slimy film, these enzymes let it use nitrate instead."
      ],
      [
        "Ectoine (ectC)",
        "A small molecule the cell makes to balance the salt outside, so it does not shrivel."
      ],
      [
        "Cold-shock proteins (cspA)",
        "Four small proteins that keep the cell's genetic messages from tangling in the cold."
      ],
      [
        "Vitamin B12 (cob genes)",
        "Many sea microbes need B12 but cannot make it. This one has most of the genes to make its own."
      ]
    ]
  },
  "binette_627": {
    "cardFact": "Its closest well-studied relatives hunt other bacteria, holding on and feeding from the outside.",
    "eco": "The Amundsen pumps sea water on board through a pipe that takes it in about 7 metres below the surface. From 5 to 9 September 2025 we filtered that water at 9 stops in the Queen Elizabeth Islands. This microbe was in 8 of the 9. The most was on 7 September: about 6 million of its cells in a litre of water. It was not in the hot-water or drinking-water taps, and not in any sea-water or ice sample collected outside the ship on the same trip. So it probably lives inside the ship's seawater pipe, in the slimy film on its walls, and not out in the open sea.",
    "ecoMore": [
      [
        "Where exactly did we find it?",
        "In 8 of the 9 water samples from the ship's seawater line (5 to 9 September 2025). Not in the hot or drinking water taps, and not in sea water or ice collected from outside the ship."
      ],
      [
        "Why would bacteria live in a pipe?",
        "Sea water rushes through the pipe all day, bringing a steady supply of food. Bacteria that can stick to the walls build a slimy layer called a biofilm. They get the food without being washed away. Every ship, water pipe and dock has biofilms like this."
      ],
      [
        "How do we know it is a new species?",
        "Its genome is almost complete. No genome in the world's reference collections shares even 85% of its DNA letters. Two genomes need about 95% or more to count as the same species."
      ]
    ],
    "fn": "Its genome is complete but small, with very few 'doors' for taking food from the water. It has grappling-hook hairs (pili) and a tail. Relatives in the same group use the same kit to grab other bacteria and feed on them. We do not know yet whether this one hunts.",
    "fnMore": [
      [
        "Few doors (transporters)",
        "It has about 16 transporter genes. Other bacteria in the same water have 100 to 250. A hunter that feeds from its prey does not need many doors to the open water."
      ],
      [
        "Grappling hooks (Tad/Flp pili, PilT)",
        "Hair-like pili that can reach out, stick and pull back. They are used to grab surfaces, or other cells."
      ],
      [
        "Is it really a hunter?",
        "Not proven. Its relative Micavibrio feeds on other bacteria from the outside. But this genome can still make most of its own amino acids, which a strict hunter may not need. Only growing it in the lab could tell."
      ],
      [
        "Type IV secretion (virD4, dot genes)",
        "A tiny syringe-like machine that can push proteins or DNA into other cells."
      ]
    ]
  },
  "metabat_1077": {
    "cardFact": "It has more than 70 enzymes for cutting up the sugars of seaweed and algae.",
    "eco": "The Amundsen pumps sea water on board through a pipe that takes it in about 7 metres below the surface. From 5 to 9 September 2025 we filtered that water at 9 stops in the Queen Elizabeth Islands. This microbe was in 8 of the 9, and it was one of the most common. On 9 September there were about 20 million of its cells in a litre of water. It was not in the hot-water or drinking-water taps, and not in any sea-water or ice sample collected outside the ship on the same trip. So it probably lives inside the ship's seawater pipe, in the slimy film on its walls, and not out in the open sea.",
    "ecoMore": [
      [
        "Where exactly did we find it?",
        "In 8 of the 9 water samples from the ship's seawater line (5 to 9 September 2025). Not in the hot or drinking water taps, and not in sea water or ice collected from outside the ship."
      ],
      [
        "Why would bacteria live in a pipe?",
        "Sea water rushes through the pipe all day, bringing a steady supply of food. Bacteria that can stick to the walls build a slimy layer called a biofilm. They get the food without being washed away. Every ship, water pipe and dock has biofilms like this."
      ],
      [
        "How do we know it is a new species?",
        "Its genome is almost complete. No genome in the world's reference collections shares even 85% of its DNA letters. Two genomes need about 95% or more to count as the same species."
      ]
    ],
    "fn": "It feeds on the sugars of seaweed and algae, and on proteins. It glides along surfaces instead of swimming. It cannot make vitamin B12 and has to get it from its neighbours.",
    "fnMore": [
      [
        "Alginate lyases (PL6, PL7, PL17)",
        "Alginate is the slippery sugar in kelp and other brown seaweeds. This microbe has 10 enzymes for cutting it, plus 7 more sugar-cutting lyases."
      ],
      [
        "Sulfatases and fucosidases",
        "Seaweed slime is full of sugars with sulfate tags and fucose sugars. These enzymes snip them off so the rest can be eaten."
      ],
      [
        "Gliding (gld genes, T9SS)",
        "Instead of a tail, it slides along surfaces. The same machine sends its sugar-cutting enzymes out to the cell surface."
      ],
      [
        "Vitamin B12",
        "Two of its enzymes need B12, but it has no genes to make it. It takes B12 made by other microbes."
      ]
    ]
  },
  "comebin_2536": {
    "cardFact": "It can cut both kelp sugar (alginate) and laminarin, the sugar that diatoms store.",
    "eco": "The Amundsen pumps sea water on board through a pipe that takes it in about 7 metres below the surface. From 5 to 9 September 2025 we filtered that water at 9 stops in the Queen Elizabeth Islands. This microbe was in 7 of the 9. The most was on 8 September: about 6 million of its cells in a litre of water. It was not in the hot-water or drinking-water taps, and not in any sea-water or ice sample collected outside the ship on the same trip. So it probably lives inside the ship's seawater pipe, in the slimy film on its walls, and not out in the open sea.",
    "ecoMore": [
      [
        "Where exactly did we find it?",
        "In 7 of the 9 water samples from the ship's seawater line (5 to 9 September 2025). Not in the hot or drinking water taps, and not in sea water or ice collected from outside the ship."
      ],
      [
        "Why would bacteria live in a pipe?",
        "Sea water rushes through the pipe all day, bringing a steady supply of food. Bacteria that can stick to the walls build a slimy layer called a biofilm. They get the food without being washed away. Every ship, water pipe and dock has biofilms like this."
      ],
      [
        "How do we know it is a new species?",
        "Its genome is complete. Its closest known relative, another Polaribacter, shares only about 83% of its DNA letters. Two genomes need about 95% or more to count as the same species."
      ]
    ],
    "fn": "It eats the sugars of seaweed and algae and also a lot of protein. It glides along surfaces. Like many of its neighbours, it needs vitamin B12 made by other microbes.",
    "fnMore": [
      [
        "Sugar scissors (PL6, PL7, GH16, GH17, GH30)",
        "Enzymes for alginate, the sugar in brown seaweed, and for laminarin, the food that diatoms (tiny algae in glass shells) store."
      ],
      [
        "Protein scissors (peptidases)",
        "More than 100 genes for enzymes that cut up proteins."
      ],
      [
        "Gliding (gld genes)",
        "It moves by sliding along surfaces, with no tail."
      ]
    ]
  },
  "binette_538": {
    "cardFact": "Unlike its two Polaribacter cousins on the ship, it can use nitrate as food.",
    "eco": "The Amundsen pumps sea water on board through a pipe that takes it in about 7 metres below the surface. From 5 to 9 September 2025 we filtered that water at 9 stops in the Queen Elizabeth Islands. This microbe was in 7 of the 9. On 8 and 9 September it was steady at about 7 million cells in a litre of water. It was not in the hot-water or drinking-water taps, and not in any sea-water or ice sample collected outside the ship on the same trip. So it probably lives inside the ship's seawater pipe, in the slimy film on its walls, and not out in the open sea.",
    "ecoMore": [
      [
        "Where exactly did we find it?",
        "In 7 of the 9 water samples from the ship's seawater line (5 to 9 September 2025). Not in the hot or drinking water taps, and not in sea water or ice collected from outside the ship."
      ],
      [
        "Why would bacteria live in a pipe?",
        "Sea water rushes through the pipe all day, bringing a steady supply of food. Bacteria that can stick to the walls build a slimy layer called a biofilm. They get the food without being washed away. Every ship, water pipe and dock has biofilms like this."
      ],
      [
        "How do we know it is a new species?",
        "Its genome is almost complete. No genome in the world's reference collections shares even 85% of its DNA letters. Two genomes need about 95% or more to count as the same species."
      ]
    ],
    "fn": "It eats kelp sugar and the sugar that diatoms store, and it glides along surfaces. It can take in nitrate and turn it into the nitrogen it needs to build proteins.",
    "fnMore": [
      [
        "Nitrate as food (nitrate and nitrite reductases)",
        "Every cell needs nitrogen. This microbe can take in nitrate from the water and turn it into ammonium, a building block for proteins. The two other Polaribacter on this site lack these genes."
      ],
      [
        "Alginate lyases",
        "Ten genes for cutting alginate, the slippery sugar of kelp."
      ],
      [
        "Glycogen",
        "It stores extra sugar as glycogen, the same storage sugar our livers use."
      ]
    ]
  },
  "binette_145": {
    "cardFact": "It carries pumps that throw out mercury, cadmium and arsenic.",
    "eco": "The Amundsen pumps sea water on board through a pipe that takes it in about 7 metres below the surface. From 5 to 9 September 2025 we filtered that water at 9 stops in the Queen Elizabeth Islands. This microbe was in 7 of the 9. The most was on 9 September: about 3 million of its cells in a litre of water. It was not in the hot-water or drinking-water taps, and not in any sea-water or ice sample collected outside the ship on the same trip. So it probably lives inside the ship's seawater pipe, in the slimy film on its walls, and not out in the open sea.",
    "ecoMore": [
      [
        "Where exactly did we find it?",
        "In 7 of the 9 water samples from the ship's seawater line (5 to 9 September 2025). Not in the hot or drinking water taps, and not in sea water or ice collected from outside the ship."
      ],
      [
        "Why would bacteria live in a pipe?",
        "Sea water rushes through the pipe all day, bringing a steady supply of food. Bacteria that can stick to the walls build a slimy layer called a biofilm. They get the food without being washed away. Every ship, water pipe and dock has biofilms like this."
      ],
      [
        "How new is it?",
        "Very new. No bacterium on its branch of the tree of life has a Latin name yet, not even its genus. No reference genome shares even 85% of its DNA letters."
      ]
    ],
    "fn": "It covers its outside with more than two dozen proteins it sends out to the cell surface, as if it were built to cling to things. It has almost no enzymes for sugars, so it may live on proteins. It glides along surfaces.",
    "fnMore": [
      [
        "Metal pumps (mer, cad, ars genes)",
        "Pumps and enzymes that get rid of mercury, cadmium and arsenic, metals that poison most cells."
      ],
      [
        "Surface proteins (PKD domains, T9SS)",
        "About 28 proteins tagged to go to the outside of the cell, where they may help it stick to surfaces or catch food."
      ],
      [
        "What does it eat?",
        "We are not sure. It has few sugar enzymes and about 50 protein-cutting genes, so proteins are a good guess."
      ]
    ]
  },
  "metabat_5425": {
    "cardFact": "It carries Cas9, the DNA-cutting tool that scientists borrowed from bacteria for gene editing.",
    "eco": "The Amundsen pumps sea water on board through a pipe that takes it in about 7 metres below the surface. From 5 to 9 September 2025 we filtered that water at 9 stops in the Queen Elizabeth Islands. This microbe was in 8 of the 9. The most was on 9 September: about 14 million of its cells in a litre of water. It was not in the hot-water or drinking-water taps, and not in any sea-water or ice sample collected outside the ship on the same trip. So it probably lives inside the ship's seawater pipe, in the slimy film on its walls, and not out in the open sea.",
    "ecoMore": [
      [
        "Where exactly did we find it?",
        "In 8 of the 9 water samples from the ship's seawater line (5 to 9 September 2025). Not in the hot or drinking water taps, and not in sea water or ice collected from outside the ship."
      ],
      [
        "Why would bacteria live in a pipe?",
        "Sea water rushes through the pipe all day, bringing a steady supply of food. Bacteria that can stick to the walls build a slimy layer called a biofilm. They get the food without being washed away. Every ship, water pipe and dock has biofilms like this."
      ],
      [
        "How do we know it is a new species?",
        "Its genome is almost complete. No genome in the world's reference collections shares even 85% of its DNA letters. Two genomes need about 95% or more to count as the same species."
      ]
    ],
    "fn": "It eats proteins more than sugars. It makes its own vitamin B1 and orange-pink pigments. It can turn nitrous oxide, a greenhouse gas, into harmless nitrogen gas.",
    "fnMore": [
      [
        "CRISPR-Cas9",
        "Bacteria keep pieces of DNA from viruses that attacked them. Cas9 uses those pieces as a 'wanted poster' to find and cut the virus if it comes back. Scientists borrowed it to edit genes."
      ],
      [
        "Nitrous oxide (nosZ)",
        "Nitrous oxide is a strong greenhouse gas. The NosZ enzyme turns it into nitrogen gas, the main gas in the air."
      ],
      [
        "Vitamin B1 (thi genes)",
        "It has every gene needed to make thiamine (vitamin B1)."
      ],
      [
        "Pigments (carotenoids)",
        "Genes for carotenoids, the orange and pink pigments also found in carrots and shrimp."
      ]
    ]
  },
  "metabat_1886": {
    "cardFact": "Its DNA is 9.2 million letters long, more than ten times longer than the tiniest bacteria in the same water.",
    "eco": "The Amundsen pumps sea water on board through a pipe that takes it in about 7 metres below the surface. From 5 to 9 September 2025 we filtered that water at 9 stops in the Queen Elizabeth Islands. This microbe was in 8 of the 9. On 8 September it made up about 5 of every 100 DNA letters we read from the water: about 17 million of its cells in a litre. It was not in the hot-water or drinking-water taps, and not in any sea-water or ice sample collected outside the ship on the same trip. So it probably lives inside the ship's seawater pipe, in the slimy film on its walls, and not out in the open sea.",
    "ecoMore": [
      [
        "Where exactly did we find it?",
        "In 8 of the 9 water samples from the ship's seawater line (5 to 9 September 2025). Not in the hot or drinking water taps, and not in sea water or ice collected from outside the ship."
      ],
      [
        "Why would bacteria live in a pipe?",
        "Sea water rushes through the pipe all day, bringing a steady supply of food. Bacteria that can stick to the walls build a slimy layer called a biofilm. They get the food without being washed away. Every ship, water pipe and dock has biofilms like this."
      ],
      [
        "How do we know it is a new species?",
        "Its genome is almost complete. No genome in the world's reference collections shares even 85% of its DNA letters. Two genomes need about 95% or more to count as the same species."
      ]
    ],
    "fn": "It has one of the biggest sugar toolkits on the ship: about 170 enzymes for building and cutting sugars, including kelp sugar. It glides along surfaces. It can use hydrogen gas and can turn nitrous oxide into harmless nitrogen gas.",
    "fnMore": [
      [
        "Sugar toolkit (CAZymes)",
        "About 170 sugar enzymes, including alginate lyases for kelp and GH16 enzymes for laminarin, agar and carrageenan."
      ],
      [
        "Nitrous oxide (nosZ)",
        "Turns nitrous oxide, a greenhouse gas, into nitrogen gas."
      ],
      [
        "Hydrogen (NiFe hydrogenase)",
        "An enzyme that can take energy from hydrogen gas."
      ],
      [
        "CRISPR (type I)",
        "A defence system that remembers viruses and cuts them if they come back."
      ]
    ]
  },
  "metabat_1075": {
    "cardFact": "Two of its proteins carry a part that, in other microbes, grabs onto ice.",
    "eco": "The Amundsen pumps sea water on board through a pipe that takes it in about 7 metres below the surface. From 5 to 9 September 2025 we filtered that water at 9 stops in the Queen Elizabeth Islands. This microbe was in 8 of the 9. The most was on 8 September: about 18 million of its cells in a litre of water. It was not in the hot-water or drinking-water taps, and not in any sea-water or ice sample collected outside the ship on the same trip. So it probably lives inside the ship's seawater pipe, in the slimy film on its walls, and not out in the open sea.",
    "ecoMore": [
      [
        "Where exactly did we find it?",
        "In 8 of the 9 water samples from the ship's seawater line (5 to 9 September 2025). Not in the hot or drinking water taps, and not in sea water or ice collected from outside the ship."
      ],
      [
        "Why would bacteria live in a pipe?",
        "Sea water rushes through the pipe all day, bringing a steady supply of food. Bacteria that can stick to the walls build a slimy layer called a biofilm. They get the food without being washed away. Every ship, water pipe and dock has biofilms like this."
      ],
      [
        "How do we know it is a new species?",
        "Its genome is almost complete. No genome in the world's reference collections shares even 85% of its DNA letters. Two genomes need about 95% or more to count as the same species."
      ]
    ],
    "fn": "It has more than 140 sugar enzymes, including ones for kelp sugar and for chitin, the stuff of crab and shrimp shells. It glides along surfaces and makes its own biotin (vitamin B7). It carries Cas9 to fight viruses.",
    "fnMore": [
      [
        "Ice-binding part (DUF3494)",
        "In sea-ice microbes, proteins with this part stick to ice crystals. Here it may help the cell cope with freezing water. This has not been tested."
      ],
      [
        "Chitin (GH18)",
        "Chitin is the tough sugar in the shells of crabs, shrimp and tiny copepods. GH18 enzymes cut it."
      ],
      [
        "CRISPR-Cas9",
        "A defence system that remembers viruses and cuts their DNA if they come back."
      ],
      [
        "Biotin (bio genes)",
        "It has every gene needed to make biotin (vitamin B7)."
      ]
    ]
  },
  "comebin_480": {
    "cardFact": "It has three doors for taking in vitamin B12, which it cannot make itself.",
    "eco": "The Amundsen pumps sea water on board through a pipe that takes it in about 7 metres below the surface. From 5 to 9 September 2025 we filtered that water at 9 stops in the Queen Elizabeth Islands. This microbe was in 7 of the 9. The most was on 8 September: about 2 million of its cells in a litre of water. It was not in the hot-water or drinking-water taps, and not in any sea-water or ice sample collected outside the ship on the same trip. So it probably lives inside the ship's seawater pipe, in the slimy film on its walls, and not out in the open sea.",
    "ecoMore": [
      [
        "Where exactly did we find it?",
        "In 7 of the 9 water samples from the ship's seawater line (5 to 9 September 2025). Not in the hot or drinking water taps, and not in sea water or ice collected from outside the ship."
      ],
      [
        "Why would bacteria live in a pipe?",
        "Sea water rushes through the pipe all day, bringing a steady supply of food. Bacteria that can stick to the walls build a slimy layer called a biofilm. They get the food without being washed away. Every ship, water pipe and dock has biofilms like this."
      ],
      [
        "How new is it?",
        "Very new. It does not fit any genus at all, not even one with a code name. No reference genome shares even 85% of its DNA letters."
      ]
    ],
    "fn": "It eats sugars, but not kelp sugar. It glides along surfaces. It relies on other microbes for vitamin B12 and other vitamins.",
    "fnMore": [
      [
        "B12 doors (btuB)",
        "Three copies of a door protein that pulls vitamin B12 into the cell."
      ],
      [
        "Sugar enzymes (GH42, GH16)",
        "Enzymes for galactose-containing sugars and for laminarin, but no alginate enzymes."
      ],
      [
        "Gliding (gld genes)",
        "It moves by sliding along surfaces, with no tail."
      ]
    ]
  },
  "binette_108": {
    "cardFact": "It is a tiny bacterium with only about 1 million letters of DNA, and it probably rides on a bigger cell.",
    "eco": "The Amundsen pumps sea water on board through a pipe that takes it in about 7 metres below the surface. From 5 to 9 September 2025 we filtered that water at 9 stops in the Queen Elizabeth Islands. This microbe was in 6 of the 9. The most was on 9 September: about 2.6 million of its cells in a litre of water. It was not in the hot-water or drinking-water taps, and not in any sea-water or ice sample collected outside the ship on the same trip. So it probably lives inside the ship's seawater pipe, in the slimy film on its walls, and not out in the open sea.",
    "ecoMore": [
      [
        "Where exactly did we find it?",
        "In 6 of the 9 water samples from the ship's seawater line (5 to 9 September 2025). Not in the hot or drinking water taps, and not in sea water or ice collected from outside the ship."
      ],
      [
        "Why is it so small?",
        "It belongs to a big group of very small bacteria (Patescibacteria, sometimes called CPR). Their genomes are tiny because they have thrown away the genes for making many of their own building blocks. They borrow them from a bigger cell instead, which they hold onto."
      ],
      [
        "How do we know it is a new species?",
        "Its genome is almost complete. No genome in the world's reference collections shares even 85% of its DNA letters. Two genomes need about 95% or more to count as the same species."
      ]
    ],
    "fn": "It has very few of the genes a cell needs to live on its own. It probably holds onto a bigger cell with hair-like pili and borrows what it needs. One piece of its DNA carries genes for an oxygen-breathing enzyme and a tail protein, which is a puzzle for a bacterium like this.",
    "fnMore": [
      [
        "Pili (pilC)",
        "Hair-like threads that can stick to another cell and hold on."
      ],
      [
        "The puzzle piece",
        "One 18,000-letter piece of its DNA carries an oxygen-using enzyme (cbb3 oxidase), a nitrite reductase and a flagellin-like protein. Its tiny relatives usually lack these. Scientists would want to check whether the piece really belongs to it."
      ],
      [
        "Starch enzymes (amylase, glucoamylase)",
        "Enzymes that cut starch-like sugars, maybe borrowed from its host's stores."
      ]
    ]
  },
  "lorbin_276": {
    "cardFact": "It cannot make its own building blocks, so it borrows them from a partner cell.",
    "eco": "The Amundsen pumps sea water on board through a pipe that takes it in about 7 metres below the surface. From 5 to 9 September 2025 we filtered that water at 9 stops in the Queen Elizabeth Islands. This microbe was in 7 of the 9. The most was on 7 September: about 6 million of its cells in a litre of water. It was not in the hot-water or drinking-water taps, and not in any sea-water or ice sample collected outside the ship on the same trip. So it probably lives inside the ship's seawater pipe, in the slimy film on its walls, and not out in the open sea.",
    "ecoMore": [
      [
        "Where exactly did we find it?",
        "In 7 of the 9 water samples from the ship's seawater line (5 to 9 September 2025). Not in the hot or drinking water taps, and not in sea water or ice collected from outside the ship."
      ],
      [
        "Why is it so small?",
        "It belongs to a big group of very small bacteria (Patescibacteria, sometimes called CPR). Their genomes are tiny because they have thrown away the genes for making many of their own building blocks. They borrow them from a bigger cell instead, which they hold onto."
      ],
      [
        "How do we know it is a new species?",
        "Its genome is almost complete. No genome in the world's reference collections shares even 85% of its DNA letters. Two genomes need about 95% or more to count as the same species."
      ]
    ],
    "fn": "Its genome is only 0.87 million letters long. It cannot make amino acids and does not run the energy cycle most cells use. It probably holds onto a partner cell with hair-like pili, and it can take in loose DNA.",
    "fnMore": [
      [
        "No energy cycle (TCA)",
        "Most cells burn food in a cycle of reactions called the TCA cycle. This genome has almost none of it."
      ],
      [
        "Pili and DNA uptake (pilA, pilB, pilT, comEC)",
        "Pili can stick to another cell and pull back. Many bacteria use the same machine to pull loose DNA into the cell."
      ],
      [
        "Cold-shock proteins (cspA)",
        "Three small proteins that help it work in cold water."
      ]
    ]
  },
  "semibin_151": {
    "cardFact": "Its whole genome is only 0.68 million letters long, the smallest of all the microbes on this site.",
    "eco": "The Amundsen pumps sea water on board through a pipe that takes it in about 7 metres below the surface. From 5 to 9 September 2025 we filtered that water at 9 stops in the Queen Elizabeth Islands. This microbe was in 6 of the 9, all between 7 and 9 September. The most was on 9 September: about 5.5 million of its cells in a litre of water. It was not in the hot-water or drinking-water taps, and not in any sea-water or ice sample collected outside the ship on the same trip. So it probably lives inside the ship's seawater pipe, in the slimy film on its walls, and not out in the open sea.",
    "ecoMore": [
      [
        "Where exactly did we find it?",
        "In 6 of the 9 water samples from the ship's seawater line (5 to 9 September 2025). Not in the hot or drinking water taps, and not in sea water or ice collected from outside the ship."
      ],
      [
        "Why is it so small?",
        "It belongs to a big group of very small bacteria (Patescibacteria, sometimes called CPR). Their genomes are tiny because they have thrown away the genes for making many of their own building blocks. They borrow them from a bigger cell instead, which they hold onto."
      ],
      [
        "How do we know it is a new species?",
        "Its genome is almost complete. No genome in the world's reference collections shares even 85% of its DNA letters. Two genomes need about 95% or more to count as the same species."
      ]
    ],
    "fn": "It has about 750 genes. The biggest genome on this site has about 6,400. It has no enzymes for breaking down sugars and none of the usual energy cycle, so it must live off a partner cell.",
    "fnMore": [
      [
        "Only builder enzymes (glycosyltransferases)",
        "Its nine sugar enzymes all build its own cell wall. None break down food."
      ],
      [
        "Pili and DNA uptake (pilB, pilT, comEC)",
        "Hair-like pili to hold on, and the machinery to take in loose DNA."
      ],
      [
        "Three pieces",
        "Its genome came out in just 3 pieces and is about 96% complete, so it really is this small."
      ]
    ]
  }
};
window.GENERA = {};
