import type { PracticeQuiz, StudyNote } from '../types/study';

export const CLASS_6_NOTES: StudyNote[] = [
  {
    id: 'c6-math-fractions',
    grade: 6,
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Fractions, Ratios & Decimals',
    summary:
      'Understand how parts of a whole are represented, simplified, compared, and converted between fractions, ratios, and decimals.',
    readMinutes: 6,
    keyTakeaways: [
      'Equivalent fractions keep the same value when both numerator and denominator are multiplied or divided by the same non-zero number.',
      'To add or subtract unlike fractions, rewrite them using their Least Common Denominator (LCD).',
      'A ratio compares two quantities of the same unit, while decimals express fractions whose denominators are powers of 10.',
    ],
    sections: [
      {
        heading: '1. Simplifying and Comparing Fractions',
        explanation:
          'A fraction p/q is in simplest form when the Greatest Common Factor (GCF) of p and q is 1. To compare two fractions quickly, convert both to a common denominator or cross-multiply.',
        formulaOrRule: 'a/b = (a × k) / (b × k)   for any non-zero integer k',
        example:
          'Simplify 18/24: divide both 18 and 24 by their GCF (6) to get 3/4. Since GCF(3, 4) = 1, 3/4 is in lowest terms.',
      },
      {
        heading: '2. Adding and Subtracting Unlike Fractions',
        explanation:
          'Find the Least Common Multiple (LCM) of the denominators, adjust each numerator proportionally, and then add or subtract only the numerators.',
        formulaOrRule: 'a/b + c/d = (a×d + c×b) / (b×d)',
        example:
          'Add 1/4 + 2/3: LCD of 4 and 3 is 12. Rewrite as 3/12 + 8/12 = 11/12.',
      },
      {
        heading: '3. Ratios and Decimal Conversions',
        explanation:
          'A ratio a : b can be simplified just like a fraction a/b. To write a fraction as a decimal, scale its denominator to 10, 100, or 1000, or divide numerator by denominator.',
        formulaOrRule: '3/4 = (3 × 25) / (4 × 25) = 75/100 = 0.75',
        example:
          'A class has 12 boys and 18 girls. Divide both numbers by 6 to get the simplest ratio 2 : 3.',
      },
    ],
    relatedQuizId: 'quiz-c6-math',
  },
  {
    id: 'c6-sci-circuits',
    grade: 6,
    subject: 'Science',
    chapterNumber: 2,
    title: 'Electricity & Simple Circuits',
    summary:
      'Learn how electric cells power bulbs through closed loops, how switches control current, and why conductors and insulators behave differently.',
    readMinutes: 5,
    keyTakeaways: [
      'Electric current flows only when the circuit forms a complete, unbroken closed loop.',
      'An electric cell converts stored chemical energy into electrical energy between positive (+) and negative (-) terminals.',
      'Conductors (copper, aluminum) allow electric charge to flow; insulators (rubber, plastic, dry wood) block it.',
    ],
    sections: [
      {
        heading: '1. Components of a Simple Circuit',
        explanation:
          'Every working circuit needs four elements: a power source (cell or battery), conducting wires, a load (such as a bulb), and a switch to open or close the loop safely.',
        formulaOrRule: 'Closed Switch = Complete Path (Bulb Lights) | Open Switch = Broken Path (Bulb Off)',
        example:
          'Inside a flashlight, two cells connect positive-to-negative in series. Pressing the slide switch bridges the metal strip, completing the path to the bulb.',
      },
      {
        heading: '2. Inside a Bulb and Electric Cell',
        explanation:
          'A dry cell has a positive metal cap and a negative zinc base. Inside an incandescent bulb, a thin coiled tungsten filament heats up and glows when current passes through it.',
        example:
          'If a bulb’s thin filament wire snaps, the circuit inside the bulb breaks and we call the bulb fused—it will not light even with a fresh battery.',
      },
      {
        heading: '3. Conductors vs. Insulators',
        explanation:
          'Metals contain free-moving electrons that carry current effortlessly. Plastics and rubber hold their electrons tightly, which is why electrical cables are coated in colored PVC insulation.',
        example:
          'Testing a metal paperclip in a circuit turns the bulb on (conductor), whereas placing a plastic ruler in the gap leaves the bulb dark (insulator).',
      },
    ],
    relatedQuizId: 'quiz-c6-sci',
  },
  {
    id: 'c6-eng-parts-speech',
    grade: 6,
    subject: 'English',
    chapterNumber: 3,
    title: 'Parts of Speech & Sentence Structure',
    summary:
      'Identify the eight building blocks of English sentences, build clear clauses, and avoid common subject-verb agreement mistakes.',
    readMinutes: 5,
    keyTakeaways: [
      'Every complete sentence requires a subject (who or what) and a predicate (action or state).',
      'Singular subjects take singular verbs; plural subjects take plural verbs.',
      'Adjectives describe nouns, while adverbs modify verbs, adjectives, or other adverbs.',
    ],
    sections: [
      {
        heading: '1. The Eight Core Word Classes',
        explanation:
          'Nouns name people, places, things, or ideas; pronouns replace nouns; verbs express actions or states; adjectives describe nouns; adverbs modify actions or qualities; prepositions show relationships; conjunctions join ideas; interjections express sudden feeling.',
        example:
          'In "The curious student quickly solved the puzzle," "student" is a noun, "curious" is an adjective, "quickly" is an adverb, and "solved" is a verb.',
      },
      {
        heading: '2. Subject-Verb Agreement Rule',
        explanation:
          'Match the verb to the true subject of the sentence rather than a nearby noun inside a prepositional phrase.',
        formulaOrRule: 'Singular Subject + Verb-s (The dog runs) | Plural Subject + Base Verb (The dogs run)',
        example:
          '"The basket of apples is on the table." The true subject is "basket" (singular), not "apples".',
      },
      {
        heading: '3. Writing Clear Compound Sentences',
        explanation:
          'Use coordinating conjunctions (for, and, nor, but, or, yet, so) with a comma to connect two complete thoughts smoothly without creating run-on sentences.',
        example:
          '"I finished my science notes, and then I practiced five quiz questions."',
      },
    ],
    relatedQuizId: 'quiz-c6-eng',
  },
  {
    id: 'c6-soc-early-civilizations',
    grade: 6,
    subject: 'Social Studies',
    chapterNumber: 4,
    title: 'Maps, Globes & Early Civilizations',
    summary:
      'Read map scales and coordinates accurately, and explore why early human settlements grew along fertile river valleys.',
    readMinutes: 6,
    keyTakeaways: [
      'Maps use three essential components: distance (scale), direction (compass rose), and conventional symbols.',
      'Latitude lines run east–west parallel to the Equator; longitude lines run north–south between the poles.',
      'Early civilizations flourished near rivers because rivers provided water, fertile silt, and transport routes.',
    ],
    sections: [
      {
        heading: '1. Reading Maps and Coordinates',
        explanation:
          'A globe models Earth’s true spherical shape, while maps flatten regions onto paper for detailed study. A map’s scale relates distance on paper to real ground distance, and the grid of latitudes and longitudes pinpoints any location.',
        formulaOrRule: 'Equator = 0° Latitude | Prime Meridian = 0° Longitude',
        example:
          'If a map scale says 1 cm = 10 km, then two towns 4 cm apart on the map are 40 km apart in reality.',
      },
      {
        heading: '2. Why Early Civilizations Settled by Rivers',
        explanation:
          'After farming began, people no longer had to wander constantly for food. River valleys such as the Nile, Tigris-Euphrates, and Indus flooded seasonally, leaving behind nutrient-rich soil ideal for growing wheat and barley.',
        example:
          'Cities like Mohenjo-daro and Harappa built brick granaries, straight streets, and covered drainage systems supported by reliable river agriculture.',
      },
      {
        heading: '3. Life and Trade in Ancient Towns',
        explanation:
          'Food surpluses allowed some people to specialize as potters, weavers, metalworkers, and traders, using standardized weights and seals to organize exchange.',
        example:
          'Archaeologists found uniform stone weights and baked clay seals showing organized trade across ancient settlements.',
      },
    ],
    relatedQuizId: 'quiz-c6-soc',
  },
  {
    id: 'c6-cs-computer-basics',
    grade: 6,
    subject: 'Computer Science',
    chapterNumber: 5,
    title: 'Hardware, Software & Digital Files',
    summary:
      'Understand the Input-Process-Output cycle, distinguish hardware from software, and organize files and folders cleanly.',
    readMinutes: 5,
    keyTakeaways: [
      'Every computer follows the Input -> Process -> Output (IPO) cycle.',
      'Hardware includes physical parts you can touch; software consists of instructions and programs.',
      'RAM is temporary working memory, while SSDs and hard drives store files permanently.',
    ],
    sections: [
      {
        heading: '1. The Input-Process-Output (IPO) Cycle',
        explanation:
          'Input devices (keyboard, mouse, microphone) send data into the computer. The Central Processing Unit (CPU) processes that data using instructions, and output devices (monitor, printer, speakers) show the result.',
        formulaOrRule: 'Input (Data) -> CPU Processing -> Output (Useful Information)',
        example:
          'Typing 25 × 4 on a keyboard is Input; the CPU multiplying the numbers is Processing; showing 100 on the screen is Output.',
      },
      {
        heading: '2. Primary Memory vs. Secondary Storage',
        explanation:
          'RAM (Random Access Memory) holds programs while you are actively using them and clears when power turns off. Secondary storage (SSD, HDD, USB drive) keeps your documents and photos safely saved.',
        example:
          'Saving a school essay writes it from temporary RAM onto your permanent drive so you can open it again tomorrow.',
      },
      {
        heading: '3. Organizing Files and Extensions',
        explanation:
          'File extensions tell the operating system which program opens a file, while clear folder hierarchies make schoolwork easy to locate.',
        example:
          'Common extensions include .txt or .docx for documents, .jpg or .png for images, and .pdf for printable notes.',
      },
    ],
    relatedQuizId: 'quiz-c6-cs',
  },
];

export const CLASS_6_QUIZZES: PracticeQuiz[] = [
  {
    id: 'quiz-c6-math',
    grade: 6,
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Fractions, Ratios & Decimals Check',
    description: 'Practice simplifying fractions, adding unlike fractions, comparing ratios, and converting decimals.',
    estimatedMinutes: 5,
    relatedNoteId: 'c6-math-fractions',
    questions: [
      {
        id: 'c6m-1',
        prompt: 'What is 18/24 written in simplest form?',
        options: ['2/3', '3/4', '4/6', '6/8'],
        correctIndex: 1,
        explanation: 'Divide both numerator and denominator by their GCF (6): 18 ÷ 6 = 3 and 24 ÷ 6 = 4, giving 3/4.',
      },
      {
        id: 'c6m-2',
        prompt: 'Convert the fraction 3/5 into a decimal.',
        options: ['0.35', '0.5', '0.6', '0.75'],
        correctIndex: 2,
        explanation: 'Multiply numerator and denominator by 2 to get 6/10, which equals 0.6.',
      },
      {
        id: 'c6m-3',
        prompt: 'What is 1/4 + 1/2?',
        options: ['2/6', '3/4', '1/6', '2/4'],
        correctIndex: 1,
        explanation: 'Rewrite 1/2 as 2/4 so the denominators match. Then 1/4 + 2/4 = 3/4.',
      },
      {
        id: 'c6m-4',
        prompt: 'A class has 12 boys and 18 girls. What is the ratio of boys to girls in simplest form?',
        options: ['2 : 3', '3 : 2', '4 : 6', '6 : 9'],
        correctIndex: 0,
        explanation: 'Divide both 12 and 18 by 6 to get the simplest ratio 2 : 3.',
      },
      {
        id: 'c6m-5',
        prompt: 'Which decimal is the largest?',
        options: ['0.409', '0.49', '0.094', '0.45'],
        correctIndex: 1,
        explanation: 'Comparing tenths and hundredths: 0.490 > 0.450 > 0.409 > 0.094.',
      },
    ],
  },
  {
    id: 'quiz-c6-sci',
    grade: 6,
    subject: 'Science',
    chapterNumber: 2,
    title: 'Electricity & Simple Circuits Quiz',
    description: 'Test your understanding of electric cells, closed circuits, conductors, and insulators.',
    estimatedMinutes: 5,
    relatedNoteId: 'c6-sci-circuits',
    questions: [
      {
        id: 'c6s-1',
        prompt: 'Why does a bulb fail to light when a switch in the circuit is open?',
        options: [
          'The battery loses all its chemicals instantly',
          'The circuit path is broken so current cannot flow',
          'The bulb filament becomes an insulator',
          'Electricity only flows backward',
        ],
        correctIndex: 1,
        explanation: 'Electric current needs a continuous closed loop. An open switch leaves an air gap that breaks the path.',
      },
      {
        id: 'c6s-2',
        prompt: 'Which of the following is a good electrical conductor?',
        options: ['Dry wood', 'Plastic ruler', 'Copper wire', 'Rubber eraser'],
        correctIndex: 2,
        explanation: 'Copper is a metal with free electrons that conduct electricity easily; the others are insulators.',
      },
      {
        id: 'c6s-3',
        prompt: 'How many terminals does a standard dry electric cell have?',
        options: ['One', 'Two', 'Three', 'Four'],
        correctIndex: 1,
        explanation: 'Every electric cell has two terminals: a positive (+) metal cap and a negative (-) flat base.',
      },
      {
        id: 'c6s-4',
        prompt: 'Why are electrical wires covered with plastic or rubber?',
        options: [
          'To make wires heavier',
          'To increase electric current',
          'To insulate users from electric shock',
          'To stop light from escaping',
        ],
        correctIndex: 2,
        explanation: 'Plastic and rubber are insulators that keep current inside the metal conductor and protect people.',
      },
      {
        id: 'c6s-5',
        prompt: 'Which component in a circuit converts electrical energy into light?',
        options: ['Switch', 'Connecting wire', 'Electric bulb', 'Plastic casing'],
        correctIndex: 2,
        explanation: 'The electric bulb acts as the load, converting electrical energy into light and heat.',
      },
    ],
  },
  {
    id: 'quiz-c6-eng',
    grade: 6,
    subject: 'English',
    chapterNumber: 3,
    title: 'Parts of Speech & Grammar Check',
    description: 'Identify nouns, adjectives, adverbs, and fix subject-verb agreement in sentences.',
    estimatedMinutes: 5,
    relatedNoteId: 'c6-eng-parts-speech',
    questions: [
      {
        id: 'c6e-1',
        prompt: 'In "The student spoke clearly," what part of speech is the word "clearly"?',
        options: ['Noun', 'Adjective', 'Adverb', 'Preposition'],
        correctIndex: 2,
        explanation: '"Clearly" describes how the action "spoke" happened, making it an adverb.',
      },
      {
        id: 'c6e-2',
        prompt: 'Choose the correct verb: "The box of colored pencils ___ on the desk."',
        options: ['are', 'were', 'is', 'have'],
        correctIndex: 2,
        explanation: 'The true subject is the singular noun "box", not "pencils", so it takes the singular verb "is".',
      },
      {
        id: 'c6e-3',
        prompt: 'Which word in "Rohan bought a blue notebook" is an adjective?',
        options: ['Rohan', 'bought', 'blue', 'notebook'],
        correctIndex: 2,
        explanation: '"Blue" describes the noun "notebook", so it is an adjective.',
      },
      {
        id: 'c6e-4',
        prompt: 'Which word is a pronoun that can replace "Maya and Leo"?',
        options: ['He', 'She', 'They', 'It'],
        correctIndex: 2,
        explanation: '"They" is the plural pronoun replacing two people ("Maya and Leo").',
      },
      {
        id: 'c6e-5',
        prompt: 'Which sentence joins two complete thoughts correctly?',
        options: [
          'I finished my homework, I went outside.',
          'I finished my homework, and I went outside.',
          'I finished my homework and went outside, I played.',
          'Finished my homework and I went outside.',
        ],
        correctIndex: 1,
        explanation: 'Using a comma with the coordinating conjunction "and" properly connects two independent clauses.',
      },
    ],
  },
  {
    id: 'quiz-c6-soc',
    grade: 6,
    subject: 'Social Studies',
    chapterNumber: 4,
    title: 'Maps, Coordinates & Early Civilizations',
    description: 'Practice map scales, latitude/longitude basics, and ancient river valley history.',
    estimatedMinutes: 5,
    relatedNoteId: 'c6-soc-early-civilizations',
    questions: [
      {
        id: 'c6so-1',
        prompt: 'If a map scale is 1 cm = 15 km, what real distance does 3 cm represent?',
        options: ['15 km', '30 km', '45 km', '60 km'],
        correctIndex: 2,
        explanation: 'Multiply 3 cm by 15 km/cm to get 45 km.',
      },
      {
        id: 'c6so-2',
        prompt: 'Which imaginary line marks 0° latitude and divides Earth into Northern and Southern Hemispheres?',
        options: ['Prime Meridian', 'Equator', 'Tropic of Cancer', 'Arctic Circle'],
        correctIndex: 1,
        explanation: 'The Equator is the 0° latitude circle running east-west around the middle of Earth.',
      },
      {
        id: 'c6so-3',
        prompt: 'Why did early civilizations commonly develop near major rivers?',
        options: [
          'Rivers stopped all seasonal weather changes',
          'Rivers provided water, fertile soil, and transport',
          'Mountains could not be seen from rivers',
          'People wanted to avoid farming',
        ],
        correctIndex: 1,
        explanation: 'River water and fertile flood silt supported steady farming and trade.',
      },
      {
        id: 'c6so-4',
        prompt: 'What are the three main components shown on most reference maps?',
        options: [
          'Population, rainfall, and currency',
          'Scale (distance), direction, and symbols',
          'Rivers, mountains, and oceans only',
          'Latitude, climate, and crops',
        ],
        correctIndex: 1,
        explanation: 'Scale, direction (compass), and standardized symbols help readers interpret any map accurately.',
      },
      {
        id: 'c6so-5',
        prompt: 'What did food surpluses in ancient towns allow people to do?',
        options: [
          'Specialize in crafts like pottery, weaving, and trade',
          'Stop building permanent houses',
          'Abandon all river valleys immediately',
          'Live without any tools',
        ],
        correctIndex: 0,
        explanation: 'When farms produced extra grain, other citizens could focus on crafts, building, and trade.',
      },
    ],
  },
  {
    id: 'quiz-c6-cs',
    grade: 6,
    subject: 'Computer Science',
    chapterNumber: 5,
    title: 'Hardware, Software & Files Quiz',
    description: 'Check your grasp of the IPO cycle, computer memory, and common file types.',
    estimatedMinutes: 5,
    relatedNoteId: 'c6-cs-computer-basics',
    questions: [
      {
        id: 'c6cs-1',
        prompt: 'In the IPO cycle, what does the "P" stand for?',
        options: ['Printing', 'Processing', 'Powering', 'Programming'],
        correctIndex: 1,
        explanation: 'IPO stands for Input, Process, Output.',
      },
      {
        id: 'c6cs-2',
        prompt: 'Which of the following is an example of hardware?',
        options: ['Web browser', 'Spreadsheet program', 'Keyboard', 'Operating system'],
        correctIndex: 2,
        explanation: 'A keyboard is a physical device you can touch (hardware); the others are software.',
      },
      {
        id: 'c6cs-3',
        prompt: 'Which memory loses its contents when the computer is switched off?',
        options: ['Solid State Drive (SSD)', 'USB Flash Drive', 'RAM', 'Hard Disk Drive'],
        correctIndex: 2,
        explanation: 'RAM is temporary working memory; SSDs, HDDs, and USB drives provide permanent storage.',
      },
      {
        id: 'c6cs-4',
        prompt: 'Which device is strictly an output device?',
        options: ['Mouse', 'Scanner', 'Monitor', 'Microphone'],
        correctIndex: 2,
        explanation: 'A monitor displays processed information from the computer to the user.',
      },
      {
        id: 'c6cs-5',
        prompt: 'Which file extension normally identifies a picture or photograph?',
        options: ['.docx', '.jpg', '.mp3', '.txt'],
        correctIndex: 1,
        explanation: '.jpg (JPEG) is a standard image file format, whereas .docx/.txt are text documents and .mp3 is audio.',
      },
    ],
  },
];
