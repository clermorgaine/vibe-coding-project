const QUIZ = {
  "title": "Biology Final Exam Practice: Chapters 27-32",
  "timeLimit": 90,
  "shuffleQuestions": true,
  "shuffleAnswers": true,
  "questions": [
    {
      "topic": "Ch. 27: Phylogenetics & Classification",
      "question": "How are phylogenetics, the theory of evolution, and modern classification related?",
      "choices": [
        "Classification groups organisms only by overall appearance, ignoring ancestry",
        "Phylogenies are drawn from classification ranks, which never change",
        "Classification aims to group organisms by evolutionary ancestry",
        "Evolutionary theory explains adaptations but plays no role in classification"
      ],
      "answer": 2,
      "explanation": "Evolution explains why organisms share traits (common descent); phylogenetics reconstructs that history; modern classification tries to make groups match it. Appearance alone can mislead (convergent evolution), ranks are revised as new evidence arrives, and evolution is the basis of classification, not separate from it."
    },
    {
      "topic": "Ch. 27: Phylogenetics & Classification",
      "question": "A phylogenetic tree shows that lizards and birds share a more recent common ancestor with each other than either shares with mammals. Which pair is most closely related?",
      "choices": [
        "Lizards and mammals",
        "Birds and mammals",
        "Lizards and birds",
        "All three are equally related"
      ],
      "answer": 2,
      "explanation": "Relatedness is set by how recently two groups share a common ancestor. Lizards and birds share the most recent one, so they are closest. Lizards\u2013mammals and birds\u2013mammals share only an older ancestor, and the three cannot be equally related when one pair has a more recent shared ancestor."
    },
    {
      "topic": "Ch. 27: Phylogenetics & Classification",
      "question": "When reading a phylogenetic tree, what determines how closely two species are related?",
      "choices": [
        "How close together their names sit at the branch tips",
        "How many total branches appear on the whole tree",
        "How similar the two species are in body size",
        "How recently they share a common ancestor"
      ],
      "answer": 3,
      "explanation": "Trace back from each species to the node where their lineages join; the more recent that node, the closer the relationship. Branches can rotate around a node, so tip order is meaningless; the total number of branches says nothing about one pair; body size is not a measure of ancestry."
    },
    {
      "topic": "Ch. 27: Phylogenetics & Classification",
      "question": "In cladistics, which kind of trait is used to define a clade?",
      "choices": [
        "Shared ancestral characters",
        "Shared derived characters",
        "Characters found in only one species",
        "Characters that arose by convergent evolution"
      ],
      "answer": 1,
      "explanation": "A clade is defined by shared derived characters, which arose in the clade's common ancestor and are passed to all its descendants. Ancestral characters are shared with outside groups too, so they cannot mark a clade. A trait in a single species does not group species. Convergent traits evolved independently and do not show common ancestry."
    },
    {
      "topic": "Ch. 27: Phylogenetics & Classification",
      "question": "On a vertebrate tree, jaws appear on the branch after lampreys split off but before sharks split off. Which groups on the tree have jaws?",
      "choices": [
        "Lampreys only, since they branched off first",
        "Sharks and all later-branching groups",
        "Every group on the tree, including lampreys",
        "Only the groups that branch off after sharks"
      ],
      "answer": 1,
      "explanation": "A trait mapped onto a branch is inherited by every lineage descending from that point. Sharks and all later branches (bony fishes, tetrapods) have jaws. Lampreys branched off before jaws evolved, so they lack them; excluding sharks ignores that sharks descend from the point where jaws arose."
    },
    {
      "topic": "Ch. 28: Origin of Life & Microbiology",
      "question": "Antonie van Leeuwenhoek's main contribution to microbiology was:",
      "choices": [
        "Disproving spontaneous generation using swan-necked flasks",
        "Developing pasteurization and a vaccine against rabies",
        "Proposing that mitochondria evolved from engulfed bacteria",
        "Being first to see and describe microorganisms"
      ],
      "answer": 3,
      "explanation": "Leeuwenhoek ground his own lenses and was first to describe microbes (his \"animalcules\"). The swan-necked flask experiment, pasteurization, and the rabies vaccine were Louis Pasteur's work. The endosymbiotic origin of mitochondria is a separate later idea, not Leeuwenhoek's."
    },
    {
      "topic": "Ch. 28: Origin of Life & Microbiology",
      "question": "In Pasteur's swan-necked flask experiment, boiled broth stayed free of microbes until the curved neck was broken off. What did this show?",
      "choices": [
        "Microbes arise from broth whenever it is exposed to air",
        "Boiling permanently prevents broth from ever supporting microbes",
        "Microbes in broth come from other microbes, not from broth",
        "The curved neck released chemicals that killed microbes"
      ],
      "answer": 2,
      "explanation": "Air reached the broth through the curved neck, but dust and microbes were trapped in the bend. Only when the neck was broken and microbes could fall in did growth occur, so life came from pre-existing life. Air alone did not cause growth; the broth grew microbes after the neck broke, so boiling did not ruin it; the neck acted as a trap, not a source of poison."
    },
    {
      "topic": "Ch. 28: Origin of Life & Microbiology",
      "question": "The term microbiota refers to:",
      "choices": [
        "All the microbes living in or on a particular host",
        "Only the disease-causing microbes found inside the body",
        "The viruses that infect bacteria in the environment",
        "The small organelles found inside eukaryotic cells"
      ],
      "answer": 0,
      "explanation": "Microbiota means the whole community of microbes in a place, such as the human gut or skin, most of them harmless or helpful. It is not limited to pathogens, it is not a term for bacteriophages, and organelles are parts of cells, not organisms."
    },
    {
      "topic": "Ch. 28: Origin of Life & Microbiology",
      "question": "Which is an example of a beneficial effect of microbes?",
      "choices": [
        "Clostridium botulinum producing toxin in canned food",
        "Streptococcus pyogenes causing a strep throat infection",
        "Influenza viruses mutating and causing new yearly outbreaks",
        "Gut bacteria making vitamin K for their human host"
      ],
      "answer": 3,
      "explanation": "Intestinal bacteria make vitamin K and help digestion; other beneficial roles include decomposition, nitrogen fixation, and food production. Botulinum toxin, strep throat, and influenza are harmful effects."
    },
    {
      "topic": "Ch. 28: Origin of Life & Microbiology",
      "question": "Which process is an example of chemical evolution rather than biological evolution?",
      "choices": [
        "A bacterial population becoming resistant to an antibiotic",
        "Land plants diverging from green algal ancestors",
        "Amino acids forming abiotically from inorganic molecules",
        "Allele frequencies in an insect population shifting over generations"
      ],
      "answer": 2,
      "explanation": "Chemical evolution is the abiotic formation of increasingly complex organic molecules before life existed. Antibiotic resistance, plant evolution, and changing allele frequencies all involve populations of living organisms changing over generations, which is biological evolution."
    },
    {
      "topic": "Ch. 28: Origin of Life & Microbiology",
      "question": "Which sequence lists the proposed stages leading to the first cells in the correct order?",
      "choices": [
        "Small organic molecules \u2192 polymers \u2192 protocell \u2192 self-replication system",
        "Polymers \u2192 small organic molecules \u2192 self-replication system \u2192 protocell",
        "Protocell \u2192 small organic molecules \u2192 polymers \u2192 self-replication system",
        "Small organic molecules \u2192 protocell \u2192 polymers \u2192 self-replication system"
      ],
      "answer": 0,
      "explanation": "First monomers (amino acids, nucleotides) formed abiotically, then they joined into polymers, then polymers were enclosed in a membrane-bounded protocell, and finally a self-replicating genetic system allowed true reproduction and inheritance. Polymers require monomers first, and a protocell needs polymers to enclose."
    },
    {
      "topic": "Ch. 28: Origin of Life & Microbiology",
      "question": "Which best describes the setup of the Miller-Urey experiment?",
      "choices": [
        "Ultraviolet light shone on oxygen, nitrogen, and carbon dioxide",
        "Dry amino acids heated on hot clay to form protein-like chains",
        "Sparks through methane, ammonia, hydrogen, and water vapor",
        "Lipids shaken in water so they formed membrane-bound bubbles"
      ],
      "answer": 2,
      "explanation": "Miller and Urey circulated gases thought to resemble the early atmosphere (CH4, NH3, H2, H2O vapor) past electric sparks simulating lightning, then cooled the products into a \"sea.\" An oxygen-containing mixture is not what they used. Heating amino acids on clay and forming lipid bubbles are separate experiments about later stages (polymers and protocells)."
    },
    {
      "topic": "Ch. 28: Origin of Life & Microbiology",
      "question": "What did the Miller-Urey experiment show?",
      "choices": [
        "Simple living cells can arise from nonliving chemicals",
        "Organic molecules like amino acids can form abiotically",
        "RNA was the first genetic material on early Earth",
        "Life on Earth originally arrived from outer space"
      ],
      "answer": 1,
      "explanation": "The experiment produced amino acids and other organic molecules from inorganic gases plus energy, supporting the first stage of chemical evolution. It produced no cells, did not test RNA, and said nothing about life coming from space."
    },
    {
      "topic": "Ch. 28: Origin of Life & Microbiology",
      "question": "Why do many scientists think RNA, rather than DNA, was the first genetic material?",
      "choices": [
        "RNA is more chemically stable than DNA over long periods",
        "RNA is double-stranded, so it copies itself more accurately",
        "RNA spontaneously forms membranes that enclose protocells",
        "RNA can both store genetic information and act as an enzyme"
      ],
      "answer": 3,
      "explanation": "Some RNA molecules (ribozymes) catalyze reactions, including copying RNA, so RNA could have been both gene and enzyme in a self-replicating system. DNA, not RNA, is the more stable molecule; RNA is usually single-stranded; membranes form from lipids, not RNA."
    },
    {
      "topic": "Ch. 28: Archaea & Bacteria",
      "question": "Which feature distinguishes Bacteria from Archaea?",
      "choices": [
        "Bacteria have a membrane-bound nucleus; Archaea do not have one",
        "Bacterial walls have peptidoglycan; archaeal walls lack it",
        "Bacteria are eukaryotes; Archaea are prokaryotes",
        "Bacteria have mitochondria; Archaea lack mitochondria"
      ],
      "answer": 1,
      "explanation": "Peptidoglycan in the cell wall is a hallmark of Bacteria; archaeal walls are built differently (and their membrane lipids also differ). Both domains are prokaryotes, so neither has a nucleus or mitochondria."
    },
    {
      "topic": "Ch. 28: Archaea & Bacteria",
      "question": "A microbe isolated from the Great Salt Lake grows only in extremely salty water and lacks peptidoglycan. It is most likely a:",
      "choices": [
        "Thermoacidophile",
        "Halophile",
        "Methanogen",
        "Cyanobacterium"
      ],
      "answer": 1,
      "explanation": "Halophiles are archaea that require very high salt concentrations, as in the Great Salt Lake or Dead Sea. Thermoacidophiles need hot, acidic conditions; methanogens live in oxygen-free habitats and make methane; cyanobacteria are Bacteria and have peptidoglycan."
    },
    {
      "topic": "Ch. 28: Archaea & Bacteria",
      "question": "An archaeon is collected from a hot sulfur spring at about 80 \u00b0C and pH 2. It is most likely a:",
      "choices": [
        "Thermoacidophile",
        "Halophile",
        "Methanogen",
        "Cyanobacterium"
      ],
      "answer": 0,
      "explanation": "Thermoacidophiles thrive in hot, acidic places such as sulfur springs. Nothing here indicates high salt (halophile) or methane production in an oxygen-free habitat (methanogen), and cyanobacteria are photosynthetic Bacteria, not archaea."
    },
    {
      "topic": "Ch. 28: Archaea & Bacteria",
      "question": "Methanogens are archaea that:",
      "choices": [
        "Live in hot, acidic springs and oxidize sulfur compounds",
        "Live without oxygen and make methane in swamps and cow guts",
        "Require extremely salty water such as the Dead Sea",
        "Carry out oxygen-releasing photosynthesis in surface waters"
      ],
      "answer": 1,
      "explanation": "Methanogens are strict anaerobes that make methane (often from CO2 and H2) in swamps, marshes, and animal digestive tracts. Hot acidic springs describe thermoacidophiles, very salty water describes halophiles, and oxygen-releasing photosynthesis describes cyanobacteria."
    },
    {
      "topic": "Ch. 28: Archaea & Bacteria",
      "question": "A gel-like layer outside the cell wall helps a pathogenic bacterium stick to tissues and resist being engulfed by white blood cells. This layer is the:",
      "choices": [
        "Capsule",
        "Nucleoid",
        "Plasmid",
        "Flagellum"
      ],
      "answer": 0,
      "explanation": "The capsule is a sticky outer layer that aids attachment and protects against phagocytosis. The nucleoid is the region holding the chromosome, a plasmid is a small extra DNA circle, and a flagellum is used for movement."
    },
    {
      "topic": "Ch. 28: Archaea & Bacteria",
      "question": "How do bacteria reproduce?",
      "choices": [
        "Mitosis followed by cytokinesis, as in eukaryotic cells",
        "Binary fission: the cell copies its chromosome and splits",
        "Meiosis producing haploid gametes that later fuse",
        "Endospore formation, which multiplies the number of cells"
      ],
      "answer": 1,
      "explanation": "Bacteria replicate their single circular chromosome and divide by binary fission into two genetically identical cells. Mitosis and meiosis are eukaryotic processes involving a nucleus and multiple chromosomes. An endospore is a dormant survival structure, and one cell forms one spore, so it does not multiply cell numbers."
    },
    {
      "topic": "Ch. 28: Archaea & Bacteria",
      "question": "A bacteriophage infects a bacterium, accidentally packages some of its DNA, and then carries that DNA into a second bacterium. This is:",
      "choices": [
        "Transformation",
        "Conjugation",
        "Binary fission",
        "Transduction"
      ],
      "answer": 3,
      "explanation": "Transduction is gene transfer carried by a virus. Transformation is uptake of free DNA from the environment, conjugation is direct transfer through a pilus between two bacteria, and binary fission is reproduction, not gene transfer."
    },
    {
      "topic": "Ch. 28: Archaea & Bacteria",
      "question": "Two bacteria connect by a sex pilus, and a plasmid is copied from one into the other. This is:",
      "choices": [
        "Conjugation",
        "Transformation",
        "Transduction",
        "Binary fission"
      ],
      "answer": 0,
      "explanation": "Conjugation is DNA transfer through direct cell-to-cell contact via a pilus. Transformation involves picking up free DNA from the surroundings; transduction uses a virus as the carrier; binary fission is cell division and adds no new genes."
    },
    {
      "topic": "Ch. 28: Archaea & Bacteria",
      "question": "Which describes the metabolism and ecological role of cyanobacteria?",
      "choices": [
        "They photosynthesize, releasing oxygen, and some fix nitrogen",
        "They oxidize sulfur compounds for energy at deep-sea hydrothermal vents",
        "They decompose dead matter and never carry out photosynthesis",
        "They are anaerobes that release methane into wetland sediments"
      ],
      "answer": 0,
      "explanation": "Cyanobacteria photosynthesize much like plants, releasing O2, and many fix N2, making them key producers and soil enrichers (they are also partners in some lichens). Sulfur oxidation at vents is chemoautotrophy, decomposition without photosynthesis does not fit a photosynthesizer, and methane release describes methanogens."
    },
    {
      "topic": "Ch. 28: Archaea & Bacteria",
      "question": "Cyanobacteria had a major effect on early Earth because they:",
      "choices": [
        "Released the oxygen that built up in Earth's atmosphere",
        "Produced the methane-rich atmosphere used by Miller and Urey",
        "Were the first eukaryotes, with a nucleus and organelles",
        "Gave rise to mitochondria through endosymbiosis"
      ],
      "answer": 0,
      "explanation": "Cyanobacterial photosynthesis released the O2 that accumulated in the atmosphere, allowing aerobic respiration and an ozone layer. The methane-rich atmosphere existed before cyanobacteria changed it, cyanobacteria are prokaryotes, and mitochondria came from aerobic heterotrophic bacteria, while cyanobacteria gave rise to chloroplasts."
    },
    {
      "topic": "Ch. 28: Archaea & Bacteria",
      "question": "Which set of diseases is caused by Streptococcus pyogenes?",
      "choices": [
        "Strep throat, scarlet fever, and necrotizing fasciitis",
        "Boils, toxic shock syndrome, and MRSA skin infections",
        "Diarrheal food infection from undercooked poultry and eggs",
        "The common cold and seasonal influenza"
      ],
      "answer": 0,
      "explanation": "S. pyogenes causes strep throat and scarlet fever and can cause \"flesh-eating\" necrotizing fasciitis. Boils, toxic shock syndrome, and MRSA are associated with Staphylococcus aureus; food infection from poultry and eggs is typical of Salmonella; colds and flu are viral."
    },
    {
      "topic": "Ch. 28: Archaea & Bacteria",
      "question": "MRSA, a cause of hard-to-treat skin and wound infections, is an antibiotic-resistant strain of:",
      "choices": [
        "Streptococcus pyogenes",
        "Staphylococcus aureus",
        "Salmonella",
        "Clostridium botulinum"
      ],
      "answer": 1,
      "explanation": "MRSA stands for methicillin-resistant Staphylococcus aureus. S. aureus also causes boils and toxic shock syndrome. S. pyogenes causes strep throat, Salmonella causes food infection, and C. botulinum causes botulism."
    },
    {
      "topic": "Ch. 28: Archaea & Bacteria",
      "question": "How does Salmonella food poisoning differ from foodborne botulism?",
      "choices": [
        "Salmonella illness comes from toxin already in the food; botulism needs live bacteria growing in the gut",
        "Salmonella illness is caused by a virus; botulism is caused by a misfolded protein",
        "Both are caused by one bacterial species growing at different temperatures",
        "Salmonella illness needs live bacteria growing in the gut; botulism comes from toxin already in the food"
      ],
      "answer": 3,
      "explanation": "Salmonella causes a food infection: living bacteria are swallowed and multiply in the intestine. In foodborne botulism, C. botulinum grows in the food and makes a neurotoxin before the food is eaten. The reversed pairing is wrong, Salmonella is a bacterium (not a virus) and botulinum is a bacterium (not a prion), and they are different species."
    },
    {
      "topic": "Ch. 28: Archaea & Bacteria",
      "question": "Why is botulism linked to improperly home-canned, low-acid foods?",
      "choices": [
        "C. botulinum is a strict aerobe that needs the air left in the jar",
        "Its heat-resistant endospores grow without oxygen and make toxin",
        "C. botulinum is easily killed by a short boil, so canning spreads it",
        "C. botulinum makes its toxin only in highly acidic fruits"
      ],
      "answer": 1,
      "explanation": "Endospores survive inadequate heating, and the sealed, oxygen-free, low-acid jar lets them germinate and produce botulinum toxin. The organism is anaerobic, not aerobic; its spores resist ordinary boiling; acidic foods inhibit it rather than favor it."
    },
    {
      "topic": "Ch. 28: Archaea & Bacteria",
      "question": "How do most antibiotics work?",
      "choices": [
        "By destroying viral capsids, which is why they also cure colds and flu",
        "By increasing the number of antibodies the immune system makes",
        "By dissolving the plasma membranes of all eukaryotic cells",
        "By blocking bacterial targets like cell-wall synthesis or ribosomes"
      ],
      "answer": 3,
      "explanation": "Antibiotics target features bacteria have and our cells lack (e.g., penicillin blocks peptidoglycan synthesis; others block 70S ribosomes), so they harm bacteria but not us. Viruses lack these targets, so antibiotics do not treat colds or flu. Antibiotics do not act by stimulating antibodies, and destroying eukaryotic membranes would harm the patient."
    },
    {
      "topic": "Ch. 28: Viruses & Prions",
      "question": "Which statement correctly distinguishes viruses from prions?",
      "choices": [
        "Viruses: nucleic acid in a protein coat; prions: misfolded protein only",
        "Prions have DNA but no protein coat; viruses have only protein",
        "Viruses are tiny cells lacking ribosomes; prions are fragments of cells",
        "Both reproduce by binary fission once they are inside host cells"
      ],
      "answer": 0,
      "explanation": "A virus is DNA or RNA inside a capsid (sometimes an envelope); a prion is just an abnormally folded protein. Prions lack nucleic acid, viruses always have it, neither is a cell, and neither undergoes binary fission."
    },
    {
      "topic": "Ch. 28: Viruses & Prions",
      "question": "Why are viruses called obligate intracellular parasites?",
      "choices": [
        "They can reproduce on their own but grow faster inside hosts",
        "They lack metabolic machinery and can replicate only in host cells",
        "They are bacteria that have adapted to living only inside other cells",
        "They always destroy every host cell they enter right away"
      ],
      "answer": 1,
      "explanation": "Viruses have no ribosomes or energy metabolism, so they must use a host cell's machinery to make new viruses; \"obligate\" means they have no other option. They cannot reproduce independently, they are not bacteria, and some infections are latent rather than immediately lethal to the cell."
    },
    {
      "topic": "Ch. 28: Viruses & Prions",
      "question": "Which is the correct order of stages in the reproduction of an enveloped animal virus such as rubella?",
      "choices": [
        "Entry \u2192 attachment \u2192 biosynthesis \u2192 uncoating \u2192 release by budding \u2192 assembly",
        "Attachment \u2192 entry \u2192 uncoating \u2192 biosynthesis \u2192 assembly \u2192 release by budding",
        "Attachment \u2192 uncoating \u2192 entry \u2192 assembly \u2192 biosynthesis \u2192 release by budding",
        "Uncoating \u2192 attachment \u2192 entry \u2192 biosynthesis \u2192 release by budding \u2192 assembly"
      ],
      "answer": 1,
      "explanation": "The virus first binds host receptors, enters the cell, and removes its capsid to free the genome; the host then makes viral nucleic acid and proteins; these are assembled into new viruses, which bud out of the cell. A virus cannot enter before attaching, cannot uncoat before entering, and cannot assemble before its parts are made."
    },
    {
      "topic": "Ch. 28: Viruses & Prions",
      "question": "How does an enveloped virus such as influenza obtain its envelope?",
      "choices": [
        "By building a peptidoglycan wall around its capsid",
        "By shedding its capsid during uncoating in the cytoplasm",
        "By budding through a host cell membrane as it leaves the cell",
        "By binding host receptors with its capsid proteins at entry"
      ],
      "answer": 2,
      "explanation": "As new viruses bud out, they wrap themselves in a piece of host membrane (for influenza, the plasma membrane) studded with viral proteins, which becomes the envelope. Peptidoglycan is a bacterial wall material; uncoating removes the capsid rather than adding an envelope; attachment happens at the start and does not produce an envelope."
    },
    {
      "topic": "Ch. 28: Viruses & Prions",
      "question": "What is antigenic drift in influenza viruses?",
      "choices": [
        "Swapping of whole gene segments between two strains in one host cell",
        "Conversion of normal host proteins into misfolded infectious forms",
        "Transfer of viral genes into bacteria by bacteriophages",
        "Small, gradual mutations in surface-protein genes"
      ],
      "answer": 3,
      "explanation": "Influenza's RNA genome mutates often; small changes in hemagglutinin and neuraminidase genes slowly alter the antigens, so immunity and vaccines become outdated. Swapping gene segments is antigenic shift, misfolded protein conversion describes prions, and phage gene transfer is transduction."
    },
    {
      "topic": "Ch. 28: Viruses & Prions",
      "question": "A pig is infected at the same time with a bird flu strain and a human flu strain, and a new strain emerges with gene segments from both. This is:",
      "choices": [
        "Antigenic drift",
        "Transduction",
        "Antigenic shift",
        "Prion conversion"
      ],
      "answer": 2,
      "explanation": "Antigenic shift is a sudden, major change when two strains infecting one cell exchange (reassort) RNA segments, producing a new subtype that can cause a pandemic. Drift is gradual point mutation; transduction moves bacterial DNA by phage; prions do not have genes."
    },
    {
      "topic": "Ch. 28: Viruses & Prions",
      "question": "Rhinoviruses are best known as the main cause of:",
      "choices": [
        "Seasonal influenza",
        "Strep throat",
        "The common cold",
        "Mad cow disease"
      ],
      "answer": 2,
      "explanation": "Rhinoviruses (\"rhino\" = nose) infect the upper respiratory tract and cause most common colds. Influenza is caused by influenza viruses, strep throat by Streptococcus pyogenes bacteria, and mad cow disease by a prion."
    },
    {
      "topic": "Ch. 28: Viruses & Prions",
      "question": "Which prion disease is correctly paired with the host it affects?",
      "choices": [
        "Scrapie: humans",
        "Kuru: sheep",
        "Chronic wasting disease: cattle",
        "BSE (mad cow disease): cattle"
      ],
      "answer": 3,
      "explanation": "BSE affects cattle. Scrapie affects sheep and goats, kuru affected humans (the Fore people of New Guinea), and chronic wasting disease affects deer and elk. Creutzfeldt-Jakob disease is another human prion disease."
    },
    {
      "topic": "Ch. 28: Viruses & Prions",
      "question": "How do prions cause disease?",
      "choices": [
        "Prions insert their DNA into neurons and direct the cell to make toxins",
        "Prions are bacteria that release a neurotoxin into the nervous system",
        "Misfolded prions make normal proteins misfold and clump in the brain",
        "Prions are viruses that bud from neurons and are cured by antibiotics"
      ],
      "answer": 2,
      "explanation": "Prions are infectious proteins: contact with a misfolded form converts normal protein into the misfolded form, which accumulates and leaves the brain spongy. Prions contain no DNA, are not bacteria, and are not viruses; antibiotics do not affect them."
    },
    {
      "topic": "Ch. 29: Protists",
      "question": "Which evidence supports the endosymbiotic origin of mitochondria and chloroplasts?",
      "choices": [
        "They are built from membranes made by the host cell's Golgi apparatus",
        "They are found in nearly all prokaryotic cells today",
        "They lack membranes and are made entirely of protein",
        "They have their own circular DNA and bacteria-like ribosomes"
      ],
      "answer": 3,
      "explanation": "Like bacteria, these organelles carry circular DNA, have ribosomes resembling bacterial ones, have a double membrane, and reproduce by a fission-like process. They are not built by the Golgi, prokaryotes do not have them, and both organelles are surrounded by membranes."
    },
    {
      "topic": "Ch. 29: Protists",
      "question": "Nearly all eukaryotes have mitochondria (or evidence of past mitochondria), but only some have chloroplasts. What does this suggest about the first eukaryotic cells?",
      "choices": [
        "Chloroplasts were acquired before mitochondria",
        "Mitochondria came from engulfed cyanobacteria",
        "Mitochondria were acquired before chloroplasts",
        "Eukaryotes evolved before the first prokaryotes"
      ],
      "answer": 2,
      "explanation": "If mitochondria were acquired first, all later eukaryotes would inherit them, while only the lineages that later engulfed a cyanobacterium would have chloroplasts, exactly the pattern seen. Chloroplasts (not mitochondria) came from cyanobacteria, mitochondria came from aerobic bacteria, and prokaryotes existed long before eukaryotes."
    },
    {
      "topic": "Ch. 29: Protists",
      "question": "Protists are best described as:",
      "choices": [
        "Prokaryotes that live mostly in aquatic environments",
        "A single closely related kingdom made up only of algae",
        "Eukaryotes that are not plants, animals, or fungi",
        "Multicellular heterotrophs with cell walls made of chitin"
      ],
      "answer": 2,
      "explanation": "Protists are a diverse, catch-all group of eukaryotes that do not fit the plant, animal, or fungal kingdoms; many are single-celled, some colonial or multicellular. They have nuclei (not prokaryotes), include heterotrophs and slime molds as well as algae and do not form one natural group, and chitin walls are typical of fungi."
    },
    {
      "topic": "Ch. 29: Protists",
      "question": "Euglena photosynthesizes in the light but can take in organic food when kept in the dark. Its nutrition is best described as:",
      "choices": [
        "Mixotrophic: both autotrophic and heterotrophic",
        "Strictly autotrophic: always makes its own food",
        "Chemoautotrophic: gets energy by oxidizing minerals",
        "Parasitic: always feeds on a living host"
      ],
      "answer": 0,
      "explanation": "Protists may be photoautotrophs (algae), heterotrophs by ingestion (protozoans) or absorption, or mixotrophs that switch between modes, as Euglena does. It is not strictly autotrophic because it feeds in the dark, it does not use inorganic chemical energy, and it is free-living."
    },
    {
      "topic": "Ch. 29: Protists",
      "question": "In the classification used in this course, which supergroup includes red algae, green algae such as Spirogyra, and land plants?",
      "choices": [
        "Chromalveolates",
        "Archaeplastids",
        "Excavates",
        "Opisthokonts"
      ],
      "answer": 1,
      "explanation": "Archaeplastids share chloroplasts descended directly from an engulfed cyanobacterium (primary endosymbiosis) and include red algae, green algae, and land plants. Chromalveolates include brown algae, diatoms, dinoflagellates, and ciliates; Excavates include Euglena; Opisthokonts include animals and fungi."
    },
    {
      "topic": "Ch. 29: Protists",
      "question": "In the classification used in this course, kelp, diatoms, dinoflagellates, and ciliates all belong to which supergroup?",
      "choices": [
        "Chromalveolates",
        "Archaeplastids",
        "Amoebozoans",
        "Excavates"
      ],
      "answer": 0,
      "explanation": "Chromalveolates include the stramenopiles (brown algae such as kelp, and diatoms) and the alveolates (dinoflagellates and ciliates, which have small sacs called alveoli beneath the membrane). Archaeplastids are red and green algae plus plants, Amoebozoans are amoebas and slime molds, and Excavates include Euglena."
    },
    {
      "topic": "Ch. 29: Protists",
      "question": "The supergroup Opisthokonts includes:",
      "choices": [
        "Land plants, green algae, and red algae",
        "Amoebas and plasmodial slime molds",
        "Diatoms, brown algae, and dinoflagellates",
        "Animals, fungi, and choanoflagellates"
      ],
      "answer": 3,
      "explanation": "Opisthokonts share a single posterior flagellum on motile cells (like animal sperm and choanoflagellates) and include animals and fungi. Plants and green or red algae are Archaeplastids, amoebas and slime molds are Amoebozoans, and diatoms, brown algae, and dinoflagellates are Chromalveolates."
    },
    {
      "topic": "Ch. 29: Protists",
      "question": "Which description fits Spirogyra?",
      "choices": [
        "Single-celled alga enclosed in a two-part glassy shell of silica",
        "Single-celled alga with two flagella lying in grooves of cellulose plates",
        "Large marine brown alga anchored by a holdfast with a stipe and blades",
        "Green alga in filaments with spiral, ribbon-like chloroplasts"
      ],
      "answer": 3,
      "explanation": "Spirogyra is a freshwater green alga whose unbranched filaments contain spiral chloroplasts; during conjugation, cells of adjacent filaments join through tubes and form zygotes. The silica shell describes diatoms, grooved flagella describe dinoflagellates, and the holdfast, stipe, and blades describe kelp."
    },
    {
      "topic": "Ch. 29: Protists",
      "question": "Kelp is best described as a:",
      "choices": [
        "Filamentous green alga with spiral chloroplasts found in ponds",
        "Large brown alga with a holdfast, stipe, and blades",
        "Single-celled alga with a silica shell made of two halves",
        "Single-celled alga that causes red tides with its toxins"
      ],
      "answer": 1,
      "explanation": "Kelps are the largest brown algae, anchored by a holdfast with a stemlike stipe and leaflike blades (often with air bladders), forming kelp forests. Spiral chloroplasts describe Spirogyra, silica shells describe diatoms, and red tides are caused by dinoflagellates."
    },
    {
      "topic": "Ch. 29: Protists",
      "question": "Diatoms are recognized by:",
      "choices": [
        "Two flagella, one of them wrapped in a groove around the cell",
        "A silica wall of two overlapping halves, like a box and lid",
        "Cilia covering the cell and two different kinds of nuclei",
        "A flexible protein pellicle, an eyespot, and one long flagellum"
      ],
      "answer": 1,
      "explanation": "Diatoms have glassy silica walls in two fitted halves; they are major photosynthetic phytoplankton, and their remains form diatomaceous earth. Grooved flagella describe dinoflagellates, cilia with two nuclear types describe ciliates, and a pellicle with eyespot describes Euglena."
    },
    {
      "topic": "Ch. 29: Protists",
      "question": "Which description fits dinoflagellates?",
      "choices": [
        "A silica shell of two halves; dead shells form diatomaceous earth",
        "Two flagella in grooves; some species cause red tides",
        "Many cilia and two types of nuclei; feed through an oral groove",
        "Pseudopodia for movement; engulf food by phagocytosis"
      ],
      "answer": 1,
      "explanation": "Dinoflagellates have one flagellum in a groove around the middle and one trailing, which makes them spin; many have cellulose plates. Population blooms cause toxic red tides, and some live inside corals as symbionts. The other options describe diatoms, ciliates, and amoebas."
    },
    {
      "topic": "Ch. 29: Protists",
      "question": "A Paramecium is a ciliate. Which features does it have?",
      "choices": [
        "Pseudopodia for movement and a single nucleus without types",
        "A silica shell and chloroplasts used for photosynthesis",
        "One flagellum, an eyespot, and chloroplasts from green algae",
        "Cilia, plus a macronucleus and one or more micronuclei"
      ],
      "answer": 3,
      "explanation": "Ciliates move and sweep food into an oral groove with cilia. The macronucleus controls everyday metabolism, while micronuclei are exchanged during conjugation. Pseudopodia describe amoebas, silica shells describe diatoms, and a flagellum with eyespot and chloroplasts describes Euglena."
    },
    {
      "topic": "Ch. 29: Protists",
      "question": "Which features characterize Euglena?",
      "choices": [
        "A pellicle, an eyespot, a flagellum, and chloroplasts",
        "A rigid silica shell in two halves and no flagella at all",
        "A holdfast, a stipe, and blades with air bladders",
        "Pseudopodia and food vacuoles but no chloroplasts"
      ],
      "answer": 0,
      "explanation": "Euglena is an excavate with a pellicle of protein strips beneath the membrane (letting it change shape), a light-sensing eyespot, a long flagellum, and chloroplasts acquired from a green alga. Silica shells are diatoms, holdfasts are kelp, and pseudopodia without chloroplasts describe amoebas."
    },
    {
      "topic": "Ch. 29: Protists",
      "question": "Which features characterize an Amoeba?",
      "choices": [
        "Pseudopodia, food vacuoles, and a contractile vacuole",
        "Cilia, an oral groove, and two different kinds of nuclei",
        "A flagellum, an eyespot, and chloroplasts for photosynthesis",
        "A diploid multinucleate plasmodium that later forms sporangia"
      ],
      "answer": 0,
      "explanation": "Amoebas (Amoebozoans) extend pseudopodia to crawl and engulf prey by phagocytosis, digest food in food vacuoles, and pump out excess water with a contractile vacuole. Cilia and two nuclear types describe ciliates, the eyespot and chloroplasts describe Euglena, and a plasmodium is a slime mold stage."
    },
    {
      "topic": "Ch. 29: Protists",
      "question": "In the life cycle of a plasmodial slime mold, what happens when food or moisture runs out?",
      "choices": [
        "The plasmodium splits into separate amoebae that aggregate into a slug",
        "The plasmodium becomes a dikaryotic mycelium that forms basidia",
        "The plasmodium releases diploid spores that grow directly into a plasmodium",
        "The plasmodium forms sporangia in which meiosis produces haploid spores"
      ],
      "answer": 3,
      "explanation": "The feeding stage is a diploid, multinucleate plasmodium (one mass of cytoplasm with many nuclei). Under stress it forms stalked sporangia; meiosis makes haploid spores, which germinate into amoeboid or flagellated cells that fuse to form a zygote, and the zygote grows into a new plasmodium. Aggregating separate amoebae describes cellular slime molds, a dikaryotic mycelium with basidia is a fungus, and the spores are haploid, not diploid."
    },
    {
      "topic": "Ch. 29: Fungi",
      "question": "Which combination of traits characterizes fungi?",
      "choices": [
        "Autotrophs that photosynthesize; cell walls of cellulose",
        "Heterotrophs that engulf food by phagocytosis; no cell walls",
        "Heterotrophs that absorb food; cell walls of peptidoglycan",
        "Absorptive heterotrophs with cell walls of chitin"
      ],
      "answer": 3,
      "explanation": "Fungi digest food outside their bodies with secreted enzymes and absorb the products; their walls contain chitin. Fungi do not photosynthesize, do not engulf food (that is typical of amoebas and animal cells), and peptidoglycan walls are found in bacteria."
    },
    {
      "topic": "Ch. 29: Fungi",
      "question": "The main body of a typical multicellular fungus consists of:",
      "choices": [
        "The mushroom cap and stalk, which carry out all the feeding",
        "A mycelium: a network of thread-like hyphae",
        "A holdfast, a stipe, and flat photosynthetic blades",
        "A single large multinucleate mass that crawls by streaming"
      ],
      "answer": 1,
      "explanation": "Hyphae branch to form a mycelium, which gives a large surface area for absorbing nutrients from soil, wood, or other food. A mushroom is only a short-lived reproductive structure made of tightly packed hyphae. Holdfasts and blades describe kelp, and a crawling multinucleate mass describes a plasmodial slime mold."
    },
    {
      "topic": "Ch. 29: Fungi",
      "question": "Baker's yeast (Saccharomyces), used in bread and beer fermentation, is classified as a(n):",
      "choices": [
        "Ascomycete",
        "Basidiomycete",
        "Lichen",
        "Plasmodial slime mold"
      ],
      "answer": 0,
      "explanation": "Yeasts are single-celled ascomycetes (sac fungi); they form ascospores in asci during sexual reproduction and bud asexually. Basidiomycetes are club fungi such as mushrooms, a lichen is a fungus-photosynthesizer partnership, and slime molds are protists, not fungi."
    },
    {
      "topic": "Ch. 29: Fungi",
      "question": "Under the microscope, a fungus is seen producing its sexual spores inside small sacs, usually eight spores per sac. This fungus is a(n):",
      "choices": [
        "Basidiomycete",
        "Ascomycete",
        "Lichen",
        "Mycorrhiza"
      ],
      "answer": 1,
      "explanation": "A sac containing spores is an ascus, the defining feature of ascomycetes (sac fungi), which include yeasts, morels, truffles, and Penicillium. Basidiomycetes form spores on the outside of club-shaped basidia; lichens and mycorrhizae are partnerships, not spore-producing structures."
    },
    {
      "topic": "Ch. 29: Fungi",
      "question": "In a mushroom (a basidiomycete), where are sexual spores produced?",
      "choices": [
        "Inside sacs called asci lining a cup-shaped fruiting body",
        "Inside sporangia formed when a plasmodium dries out",
        "Inside sori on the underside of leaflike fronds",
        "On club-shaped basidia lining the gills under the cap"
      ],
      "answer": 3,
      "explanation": "Basidiomycetes (club fungi) bear basidiospores, usually four, on the outside of basidia, which line the gills of the mushroom (the basidiocarp). Asci are found in ascomycetes, sporangia from a plasmodium belong to slime molds, and sori are found on ferns."
    },
    {
      "topic": "Ch. 29: Fungi",
      "question": "A lichen is a mutualistic association between:",
      "choices": [
        "A fungus and the roots of a vascular seed plant",
        "A moss and a nitrogen-fixing bacterium",
        "A coral polyp and a dinoflagellate",
        "A fungus and a green alga or cyanobacterium"
      ],
      "answer": 3,
      "explanation": "In a lichen, the photosynthetic partner supplies food and the fungus (usually an ascomycete) provides a protected, moist body and absorbs minerals. Fungus-plant root partnerships are mycorrhizae, and coral-dinoflagellate partnerships are a different symbiosis. Mosses are not lichens."
    },
    {
      "topic": "Ch. 29: Fungi",
      "question": "Why are lichens important ecologically?",
      "choices": [
        "They are the main decomposers of fallen wood in tropical forests",
        "They colonize bare rock and serve as air-quality indicators",
        "They help plant roots absorb water and phosphate",
        "They fix most of the carbon in open-ocean surface waters"
      ],
      "answer": 1,
      "explanation": "Lichens are pioneer organisms that grow on bare rock and slowly break it down, starting soil; because many are very sensitive to air pollution, they act as indicators of air quality. Wood decay is mainly done by free-living fungi, root absorption is the role of mycorrhizae, and open-ocean photosynthesis is done mostly by phytoplankton such as diatoms."
    },
    {
      "topic": "Ch. 29: Fungi",
      "question": "In a mycorrhizal association, what does each partner provide?",
      "choices": [
        "The plant provides minerals; the fungus provides sugars from photosynthesis",
        "The fungus digests the roots and supplies nothing back to the plant",
        "Fungi boost root uptake of water and minerals; plants give sugars",
        "The fungus supplies nitrogen fixed by its chloroplasts; the plant supplies water"
      ],
      "answer": 2,
      "explanation": "Mycorrhizae are mutualisms: the hyphae act as an enormous extension of the root system, increasing uptake of water and minerals such as phosphate, while the plant supplies carbohydrates from photosynthesis. Fungi cannot photosynthesize and have no chloroplasts, and a fungus that only harms the plant is a parasite, not a mutualist."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Which adaptation helped early land plants avoid drying out?",
      "choices": [
        "A waxy cuticle, with stomata for gas exchange",
        "Flagellated sperm that swim through films of water",
        "Rhizoids that anchor the plant to the soil",
        "Chlorophyll a, used to capture light energy"
      ],
      "answer": 0,
      "explanation": "Out of water, the main threat is desiccation; a waxy cuticle reduces water loss, and stomata let CO2 in while controlling water loss. Swimming sperm are a leftover dependence on water, rhizoids are for anchoring, and chlorophyll a is a photosynthetic pigment found in aquatic algae too."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Which characteristics do land plants share with green algae?",
      "choices": [
        "Chitin cell walls and glycogen as stored food",
        "Chlorophylls a and b, cellulose walls, and starch storage",
        "Chlorophylls a and c and the brown pigment called fucoxanthin",
        "Vascular tissue, seeds, and protected embryos"
      ],
      "answer": 1,
      "explanation": "Shared pigments, cell-wall chemistry, and food storage (along with DNA evidence) show that plants evolved from green algae (charophytes). Chitin walls and glycogen describe fungi, chlorophyll c and fucoxanthin describe brown algae and diatoms, and vascular tissue and seeds evolved later within land plants."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Which order of evolutionary innovations in land plants is correct?",
      "choices": [
        "Vascular tissue \u2192 protected embryo \u2192 flowers \u2192 seeds",
        "Protected embryo \u2192 vascular tissue \u2192 seeds \u2192 flowers",
        "Seeds \u2192 protected embryo \u2192 vascular tissue \u2192 flowers",
        "Protected embryo \u2192 seeds \u2192 vascular tissue \u2192 flowers"
      ],
      "answer": 1,
      "explanation": "All land plants protect the embryo (first stage, seen in mosses); vascular tissue then appeared (lycophytes and ferns); seeds came next (gymnosperms); flowers came last (angiosperms). Mosses have protected embryos but no vascular tissue, and ferns have vascular tissue but no seeds, so the other orders cannot be right."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "In the alternation of generations life cycle, the sporophyte generation:",
      "choices": [
        "Is haploid and makes gametes by meiosis",
        "Is diploid and makes gametes by mitosis",
        "Is diploid and makes spores by meiosis",
        "Is haploid and makes spores by mitosis"
      ],
      "answer": 2,
      "explanation": "The diploid sporophyte undergoes meiosis in sporangia to make haploid spores; a spore grows into a haploid gametophyte, which makes gametes by mitosis; fertilization restores the diploid zygote, which grows into a new sporophyte. Gametes come from the gametophyte by mitosis, never from meiosis, and spores come from meiosis in a diploid sporophyte."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "In mosses, the dominant (larger, longer-lived) generation is the:",
      "choices": [
        "Haploid gametophyte, with a dependent sporophyte attached",
        "Diploid sporophyte, with a tiny gametophyte living inside it",
        "Diploid sporophyte, with an independent heart-shaped gametophyte",
        "Haploid sporophyte, with a dependent diploid gametophyte"
      ],
      "answer": 0,
      "explanation": "The green, leafy moss plant is the gametophyte; the sporophyte is a stalk and capsule attached to it and nourished by it. A tiny dependent gametophyte describes seed plants, an independent heart-shaped gametophyte describes ferns, and sporophytes are always diploid."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Why are mosses usually short and found in moist places?",
      "choices": [
        "They lack chlorophyll, so they must grow only in deep shade",
        "Their seeds germinate only in standing water",
        "Their pollen is too heavy to be carried by the wind",
        "They lack vascular tissue, and sperm must swim to eggs"
      ],
      "answer": 3,
      "explanation": "Without lignified vascular tissue they cannot transport water or support a tall body, and fertilization requires a film of water for sperm to swim to the archegonium. Mosses are green and photosynthetic, and they produce neither seeds nor pollen."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "The brown dots on the underside of a fern frond are:",
      "choices": [
        "Sori: clusters of spore-producing sporangia",
        "Young gametophytes attached to the frond",
        "Seeds enclosed in a protective coat",
        "Pollen cones that release male gametophytes"
      ],
      "answer": 0,
      "explanation": "Sori are clusters of sporangia; inside them, meiosis produces haploid spores that are released and dispersed. Fern gametophytes grow separately on the ground, and ferns are seedless and do not produce pollen or cones."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "The fern gametophyte (prothallus) is:",
      "choices": [
        "Microscopic and dependent on the sporophyte for food",
        "The large leafy plant with fronds and a rhizome",
        "Diploid and formed directly from the zygote",
        "Small, heart-shaped, photosynthetic, and free-living"
      ],
      "answer": 3,
      "explanation": "The fern prothallus is a small free-living plant that makes its own food and produces archegonia and antheridia. A tiny dependent gametophyte is typical of seed plants, the large frond-bearing plant is the sporophyte, and the gametophyte is haploid and grows from a spore, not a zygote."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Which sequence correctly follows the fern life cycle?",
      "choices": [
        "Spore \u2192 sporophyte \u2192 sperm and egg \u2192 zygote \u2192 gametophyte",
        "Zygote \u2192 gametophyte \u2192 spore \u2192 sperm and egg \u2192 sporophyte",
        "Sperm and egg \u2192 spore \u2192 zygote \u2192 gametophyte \u2192 sporophyte",
        "Spore \u2192 gametophyte \u2192 sperm and egg \u2192 zygote \u2192 sporophyte"
      ],
      "answer": 3,
      "explanation": "A haploid spore grows into the heart-shaped gametophyte; its antheridia and archegonia produce sperm and eggs; sperm swim to the egg to form a diploid zygote, which grows into the leafy sporophyte, which forms sori and makes spores again. A spore cannot become a sporophyte, and a zygote always becomes a sporophyte, never a gametophyte."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Lycophytes such as club mosses differ from ferns in having:",
      "choices": [
        "No vascular tissue at all, just like the true mosses",
        "Microphylls: small leaves with a single vein",
        "Seeds produced in cones instead of spores in sporangia",
        "Flowers that are pollinated by insects rather than wind"
      ],
      "answer": 1,
      "explanation": "Lycophytes are seedless vascular plants with microphylls, while ferns have megaphylls (large leaves with branching veins). Despite the name, club mosses have vascular tissue, and like ferns they reproduce with spores, not seeds or flowers."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "How do gymnosperm seeds differ from angiosperm seeds?",
      "choices": [
        "Gymnosperm seeds develop inside a fruit; angiosperm seeds lie exposed on cone scales",
        "Gymnosperm seeds lie exposed on cone scales; angiosperm seeds develop inside a fruit",
        "Gymnosperms produce spores instead of seeds; angiosperms produce seeds",
        "Gymnosperm seeds have no embryo; angiosperm seeds have an embryo"
      ],
      "answer": 1,
      "explanation": "\"Gymnosperm\" means \"naked seed\": ovules sit on cone scales and are not enclosed. In angiosperms, ovules are inside an ovary that becomes the fruit. The reverse is wrong, both groups are seed plants, and every seed contains an embryo."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Which features are typical of conifers such as pines?",
      "choices": [
        "Broad leaves, seeds enclosed in fruits, insect pollination",
        "Fronds with sori, spores, and swimming sperm",
        "No vascular tissue, rhizoids, and a dominant gametophyte",
        "Needles with a thick cuticle, cones, and wind pollination"
      ],
      "answer": 3,
      "explanation": "Conifers are mostly evergreen gymnosperms whose needles, with their thick cuticles and sunken stomata, reduce water loss; seeds form on cone scales, and pollen is carried by wind. Fruits and insect pollination are angiosperm traits, fronds and sori are fern traits, and the last option describes mosses."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "Ginkgo biloba is a gymnosperm known for:",
      "choices": [
        "Fan-shaped deciduous leaves; separate male and female trees",
        "Needle-like leaves that stay green all winter, in wind-blown cones",
        "Seeds enclosed in a fleshy fruit that develops from an ovary",
        "Fronds that unroll from fiddleheads and bear sori underneath"
      ],
      "answer": 0,
      "explanation": "Ginkgo, the maidenhair tree, has distinctive fan-shaped deciduous leaves; trees are either male or female, and female trees produce fleshy-coated, foul-smelling seeds. Evergreen needles describe most conifers, a true fruit from an ovary describes angiosperms, and fiddleheads and sori are fern features."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "What advantage do seeds have over spores for reproduction on land?",
      "choices": [
        "A seed is a single cell, so it is lighter than a spore and travels farther",
        "A seed needs a film of water to germinate, while a spore does not",
        "A seed must germinate immediately, so it cannot be harmed by delay",
        "It holds a multicellular embryo, stored food, and a protective coat"
      ],
      "answer": 3,
      "explanation": "A spore is a single cell with little stored food; a seed packages an embryo, its food supply (endosperm or cotyledons), and a tough seed coat, so it can stay dormant and survive harsh conditions until germinating. Seeds are multicellular, they do not require free water for dispersal, and many can remain dormant for long periods."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "In a corn seed, which part stores food for the developing embryo?",
      "choices": [
        "Seed coat",
        "Radicle",
        "Endosperm",
        "Pollen tube"
      ],
      "answer": 2,
      "explanation": "The endosperm is the food-storage tissue in seeds such as corn (in many eudicots like beans, the cotyledons absorb and hold this food). The seed coat protects the seed, the radicle is the embryonic root, and the pollen tube delivers sperm to the ovule before a seed exists."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "The stamen of a flower consists of the:",
      "choices": [
        "Stigma, style, and ovary",
        "Sepals and petals",
        "Anther and filament",
        "Ovule and ovary wall"
      ],
      "answer": 2,
      "explanation": "The stamen is the male part: the anther makes pollen and the filament holds it up. The stigma, style, and ovary make up the carpel (pistil), the female part; sepals and petals are the outer, non-reproductive parts; ovules are inside the ovary."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "After fertilization in a flower, which parts become the fruit and the seeds?",
      "choices": [
        "The ovules become the fruit; the ovary becomes the seeds",
        "The ovary becomes the fruit; the ovules become the seeds",
        "The anther becomes the fruit; the pollen grains become the seeds",
        "The petals become the fruit; the sepals become the seeds"
      ],
      "answer": 1,
      "explanation": "Each fertilized ovule develops into a seed containing an embryo, and the surrounding ovary wall ripens into the fruit; for example, a pea pod is the ovary and the peas are seeds. Anthers, pollen, petals, and sepals do not become fruit or seeds; petals and sepals usually wither."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "A flower is bright red, tubular, has no scent, and produces abundant nectar. Its most likely pollinator is a:",
      "choices": [
        "Bee",
        "Hummingbird",
        "Night-flying moth",
        "Wind current"
      ],
      "answer": 1,
      "explanation": "Birds see red well but have a weak sense of smell, and their long bills reach nectar at the bottom of tubular flowers. Bees favor fragrant blue, yellow, or ultraviolet-marked flowers and see red poorly; moths visit pale, strongly scented flowers that open at night; wind-pollinated flowers are small and dull and produce no nectar."
    },
    {
      "topic": "Ch. 30: Plants",
      "question": "A fruit is small, dry, and covered with hooked spines. How are its seeds most likely dispersed?",
      "choices": [
        "By being eaten and later passed in an animal's droppings",
        "By floating on ocean currents to distant shores",
        "By catching on the fur or feathers of passing animals",
        "By gliding on wings or plumes in the wind"
      ],
      "answer": 2,
      "explanation": "Hooks and burrs catch on fur and feathers, so animals carry the fruit away and later brush it off. Fruits dispersed by being eaten are usually fleshy and colorful, ocean-dispersed fruits such as coconuts are large and buoyant, and wind-dispersed fruits are light and have wings or plumes."
    },
    {
      "topic": "Ch. 31: Animal Body Plans, Sponges & Cnidarians",
      "question": "Which set of characteristics is shared by all animals?",
      "choices": [
        "Multicellular, heterotrophic by ingestion, and lacking cell walls",
        "Multicellular, autotrophic, and with cellulose cell walls",
        "Multicellular, heterotrophic by absorption, with chitin cell walls",
        "Multicellular, bilaterally symmetric, and with a true coelom"
      ],
      "answer": 0,
      "explanation": "Animals are multicellular eukaryotes that eat (ingest) other organisms and whose cells lack walls; most also have muscle and nerve tissue and develop from an embryo. Autotrophy with cellulose walls describes plants, absorption with chitin walls describes fungi, and many animals (sponges, cnidarians, flatworms) are not bilateral coelomates."
    },
    {
      "topic": "Ch. 31: Animal Body Plans, Sponges & Cnidarians",
      "question": "Cephalization refers to:",
      "choices": [
        "Clustering of nerve tissue and sense organs at the head end",
        "Arrangement of body parts around a central axis like a wheel",
        "Division of the body into a series of repeated segments",
        "Presence of a fluid-filled body cavity lined with mesoderm"
      ],
      "answer": 0,
      "explanation": "Cephalization goes with bilateral symmetry and forward movement: the head meets the environment first, so sensory organs and a brain or ganglia cluster there. Arrangement around a central axis is radial symmetry, repeated units are segmentation, and a mesoderm-lined cavity is a coelom."
    },
    {
      "topic": "Ch. 31: Animal Body Plans, Sponges & Cnidarians",
      "question": "Which of these animals is radially symmetrical as an adult?",
      "choices": [
        "Planarian",
        "Earthworm",
        "Sea anemone",
        "Crab"
      ],
      "answer": 2,
      "explanation": "A sea anemone (cnidarian) has body parts arranged around a central mouth, so many planes divide it into similar halves; this suits a sessile animal that meets the environment from all sides. Planarians, earthworms, and crabs are bilaterally symmetric, with a distinct head end."
    },
    {
      "topic": "Ch. 31: Animal Body Plans, Sponges & Cnidarians",
      "question": "How do sponges differ from all the other animal groups covered in this course?",
      "choices": [
        "They are the only animals that are heterotrophic",
        "They lack true tissues, though their cells are specialized",
        "They are the only animals with radial symmetry",
        "They are the only animals that have a gastrovascular cavity"
      ],
      "answer": 1,
      "explanation": "Sponges are at the cellular level of organization: they have specialized cells (choanocytes, amoebocytes) but no true tissues or organs, and most are asymmetric. All animals are heterotrophs; cnidarians and adult echinoderms are radially symmetric; cnidarians and flatworms, not sponges, have a gastrovascular cavity."
    },
    {
      "topic": "Ch. 31: Animal Body Plans, Sponges & Cnidarians",
      "question": "What distinguishes deuterostomes from protostomes during development?",
      "choices": [
        "In deuterostomes the blastopore becomes the mouth; in protostomes it becomes the anus",
        "Deuterostomes have two germ layers; protostomes have three germ layers",
        "In deuterostomes the blastopore becomes the anus; in protostomes it becomes the mouth",
        "Deuterostomes lack a coelom; protostomes have a true coelom"
      ],
      "answer": 2,
      "explanation": "\"Protostome\" means \"first mouth\" (the first opening, the blastopore, becomes the mouth) and \"deuterostome\" means \"second mouth\" (the blastopore becomes the anus and the mouth forms later). Deuterostomes also tend to have radial, indeterminate cleavage and a coelom that forms from outpockets of the gut. Both groups have three germ layers, and both include coelomate animals."
    },
    {
      "topic": "Ch. 31: Animal Body Plans, Sponges & Cnidarians",
      "question": "An animal has three germ layers and bilateral symmetry, but no body cavity: mesoderm fills the space between gut and body wall. This body plan is called ___ and is seen in ___.",
      "choices": [
        "Pseudocoelomate; flatworms such as planarians",
        "Coelomate; segmented worms such as earthworms",
        "Acoelomate; flatworms such as planarians",
        "Acoelomate; cnidarians such as jellyfish"
      ],
      "answer": 2,
      "explanation": "Without a body cavity, the animal is acoelomate, as in flatworms. A pseudocoelom is a cavity only partly lined by mesoderm (roundworms); earthworms have a true coelom; cnidarians have only two germ layers, so the acoelomate label does not apply."
    },
    {
      "topic": "Ch. 31: Animal Body Plans, Sponges & Cnidarians",
      "question": "How does a sponge feed?",
      "choices": [
        "Tentacles armed with nematocysts capture prey and pass it to the mouth",
        "Flagellated collar cells pump water in and trap food particles",
        "A muscular pharynx extends from the underside to suck in food",
        "Tube feet pry open shellfish so the animal can digest the prey"
      ],
      "answer": 1,
      "explanation": "Sponges are sessile filter feeders: beating flagella of choanocytes (collar cells) move water in through pores into the central cavity and out the osculum, and the collars trap food, which is digested inside cells. Nematocyst-armed tentacles are cnidarian, an extending pharynx belongs to planarians, and tube feet prying shells belong to sea stars."
    },
    {
      "topic": "Ch. 31: Animal Body Plans, Sponges & Cnidarians",
      "question": "Cnidocytes are:",
      "choices": [
        "Stinging cells on cnidarian tentacles that contain nematocysts",
        "Flagellated collar cells that trap food particles in sponges",
        "Excretory flame cells found in planarians and other flatworms",
        "Mineral spicules that support and stiffen the bodies of sponges"
      ],
      "answer": 0,
      "explanation": "Cnidocytes, the defining cells of cnidarians, fire nematocysts (coiled threads that may be barbed or toxic) to capture prey or defend the animal. Collar cells (choanocytes) are sponge feeding cells, flame cells handle excretion in flatworms, and spicules are the sponge's support structures."
    },
    {
      "topic": "Ch. 31: Animal Body Plans, Sponges & Cnidarians",
      "question": "How do the polyp and medusa body forms of cnidarians differ?",
      "choices": [
        "Polyp: free-swimming, mouth down; medusa: attached, mouth up",
        "Polyp: three germ layers; medusa: only two germ layers",
        "Polyp: attached, mouth up; medusa: free-swimming, mouth down",
        "Polyp: a complete gut; medusa: a gastrovascular cavity"
      ],
      "answer": 2,
      "explanation": "Polyps (sea anemones, coral, hydra) are tube-shaped and usually sessile, with mouth and tentacles pointing up; medusae (jellyfish) are bell-shaped swimmers with the mouth and tentacles hanging down. Both forms have the same two tissue layers and the same single-opening gastrovascular cavity."
    },
    {
      "topic": "Ch. 31: Animal Body Plans, Sponges & Cnidarians",
      "question": "Corals are best described as:",
      "choices": [
        "Colonies of sponges whose spicules form reefs",
        "Free-swimming medusae that sting prey with their nematocysts",
        "Colonies of polyps that build calcium carbonate skeletons",
        "Echinoderms whose plates are cemented into reefs"
      ],
      "answer": 2,
      "explanation": "Coral reefs are built by colonial cnidarian polyps that secrete calcium carbonate; many depend on photosynthetic dinoflagellates living in their tissues. Sponges are not reef-building corals, a free-swimming medusa is a jellyfish, and echinoderms are a different phylum."
    },
    {
      "topic": "Ch. 31: Animal Body Plans, Sponges & Cnidarians",
      "question": "Which statement best contrasts a sponge's way of life with a cnidarian's?",
      "choices": [
        "Sponges filter food, digesting it in cells; cnidarians catch prey, digesting it in a cavity",
        "Sponges catch prey with stinging tentacles; cnidarians filter food with flagellated collar cells",
        "Sponges have nerve nets and true tissues; cnidarians lack true tissues",
        "Sponges are bilateral and mobile; cnidarians are asymmetrical and sessile"
      ],
      "answer": 0,
      "explanation": "Sponges are sessile filter feeders without tissues, and their digestion is intracellular. Cnidarians have true tissues, a nerve net, and stinging tentacles, and they digest prey extracellularly in a gastrovascular cavity with one opening. The other options swap these traits; sponges are usually asymmetrical, and cnidarians are radial."
    },
    {
      "topic": "Ch. 31: Protostomes & Echinoderms",
      "question": "Which group of protostomes is named for shedding (molting) its outer covering as it grows?",
      "choices": [
        "Ecdysozoans",
        "Trochozoans",
        "Deuterostomes",
        "Cnidarians"
      ],
      "answer": 0,
      "explanation": "Ecdysis means molting; ecdysozoans, including arthropods, shed their exoskeleton or cuticle as they grow. Trochozoans (molluscs, annelids, flatworms) do not molt, and deuterostomes and cnidarians are not protostomes."
    },
    {
      "topic": "Ch. 31: Protostomes & Echinoderms",
      "question": "Which features describe a planarian?",
      "choices": [
        "Parasitic flatworm with a scolex of hooks and no digestive system",
        "Free-living flatworm with eyespots and a gut with one opening",
        "Segmented worm with setae, a crop, and a gizzard",
        "Radially symmetric animal with tentacles and nematocysts"
      ],
      "answer": 1,
      "explanation": "Planarians live in fresh water, sense light with eyespots, have cerebral ganglia with two lateral nerve cords, and feed through a pharynx into a branched gastrovascular cavity with one opening. A scolex and no gut describe tapeworms, setae with crop and gizzard describe earthworms, and tentacles with nematocysts describe cnidarians."
    },
    {
      "topic": "Ch. 31: Protostomes & Echinoderms",
      "question": "Why can a tapeworm survive without a digestive system?",
      "choices": [
        "It photosynthesizes using algae living inside its tissues",
        "It filters plankton from water using flagellated collar cells",
        "It absorbs the host's digested food across its body surface",
        "It survives only a few days and never needs to feed"
      ],
      "answer": 2,
      "explanation": "The host has already digested the food, so the tapeworm simply absorbs nutrients through its body wall; it attaches with its hooked scolex. It has no photosynthetic partners, filter feeding with collar cells is a sponge trait, and tapeworms can live for years."
    },
    {
      "topic": "Ch. 31: Protostomes & Echinoderms",
      "question": "The segments of a tapeworm, each containing both male and female reproductive organs, are called:",
      "choices": [
        "Scolices",
        "Setae",
        "Nephridia",
        "Proglottids"
      ],
      "answer": 3,
      "explanation": "Proglottids are produced behind the scolex, and as they mature they fill with fertilized eggs and break off to leave the host in its feces. The scolex is the attachment end with hooks and suckers, setae are bristles on earthworms, and nephridia are earthworm excretory organs."
    },
    {
      "topic": "Ch. 31: Protostomes & Echinoderms",
      "question": "What are the three basic body features of molluscs?",
      "choices": [
        "Notochord, dorsal nerve cord, and postanal tail",
        "Jointed appendages, exoskeleton, and segmented body",
        "Visceral mass, mantle, and muscular foot",
        "Water vascular system, tube feet, and endoskeleton"
      ],
      "answer": 2,
      "explanation": "The visceral mass holds the internal organs, the mantle covers it and may secrete a shell, and the foot is used for movement (modified differently in each class). The other triples are the defining features of chordates, arthropods, and echinoderms."
    },
    {
      "topic": "Ch. 31: Protostomes & Echinoderms",
      "question": "An animal has a single coiled shell, crawls on a broad muscular foot, and scrapes algae from rocks with a toothed radula. It is a:",
      "choices": [
        "Bivalve",
        "Cephalopod",
        "Gastropod",
        "Crustacean"
      ],
      "answer": 2,
      "explanation": "Gastropods (snails and slugs) crawl on a ventral foot and feed with a radula; most have a single, often coiled, shell. Bivalves have two hinged shells and no radula, cephalopods have tentacles and a reduced or internal shell (except the nautilus), and crustaceans are arthropods with jointed legs."
    },
    {
      "topic": "Ch. 31: Protostomes & Echinoderms",
      "question": "Which features characterize cephalopods such as squid and octopuses?",
      "choices": [
        "Tentacles formed from the foot and complex eyes and brains",
        "Two hinged shells, no head, and filter feeding with gills",
        "A single coiled shell, a radula, and slow crawling on a foot",
        "Segmented body with setae and five pairs of hearts"
      ],
      "answer": 0,
      "explanation": "Cephalopods are active predators: their foot is modified into arms and tentacles around the head, a closed circulatory system supports their activity, they have complex eyes and brains, and they swim by jet propulsion. Two shells describe bivalves, a coiled shell with a crawling foot describes gastropods, and setae with five pairs of hearts describe earthworms."
    },
    {
      "topic": "Ch. 31: Protostomes & Echinoderms",
      "question": "Which features characterize bivalves such as clams and mussels?",
      "choices": [
        "Two hinged shells, no head, and filter feeding with gills",
        "One coiled shell, a radula, and a head with tentacles",
        "Tentacles around the head and swimming by jet propulsion",
        "Jointed legs, a chitin exoskeleton, and compound eyes"
      ],
      "answer": 0,
      "explanation": "Bivalves are enclosed in two hinged shells, lack a head and a radula, and strain food from water with their gills; many use a hatchet-shaped foot for digging. The other options describe gastropods, cephalopods, and arthropods."
    },
    {
      "topic": "Ch. 31: Protostomes & Echinoderms",
      "question": "In an earthworm's digestive tract, food is stored in the ___ and ground up in the ___.",
      "choices": [
        "Gizzard; crop",
        "Pharynx; typhlosole",
        "Crop; gizzard",
        "Typhlosole; pharynx"
      ],
      "answer": 2,
      "explanation": "Food moves from the mouth through the pharynx and esophagus to the crop, where it is stored, and then to the muscular gizzard, which grinds it with soil particles. The intestine's typhlosole, a fold, increases the surface area for absorption. The pharynx is for intake, not storage or grinding."
    },
    {
      "topic": "Ch. 31: Protostomes & Echinoderms",
      "question": "Which set of features describes earthworms (annelids)?",
      "choices": [
        "Unsegmented acoelomates with eyespots and a gut that has one opening",
        "Unsegmented animals with a mantle, a muscular foot, and a radula",
        "Segmented animals with jointed legs and a chitin exoskeleton",
        "Segmented coelomates with setae that breathe through moist skin"
      ],
      "answer": 3,
      "explanation": "Earthworms have repeated segments, a true coelom that acts as a hydrostatic skeleton, setae for gripping soil, blood in vessels pumped by hearts (aortic arches), nephridia in each segment, and they breathe through their moist skin. The other options describe flatworms, molluscs, and arthropods."
    },
    {
      "topic": "Ch. 31: Protostomes & Echinoderms",
      "question": "What are the three basic characteristics of arthropods?",
      "choices": [
        "A mantle, a visceral mass, and a muscular foot",
        "A notochord, a dorsal hollow nerve cord, and a postanal tail",
        "Jointed appendages, a chitin exoskeleton, and segmentation",
        "A water vascular system, tube feet, and an endoskeleton"
      ],
      "answer": 2,
      "explanation": "\"Arthropod\" means \"jointed foot\"; arthropods also have a chitinous exoskeleton that must be molted, and a segmented body, often fused into regions. The other triples define molluscs, chordates, and echinoderms."
    },
    {
      "topic": "Ch. 31: Protostomes & Echinoderms",
      "question": "An animal has two body regions, four pairs of walking legs, and no antennae. It is a(n):",
      "choices": [
        "Insect",
        "Crustacean",
        "Annelid",
        "Arachnid"
      ],
      "answer": 3,
      "explanation": "Arachnids (spiders, scorpions, ticks, mites) have a cephalothorax and abdomen, four pairs of legs, chelicerae and pedipalps, and no antennae. Insects have three body regions, three pairs of legs, and one pair of antennae; crustaceans have two pairs of antennae; annelids have no jointed legs."
    },
    {
      "topic": "Ch. 31: Protostomes & Echinoderms",
      "question": "Which features distinguish crustaceans from insects?",
      "choices": [
        "Crustaceans: mostly terrestrial, one pair of antennae, tracheae; insects: mostly aquatic, two pairs of antennae, gills",
        "Crustaceans: mostly aquatic, two pairs of antennae, gills; insects: mostly terrestrial, one pair of antennae, tracheae",
        "Crustaceans: no antennae, four pairs of legs, book lungs; insects: two pairs of antennae, gills",
        "Crustaceans: endoskeleton of plates; insects: exoskeleton of chitin and jointed legs"
      ],
      "answer": 1,
      "explanation": "Crabs, lobsters, and shrimp live mostly in water, breathe with gills, and have two pairs of antennae. Insects are mostly land-dwelling, breathe through tracheae, and have one pair of antennae, three pairs of legs, and usually wings. The swapped pairing is wrong; no antennae with four pairs of legs and book lungs describes arachnids; all arthropods, crustaceans included, have chitin exoskeletons."
    },
    {
      "topic": "Ch. 31: Protostomes & Echinoderms",
      "question": "Which combination describes echinoderms such as sea stars and sea urchins?",
      "choices": [
        "Deuterostomes with tube feet, an internal skeleton, and radial adults",
        "Protostomes with tube feet, a chitin exoskeleton, and bilateral adults",
        "Deuterostomes with a notochord, a dorsal nerve cord, and bilateral adults",
        "Protostomes with a mantle, a muscular foot, and radially symmetric adults"
      ],
      "answer": 0,
      "explanation": "Echinoderms are deuterostomes; their larvae are bilateral but adults have five-part radial symmetry, an endoskeleton of calcium carbonate plates or spines, and a water vascular system that operates their tube feet. They are not protostomes, they have no chitin exoskeleton, notochord, or nerve cord (those are chordate traits), and a mantle and foot are mollusc traits."
    },
    {
      "topic": "Ch. 31: Protostomes & Echinoderms",
      "question": "How does a sea star eat a clam?",
      "choices": [
        "It crushes the shells with its jointed mouthparts and swallows the pieces whole",
        "It stings the clam with nematocysts and then pulls it in with its tentacles",
        "It filters particles from the water around the clam with its gills",
        "It pries the shells apart with tube feet and everts its stomach into the clam"
      ],
      "answer": 3,
      "explanation": "Hundreds of tube feet, powered by the water vascular system, pull steadily on the two shells until a small gap opens; the sea star then everts its cardiac stomach through the gap and digests the soft body outside its own body. Jointed mouthparts belong to arthropods, nematocysts to cnidarians, and filter feeding with gills is how the clam itself feeds."
    },
    {
      "topic": "Ch. 32: Chordates & Vertebrates",
      "question": "Which four features do all chordates have at some point in their life cycle?",
      "choices": [
        "Vertebrae, jaws, lungs for breathing air, and four limbs",
        "Notochord, ventral solid nerve cord, gill filaments, and jointed legs",
        "Notochord, dorsal hollow nerve cord, pharyngeal slits, postanal tail",
        "Backbone, amniotic egg, hair, and a four-chambered heart"
      ],
      "answer": 2,
      "explanation": "These four traits define the chordates, though some are present only in the embryo (for example, humans have pharyngeal pouches and a tail as embryos). Vertebrae, jaws, lungs, limbs, amniotic eggs, and hair arose only in some later chordate groups, and a ventral solid nerve cord is typical of invertebrates such as annelids and arthropods."
    },
    {
      "topic": "Ch. 32: Chordates & Vertebrates",
      "question": "Lancelets are important for understanding chordates because they:",
      "choices": [
        "Are invertebrate chordates with all four chordate traits as adults",
        "Are the earliest vertebrates, with a bony backbone and jaws",
        "Are echinoderms that have a notochord only as larvae",
        "Are jawless fishes that parasitize other fishes with a sucking mouth"
      ],
      "answer": 0,
      "explanation": "Lancelets are small, fishlike filter feeders that burrow in sand with only the head sticking out; as adults they show a notochord, dorsal hollow nerve cord, pharyngeal slits, and postanal tail, but they have no vertebrae. They lack jaws and bone, they are not echinoderms, and the parasitic sucking mouth describes lampreys."
    },
    {
      "topic": "Ch. 32: Chordates & Vertebrates",
      "question": "Which order of evolutionary innovations along the vertebrate lineage leading to mammals is correct?",
      "choices": [
        "Jaws \u2192 vertebrae \u2192 amniotic egg \u2192 four limbs \u2192 hair and mammary glands",
        "Vertebrae \u2192 jaws \u2192 four limbs \u2192 amniotic egg \u2192 hair and mammary glands",
        "Vertebrae \u2192 four limbs \u2192 jaws \u2192 hair and mammary glands \u2192 amniotic egg",
        "Vertebrae \u2192 jaws \u2192 amniotic egg \u2192 four limbs \u2192 hair and mammary glands"
      ],
      "answer": 1,
      "explanation": "Jawless fishes have vertebrae but no jaws; jawed fishes add jaws; amphibians add four limbs; reptiles add the amniotic egg; mammals add hair and mammary glands. Each group has all the traits that came before it on the tree, which is why amphibians have limbs but no amniotic egg."
    },
    {
      "topic": "Ch. 32: Chordates & Vertebrates",
      "question": "Which description fits the jawless fishes (lampreys and hagfishes)?",
      "choices": [
        "No jaws or paired fins and a cartilaginous skeleton",
        "Jaws, paired fins, a bony skeleton, and a swim bladder",
        "Jaws, a cartilaginous skeleton, and tough placoid scales",
        "Fleshy lobed fins supported by bones, with lungs in some"
      ],
      "answer": 0,
      "explanation": "Lampreys and hagfishes are the living jawless fishes: eel-shaped, without jaws or paired fins, with cartilage instead of bone; lampreys are often parasites with round sucking mouths, and hagfishes are scavengers. The other options describe ray-finned, cartilaginous, and lobe-finned fishes."
    },
    {
      "topic": "Ch. 32: Chordates & Vertebrates",
      "question": "Which set of features describes cartilaginous fishes such as sharks and rays?",
      "choices": [
        "A cartilage skeleton, placoid scales, and uncovered gill slits",
        "Bony skeleton, swim bladder, and gills covered by an operculum",
        "Fleshy lobed fins containing bones, with lungs in some species",
        "No jaws or paired fins, with a round sucking mouth"
      ],
      "answer": 0,
      "explanation": "Chondrichthyans have jaws but a cartilage skeleton, toothlike placoid scales, several uncovered gill slits, and no swim bladder (an oily liver aids buoyancy). The bony skeleton, swim bladder, and operculum describe ray-finned fishes; lobed fins describe lobe-finned fishes; no jaws describes lampreys and hagfishes."
    },
    {
      "topic": "Ch. 32: Chordates & Vertebrates",
      "question": "A fish has a bony skeleton, thin fins supported by bony rays, a swim bladder, and a bony flap covering its gills. It belongs to the:",
      "choices": [
        "Lobe-finned fishes",
        "Cartilaginous fishes",
        "Jawless fishes",
        "Ray-finned fishes"
      ],
      "answer": 3,
      "explanation": "Ray-finned fishes (most living fish, such as tuna and perch) have fins made of thin rays, a swim bladder for buoyancy, and an operculum over the gills. Lobe-finned fishes have fleshy fins with bones; cartilaginous fishes lack bone and swim bladders; jawless fishes lack jaws and paired fins."
    },
    {
      "topic": "Ch. 32: Chordates & Vertebrates",
      "question": "Why are lobe-finned fishes important in vertebrate evolution?",
      "choices": [
        "Their fins contain limb-like bones, and they gave rise to amphibians",
        "They were the first vertebrates to evolve jaws from gill arches",
        "They were the first vertebrates to lay amniotic eggs on land",
        "They gave rise to sharks and rays by losing their bony skeletons over time"
      ],
      "answer": 0,
      "explanation": "Lobe-finned fishes (lungfishes and coelacanths today) have fins with a bone pattern matching the upper arm, forearm, and wrist of tetrapods, and many ancestral forms had lungs, so they set the stage for the move to land. Jaws evolved earlier in the jawed fishes, amniotic eggs evolved later in reptiles, and sharks did not descend from lobe-finned fishes."
    },
    {
      "topic": "Ch. 32: Chordates & Vertebrates",
      "question": "Which innovations distinguish amphibians from fishes?",
      "choices": [
        "Gills only and a two-chambered heart with one atrium",
        "An amniotic egg with a shell and internal membranes",
        "Feathers, hollow bones, and constant body temperature",
        "Limbs, lungs, and a three-chambered heart"
      ],
      "answer": 3,
      "explanation": "Amphibians, the first tetrapods, have four limbs for moving on land, lungs (plus skin) for breathing air, and a three-chambered heart (two atria, one ventricle) that separates the lung circuit from the body circuit. A two-chambered heart with gills is the fish condition, the amniotic egg evolved in reptiles, and feathers belong to birds."
    },
    {
      "topic": "Ch. 32: Chordates & Vertebrates",
      "question": "Which are the three living groups of amphibians?",
      "choices": [
        "Frogs and toads, lizards, and caecilians",
        "Salamanders and newts, snakes, and lungfishes",
        "Frogs and toads, salamanders and newts, and caecilians",
        "Frogs and toads, salamanders and newts, and sea turtles"
      ],
      "answer": 2,
      "explanation": "Living amphibians are frogs and toads (tailless as adults), salamanders and newts (tailed), and caecilians (legless burrowers). Lizards, snakes, and turtles are reptiles, and lungfishes are lobe-finned fishes."
    },
    {
      "topic": "Ch. 32: Chordates & Vertebrates",
      "question": "In the amniotic egg, which extraembryonic membrane collects nitrogenous wastes?",
      "choices": [
        "Amnion",
        "Allantois",
        "Chorion",
        "Yolk sac"
      ],
      "answer": 1,
      "explanation": "The allantois stores wastes (and helps with gas exchange). The amnion encloses the embryo in fluid that cushions it and keeps it from drying out; the chorion lines the shell and exchanges gases; the yolk sac holds food. Together with a protective shell, these let the embryo develop on dry land."
    },
    {
      "topic": "Ch. 32: Chordates & Vertebrates",
      "question": "Which features distinguish birds from other reptiles?",
      "choices": [
        "Scaly skin made of the protein keratin",
        "An amniotic egg enclosed in a shell",
        "Lungs used for breathing air on land",
        "Feathers, hollow bones, and endothermy"
      ],
      "answer": 3,
      "explanation": "Birds are reptiles with feathers, lightweight hollow bones, endothermy (a constant warm body temperature), and a four-chambered heart, along with air sacs and a toothless beak. Keratin scales (birds still have them on their legs), shelled amniotic eggs, and lungs are shared with other reptiles, so they do not distinguish birds."
    },
    {
      "topic": "Ch. 32: Chordates & Vertebrates",
      "question": "Which features distinguish mammals from reptiles?",
      "choices": [
        "An amniotic egg and lungs for breathing air",
        "Four limbs and a bony skeleton",
        "Hair and mammary glands that produce milk",
        "Internal fertilization and a backbone"
      ],
      "answer": 2,
      "explanation": "Only mammals have hair and mammary glands; they are also endothermic with a diaphragm and differentiated teeth. The amniotic egg, lungs, four limbs, bony skeleton, internal fertilization, and backbone are all shared with reptiles."
    },
    {
      "topic": "Ch. 32: Chordates & Vertebrates",
      "question": "A mammal lays leathery-shelled eggs, and its young lick milk from patches of skin because it has no nipples. It is a:",
      "choices": [
        "Marsupial",
        "Placental mammal",
        "Monotreme",
        "Reptile"
      ],
      "answer": 2,
      "explanation": "Monotremes (platypus and echidnas) are the egg-laying mammals; they have hair and mammary glands but no nipples. Marsupials give birth to tiny, undeveloped young that finish developing in a pouch; placental mammals nourish the embryo through a placenta for a long gestation; reptiles do not produce milk."
    },
    {
      "topic": "Ch. 32: Chordates & Vertebrates",
      "question": "Which set of features characterizes primates?",
      "choices": [
        "Hooves, horns, and eyes on the sides of the head",
        "Claws on all digits, a long snout, and a strong sense of smell",
        "Flippers, blubber, and echolocation",
        "Opposable thumbs, nails, and forward-facing eyes"
      ],
      "answer": 3,
      "explanation": "Primates are adapted to life in trees: grasping hands and feet with opposable thumbs, flat nails instead of claws, forward-facing eyes for depth perception, color vision, and large brains. Hooves and side-facing eyes describe grazing mammals, claws and a long snout with a keen nose describe many other mammals, and flippers, blubber, and echolocation describe marine mammals such as dolphins."
    }
  ]
};
