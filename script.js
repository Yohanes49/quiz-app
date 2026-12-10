const questions = [
  {
    question:
      "What is the study of imitating biological systems and natural designs to solve human engineering problems?",
    options: ["Bioinformatics", "Bioremediation", "Biomimicry", "Biometrics"],
    answer: 2,
    description:
      "Biomimicry is the practice of imitating models, systems, and elements of nature to solve human problems.",
  },
   {
    question:
      "The design of the Eastgate Centre in Harare, Zimbabwe, which regulates indoor temperature without conventional air conditioning, was inspired by:",
    options: [
      "Termite mounds",
      "Honeybee hives",
      "Beaver dams",
      "Weaverbird nests",
    ],
    answer: 0,
    description:
      "Termite mounds use passive ventilation chimneys to maintain steady internal temperatures, inspiring the Eastgate Centre.",
  },
  {
    question:
      "Engineers redesigned the front nose cone of Japan's Shinkansen bullet train to eliminate sonic tunnel booms by mimicking the beak of a:",
    options: ["Woodpecker", "Pelican", "Toucan", "Kingfisher"],
    answer: 3,
    description:
      "The kingfisher's streamlined beak enters water with minimal splash, inspiring a train nose that prevents tunnel shockwaves.",
  },
  {
    question:
      "Hook-and-loop fasteners (Velcro) were invented by George de Mestral after observing how which biological structure clung to his dog's fur?",
    options: ["Gecko setae", "Burdock burrs", "Spider silk", "Pinecones"],
    answer: 1,
    description:
      "Tiny hooks on burdock seed burrs caught on dog fur, directly inspiring Velcro hook-and-loop fasteners.",
  },
  {
    question:
      'The "Lotus Effect," utilized in self-cleaning paints and waterproof fabrics, is caused by:',
    options: [
      "Sticky sap secreted on leaf surfaces",
      "Rapid leaf vibration in the wind",
      "Microscopic wax-coated papillae creating superhydrophobicity",
      "High chlorophyll concentration",
    ],
    answer: 2,
    description:
      "Wax-coated microscopic bumps on lotus leaves repel water droplets, which roll off carrying dirt away.",
  },
  {
    question:
      "How are geckos able to climb vertical glass surfaces without leaving residue?",
    options: [
      "Millions of nanoscale split setae creating Van der Waals forces",
      "Secretion of liquid glue from toe pads",
      "Negative-pressure suction cups",
      "Sharp microscopic claws hooking into glass pores",
    ],
    answer: 0,
    description:
      "Millions of microscopic split hairs (setae) on gecko toes generate weak intermolecular Van der Waals attractions.",
  },
  {
    question:
      "Antimicrobial hospital surfaces (such as Sharklet) prevent bacterial colonization by imitating the microscopic diamond-shaped denticles of:",
    options: [
      "Crocodile scales",
      "Whale baleen",
      "Octopus tentacles",
      "Shark skin",
    ],
    answer: 3,
    description:
      "Microscopic diamond-shaped dermal denticles on shark skin physically prevent bacteria from attaching and forming biofilms.",
  },
  {
    question:
      "Which feature of humpback whale flippers inspired more efficient wind turbine blades and airplane wings?",
    options: [
      "Bioluminescent spots",
      "Leading-edge bumps (tubercles)",
      "Thick blubber insulation",
      "Cartilaginous joints",
    ],
    answer: 1,
    description:
      "Leading-edge bumps (tubercles) on humpback whale flippers improve lift, reduce drag, and prevent stalling in fluids.",
  },
  {
    question:
      "Painless microneedles used in modern medicine were modeled directly after the feeding apparatus of a:",
    options: [
      "Honeybee stinger",
      "Snake fang",
      "Mosquito proboscis",
      "Scorpion tail",
    ],
    answer: 2,
    description:
      "The serrated, ultra-thin mosquito proboscis minimizes nerve stimulation during skin penetration, inspiring painless needles.",
  },
  {
    question:
      "Spider dragline silk is studied by material scientists for making bulletproof vests and surgical sutures primarily because of its:",
    options: [
      "Exceptional tensile strength and elasticity",
      "High electrical conductivity",
      "Rapid biodegradability in acid",
      "Magnetic properties",
    ],
    answer: 0,
    description:
      "Spider dragline silk combines extreme tensile strength with high elasticity, outperforming many synthetic fibers by weight.",
  },
  {
    question:
      "Which biological structure inspired the development of sonar and ultrasonic navigation systems for submarines and visually impaired aids?",
    options: [
      "Owl feathers",
      "Eagle eyes",
      "Snake pit organs",
      "Bat echolocation",
    ],
    answer: 3,
    description:
      "Bats emit ultrasonic waves and interpret returning echoes to navigate, inspiring sonar and mobility aids.",
  },
  {
    question:
      "The design of lightweight, impact-resistant helmets and honeycomb sandwich panels in aerospace engineering mimics:",
    options: [
      "Coral reefs",
      "Hexagonal honeycomb cells of bees",
      "Turtle shells",
      "Snail shells",
    ],
    answer: 1,
    description:
      "Hexagonal honeycomb cells distribute mechanical stress evenly while using minimal structural material.",
  },
  {
    question:
      "Harvesting atmospheric water in arid desert regions using fog-collecting meshes was inspired by the bumpy shell of the:",
    options: [
      "Dung beetle",
      "Ladybug",
      "Namib Desert beetle",
      "Praying mantis",
    ],
    answer: 2,
    description:
      "Hydrophilic bumps and hydrophobic troughs on the Namib Desert beetle's back condense and channel fog droplets.",
  },
  {
    question:
      "Silent aircraft wing designs and low-noise fan blades have been developed by studying the serrated wing feathers of:",
    options: ["Owls", "Hummingbirds", "Albatrosses", "Falcons"],
    answer: 0,
    description:
      "Serrated edges on owl wing feathers break up air turbulence, allowing silent flight and quieter fan/wing designs.",
  },
  {
    question:
      "Bio-inspired adhesives that work underwater (used in surgical glues) are modeled after proteins secreted by:",
    options: ["Earthworms", "Starfish", "Jellyfish", "Marine mussels"],
    answer: 3,
    description:
      "Marine mussels secrete specialized catechol-rich proteins that form strong, water-resistant adhesive bonds on wet surfaces.",
  },
  {
    question:
      "Optical sensors and anti-reflective coatings for solar panels have been improved by mimicking the structure of:",
    options: [
      "Chameleon skin",
      "Moth eyes",
      "Firefly abdomens",
      "Peacock feathers",
    ],
    answer: 1,
    description:
      "Nanostructured bumps on moth eyes trap incoming light and prevent reflection, inspiring anti-reflective coatings.",
  },
  {
    question:
      "Boxfish body shape inspired Mercedes-Benz to design a concept car with:",
    options: [
      "Solar-powered wheels",
      "Amphibious swimming capability",
      "Low aerodynamic drag and high structural rigidity",
      "Self-healing paint",
    ],
    answer: 2,
    description:
      "The boxfish's streamlined yet rigid exoskeleton inspired an aerodynamic, structurally strong vehicle frame.",
  },
  {
    question:
      "Robotic arms with high flexibility and gripping precision for delicate surgery were modeled after the:",
    options: [
      "Elephant trunk and octopus arm",
      "Crab claw",
      "Kangaroo tail",
      "Giraffe neck",
    ],
    answer: 0,
    description:
      "Hydrostatic muscular structures in elephant trunks and octopus arms inspire soft, flexible robotic manipulators.",
  },
  {
    question:
      "Which biological mechanism inspired shock-absorbing materials used in black boxes and protective packaging?",
    options: [
      "Ostrich leg tendons",
      "Hippopotamus skin",
      "Crocodile jaw muscles",
      "Woodpecker skull and spongy bone structure",
    ],
    answer: 3,
    description:
      "Spongy bone and shock-absorbing tissues in woodpecker skulls protect the brain from high-impact deceleration.",
  },
  {
    question:
      "Structural coloration without chemical pigments, used in anti-counterfeit banknotes and displays, is inspired by:",
    options: [
      "Polar bear fur",
      "Morpho butterfly wings and peacock feathers",
      "Zebra stripes",
      "Flamingo feathers",
    ],
    answer: 1,
    description:
      "Microscopic nanostructures in Morpho butterfly wings and peacock feathers diffract light to create vivid colors without dyes.",
  },
  {
    question:
      "Self-healing concrete that uses dormant bacteria (Bacillus species) to precipitate limestone into cracks mimics:",
    options: [
      "Plant photosynthesis",
      "Muscle contraction",
      "Bone healing and shell formation in living organisms",
      "Nerve impulse transmission",
    ],
    answer: 2,
    description:
      "Bacillus bacteria activated by moisture precipitate calcium carbonate, mimicking natural biological healing and shell repair.",
  },
  {
    question:
      "Swarm robotics algorithms used in warehouse automation and drone coordination are derived from the collective behavior of:",
    options: [
      "Ants, bees, and schooling fish",
      "Solitary tigers",
      "Sloths",
      "Giant pandas",
    ],
    answer: 0,
    description:
      "Decentralized communication rules in ant colonies, beehives, and fish schools guide multi-robot coordination algorithms.",
  },
  {
    question:
      "Which natural adaptation inspired swimsuits (like Fastskin) designed to reduce water drag for competitive swimmers?",
    options: [
      "Dolphin blubber",
      "Penguin feathers",
      "Sea turtle flippers",
      "Dermal denticles of fast-swimming sharks",
    ],
    answer: 3,
    description:
      "Riblets modeled after fast-swimming shark denticles reduce water turbulence and drag along a swimmer's body.",
  },
  {
    question:
      "Synthetic photosystems designed to split water using sunlight to generate clean hydrogen fuel mimic:",
    options: [
      "Cellular respiration in mitochondria",
      "Light-dependent reactions in plant chloroplasts",
      "Fermentation in yeast",
      "Digestion in lysosomes",
    ],
    answer: 1,
    description:
      "Artificial leaf systems mimic light-dependent photosynthetic reactions in chloroplasts to split water into hydrogen and oxygen.",
  },
  {
    question:
      "Why is biomimicry considered an environmentally sustainable approach to innovation?",
    options: [
      "It eliminates the need for scientific testing",
      "It only uses synthetic plastics",
      "Natural systems have evolved over millions of years to operate efficiently with minimal energy and waste",
      "It prevents all genetic mutations",
    ],
    answer: 2,
    description:
      "Evolution optimizes biological systems to function at ambient temperatures using renewable materials and zero toxic waste.",
  },

  // Section 2: Biology and Technology / Biotechnology and Tools (26-55)
  {
    question:
      "Which term describes the integration of biological systems, living organisms, or derivatives thereof into technological applications?",
    options: ["Biotechnology", "Geology", "Astrophysics", "Meteorology"],
    answer: 0,
    description:
      "Biotechnology harnesses cellular and biomolecular processes to develop technologies and products.",
  },
  {
    question:
      "A home urine pregnancy test detects the presence of which specific hormone?",
    options: [
      "Estrogen",
      "Progesterone",
      "Luteinizing Hormone (LH)",
      "Human Chorionic Gonadotropin (hCG)",
    ],
    answer: 3,
    description:
      "Developing placental cells secrete Human Chorionic Gonadotropin (hCG), which is excreted in urine early in pregnancy.",
  },
  {
    question:
      "What is the biological recognition component inside a standard home pregnancy test strip?",
    options: [
      "Restriction enzymes",
      "Monoclonal antibodies specific to hCG",
      "DNA polymerase",
      "Bacterial plasmids",
    ],
    answer: 1,
    description:
      "Monoclonal antibodies immobilized on the test strip bind specifically to hCG molecules to produce a visible color line.",
  },
  {
    question:
      "How does a digital blood glucometer measure glucose levels in a drop of blood?",
    options: [
      "By counting red blood cells optically",
      "By boiling the blood sample",
      "By measuring electrical current generated when glucose oxidase reacts with glucose",
      "By measuring blood pH with litmus paper",
    ],
    answer: 2,
    description:
      "Glucose oxidase oxidizes blood glucose, generating an electrical current proportional to the glucose concentration.",
  },
  {
    question:
      "Which laboratory technique is used to amplify millions of copies of a specific DNA segment in a short time?",
    options: [
      "Polymerase Chain Reaction (PCR)",
      "Gel electrophoresis",
      "Chromatography",
      "Centrifugation",
    ],
    answer: 0,
    description:
      "PCR uses repeated thermal cycling to exponentially amplify a specific target sequence of DNA.",
  },
  {
    question:
      "The heat-stable enzyme Taq polymerase used in PCR is isolated from which organism?",
    options: [
      "Escherichia coli",
      "Saccharomyces cerevisiae",
      "Bacillus thuringiensis",
      "Thermus aquaticus",
    ],
    answer: 3,
    description:
      "Thermus aquaticus lives in hot springs, so its Taq polymerase survives the ~95°C DNA denaturation step in PCR.",
  },
  {
    question:
      "In gel electrophoresis, DNA fragments move toward the positive electrode (anode) because:",
    options: [
      "DNA bases are positively charged",
      "Phosphate groups in the DNA backbone carry a negative charge",
      "Agarose gel pushes DNA forward",
      "Hydrogen bonds attract electrons",
    ],
    answer: 1,
    description:
      "Negatively charged phosphate groups in the DNA sugar-phosphate backbone pull DNA toward the positive anode.",
  },
  {
    question:
      "During gel electrophoresis, smaller DNA fragments travel faster than larger fragments because:",
    options: [
      "They have a stronger negative charge per base pair",
      "They are circular rather than linear",
      "They experience less frictional resistance through the porous gel matrix",
      "They are attracted to the cathode",
    ],
    answer: 2,
    description:
      "Shorter DNA fragments navigate through the microscopic pores of agarose gel with less friction than long fragments.",
  },
  {
    question:
      'Which enzymes act as "molecular scissors" to cut DNA at specific palindromic recognition sequences?',
    options: [
      "Restriction endonucleases",
      "DNA ligases",
      "RNA polymerases",
      "Helicases",
    ],
    answer: 0,
    description:
      "Restriction endonucleases recognize specific palindromic nucleotide sequences and cleave double-stranded DNA.",
  },
  {
    question:
      'Which enzyme is used as "molecular glue" to join DNA fragments together in recombinant DNA technology?',
    options: ["Amylase", "Pepsin", "Reverse transcriptase", "DNA ligase"],
    answer: 3,
    description:
      "DNA ligase catalyzes the formation of phosphodiester bonds to join DNA fragments together.",
  },
  {
    question: "Human insulin is mass-produced commercially today using:",
    options: [
      "Extraction from pig and cow pancreases exclusively",
      "Genetically engineered E. coli bacteria containing the human insulin gene",
      "Chemical synthesis from petroleum",
      "Blood donations from healthy volunteers",
    ],
    answer: 1,
    description:
      "Recombinant E. coli engineered with the human insulin gene safely produces pure human insulin at industrial scale.",
  },
  {
    question:
      "Which medical imaging technology uses strong magnetic fields and radio waves to produce detailed soft-tissue images without ionizing radiation?",
    options: [
      "X-ray radiography",
      "Computed Tomography (CT)",
      "Magnetic Resonance Imaging (MRI)",
      "Positron Emission Tomography (PET)",
    ],
    answer: 2,
    description:
      "MRI aligns hydrogen protons using magnets and radio waves, generating detailed soft-tissue images without ionizing radiation.",
  },
  {
    question:
      "Which imaging technique relies on high-frequency sound waves reflected off internal organs and is safe for monitoring fetal development?",
    options: [
      "Ultrasound (Sonography)",
      "PET scan",
      "X-ray fluoroscopy",
      "Gamma camera scan",
    ],
    answer: 0,
    description:
      "Ultrasound uses high-frequency sound waves rather than radiation, making it safe for prenatal fetal imaging.",
  },
  {
    question: "A Positron Emission Tomography (PET) scan primarily measures:",
    options: [
      "Bone density using X-rays",
      "Blood pressure in arteries",
      "Electrical impulses in nerves",
      "Metabolic activity in tissues using radioactive tracers (such as fluorodeoxyglucose)",
    ],
    answer: 3,
    description:
      "PET scans detect gamma rays emitted by radioactive glucose tracers to map cellular metabolic activity.",
  },
  {
    question:
      "What is the key difference between a Scanning Electron Microscope (SEM) and a Transmission Electron Microscope (TEM)?",
    options: [
      "SEM uses light; TEM uses electrons",
      "SEM produces 3D images of specimen surfaces; TEM reveals internal ultrastructure of ultrathin sections",
      "SEM can view live cells; TEM only views dead cells",
      "TEM has lower magnification than a light microscope",
    ],
    answer: 1,
    description:
      "SEM scans specimen surfaces to yield 3D topographical views, while TEM passes electrons through thin slices for internal detail.",
  },
  {
    question:
      "Which biometric technology identifies individuals based on unique patterns in the colored ring surrounding the pupil?",
    options: [
      "Fingerprint scanning",
      "Voice recognition",
      "Iris recognition",
      "DNA profiling",
    ],
    answer: 2,
    description:
      "Iris recognition captures the unique, complex trabecular patterns in the colored iris surrounding the pupil.",
  },
  {
    question:
      "In forensic science, DNA fingerprinting relies on analyzing highly variable regions of non-coding DNA known as:",
    options: [
      "Short Tandem Repeats (STRs) / VNTRs",
      "Exons",
      "Transfer RNAs",
      "Ribosomal proteins",
    ],
    answer: 0,
    description:
      "Short Tandem Repeats (STRs) vary greatly in repeat number between individuals, creating a unique genetic profile.",
  },
  {
    question: "What is a biosensor?",
    options: [
      "A purely mechanical thermometer",
      "A surgical scalpel made of titanium",
      "A pesticide used on crops",
      "An analytical device combining a biological component (enzyme, antibody) with a physicochemical detector to measure an analyte",
    ],
    answer: 3,
    description:
      "A biosensor pairs a biological recognition element (like an enzyme or antibody) with a physical transducer to measure signals.",
  },
  {
    question:
      "Which microorganism is traditionally and industrially used in baking and ethanol biofuel production via fermentation?",
    options: [
      "Plasmodium falciparum",
      "Saccharomyces cerevisiae",
      "Mycobacterium tuberculosis",
      "Vibrio cholerae",
    ],
    answer: 1,
    description:
      "Brewer's/baker's yeast (Saccharomyces cerevisiae) ferments sugars into carbon dioxide and ethanol.",
  },
  {
    question:
      "Monoclonal antibodies are produced by fusing specific B-lymphocytes with myeloma (cancer) cells to form:",
    options: ["Zygotes", "Bacteriophages", "Hybridomas", "Plastids"],
    answer: 2,
    description:
      "Fusing antibody-producing B cells with immortal myeloma cells creates hybridomas that produce identical monoclonal antibodies.",
  },
  {
    question:
      "What is the function of a fermenter (bioreactor) in industrial biotechnology?",
    options: [
      "To provide optimal temperature, pH, oxygen, and nutrients for large-scale growth of microorganisms",
      "To sterilize surgical instruments using radiation",
      "To sequence human genomes automatically",
      "To store frozen tissue samples",
    ],
    answer: 0,
    description:
      "Bioreactors maintain controlled temperature, pH, aeration, and nutrients to maximize microbial growth and product yield.",
  },
  {
    question:
      "Golden Rice was genetically engineered to synthesize beta-carotene (provitamin A) primarily to combat:",
    options: [
      "Iron-deficiency anemia",
      "Scurvy",
      "Rickets",
      "Childhood blindness and vitamin A deficiency",
    ],
    answer: 3,
    description:
      "Golden Rice produces beta-carotene, which the human body converts into vitamin A to prevent deficiency-related blindness.",
  },
  {
    question:
      "In CRISPR-Cas9 gene editing technology, what is the role of the guide RNA (gRNA)?",
    options: [
      "It cuts the double-stranded DNA directly",
      "It directs the Cas9 nuclease to the exact complementary target DNA sequence",
      "It repairs broken chromosomes",
      "It destroys messenger RNA in the cytoplasm",
    ],
    answer: 1,
    description:
      "Guide RNA (gRNA) binds to a complementary target DNA sequence, guiding the Cas9 enzyme to make a precise cut.",
  },
  {
    question:
      "Which technique separates proteins or nucleic acids based on their size and electrical charge?",
    options: ["Distillation", "Titration", "Electrophoresis", "Filtration"],
    answer: 2,
    description:
      "Electrophoresis separates charged macromolecules through a gel matrix according to size and net electric charge.",
  },
  {
    question:
      "Computed Tomography (CT) scans differ from standard X-rays because CT scans:",
    options: [
      "Take multiple X-ray images from different angles to construct 3D cross-sectional slices",
      "Use sound waves instead of radiation",
      "Require no computer processing",
      "Can only image soft tissues like cartilage",
    ],
    answer: 0,
    description:
      "CT scanners rotate an X-ray source around the body and use computers to reconstruct cross-sectional 3D images.",
  },
  {
    question:
      "Bioinformatics combines biology with which other field to analyze large genomic and proteomic datasets?",
    options: [
      "Civil engineering",
      "Astronomy",
      "Archeology",
      "Computer science and statistics",
    ],
    answer: 3,
    description:
      "Bioinformatics applies computational algorithms and statistics to store, analyze, and interpret biological data.",
  },
  {
    question: "What are stem cells?",
    options: [
      "Fully specialized nerve cells that cannot divide",
      "Undifferentiated cells capable of self-renewal and differentiating into specialized cell types",
      "Red blood cells lacking nuclei",
      "Bacterial spores",
    ],
    answer: 1,
    description:
      "Stem cells remain unspecialized while retaining the capacity to divide and differentiate into specialized cell types.",
  },
  {
    question:
      "Plant tissue culture (micropropagation) allows agriculturalists to:",
    options: [
      "Cross two unrelated animal species",
      "Grow plants without any water or minerals",
      "Produce thousands of genetically identical, disease-free plants rapidly from small explants",
      "Convert plants into fungi",
    ],
    answer: 2,
    description:
      "Micropropagation clones large numbers of uniform, pathogen-free plants rapidly from small tissue explants in sterile media.",
  },
  {
    question:
      "Which diagnostic test uses antigen-antibody interactions coupled with an enzyme that produces a color change to detect infections like HIV or hepatitis?",
    options: [
      "ELISA (Enzyme-Linked Immunosorbent Assay)",
      "MRI",
      "EKG",
      "Sonography",
    ],
    answer: 0,
    description:
      "ELISA uses enzyme-linked antibodies that trigger a measurable color change when a specific antigen or antibody is present.",
  },
  {
    question: "How does biology contribute to the advancement of technology?",
    options: [
      "By replacing all physical laws",
      "By stopping industrial manufacturing",
      "By eliminating the need for mathematics",
      "By providing models, enzymes, organisms, and structural principles that engineers adapt into tools",
    ],
    answer: 3,
    description:
      "Biology supplies natural designs, catalysts, and organisms that engineers translate into medical, industrial, and environmental tools.",
  },

  // Section 3: Impacts of Biology and Technology on Society and Environment (56-75)
  {
    question: "What is bioremediation?",
    options: [
      "Using chemical pesticides to eradicate insects",
      "Using living organisms (such as bacteria, fungi, or plants) to degrade or detoxify environmental pollutants",
      "Burning plastic waste in incinerators",
      "Building concrete dams across rivers",
    ],
    answer: 1,
    description:
      "Bioremediation employs microorganisms, fungi, or plants to break down or neutralize environmental pollutants.",
  },
  {
    question:
      "Which genus of bacteria is widely utilized in bioremediation to break down crude oil hydrocarbons after marine oil spills?",
    options: ["Streptococcus", "Treponema", "Pseudomonas", "Clostridium"],
    answer: 2,
    description:
      "Pseudomonas bacteria possess metabolic pathways capable of degrading petroleum hydrocarbons in oil spills.",
  },
  {
    question:
      "Excessive runoff of nitrate and phosphate fertilizers from farms into lakes causes:",
    options: [
      "Cultural eutrophication, algal blooms, and oxygen depletion (hypoxia)",
      "Acid rain",
      "Ozone layer thickening",
      "Salinization of mountain peaks",
    ],
    answer: 0,
    description:
      "Excess nitrates and phosphates stimulate rapid algal blooms; bacterial decomposition of dead algae depletes dissolved oxygen.",
  },
  {
    question:
      "How does the misuse and overuse of antibiotics accelerate antibiotic resistance in bacteria?",
    options: [
      "Antibiotics cause bacteria to intentionally mutate their genes",
      "Antibiotics strengthen bacterial cell walls directly",
      "Antibiotics turn viruses into bacteria",
      "Antibiotics kill susceptible bacteria, allowing pre-existing resistant variants to survive and multiply via natural selection",
    ],
    answer: 3,
    description:
      "Antibiotics kill susceptible bacteria, creating strong selective pressure that allows resistant mutants to survive and multiply.",
  },
  {
    question:
      "Bt crops (such as Bt cotton and Bt maize) are genetically modified to express a toxin from Bacillus thuringiensis that targets:",
    options: [
      "Grazing cattle",
      "Specific insect larvae (pests)",
      "Nitrogen-fixing soil bacteria",
      "Honeybees exclusively",
    ],
    answer: 1,
    description:
      "Bacillus thuringiensis produces Cry proteins toxic to specific insect larvae but harmless to humans and most vertebrates.",
  },
  {
    question:
      "Which of the following is a major ecological risk associated with genetically modified (GM) crops?",
    options: [
      "Immediate extinction of all soil earthworms",
      "Complete loss of chlorophyll in neighboring forests",
      'Gene flow (cross-pollination) of transgenes to wild relatives, creating "superweeds"',
      "Permanent acidification of the atmosphere",
    ],
    answer: 2,
    description:
      "Pollen transfer from GM crops to wild relatives can pass herbicide- or pest-resistance genes to weeds.",
  },
  {
    question: "How do mRNA vaccines protect humans against viral infections?",
    options: [
      "They deliver mRNA instructions for host cells to temporarily produce a harmless viral protein that triggers an immune response",
      "They inject live, active viruses into the bloodstream",
      "They permanently alter human chromosomal DNA",
      "They destroy all white blood cells",
    ],
    answer: 0,
    description:
      "mRNA vaccines instruct host ribosomes to temporarily make a viral antigen, training the immune system without live virus.",
  },
  {
    question:
      "Biogas technology converts animal manure and organic agricultural waste into methane fuel through:",
    options: [
      "Aerobic respiration",
      "Photosynthesis",
      "Fractional distillation",
      "Anaerobic digestion by methanogenic archaea/bacteria",
    ],
    answer: 3,
    description:
      "Methanogenic microbes break down organic waste anaerobically in digesters to generate methane-rich biogas.",
  },
  {
    question:
      "Which bacterium is classified as a high-risk biological weapon agent due to its ability to form highly resilient spores causing anthrax?",
    options: [
      "Lactobacillus bulgaricus",
      "Bacillus anthracis",
      "Rhizobium leguminosarum",
      "Acetobacter aceti",
    ],
    answer: 1,
    description:
      "Bacillus anthracis forms durable endospores that resist harsh environments and cause severe anthrax infection.",
  },
  {
    question: 'What is "dual-use research of concern" in biological sciences?',
    options: [
      "Research conducted simultaneously in two universities",
      "Using two microscopes on one slide",
      "Biological research intended for beneficial purposes that could also be misused to create biological weapons or harm public health",
      "Testing two fertilizers on one crop",
    ],
    answer: 2,
    description:
      "Dual-use research produces beneficial scientific knowledge that could also be misapplied to cause biological harm.",
  },
  {
    question:
      "Monoculture farming enabled by modern agro-technology increases vulnerability to:",
    options: [
      "Widespread crop devastation if a single pest or pathogen evolves to overcome the crop's resistance",
      "Soil nitrogen fixation",
      "Excessive biodiversity",
      "Increased pollination by wild insects",
    ],
    answer: 0,
    description:
      "Genetic uniformity across monoculture fields allows a single adapted pest or pathogen to devastate the entire crop.",
  },
  {
    question:
      "Biofuels such as bioethanol and biodiesel are considered renewable alternatives to fossil fuels because:",
    options: [
      "They are mined from deep underground rock formations",
      "They release zero gases when burned",
      "They require millions of years to form",
      "They are produced from recently grown plant biomass that absorbs atmospheric CO₂ during growth",
    ],
    answer: 3,
    description:
      "Biofuels recycle modern atmospheric carbon captured by plants, whereas fossil fuels release ancient sequestered carbon.",
  },
  {
    question:
      "How has modern biological technology positively impacted human life expectancy over the past century?",
    options: [
      "By eliminating all genetic mutations",
      "Through the development of vaccines, antibiotics, safe blood transfusions, and diagnostic imaging",
      "By stopping human aging completely",
      "By increasing atmospheric oxygen levels",
    ],
    answer: 1,
    description:
      "Vaccines, antibiotics, diagnostics, and blood banking drastically reduced mortality from infectious diseases and trauma.",
  },
  {
    question: "Phytoremediation involves using:",
    options: [
      "Synthetic detergents to wash contaminated soil",
      "X-rays to sterilize sewage",
      "Green plants to absorb, accumulate, or detoxify heavy metals and contaminants from soil and water",
      "Plastic sheets to cover landfills",
    ],
    answer: 2,
    description:
      "Phytoremediation uses plants to extract, stabilize, or detoxify heavy metals and organic pollutants from soil or water.",
  },
  {
    question:
      "Heavy use of broad-spectrum chemical insecticides can harm agricultural ecosystems by:",
    options: [
      "Killing beneficial non-target organisms such as pollinators (bees) and natural predators of pests",
      "Increasing soil humus content",
      "Preventing weeds from germinating",
      "Lowering soil salinity",
    ],
    answer: 0,
    description:
      "Non-selective chemical insecticides kill essential pollinators like bees and natural predators, disrupting ecosystem balance.",
  },
  {
    question:
      "Biological pest control (biocontrol) differs from chemical pest control because it:",
    options: [
      "Uses synthetic nerve agents",
      "Sterilizes the entire soil ecosystem",
      "Leaves toxic residues on harvested fruits",
      "Introduces natural predators, parasites, or pathogens to keep pest populations below damaging levels",
    ],
    answer: 3,
    description:
      "Biocontrol relies on natural ecological enemies (predators, parasitoids, pathogens) rather than synthetic toxic chemicals.",
  },
  {
    question:
      "What is bioaccumulation (biomagnification) of persistent pesticides like DDT?",
    options: [
      "Rapid breakdown of toxins in sunlight",
      "Increasing concentration of non-biodegradable toxins in tissues of organisms at successively higher trophic levels",
      "Excretion of all toxins through plant stomata",
      "Conversion of pesticides into vitamins",
    ],
    answer: 1,
    description:
      "Persistent fat-soluble toxins like DDT accumulate in tissues and become more concentrated up the food chain.",
  },
  {
    question:
      "Single-cell protein (SCP) production using microbes like Spirulina or Fusarium helps address global food security by:",
    options: [
      "Replacing all sunlight in greenhouses",
      "Eliminating the need for water in agriculture",
      "Producing protein-rich food supplements rapidly on minimal land using agricultural waste",
      "Turning sand into glucose",
    ],
    answer: 2,
    description:
      "Microbes grow rapidly in compact bioreactors on low-cost substrates to yield high-protein biomass for food or feed.",
  },
  {
    question:
      "Why are plastic polymers derived from petroleum a major environmental concern addressed by bioplastics?",
    options: [
      "Conventional plastics resist microbial degradation and persist in ecosystems for centuries, whereas bioplastics (like PHA/PLA) are biodegradable",
      "Petroleum plastics dissolve too quickly in rain",
      "Petroleum plastics are radioactive",
      "Bioplastics are made of heavy metals",
    ],
    answer: 0,
    description:
      "Conventional petroleum plastics resist microbial enzymes for centuries, whereas bioplastics break down naturally.",
  },
  {
    question: "How can genetic screening technologies benefit public health?",
    options: [
      "By curing all cancers instantaneously",
      "By preventing infectious diseases without hygiene",
      "By altering a person's blood type",
      "By enabling early detection of inherited disorders and personalized medicine tailored to a patient's genetic profile",
    ],
    answer: 3,
    description:
      "Genetic screening identifies inherited disease risks early, enabling preventive care and targeted therapies.",
  },

  // Section 4: Ethical Issues in Biology (76-100)
  {
    question:
      'In animal research ethics, what do the "Three Rs" (3Rs) proposed by Russell and Burch stand for?',
    options: [
      "Recycle, Reuse, Reduce",
      "Replacement, Reduction, Refinement",
      "Replication, Randomization, Regression",
      "Rescue, Rehabilitate, Release",
    ],
    answer: 1,
    description:
      "Russell and Burch defined the 3Rs framework as Replacement, Reduction, and Refinement for humane animal research.",
  },
  {
    question: 'Under the Three Rs of animal research, "Replacement" refers to:',
    options: [
      "Replacing sick laboratory mice with healthy ones",
      "Replacing cages every week",
      "Substituting conscious living animals with non-animal alternatives such as cell cultures, computer models, or invertebrates",
      "Replacing food pellets with liquid diets",
    ],
    answer: 2,
    description:
      "Replacement prioritizes non-animal methods like in vitro cell cultures or computer simulations over live sentient animals.",
  },
  {
    question: 'Under the Three Rs, "Reduction" involves:',
    options: [
      "Using improved experimental design and statistical analysis to obtain reliable data from the minimum number of animals",
      "Reducing the size of animal cages",
      "Reducing the amount of anesthesia given during surgery",
      "Reducing funding for animal welfare committees",
    ],
    answer: 0,
    description:
      "Reduction uses robust statistical planning and shared data to achieve valid results using fewer animals.",
  },
  {
    question: 'Under the Three Rs, "Refinement" means:',
    options: [
      "Refining crude oil for laboratory heating",
      "Selecting only purebred animals for testing",
      "Publishing papers in higher-impact journals",
      "Modifying husbandry and experimental procedures to minimize pain, suffering, and distress while enhancing animal welfare",
    ],
    answer: 3,
    description:
      "Refinement improves housing, anesthesia, and procedures to minimize animal pain and distress throughout studies.",
  },
  {
    question:
      'What is "informed consent" in human biomedical research and clinical trials?',
    options: [
      "Forcing patients to sign a waiver without explaining side effects",
      "Ensuring participants voluntarily agree to take part after fully understanding the study's purpose, procedures, risks, and benefits",
      "Paying doctors to enroll patients secretly",
      "Allowing family members to override an adult patient's refusal",
    ],
    answer: 1,
    description:
      "Informed consent protects participant autonomy by requiring full disclosure of risks, benefits, and voluntary participation.",
  },
  {
    question:
      'Which core principle of biomedical ethics requires healthcare professionals and researchers to "do no harm" (primum non nocere)?',
    options: ["Autonomy", "Justice", "Non-maleficence", "Fidelity"],
    answer: 2,
    description:
      "Non-maleficence obligates clinicians and researchers to avoid causing intentional or preventable harm.",
  },
  {
    question: 'The bioethical principle of "Autonomy" emphasizes:',
    options: [
      "Respecting an individual's right to make free, self-determined decisions about their own body and medical treatment",
      "Equal distribution of vaccines across all nations",
      "Maximizing hospital profits",
      "Conducting research without regulatory oversight",
    ],
    answer: 0,
    description:
      "Autonomy upholds each person's moral right to make independent choices regarding their health and bodily integrity.",
  },
  {
    question:
      "Which ethical principle demands fairness and equity in sharing the benefits and burdens of scientific research and healthcare?",
    options: ["Non-maleficence", "Confidentiality", "Paternalism", "Justice"],
    answer: 3,
    description:
      "Justice requires fair, equitable distribution of healthcare access and research risks and benefits across society.",
  },
  {
    question: 'What is "biopiracy"?',
    options: [
      "Stealing laboratory microscopes from universities",
      "Commercial patenting or exploitation of indigenous biological resources and traditional knowledge without permission or fair benefit-sharing",
      "Illegal fishing in international waters",
      "Downloading biology textbooks without paying",
    ],
    answer: 1,
    description:
      "Biopiracy is the unauthorized appropriation and patenting of indigenous genetic resources or traditional knowledge.",
  },
  {
    question:
      "Why is germline gene editing in humans (modifying sperm, eggs, or embryos) widely banned or restricted compared to somatic gene therapy?",
    options: [
      "Somatic gene therapy is impossible to perform",
      "Germline editing only works on plants",
      "Germline edits are heritable and passed to future generations who cannot consent, carrying unknown long-term genetic risks",
      "Somatic gene therapy alters a patient's children",
    ],
    answer: 2,
    description:
      "Germline modifications pass permanently to future offspring without their consent and carry unpredictable hereditary risks.",
  },
  {
    question:
      "What is the primary ethical concern surrounding reproductive human cloning?",
    options: [
      "High rates of developmental abnormalities, threats to human individuality/dignity, and safety risks to mother and child",
      "Clones would be invisible to X-rays",
      "Clones would have different DNA from the donor",
      "Cloning requires no laboratory equipment",
    ],
    answer: 0,
    description:
      "Reproductive cloning carries severe risks of developmental defects and raises profound concerns over human dignity and identity.",
  },
  {
    question:
      "In clinical trials, which phase tests a new drug or vaccine on a small group of healthy volunteers (20-80) primarily to assess safety and dosage?",
    options: ["Phase II", "Phase III", "Phase IV", "Phase I"],
    answer: 3,
    description:
      "Phase I clinical trials evaluate initial human safety, tolerability, and safe dosage ranges in a small volunteer group.",
  },
  {
    question:
      "What is the purpose of an Institutional Review Board (IRB) or Ethics Committee?",
    options: [
      "To market new pharmaceutical drugs to hospitals",
      "To review research proposals before they begin to ensure the rights, safety, and welfare of human or animal subjects are protected",
      "To grade university biology exams",
      "To patent genes on behalf of corporations",
    ],
    answer: 1,
    description:
      "IRBs independently review research protocols before initiation to safeguard human and animal welfare and ethics.",
  },
  {
    question: "Genetic discrimination occurs when:",
    options: [
      "Bacteria resist an antibiotic",
      "Mendel's laws fail to predict pea color",
      "Employers or insurance companies treat individuals unfairly based on genetic predisposition to diseases revealed by DNA testing",
      "Two species cannot interbreed",
    ],
    answer: 2,
    description:
      "Genetic discrimination involves unfair treatment by insurers or employers based on an individual's DNA test results.",
  },
  {
    question:
      "Why is patient confidentiality an essential ethical obligation in medical genetics?",
    options: [
      "Genetic information is sensitive and affects not only the patient but also biological relatives, risking stigma or discrimination if disclosed",
      "Doctors forget test results easily",
      "DNA sequences change every week",
      "It prevents patients from getting second opinions",
    ],
    answer: 0,
    description:
      "Genetic data reveals risks about both the individual and blood relatives, requiring strict privacy to prevent stigma or harm.",
  },
  {
    question:
      "What is the main ethical debate surrounding embryonic stem cell research?",
    options: [
      "Embryonic stem cells cannot divide in culture",
      "Embryonic stem cells come from adult skin",
      "They cause immediate allergic reactions in all patients",
      "Harvesting human embryonic stem cells typically involves the destruction of an early-stage human embryo (blastocyst)",
    ],
    answer: 3,
    description:
      "Extracting embryonic stem cells from a blastocyst destroys the early embryo, sparking moral debate over embryonic status.",
  },
  {
    question:
      "Induced Pluripotent Stem Cells (iPSCs) help resolve the ethical controversy of embryonic stem cells because:",
    options: [
      "They are harvested from animal embryos",
      "They are generated by reprogramming adult somatic cells (like skin cells) without destroying human embryos",
      "They require no laboratory culture",
      "They are synthetic plastics",
    ],
    answer: 1,
    description:
      "iPSCs reprogram adult somatic cells back into an embryonic-like pluripotent state without destroying human embryos.",
  },
  {
    question:
      "Why must genetically modified organisms (GMOs) undergo strict biosafety risk assessments before environmental release?",
    options: [
      "To ensure they grow slower than wild plants",
      "To guarantee they cannot photosynthesize",
      "To evaluate potential allergenicity, toxicity, and ecological impacts on non-target species and biodiversity",
      "To increase the price of seeds",
    ],
    answer: 2,
    description:
      "Biosafety assessments test GMOs for food safety, allergenicity, and unintended ecological effects before release.",
  },
  {
    question:
      "Which international agreement governs the safe handling, transport, and use of Living Modified Organisms (LMOs) resulting from modern biotechnology?",
    options: [
      "The Cartagena Protocol on Biosafety",
      "The Kyoto Protocol",
      "The Geneva Convention on War",
      "The Montreal Protocol on Ozone",
    ],
    answer: 0,
    description:
      "The Cartagena Protocol regulates transboundary movement and safe handling of Living Modified Organisms (LMOs).",
  },
  {
    question:
      "The Nagoya Protocol specifically addresses which ethical issue in global biology?",
    options: [
      "Nuclear weapon disarmament",
      "Space exploration rules",
      "Deep-sea oil drilling",
      "Fair and equitable sharing of benefits arising from the utilization of genetic resources (preventing biopiracy)",
    ],
    answer: 3,
    description:
      "The Nagoya Protocol establishes legal frameworks for fair and equitable benefit-sharing from genetic resources.",
  },
  {
    question:
      "Which of the following is considered scientific misconduct (unethical research behavior)?",
    options: [
      "Repeating an experiment to verify results",
      "Fabricating, falsifying, or plagiarizing experimental data",
      "Sharing raw data with peer reviewers",
      "Reporting negative results honestly",
    ],
    answer: 1,
    description:
      "Fabrication, falsification, and plagiarism violate scientific integrity and are classified as severe research misconduct.",
  },
  {
    question:
      'In clinical trials, what is a "placebo" and why is its use ethically regulated?',
    options: [
      "A toxic chemical used to induce illness",
      "A surgical robot",
      "An inactive substance given to a control group; ethically, it cannot be used if withholding proven effective treatment puts patients at serious risk",
      "A type of antibiotic",
    ],
    answer: 2,
    description:
      "Placebos serve as inactive controls, but ethics prohibit denying proven effective care when doing so risks serious harm.",
  },
  {
    question:
      "What ethical concern arises from mandatory labeling of genetically modified (GM) foods?",
    options: [
      "Balancing consumers' right to know and make informed dietary choices against potential unfounded stigma toward safe GM products",
      "Labeling changes the nutritional content of food",
      "Labels make food spoil faster",
      "Labels prevent digestion",
    ],
    answer: 0,
    description:
      "Mandatory GM labeling balances consumer transparency and choice against potential unfounded stigma toward safe foods.",
  },
  {
    question:
      "Beneficence in biomedical ethics requires researchers and clinicians to:",
    options: [
      "Keep all medical breakthroughs secret",
      "Prioritize animal testing over computer simulations",
      "Avoid treating rare diseases",
      "Act in the best interest of the patient or research participant by maximizing potential benefits and minimizing harms",
    ],
    answer: 3,
    description:
      "Beneficence requires acting proactively to promote the well-being and best interests of patients and participants.",
  },
  {
    question:
      "Why is public engagement and science communication ethically important in emerging technologies like synthetic biology and AI-driven genomics?",
    options: [
      "It allows scientists to avoid peer review",
      "Democratic societies need transparent, accurate information to debate ethical boundaries, regulations, and equitable access",
      "It replaces laboratory safety protocols",
      "It guarantees every experiment succeeds",
    ],
    answer: 1,
    description:
      "Public engagement ensures society can democratically evaluate risks, ethical limits, and fair access to powerful biotechnologies.",
  },
];

const descriptions = document.getElementById("descriptions");
const description = document.getElementById("description");
const correctOption = document.getElementById("correctOption");
const nextBtn = document.getElementById("next-btn");
const optionsContainer = document.getElementById("options");
const questionElement = document.getElementById("question");
const questionCount = document.getElementById("question-count");
const quizCard = document.querySelector(".quiz-card");
const resultContainer = document.getElementById("result-container");
const progress = document.getElementById("progress");
const timerElement = document.getElementById("timer");

let currentIndex = 0;
let score = 0;
let timeLeft = 15;
let timer;

function startTimer() {
  clearInterval(timer);

  timeLeft = 60;
  timerElement.textContent = `${timeLeft}s left`;
  timerElement.classList.remove("danger");

  timer = setInterval(function () {
    timeLeft--;

    timerElement.textContent = `${timeLeft}s left`;

    if (timeLeft <= 15) {
      timerElement.classList.add("danger");
    }

    if (timeLeft <= 0) {
      clearInterval(timer);
      timeExpired();
    }
  }, 1000);
}
function showQuestion() {
  descriptions.hidden = true;
  nextBtn.disabled = true;
  const progressPercent = ((currentIndex + 1) / questions.length) * 100;

  progress.style.width = `${progressPercent}%`;

  questionElement.textContent = `${currentIndex + 1}. ${questions[currentIndex].question}`;
  questionCount.textContent = `Question ${currentIndex + 1} of ${questions.length}`;

  optionsContainer.innerHTML = "";
  questions[currentIndex].options.forEach((option, index) => {
    const button = document.createElement("button");

    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;

    button.classList.add("option");
    button.addEventListener("click", () => {
      selectAnswer(index);
    });
    optionsContainer.appendChild(button);
  });
  startTimer();
}
function selectAnswer(selectedIndex) {
  clearInterval(timer);
  const correctIndex = questions[currentIndex].answer;

  const selectedButton = optionsContainer.children[selectedIndex];

  if (selectedIndex === correctIndex) {
    selectedButton.classList.add("correct");
    score++;
  } else {
    selectedButton.classList.add("wrong");

    optionsContainer.children[correctIndex].classList.add("correct");
  }
  for (const button of optionsContainer.children) {
    button.disabled = true;
  }
  descriptions.hidden = false;

  correctOption.textContent = String.fromCharCode(65 + correctIndex);
  description.textContent = questions[currentIndex].description;
  nextBtn.disabled = false;
}
nextBtn.addEventListener("click", function () {
  clearInterval(timer);
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    showQuestion();
  } else {
    const h3 = document.createElement("h3");
    const p = document.createElement("p");
    const correctAnswers = document.createElement("p");
    const wrongAnswers = document.createElement("p");
    const btn = document.createElement("button");
    const a = document.createElement("a");

    const resultStats = document.createElement("div");
    const totalQuestions = document.createElement("p");
    const scoreSection = document.createElement("div");

    const scoreCircle = document.createElement("div");
    const scoreLabel = document.createElement("span");
    const scoreValue = document.createElement("strong");
    const percentage = document.createElement("span");

    h3.classList.add("result-title");
    p.classList.add("result-subtitle");
    correctAnswers.classList.add("correct-answers");
    wrongAnswers.classList.add("wrong-answers");
    btn.classList.add("restart-btn");
    a.classList.add("home-btn");
    resultStats.classList.add("result-stats");
    scoreSection.classList.add("score-section");
    scoreCircle.classList.add("score-circle");
    scoreLabel.classList.add("score-label");
    scoreValue.classList.add("score-value");
    percentage.classList.add("percentage");

    quizCard.hidden = true;
    resultContainer.hidden = false;

    const percent = Math.round((score / questions.length) * 100);

    h3.textContent = "Quiz completed!";
    p.textContent = "Keep practicing. You'll do better next time.";

    correctAnswers.textContent = `Correct answers: ${score}`;
    wrongAnswers.textContent = `Wrong answers: ${questions.length - score}`;
    totalQuestions.textContent = `Total questions: ${questions.length}`;

    scoreLabel.textContent = "Your score";
    scoreValue.textContent = `${score} / ${questions.length}`;
    percentage.textContent = `${percent}%`;

    scoreCircle.style.setProperty("--score", `${percent}%`);

    scoreCircle.append(scoreLabel, scoreValue, percentage);
    resultStats.append(correctAnswers, wrongAnswers, totalQuestions);
    scoreSection.append(scoreCircle, resultStats);

    btn.textContent = "Restart quiz";

    btn.addEventListener("click", function () {
      currentIndex = 0;
      score = 0;

      resultContainer.innerHTML = "";
      resultContainer.hidden = true;
      quizCard.hidden = false;

      showQuestion();
    });

    a.textContent = "Go to home";
    a.href = "index.html";

    resultContainer.append(h3, p, scoreSection, btn, a);
  }
});
showQuestion();
