// Quiz content. Edit the data below; keep the `const QUIZ =` line and the final semicolon.
// "answer" is the 0-based index of the correct choice in "choices" (0 = first).
// Answer choices are shuffled at display time, so listing the correct one first is fine.
// "topic" groups questions; students pick which topics to include.
const QUIZ = {
  "title": "Biology Final Exam Review: Chapters 27-32",
  "timeLimit": 30,
  "shuffleQuestions": true,
  "shuffleAnswers": true,
  "questions": [
    {
      "topic": "Ch. 27: Phylogenetics",
      "question": "In a phylogenetic tree, the two most closely related groups are the ones that:",
      "choices": ["Share the most recent common ancestor", "Appear closest together on the page", "Evolved earliest", "Have the most total species"],
      "answer": 0,
      "explanation": "Relatedness is read from branch points: groups sharing the most recent common ancestor (sister groups) are most closely related."
    },
    {
      "topic": "Ch. 27: Phylogenetics",
      "question": "Classification of organisms based on evolutionary relationships uses which kind of evidence to define clades?",
      "choices": ["Shared derived characteristics", "Shared ancestral characteristics only", "Similar habitats", "Similar body size"],
      "answer": 0,
      "explanation": "Clades are defined by shared derived traits that arose in a common ancestor and are passed to all its descendants."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Antonie van Leeuwenhoek is best known in microbiology for:",
      "choices": ["Being among the first to observe microbes with a microscope", "Disproving spontaneous generation", "Inventing pasteurization", "Discovering penicillin"],
      "answer": 0,
      "explanation": "Leeuwenhoek used his handmade microscopes in the 1670s to describe \"animalcules\", which were bacteria and protists."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Louis Pasteur's swan-neck flask experiment demonstrated that:",
      "choices": ["Microbes come from other microbes, not spontaneous generation", "Bacteria cause all diseases", "Viruses are smaller than bacteria", "Life arose from inorganic chemicals"],
      "answer": 0,
      "explanation": "Broth in swan-neck flasks stayed sterile until the neck was broken, showing that contamination came from airborne microbes."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "The term \"microbiota\" refers to:",
      "choices": ["The community of microorganisms living in or on an organism or environment", "Only disease-causing bacteria", "Microscopic animals", "Viruses that infect bacteria"],
      "answer": 0,
      "explanation": "Microbiota means the microbes, mostly harmless or beneficial, that live in a particular place, such as the human gut."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Which is an example of a BENEFICIAL effect of microbes?",
      "choices": ["Gut bacteria producing vitamin K", "Prions causing brain disease", "Salmonella causing food poisoning", "Influenza causing fever"],
      "answer": 0,
      "explanation": "Microbes help us in many ways: gut bacteria make vitamins, decomposers recycle nutrients, nitrogen-fixers enrich soil, and bacteria are used to make foods like yogurt."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "How does chemical evolution differ from biological evolution?",
      "choices": ["Chemical evolution produced organic molecules and protocells before life existed; biological evolution acts on living things", "Chemical evolution happens only in cells", "They are the same process", "Biological evolution came first"],
      "answer": 0,
      "explanation": "Chemical evolution is the abiotic build-up of organic molecules leading toward the first cells. Biological evolution begins once there are living, reproducing cells."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Which is the correct order of the four stages thought to have led to the first cells?",
      "choices": ["Organic monomers → polymers → protocell → self-replication", "Protocell → monomers → polymers → self-replication", "Self-replication → polymers → monomers → protocell", "Polymers → monomers → self-replication → protocell"],
      "answer": 0,
      "explanation": "Small organic molecules formed abiotically, then joined into polymers, became enclosed in a membrane (protocell), and finally gained self-replicating genetic material (likely RNA)."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "The Miller-Urey experiment showed that:",
      "choices": ["Amino acids can form from simple gases and electrical sparks", "Life can arise spontaneously from broth", "DNA was the first genetic material", "Cells can form in a test tube within hours"],
      "answer": 0,
      "explanation": "Sparks passed through methane, ammonia, hydrogen, and water vapor produced amino acids, supporting abiotic synthesis of organic monomers on early Earth."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Which feature is found in Eukaryotes but NOT in Bacteria or Archaea?",
      "choices": ["A membrane-bound nucleus", "Ribosomes", "A plasma membrane", "DNA"],
      "answer": 0,
      "explanation": "Bacteria and Archaea are prokaryotes with no nucleus or membrane-bound organelles. All three domains have ribosomes, membranes, and DNA."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Archaea that live in very salty environments like the Great Salt Lake are called:",
      "choices": ["Halophiles", "Methanogens", "Thermoacidophiles", "Cyanobacteria"],
      "answer": 0,
      "explanation": "Halo means salt. Halophiles thrive in high-salt habitats."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Archaea that thrive in hot, acidic places such as sulfur hot springs are:",
      "choices": ["Thermoacidophiles", "Halophiles", "Methanogens", "Diatoms"],
      "answer": 0,
      "explanation": "Thermoacidophiles prefer high temperatures and low pH."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Methanogens are archaea that:",
      "choices": ["Produce methane gas and live in anaerobic environments like swamps and animal guts", "Live only in salt lakes", "Perform oxygen-producing photosynthesis", "Cause strep throat"],
      "answer": 0,
      "explanation": "Methanogens are strict anaerobes that release methane, found in swamps, marshes, and the digestive tracts of animals such as cows."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Bacteria reproduce asexually by:",
      "choices": ["Binary fission", "Meiosis", "Budding of spores only", "Mitosis with spindle fibers"],
      "answer": 0,
      "explanation": "A bacterium copies its single circular chromosome and splits into two identical cells."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Which is NOT one of the three ways bacteria gain genetic variation?",
      "choices": ["Meiosis", "Conjugation", "Transformation", "Transduction"],
      "answer": 0,
      "explanation": "Bacteria exchange DNA by conjugation (via a pilus), transformation (taking up free DNA), and transduction (DNA carried by a virus). They do not undergo meiosis."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Bacterial transduction is the transfer of DNA:",
      "choices": ["By a bacteriophage (virus)", "Through a sex pilus", "By picking up DNA from the environment", "By binary fission"],
      "answer": 0,
      "explanation": "In transduction a virus accidentally packages bacterial DNA and carries it to another bacterium."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Cyanobacteria are ecologically important because they:",
      "choices": ["Carry out oxygen-producing photosynthesis and many fix nitrogen", "Decompose only dead animals", "Produce methane", "Cause most human diseases"],
      "answer": 0,
      "explanation": "Cyanobacteria photosynthesize like plants, releasing oxygen (they oxygenated early Earth), and many fix atmospheric nitrogen."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Streptococcus pyogenes is the bacterium that causes:",
      "choices": ["Strep throat, scarlet fever, and \"flesh-eating\" necrotizing fasciitis", "Botulism", "The common cold", "Mad cow disease"],
      "answer": 0,
      "explanation": "Group A Streptococcus (S. pyogenes) causes strep throat and scarlet fever, and in rare cases necrotizing fasciitis."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Staphylococcus aureus, including the drug-resistant strain MRSA, commonly causes:",
      "choices": ["Skin infections, toxic shock syndrome, and food poisoning", "Influenza", "Malaria", "Tuberculosis"],
      "answer": 0,
      "explanation": "S. aureus causes boils and skin infections and can produce toxins responsible for toxic shock syndrome and a fast-onset food poisoning."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Botulism food poisoning, often linked to improperly canned food, is caused by a toxin from:",
      "choices": ["Clostridium botulinum", "Salmonella", "Streptococcus pyogenes", "Rhinovirus"],
      "answer": 0,
      "explanation": "C. botulinum is an anaerobe that grows in sealed, poorly processed cans and produces a paralyzing neurotoxin."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Salmonella food poisoning is usually associated with:",
      "choices": ["Undercooked poultry and eggs", "Improperly canned vegetables", "Contaminated soil only", "Mosquito bites"],
      "answer": 0,
      "explanation": "Salmonella infects the intestine after eating contaminated poultry, eggs, or meat. Unlike botulism, it is caused by the living bacteria (an infection), not just a toxin."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Most antibiotics work by:",
      "choices": ["Targeting structures specific to bacteria, such as cell walls or bacterial ribosomes", "Destroying viral capsids", "Boosting the immune system's antibodies", "Killing all human cells near the infection"],
      "answer": 0,
      "explanation": "Antibiotics interfere with bacterial-specific structures like the cell wall or 70S ribosomes. That is why they don't work against viruses."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "How do viruses differ from prions?",
      "choices": ["Viruses contain nucleic acid in a protein coat; prions are only misfolded proteins", "Prions contain DNA; viruses do not", "Both are living cells", "Viruses are larger than bacteria; prions are larger than viruses"],
      "answer": 0,
      "explanation": "A virus is DNA or RNA in a capsid. A prion is an infectious misfolded protein with no nucleic acid that makes normal proteins misfold."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Enveloped animal viruses such as rubella and influenza typically exit the host cell by:",
      "choices": ["Budding, which wraps them in host plasma membrane", "Lysing the cell wall", "Binary fission", "Forming spores"],
      "answer": 0,
      "explanation": "Enveloped viruses acquire their envelope as they bud out through the host cell's membrane."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Which is the correct general sequence of reproduction for an animal virus like rubella?",
      "choices": ["Attachment → entry → uncoating → replication/biosynthesis → assembly → budding", "Entry → attachment → assembly → uncoating → budding", "Budding → assembly → attachment → entry", "Replication → attachment → budding → uncoating"],
      "answer": 0,
      "explanation": "The virus attaches to a receptor, enters, sheds its capsid (uncoating), copies its genome and makes proteins, assembles new viruses, and buds out."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Rhinoviruses are best known for causing:",
      "choices": ["The common cold", "Influenza pandemics", "Botulism", "Lyme disease"],
      "answer": 0,
      "explanation": "Rhino means nose. Rhinoviruses are the most common cause of the common cold."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Small, gradual mutations in influenza surface proteins that require a new flu vaccine each year are called:",
      "choices": ["Antigenic drift", "Antigenic shift", "Transduction", "Conjugation"],
      "answer": 0,
      "explanation": "Antigenic drift is the accumulation of small mutations. Antigenic shift is an abrupt change from reassortment of genes from different strains, which can cause pandemics."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Antigenic shift in influenza occurs when:",
      "choices": ["Two different strains infect the same host and swap gene segments", "A single point mutation occurs", "The virus becomes a prion", "Antibiotics kill most of the viruses"],
      "answer": 0,
      "explanation": "Reassortment, often in pigs or birds, creates a strain that is new to human immune systems and can cause pandemics."
    },
    {
      "topic": "Ch. 28: Viruses, Bacteria & Archaea",
      "question": "Which prion disease is correctly matched with its host?",
      "choices": ["Scrapie: sheep", "Mad cow disease: deer", "Chronic wasting disease: humans", "Kuru: cattle"],
      "answer": 0,
      "explanation": "Scrapie affects sheep and goats, BSE (mad cow) affects cattle, chronic wasting disease affects deer and elk, and kuru and Creutzfeldt-Jakob disease affect humans."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "The endosymbiotic theory proposes that mitochondria and chloroplasts originated as:",
      "choices": ["Prokaryotes engulfed by a larger cell", "Infoldings of the nuclear membrane", "Viruses", "Fragments of the cell wall"],
      "answer": 0,
      "explanation": "Mitochondria and chloroplasts have their own DNA, double membranes, and bacteria-like ribosomes, all evidence that they were once free-living prokaryotes."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "Which statement best describes protists?",
      "choices": ["A diverse group of mostly single-celled eukaryotes that are not plants, animals, or fungi", "Prokaryotes without a nucleus", "Multicellular plants without roots", "A type of virus"],
      "answer": 0,
      "explanation": "Protists are a catch-all group of eukaryotes. They may be photosynthetic, heterotrophic, or mixotrophic."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "A protist like Euglena that can photosynthesize in light but absorb food in the dark is described as a:",
      "choices": ["Mixotroph", "Strict autotroph", "Parasite", "Decomposer only"],
      "answer": 0,
      "explanation": "Mixotrophs combine photosynthesis with heterotrophic feeding."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "Which protist supergroup includes green algae, red algae, and land plants?",
      "choices": ["Archaeplastids", "Excavates", "Amoebozoans", "Opisthokonts"],
      "answer": 0,
      "explanation": "Archaeplastids descend from the cell that first engulfed a cyanobacterium (primary endosymbiosis)."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "Animals and fungi belong to which supergroup, together with choanoflagellates?",
      "choices": ["Opisthokonts", "Chromalveolates", "Excavates", "Archaeplastids"],
      "answer": 0,
      "explanation": "Opisthokonts are typified by a single posterior flagellum on swimming cells, such as sperm or chytrid spores."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "Euglena belongs to which supergroup?",
      "choices": ["Excavates", "Amoebozoans", "Archaeplastids", "Opisthokonts"],
      "answer": 0,
      "explanation": "Excavates (such as Euglena, Giardia, and Trypanosoma) often have a feeding groove and flagella."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "Spirogyra is a filamentous green alga recognized by:",
      "choices": ["Ribbon-like chloroplasts arranged in a spiral", "Glassy silica shells", "Two flagella in grooves", "A holdfast, stipe, and blades"],
      "answer": 0,
      "explanation": "Spirogyra's spiral chloroplasts are distinctive. It reproduces sexually by conjugation between filaments."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "Kelp are large brown algae with a body made of:",
      "choices": ["Holdfast, stipe, and blades", "Pseudopods and contractile vacuoles", "Silica valves", "Cilia and a pellicle"],
      "answer": 0,
      "explanation": "Kelp attach with a holdfast, have a stem-like stipe, and leaf-like blades. They form underwater forests and are a source of algin."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "Diatoms are known for their:",
      "choices": ["Two-part glassy silica shells", "Cellulose armor plates and two flagella", "Cilia covering the cell", "Multinucleate plasmodium"],
      "answer": 0,
      "explanation": "Diatom shells fit together like a box and lid. Their remains form diatomaceous earth, and diatoms are major oceanic producers."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "Dinoflagellates are associated with:",
      "choices": ["Red tides, and living as symbionts in coral", "Forming diatomaceous earth", "Causing the common cold", "Building lichens with fungi"],
      "answer": 0,
      "explanation": "Dinoflagellates have two flagella in grooves and cellulose plates. Population blooms cause toxic red tides, and some (zooxanthellae) live inside corals."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "Ciliates such as Paramecium are characterized by:",
      "choices": ["Many cilia, plus both a macronucleus and micronuclei", "Pseudopods for movement", "Silica shells", "An eyespot and a single long flagellum"],
      "answer": 0,
      "explanation": "Ciliates move and feed with cilia, have an oral groove and contractile vacuoles, and carry two kinds of nuclei."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "Euglena has which combination of features?",
      "choices": ["Flagellum, eyespot, chloroplasts, and a flexible pellicle", "Silica shell and no flagella", "Pseudopods and no chloroplasts", "Holdfast and blades"],
      "answer": 0,
      "explanation": "The eyespot helps Euglena orient toward light, and the pellicle is a flexible protein covering rather than a cell wall."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "Amoebas move and capture food using:",
      "choices": ["Pseudopods", "Cilia", "Flagella", "Tube feet"],
      "answer": 0,
      "explanation": "Pseudopods (false feet) are cytoplasmic extensions used for locomotion and for engulfing food by phagocytosis."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "In the plasmodial slime mold life cycle, the feeding stage is a:",
      "choices": ["Multinucleate plasmodium that creeps along like a giant amoeba", "Hard silica shell", "Single-celled paramecium", "Fruiting body called a basidium"],
      "answer": 0,
      "explanation": "The plasmodium engulfs bacteria and decaying matter. When conditions turn unfavorable it forms sporangia that release haploid spores."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "Ascomycetes (sac fungi) produce sexual spores in a:",
      "choices": ["Ascus", "Basidium", "Sorus", "Cone"],
      "answer": 0,
      "explanation": "Sac fungi include yeasts, morels, truffles, and Penicillium. Their spores (ascospores) form in sac-shaped asci."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "Mushrooms are the reproductive structures of which group of fungi?",
      "choices": ["Basidiomycetes (club fungi)", "Ascomycetes (sac fungi)", "Diatoms", "Slime molds"],
      "answer": 0,
      "explanation": "Basidiospores form on club-shaped basidia that line the gills of a mushroom."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "A lichen is a symbiotic association between:",
      "choices": ["A fungus and a green alga or cyanobacterium", "A fungus and a plant root", "Two species of bacteria", "A protist and a virus"],
      "answer": 0,
      "explanation": "The photosynthetic partner supplies food and the fungus provides structure, water, and minerals. Lichens can colonize bare rock."
    },
    {
      "topic": "Ch. 29: Protists & Fungi",
      "question": "Mycorrhizae are mutualistic associations between fungi and:",
      "choices": ["Plant roots", "Algae", "Animal guts", "Cyanobacteria"],
      "answer": 0,
      "explanation": "The fungus increases the plant's absorption of water and minerals such as phosphorus, and the plant supplies sugars."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Which feature helps land plants prevent water loss?",
      "choices": ["A waxy cuticle", "Flagellated sperm", "A holdfast", "Pseudopods"],
      "answer": 0,
      "explanation": "Moving onto land meant facing drying out. The cuticle, stomata, vascular tissue, and protected embryos were key adaptations."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Plants and green algae share which characteristics?",
      "choices": ["Chlorophylls a and b, cellulose cell walls, and starch storage", "Chitin cell walls", "Silica shells", "Heterotrophic nutrition"],
      "answer": 0,
      "explanation": "These shared biochemical traits are evidence that land plants evolved from a green algal ancestor."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Which is the correct order of the five major evolutionary stages of land plants?",
      "choices": ["Protected embryo → vascular tissue → megaphylls → seeds → flowers", "Seeds → flowers → embryo → vascular tissue → megaphylls", "Vascular tissue → flowers → seeds → embryo → megaphylls", "Megaphylls → embryo → seeds → vascular tissue → flowers"],
      "answer": 0,
      "explanation": "These stages map onto the plant groups: bryophytes (protected embryo), lycophytes (vascular tissue), ferns (megaphylls), gymnosperms (seeds), and angiosperms (flowers)."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "In the alternation of generations life cycle, the sporophyte is:",
      "choices": ["The diploid generation that produces haploid spores by meiosis", "The haploid generation that produces gametes by mitosis", "Only found in mosses", "The same as the zygote"],
      "answer": 0,
      "explanation": "The sporophyte (2n) produces spores by meiosis. Spores grow into gametophytes (n), which produce gametes by mitosis."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Mosses are nonvascular plants in which:",
      "choices": ["The gametophyte is the dominant generation and sperm need water to swim to eggs", "The sporophyte is dominant and produces seeds", "Pollen is carried by wind", "True roots and leaves with xylem are present"],
      "answer": 0,
      "explanation": "Mosses lack vascular tissue (so they stay small), anchor with rhizoids, and depend on water for fertilization."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "In the fern life cycle, the small heart-shaped gametophyte is called the:",
      "choices": ["Prothallus", "Sorus", "Frond", "Rhizome"],
      "answer": 0,
      "explanation": "The prothallus produces eggs and swimming sperm. After fertilization the large sporophyte (the familiar fern) grows from it."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "The clusters of sporangia on the underside of fern fronds are called:",
      "choices": ["Sori", "Cones", "Anthers", "Rhizoids"],
      "answer": 0,
      "explanation": "Spores formed by meiosis in the sori are released and grow into prothalli."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Which is true of ferns?",
      "choices": ["They are seedless vascular plants with a dominant sporophyte", "They are nonvascular", "They produce seeds in cones", "Their gametophyte is the dominant stage"],
      "answer": 0,
      "explanation": "Ferns have vascular tissue and megaphylls (fronds), but still need water for sperm to swim to the egg."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Gymnosperms such as conifers are characterized by:",
      "choices": ["Naked seeds, often on cones, with wind-carried pollen", "Seeds enclosed in fruit", "Flowers and double fertilization", "No vascular tissue"],
      "answer": 0,
      "explanation": "\"Gymnosperm\" means naked seed. Pollen removes the need for water during fertilization."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Ginkgo biloba is a gymnosperm known for:",
      "choices": ["Fan-shaped leaves, and separate male and female trees", "Producing true flowers", "Being a nonvascular plant", "Spores in sori"],
      "answer": 0,
      "explanation": "Ginkgo is the only living species of its group. Females produce fleshy, foul-smelling seeds."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "The defining features of angiosperms are:",
      "choices": ["Flowers and fruits", "Cones and naked seeds", "Spores and prothalli", "Rhizoids and no vascular tissue"],
      "answer": 0,
      "explanation": "Angiosperms are flowering plants. Their seeds develop inside an ovary that becomes the fruit."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "In a flower, the male structure (stamen) consists of the:",
      "choices": ["Anther and filament", "Stigma, style, and ovary", "Sepals and petals", "Ovule and endosperm"],
      "answer": 0,
      "explanation": "The anther produces pollen and sits on a stalk called the filament. The female carpel (pistil) is the stigma, style, and ovary."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "After fertilization, the ovary of a flower develops into the:",
      "choices": ["Fruit", "Seed", "Seed coat", "Pollen tube"],
      "answer": 0,
      "explanation": "The ovary becomes the fruit and the ovules inside it become seeds."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "A flower that is red, tubular, has little scent, and makes lots of nectar is most likely pollinated by:",
      "choices": ["Hummingbirds", "Wind", "Night-flying bats", "Bees that see ultraviolet"],
      "answer": 0,
      "explanation": "Birds see red well and have a poor sense of smell. Wind-pollinated flowers are small and inconspicuous, bat flowers are pale and open at night, and bee flowers are often blue or yellow with UV markings."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Fleshy, sweet fruits like berries are an adaptation for seed dispersal by:",
      "choices": ["Animals that eat the fruit", "Wind", "Water currents", "Explosive pods"],
      "answer": 0,
      "explanation": "Animals eat the fruit and deposit the seeds elsewhere in their droppings."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Which are the three main parts of a seed?",
      "choices": ["Seed coat, embryo, and stored food", "Anther, filament, and stigma", "Sporangium, spore, and prothallus", "Cap, gills, and stalk"],
      "answer": 0,
      "explanation": "Unlike a spore, a seed contains a multicellular embryo plus a food supply (endosperm or cotyledons) inside a protective coat. This gives seeds better survival and dispersal."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "Which characteristic do ALL animals share?",
      "choices": ["Multicellular heterotrophs whose cells lack cell walls", "Photosynthetic cells", "Cell walls made of chitin", "Bilateral symmetry"],
      "answer": 0,
      "explanation": "Animals ingest their food, are multicellular, and lack cell walls. Most also have a stage that can move. Symmetry varies: sponges are asymmetrical and cnidarians are radial."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "Cephalization refers to:",
      "choices": ["Concentration of nerve tissue and sense organs at the head end", "Having a body cavity", "Radial symmetry", "Segmentation of the body"],
      "answer": 0,
      "explanation": "Cephalization goes along with bilateral symmetry and active, forward movement."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "In protostomes, the first embryonic opening (blastopore) becomes the:",
      "choices": ["Mouth", "Anus", "Notochord", "Gill slits"],
      "answer": 0,
      "explanation": "Protostome means first mouth. In deuterostomes (echinoderms and chordates) the blastopore becomes the anus and the mouth forms second."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "Which group of animals is a deuterostome?",
      "choices": ["Echinoderms", "Molluscs", "Annelids", "Arthropods"],
      "answer": 0,
      "explanation": "The deuterostomes are echinoderms and chordates. Molluscs, annelids, flatworms, and arthropods are protostomes."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "Sponges (Porifera) obtain food by:",
      "choices": ["Filter feeding, with collar cells (choanocytes) drawing water through pores", "Stinging prey with nematocysts", "Everting their stomach", "Absorbing nutrients through a scolex"],
      "answer": 0,
      "explanation": "Sponges are sessile and have no true tissues. Water flows in through pores and out through the osculum, and spicules support the body."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "Cnidarians such as jellyfish, corals, and sea anemones capture prey using:",
      "choices": ["Cnidocytes containing stinging nematocysts", "Choanocytes", "Tube feet", "A radula"],
      "answer": 0,
      "explanation": "Cnidarians are radially symmetrical, have a gastrovascular cavity with one opening, and capture prey with stinging tentacles."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "The two body forms in the cnidarian life cycle are:",
      "choices": ["Polyp and medusa", "Gametophyte and sporophyte", "Larva and pupa", "Scolex and proglottid"],
      "answer": 0,
      "explanation": "The polyp is tube-shaped and attached, like an anemone or coral. The medusa is bell-shaped and free-swimming, like a jellyfish."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "How does a sponge's way of life differ from a cnidarian's?",
      "choices": ["Sponges are sessile filter feeders without true tissues; cnidarians have tissues and actively capture prey with tentacles", "Sponges sting prey; cnidarians filter feed", "Both have bilateral symmetry", "Sponges have a complete digestive tract"],
      "answer": 0,
      "explanation": "Cnidarians have true tissues, including a nerve net, while sponges are a loose assembly of cells."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "Planarians are free-living flatworms that have:",
      "choices": ["Eyespots, a gastrovascular cavity with one opening, and flame cells", "A segmented body with setae", "A scolex with hooks", "A shell and mantle"],
      "answer": 0,
      "explanation": "Planarians are cephalized, hermaphroditic, and can regenerate. Flame cells remove excess water."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "Tapeworms are parasitic flatworms that attach to the host's intestine using a(n):",
      "choices": ["Scolex with hooks and suckers", "Radula", "Pseudopod", "Mantle"],
      "answer": 0,
      "explanation": "Tapeworms have no digestive system and absorb nutrients from the host. Their body is a chain of proglottids full of reproductive organs."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "The three basic body parts shared by molluscs are:",
      "choices": ["Foot, visceral mass, and mantle", "Head, thorax, and abdomen", "Scolex, neck, and proglottids", "Holdfast, stipe, and blade"],
      "answer": 0,
      "explanation": "The muscular foot is used for movement, the visceral mass holds the organs, and the mantle often secretes a shell. Many molluscs also have a radula."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "Which mollusc class has a well-developed brain, a closed circulatory system, and tentacles (for example octopus and squid)?",
      "choices": ["Cephalopods", "Gastropods", "Bivalves", "Annelids"],
      "answer": 0,
      "explanation": "Cephalopod means head-foot: the foot is modified into tentacles. They are active predators with complex eyes."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "Clams, oysters, and mussels are bivalves, which:",
      "choices": ["Have two hinged shells, no head, and are filter feeders", "Have a single coiled shell and crawl on a foot", "Have tentacles and a closed circulatory system", "Have a segmented body with setae"],
      "answer": 0,
      "explanation": "Bivalves lack a head and radula. They filter food from water drawn over their gills."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "Snails and slugs are gastropods, which typically:",
      "choices": ["Crawl on a broad foot and use a radula to scrape food", "Filter feed with two shells", "Have eight arms with suckers", "Have jointed legs"],
      "answer": 0,
      "explanation": "Gastropod means stomach-foot. Many have a single coiled shell, though slugs have lost theirs."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "Earthworms (annelids) are characterized by:",
      "choices": ["Segmented bodies, bristle-like setae, a closed circulatory system, and hermaphroditism", "An exoskeleton and jointed legs", "A gastrovascular cavity with one opening", "Radial symmetry and tube feet"],
      "answer": 0,
      "explanation": "Earthworms ingest soil, and their burrowing aerates it. The clitellum secretes a cocoon for the eggs."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "The three basic characteristics of arthropods are:",
      "choices": ["Jointed appendages, an exoskeleton of chitin, and a segmented body", "Foot, mantle, and visceral mass", "Notochord, nerve cord, and gill slits", "Tube feet, spines, and radial symmetry"],
      "answer": 0,
      "explanation": "Because the exoskeleton cannot grow, arthropods must molt. Molting is the defining trait of the ecdysozoans."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "Which describes insects?",
      "choices": ["Three body regions, six legs, one pair of antennae, and often wings", "Two body regions, eight legs, no antennae", "Two pairs of antennae and many legs, mostly aquatic", "No legs and a segmented body"],
      "answer": 0,
      "explanation": "Insects have a head, thorax, and abdomen. Arachnids have 2 body regions, 8 legs, and no antennae, while crustaceans have 2 pairs of antennae."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "Spiders, scorpions, and ticks are arachnids, which have:",
      "choices": ["Eight legs, two body regions, and no antennae", "Six legs and wings", "Two pairs of antennae and gills", "A shell made by a mantle"],
      "answer": 0,
      "explanation": "Arachnids have a cephalothorax and abdomen, and use chelicerae for feeding."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "Crabs, lobsters, and shrimp are crustaceans, which have:",
      "choices": ["Two pairs of antennae and are mostly aquatic, breathing with gills", "Three body regions and wings", "Eight legs and no antennae", "No exoskeleton"],
      "answer": 0,
      "explanation": "Crustaceans often have a cephalothorax covered by a carapace."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "How does a sea star eat a clam?",
      "choices": ["It pries the shell open with its tube feet and pushes its stomach into the clam to digest it", "It filters the clam out of the water", "It stings the clam with nematocysts", "It drills the shell with a radula"],
      "answer": 0,
      "explanation": "The water vascular system powers the tube feet that tire out the clam's muscles. The everted stomach digests the clam inside its own shell."
    },
    {
      "topic": "Ch. 31: Invertebrates",
      "question": "Echinoderms such as sea stars and sea urchins have:",
      "choices": ["A water vascular system, tube feet, and radial symmetry as adults", "A segmented body and setae", "Jointed legs and an exoskeleton", "A notochord as adults"],
      "answer": 0,
      "explanation": "Echinoderm larvae are bilateral, but adults are radial (usually five-part). They have a spiny endoskeleton."
    },
    {
      "topic": "Ch. 32: Vertebrates",
      "question": "Which four features do ALL chordates have at some point in their life cycle?",
      "choices": ["Notochord, dorsal hollow nerve cord, pharyngeal pouches, and postanal tail", "Backbone, jaws, lungs, and four limbs", "Hair, mammary glands, a 3-chambered heart, and scales", "Exoskeleton, segmentation, antennae, and wings"],
      "answer": 0,
      "explanation": "In humans these features appear in the embryo, and some later change form. A vertebral column is a vertebrate trait, not a chordate trait."
    },
    {
      "topic": "Ch. 32: Vertebrates",
      "question": "Lancelets are invertebrate chordates that:",
      "choices": ["Keep all four chordate features as adults and filter feed", "Have a backbone and jaws", "Are jawless fishes", "Have lungs and limbs"],
      "answer": 0,
      "explanation": "Lancelets are small, fish-shaped filter feeders that bury in sand. They have a notochord but no vertebrae."
    },
    {
      "topic": "Ch. 32: Vertebrates",
      "question": "Lampreys and hagfishes are jawless fishes. What distinguishes them from jawed fishes?",
      "choices": ["No jaws or paired fins; lampreys are often parasitic and suck blood", "Bony skeletons with lungs", "Lobed fins with bones", "Amniotic eggs"],
      "answer": 0,
      "explanation": "Jaws evolved from gill arches and allowed predation on larger prey. Jawed fishes also have paired fins."
    },
    {
      "topic": "Ch. 32: Vertebrates",
      "question": "Sharks and rays are cartilaginous fishes, which have:",
      "choices": ["A skeleton of cartilage instead of bone, and no swim bladder", "A bony skeleton and swim bladder", "Lobed fins and lungs", "No jaws"],
      "answer": 0,
      "explanation": "Sharks have placoid scales and a lateral line system, and must swim or pump water to keep from sinking."
    },
    {
      "topic": "Ch. 32: Vertebrates",
      "question": "Most fish species are ray-finned fishes, which have:",
      "choices": ["Bony skeletons, fins supported by thin bony rays, and usually a swim bladder", "Cartilaginous skeletons", "Fleshy lobed fins with limb-like bones", "No jaws"],
      "answer": 0,
      "explanation": "The swim bladder lets ray-finned fishes control buoyancy."
    },
    {
      "topic": "Ch. 32: Vertebrates",
      "question": "Lobe-finned fishes such as coelacanths and lungfishes are important because:",
      "choices": ["Their fleshy fins with bones are thought to be ancestral to tetrapod limbs", "They were the first jawless fish", "They have cartilaginous skeletons", "They lay amniotic eggs"],
      "answer": 0,
      "explanation": "Ancestors of tetrapods, including amphibians, came from lobe-finned fishes, some of which also had lungs."
    },
    {
      "topic": "Ch. 32: Vertebrates",
      "question": "Which innovations distinguish amphibians from fishes?",
      "choices": ["Legs for walking on land, lungs, and a three-chambered heart", "Fins and gills only", "Amniotic eggs and scales", "Hair and mammary glands"],
      "answer": 0,
      "explanation": "Most amphibians still need water to reproduce, since their eggs have no shell, and many breathe partly through moist skin."
    },
    {
      "topic": "Ch. 32: Vertebrates",
      "question": "The three living groups of amphibians are:",
      "choices": ["Frogs and toads, salamanders and newts, and caecilians", "Lizards, snakes, and turtles", "Monotremes, marsupials, and placentals", "Sharks, rays, and skates"],
      "answer": 0,
      "explanation": "Caecilians are legless, burrowing amphibians found in the tropics."
    },
    {
      "topic": "Ch. 32: Vertebrates",
      "question": "The amniotic egg is an adaptation to land because it:",
      "choices": ["Has membranes and a shell that keep the embryo moist and supply food and gas exchange", "Must be laid in water", "Has no shell", "Lets embryos breathe with gills"],
      "answer": 0,
      "explanation": "The amnion surrounds the embryo with fluid, the chorion handles gas exchange, the yolk sac supplies food, and the allantois stores waste. This freed reptiles from needing water to reproduce."
    },
    {
      "topic": "Ch. 32: Vertebrates",
      "question": "Which feature distinguishes birds from other reptiles?",
      "choices": ["Feathers", "Amniotic eggs", "Scales on the legs", "Lungs"],
      "answer": 0,
      "explanation": "Birds are reptiles. Feathers are unique to them, and other flight adaptations include hollow bones and a keeled breastbone."
    },
    {
      "topic": "Ch. 32: Vertebrates",
      "question": "Which features distinguish mammals from reptiles?",
      "choices": ["Hair and mammary glands", "Amniotic eggs", "Lungs", "A backbone"],
      "answer": 0,
      "explanation": "Mammals also have differentiated teeth, a 4-chambered heart, and endothermy. Birds share the last two independently."
    },
    {
      "topic": "Ch. 32: Vertebrates",
      "question": "Which mammals lay eggs?",
      "choices": ["Monotremes such as the platypus and echidna", "Marsupials such as kangaroos", "Placental mammals such as bats", "None; all mammals give live birth"],
      "answer": 0,
      "explanation": "Marsupials give birth to tiny young that finish developing in a pouch. Placental mammals develop longer in the uterus, nourished by a placenta."
    },
    {
      "topic": "Ch. 32: Vertebrates",
      "question": "Which characteristics are typical of primates?",
      "choices": ["Opposable thumbs, forward-facing eyes with binocular vision, and large brains", "Hooves and a four-chambered stomach", "Feathers and hollow bones", "Echolocation and wings"],
      "answer": 0,
      "explanation": "These traits are adaptations to life in trees. Primates also usually have nails instead of claws and only one offspring at a time."
    }
  ]
};
