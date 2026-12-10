const questions = [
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
      'Which enzyme is used as "molecular glue" to join DNA fragments together in recombinant DNA technology?',
    options: ["Amylase", "Pepsin", "Reverse transcriptase", "DNA ligase"],
    answer: 3,
    description:
      "DNA ligase catalyzes the formation of phosphodiester bonds to join DNA fragments together.",
  },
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
