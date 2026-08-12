/* Computer Ethics Roast Drill
   1–50: four choices   |   51–75: type it
   Wrong answer = a joke about the question AND the real answer */

const QUESTIONS = [
  {
    n: 1, type: "mc", section: "Identification",
    prompt: "The branch of applied ethics that studies the social and ethical effects of information and communication technology.",
    answer: "Computer Ethics (or Information Ethics)",
    choices: [
      "Computer Ethics (or Information Ethics)",
      "Cybernetics",
      "Professional Ethics",
      "Ethical Relativism"
    ],
    tip: "This is the FIELD. Cybernetics is Wiener’s science of control, not the ethics branch.",
    joke: "You just called a whole branch of philosophy a WWII engineering hobby. Computer Ethics (or Information Ethics) studies ICT’s social and ethical effects. Cybernetics is how thermostats and humans both chase goals — not how we judge Facebook.",
    roasts: {
      "Cybernetics": "Cybernetics is Wiener’s science of control and communication. This question asked for the ethics FIELD. That’s like answering “anatomy” when they asked “medical ethics.” Computer Ethics (or Information Ethics).",
      "Professional Ethics": "Professional Ethics is just the office dress code for programmers (Gotterbarn’s lane). The question asked for the whole branch that studies ICT’s social effects: Computer Ethics (or Information Ethics).",
      "Ethical Relativism": "Relativism is “my culture said it’s fine.” The question asked for the name of the field. That’s Computer Ethics (or Information Ethics) — not a shrug."
    }
  },
  {
    n: 2, type: "mc", section: "Identification",
    prompt: "The American mathematician and MIT professor considered the founder of computer and information ethics.",
    answer: "Norbert Wiener",
    choices: ["Norbert Wiener", "Walter Maner", "James H. Moor", "Luciano Floridi"],
    tip: "Wiener (MIT, WWII) founded the field. Maner named it in the 1970s.",
    joke: "The founder is Norbert Wiener — MIT mathematician, cybernetics guy, the one who started worrying about machines before your grandparents had a TV remote. Everyone else on this list showed up later and published papers about his mess.",
    roasts: {
      "Walter Maner": "Maner walked in during the mid-1970s and said “let’s call this Computer Ethics.” Founder? No. He named the group chat. Norbert Wiener built the house.",
      "James H. Moor": "Moor gave us policy vacuums and logical malleability. Very important. Still not the founder. That’s Norbert Wiener, 1940s–50s.",
      "Luciano Floridi": "Floridi invented the infosphere in the 1990s/2000s. Wiener had already written three books and died before Floridi’s theory hit the syllabus. Founder = Norbert Wiener."
    }
  },
  {
    n: 3, type: "mc", section: "Identification",
    prompt: "The new branch of applied science developed by Norbert Wiener during the Second World War.",
    answer: "Cybernetics",
    choices: ["Cybernetics", "Information Ethics", "Computer Ethics", "Cyberethics"],
    tip: "WWII + Wiener + applied science = Cybernetics.",
    joke: "If the question says Wiener + WWII + applied SCIENCE, the answer is Cybernetics. Ethics classes came later, when people realized the machines had opinions about your job.",
    roasts: {
      "Information Ethics": "Information Ethics is Floridi’s 1990s theory. Wiener was busy in WWII inventing Cybernetics — control and communication in animals and machines.",
      "Computer Ethics": "Computer Ethics is the moral field. The question asked for a science Wiener built during the war. That’s Cybernetics.",
      "Cyberethics": "Cyberethics is internet manners. In WWII there was no internet, just Wiener inventing Cybernetics and probably not enough coffee."
    }
  },
  {
    n: 4, type: "mc", section: "Identification",
    prompt: "The 1948 book in which Wiener introduced and explained cybernetics.",
    answer: "Cybernetics: Or, Control and Communication in the Animal and the Machine",
    choices: [
      "Cybernetics: Or, Control and Communication in the Animal and the Machine",
      "The Human Use of Human Beings: Cybernetics and Society",
      "God & Golem, Inc.",
      "Computer Ethics (Johnson, 1985)"
    ],
    tip: "1948 = SCIENCE book (Cybernetics). 1950 = SOCIETY book. 1963 = RELIGION book.",
    joke: "1948 is the book literally named Cybernetics. If you picked the 1950 society book, you gave Wiener a two-year promotion he did not earn yet.",
    roasts: {
      "The Human Use of Human Beings: Cybernetics and Society": "That’s 1950 — the SOCIETY book. 1948 is the one that INTRODUCES the science: Cybernetics: Or, Control and Communication in the Animal and the Machine.",
      "God & Golem, Inc.": "God & Golem is 1963, when Wiener started arguing with religion. 1948 he was still introducing Cybernetics like a proud parent.",
      "Computer Ethics (Johnson, 1985)": "Deborah Johnson wasn’t assigning textbooks in 1948. She was… not doing that. 1948 = Wiener’s Cybernetics."
    }
  },
  {
    n: 5, type: "mc", section: "Identification",
    prompt: "The book published by Wiener in 1950 that examined the effects of information technology on human values.",
    answer: "The Human Use of Human Beings: Cybernetics and Society",
    choices: [
      "The Human Use of Human Beings: Cybernetics and Society",
      "God & Golem, Inc.",
      "Cybernetics: Or, Control and Communication in the Animal and the Machine",
      "Computer Ethics (Johnson, 1985)"
    ],
    tip: "1950 + human values + society = The Human Use of Human Beings.",
    joke: "1950, human values, society — the title even has “Human Beings” in it. God & Golem is the 1963 religious sequel. Don’t skip to the ending.",
    roasts: {
      "God & Golem, Inc.": "Golem is 1963: computers, religion, responsibility. 1950 is The Human Use of Human Beings — Wiener asking what IT does to human values.",
      "Cybernetics: Or, Control and Communication in the Animal and the Machine": "That’s the 1948 science textbook. 1950 he wrote the human-values book: The Human Use of Human Beings.",
      "Computer Ethics (Johnson, 1985)": "Johnson’s textbook is 1985. Wiener in 1950 wrote The Human Use of Human Beings. Different century energy."
    }
  },
  {
    n: 6, type: "mc", section: "Identification",
    prompt: "Wiener’s 1963 book that discussed computers, machines, religion, and human responsibility.",
    answer: "God & Golem, Inc.: A Comment on Certain Points Where Cybernetics Impinges on Religion",
    choices: [
      "God & Golem, Inc.: A Comment on Certain Points Where Cybernetics Impinges on Religion",
      "The Human Use of Human Beings: Cybernetics and Society",
      "Cybernetics: Or, Control and Communication in the Animal and the Machine",
      "Computer Ethics (Johnson, 1985)"
    ],
    tip: "1963 + religion + responsibility = God & Golem, Inc.",
    joke: "Religion + machines + 1963 = God & Golem, Inc. If the title doesn’t sound like a lawsuit between heaven and a robot, it’s the wrong book.",
    roasts: {
      "The Human Use of Human Beings: Cybernetics and Society": "Human Use is 1950 and about society/values. 1963 is when Wiener dragged religion into it: God & Golem, Inc.",
      "Cybernetics: Or, Control and Communication in the Animal and the Machine": "1948 science book. No priests in that one. 1963 = God & Golem, Inc.",
      "Computer Ethics (Johnson, 1985)": "Johnson wrote a textbook. Wiener wrote a book whose subtitle is basically “cybernetics walks into a church.” God & Golem, Inc."
    }
  },
  {
    n: 7, type: "mc", section: "Identification",
    prompt: "The term for ethics dealing specifically with issues connected to computers and computer networks.",
    answer: "Computer Ethics",
    choices: ["Computer Ethics", "Cyberethics (or Internet Ethics)", "Cybernetics", "Just Consequentialism"],
    tip: "Computers/networks in general = Computer Ethics. Internet/online = Cyberethics.",
    joke: "Computers and computer networks = Computer Ethics. If the question doesn’t say internet or online, don’t reach for Cyberethics like it’s a synonym. It isn’t.",
    roasts: {
      "Cyberethics (or Internet Ethics)": "Cyberethics is the internet-only cousin. This item said computers and networks — that’s Computer Ethics, the broader term.",
      "Cybernetics": "Cybernetics is not ethics. It’s the science of steering systems. You just handed a moral problem to an engineer with a thermostat.",
      "Just Consequentialism": "That’s a theory about outcomes + rights, not the name of the field. The field here is Computer Ethics."
    }
  },
  {
    n: 8, type: "mc", section: "Identification",
    prompt: "The term used for ethical concerns involving the internet and online activities.",
    answer: "Cyberethics (or Internet Ethics)",
    choices: ["Cyberethics (or Internet Ethics)", "Computer Ethics", "Cybernetics", "Information Ethics"],
    tip: "Internet / online → Cyberethics (Internet Ethics).",
    joke: "If the sentence contains internet or online, the answer puts “cyber” or “internet” in the name. Cyberethics. Computer Ethics is the bigger umbrella, not this specific item.",
    roasts: {
      "Computer Ethics": "Close, but this item specified internet and online. That’s Cyberethics (or Internet Ethics). Computer Ethics is the wider field.",
      "Cybernetics": "There it is again — mixing Wiener’s science with internet manners. Online ethics = Cyberethics.",
      "Information Ethics": "Floridi’s theory about informational objects. Not specifically “don’t be weird on the internet.” That’s Cyberethics."
    }
  },
  {
    n: 9, type: "mc", section: "Identification",
    prompt: "The scholar who began commonly using the term “Computer Ethics” in the mid-1970s.",
    answer: "Walter Maner",
    choices: ["Walter Maner", "Deborah G. Johnson", "Norbert Wiener", "Donald Gotterbarn"],
    tip: "Mid-1970s + the NAME “Computer Ethics” = Walter Maner.",
    joke: "Wiener founded the ideas. Maner slapped a name tag on them in the mid-1970s. This question asked who started SAYING “Computer Ethics.” Walter Maner.",
    roasts: {
      "Deborah G. Johnson": "Johnson wrote the 1985 textbook. Maner was already saying “Computer Ethics” in the mid-1970s. She published; he branded.",
      "Norbert Wiener": "Wiener died in 1964. Hard to popularize a 1970s term from the afterlife. Mid-1970s = Walter Maner.",
      "Donald Gotterbarn": "Gotterbarn is the professional-ethics guy (codes of conduct). Naming the field in the 70s was Walter Maner."
    }
  },
  {
    n: 10, type: "mc", section: "Identification",
    prompt: "The philosopher who defined computer ethics as the study of ethical problems aggravated, transformed, or created by computer technology.",
    answer: "Walter Maner",
    choices: ["Walter Maner", "James H. Moor", "Deborah G. Johnson", "Luciano Floridi"],
    tip: "Aggravated / transformed / created = Maner’s definition.",
    joke: "Memorize the verb trio: aggravated, transformed, or created. That’s Walter Maner’s definition. Moor’s catchphrases are policy vacuum and logical malleability.",
    roasts: {
      "James H. Moor": "Moor = policy vacuums, conceptual muddles, logical malleability. The “aggravated, transformed, or created” definition is Walter Maner.",
      "Deborah G. Johnson": "Johnson said computers give a “new twist” to old problems. Maner said computers aggravate, transform, or create problems. Different slogans, same decade energy — this one is Maner.",
      "Luciano Floridi": "Floridi talks about entropy in the infosphere, not “aggravated, transformed, or created.” That’s Walter Maner."
    }
  },
  {
    n: 11, type: "mc", section: "Identification",
    prompt: "The author of the influential textbook Computer Ethics, first published in 1985.",
    answer: "Deborah G. Johnson",
    choices: ["Deborah G. Johnson", "Donald Gotterbarn", "Walter Maner", "James H. Moor"],
    tip: "1985 textbook titled Computer Ethics = Deborah G. Johnson.",
    joke: "1985 textbook called Computer Ethics = Deborah G. Johnson. If you wrote Maner, you gave credit to the guy who named the class, not the one who wrote the book you actually have to read.",
    roasts: {
      "Donald Gotterbarn": "Gotterbarn writes codes of conduct, not the 1985 textbook. Textbook = Deborah G. Johnson.",
      "Walter Maner": "Maner coined the term. Johnson wrote the book. Different job descriptions.",
      "James H. Moor": "Moor wrote famous papers, not that 1985 textbook. Deborah G. Johnson did."
    }
  },
  {
    n: 12, type: "mc", section: "Identification",
    prompt: "The scholar who argued that computers give a “new twist” to existing moral problems rather than create completely new ones.",
    answer: "Deborah G. Johnson",
    choices: ["Deborah G. Johnson", "James H. Moor", "Walter Maner", "Donald Gotterbarn"],
    tip: "“New twist” = Johnson’s side of the Uniqueness Debate.",
    joke: "“New twist” is Johnson’s catchphrase. She said old moral problems walked in wearing a hoodie and a Wi-Fi password. Not brand-new species — just remixes.",
    roasts: {
      "James H. Moor": "Moor worried about missing policies. Johnson said “new twist.” Uniqueness Debate energy, but the quote is hers.",
      "Walter Maner": "Maner thought computers CAN create new problems (aggravated, transformed, or created). Johnson said mostly a new twist. Opposite vibe.",
      "Donald Gotterbarn": "Gotterbarn is off in the professional-ethics corner and did not coin “new twist.” Deborah G. Johnson did."
    }
  },
  {
    n: 13, type: "mc", section: "Identification",
    prompt: "The philosopher who introduced the concepts of policy vacuums, conceptual muddles, and logical malleability.",
    answer: "James H. Moor",
    choices: ["James H. Moor", "Luciano Floridi", "Walter Maner", "Donald Gotterbarn"],
    tip: "Vacuum + muddle + malleability = James H. Moor. Always.",
    joke: "If you see those three terms in one sentence, your hand should write James H. Moor before your brain finishes reading. It’s his entire brand.",
    roasts: {
      "Luciano Floridi": "Floridi’s merch is infosphere and entropy. Policy vacuums are Moor’s merch. Don’t mix the gift shops.",
      "Walter Maner": "Maner defined the field. Moor invented the vocabulary of vacuums, muddles, and malleability.",
      "Donald Gotterbarn": "Gotterbarn does professional codes. He did not invent “policy vacuum.” James H. Moor did."
    }
  },
  {
    n: 14, type: "mc", section: "Identification",
    prompt: "A situation in which no appropriate rules or policies exist to guide the use of a new computer technology.",
    answer: "Policy Vacuum",
    choices: ["Policy Vacuum", "Conceptual Muddle", "Logical Malleability", "Received Policy Cluster"],
    tip: "No rules = vacuum. Confused meanings = muddle. Old rules we already have = received policy cluster.",
    joke: "No rules at all is a Policy Vacuum — the law took a coffee break and never came back. A muddle is when the words are confused. A received policy cluster is when the old rules ARE sitting there. Different emptiness.",
    roasts: {
      "Conceptual Muddle": "Muddle = you don’t understand the concepts. Vacuum = there is no policy. The question said no rules exist. That’s a Policy Vacuum, not a vocabulary problem.",
      "Logical Malleability": "Malleability is why computers can do anything you program. It’s the cause of new issues, not the name for “we have no rule yet.” That’s Policy Vacuum.",
      "Received Policy Cluster": "Received policy cluster is the OPPOSITE — the pile of old laws you start with. Vacuum is when that pile is empty."
    }
  },
  {
    n: 15, type: "mc", section: "Identification",
    prompt: "Confusion or uncertainty about the meaning of concepts involved in an ethical problem.",
    answer: "Conceptual Muddle",
    choices: ["Conceptual Muddle", "Policy Vacuum", "Logical Malleability", "The Uniqueness Debate"],
    tip: "Confused meanings = Conceptual Muddle.",
    joke: "If the problem is “wait, what do these words even mean?” that’s a Conceptual Muddle. If the problem is “there is no law,” that’s a vacuum. Don’t send a dictionary to a legislature.",
    roasts: {
      "Policy Vacuum": "Vacuum is missing rules. This item said confusion about MEANING. That’s a Conceptual Muddle — your concepts are doing the cha-cha.",
      "Logical Malleability": "Malleability is computers being shapeshifters. Not “we’re confused about a word.” Conceptual Muddle.",
      "The Uniqueness Debate": "That’s the big argument about whether computer ethics issues are brand new. Not “we don’t know what this concept means.” Conceptual Muddle."
    }
  },
  {
    n: 16, type: "mc", section: "Identification",
    prompt: "The ability of computers to be shaped and programmed to perform any task that can be represented through inputs, outputs, and logical operations.",
    answer: "Logical Malleability",
    choices: ["Logical Malleability", "Logical Security", "Policy Vacuum", "Infosphere"],
    tip: "Shaped / programmed to do any logical task = Logical Malleability (Moor).",
    joke: "Malleable means you can mold it. Computers can be molded into almost any logically described job. That’s Logical Malleability — not a password, not a missing law, not Floridi’s universe.",
    roasts: {
      "Logical Security": "Logical security is passwords and encryption. Malleability is “this machine can become anything.” You locked the door on the wrong concept.",
      "Policy Vacuum": "Vacuum is the missing rule. Malleability is the reason we KEEP needing new rules — computers can do too many new things.",
      "Infosphere": "Infosphere is Floridi’s whole informational universe. This item is Moor’s idea that computers are logically shapeshifters: Logical Malleability."
    }
  },
  {
    n: 17, type: "mc", section: "Identification",
    prompt: "The stage of the computer revolution in which computers are developed, improved, and introduced into society. (James Moor)",
    answer: "Introduction Stage",
    choices: ["Introduction Stage", "Permeation Stage", "Information Revolution", "Uniqueness Debate"],
    tip: "Developed + improved + introduced = Introduction Stage.",
    joke: "They’re being INTRODUCED. That’s the Introduction Stage. Permeation is later, when the computer is already in your fridge, your bank, and your group chat.",
    roasts: {
      "Permeation Stage": "Permeation is when tech has soaked into everyday life. This item is the earlier rollout: Introduction Stage. You skipped a whole generation of beige PCs.",
      "Information Revolution": "That’s the big historical shift from factories to data. Moor’s first stage is specifically Introduction Stage.",
      "Uniqueness Debate": "That’s an argument, not a stage. The stage is Introduction Stage."
    }
  },
  {
    n: 18, type: "mc", section: "Identification",
    prompt: "The stage in which computer technology becomes integrated into everyday activities and social institutions. (James Moor)",
    answer: "Permeation Stage",
    choices: ["Permeation Stage", "Introduction Stage", "Information Revolution", "Infosphere"],
    tip: "Woven into everyday life = Permeation Stage.",
    joke: "Permeate = soak through. When computers soak into schools, banks, and family chats, that’s the Permeation Stage. Introduction was just the product launch.",
    roasts: {
      "Introduction Stage": "Introduction is “here is a new computer.” Permeation is “the computer is now how we do everything.” You described the sequel with the prequel’s name.",
      "Information Revolution": "Too big and too vague. Moor’s name for “it’s in everyday institutions” is Permeation Stage.",
      "Infosphere": "Floridi’s universe of information, not Moor’s second stage. Permeation Stage."
    }
  },
  {
    n: 19, type: "mc", section: "Identification",
    prompt: "The scholar who defined computer ethics broadly by examining the effects of technology on human and social values.",
    answer: "James H. Moor",
    choices: ["James H. Moor", "Donald Gotterbarn", "Deborah G. Johnson", "Luciano Floridi"],
    tip: "Broad + human/social values = Moor. Narrow + professionals = Gotterbarn.",
    joke: "Moor zoomed out: what does tech do to human and social values? Gotterbarn zoomed in: how should programmers behave at work? This question zoomed out. James H. Moor.",
    roasts: {
      "Donald Gotterbarn": "That’s the narrow guy — computer ethics as professional ethics. Broad values view = James H. Moor. You hired the compliance officer to write the philosophy book.",
      "Deborah G. Johnson": "Johnson is textbook + “new twist.” The broad values definition is James H. Moor.",
      "Luciano Floridi": "Floridi goes even weirder (everything is information). The classic “effects on human and social values” line is James H. Moor."
    }
  },
  {
    n: 20, type: "mc", section: "Identification",
    prompt: "The scholar who viewed computer ethics mainly as professional ethics for computing practitioners.",
    answer: "Donald Gotterbarn",
    choices: ["Donald Gotterbarn", "James H. Moor", "Deborah G. Johnson", "Walter Maner"],
    tip: "Professional ethics for practitioners = Donald Gotterbarn.",
    joke: "If the answer smells like a code of conduct and a job title, it’s Donald Gotterbarn. He thought computer ethics was mostly “don’t be a disastrous professional.”",
    roasts: {
      "James H. Moor": "Moor is the broad values guy. Gotterbarn is the “professionals, please behave” guy. This item is Donald Gotterbarn.",
      "Deborah G. Johnson": "Textbook author, not the professional-ethics-only scholar. That’s Donald Gotterbarn.",
      "Walter Maner": "Maner defined the field as new/transformed problems. Gotterbarn shrunk it to workplace ethics. Different energy."
    }
  },
  {
    n: 21, type: "mc", section: "Identification",
    prompt: "The professional organization that adopted a revised Code of Ethics and Professional Conduct in 1992.",
    answer: "ACM (Association for Computing Machinery)",
    choices: [
      "ACM (Association for Computing Machinery)",
      "IEEE Computer Society",
      "UNESCO",
      "MIT Ethics Board"
    ],
    tip: "1992 revised Code of Ethics and Professional Conduct = ACM.",
    joke: "ACM. Association for Computing Machinery. 1992. If you wrote IEEE you picked the other famous engineering club. If you wrote MIT Ethics Board you invented a committee.",
    roasts: {
      "IEEE Computer Society": "IEEE has ethics too, but the exam wants ACM’s 1992 Code of Ethics and Professional Conduct. Association for Computing Machinery.",
      "UNESCO": "UNESCO does world heritage and education, not the 1992 computing code. ACM.",
      "MIT Ethics Board": "Sounds official. Isn’t the answer. Wiener taught at MIT; the 1992 code is ACM."
    }
  },
  {
    n: 22, type: "mc", section: "Identification",
    prompt: "The ethical theory developed by Luciano Floridi that views all existing things as informational objects or processes.",
    answer: "Information Ethics",
    choices: ["Information Ethics", "Virtue Ethics", "Just Consequentialism", "Cyberethics"],
    tip: "Floridi + everything is information = Information Ethics.",
    joke: "Floridi looked at the universe and said “that’s all information.” He named the theory Information Ethics. Virtue Ethics is Aristotle doing gym selfies. Different millennia.",
    roasts: {
      "Virtue Ethics": "Virtue Ethics is character and flourishing, old-school. Floridi’s “everything is an informational object” theory is Information Ethics.",
      "Just Consequentialism": "That’s outcomes + rights (a later computer-ethics theory). Floridi’s baby is Information Ethics.",
      "Cyberethics": "Internet behavior, not “all of existence is information.” Floridi = Information Ethics."
    }
  },
  {
    n: 23, type: "mc", section: "Identification",
    prompt: "Floridi’s term for the totality of all informational entities and processes in existence.",
    answer: "Infosphere",
    choices: ["Infosphere", "Entropy", "Received Policy Cluster", "Logical Malleability"],
    tip: "The WHOLE informational world = Infosphere. Damage inside it = Entropy.",
    joke: "Atmosphere is all the air. Infosphere is all the information. Entropy is the smog. Don’t call the whole sky a pollutant.",
    roasts: {
      "Entropy": "Entropy is the destruction/corruption of information. Infosphere is the place that destruction happens. You named the crime instead of the city.",
      "Received Policy Cluster": "That’s Wiener’s pile of old rules. Floridi’s totality is the Infosphere.",
      "Logical Malleability": "Moor’s shapeshifter computers, not Floridi’s universe. Infosphere."
    }
  },
  {
    n: 24, type: "mc", section: "Identification",
    prompt: "The destruction, corruption, or impoverishment of information within the infosphere.",
    answer: "Entropy (Informational Entropy)",
    choices: ["Entropy (Informational Entropy)", "Infosphere", "Malware", "Conceptual Muddle"],
    tip: "Destroy / corrupt / impoverish information = Entropy.",
    joke: "Floridi treats Entropy like the villain of the infosphere — information getting wrecked, cheapened, or scrambled. The infosphere is the stage. Entropy is the villain.",
    roasts: {
      "Infosphere": "Infosphere is the world. Entropy is the damage inside it. You pointed at the planet and said “that’s a pothole.”",
      "Malware": "Malware is a nasty program. Floridi’s word for informational destruction in general is Entropy — even when no virus is involved.",
      "Conceptual Muddle": "That’s Moor’s “we don’t understand the concept.” Floridi’s destruction of information is Entropy."
    }
  },
  {
    n: 25, type: "mc", section: "Identification",
    prompt: "The discussion about whether computers create entirely new ethical problems or merely change existing ones.",
    answer: "The Uniqueness Debate",
    choices: ["The Uniqueness Debate", "The Policy Vacuum Debate", "The Information Revolution", "Value-Sensitive Computer Design"],
    tip: "Brand-new issues vs. old issues with a twist = The Uniqueness Debate.",
    joke: "Are computer problems unique snowflakes or just old sins with Wi-Fi? That argument is called the Uniqueness Debate. Johnson’s “new twist” is one side of it.",
    roasts: {
      "The Policy Vacuum Debate": "Not a real exam name. Missing rules = policy vacuum (a Moor concept). The unique-vs-old-problems fight is the Uniqueness Debate.",
      "The Information Revolution": "That’s the historical shift, not a debate. Uniqueness Debate.",
      "Value-Sensitive Computer Design": "That’s “build values into the tech.” Not the uniqueness argument. Uniqueness Debate."
    }
  },

  /* ===== 26–50 DEFINITIONS ===== */
  {
    n: 26, type: "mc", section: "Definitions",
    prompt: "Define: Computer and Information Ethics",
    answer: "The study of the ethical and social impacts of information technology.",
    choices: [
      "The study of the ethical and social impacts of information technology.",
      "The branch of philosophy that applies moral theories to practical, real-world problems.",
      "Rules and codes of conduct that guide workers in a specific occupation.",
      "The belief that what is right or wrong depends on culture or personal opinion."
    ],
    tip: "Whole field = ethical and social impacts of IT.",
    joke: "Computer and Information Ethics is the big umbrella: ethical and social impacts of IT. Applied Ethics is the parent philosophy branch. Don’t introduce your dad when they asked for you.",
    roasts: {
      "The branch of philosophy that applies moral theories to practical, real-world problems.": "That’s Applied Ethics — the parent. Computer and Information Ethics is the IT-specific child: ethical and social impacts of information technology.",
      "Rules and codes of conduct that guide workers in a specific occupation.": "That’s Professional Ethics. Too small. Computer and Information Ethics studies IT’s ethical and social impacts.",
      "The belief that what is right or wrong depends on culture or personal opinion.": "That’s Ethical Relativism, the “it depends, bro” theory. Not the name of the field."
    }
  },
  {
    n: 27, type: "mc", section: "Definitions",
    prompt: "Define: Applied Ethics",
    answer: "The branch of philosophy that applies moral theories to practical, real-world problems.",
    choices: [
      "The branch of philosophy that applies moral theories to practical, real-world problems.",
      "The study of ethical issues regarding computer systems, software, and digital privacy.",
      "Ethical rules and behaviors associated with the internet and online networks.",
      "An ethical theory judging actions by their outcomes while strictly respecting human rights."
    ],
    tip: "Applied Ethics = moral theory → real-world problems. Parent of Computer Ethics.",
    joke: "Applied Ethics is philosophy clocking in for a real job: take moral theories, apply them to actual messes. Computer Ethics is just one of those messes.",
    roasts: {
      "The study of ethical issues regarding computer systems, software, and digital privacy.": "That’s Computer Ethics, one APPLICATION. Applied Ethics is the whole branch that applies moral theories to practical problems.",
      "Ethical rules and behaviors associated with the internet and online networks.": "Cyberethics. Smaller. Applied Ethics is the parent branch.",
      "An ethical theory judging actions by their outcomes while strictly respecting human rights.": "That’s Just Consequentialism, one theory. Applied Ethics is the branch that USES theories."
    }
  },
  {
    n: 28, type: "mc", section: "Definitions",
    prompt: "Define: Computer Ethics",
    answer: "The study of ethical issues regarding computer systems, software, and digital privacy.",
    choices: [
      "The study of ethical issues regarding computer systems, software, and digital privacy.",
      "Ethical rules and behaviors associated with the internet and online networks.",
      "Ethics dealing with the creation, ownership, and accessibility of information.",
      "The study of control and communication systems in humans, animals, and machines."
    ],
    tip: "Systems, software, digital privacy = Computer Ethics.",
    joke: "Computer Ethics = systems, software, privacy. If your definition starts talking only about the internet, you wandered into Cyberethics. If it mentions animals and machines, you wandered into Wiener’s lab.",
    roasts: {
      "Ethical rules and behaviors associated with the internet and online networks.": "Internet-only is Cyberethics. Computer Ethics covers systems, software, and digital privacy — online or not.",
      "Ethics dealing with the creation, ownership, and accessibility of information.": "That’s Information Ethics (content/ownership/access). Computer Ethics is about the machines and software.",
      "The study of control and communication systems in humans, animals, and machines.": "That’s Cybernetics, the science. You defined a thermostat course as a morals class."
    }
  },
  {
    n: 29, type: "mc", section: "Definitions",
    prompt: "Define: Information Ethics",
    answer: "Ethics dealing with the creation, ownership, and accessibility of information.",
    choices: [
      "Ethics dealing with the creation, ownership, and accessibility of information.",
      "The study of control and communication systems in humans, animals, and machines.",
      "The study of ethical issues regarding computer systems, software, and digital privacy.",
      "Software-based protections, like passwords and encryption, used to guard digital data."
    ],
    tip: "Creation, ownership, access of information = Information Ethics.",
    joke: "Information Ethics cares about the INFO: who made it, who owns it, who can get it. Not the wiring, not the password screen.",
    roasts: {
      "The study of control and communication systems in humans, animals, and machines.": "Cybernetics again. Information Ethics is creation, ownership, and accessibility of information.",
      "The study of ethical issues regarding computer systems, software, and digital privacy.": "That’s Computer Ethics. Information Ethics is about the information itself — create, own, access.",
      "Software-based protections, like passwords and encryption, used to guard digital data.": "Logical Security. Locks, not the ethics of owning/accessing information."
    }
  },
  {
    n: 30, type: "mc", section: "Definitions",
    prompt: "Define: Cyberethics",
    answer: "Ethical rules and behaviors associated with the internet and online networks.",
    choices: [
      "Ethical rules and behaviors associated with the internet and online networks.",
      "The study of ethical issues regarding computer systems, software, and digital privacy.",
      "The study of control and communication systems in humans, animals, and machines.",
      "Criminal activities conducted entirely over the internet or computer networks."
    ],
    tip: "Internet / online behavior = Cyberethics.",
    joke: "Cyberethics is netiquette with a philosophy degree: how to behave online. Cybercrime is when you stop behaving and start getting arrested.",
    roasts: {
      "The study of ethical issues regarding computer systems, software, and digital privacy.": "Computer Ethics — broader. Cyberethics is specifically internet and online behavior.",
      "The study of control and communication systems in humans, animals, and machines.": "Please stop giving Cybernetics an ethics job. Cyberethics = online rules.",
      "Criminal activities conducted entirely over the internet or computer networks.": "That’s Cybercrime. Ethics is the should. Crime is the handcuffs."
    }
  },
  {
    n: 31, type: "mc", section: "Definitions",
    prompt: "Define: Cybernetics",
    answer: "The study of control and communication systems in humans, animals, and machines.",
    choices: [
      "The study of control and communication systems in humans, animals, and machines.",
      "Ethical rules and behaviors associated with the internet and online networks.",
      "The view that humans are information-processing, goal-seeking feedback systems.",
      "The historical shift from industrial economies to digital, information-based societies."
    ],
    tip: "Control + communication in humans, animals, machines = Cybernetics.",
    joke: "Cybernetics is Wiener’s science: steering and talking, whether you’re a human, a dog, or a missile. Cyberethics is not invited to this lab.",
    roasts: {
      "Ethical rules and behaviors associated with the internet and online networks.": "That’s Cyberethics. One extra syllable, completely different subject. Cybernetics = control and communication systems.",
      "The view that humans are information-processing, goal-seeking feedback systems.": "That’s the Cybernetic VIEW OF HUMAN NATURE — one application. Cybernetics itself is the study of those control/communication systems.",
      "The historical shift from industrial economies to digital, information-based societies.": "Information Revolution. Cybernetics is the science Wiener built, not the whole historical era."
    }
  },
  {
    n: 32, type: "mc", section: "Definitions",
    prompt: "Define: Information Revolution",
    answer: "The historical shift from industrial economies to digital, information-based societies.",
    choices: [
      "The historical shift from industrial economies to digital, information-based societies.",
      "The stage in which computers are developed, improved, and introduced into society.",
      "The stage in which computer technology becomes integrated into everyday activities.",
      "Floridi’s term for the totality of all informational entities."
    ],
    tip: "Factories → information societies = Information Revolution.",
    joke: "The Information Revolution is the big era change: goodbye smokestacks, hello data. Introduction/Permeation are Moor’s smaller stages inside the computer story.",
    roasts: {
      "The stage in which computers are developed, improved, and introduced into society.": "Introduction Stage — one chapter. Information Revolution is the whole historical shift to digital societies.",
      "The stage in which computer technology becomes integrated into everyday activities.": "Permeation Stage. Still a chapter. The era is the Information Revolution.",
      "Floridi’s term for the totality of all informational entities.": "Infosphere. That’s a metaphysical neighborhood, not a historical shift."
    }
  },
  {
    n: 33, type: "mc", section: "Definitions",
    prompt: "Define: Cybernetic View of Human Nature",
    answer: "The view that humans are information-processing, goal-seeking feedback systems.",
    choices: [
      "The view that humans are information-processing, goal-seeking feedback systems.",
      "The optimal state of human happiness, well-being, and fulfillment.",
      "The study of control and communication systems in humans, animals, and machines.",
      "The ethical duty to actively do good and help others."
    ],
    tip: "Humans = info-processing, goal-seeking feedback systems.",
    joke: "Wiener looked at people and saw fancy thermostats with dreams: process info, chase goals, use feedback. That’s the Cybernetic View of Human Nature — not flourishing, not benevolence.",
    roasts: {
      "The optimal state of human happiness, well-being, and fulfillment.": "Human Flourishing — the destination. The cybernetic view is the MODEL of what a human is: a feedback system.",
      "The study of control and communication systems in humans, animals, and machines.": "That’s Cybernetics the science. This item is the view OF HUMANS that comes out of it.",
      "The ethical duty to actively do good and help others.": "Principle of Benevolence. Different shelf. Cybernetic view = humans as feedback systems."
    }
  },
  {
    n: 34, type: "mc", section: "Definitions",
    prompt: "Define: Human Flourishing",
    answer: "The optimal state of human happiness, well-being, and fulfillment.",
    choices: [
      "The optimal state of human happiness, well-being, and fulfillment.",
      "The ethical duty to actively do good and help others.",
      "Basic, universal needs required for survival and happiness (such as life and security).",
      "The view that humans are information-processing, goal-seeking feedback systems."
    ],
    tip: "Flourishing = the good life / well-being.",
    joke: "Flourishing is the vibe: happiness, well-being, fulfillment. Benevolence is the duty to help other people get there. Don’t confuse the destination with the chauffeur.",
    roasts: {
      "The ethical duty to actively do good and help others.": "Benevolence = do good. Flourishing = the good STATE. One is an action, one is a life going well.",
      "Basic, universal needs required for survival and happiness (such as life and security).": "Those are Core Human Values — the ingredients. Flourishing is the finished meal.",
      "The view that humans are information-processing, goal-seeking feedback systems.": "That’s the cybernetic model of humans, not the happy ending. Human Flourishing = well-being."
    }
  },
  {
    n: 35, type: "mc", section: "Definitions",
    prompt: "Define: Principle of Freedom",
    answer: "The right of individuals to act and make choices without unnecessary restrictions.",
    choices: [
      "The right of individuals to act and make choices without unnecessary restrictions.",
      "Minimizing constraints on individual liberty when creating rules.",
      "The moral demand that all humans have equal value and status.",
      "The ethical principle that all individuals must be treated fairly and without bias."
    ],
    tip: "Freedom = the right itself. Minimum Infringement = how you write rules.",
    joke: "Principle of Freedom: people should be free. Principle of Minimum Infringement: if you MUST make a rule, shrink freedom as little as possible. One is the right. One is the warning label on lawmaking.",
    roasts: {
      "Minimizing constraints on individual liberty when creating rules.": "That’s Minimum Infringement of Freedom — the “don’t over-legislate” principle. Freedom itself is the right to act without unnecessary restrictions.",
      "The moral demand that all humans have equal value and status.": "Equality. Freedom is about choice, not equal worth.",
      "The ethical principle that all individuals must be treated fairly and without bias.": "Moral Impartiality. Adjacent vibe, different principle. Freedom = act and choose."
    }
  },
  {
    n: 36, type: "mc", section: "Definitions",
    prompt: "Define: Principle of Equality",
    answer: "The moral demand that all humans have equal value and status.",
    choices: [
      "The moral demand that all humans have equal value and status.",
      "The ethical principle that all individuals must be treated fairly and without bias.",
      "The right of individuals to act and make choices without unnecessary restrictions.",
      "The ethical duty to actively do good and help others."
    ],
    tip: "Equality = equal worth/status. Impartiality = fair treatment.",
    joke: "Equality says everyone has the same human worth. Impartiality says the referee can’t have a favorite. Both are fair; only one is Wiener’s Principle of Equality.",
    roasts: {
      "The ethical principle that all individuals must be treated fairly and without bias.": "Moral Impartiality — how you TREAT people. Equality is that they HAVE equal value and status. Worth vs. treatment.",
      "The right of individuals to act and make choices without unnecessary restrictions.": "Freedom. Equality is equal value, not free choice.",
      "The ethical duty to actively do good and help others.": "Benevolence. Nice, but not equality."
    }
  },
  {
    n: 37, type: "mc", section: "Definitions",
    prompt: "Define: Principle of Benevolence",
    answer: "The ethical duty to actively do good and help others.",
    choices: [
      "The ethical duty to actively do good and help others.",
      "The optimal state of human happiness, well-being, and fulfillment.",
      "The moral demand that all humans have equal value and status.",
      "Minimizing constraints on individual liberty when creating rules."
    ],
    tip: "Benevolence = actively do good.",
    joke: "Benevolence is not a mood board. It’s a duty: go do good and help people. Flourishing is what you hope they get. Benevolence is you getting off the couch.",
    roasts: {
      "The optimal state of human happiness, well-being, and fulfillment.": "Human Flourishing — the result. Benevolence is the duty to HELP produce that result.",
      "The moral demand that all humans have equal value and status.": "Equality. Benevolence is doing good, not declaring equal worth.",
      "Minimizing constraints on individual liberty when creating rules.": "Minimum Infringement. That’s about laws being skinny, not about helping people."
    }
  },
  {
    n: 38, type: "mc", section: "Definitions",
    prompt: "Define: Principle of Minimum Infringement of Freedom",
    answer: "Minimizing constraints on individual liberty when creating rules.",
    choices: [
      "Minimizing constraints on individual liberty when creating rules.",
      "The right of individuals to act and make choices without unnecessary restrictions.",
      "Existing laws, rules, and customs used as a starting point to address new issues.",
      "The ethical principle that all individuals must be treated fairly and without bias."
    ],
    tip: "When making rules, cut freedom as little as possible.",
    joke: "This is Wiener saying: if you have to write a rule, don’t write a novel. Minimum Infringement of Freedom. Freedom is the right; this is the restraint on the rule-maker.",
    roasts: {
      "The right of individuals to act and make choices without unnecessary restrictions.": "That’s Principle of Freedom. Minimum Infringement is the follow-up: when you create rules, minimize the damage to that freedom.",
      "Existing laws, rules, and customs used as a starting point to address new issues.": "Received Policy Cluster — the old toolbox. Not a justice principle about liberty.",
      "The ethical principle that all individuals must be treated fairly and without bias.": "Moral Impartiality. Wrong drawer."
    }
  },
  {
    n: 39, type: "mc", section: "Definitions",
    prompt: "Define: Ethical Relativism",
    answer: "The belief that what is right or wrong depends on culture or personal opinion.",
    choices: [
      "The belief that what is right or wrong depends on culture or personal opinion.",
      "The ethical principle that all individuals must be treated fairly and without bias.",
      "An ethical theory judging actions by their outcomes while strictly respecting human rights.",
      "The moral demand that all humans have equal value and status."
    ],
    tip: "Right/wrong = culture or opinion. Wiener did not build justice on this.",
    joke: "Ethical Relativism is “it depends who’s asking.” That’s a terrible foundation for Wiener’s principles of justice, which is why it shows up as a contrast, not a hero.",
    roasts: {
      "The ethical principle that all individuals must be treated fairly and without bias.": "Impartiality is the opposite energy of relativism. Relativism says right/wrong depends on culture or opinion.",
      "An ethical theory judging actions by their outcomes while strictly respecting human rights.": "Just Consequentialism has a spine. Relativism has a shrug.",
      "The moral demand that all humans have equal value and status.": "Equality assumes a universal moral claim. Relativism says there is no universal. Opposite."
    }
  },
  {
    n: 40, type: "mc", section: "Definitions",
    prompt: "Define: Received Policy Cluster",
    answer: "Existing laws, rules, and customs used as a starting point to address new issues.",
    choices: [
      "Existing laws, rules, and customs used as a starting point to address new issues.",
      "A situation in which no appropriate rules or policies exist for a new technology.",
      "Confusion about the meaning of concepts in an ethical problem.",
      "Designing technology that intentionally integrates human values from the start."
    ],
    tip: "Received = the old rules we already have. Start here before inventing new ones.",
    joke: "Received Policy Cluster is the junk drawer of civilization: old laws, customs, rules. You rummage there FIRST. A vacuum is when the drawer is empty.",
    roasts: {
      "A situation in which no appropriate rules or policies exist for a new technology.": "Policy Vacuum — empty drawer. Received Policy Cluster is the drawer that’s already full of old rules.",
      "Confusion about the meaning of concepts in an ethical problem.": "Conceptual Muddle. Different problem, still Moor-adjacent chaos.",
      "Designing technology that intentionally integrates human values from the start.": "Value-Sensitive Computer Design. That’s building, not browsing old laws."
    }
  },
  {
    n: 41, type: "mc", section: "Definitions",
    prompt: "Define: Professional Ethics",
    answer: "Rules and codes of conduct that guide workers in a specific occupation.",
    choices: [
      "Rules and codes of conduct that guide workers in a specific occupation.",
      "The study of the ethical and social impacts of information technology.",
      "The professional organization that adopted a code in 1992.",
      "The act of gaining unauthorized access to computer systems or data."
    ],
    tip: "Occupation-specific codes = Professional Ethics (Gotterbarn’s focus).",
    joke: "Professional Ethics is the employee handbook for a job. Computer Ethics is the whole social conversation. Don’t shrink the universe to an HR PDF — unless the question asks for this.",
    roasts: {
      "The study of the ethical and social impacts of information technology.": "That’s the whole field (Computer and Information Ethics). Professional Ethics is just occupational codes of conduct.",
      "The professional organization that adopted a code in 1992.": "That’s ACM, an organization. Professional Ethics is the TYPE of rules those organizations write.",
      "The act of gaining unauthorized access to computer systems or data.": "That’s hacking, which professional ethics would like you not to do. Still not the definition."
    }
  },
  {
    n: 42, type: "mc", section: "Definitions",
    prompt: "Define: Core Human Values",
    answer: "Basic, universal needs required for survival and happiness (such as life and security).",
    choices: [
      "Basic, universal needs required for survival and happiness (such as life and security).",
      "Designing technology that intentionally integrates human values from the start.",
      "The optimal state of human happiness, well-being, and fulfillment.",
      "Privacy, Accuracy, Property, Accessibility, and Security."
    ],
    tip: "Life, security, happiness… the basics. PAPA+S are important IT-affected values, not this definition.",
    joke: "Core Human Values are the starter pack of being alive: life, security, happiness. PAPA+S are the IT-flavored values. Flourishing is when the starter pack is going really well.",
    roasts: {
      "Designing technology that intentionally integrates human values from the start.": "Value-Sensitive Computer Design — a method. Core Human Values are the needs themselves.",
      "The optimal state of human happiness, well-being, and fulfillment.": "Human Flourishing. Core values are the basic needs; flourishing is the peak state.",
      "Privacy, Accuracy, Property, Accessibility, and Security.": "That’s PAPA+S, a specific list of IT-affected values. Core Human Values are more basic: life, security, happiness."
    }
  },
  {
    n: 43, type: "mc", section: "Definitions",
    prompt: "Define: Just Consequentialism",
    answer: "An ethical theory judging actions by their outcomes while strictly respecting human rights.",
    choices: [
      "An ethical theory judging actions by their outcomes while strictly respecting human rights.",
      "The belief that what is right or wrong depends on culture or personal opinion.",
      "Ethics that judges actions by duty and rules regardless of outcomes.",
      "Ethics that judges character and virtues rather than single acts."
    ],
    tip: "Outcomes AND rights. Not pure utilitarianism, not relativism.",
    joke: "Just Consequentialism is utilitarianism that grew a conscience: check the results, but don’t run over human rights on the way. Relativism is still outside doing shrugs.",
    roasts: {
      "The belief that what is right or wrong depends on culture or personal opinion.": "Relativism. Just Consequentialism actually takes a stand: outcomes + rights.",
      "Ethics that judges actions by duty and rules regardless of outcomes.": "That’s Deontology. Just Consequentialism cares about outcomes — with a rights seatbelt.",
      "Ethics that judges character and virtues rather than single acts.": "Virtue Ethics. Wrong traditional theory."
    }
  },
  {
    n: 44, type: "mc", section: "Definitions",
    prompt: "Define: Moral Impartiality",
    answer: "The ethical principle that all individuals must be treated fairly and without bias.",
    choices: [
      "The ethical principle that all individuals must be treated fairly and without bias.",
      "The moral demand that all humans have equal value and status.",
      "The right of individuals to act and make choices without unnecessary restrictions.",
      "The belief that what is right or wrong depends on culture or personal opinion."
    ],
    tip: "Impartiality = fair treatment, no bias.",
    joke: "Moral Impartiality is the ref with no favorite team. Equality is “all players have human worth.” Relativism is “every stadium has its own rules.” This item is the ref.",
    roasts: {
      "The moral demand that all humans have equal value and status.": "Principle of Equality — equal WORTH. Impartiality is equal TREATMENT without bias.",
      "The right of individuals to act and make choices without unnecessary restrictions.": "Freedom. Impartiality is fairness, not liberty.",
      "The belief that what is right or wrong depends on culture or personal opinion.": "Relativism is bias’s chaotic cousin. Impartiality is the opposite."
    }
  },
  {
    n: 45, type: "mc", section: "Definitions",
    prompt: "Define: Value-Sensitive Computer Design",
    answer: "Designing technology that intentionally integrates human values from the start.",
    choices: [
      "Designing technology that intentionally integrates human values from the start.",
      "Software-based protections, like passwords and encryption, used to guard digital data.",
      "Basic, universal needs required for survival and happiness.",
      "Existing laws, rules, and customs used as a starting point for new issues."
    ],
    tip: "Bake human values into the design from day one.",
    joke: "Value-Sensitive Computer Design is “don’t bolt ethics on after the scandal.” Put privacy, fairness, and dignity in the blueprint. Logical security is just the locks.",
    roasts: {
      "Software-based protections, like passwords and encryption, used to guard digital data.": "Logical Security — the locks. Value-sensitive design is the whole house plan with human values built in.",
      "Basic, universal needs required for survival and happiness.": "Core Human Values — the ingredients. This item is the cooking method: design with those values from the start.",
      "Existing laws, rules, and customs used as a starting point for new issues.": "Received Policy Cluster. Old laws, not new design philosophy."
    }
  },
  {
    n: 46, type: "mc", section: "Definitions",
    prompt: "Define: Computer Crime",
    answer: "Any illegal activity where a computer is used as a tool or is the target of the crime.",
    choices: [
      "Any illegal activity where a computer is used as a tool or is the target of the crime.",
      "Criminal activities conducted entirely over the internet or computer networks.",
      "The act of gaining unauthorized access to computer systems or data.",
      "Malicious software designed to damage, disrupt, or exploit computer systems."
    ],
    tip: "Computer as tool OR target = Computer Crime. Entirely online = Cybercrime.",
    joke: "Computer Crime is the big net: the computer is the wrench OR the victim. Cybercrime is the online-only subdivision. Hacking is one popular sport inside both.",
    roasts: {
      "Criminal activities conducted entirely over the internet or computer networks.": "That’s Cybercrime — the online subset. Computer Crime also covers offline cases where a computer is the tool or the target.",
      "The act of gaining unauthorized access to computer systems or data.": "That’s Hacking, one species of computer crime, not the whole kingdom.",
      "Malicious software designed to damage, disrupt, or exploit computer systems.": "Malware — a tool. Computer Crime is the illegal activity."
    }
  },
  {
    n: 47, type: "mc", section: "Definitions",
    prompt: "Define: Cybercrime",
    answer: "Criminal activities conducted entirely over the internet or computer networks.",
    choices: [
      "Criminal activities conducted entirely over the internet or computer networks.",
      "Any illegal activity where a computer is used as a tool or is the target of the crime.",
      "The act of gaining unauthorized access to computer systems or data.",
      "Ethical rules and behaviors associated with the internet and online networks."
    ],
    tip: "Entirely over the internet/networks = Cybercrime.",
    joke: "Cybercrime happens on the wires. If someone smashes a laptop with a bat, that’s a computer-related crime, not a cybercrime. The “cyber” is the neighborhood, not the hardware.",
    roasts: {
      "Any illegal activity where a computer is used as a tool or is the target of the crime.": "Computer Crime — broader. Cybercrime is the “done entirely online” version.",
      "The act of gaining unauthorized access to computer systems or data.": "Hacking. Often cybercrime, not the definition of all cybercrime (fraud, harassment, etc. also count).",
      "Ethical rules and behaviors associated with the internet and online networks.": "Cyberethics — the should. Cybercrime is the already-illegal."
    }
  },
  {
    n: 48, type: "mc", section: "Definitions",
    prompt: "Define: Logical Security",
    answer: "Software-based protections, like passwords and encryption, used to guard digital data.",
    choices: [
      "Software-based protections, like passwords and encryption, used to guard digital data.",
      "The act of gaining unauthorized access to computer systems or data.",
      "The ability of computers to be shaped and programmed for any logical task.",
      "Identification, authentication, authorization, accountability, and confidentiality."
    ],
    tip: "Software locks: passwords, encryption = Logical Security.",
    joke: "Logical Security is the software padlock: passwords, encryption, permissions. Logical Malleability is the clay. Don’t lock a concept with a shapeshifter.",
    roasts: {
      "The act of gaining unauthorized access to computer systems or data.": "That’s hacking — what logical security is trying to stop.",
      "The ability of computers to be shaped and programmed for any logical task.": "Logical Malleability. Same first name, completely different cousin.",
      "Identification, authentication, authorization, accountability, and confidentiality.": "Those are the five ASPECTS of logical security, not the definition of the term itself. Definition = software-based protections."
    }
  },
  {
    n: 49, type: "mc", section: "Definitions",
    prompt: "Define: Malware",
    answer: "Malicious software designed to damage, disrupt, or exploit computer systems.",
    choices: [
      "Malicious software designed to damage, disrupt, or exploit computer systems.",
      "The act of gaining unauthorized access to computer systems or data.",
      "Criminal activities conducted entirely over the internet or computer networks.",
      "Software-based protections, like passwords and encryption."
    ],
    tip: "Malware = the evil program. Hacking = the evil act.",
    joke: "Malware is the rotten app. Hacking is the break-in. You can hack without malware and ship malware without being a charming movie hacker. This item is the software.",
    roasts: {
      "The act of gaining unauthorized access to computer systems or data.": "Hacking — the act. Malware is the malicious SOFTWARE.",
      "Criminal activities conducted entirely over the internet or computer networks.": "Cybercrime — the legal category. Malware is a type of weapon used in some of those crimes.",
      "Software-based protections, like passwords and encryption.": "That’s the good software (logical security). Malware is the bad software."
    }
  },
  {
    n: 50, type: "mc", section: "Definitions",
    prompt: "Define: Hacking",
    answer: "The act of gaining unauthorized access to computer systems or data.",
    choices: [
      "The act of gaining unauthorized access to computer systems or data.",
      "Malicious software designed to damage, disrupt, or exploit computer systems.",
      "Any illegal activity where a computer is used as a tool or is the target.",
      "Software-based protections, like passwords and encryption."
    ],
    tip: "Unauthorized access = Hacking.",
    joke: "Hacking is sneaking in without a key. Malware is a key-shaped virus. Computer crime is the whole criminal career. This question asked for the sneak.",
    roasts: {
      "Malicious software designed to damage, disrupt, or exploit computer systems.": "Malware. Hacking is the ACT of unauthorized access — with or without malware.",
      "Any illegal activity where a computer is used as a tool or is the target.": "Computer Crime, the umbrella. Hacking is one trick under it.",
      "Software-based protections, like passwords and encryption.": "Logical security — the thing hackers are trying to embarrass."
    }
  },

  /* ===== 51–75 ENUMERATION ===== */
  {
    n: 51, type: "enum", section: "Enumeration", group: "justice",
    prompt: "Enumerate Norbert Wiener’s Four Great Principles of Justice.",
    sub: "Type ONE principle (51 of 54). Any unused principle counts.",
    display: "Principle of Freedom",
    tip: "Freedom · Equality · Benevolence · Minimum Infringement of Freedom.",
    joke: "Wiener’s justice starter pack is only four items and you still left them on read. Freedom, Equality, Benevolence, Minimum Infringement of Freedom. That’s the whole boy band."
  },
  {
    n: 52, type: "enum", section: "Enumeration", group: "justice",
    prompt: "Enumerate Norbert Wiener’s Four Great Principles of Justice.",
    sub: "Type ONE principle (52 of 54). Don’t repeat.",
    display: "Principle of Equality",
    tip: "Freedom · Equality · Benevolence · Minimum Infringement of Freedom.",
    joke: "Still hunting Wiener’s four? Freedom, Equality, Benevolence, Minimum Infringement of Freedom. If you wrote “be nice online,” that’s a poster, not a principle."
  },
  {
    n: 53, type: "enum", section: "Enumeration", group: "justice",
    prompt: "Enumerate Norbert Wiener’s Four Great Principles of Justice.",
    sub: "Type ONE principle (53 of 54).",
    display: "Principle of Benevolence",
    tip: "Freedom · Equality · Benevolence · Minimum Infringement of Freedom.",
    joke: "Benevolence is the one that says actually help people — not just leave them alone. The set is still Freedom, Equality, Benevolence, Minimum Infringement."
  },
  {
    n: 54, type: "enum", section: "Enumeration", group: "justice",
    prompt: "Enumerate Norbert Wiener’s Four Great Principles of Justice.",
    sub: "Type the last unused principle (54 of 54).",
    display: "Principle of Minimum Infringement of Freedom",
    tip: "Freedom · Equality · Benevolence · Minimum Infringement of Freedom.",
    joke: "The long one is Principle of Minimum Infringement of Freedom. It’s Freedom’s anxious lawyer: “fine, make a rule, but make it tiny.”"
  },
  {
    n: 55, type: "enum", section: "Enumeration", group: "method",
    prompt: "Enumerate the four major steps in Wiener’s methodology for analyzing information-ethics issues.",
    sub: "Type ONE step (55 of 58). Order doesn’t matter.",
    display: "Identify an ethical issue involving information technology.",
    tip: "Identify issue → Search received policies → Clarify muddles → Design new rules.",
    joke: "Wiener’s method is a four-step recipe, not a vibe. 1 Identify the IT ethics issue. 2 Search the received policy cluster. 3 Clarify muddles. 4 Design new rules if the old ones fail."
  },
  {
    n: 56, type: "enum", section: "Enumeration", group: "method",
    prompt: "Enumerate the four major steps in Wiener’s methodology for analyzing information-ethics issues.",
    sub: "Type ONE step (56 of 58).",
    display: "Search for existing policies or rules (the received policy cluster).",
    tip: "Identify issue → Search received policies → Clarify muddles → Design new rules.",
    joke: "Step two is rummaging through the received policy cluster — old laws and customs — before you LARPing as a legislature."
  },
  {
    n: 57, type: "enum", section: "Enumeration", group: "method",
    prompt: "Enumerate the four major steps in Wiener’s methodology for analyzing information-ethics issues.",
    sub: "Type ONE step (57 of 58).",
    display: "Clarify any conceptual ambiguities or muddles.",
    tip: "Identify issue → Search received policies → Clarify muddles → Design new rules.",
    joke: "If the concepts are mush, you don’t write a law yet. You clarify the muddle. Wiener was basically “define your terms” with extra degrees."
  },
  {
    n: 58, type: "enum", section: "Enumeration", group: "method",
    prompt: "Enumerate the four major steps in Wiener’s methodology for analyzing information-ethics issues.",
    sub: "Type the last unused step (58 of 58).",
    display: "Design new rules using the Great Principles of Justice if existing rules are inadequate.",
    tip: "Identify issue → Search received policies → Clarify muddles → Design new rules.",
    joke: "Last step: if the old rules are trash, design new ones with the Great Principles of Justice. You don’t freestyle morality; you use Freedom, Equality, Benevolence, Minimum Infringement."
  },
  {
    n: 59, type: "enum", section: "Enumeration", group: "theories",
    prompt: "Enumerate three traditional ethical theories mentioned in the lesson.",
    sub: "Type ONE theory (59 of 61).",
    display: "Utilitarianism (Consequentialism)",
    tip: "Utilitarianism / Consequentialism · Deontology (Kant) · Virtue Ethics.",
    joke: "There are three classics and they all have fan clubs: Utilitarianism (consequences), Deontology (duty/Kant), Virtue Ethics (character). Not “be kind” and not Floridi. The old trio."
  },
  {
    n: 60, type: "enum", section: "Enumeration", group: "theories",
    prompt: "Enumerate three traditional ethical theories mentioned in the lesson.",
    sub: "Type ONE theory (60 of 61).",
    display: "Deontology (Kantian Duty Ethics)",
    tip: "Utilitarianism / Consequentialism · Deontology (Kant) · Virtue Ethics.",
    joke: "Deontology is Kant yelling “duty!” across a library. Still one of the three: Utilitarianism, Deontology, Virtue Ethics."
  },
  {
    n: 61, type: "enum", section: "Enumeration", group: "theories",
    prompt: "Enumerate three traditional ethical theories mentioned in the lesson.",
    sub: "Type the last unused theory (61 of 61).",
    display: "Virtue Ethics",
    tip: "Utilitarianism / Consequentialism · Deontology (Kant) · Virtue Ethics.",
    joke: "Virtue Ethics is Aristotle asking what kind of person you’re becoming, not what rule you broke today. Third member of the classic trio."
  },
  {
    n: 62, type: "enum", section: "Enumeration", group: "papa",
    prompt: "Enumerate five important human values affected by information technology (PAPA + Security).",
    sub: "Type ONE value (62 of 66). Hint: P-A-P-A-S.",
    display: "Privacy",
    tip: "Privacy · Accuracy · Property · Accessibility · Security.",
    joke: "PAPA + S. Privacy, Accuracy, Property, Accessibility, Security. If you can’t remember PAPA you can at least remember it’s a dad and a padlock."
  },
  {
    n: 63, type: "enum", section: "Enumeration", group: "papa",
    prompt: "Enumerate five important human values affected by information technology (PAPA + Security).",
    sub: "Type ONE value (63 of 66).",
    display: "Accuracy",
    tip: "Privacy · Accuracy · Property · Accessibility · Security.",
    joke: "Accuracy is the second A in PAPA — wrong data ruins lives. The list is still Privacy, Accuracy, Property, Accessibility, Security."
  },
  {
    n: 64, type: "enum", section: "Enumeration", group: "papa",
    prompt: "Enumerate five important human values affected by information technology (PAPA + Security).",
    sub: "Type ONE value (64 of 66).",
    display: "Property",
    tip: "Privacy · Accuracy · Property · Accessibility · Security.",
    joke: "Property = who owns the data/software. Not “prosperity.” PAPA is not a business seminar."
  },
  {
    n: 65, type: "enum", section: "Enumeration", group: "papa",
    prompt: "Enumerate five important human values affected by information technology (PAPA + Security).",
    sub: "Type ONE value (65 of 66).",
    display: "Accessibility",
    tip: "Privacy · Accuracy · Property · Accessibility · Security.",
    joke: "Accessibility is who can GET the information. Privacy is who CAN’T. They fight. Both are on the list."
  },
  {
    n: 66, type: "enum", section: "Enumeration", group: "papa",
    prompt: "Enumerate five important human values affected by information technology (PAPA + Security).",
    sub: "Type the last unused value (66 of 66).",
    display: "Security",
    tip: "Privacy · Accuracy · Property · Accessibility · Security.",
    joke: "The +S is Security. PAPA without Security is a dad who left the door open. Privacy, Accuracy, Property, Accessibility, Security."
  },
  {
    n: 67, type: "enum", section: "Enumeration", group: "sec",
    prompt: "Enumerate the five aspects of logical computer security.",
    sub: "Type ONE aspect (67 of 71).",
    display: "Identification",
    tip: "Identification · Authentication · Authorization · Accountability · Confidentiality (or Integrity).",
    joke: "Five aspects: Identification, Authentication, Authorization, Accountability, Confidentiality (or Integrity). I-A-A-A-C. It sounds like a distressed goat and that’s how you’ll remember it."
  },
  {
    n: 68, type: "enum", section: "Enumeration", group: "sec",
    prompt: "Enumerate the five aspects of logical computer security.",
    sub: "Type ONE aspect (68 of 71).",
    display: "Authentication",
    tip: "Identification · Authentication · Authorization · Accountability · Confidentiality (or Integrity).",
    joke: "Identification is “who are you?” Authentication is “prove it.” Different questions. Both are on the list."
  },
  {
    n: 69, type: "enum", section: "Enumeration", group: "sec",
    prompt: "Enumerate the five aspects of logical computer security.",
    sub: "Type ONE aspect (69 of 71).",
    display: "Authorization",
    tip: "Identification · Authentication · Authorization · Accountability · Confidentiality (or Integrity).",
    joke: "Authorization is “are you ALLOWED to do that?” Authentication only proved you’re you. Being you is not a permission slip."
  },
  {
    n: 70, type: "enum", section: "Enumeration", group: "sec",
    prompt: "Enumerate the five aspects of logical computer security.",
    sub: "Type ONE aspect (70 of 71).",
    display: "Accountability",
    tip: "Identification · Authentication · Authorization · Accountability · Confidentiality (or Integrity).",
    joke: "Accountability is the paper trail: we can tell who did what. Without it, every hack is a ghost story."
  },
  {
    n: 71, type: "enum", section: "Enumeration", group: "sec",
    prompt: "Enumerate the five aspects of logical computer security.",
    sub: "Type the last unused aspect (71 of 71). Confidentiality or Integrity counts.",
    display: "Confidentiality (or Integrity)",
    tip: "Identification · Authentication · Authorization · Accountability · Confidentiality (or Integrity).",
    joke: "Last seat: Confidentiality (keeping secrets) or Integrity (data not quietly edited). The key accepts either. Very generous. Unlike me."
  },
  {
    n: 72, type: "enum", section: "Enumeration", group: "floridi",
    prompt: "Enumerate Floridi’s four fundamental principles of Information Ethics.",
    sub: "Type ONE law (72 of 75). Name or full sentence is fine.",
    display: "Null Law: Entropy ought not to be caused in the infosphere.",
    tip: "Null → Prevention → Removal → Flourishing.",
    joke: "Floridi’s four: Null (don’t CAUSE entropy), Prevention (stop it), Removal (clean it up), Flourishing (help informational entities thrive). It’s leave-no-trace camping for data."
  },
  {
    n: 73, type: "enum", section: "Enumeration", group: "floridi",
    prompt: "Enumerate Floridi’s four fundamental principles of Information Ethics.",
    sub: "Type ONE law (73 of 75).",
    display: "Prevention Law: Entropy ought to be prevented in the infosphere.",
    tip: "Null → Prevention → Removal → Flourishing.",
    joke: "Prevention Law: entropy ought to be prevented. Null is “don’t start it.” Prevention is “don’t let it start.” Yes, philosophers will split that hair."
  },
  {
    n: 74, type: "enum", section: "Enumeration", group: "floridi",
    prompt: "Enumerate Floridi’s four fundamental principles of Information Ethics.",
    sub: "Type ONE law (74 of 75).",
    display: "Removal Law: Entropy ought to be removed from the infosphere.",
    tip: "Null → Prevention → Removal → Flourishing.",
    joke: "Removal Law: if entropy already crashed on the couch, evict it. Don’t just “raise awareness.” Remove it from the infosphere."
  },
  {
    n: 75, type: "enum", section: "Enumeration", group: "floridi",
    prompt: "Enumerate Floridi’s four fundamental principles of Information Ethics.",
    sub: "Type the last unused law (75 of 75).",
    display: "Flourishing Law: The flourishing of informational entities ought to be promoted.",
    tip: "Null → Prevention → Removal → Flourishing.",
    joke: "Flourishing Law is the only positive one: don’t just fight entropy — help informational entities flourish. Floridi wanted you to be a gardener, not only an exterminator."
  }
];

const GROUP_KEYS = {
  justice: ["freedom", "equality", "benevolence", "min-infringement"],
  method: ["identify", "received", "clarify", "design"],
  theories: ["util", "deont", "virtue"],
  papa: ["privacy", "accuracy", "property", "accessibility", "security"],
  sec: ["identification", "authentication", "authorization", "accountability", "confidentiality"],
  floridi: ["null", "prevention", "removal", "flourishing"]
};

const GROUP_LABELS = {
  freedom: "Principle of Freedom",
  equality: "Principle of Equality",
  benevolence: "Principle of Benevolence",
  "min-infringement": "Principle of Minimum Infringement of Freedom",
  identify: "Identify an ethical issue involving information technology.",
  received: "Search for existing policies or rules (the received policy cluster).",
  clarify: "Clarify any conceptual ambiguities or muddles.",
  design: "Design new rules using the Great Principles of Justice if existing rules are inadequate.",
  util: "Utilitarianism (Consequentialism)",
  deont: "Deontology (Kantian Duty Ethics)",
  virtue: "Virtue Ethics",
  privacy: "Privacy",
  accuracy: "Accuracy",
  property: "Property",
  accessibility: "Accessibility",
  security: "Security",
  identification: "Identification",
  authentication: "Authentication",
  authorization: "Authorization",
  accountability: "Accountability",
  confidentiality: "Confidentiality (or Integrity)",
  null: "Null Law: Entropy ought not to be caused in the infosphere.",
  prevention: "Prevention Law: Entropy ought to be prevented in the infosphere.",
  removal: "Removal Law: Entropy ought to be removed from the infosphere.",
  flourishing: "Flourishing Law: The flourishing of informational entities ought to be promoted."
};

function norm(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function matchEnum(group, raw) {
  const t = norm(raw);
  if (!t) return null;
  if (group === "justice") {
    if (t.includes("minimum") || t.includes("min ") || t.includes("infringement") || t.includes("least")) return "min-infringement";
    if (t.includes("freedom") || t.includes("liberty")) return "freedom";
    if (t.includes("equal")) return "equality";
    if (t.includes("benevol") || t.includes("do good") || t.includes("help other")) return "benevolence";
  }
  if (group === "method") {
    if (t.includes("identif") || t.includes("find an ethical") || t.includes("recognize")) return "identify";
    if (t.includes("received") || t.includes("existing") || t.includes("search") || t.includes("policy cluster") || t.includes("look for")) return "received";
    if (t.includes("clarif") || t.includes("muddle") || t.includes("ambigu") || t.includes("concept")) return "clarify";
    if (t.includes("design") || t.includes("new rule") || t.includes("new polic") || t.includes("great principle") || t.includes("if existing")) return "design";
  }
  if (group === "theories") {
    if (t.includes("utilitar") || t.includes("consequential")) return "util";
    if (t.includes("deont") || t.includes("kant") || t.includes("duty")) return "deont";
    if (t.includes("virtue")) return "virtue";
  }
  if (group === "papa") {
    if (t.includes("privacy") || t.includes("private")) return "privacy";
    if (t.includes("accurac") || t.includes("accurate")) return "accuracy";
    if (t.includes("propert") || t.includes("ownership")) return "property";
    if (t.includes("access")) return "accessibility";
    if (t.includes("secur")) return "security";
  }
  if (group === "sec") {
    if (t.includes("identif")) return "identification";
    if (t.includes("authentic")) return "authentication";
    if (t.includes("authoriz")) return "authorization";
    if (t.includes("accountab") || t.includes("audit")) return "accountability";
    if (t.includes("confidential") || t.includes("integrit")) return "confidentiality";
  }
  if (group === "floridi") {
    if (t.includes("null") || t.includes("not to be caused") || t.includes("ought not") || t.includes("should not be caused") || t.includes("do not cause") || t.includes("dont cause") || t.includes("not cause")) return "null";
    if (t.includes("prevent")) return "prevention";
    if (t.includes("remov") || t.includes("eliminat")) return "removal";
    if (t.includes("flourish") || t.includes("promot")) return "flourishing";
  }
  return null;
}

const app = document.getElementById("app");
const state = {
  view: "home",
  queue: [],
  i: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  answered: false,
  history: [],
  used: {},
  shuffleQ: false,
  sound: true
};

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let audioCtx = null;
function ctx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}
function beep(freq, dur, type, gain) {
  if (!state.sound) return;
  try {
    const c = ctx();
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type || "sine";
    o.frequency.value = freq;
    g.gain.value = gain || 0.05;
    o.connect(g);
    g.connect(c.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
    o.stop(c.currentTime + dur);
  } catch (e) { /* ignore */ }
}
function sfxOk() { beep(523, 0.08, "triangle", 0.05); setTimeout(() => beep(784, 0.13, "triangle", 0.05), 80); }
function sfxBad() {
  beep(196, 0.18, "sawtooth", 0.035);
  setTimeout(() => beep(155, 0.28, "sawtooth", 0.03), 160);
}
function sfxDone() {
  [392, 494, 587, 784].forEach((f, i) => setTimeout(() => beep(f, 0.15, "triangle", 0.05), i * 110));
}

function golemSVG() {
  return `<svg class="golem" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="18" y="22" width="60" height="52" rx="14" fill="#1c0c14" stroke="#f5c15d" stroke-width="3"/>
    <rect x="30" y="10" width="36" height="16" rx="6" fill="#1c0c14" stroke="#ff4d8d" stroke-width="2.5"/>
    <circle cx="48" cy="14" r="3" fill="#f5c15d"/>
    <rect x="30" y="36" width="12" height="10" rx="2" fill="#ff4d8d"/>
    <rect x="54" y="36" width="12" height="10" rx="2" fill="#ff4d8d"/>
    <path d="M36 62c4 6 20 6 24 0" stroke="#f5c15d" stroke-width="3" stroke-linecap="round"/>
    <path d="M8 40h10M78 40h10" stroke="#b48cff" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
}

function roastFor(q, picked) {
  if (q.roasts && picked && q.roasts[picked]) return q.roasts[picked];
  return q.joke || "";
}

function render() {
  if (state.view === "home") return renderHome();
  if (state.view === "quiz") return renderQuiz();
  if (state.view === "results") return renderResults();
}

function renderHome() {
  app.innerHTML = `
    <section class="hero">
      <div class="badge">4 choices · jokes on miss · exam tomorrow</div>
      ${golemSVG()}
      <h1><span>Ethics Roast</span>75-Item Drill</h1>
      <p class="lede">Same exam items. Four answers instead of two. Get it wrong and Golem roasts the question <em>and</em> the real answer so it actually sticks.</p>
    </section>
    <div class="modes">
      <button class="mode primary" data-mode="all">
        <div class="kicker">recommended</div>
        <h2>Full 75 — roast edition</h2>
        <p>1–50 have A B C D. 51–75 you type, like the real test.</p>
      </button>
      <button class="mode" data-mode="id">
        <div class="kicker">items 1–25</div>
        <h2>Identification</h2>
        <p>People, books, terms. Four choices.</p>
      </button>
      <button class="mode" data-mode="def">
        <div class="kicker">items 26–50</div>
        <h2>Definitions</h2>
        <p>Four definitions. Three of them are traps.</p>
      </button>
      <button class="mode" data-mode="enum">
        <div class="kicker">items 51–75</div>
        <h2>Enumeration</h2>
        <p>No choices. Type the lists. Still get roasted.</p>
      </button>
    </div>
    <div class="toggles">
      <label><input type="checkbox" id="shuffleQ" ${state.shuffleQ ? "checked" : ""}/> Shuffle questions</label>
      <label><input type="checkbox" id="sound" ${state.sound ? "checked" : ""}/> Sound (including sad trombone)</label>
    </div>
    <div class="tips">
      <strong>Keys</strong>
      <ol>
        <li><strong>1–4</strong> or <strong>A–D</strong> to pick a choice.</li>
        <li><strong>Enter</strong> checks a typed answer or goes to the next item.</li>
        <li>The roast is the study note. Read it. Laugh. Remember it tomorrow.</li>
      </ol>
    </div>
    <p class="footer-note">VS Code → open this folder → Live Server on index.html</p>
  `;
  app.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => start(btn.dataset.mode));
  });
  app.querySelector("#shuffleQ").addEventListener("change", (e) => { state.shuffleQ = e.target.checked; });
  app.querySelector("#sound").addEventListener("change", (e) => { state.sound = e.target.checked; });
}

function start(mode) {
  let pool = QUESTIONS.slice();
  if (mode === "id") pool = QUESTIONS.filter((q) => q.n <= 25);
  if (mode === "def") pool = QUESTIONS.filter((q) => q.n >= 26 && q.n <= 50);
  if (mode === "enum") pool = QUESTIONS.filter((q) => q.n >= 51);
  if (mode === "missed") pool = state.history.filter((h) => !h.ok).map((h) => QUESTIONS.find((q) => q.n === h.n));
  state.queue = state.shuffleQ ? shuffle(pool) : pool.slice();
  state.i = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.answered = false;
  state.history = [];
  state.used = { justice: [], method: [], theories: [], papa: [], sec: [], floridi: [] };
  state.view = "quiz";
  render();
}

function current() { return state.queue[state.i]; }

const KEYS = ["A", "B", "C", "D"];

function renderQuiz() {
  const q = current();
  if (!q) { state.view = "results"; return render(); }
  const total = state.queue.length;
  const pct = Math.round((state.i / total) * 100);
  const choices = q.type === "mc" ? shuffle(q.choices) : [];

  app.innerHTML = `
    <div class="topbar">
      <div class="brand">roast.drill</div>
      <div class="stats">
        <span class="pill">${state.i + 1} / ${total}</span>
        <span class="pill good">score ${state.score}</span>
        <span class="pill ${state.streak >= 3 ? "hot" : ""}">streak ${state.streak}</span>
      </div>
    </div>
    <div class="progress"><i style="width:${pct}%"></i></div>
    <article class="card" id="qcard">
      <div class="section-tag">${q.section} · item ${q.n}</div>
      <div class="qnum">Question ${state.i + 1} of ${total}</div>
      <h2 class="question">${esc(q.prompt)}</h2>
      <p class="subq">${q.sub ? esc(q.sub) : (q.type === "mc" ? "Four choices. One of them is innocent." : "No choices. Type what you’d write on the exam.")}</p>
      <div id="body"></div>
      <div id="fb"></div>
      <div class="actions">
        <button class="btn ghost" id="quit">Quit</button>
        <div class="row-btns" id="nextslot"></div>
      </div>
    </article>
  `;

  const body = app.querySelector("#body");
  if (q.type === "mc") {
    body.innerHTML = `<div class="choices">
      ${choices.map((c, idx) => `
        <button class="choice" data-choice="${escAttr(c)}">
          <span class="key">${KEYS[idx]}</span>
          <span>${esc(c)}</span>
        </button>`).join("")}
    </div>`;
    body.querySelectorAll(".choice").forEach((btn) => {
      btn.addEventListener("click", () => submitMC(btn.dataset.choice));
    });
  } else {
    body.innerHTML = `<form class="typed" id="enumForm">
      <input id="typed" autocomplete="off" placeholder="Type your answer here…" />
      <div class="row-btns">
        <button class="btn gold" type="submit">Check answer</button>
        <button class="btn ghost" type="button" id="idk">I don’t know — roast me</button>
      </div>
    </form>`;
    const input = body.querySelector("#typed");
    setTimeout(() => input.focus(), 30);
    body.querySelector("#enumForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!state.answered) submitEnum(input.value, false);
    });
    body.querySelector("#idk").addEventListener("click", () => submitEnum("", true));
  }

  app.querySelector("#quit").addEventListener("click", () => {
    if (state.history.length && !confirm("Quit and see your score so far?")) return;
    if (!state.history.length) { state.view = "home"; return render(); }
    state.view = "results";
    render();
  });
}

function submitMC(choice) {
  if (state.answered) return;
  const q = current();
  const ok = choice === q.answer;
  finish(ok, choice, q.answer, roastFor(q, choice));
  app.querySelectorAll(".choice").forEach((btn) => {
    btn.disabled = true;
    if (btn.dataset.choice === q.answer) btn.classList.add("correct");
    else if (btn.dataset.choice === choice && !ok) btn.classList.add("wrong");
  });
}

function submitEnum(value, giveUp) {
  if (state.answered) return;
  const q = current();
  const key = giveUp ? null : matchEnum(q.group, value);
  const used = state.used[q.group] || [];
  let ok = false;
  let extraJoke = "";
  if (key && used.includes(key)) {
    ok = false;
    extraJoke = ` You already used “${GROUP_LABELS[key]}.” That’s not a principle, that’s a loop.`;
  } else if (key) {
    ok = true;
    state.used[q.group] = used.concat(key);
  }
  const shown = ok ? GROUP_LABELS[key] : q.display;
  finish(ok, value || "(blank)", shown, (ok ? "" : q.joke) + extraJoke);
}

function finish(ok, given, correct, roast) {
  state.answered = true;
  if (ok) {
    state.score += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    sfxOk();
  } else {
    state.streak = 0;
    sfxBad();
    app.querySelector("#qcard").classList.add("shake");
  }
  const q = current();
  state.history.push({
    n: q.n, section: q.section, prompt: q.prompt, ok,
    given, correct, tip: q.tip, roast: ok ? "" : roast
  });

  const fb = app.querySelector("#fb");
  fb.innerHTML = ok ? `
    <div class="feedback ok">
      <h3>${state.streak >= 3 ? `Correct — streak ${state.streak}. Golem is briefly speechless.` : "Correct. Golem has nothing mean to say."}</h3>
      <p><strong>Answer:</strong> ${esc(correct)}</p>
      <p style="margin-top:6px">${esc(q.tip)}</p>
    </div>
  ` : `
    <div class="feedback bad">
      <h3>Wrong. The peanut gallery is open.</h3>
      <p><strong>Answer:</strong> ${esc(correct)}</p>
      <div class="joke"><span class="who">Golem’s roast</span>${esc(roast)}</div>
    </div>
  `;

  const slot = app.querySelector("#nextslot");
  slot.innerHTML = `<button class="btn gold" id="next">${state.i + 1 === state.queue.length ? "See results" : "Next question"}</button>`;
  slot.querySelector("#next").addEventListener("click", nextQ);
  slot.querySelector("#next").focus();
}

function nextQ() {
  state.i += 1;
  state.answered = false;
  if (state.i >= state.queue.length) {
    state.view = "results";
    sfxDone();
  }
  render();
}

function renderResults() {
  const total = state.history.length || 1;
  const score = state.history.filter((h) => h.ok).length;
  const pct = Math.round((score / total) * 100);
  const grade = pct >= 90 ? "ROAST-PROOF" : pct >= 80 ? "ONLY LIGHTLY TOASTED" : pct >= 70 ? "CRISPY" : pct >= 50 ? "WELL DONE (UNFORTUNATELY)" : "Golem filed a complaint";
  const sections = ["Identification", "Definitions", "Enumeration"];
  const missed = state.history.filter((h) => !h.ok);

  app.innerHTML = `
    <section class="score-hero">
      ${golemSVG()}
      <div class="badge">curtain call</div>
      <div class="big-score">${score}/${state.history.length}</div>
      <div class="grade">${grade} · ${pct}%</div>
      <p class="lede">Best streak ${state.bestStreak}. ${missed.length ? "Read the roasts again — that’s the study guide wearing a joke hat." : "Clean sweep. Golem is unemployed. Skim the lists once more anyway."}</p>
    </section>
    <div class="card">
      <div class="bars">
        ${sections.map((s) => {
          const rows = state.history.filter((h) => h.section === s);
          if (!rows.length) return "";
          const ok = rows.filter((h) => h.ok).length;
          const p = Math.round((ok / rows.length) * 100);
          return `<div class="bar-row"><span>${s}</span><div class="bar-track"><i style="width:${p}%"></i></div><b>${ok}/${rows.length}</b></div>`;
        }).join("")}
      </div>
      <div class="row-btns" style="margin-bottom:16px">
        <button class="btn gold" id="again">Retry this set</button>
        ${missed.length ? `<button class="btn pink" id="missed">Retry ${missed.length} missed</button>` : ""}
        <button class="btn ghost" id="home">Home</button>
      </div>
      ${missed.length ? `<h3 style="margin:8px 0 4px">Missed — plus the joke that should haunt you</h3>` : ""}
      ${missed.map((h) => `
        <div class="miss">
          <div class="meta">ITEM ${h.n} · ${h.section}</div>
          <h4>${esc(h.prompt)}</h4>
          <div class="ans">Correct: ${esc(h.correct)}</div>
          <p style="color:var(--muted);font-size:13px;margin-top:4px">You picked: ${esc(String(h.given || "—"))}</p>
          ${h.roast ? `<p class="joke-mini">${esc(h.roast)}</p>` : ""}
        </div>`).join("")}
    </div>
    <p class="footer-note">1948 Cybernetics · 1950 Human Use · 1963 God & Golem · PAPA+S · I-A-A-A-C · Null-Prevent-Remove-Flourish</p>
  `;

  app.querySelector("#again").addEventListener("click", () => {
    const ns = state.history.map((h) => h.n);
    if (ns[0] <= 25 && ns[ns.length - 1] >= 51 && ns.length > 50) start("all");
    else if (ns[0] >= 51) start("enum");
    else if (ns[0] >= 26) start("def");
    else start("id");
  });
  const m = app.querySelector("#missed");
  if (m) m.addEventListener("click", () => start("missed"));
  app.querySelector("#home").addEventListener("click", () => { state.view = "home"; render(); });
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function escAttr(s) {
  return esc(s).replace(/"/g, "&quot;");
}

document.addEventListener("keydown", (e) => {
  if (state.view !== "quiz") return;
  if (state.answered && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    nextQ();
    return;
  }
  if (state.answered) return;
  const q = current();
  if (!q || q.type !== "mc") return;
  const map = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3, A: 0, B: 1, C: 2, D: 3 };
  if (map[e.key] === undefined) return;
  const btns = app.querySelectorAll(".choice");
  if (btns[map[e.key]]) {
    e.preventDefault();
    btns[map[e.key]].click();
  }
});

render();
