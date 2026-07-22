// ══════════════════════════════════════════════════════════════
// DATA
// ══════════════════════════════════════════════════════════════
const PLAN = {
  "A1": [
    {
      "week": 1,
      "title": "Greetings & Introductions",
      "icon": "👋",
      "topic": "greetings",
      "focus": "Say hello, introduce yourself, basic courtesy"
    },
    {
      "week": 2,
      "title": "Numbers, Time & Dates",
      "icon": "🔢",
      "topic": "numbers",
      "focus": "Count, tell the time, days & months"
    },
    {
      "week": 3,
      "title": "Food & Eating Out",
      "icon": "🥐",
      "topic": "food",
      "focus": "Order food, read a menu, describe tastes"
    },
    {
      "week": 4,
      "title": "Travel & Directions",
      "icon": "🗺️",
      "topic": "travel",
      "focus": "Navigate, ask for help, buy tickets"
    },
    {
      "week": 5,
      "title": "Family & People",
      "icon": "👨‍👩‍👧",
      "topic": "family",
      "focus": "Describe your family, relationships"
    },
    {
      "week": 6,
      "title": "Shopping & Money",
      "icon": "🛍️",
      "topic": "shopping",
      "focus": "Shop, prices, clothes, sizes"
    },
    {
      "week": 7,
      "title": "Home & Daily Life",
      "icon": "🏠",
      "topic": "home",
      "focus": "Rooms, furniture, daily routine"
    },
    {
      "week": 8,
      "title": "Health & Emergencies",
      "icon": "🏥",
      "topic": "health",
      "focus": "Body, symptoms, ask for help"
    }
  ],
  "A2": [
    {
      "week": 1,
      "title": "Daily Routine",
      "icon": "⏰",
      "topic": "routine",
      "focus": "Morning to night activities"
    },
    {
      "week": 2,
      "title": "Work & Professions",
      "icon": "💼",
      "topic": "work",
      "focus": "Jobs, workplace, skills"
    },
    {
      "week": 3,
      "title": "Hobbies & Leisure",
      "icon": "🎨",
      "topic": "hobbies",
      "focus": "Sports, arts, entertainment"
    },
    {
      "week": 4,
      "title": "City & Services",
      "icon": "🏙️",
      "topic": "city",
      "focus": "Banks, post office, services"
    },
    {
      "week": 5,
      "title": "Weather & Nature",
      "icon": "🌤️",
      "topic": "weather",
      "focus": "Seasons, forecast, environment"
    },
    {
      "week": 6,
      "title": "Past Events",
      "icon": "📅",
      "topic": "past",
      "focus": "Passé composé, telling stories"
    },
    {
      "week": 7,
      "title": "Future Plans",
      "icon": "🚀",
      "topic": "future",
      "focus": "Futur proche, making plans"
    },
    {
      "week": 8,
      "title": "Feelings & Opinions",
      "icon": "💬",
      "topic": "opinions",
      "focus": "Express views, agree/disagree"
    }
  ],
  "B1": [
    {
      "week": 1,
      "title": "Travel Stories & Experiences",
      "icon": "✈️",
      "topic": "travel_b1",
      "focus": "Talk about past trips using the passé composé and imparfait"
    },
    {
      "week": 2,
      "title": "Environment & Society",
      "icon": "🌍",
      "topic": "environment",
      "focus": "Discuss environmental issues and express opinions"
    },
    {
      "week": 3,
      "title": "Media & Technology",
      "icon": "📱",
      "topic": "media",
      "focus": "Talk about news, the internet, and social media habits"
    },
    {
      "week": 4,
      "title": "Education & Learning",
      "icon": "🎓",
      "topic": "education",
      "focus": "Describe school and university experiences and learning goals"
    },
    {
      "week": 5,
      "title": "Relationships & Conflict",
      "icon": "💬",
      "topic": "relationships",
      "focus": "Express feelings, resolve disagreements, and talk about hypotheticals"
    },
    {
      "week": 6,
      "title": "Arts & Culture",
      "icon": "🎭",
      "topic": "culture",
      "focus": "Discuss films, books, and music, and give opinions and reviews"
    },
    {
      "week": 7,
      "title": "Health & Wellbeing",
      "icon": "🧘",
      "topic": "health_b1",
      "focus": "Discuss lifestyle, give advice, and express necessity with il faut / devoir"
    },
    {
      "week": 8,
      "title": "Dreams & Future Plans",
      "icon": "🔮",
      "topic": "future_plans_b1",
      "focus": "Use the conditional mood and hypothetical si clauses to talk about dreams and future plans"
    }
  ],
  "B2": [
    {
      "week": 1,
      "title": "Debate & Persuasion",
      "icon": "🗣️",
      "topic": "debate",
      "focus": "argue viewpoints, subjunctive mood after opinion/doubt"
    },
    {
      "week": 2,
      "title": "Business & Economy",
      "icon": "💹",
      "topic": "business",
      "focus": "workplace negotiations, economic vocabulary"
    },
    {
      "week": 3,
      "title": "Politics & Current Affairs",
      "icon": "🏛️",
      "topic": "politics",
      "focus": "discuss news, express nuanced opinions"
    },
    {
      "week": 4,
      "title": "Literature & Ideas",
      "icon": "📚",
      "topic": "literature",
      "focus": "analyze texts, abstract vocabulary"
    },
    {
      "week": 5,
      "title": "Science & Innovation",
      "icon": "🔬",
      "topic": "science",
      "focus": "discuss technology/research, passive voice"
    },
    {
      "week": 6,
      "title": "Society & Identity",
      "icon": "🌐",
      "topic": "immigration",
      "focus": "discuss cultural identity, social issues"
    },
    {
      "week": 7,
      "title": "Law & Ethics",
      "icon": "⚖️",
      "topic": "law",
      "focus": "discuss rights/rules, formal register"
    },
    {
      "week": 8,
      "title": "Career & Ambitions",
      "icon": "💼",
      "topic": "career",
      "focus": "job interviews, professional writing, subjunctive after opinion"
    }
  ]
};

const VOCAB = {
  "greetings": [
    {
      "fr": "Bonjour",
      "ph": "[bon-ZHOOR]",
      "en": "Hello / Good morning",
      "ex": "Bonjour! Comment allez-vous?"
    },
    {
      "fr": "Bonsoir",
      "ph": "[bon-SWAHR]",
      "en": "Good evening",
      "ex": "Bonsoir, madame."
    },
    {
      "fr": "Bonne nuit",
      "ph": "[bun NWEE]",
      "en": "Good night",
      "ex": "Bonne nuit! À demain."
    },
    {
      "fr": "Au revoir",
      "ph": "[oh ruh-VWAHR]",
      "en": "Goodbye",
      "ex": "Au revoir et merci!"
    },
    {
      "fr": "Salut",
      "ph": "[sa-LEW]",
      "en": "Hi (informal)",
      "ex": "Salut, ça va?"
    },
    {
      "fr": "S'il vous plaît",
      "ph": "[seel voo PLEH]",
      "en": "Please (formal)",
      "ex": "Un café, s'il vous plaît."
    },
    {
      "fr": "S'il te plaît",
      "ph": "[seel tuh PLEH]",
      "en": "Please (informal)",
      "ex": "Aide-moi, s'il te plaît."
    },
    {
      "fr": "Merci",
      "ph": "[mehr-SEE]",
      "en": "Thank you",
      "ex": "Merci beaucoup!"
    },
    {
      "fr": "De rien",
      "ph": "[duh RYEH]",
      "en": "You're welcome",
      "ex": "— Merci! — De rien."
    },
    {
      "fr": "Excusez-moi",
      "ph": "[ex-kew-zay MWAH]",
      "en": "Excuse me (formal)",
      "ex": "Excusez-moi, où est la gare?"
    },
    {
      "fr": "Pardon",
      "ph": "[par-DOH]",
      "en": "Sorry / Pardon",
      "ex": "Pardon, je ne comprends pas."
    },
    {
      "fr": "Oui",
      "ph": "[wee]",
      "en": "Yes",
      "ex": "Oui, j'aime le français!"
    },
    {
      "fr": "Non",
      "ph": "[noh]",
      "en": "No",
      "ex": "Non, merci."
    },
    {
      "fr": "Comment vous appelez-vous?",
      "ph": "[koh-mah voo za-play VOO]",
      "en": "What is your name? (formal)",
      "ex": "Bonjour, comment vous appelez-vous?"
    },
    {
      "fr": "Je m'appelle…",
      "ph": "[zhuh ma-PELL]",
      "en": "My name is…",
      "ex": "Je m'appelle Marie."
    },
    {
      "fr": "Enchanté(e)",
      "ph": "[on-shahn-TAY]",
      "en": "Nice to meet you",
      "ex": "Enchanté! Je suis Paul."
    },
    {
      "fr": "Comment allez-vous?",
      "ph": "[koh-mah ta-lay VOO]",
      "en": "How are you? (formal)",
      "ex": "Bonjour! Comment allez-vous?"
    },
    {
      "fr": "Ça va?",
      "ph": "[sa VA]",
      "en": "How's it going? (informal)",
      "ex": "Salut, ça va?"
    },
    {
      "fr": "Ça va bien, merci.",
      "ph": "[sa va BYEH]",
      "en": "I'm fine, thank you.",
      "ex": "Ça va bien, merci."
    },
    {
      "fr": "Parlez-vous anglais?",
      "ph": "[par-lay voo on-GLEH]",
      "en": "Do you speak English?",
      "ex": "Parlez-vous anglais, s'il vous plaît?"
    },
    {
      "fr": "Je ne comprends pas.",
      "ph": "[zhuh nuh kohm-PROH pa]",
      "en": "I don't understand.",
      "ex": "Je suis désolé, je ne comprends pas."
    },
    {
      "fr": "Pouvez-vous répéter?",
      "ph": "[poo-vay voo ray-pay-TAY]",
      "en": "Can you repeat that?",
      "ex": "Pouvez-vous répéter, s'il vous plaît?"
    },
    {
      "fr": "Bonne journée",
      "ph": "[bon zhoor-NAY]",
      "en": "Have a good day",
      "ex": "Au revoir, bonne journée!"
    },
    {
      "fr": "Bonne soirée",
      "ph": "[bon swah-RAY]",
      "en": "Have a good evening",
      "ex": "Merci, bonne soirée à vous aussi!"
    },
    {
      "fr": "À bientôt",
      "ph": "[ah byan-TOH]",
      "en": "See you soon",
      "ex": "À bientôt, mon ami!"
    },
    {
      "fr": "À plus tard",
      "ph": "[ah plew TAR]",
      "en": "See you later",
      "ex": "À plus tard, je dois partir."
    },
    {
      "fr": "À demain",
      "ph": "[ah duh-MAN]",
      "en": "See you tomorrow",
      "ex": "À demain, bonne nuit!"
    },
    {
      "fr": "Bienvenue",
      "ph": "[byan-vuh-NEW]",
      "en": "Welcome",
      "ex": "Bienvenue chez nous!"
    },
    {
      "fr": "Félicitations",
      "ph": "[fay-lee-see-tah-SYON]",
      "en": "Congratulations",
      "ex": "Félicitations pour votre mariage!"
    },
    {
      "fr": "Bon voyage",
      "ph": "[bon vwah-YAHZH]",
      "en": "Have a good trip",
      "ex": "Bon voyage et bon retour!"
    },
    {
      "fr": "Bonne chance",
      "ph": "[bon SHAHNSS]",
      "en": "Good luck",
      "ex": "Bonne chance pour ton examen!"
    },
    {
      "fr": "Je vous en prie",
      "ph": "[zhuh voo zahn PREE]",
      "en": "You're welcome (formal)",
      "ex": "Merci beaucoup. — Je vous en prie."
    },
    {
      "fr": "Ravi de vous rencontrer",
      "ph": "[rah-VEE duh voo rahn-kon-TRAY]",
      "en": "Pleased to meet you",
      "ex": "Ravi de vous rencontrer, madame."
    },
    {
      "fr": "Quoi de neuf?",
      "ph": "[kwah duh NUHF]",
      "en": "What's new?",
      "ex": "Salut! Quoi de neuf?"
    },
    {
      "fr": "Et vous?",
      "ph": "[ay VOO]",
      "en": "And you? (formal)",
      "ex": "Je vais bien, merci. Et vous?"
    },
    {
      "fr": "Et toi?",
      "ph": "[ay TWAH]",
      "en": "And you? (informal)",
      "ex": "Ça va, et toi?"
    },
    {
      "fr": "Ça va mal.",
      "ph": "[sah vah MAL]",
      "en": "Things are going badly",
      "ex": "Aujourd'hui, ça va mal."
    },
    {
      "fr": "Pas mal.",
      "ph": "[pah MAL]",
      "en": "Not bad",
      "ex": "Comment ça va? — Pas mal, merci."
    },
    {
      "fr": "Prenez soin de vous.",
      "ph": "[pruh-nay swan duh VOO]",
      "en": "Take care of yourself",
      "ex": "Au revoir, prenez soin de vous."
    },
    {
      "fr": "D'accord",
      "ph": "[dah-KOR]",
      "en": "Okay / agreed",
      "ex": "D'accord, on se voit demain."
    }
  ],
  "numbers": [
    {
      "fr": "zéro",
      "ph": "[ZAY-ro]",
      "en": "0",
      "ex": "Zéro faute — parfait!"
    },
    {
      "fr": "un / une",
      "ph": "[uh / ewn]",
      "en": "1",
      "ex": "Un café, s'il vous plaît."
    },
    {
      "fr": "deux",
      "ph": "[duh]",
      "en": "2",
      "ex": "Deux billets, s'il vous plaît."
    },
    {
      "fr": "trois",
      "ph": "[twah]",
      "en": "3",
      "ex": "Trois personnes."
    },
    {
      "fr": "quatre",
      "ph": "[KAT-ruh]",
      "en": "4",
      "ex": "Quatre heures."
    },
    {
      "fr": "cinq",
      "ph": "[sank]",
      "en": "5",
      "ex": "Cinq euros."
    },
    {
      "fr": "six",
      "ph": "[sees]",
      "en": "6",
      "ex": "Six enfants."
    },
    {
      "fr": "sept",
      "ph": "[set]",
      "en": "7",
      "ex": "Sept jours."
    },
    {
      "fr": "huit",
      "ph": "[weet]",
      "en": "8",
      "ex": "Huit heures du matin."
    },
    {
      "fr": "neuf",
      "ph": "[nuhf]",
      "en": "9",
      "ex": "Neuf euros."
    },
    {
      "fr": "dix",
      "ph": "[dees]",
      "en": "10",
      "ex": "Dix minutes."
    },
    {
      "fr": "vingt",
      "ph": "[vah]",
      "en": "20",
      "ex": "Vingt ans."
    },
    {
      "fr": "trente",
      "ph": "[tront]",
      "en": "30",
      "ex": "Trente euros."
    },
    {
      "fr": "cent",
      "ph": "[sah]",
      "en": "100",
      "ex": "Cent euros."
    },
    {
      "fr": "Quelle heure est-il?",
      "ph": "[kell uhr ay TEEL]",
      "en": "What time is it?",
      "ex": "Quelle heure est-il, s'il vous plaît?"
    },
    {
      "fr": "Il est… heures.",
      "ph": "[eel ay… uhr]",
      "en": "It is… o'clock.",
      "ex": "Il est trois heures."
    },
    {
      "fr": "le matin",
      "ph": "[luh ma-TAH]",
      "en": "morning",
      "ex": "Je travaille le matin."
    },
    {
      "fr": "l'après-midi",
      "ph": "[la-preh mee-DEE]",
      "en": "afternoon",
      "ex": "Rendez-vous l'après-midi."
    },
    {
      "fr": "le soir",
      "ph": "[luh SWAHR]",
      "en": "evening",
      "ex": "On dîne le soir."
    },
    {
      "fr": "aujourd'hui",
      "ph": "[oh-zhoor-DWEE]",
      "en": "today",
      "ex": "Aujourd'hui il fait beau."
    },
    {
      "fr": "demain",
      "ph": "[duh-MAH]",
      "en": "tomorrow",
      "ex": "À demain!"
    },
    {
      "fr": "hier",
      "ph": "[ee-EHR]",
      "en": "yesterday",
      "ex": "Hier, j'ai mangé une crêpe."
    },
    {
      "fr": "Combien ça coûte?",
      "ph": "[kohm-byeh sa KOOT]",
      "en": "How much does it cost?",
      "ex": "Excusez-moi, combien ça coûte?"
    },
    {
      "fr": "onze",
      "ph": "[ONZ]",
      "en": "eleven",
      "ex": "Il est onze heures."
    },
    {
      "fr": "douze",
      "ph": "[DOOZ]",
      "en": "twelve",
      "ex": "J'ai douze euros."
    },
    {
      "fr": "treize",
      "ph": "[TREZ]",
      "en": "thirteen",
      "ex": "Mon frère a treize ans."
    },
    {
      "fr": "quatorze",
      "ph": "[kah-TORZ]",
      "en": "fourteen",
      "ex": "Nous sommes quatorze dans la classe."
    },
    {
      "fr": "quinze",
      "ph": "[KANZ]",
      "en": "fifteen",
      "ex": "Le train part dans quinze minutes."
    },
    {
      "fr": "seize",
      "ph": "[SEZ]",
      "en": "sixteen",
      "ex": "Elle a seize ans."
    },
    {
      "fr": "dix-sept",
      "ph": "[dee-SET]",
      "en": "seventeen",
      "ex": "Il y a dix-sept personnes ici."
    },
    {
      "fr": "dix-huit",
      "ph": "[dee-ZWEET]",
      "en": "eighteen",
      "ex": "J'ai dix-huit ans."
    },
    {
      "fr": "dix-neuf",
      "ph": "[deez-NUHF]",
      "en": "nineteen",
      "ex": "Le magasin ferme à dix-neuf heures."
    },
    {
      "fr": "quarante",
      "ph": "[kah-RAHNT]",
      "en": "forty",
      "ex": "Ma mère a quarante ans."
    },
    {
      "fr": "cinquante",
      "ph": "[san-KAHNT]",
      "en": "fifty",
      "ex": "Ça coûte cinquante euros."
    },
    {
      "fr": "soixante",
      "ph": "[swah-SAHNT]",
      "en": "sixty",
      "ex": "Il y a soixante minutes dans une heure."
    },
    {
      "fr": "quatre-vingts",
      "ph": "[kat-ruh-VAN]",
      "en": "eighty",
      "ex": "Mon grand-père a quatre-vingts ans."
    },
    {
      "fr": "premier / première",
      "ph": "[pruh-MYAY / pruh-MYEHR]",
      "en": "first",
      "ex": "C'est mon premier voyage en France."
    },
    {
      "fr": "deuxième",
      "ph": "[duh-ZYEM]",
      "en": "second",
      "ex": "Prenez la deuxième rue à droite."
    },
    {
      "fr": "lundi",
      "ph": "[lan-DEE]",
      "en": "Monday",
      "ex": "Le magasin est fermé le lundi."
    },
    {
      "fr": "Quel jour sommes-nous?",
      "ph": "[kel zhoor som NOO]",
      "en": "What day is it today?",
      "ex": "Quel jour sommes-nous? C'est mardi."
    },
    {
      "fr": "et demie",
      "ph": "[ay duh-MEE]",
      "en": "half past",
      "ex": "Il est trois heures et demie."
    }
  ],
  "food": [
    {
      "fr": "une boulangerie",
      "ph": "[ewn boo-lan-zhuh-REE]",
      "en": "a bakery",
      "ex": "Il y a une boulangerie près d'ici."
    },
    {
      "fr": "un café",
      "ph": "[uh ka-FAY]",
      "en": "a coffee / café",
      "ex": "Un café, s'il vous plaît."
    },
    {
      "fr": "un croissant",
      "ph": "[uh kwah-SAH]",
      "en": "a croissant",
      "ex": "Je voudrais un croissant."
    },
    {
      "fr": "du pain",
      "ph": "[dew PAH]",
      "en": "bread",
      "ex": "Une baguette de pain."
    },
    {
      "fr": "de l'eau",
      "ph": "[duh LOH]",
      "en": "water",
      "ex": "De l'eau, s'il vous plaît."
    },
    {
      "fr": "du vin",
      "ph": "[dew VAH]",
      "en": "wine",
      "ex": "Un verre de vin rouge."
    },
    {
      "fr": "une bière",
      "ph": "[ewn BYEHR]",
      "en": "a beer",
      "ex": "Une bière pression, s'il vous plaît."
    },
    {
      "fr": "le menu",
      "ph": "[luh muh-NEW]",
      "en": "the menu",
      "ex": "Le menu, s'il vous plaît."
    },
    {
      "fr": "Je voudrais…",
      "ph": "[zhuh voo-DREH]",
      "en": "I would like…",
      "ex": "Je voudrais une salade."
    },
    {
      "fr": "C'est délicieux!",
      "ph": "[say day-lee-SYUH]",
      "en": "It's delicious!",
      "ex": "Mmm, c'est délicieux!"
    },
    {
      "fr": "L'addition, s'il vous plaît.",
      "ph": "[la-dee-SYOH]",
      "en": "The bill, please.",
      "ex": "L'addition, s'il vous plaît!"
    },
    {
      "fr": "une table pour deux",
      "ph": "[ewn TAB-luh poor DUH]",
      "en": "a table for two",
      "ex": "Une table pour deux, s'il vous plaît."
    },
    {
      "fr": "le petit-déjeuner",
      "ph": "[puh-tee day-zhuh-NAY]",
      "en": "breakfast",
      "ex": "Le petit-déjeuner est à huit heures."
    },
    {
      "fr": "le déjeuner",
      "ph": "[day-zhuh-NAY]",
      "en": "lunch",
      "ex": "On se retrouve pour le déjeuner?"
    },
    {
      "fr": "le dîner",
      "ph": "[dee-NAY]",
      "en": "dinner",
      "ex": "Le dîner est servi à vingt heures."
    },
    {
      "fr": "chaud / froid",
      "ph": "[shoh / fwah]",
      "en": "hot / cold",
      "ex": "Le café est chaud."
    },
    {
      "fr": "sucré / salé",
      "ph": "[sew-KRAY / sa-LAY]",
      "en": "sweet / savoury",
      "ex": "Je préfère le sucré."
    },
    {
      "fr": "végétarien(ne)",
      "ph": "[vay-zhay-ta-RYEH]",
      "en": "vegetarian",
      "ex": "Je suis végétarienne."
    },
    {
      "fr": "sans gluten",
      "ph": "[sah GLOO-teh]",
      "en": "gluten-free",
      "ex": "Avez-vous des plats sans gluten?"
    },
    {
      "fr": "Bon appétit!",
      "ph": "[boh na-pay-TEE]",
      "en": "Enjoy your meal!",
      "ex": "Bon appétit, tout le monde!"
    },
    {
      "fr": "le fromage",
      "ph": "[luh froh-MAZH]",
      "en": "cheese",
      "ex": "Du fromage, s'il vous plaît."
    },
    {
      "fr": "la viande",
      "ph": "[la VYAHND]",
      "en": "meat",
      "ex": "Je mange de la viande."
    },
    {
      "fr": "les légumes",
      "ph": "[lay lay-GEWM]",
      "en": "vegetables",
      "ex": "Des légumes frais, s'il vous plaît."
    },
    {
      "fr": "un restaurant",
      "ph": "[an res-toh-RAHN]",
      "en": "a restaurant",
      "ex": "Ce restaurant est très bon."
    },
    {
      "fr": "la boisson",
      "ph": "[lah bwah-SON]",
      "en": "the drink / beverage",
      "ex": "Quelle boisson voulez-vous?"
    },
    {
      "fr": "le jus d'orange",
      "ph": "[luh zhew doh-RAHNZH]",
      "en": "orange juice",
      "ex": "Je voudrais un jus d'orange, s'il vous plaît."
    },
    {
      "fr": "le thé",
      "ph": "[luh TAY]",
      "en": "tea",
      "ex": "Le matin, je bois du thé."
    },
    {
      "fr": "le café au lait",
      "ph": "[luh kah-FAY oh LAY]",
      "en": "coffee with milk",
      "ex": "Un café au lait, s'il vous plaît."
    },
    {
      "fr": "un dessert",
      "ph": "[an day-SEHR]",
      "en": "a dessert",
      "ex": "Quel dessert recommandez-vous?"
    },
    {
      "fr": "une pomme",
      "ph": "[ewn POM]",
      "en": "an apple",
      "ex": "Je mange une pomme chaque jour."
    },
    {
      "fr": "une banane",
      "ph": "[ewn bah-NAHN]",
      "en": "a banana",
      "ex": "Les enfants aiment les bananes."
    },
    {
      "fr": "le poisson",
      "ph": "[luh pwah-SON]",
      "en": "fish",
      "ex": "Je voudrais le poisson, s'il vous plaît."
    },
    {
      "fr": "le poulet",
      "ph": "[luh poo-LAY]",
      "en": "chicken",
      "ex": "Le poulet est délicieux ici."
    },
    {
      "fr": "la salade",
      "ph": "[lah sah-LAHD]",
      "en": "salad",
      "ex": "Une salade verte, s'il vous plaît."
    },
    {
      "fr": "la soupe",
      "ph": "[lah SOOP]",
      "en": "soup",
      "ex": "La soupe est très chaude."
    },
    {
      "fr": "le sel",
      "ph": "[luh SEL]",
      "en": "salt",
      "ex": "Passez-moi le sel, s'il vous plaît."
    },
    {
      "fr": "le poivre",
      "ph": "[luh PWAHV-ruh]",
      "en": "pepper",
      "ex": "Un peu de poivre, s'il vous plaît."
    },
    {
      "fr": "le sucre",
      "ph": "[luh SOO-kruh]",
      "en": "sugar",
      "ex": "Je prends mon café sans sucre."
    },
    {
      "fr": "épicé(e)",
      "ph": "[ay-pee-SAY]",
      "en": "spicy",
      "ex": "Ce plat est très épicé."
    },
    {
      "fr": "un serveur / une serveuse",
      "ph": "[an sehr-VUHR / ewn sehr-VUHZ]",
      "en": "a waiter / a waitress",
      "ex": "Le serveur apporte le menu."
    },
    {
      "fr": "Je suis végétalien(ne).",
      "ph": "[zhuh swee vay-zhay-tah-LYAN]",
      "en": "I am vegan.",
      "ex": "Attention, je suis végétalien."
    }
  ],
  "travel": [
    {
      "fr": "Où est…?",
      "ph": "[oo AY]",
      "en": "Where is…?",
      "ex": "Où est la gare, s'il vous plaît?"
    },
    {
      "fr": "la gare",
      "ph": "[la GAR]",
      "en": "the train station",
      "ex": "La gare est à cinq minutes."
    },
    {
      "fr": "l'aéroport",
      "ph": "[lay-roh-POR]",
      "en": "the airport",
      "ex": "Comment aller à l'aéroport?"
    },
    {
      "fr": "l'hôtel",
      "ph": "[lo-TELL]",
      "en": "the hotel",
      "ex": "Je cherche un hôtel."
    },
    {
      "fr": "le métro",
      "ph": "[luh may-TROH]",
      "en": "the metro",
      "ex": "Le métro est par là."
    },
    {
      "fr": "le bus",
      "ph": "[luh BEWS]",
      "en": "the bus",
      "ex": "Quel bus pour le centre-ville?"
    },
    {
      "fr": "un billet",
      "ph": "[uh bee-YEH]",
      "en": "a ticket",
      "ex": "Un billet aller-retour, s'il vous plaît."
    },
    {
      "fr": "à gauche",
      "ph": "[a GOHSH]",
      "en": "to the left",
      "ex": "Tournez à gauche."
    },
    {
      "fr": "à droite",
      "ph": "[a DRWAHT]",
      "en": "to the right",
      "ex": "Prenez à droite."
    },
    {
      "fr": "tout droit",
      "ph": "[too DRWAH]",
      "en": "straight ahead",
      "ex": "Continuez tout droit."
    },
    {
      "fr": "près d'ici",
      "ph": "[preh dee-SEE]",
      "en": "near here",
      "ex": "Est-ce que c'est près d'ici?"
    },
    {
      "fr": "loin d'ici",
      "ph": "[lwah dee-SEE]",
      "en": "far from here",
      "ex": "C'est loin d'ici?"
    },
    {
      "fr": "Je suis perdu(e).",
      "ph": "[zhuh swee pehr-DEW]",
      "en": "I am lost.",
      "ex": "Excusez-moi, je suis perdu."
    },
    {
      "fr": "une chambre",
      "ph": "[ewn SHAHM-bruh]",
      "en": "a room",
      "ex": "Je voudrais une chambre pour deux nuits."
    },
    {
      "fr": "le passeport",
      "ph": "[luh pas-POR]",
      "en": "the passport",
      "ex": "Voici mon passeport."
    },
    {
      "fr": "Avez-vous…?",
      "ph": "[a-vay voo]",
      "en": "Do you have…?",
      "ex": "Avez-vous une chambre libre?"
    },
    {
      "fr": "la sortie",
      "ph": "[la sor-TEE]",
      "en": "the exit",
      "ex": "Où est la sortie?"
    },
    {
      "fr": "le centre-ville",
      "ph": "[sahn-truh VEEL]",
      "en": "city centre",
      "ex": "Comment aller au centre-ville?"
    },
    {
      "fr": "Aidez-moi.",
      "ph": "[ay-day MWAH]",
      "en": "Help me.",
      "ex": "Aidez-moi, s'il vous plaît!"
    },
    {
      "fr": "C'est combien?",
      "ph": "[say kohm-BYEH]",
      "en": "How much is it?",
      "ex": "C'est combien, ce billet?"
    },
    {
      "fr": "l'arrêt de bus",
      "ph": "[lah-REH duh BOOSS]",
      "en": "bus stop",
      "ex": "L'arrêt de bus est là-bas."
    },
    {
      "fr": "le train",
      "ph": "[luh TRAN]",
      "en": "train",
      "ex": "Le train arrive à quelle heure?"
    },
    {
      "fr": "le taxi",
      "ph": "[luh tak-SEE]",
      "en": "taxi",
      "ex": "Je prends un taxi pour l'aéroport."
    },
    {
      "fr": "la voiture",
      "ph": "[lah vwah-TEWR]",
      "en": "car",
      "ex": "Nous louons une voiture."
    },
    {
      "fr": "l'avion",
      "ph": "[lah-VYON]",
      "en": "airplane",
      "ex": "L'avion part dans une heure."
    },
    {
      "fr": "la douane",
      "ph": "[lah DWAHN]",
      "en": "customs",
      "ex": "Passez par la douane, s'il vous plaît."
    },
    {
      "fr": "la valise",
      "ph": "[lah vah-LEEZ]",
      "en": "suitcase",
      "ex": "Ma valise est très lourde."
    },
    {
      "fr": "le vol",
      "ph": "[luh VOL]",
      "en": "flight",
      "ex": "Le vol est retardé."
    },
    {
      "fr": "la réservation",
      "ph": "[lah ray-zehr-vah-SYON]",
      "en": "reservation",
      "ex": "J'ai une réservation pour ce soir."
    },
    {
      "fr": "réserver",
      "ph": "[ray-zehr-VAY]",
      "en": "to book / reserve",
      "ex": "Je voudrais réserver une chambre."
    },
    {
      "fr": "Quand part le train?",
      "ph": "[kahn par luh TRAN]",
      "en": "When does the train leave?",
      "ex": "Quand part le train pour Paris?"
    },
    {
      "fr": "Le vol est retardé.",
      "ph": "[luh vol ay ruh-tar-DAY]",
      "en": "The flight is delayed.",
      "ex": "Attention, le vol est retardé."
    },
    {
      "fr": "la carte",
      "ph": "[lah KART]",
      "en": "the map",
      "ex": "Avez-vous une carte de la ville?"
    },
    {
      "fr": "l'office de tourisme",
      "ph": "[loh-FEES duh too-REEZM]",
      "en": "tourist office",
      "ex": "Où est l'office de tourisme?"
    },
    {
      "fr": "l'arrivée",
      "ph": "[lah-ree-VAY]",
      "en": "arrival",
      "ex": "L'arrivée est prévue à midi."
    },
    {
      "fr": "le départ",
      "ph": "[luh day-PAR]",
      "en": "departure",
      "ex": "Le départ est à quelle heure?"
    },
    {
      "fr": "Je voudrais un aller-retour.",
      "ph": "[zhuh voo-DRAY an ah-lay ruh-TOOR]",
      "en": "I would like a round-trip ticket.",
      "ex": "Je voudrais un aller-retour pour Lyon."
    },
    {
      "fr": "le quai",
      "ph": "[luh KAY]",
      "en": "platform",
      "ex": "Le train est sur le quai numéro trois."
    }
  ],
  "family": [
    {
      "fr": "la famille",
      "ph": "[la fa-MEE]",
      "en": "the family",
      "ex": "J'aime ma famille."
    },
    {
      "fr": "la mère",
      "ph": "[la MEHR]",
      "en": "the mother",
      "ex": "Ma mère s'appelle Anne."
    },
    {
      "fr": "le père",
      "ph": "[luh PEHR]",
      "en": "the father",
      "ex": "Mon père est médecin."
    },
    {
      "fr": "la sœur",
      "ph": "[la SUHR]",
      "en": "the sister",
      "ex": "J'ai une sœur."
    },
    {
      "fr": "le frère",
      "ph": "[luh FREHR]",
      "en": "the brother",
      "ex": "Mon frère a vingt ans."
    },
    {
      "fr": "les parents",
      "ph": "[lay pa-RAH]",
      "en": "the parents",
      "ex": "Mes parents habitent à Paris."
    },
    {
      "fr": "les enfants",
      "ph": "[lay zon-FAH]",
      "en": "the children",
      "ex": "J'ai deux enfants."
    },
    {
      "fr": "le fils",
      "ph": "[luh FEES]",
      "en": "the son",
      "ex": "Mon fils s'appelle Thomas."
    },
    {
      "fr": "la fille",
      "ph": "[la FEE]",
      "en": "the daughter",
      "ex": "Ma fille a cinq ans."
    },
    {
      "fr": "le mari",
      "ph": "[luh ma-REE]",
      "en": "the husband",
      "ex": "Mon mari travaille à Lyon."
    },
    {
      "fr": "la femme",
      "ph": "[la FAM]",
      "en": "the wife / woman",
      "ex": "Ma femme est professeure."
    },
    {
      "fr": "les grands-parents",
      "ph": "[lay grahn-pa-RAH]",
      "en": "the grandparents",
      "ex": "Mes grands-parents sont à la retraite."
    },
    {
      "fr": "le grand-père",
      "ph": "[luh grahn-PEHR]",
      "en": "the grandfather",
      "ex": "Mon grand-père a soixante ans."
    },
    {
      "fr": "la grand-mère",
      "ph": "[la grahn-MEHR]",
      "en": "the grandmother",
      "ex": "Ma grand-mère fait de bons gâteaux."
    },
    {
      "fr": "un ami / une amie",
      "ph": "[uh na-MEE / ewn a-MEE]",
      "en": "a friend",
      "ex": "C'est mon meilleur ami."
    },
    {
      "fr": "célibataire",
      "ph": "[say-lee-ba-TEHR]",
      "en": "single",
      "ex": "Je suis célibataire."
    },
    {
      "fr": "marié(e)",
      "ph": "[ma-ree-AY]",
      "en": "married",
      "ex": "Elle est mariée depuis deux ans."
    },
    {
      "fr": "J'ai … ans.",
      "ph": "[zhay … ah]",
      "en": "I am … years old.",
      "ex": "J'ai vingt-cinq ans."
    },
    {
      "fr": "Quel âge avez-vous?",
      "ph": "[kell azh a-vay VOO]",
      "en": "How old are you?",
      "ex": "Quel âge avez-vous?"
    },
    {
      "fr": "Il/Elle s'appelle…",
      "ph": "[eel/ell sa-PELL]",
      "en": "His/Her name is…",
      "ex": "Il s'appelle Pierre."
    },
    {
      "fr": "le cousin / la cousine",
      "ph": "[luh koo-ZAN / lah koo-ZEEN]",
      "en": "cousin",
      "ex": "Ma cousine habite à Paris."
    },
    {
      "fr": "l'oncle",
      "ph": "[LONK-luh]",
      "en": "uncle",
      "ex": "Mon oncle est très gentil."
    },
    {
      "fr": "la tante",
      "ph": "[lah TAHNT]",
      "en": "aunt",
      "ex": "Ma tante arrive demain."
    },
    {
      "fr": "le neveu",
      "ph": "[luh nuh-VUH]",
      "en": "nephew",
      "ex": "J'ai un neveu et une nièce."
    },
    {
      "fr": "la nièce",
      "ph": "[lah NYESS]",
      "en": "niece",
      "ex": "Ma nièce a six ans."
    },
    {
      "fr": "le beau-père",
      "ph": "[luh boh-PEHR]",
      "en": "father-in-law / stepfather",
      "ex": "Mon beau-père travaille beaucoup."
    },
    {
      "fr": "la belle-mère",
      "ph": "[lah bel-MEHR]",
      "en": "mother-in-law / stepmother",
      "ex": "Ma belle-mère est très gentille."
    },
    {
      "fr": "le petit-fils",
      "ph": "[luh puh-tee-FEESS]",
      "en": "grandson",
      "ex": "Le petit-fils joue dans le jardin."
    },
    {
      "fr": "la petite-fille",
      "ph": "[lah puh-teet-FEE-yuh]",
      "en": "granddaughter",
      "ex": "La petite-fille aime lire."
    },
    {
      "fr": "divorcé(e)",
      "ph": "[dee-vor-SAY]",
      "en": "divorced",
      "ex": "Elle est divorcée depuis deux ans."
    },
    {
      "fr": "le copain / la copine",
      "ph": "[luh koh-PAN / lah koh-PEEN]",
      "en": "boyfriend / girlfriend (informal)",
      "ex": "C'est mon copain, Marc."
    },
    {
      "fr": "le petit ami / la petite amie",
      "ph": "[luh puh-teet ah-MEE]",
      "en": "boyfriend / girlfriend",
      "ex": "Voici ma petite amie, Julie."
    },
    {
      "fr": "une famille nombreuse",
      "ph": "[ewn fah-MEEY nom-BRUHZ]",
      "en": "a large family",
      "ex": "Nous sommes une famille nombreuse."
    },
    {
      "fr": "jumeaux / jumelles",
      "ph": "[zhew-MOH / zhew-MEL]",
      "en": "twins",
      "ex": "Mes enfants sont jumeaux."
    },
    {
      "fr": "le bébé",
      "ph": "[luh bay-BAY]",
      "en": "baby",
      "ex": "Le bébé dort maintenant."
    },
    {
      "fr": "adulte",
      "ph": "[ah-DEWLT]",
      "en": "adult",
      "ex": "Ce film est pour les adultes."
    },
    {
      "fr": "Combien d'enfants avez-vous?",
      "ph": "[kom-byan dahn-fahn ah-vay VOO]",
      "en": "How many children do you have?",
      "ex": "Combien d'enfants avez-vous? J'en ai deux."
    },
    {
      "fr": "aîné(e) / cadet(te)",
      "ph": "[eh-NAY / kah-DET]",
      "en": "older / younger sibling",
      "ex": "Mon frère aîné habite à Lyon."
    }
  ],
  "shopping": [
    {
      "fr": "combien coûte…?",
      "ph": "[kohm-BYEH koot]",
      "en": "how much does… cost?",
      "ex": "Combien coûte cette robe?"
    },
    {
      "fr": "C'est trop cher.",
      "ph": "[say troh SHEHR]",
      "en": "It's too expensive.",
      "ex": "C'est trop cher pour moi."
    },
    {
      "fr": "Je cherche…",
      "ph": "[zhuh SHEHRSH]",
      "en": "I'm looking for…",
      "ex": "Je cherche une veste bleue."
    },
    {
      "fr": "Avez-vous une taille…?",
      "ph": "[a-vay voo ewn TI]",
      "en": "Do you have a size…?",
      "ex": "Avez-vous une taille M?"
    },
    {
      "fr": "Je voudrais essayer.",
      "ph": "[zhuh voo-DREH ay-say-YAY]",
      "en": "I'd like to try it on.",
      "ex": "Je voudrais essayer ce pantalon."
    },
    {
      "fr": "Où sont les cabines?",
      "ph": "[oo soh lay ka-BEEN]",
      "en": "Where are the changing rooms?",
      "ex": "Où sont les cabines, s'il vous plaît?"
    },
    {
      "fr": "Je le prends.",
      "ph": "[zhuh luh PRAHN]",
      "en": "I'll take it.",
      "ex": "C'est parfait, je le prends."
    },
    {
      "fr": "Vous acceptez la carte?",
      "ph": "[voo ak-sep-tay la KART]",
      "en": "Do you accept card?",
      "ex": "Vous acceptez la carte bancaire?"
    },
    {
      "fr": "le marché",
      "ph": "[luh mar-SHAY]",
      "en": "the market",
      "ex": "Je vais au marché le dimanche."
    },
    {
      "fr": "le supermarché",
      "ph": "[luh sew-pehr-mar-SHAY]",
      "en": "the supermarket",
      "ex": "Je fais mes courses au supermarché."
    },
    {
      "fr": "la caisse",
      "ph": "[la KESS]",
      "en": "the checkout / till",
      "ex": "La caisse est par là."
    },
    {
      "fr": "un reçu",
      "ph": "[uh ruh-SEW]",
      "en": "a receipt",
      "ex": "Puis-je avoir un reçu?"
    },
    {
      "fr": "les soldes",
      "ph": "[lay SOLD]",
      "en": "the sales",
      "ex": "Les soldes commencent demain."
    },
    {
      "fr": "une promotion",
      "ph": "[ewn pro-mo-SYOH]",
      "en": "a special offer",
      "ex": "Il y a une promotion sur le café."
    },
    {
      "fr": "rouge / bleu / vert",
      "ph": "[roozh / bluh / vehr]",
      "en": "red / blue / green",
      "ex": "Je préfère le rouge."
    },
    {
      "fr": "grand / petit",
      "ph": "[grahn / puh-TEE]",
      "en": "large / small",
      "ex": "Avez-vous ce modèle en grand?"
    },
    {
      "fr": "cher / pas cher",
      "ph": "[shehr / pa SHEHR]",
      "en": "expensive / cheap",
      "ex": "C'est pas cher!"
    },
    {
      "fr": "une boutique",
      "ph": "[ewn boo-TEEK]",
      "en": "a shop / boutique",
      "ex": "Il y a une belle boutique en centre-ville."
    },
    {
      "fr": "payer",
      "ph": "[pay-YAY]",
      "en": "to pay",
      "ex": "Je voudrais payer par carte."
    },
    {
      "fr": "la monnaie",
      "ph": "[la mo-NEH]",
      "en": "change / coins",
      "ex": "Vous avez la monnaie?"
    },
    {
      "fr": "le vendeur / la vendeuse",
      "ph": "[luh vahn-DUHR / lah vahn-DUHZ]",
      "en": "salesperson",
      "ex": "La vendeuse est très serviable."
    },
    {
      "fr": "le client / la cliente",
      "ph": "[luh klee-YAHN / lah klee-YAHNT]",
      "en": "customer",
      "ex": "Le client cherche un cadeau."
    },
    {
      "fr": "le sac",
      "ph": "[luh SAK]",
      "en": "bag",
      "ex": "J'ai besoin d'un sac, s'il vous plaît."
    },
    {
      "fr": "le prix",
      "ph": "[luh PREE]",
      "en": "price",
      "ex": "Quel est le prix de ce sac?"
    },
    {
      "fr": "gratuit(e)",
      "ph": "[grah-TWEE]",
      "en": "free (of charge)",
      "ex": "L'entrée est gratuite aujourd'hui."
    },
    {
      "fr": "en espèces",
      "ph": "[ahn ess-PESS]",
      "en": "in cash",
      "ex": "Je préfère payer en espèces."
    },
    {
      "fr": "par carte de crédit",
      "ph": "[par kart duh kray-DEE]",
      "en": "by credit card",
      "ex": "Vous pouvez payer par carte de crédit."
    },
    {
      "fr": "le centre commercial",
      "ph": "[luh sahn-truh koh-mehr-SYAL]",
      "en": "shopping mall",
      "ex": "Le centre commercial ouvre à dix heures."
    },
    {
      "fr": "ouvert(e)",
      "ph": "[oo-VEHR]",
      "en": "open",
      "ex": "Le magasin est ouvert aujourd'hui."
    },
    {
      "fr": "fermé(e)",
      "ph": "[fehr-MAY]",
      "en": "closed",
      "ex": "Désolé, la boutique est fermée."
    },
    {
      "fr": "les heures d'ouverture",
      "ph": "[lay zuhr doo-vehr-TEWR]",
      "en": "opening hours",
      "ex": "Quelles sont les heures d'ouverture?"
    },
    {
      "fr": "Je peux vous aider?",
      "ph": "[zhuh puh voo zay-DAY]",
      "en": "Can I help you?",
      "ex": "Bonjour, je peux vous aider?"
    },
    {
      "fr": "C'est tout.",
      "ph": "[say TOO]",
      "en": "That's all.",
      "ex": "Merci, c'est tout pour moi."
    },
    {
      "fr": "rembourser",
      "ph": "[rahn-boor-SAY]",
      "en": "to refund",
      "ex": "Pouvez-vous me rembourser?"
    },
    {
      "fr": "échanger",
      "ph": "[ay-shahn-ZHAY]",
      "en": "to exchange",
      "ex": "Je voudrais échanger cet article."
    },
    {
      "fr": "la vitrine",
      "ph": "[lah vee-TREEN]",
      "en": "shop window",
      "ex": "Cette robe est belle en vitrine."
    },
    {
      "fr": "noir / blanc",
      "ph": "[nwahr / BLAHN]",
      "en": "black / white",
      "ex": "Je cherche un pantalon noir."
    },
    {
      "fr": "Je regarde seulement, merci.",
      "ph": "[zhuh ruh-GARD suhl-MAHN mer-SEE]",
      "en": "I'm just looking, thanks.",
      "ex": "Vous cherchez quelque chose? — Je regarde seulement, merci."
    }
  ],
  "home": [
    {
      "fr": "la maison",
      "ph": "[la meh-ZOH]",
      "en": "the house",
      "ex": "J'habite dans une maison."
    },
    {
      "fr": "l'appartement",
      "ph": "[la-par-tuh-MAH]",
      "en": "the apartment",
      "ex": "J'ai un appartement en ville."
    },
    {
      "fr": "la chambre",
      "ph": "[la SHAHM-bruh]",
      "en": "the bedroom",
      "ex": "Ma chambre est grande."
    },
    {
      "fr": "la cuisine",
      "ph": "[la kwee-ZEEN]",
      "en": "the kitchen",
      "ex": "La cuisine est moderne."
    },
    {
      "fr": "le salon",
      "ph": "[luh sa-LOH]",
      "en": "the living room",
      "ex": "On regarde la télé dans le salon."
    },
    {
      "fr": "la salle de bains",
      "ph": "[la sal duh BAH]",
      "en": "the bathroom",
      "ex": "La salle de bains est à gauche."
    },
    {
      "fr": "les toilettes",
      "ph": "[lay twa-LET]",
      "en": "the toilet",
      "ex": "Où sont les toilettes?"
    },
    {
      "fr": "la porte",
      "ph": "[la PORT]",
      "en": "the door",
      "ex": "Fermez la porte, s'il vous plaît."
    },
    {
      "fr": "la fenêtre",
      "ph": "[la fuh-NEH-truh]",
      "en": "the window",
      "ex": "Ouvrez la fenêtre!"
    },
    {
      "fr": "le lit",
      "ph": "[luh LEE]",
      "en": "the bed",
      "ex": "Le lit est très confortable."
    },
    {
      "fr": "la table",
      "ph": "[la TAB-luh]",
      "en": "the table",
      "ex": "La table est dans la cuisine."
    },
    {
      "fr": "la chaise",
      "ph": "[la SHEZ]",
      "en": "the chair",
      "ex": "Asseyez-vous sur la chaise."
    },
    {
      "fr": "se lever",
      "ph": "[suh luh-VAY]",
      "en": "to get up",
      "ex": "Je me lève à sept heures."
    },
    {
      "fr": "se coucher",
      "ph": "[suh koo-SHAY]",
      "en": "to go to bed",
      "ex": "Je me couche à vingt-deux heures."
    },
    {
      "fr": "le matin",
      "ph": "[luh ma-TAH]",
      "en": "morning",
      "ex": "Le matin, je prends le café."
    },
    {
      "fr": "habiter",
      "ph": "[a-bee-TAY]",
      "en": "to live (somewhere)",
      "ex": "J'habite à Londres."
    },
    {
      "fr": "près de",
      "ph": "[preh duh]",
      "en": "near / close to",
      "ex": "J'habite près du centre."
    },
    {
      "fr": "loin de",
      "ph": "[lwah duh]",
      "en": "far from",
      "ex": "C'est loin de la gare?"
    },
    {
      "fr": "au rez-de-chaussée",
      "ph": "[oh ray duh shoh-SAY]",
      "en": "on the ground floor",
      "ex": "L'appartement est au rez-de-chaussée."
    },
    {
      "fr": "au premier étage",
      "ph": "[oh pruh-MYAY ay-TAZH]",
      "en": "on the first floor",
      "ex": "Je suis au premier étage."
    },
    {
      "fr": "le jardin",
      "ph": "[luh zhar-DAN]",
      "en": "garden",
      "ex": "Les enfants jouent dans le jardin."
    },
    {
      "fr": "le garage",
      "ph": "[luh gah-RAHZH]",
      "en": "garage",
      "ex": "La voiture est dans le garage."
    },
    {
      "fr": "l'escalier",
      "ph": "[less-kah-LYAY]",
      "en": "stairs",
      "ex": "L'escalier mène au premier étage."
    },
    {
      "fr": "le couloir",
      "ph": "[luh koo-LWAHR]",
      "en": "hallway",
      "ex": "Le couloir est très long."
    },
    {
      "fr": "le balcon",
      "ph": "[luh bal-KON]",
      "en": "balcony",
      "ex": "J'aime prendre le café sur le balcon."
    },
    {
      "fr": "le canapé",
      "ph": "[luh kah-nah-PAY]",
      "en": "sofa",
      "ex": "Je regarde la télévision sur le canapé."
    },
    {
      "fr": "l'armoire",
      "ph": "[lar-MWAHR]",
      "en": "wardrobe / closet",
      "ex": "Mes vêtements sont dans l'armoire."
    },
    {
      "fr": "le frigo",
      "ph": "[luh free-GOH]",
      "en": "fridge",
      "ex": "Il n'y a plus de lait dans le frigo."
    },
    {
      "fr": "la douche",
      "ph": "[lah DOOSH]",
      "en": "shower",
      "ex": "Je prends une douche le matin."
    },
    {
      "fr": "le miroir",
      "ph": "[luh mee-RWAHR]",
      "en": "mirror",
      "ex": "Elle se regarde dans le miroir."
    },
    {
      "fr": "la lampe",
      "ph": "[lah LAHNP]",
      "en": "lamp",
      "ex": "Allume la lampe, s'il te plaît."
    },
    {
      "fr": "le toit",
      "ph": "[luh TWAH]",
      "en": "roof",
      "ex": "Le toit de la maison est rouge."
    },
    {
      "fr": "le mur",
      "ph": "[luh MEWR]",
      "en": "wall",
      "ex": "Il y a une photo sur le mur."
    },
    {
      "fr": "le sol",
      "ph": "[luh SOL]",
      "en": "floor (ground)",
      "ex": "Le chat dort sur le sol."
    },
    {
      "fr": "au deuxième étage",
      "ph": "[oh duh-zyem ay-TAHZH]",
      "en": "on the second floor",
      "ex": "Ma chambre est au deuxième étage."
    },
    {
      "fr": "déménager",
      "ph": "[day-may-nah-ZHAY]",
      "en": "to move house",
      "ex": "Nous allons déménager en juillet."
    },
    {
      "fr": "ranger",
      "ph": "[rahn-ZHAY]",
      "en": "to tidy up",
      "ex": "Les enfants doivent ranger leur chambre."
    },
    {
      "fr": "faire le ménage",
      "ph": "[fehr luh may-NAHZH]",
      "en": "to do housework",
      "ex": "Je fais le ménage le samedi."
    }
  ],
  "health": [
    {
      "fr": "J'ai mal à…",
      "ph": "[zhay mal a]",
      "en": "I have pain in / My … hurts",
      "ex": "J'ai mal à la tête."
    },
    {
      "fr": "la tête",
      "ph": "[la TET]",
      "en": "the head",
      "ex": "J'ai mal à la tête."
    },
    {
      "fr": "le dos",
      "ph": "[luh DOH]",
      "en": "the back",
      "ex": "J'ai mal au dos."
    },
    {
      "fr": "l'estomac",
      "ph": "[les-to-MA]",
      "en": "the stomach",
      "ex": "J'ai mal à l'estomac."
    },
    {
      "fr": "la gorge",
      "ph": "[la GORZH]",
      "en": "the throat",
      "ex": "J'ai mal à la gorge."
    },
    {
      "fr": "Je suis malade.",
      "ph": "[zhuh swee ma-LAD]",
      "en": "I am ill.",
      "ex": "Je suis malade depuis deux jours."
    },
    {
      "fr": "de la fièvre",
      "ph": "[duh la FYEH-vruh]",
      "en": "a fever",
      "ex": "J'ai de la fièvre."
    },
    {
      "fr": "le médecin",
      "ph": "[luh mayd-SAN]",
      "en": "the doctor",
      "ex": "Je dois voir le médecin."
    },
    {
      "fr": "la pharmacie",
      "ph": "[la far-ma-SEE]",
      "en": "the pharmacy",
      "ex": "Où est la pharmacie?"
    },
    {
      "fr": "un médicament",
      "ph": "[uh may-dee-ka-MAH]",
      "en": "a medicine",
      "ex": "J'ai besoin d'un médicament."
    },
    {
      "fr": "Appelez une ambulance!",
      "ph": "[a-play ewn ahm-bew-LAHS]",
      "en": "Call an ambulance!",
      "ex": "Appelez une ambulance, vite!"
    },
    {
      "fr": "Appelez la police!",
      "ph": "[a-play la po-LEES]",
      "en": "Call the police!",
      "ex": "Appelez la police, s'il vous plaît!"
    },
    {
      "fr": "Je suis allergique à…",
      "ph": "[zhuh swee za-lehr-ZHEEK a]",
      "en": "I'm allergic to…",
      "ex": "Je suis allergique aux noix."
    },
    {
      "fr": "Ça fait mal.",
      "ph": "[sa fay MAL]",
      "en": "It hurts.",
      "ex": "Ça fait mal ici."
    },
    {
      "fr": "l'hôpital",
      "ph": "[lo-pee-TAL]",
      "en": "the hospital",
      "ex": "Il faut aller à l'hôpital."
    },
    {
      "fr": "au secours!",
      "ph": "[oh suh-KOOR]",
      "en": "Help!",
      "ex": "Au secours! Quelqu'un est blessé!"
    },
    {
      "fr": "fatigué(e)",
      "ph": "[fa-tee-GAY]",
      "en": "tired",
      "ex": "Je suis très fatigué."
    },
    {
      "fr": "Je me sens bien.",
      "ph": "[zhuh muh sah BYEH]",
      "en": "I feel well.",
      "ex": "Je me sens bien, merci."
    },
    {
      "fr": "une ordonnance",
      "ph": "[ewn or-do-NAHS]",
      "en": "a prescription",
      "ex": "Avez-vous une ordonnance?"
    },
    {
      "fr": "les urgences",
      "ph": "[lay ewR-ZHAHS]",
      "en": "emergency room",
      "ex": "Les urgences sont à droite."
    },
    {
      "fr": "le dentiste",
      "ph": "[luh dahn-TEEST]",
      "en": "dentist",
      "ex": "J'ai rendez-vous chez le dentiste."
    },
    {
      "fr": "mal aux dents",
      "ph": "[mal oh DAHN]",
      "en": "toothache",
      "ex": "J'ai mal aux dents depuis hier."
    },
    {
      "fr": "le nez",
      "ph": "[luh NAY]",
      "en": "nose",
      "ex": "Mon nez me fait mal."
    },
    {
      "fr": "l'oreille",
      "ph": "[loh-REY]",
      "en": "ear",
      "ex": "J'ai mal à l'oreille."
    },
    {
      "fr": "le bras",
      "ph": "[luh BRAH]",
      "en": "arm",
      "ex": "Elle a mal au bras."
    },
    {
      "fr": "la jambe",
      "ph": "[lah ZHAHNB]",
      "en": "leg",
      "ex": "Il a mal à la jambe."
    },
    {
      "fr": "le genou",
      "ph": "[luh zhuh-NOO]",
      "en": "knee",
      "ex": "J'ai mal au genou."
    },
    {
      "fr": "tousser",
      "ph": "[too-SAY]",
      "en": "to cough",
      "ex": "Il tousse beaucoup ce matin."
    },
    {
      "fr": "éternuer",
      "ph": "[ay-tehr-new-AY]",
      "en": "to sneeze",
      "ex": "Elle éternue souvent en hiver."
    },
    {
      "fr": "un rhume",
      "ph": "[an ROOM]",
      "en": "a cold",
      "ex": "J'ai un rhume, je suis fatigué."
    },
    {
      "fr": "la grippe",
      "ph": "[lah GREEP]",
      "en": "the flu",
      "ex": "Il a la grippe cette semaine."
    },
    {
      "fr": "vomir",
      "ph": "[voh-MEER]",
      "en": "to vomit",
      "ex": "Le bébé a vomi ce matin."
    },
    {
      "fr": "Je me suis blessé(e).",
      "ph": "[zhuh muh swee bleh-SAY]",
      "en": "I hurt myself.",
      "ex": "Je me suis blessé au genou."
    },
    {
      "fr": "une blessure",
      "ph": "[ewn bleh-SEWR]",
      "en": "an injury / wound",
      "ex": "Il a une blessure à la main."
    },
    {
      "fr": "le pansement",
      "ph": "[luh pahn-suh-MAHN]",
      "en": "bandage",
      "ex": "J'ai besoin d'un pansement."
    },
    {
      "fr": "les vitamines",
      "ph": "[lay vee-tah-MEEN]",
      "en": "vitamins",
      "ex": "Je prends des vitamines chaque matin."
    },
    {
      "fr": "se reposer",
      "ph": "[suh ruh-poh-ZAY]",
      "en": "to rest",
      "ex": "Vous devez vous reposer."
    },
    {
      "fr": "guérir",
      "ph": "[gay-REER]",
      "en": "to heal / recover",
      "ex": "J'espère guérir bientôt."
    }
  ],
  "routine": [
    {
      "fr": "se réveiller",
      "ph": "[suh ray-vay-YAY]",
      "en": "to wake up",
      "ex": "Je me réveille à sept heures tous les matins."
    },
    {
      "fr": "se lever",
      "ph": "[suh luh-VAY]",
      "en": "to get up",
      "ex": "Il se lève tout de suite après le réveil."
    },
    {
      "fr": "se doucher",
      "ph": "[suh doo-SHAY]",
      "en": "to take a shower",
      "ex": "Elle se douche avant de s'habiller."
    },
    {
      "fr": "se brosser les dents",
      "ph": "[suh broh-SAY lay DAHN]",
      "en": "to brush one's teeth",
      "ex": "Les enfants se brossent les dents après le dîner."
    },
    {
      "fr": "s'habiller",
      "ph": "[sah-bee-YAY]",
      "en": "to get dressed",
      "ex": "Je m'habille rapidement le matin."
    },
    {
      "fr": "le petit-déjeuner",
      "ph": "[luh puh-tee day-zhuh-NAY]",
      "en": "breakfast",
      "ex": "Nous prenons le petit-déjeuner ensemble."
    },
    {
      "fr": "le déjeuner",
      "ph": "[luh day-zhuh-NAY]",
      "en": "lunch",
      "ex": "Le déjeuner est à midi et demi."
    },
    {
      "fr": "le dîner",
      "ph": "[luh dee-NAY]",
      "en": "dinner",
      "ex": "Le dîner est prêt à vingt heures."
    },
    {
      "fr": "partir au travail",
      "ph": "[par-TEER oh trah-VYE]",
      "en": "to leave for work",
      "ex": "Elle part au travail à huit heures."
    },
    {
      "fr": "prendre le bus",
      "ph": "[PRAHN-druh luh boos]",
      "en": "to take the bus",
      "ex": "Je prends le bus pour aller au bureau."
    },
    {
      "fr": "arriver au bureau",
      "ph": "[ah-ree-VAY oh bü-ROH]",
      "en": "to arrive at the office",
      "ex": "Il arrive au bureau à neuf heures."
    },
    {
      "fr": "faire une pause",
      "ph": "[fair ün pohz]",
      "en": "to take a break",
      "ex": "Nous faisons une pause à midi."
    },
    {
      "fr": "rentrer à la maison",
      "ph": "[rahn-TRAY ah lah may-ZOHN]",
      "en": "to go back home",
      "ex": "Elle rentre à la maison vers dix-huit heures."
    },
    {
      "fr": "préparer le dîner",
      "ph": "[pray-pah-RAY luh dee-NAY]",
      "en": "to prepare dinner",
      "ex": "Mon mari prépare le dîner ce soir."
    },
    {
      "fr": "faire la vaisselle",
      "ph": "[fair lah vay-SELL]",
      "en": "to do the dishes",
      "ex": "Après le repas, je fais la vaisselle."
    },
    {
      "fr": "se détendre",
      "ph": "[suh day-TAHN-druh]",
      "en": "to relax",
      "ex": "Le soir, j'aime me détendre devant la télévision."
    },
    {
      "fr": "regarder la télévision",
      "ph": "[ruh-gar-DAY lah tay-lay-vee-ZYOHN]",
      "en": "to watch television",
      "ex": "Nous regardons la télévision après le dîner."
    },
    {
      "fr": "se coucher",
      "ph": "[suh koo-SHAY]",
      "en": "to go to bed",
      "ex": "Je me couche vers vingt-trois heures."
    },
    {
      "fr": "dormir",
      "ph": "[dor-MEER]",
      "en": "to sleep",
      "ex": "Il dort huit heures chaque nuit."
    },
    {
      "fr": "d'habitude",
      "ph": "[dah-bee-TÜD]",
      "en": "usually",
      "ex": "D'habitude, je me lève tôt."
    },
    {
      "fr": "tous les jours",
      "ph": "[too lay ZHOOR]",
      "en": "every day",
      "ex": "Elle fait du sport tous les jours."
    },
    {
      "fr": "se raser",
      "ph": "[suh rah-ZAY]",
      "en": "to shave",
      "ex": "Il se rase tous les matins avant de partir."
    },
    {
      "fr": "se maquiller",
      "ph": "[suh mah-kee-YAY]",
      "en": "to put on makeup",
      "ex": "Elle se maquille avant d'aller au travail."
    },
    {
      "fr": "se coiffer",
      "ph": "[suh kwah-FAY]",
      "en": "to do one's hair",
      "ex": "Je me coiffe devant le miroir."
    },
    {
      "fr": "le réveil",
      "ph": "[luh ray-VAY]",
      "en": "the alarm clock",
      "ex": "Le réveil sonne à sept heures."
    },
    {
      "fr": "sonner",
      "ph": "[soh-NAY]",
      "en": "to ring",
      "ex": "Mon téléphone sonne pendant le petit-déjeuner."
    },
    {
      "fr": "se dépêcher",
      "ph": "[suh day-peh-SHAY]",
      "en": "to hurry",
      "ex": "Je me dépêche parce que je suis en retard."
    },
    {
      "fr": "être en retard",
      "ph": "[EH-truh ahn ruh-TAR]",
      "en": "to be late",
      "ex": "Il est souvent en retard le matin."
    },
    {
      "fr": "être à l'heure",
      "ph": "[EH-truh ah LUHR]",
      "en": "to be on time",
      "ex": "J'essaie d'être à l'heure tous les jours."
    },
    {
      "fr": "faire son lit",
      "ph": "[fair sohn lee]",
      "en": "to make one's bed",
      "ex": "Je fais mon lit avant de partir travailler."
    },
    {
      "fr": "sortir les poubelles",
      "ph": "[sor-TEER lay poo-BELL]",
      "en": "to take out the trash",
      "ex": "Il sort les poubelles le lundi soir."
    },
    {
      "fr": "promener le chien",
      "ph": "[prohm-NAY luh shyahn]",
      "en": "to walk the dog",
      "ex": "Elle promène le chien avant le petit-déjeuner."
    },
    {
      "fr": "faire les courses",
      "ph": "[fair lay koors]",
      "en": "to do the shopping",
      "ex": "Nous faisons les courses le samedi matin."
    },
    {
      "fr": "le matin",
      "ph": "[luh mah-tahn]",
      "en": "the morning",
      "ex": "Le matin, je bois toujours du café."
    },
    {
      "fr": "le soir",
      "ph": "[luh swahr]",
      "en": "the evening",
      "ex": "Le soir, je regarde la télévision."
    },
    {
      "fr": "avant de",
      "ph": "[ah-vahn duh]",
      "en": "before (doing something)",
      "ex": "Je me lave les mains avant de manger."
    },
    {
      "fr": "après",
      "ph": "[ah-pray]",
      "en": "after (doing something)",
      "ex": "Après le travail, je rentre à la maison."
    },
    {
      "fr": "une habitude",
      "ph": "[ewn ah-bee-TEWD]",
      "en": "a habit",
      "ex": "C'est une bonne habitude de se coucher tôt."
    }
  ],
  "work": [
    {
      "fr": "un métier",
      "ph": "[uñ may-TYAY]",
      "en": "a profession/trade",
      "ex": "Quel métier veux-tu faire plus tard?"
    },
    {
      "fr": "un travail",
      "ph": "[uñ trah-VYE]",
      "en": "a job/work",
      "ex": "Il a trouvé un travail intéressant."
    },
    {
      "fr": "le bureau",
      "ph": "[luh bü-ROH]",
      "en": "the office",
      "ex": "Elle passe huit heures au bureau chaque jour."
    },
    {
      "fr": "l'entreprise (f)",
      "ph": "[lahn-truh-PREEZ]",
      "en": "the company",
      "ex": "Cette entreprise emploie cent personnes."
    },
    {
      "fr": "le collègue / la collègue",
      "ph": "[luh koh-LEG]",
      "en": "colleague",
      "ex": "Mon collègue m'aide souvent avec les dossiers."
    },
    {
      "fr": "le patron / la patronne",
      "ph": "[luh pah-TROHN]",
      "en": "boss",
      "ex": "Le patron est arrivé en retard aujourd’hui."
    },
    {
      "fr": "le salaire",
      "ph": "[luh sah-LAIR]",
      "en": "salary",
      "ex": "Son salaire a augmenté cette année."
    },
    {
      "fr": "un entretien d'embauche",
      "ph": "[uñ nahn-truh-TYEN dahm-BOHSH]",
      "en": "job interview",
      "ex": "J'ai un entretien d'embauche vendredi."
    },
    {
      "fr": "le CV",
      "ph": "[luh say-VAY]",
      "en": "resume/CV",
      "ex": "Elle a envoyé son CV à plusieurs entreprises."
    },
    {
      "fr": "chercher un emploi",
      "ph": "[shair-SHAY uñ nahm-PLWAH]",
      "en": "to look for a job",
      "ex": "Il cherche un emploi depuis janvier."
    },
    {
      "fr": "gagner sa vie",
      "ph": "[gah-NYAY sah vee]",
      "en": "to earn a living",
      "ex": "Elle gagne bien sa vie comme ingénieure."
    },
    {
      "fr": "être au chômage",
      "ph": "[ET-ruh oh shoh-MAHZH]",
      "en": "to be unemployed",
      "ex": "Il est au chômage depuis six mois."
    },
    {
      "fr": "embaucher",
      "ph": "[ahm-boh-SHAY]",
      "en": "to hire",
      "ex": "L’entreprise va embaucher trois personnes."
    },
    {
      "fr": "licencier",
      "ph": "[lee-sahn-SYAY]",
      "en": "to lay off/fire",
      "ex": "La société a dû licencier des employés."
    },
    {
      "fr": "démissionner",
      "ph": "[day-mee-syoh-NAY]",
      "en": "to resign",
      "ex": "Il a décidé de démissionner de son poste."
    },
    {
      "fr": "les compétences (f)",
      "ph": "[lay kohm-pay-TAHNSS]",
      "en": "skills",
      "ex": "Elle a de bonnes compétences en informatique."
    },
    {
      "fr": "l'expérience (f)",
      "ph": "[lex-pay-RYAHNSS]",
      "en": "experience",
      "ex": "Il a beaucoup d'expérience dans ce domaine."
    },
    {
      "fr": "à temps plein",
      "ph": "[ah tahn PLIN]",
      "en": "full-time",
      "ex": "Elle travaille à temps plein depuis un an."
    },
    {
      "fr": "à temps partiel",
      "ph": "[ah tahn par-SYEL]",
      "en": "part-time",
      "ex": "Il préfère travailler à temps partiel."
    },
    {
      "fr": "les horaires (m)",
      "ph": "[lay zoh-RAIR]",
      "en": "working hours",
      "ex": "Les horaires de travail sont flexibles."
    },
    {
      "fr": "une réunion",
      "ph": "[ün ray-ü-NYOHN]",
      "en": "a meeting",
      "ex": "Nous avons une réunion à quatorze heures."
    },
    {
      "fr": "la formation",
      "ph": "[lah for-mah-SYOHN]",
      "en": "training",
      "ex": "Elle suit une formation pour devenir infirmière."
    },
    {
      "fr": "un stage",
      "ph": "[uhn stahzh]",
      "en": "an internship",
      "ex": "Il fait un stage dans une entreprise française."
    },
    {
      "fr": "un stagiaire / une stagiaire",
      "ph": "[uhn stah-ZHYAIR]",
      "en": "an intern",
      "ex": "Le stagiaire arrive au bureau à neuf heures."
    },
    {
      "fr": "le contrat de travail",
      "ph": "[luh kohn-TRAH duh trah-VYE]",
      "en": "the work contract",
      "ex": "J'ai signé mon contrat de travail hier."
    },
    {
      "fr": "la promotion",
      "ph": "[lah proh-moh-SYOHN]",
      "en": "the promotion",
      "ex": "Elle a eu une promotion ce mois-ci."
    },
    {
      "fr": "être promu(e)",
      "ph": "[EH-truh proh-MEW]",
      "en": "to be promoted",
      "ex": "Il a été promu après un an dans l'entreprise."
    },
    {
      "fr": "le congé",
      "ph": "[luh kohn-ZHAY]",
      "en": "leave / time off",
      "ex": "Je prends un congé la semaine prochaine."
    },
    {
      "fr": "le jour férié",
      "ph": "[luh zhoor fay-RYAY]",
      "en": "public holiday",
      "ex": "Le bureau est fermé pendant un jour férié."
    },
    {
      "fr": "la retraite",
      "ph": "[lah ruh-TRET]",
      "en": "retirement",
      "ex": "Mon père parle souvent de la retraite."
    },
    {
      "fr": "prendre sa retraite",
      "ph": "[prahn-druh sah ruh-TRET]",
      "en": "to retire",
      "ex": "Elle va prendre sa retraite l'année prochaine."
    },
    {
      "fr": "le client / la cliente",
      "ph": "[luh klee-ahn]",
      "en": "the client",
      "ex": "Le client attend une réponse par e-mail."
    },
    {
      "fr": "un poste",
      "ph": "[uhn post]",
      "en": "a position / job",
      "ex": "Il y a un poste disponible dans mon entreprise."
    },
    {
      "fr": "postuler",
      "ph": "[pos-tew-LAY]",
      "en": "to apply (for a job)",
      "ex": "J'ai postulé pour ce poste hier."
    },
    {
      "fr": "le télétravail",
      "ph": "[luh tay-lay-trah-VYE]",
      "en": "remote work",
      "ex": "Je fais du télétravail deux jours par semaine."
    },
    {
      "fr": "l'employé / l'employée",
      "ph": "[lahn-plwah-YAY]",
      "en": "the employee",
      "ex": "L'employée arrive toujours à l'heure."
    },
    {
      "fr": "l'employeur",
      "ph": "[lahn-plwah-YUHR]",
      "en": "the employer",
      "ex": "L'employeur organise une réunion demain."
    },
    {
      "fr": "une augmentation de salaire",
      "ph": "[ewn ohg-mahn-tah-SYOHN duh sah-LAIR]",
      "en": "a pay raise",
      "ex": "Elle a demandé une augmentation de salaire."
    }
  ],
  "hobbies": [
    {
      "fr": "un passe-temps",
      "ph": "[uñ pahs-TAHN]",
      "en": "a hobby",
      "ex": "La lecture est mon passe-temps préféré."
    },
    {
      "fr": "le sport",
      "ph": "[luh spor]",
      "en": "sport",
      "ex": "Il fait du sport trois fois par semaine."
    },
    {
      "fr": "la natation",
      "ph": "[lah nah-tah-SYOHN]",
      "en": "swimming",
      "ex": "Elle pratique la natation le samedi."
    },
    {
      "fr": "le vélo",
      "ph": "[luh vay-LOH]",
      "en": "cycling/bike",
      "ex": "Nous faisons du vélo dans le parc."
    },
    {
      "fr": "la peinture",
      "ph": "[lah pin-TÜR]",
      "en": "painting",
      "ex": "Elle peint des paysages à l'aquarelle."
    },
    {
      "fr": "la musique",
      "ph": "[lah mü-ZEEK]",
      "en": "music",
      "ex": "Il écoute de la musique classique."
    },
    {
      "fr": "jouer d'un instrument",
      "ph": "[zhoo-AY duñ nan-strü-MAHN]",
      "en": "to play an instrument",
      "ex": "Elle joue d'un instrument depuis l'enfance."
    },
    {
      "fr": "le cinéma",
      "ph": "[luh see-nay-MAH]",
      "en": "cinema/movies",
      "ex": "Nous allons au cinéma chaque vendredi."
    },
    {
      "fr": "un film",
      "ph": "[uñ feelm]",
      "en": "a movie",
      "ex": "Ce film est vraiment passionnant."
    },
    {
      "fr": "lire",
      "ph": "[leer]",
      "en": "to read",
      "ex": "J’aime lire avant de me coucher."
    },
    {
      "fr": "la lecture",
      "ph": "[lah lek-TÜR]",
      "en": "reading",
      "ex": "La lecture me détend beaucoup."
    },
    {
      "fr": "un roman",
      "ph": "[uñ roh-MAHN]",
      "en": "a novel",
      "ex": "Elle lit un roman policier en ce moment."
    },
    {
      "fr": "la danse",
      "ph": "[lah dahnss]",
      "en": "dance",
      "ex": "La danse est un excellent exercice."
    },
    {
      "fr": "danser",
      "ph": "[dahn-SAY]",
      "en": "to dance",
      "ex": "Ils dansent tous les samedis soirs."
    },
    {
      "fr": "le jardinage",
      "ph": "[luh zhar-dee-NAHZH]",
      "en": "gardening",
      "ex": "Le jardinage l’occupe tout le week-end."
    },
    {
      "fr": "la cuisine",
      "ph": "[lah kwee-ZEEN]",
      "en": "cooking",
      "ex": "La cuisine est une vraie passion pour elle."
    },
    {
      "fr": "cuisiner",
      "ph": "[kwee-zee-NAY]",
      "en": "to cook",
      "ex": "J’aime cuisiner des plats français."
    },
    {
      "fr": "la photographie",
      "ph": "[lah foh-toh-grah-FEE]",
      "en": "photography",
      "ex": "Il pratique la photographie depuis dix ans."
    },
    {
      "fr": "faire du sport",
      "ph": "[fair dü spor]",
      "en": "to play/do sports",
      "ex": "Elle fait du sport tous les matins."
    },
    {
      "fr": "faire de la randonnée",
      "ph": "[fair duh lah rahn-doh-NAY]",
      "en": "to go hiking",
      "ex": "Nous faisons de la randonnée en été."
    },
    {
      "fr": "le week-end",
      "ph": "[luh week-END]",
      "en": "the weekend",
      "ex": "Que fais-tu ce week-end?"
    },
    {
      "fr": "les loisirs (m)",
      "ph": "[lay lwah-ZEER]",
      "en": "leisure activities",
      "ex": "Elle a beaucoup de loisirs variés."
    },
    {
      "fr": "le dessin",
      "ph": "[luh deh-sahn]",
      "en": "drawing",
      "ex": "Le dessin est son passe-temps préféré."
    },
    {
      "fr": "dessiner",
      "ph": "[deh-see-NAY]",
      "en": "to draw",
      "ex": "Elle dessine des paysages le week-end."
    },
    {
      "fr": "la couture",
      "ph": "[lah koo-TEWR]",
      "en": "sewing",
      "ex": "Ma grand-mère fait de la couture chaque soir."
    },
    {
      "fr": "le tricot",
      "ph": "[luh tree-KOH]",
      "en": "knitting",
      "ex": "Elle fait du tricot devant la télévision."
    },
    {
      "fr": "tricoter",
      "ph": "[tree-koh-TAY]",
      "en": "to knit",
      "ex": "J'apprends à tricoter une écharpe."
    },
    {
      "fr": "la pêche",
      "ph": "[lah pesh]",
      "en": "fishing",
      "ex": "Il va à la pêche tous les dimanches."
    },
    {
      "fr": "pêcher",
      "ph": "[peh-SHAY]",
      "en": "to fish",
      "ex": "Nous pêchons près de la rivière."
    },
    {
      "fr": "le yoga",
      "ph": "[luh yoh-gah]",
      "en": "yoga",
      "ex": "Elle fait du yoga tous les matins."
    },
    {
      "fr": "la course à pied",
      "ph": "[lah koors ah pyay]",
      "en": "running / jogging",
      "ex": "La course à pied est bonne pour la santé."
    },
    {
      "fr": "courir",
      "ph": "[koo-REER]",
      "en": "to run",
      "ex": "Je cours dans le parc le matin."
    },
    {
      "fr": "les jeux vidéo",
      "ph": "[lay zhuh vee-day-oh]",
      "en": "video games",
      "ex": "Mon fils aime beaucoup les jeux vidéo."
    },
    {
      "fr": "jouer aux cartes",
      "ph": "[zhoo-AY oh kart]",
      "en": "to play cards",
      "ex": "Nous jouons aux cartes en famille le soir."
    },
    {
      "fr": "les échecs",
      "ph": "[lay zay-SHEK]",
      "en": "chess",
      "ex": "Il joue aux échecs avec son grand-père."
    },
    {
      "fr": "collectionner",
      "ph": "[koh-lek-syoh-NAY]",
      "en": "to collect",
      "ex": "Elle collectionne les timbres anciens."
    },
    {
      "fr": "le théâtre",
      "ph": "[luh tay-AH-truh]",
      "en": "theater",
      "ex": "Nous allons au théâtre ce soir."
    },
    {
      "fr": "chanter",
      "ph": "[shahn-TAY]",
      "en": "to sing",
      "ex": "Elle chante dans une chorale le dimanche."
    },
    {
      "fr": "le bricolage",
      "ph": "[luh bree-koh-LAHZH]",
      "en": "DIY / handywork",
      "ex": "Il fait du bricolage dans la maison."
    }
  ],
  "city": [
    {
      "fr": "la banque",
      "ph": "[lah bahnk]",
      "en": "bank",
      "ex": "Je vais à la banque cet après-midi."
    },
    {
      "fr": "le distributeur automatique",
      "ph": "[luh dee-stree-bü-TUR oh-toh-mah-TEEK]",
      "en": "ATM",
      "ex": "Il retire de l'argent au distributeur automatique."
    },
    {
      "fr": "le compte bancaire",
      "ph": "[luh kohnt bahn-KAIR]",
      "en": "bank account",
      "ex": "Elle a ouvert un compte bancaire en France."
    },
    {
      "fr": "retirer de l'argent",
      "ph": "[ruh-tee-RAY duh lar-ZHAHN]",
      "en": "to withdraw money",
      "ex": "Je dois retirer de l'argent avant le week-end."
    },
    {
      "fr": "déposer de l'argent",
      "ph": "[day-poh-ZAY duh lar-ZHAHN]",
      "en": "to deposit money",
      "ex": "Il dépose de l’argent chaque mois."
    },
    {
      "fr": "la poste",
      "ph": "[lah post]",
      "en": "post office",
      "ex": "La poste ferme à dix-sept heures."
    },
    {
      "fr": "envoyer une lettre",
      "ph": "[ahn-vwah-YAY ün LET-truh]",
      "en": "to send a letter",
      "ex": "Elle envoie une lettre à sa grand-mère."
    },
    {
      "fr": "un colis",
      "ph": "[uñ koh-LEE]",
      "en": "a package",
      "ex": "J'attends un colis important."
    },
    {
      "fr": "le timbre",
      "ph": "[luh TIN-bruh]",
      "en": "stamp",
      "ex": "Il faut un timbre pour cette lettre."
    },
    {
      "fr": "la mairie",
      "ph": "[lah may-REE]",
      "en": "town hall",
      "ex": "Le mariage a lieu à la mairie."
    },
    {
      "fr": "la pharmacie",
      "ph": "[lah far-mah-SEE]",
      "en": "pharmacy",
      "ex": "La pharmacie est ouverte le dimanche."
    },
    {
      "fr": "l'hôpital (m)",
      "ph": "[loh-pee-TAHL]",
      "en": "hospital",
      "ex": "Il travaille à l'hôpital depuis deux ans."
    },
    {
      "fr": "la bibliothèque",
      "ph": "[lah bee-blyoh-TEK]",
      "en": "library",
      "ex": "Elle étudie souvent à la bibliothèque."
    },
    {
      "fr": "remplir un formulaire",
      "ph": "[rahn-PLEER uñ for-mü-LAIR]",
      "en": "to fill out a form",
      "ex": "Vous devez remplir un formulaire ici."
    },
    {
      "fr": "faire la queue",
      "ph": "[fair lah kuh]",
      "en": "to wait in line",
      "ex": "Nous avons fait la queue pendant une heure."
    },
    {
      "fr": "le guichet",
      "ph": "[luh gee-SHAY]",
      "en": "counter/window",
      "ex": "Adressez-vous au guichet numéro deux."
    },
    {
      "fr": "les services publics (m)",
      "ph": "[lay ser-VEES pü-BLEEK]",
      "en": "public services",
      "ex": "Les services publics sont fermés le lundi."
    },
    {
      "fr": "la carte d'identité",
      "ph": "[lah kart dee-dahn-tee-TAY]",
      "en": "ID card",
      "ex": "N'oubliez pas votre carte d'identité."
    },
    {
      "fr": "le passeport",
      "ph": "[luh pahs-POR]",
      "en": "passport",
      "ex": "Son passeport expire l'année prochaine."
    },
    {
      "fr": "le commissariat",
      "ph": "[luh koh-mee-sah-RYAH]",
      "en": "police station",
      "ex": "Elle est allée au commissariat pour la plainte."
    },
    {
      "fr": "demander un renseignement",
      "ph": "[duh-mahn-DAY uñ rahn-sen-yuh-MAHN]",
      "en": "to ask for information",
      "ex": "Je voudrais demander un renseignement."
    },
    {
      "fr": "l'adresse (f)",
      "ph": "[lah-DRESS]",
      "en": "address",
      "ex": "Quelle est votre adresse exacte?"
    },
    {
      "fr": "le supermarché",
      "ph": "[luh sew-per-mar-SHAY]",
      "en": "supermarket",
      "ex": "Je vais au supermarché après le travail."
    },
    {
      "fr": "le marché",
      "ph": "[luh mar-SHAY]",
      "en": "market",
      "ex": "Le marché est ouvert le dimanche matin."
    },
    {
      "fr": "la boulangerie",
      "ph": "[lah boo-lahn-zhuh-REE]",
      "en": "bakery",
      "ex": "J'achète du pain à la boulangerie."
    },
    {
      "fr": "le centre-ville",
      "ph": "[luh sahn-truh-VEEL]",
      "en": "city center",
      "ex": "Le centre-ville est très animé le samedi."
    },
    {
      "fr": "la gare",
      "ph": "[lah gar]",
      "en": "train station",
      "ex": "Le train part de la gare à midi."
    },
    {
      "fr": "l'arrêt de bus",
      "ph": "[lah-ray duh bews]",
      "en": "the bus stop",
      "ex": "J'attends le bus à l'arrêt de bus."
    },
    {
      "fr": "la station de métro",
      "ph": "[lah stah-syohn duh may-TROH]",
      "en": "the metro station",
      "ex": "La station de métro est près de chez moi."
    },
    {
      "fr": "le trottoir",
      "ph": "[luh troh-TWAHR]",
      "en": "the sidewalk",
      "ex": "Les enfants marchent sur le trottoir."
    },
    {
      "fr": "le feu rouge",
      "ph": "[luh fuh roozh]",
      "en": "the red light",
      "ex": "La voiture s'arrête au feu rouge."
    },
    {
      "fr": "traverser la rue",
      "ph": "[trah-vair-SAY lah rew]",
      "en": "to cross the street",
      "ex": "Il faut regarder avant de traverser la rue."
    },
    {
      "fr": "la circulation",
      "ph": "[lah seer-kew-lah-SYOHN]",
      "en": "traffic",
      "ex": "Il y a beaucoup de circulation ce matin."
    },
    {
      "fr": "un embouteillage",
      "ph": "[uhn nahn-boo-tay-YAHZH]",
      "en": "a traffic jam",
      "ex": "Nous sommes coincés dans un embouteillage."
    },
    {
      "fr": "se garer",
      "ph": "[suh gah-RAY]",
      "en": "to park",
      "ex": "Il est difficile de se garer en centre-ville."
    },
    {
      "fr": "le parking",
      "ph": "[luh par-KEENG]",
      "en": "the parking lot",
      "ex": "La voiture est garée dans le parking."
    },
    {
      "fr": "le musée",
      "ph": "[luh mew-ZAY]",
      "en": "the museum",
      "ex": "Nous visitons le musée le dimanche après-midi."
    },
    {
      "fr": "le quartier",
      "ph": "[luh kar-TYAY]",
      "en": "the neighborhood",
      "ex": "J'habite dans un quartier très calme."
    },
    {
      "fr": "louer un appartement",
      "ph": "[loo-AY uhn nah-par-tuh-mahn]",
      "en": "to rent an apartment",
      "ex": "Ils louent un appartement au centre-ville."
    }
  ],
  "weather": [
    {
      "fr": "le temps",
      "ph": "[luh tahn]",
      "en": "the weather",
      "ex": "Quel temps fait-il aujourd'hui?"
    },
    {
      "fr": "il fait beau",
      "ph": "[eel fay boh]",
      "en": "it's nice out",
      "ex": "Il fait beau ce matin, allons nous promener."
    },
    {
      "fr": "il fait mauvais",
      "ph": "[eel fay moh-VAY]",
      "en": "the weather is bad",
      "ex": "Il fait mauvais depuis trois jours."
    },
    {
      "fr": "il pleut",
      "ph": "[eel pluh]",
      "en": "it's raining",
      "ex": "Il pleut beaucoup en automne."
    },
    {
      "fr": "il neige",
      "ph": "[eel nezh]",
      "en": "it's snowing",
      "ex": "Il neige souvent en janvier."
    },
    {
      "fr": "il fait chaud",
      "ph": "[eel fay shoh]",
      "en": "it's hot",
      "ex": "Il fait très chaud en été."
    },
    {
      "fr": "il fait froid",
      "ph": "[eel fay frwah]",
      "en": "it's cold",
      "ex": "Il fait froid ce soir, prends un manteau."
    },
    {
      "fr": "le soleil",
      "ph": "[luh soh-LAY]",
      "en": "the sun",
      "ex": "Le soleil brille aujourd’hui."
    },
    {
      "fr": "le nuage",
      "ph": "[luh nü-AHZH]",
      "en": "cloud",
      "ex": "Le ciel est couvert de nuages."
    },
    {
      "fr": "le vent",
      "ph": "[luh vahn]",
      "en": "wind",
      "ex": "Le vent souffle très fort."
    },
    {
      "fr": "l'orage (m)",
      "ph": "[loh-RAHZH]",
      "en": "storm",
      "ex": "Un orage arrive cet après-midi."
    },
    {
      "fr": "la météo",
      "ph": "[lah may-tay-OH]",
      "en": "weather forecast",
      "ex": "La météo annonce de la pluie demain."
    },
    {
      "fr": "le printemps",
      "ph": "[luh prin-TAHN]",
      "en": "spring",
      "ex": "Les fleurs poussent au printemps."
    },
    {
      "fr": "l'été (m)",
      "ph": "[lay-TAY]",
      "en": "summer",
      "ex": "Nous partons en vacances en été."
    },
    {
      "fr": "l'automne (m)",
      "ph": "[loh-TOHN]",
      "en": "autumn/fall",
      "ex": "Les feuilles tombent en automne."
    },
    {
      "fr": "l'hiver (m)",
      "ph": "[lee-VAIR]",
      "en": "winter",
      "ex": "Il fait très froid en hiver."
    },
    {
      "fr": "la saison",
      "ph": "[lah say-ZOHN]",
      "en": "season",
      "ex": "Quelle est ta saison préférée?"
    },
    {
      "fr": "la température",
      "ph": "[lah tahm-pay-rah-TÜR]",
      "en": "temperature",
      "ex": "La température baisse ce soir."
    },
    {
      "fr": "le degré",
      "ph": "[luh duh-GRAY]",
      "en": "degree",
      "ex": "Il fait vingt degrés aujourd’hui."
    },
    {
      "fr": "l'environnement (m)",
      "ph": "[lahn-vee-ron-MAHN]",
      "en": "environment",
      "ex": "Il faut protéger l'environnement."
    },
    {
      "fr": "la nature",
      "ph": "[lah nah-TÜR]",
      "en": "nature",
      "ex": "Elle adore se promener dans la nature."
    },
    {
      "fr": "protéger",
      "ph": "[proh-tay-ZHAY]",
      "en": "to protect",
      "ex": "Nous devons protéger la planète."
    },
    {
      "fr": "il fait doux",
      "ph": "[eel fay doo]",
      "en": "it's mild",
      "ex": "Aujourd'hui, il fait doux pour la saison."
    },
    {
      "fr": "il fait humide",
      "ph": "[eel fay ew-MEED]",
      "en": "it's humid",
      "ex": "Il fait humide en été dans cette région."
    },
    {
      "fr": "le brouillard",
      "ph": "[luh broo-YAR]",
      "en": "fog",
      "ex": "Le brouillard couvre la ville ce matin."
    },
    {
      "fr": "il y a du brouillard",
      "ph": "[eel yah dew broo-YAR]",
      "en": "it's foggy",
      "ex": "Il y a du brouillard sur la route ce soir."
    },
    {
      "fr": "la pluie",
      "ph": "[lah plwee]",
      "en": "rain",
      "ex": "La pluie tombe depuis ce matin."
    },
    {
      "fr": "la neige",
      "ph": "[lah nezh]",
      "en": "snow",
      "ex": "La neige couvre les montagnes en hiver."
    },
    {
      "fr": "un parapluie",
      "ph": "[uhn pah-rah-PLWEE]",
      "en": "an umbrella",
      "ex": "Je prends un parapluie quand il pleut."
    },
    {
      "fr": "le ciel",
      "ph": "[luh syel]",
      "en": "the sky",
      "ex": "Le ciel est bleu et clair aujourd'hui."
    },
    {
      "fr": "ensoleillé(e)",
      "ph": "[ahn-soh-lay-YAY]",
      "en": "sunny",
      "ex": "La journée sera ensoleillée demain."
    },
    {
      "fr": "nuageux / nuageuse",
      "ph": "[new-ah-ZHUH]",
      "en": "cloudy",
      "ex": "Le ciel est nuageux ce matin."
    },
    {
      "fr": "la canicule",
      "ph": "[lah kah-nee-KEWL]",
      "en": "heatwave",
      "ex": "La canicule est difficile à supporter."
    },
    {
      "fr": "geler",
      "ph": "[zhuh-LAY]",
      "en": "to freeze",
      "ex": "L'eau gèle à zéro degré."
    },
    {
      "fr": "il gèle",
      "ph": "[eel zhel]",
      "en": "it's freezing",
      "ex": "Il gèle dehors ce matin, fais attention."
    },
    {
      "fr": "l'arc-en-ciel",
      "ph": "[lark-ahn-syel]",
      "en": "the rainbow",
      "ex": "On voit un arc-en-ciel après la pluie."
    },
    {
      "fr": "le climat",
      "ph": "[luh klee-MAH]",
      "en": "the climate",
      "ex": "Le climat change dans le monde entier."
    },
    {
      "fr": "le réchauffement climatique",
      "ph": "[luh ray-shohf-mahn klee-mah-TEEK]",
      "en": "global warming",
      "ex": "Le réchauffement climatique inquiète les scientifiques."
    },
    {
      "fr": "recycler",
      "ph": "[ruh-see-KLAY]",
      "en": "to recycle",
      "ex": "Nous recyclons le verre et le papier à la maison."
    }
  ],
  "past": [
    {
      "fr": "hier",
      "ph": "[YAIR]",
      "en": "yesterday",
      "ex": "Hier, il a plu toute la journée."
    },
    {
      "fr": "la semaine dernière",
      "ph": "[lah suh-MEN dair-NYAIR]",
      "en": "last week",
      "ex": "La semaine dernière, nous sommes allés au cinéma."
    },
    {
      "fr": "le mois dernier",
      "ph": "[luh mwah dair-NYAY]",
      "en": "last month",
      "ex": "Le mois dernier, elle a changé de travail."
    },
    {
      "fr": "l'année dernière (f)",
      "ph": "[lah-NAY dair-NYAIR]",
      "en": "last year",
      "ex": "L'année dernière, ils ont visité le Portugal."
    },
    {
      "fr": "avant-hier",
      "ph": "[ah-vahn-TYAIR]",
      "en": "the day before yesterday",
      "ex": "Avant-hier, j’ai rencontré un ancien collègue."
    },
    {
      "fr": "il y a deux jours",
      "ph": "[eel yah duh ZHOOR]",
      "en": "two days ago",
      "ex": "Il y a deux jours, elle a fini son projet."
    },
    {
      "fr": "j'ai visité",
      "ph": "[zhay vee-zee-TAY]",
      "en": "I visited",
      "ex": "J'ai visité le musée du Louvre l'été dernier."
    },
    {
      "fr": "je suis allé(e)",
      "ph": "[zhuh swee zah-LAY]",
      "en": "I went",
      "ex": "Je suis allé au marché ce matin."
    },
    {
      "fr": "j'ai mangé",
      "ph": "[zhay mahn-ZHAY]",
      "en": "I ate",
      "ex": "J’ai mangé une délicieuse tarte hier soir."
    },
    {
      "fr": "j’ai vu",
      "ph": "[zhay vü]",
      "en": "I saw",
      "ex": "J’ai vu un bon film la semaine dernière."
    },
    {
      "fr": "j'ai fait",
      "ph": "[zhay fay]",
      "en": "I did/made",
      "ex": "J’ai fait mes devoirs avant le dîner."
    },
    {
      "fr": "nous avons voyagé",
      "ph": "[noo zah-vohn vwah-yah-ZHAY]",
      "en": "we traveled",
      "ex": "Nous avons voyagé en train jusqu'à Lyon."
    },
    {
      "fr": "elle est née",
      "ph": "[el ay nay]",
      "en": "she was born",
      "ex": "Elle est née en France en 1995."
    },
    {
      "fr": "il a rencontré",
      "ph": "[eel ah rahn-kohn-TRAY]",
      "en": "he met",
      "ex": "Il a rencontré sa femme à l'université."
    },
    {
      "fr": "ils se sont mariés",
      "ph": "[eel suh sohn mah-RYAY]",
      "en": "they got married",
      "ex": "Ils se sont mariés le mois dernier."
    },
    {
      "fr": "raconter une histoire",
      "ph": "[rah-kohn-TAY ün ees-TWAHR]",
      "en": "to tell a story",
      "ex": "Mon grand-père aime raconter une histoire."
    },
    {
      "fr": "se souvenir de",
      "ph": "[suh soov-NEER duh]",
      "en": "to remember",
      "ex": "Je me souviens de ce voyage magnifique."
    },
    {
      "fr": "un souvenir",
      "ph": "[uñ soov-NEER]",
      "en": "a memory",
      "ex": "Ce voyage reste un beau souvenir."
    },
    {
      "fr": "déjà",
      "ph": "[day-ZHAH]",
      "en": "already",
      "ex": "As-tu déjà visité Paris?"
    },
    {
      "fr": "jamais",
      "ph": "[zhah-MAY]",
      "en": "never",
      "ex": "Je n'ai jamais mangé d'escargots."
    },
    {
      "fr": "une fois",
      "ph": "[ün fwah]",
      "en": "once/one time",
      "ex": "Une fois, j'ai perdu mon passeport."
    },
    {
      "fr": "autrefois",
      "ph": "[oh-truh-FWAH]",
      "en": "in the past/formerly",
      "ex": "Autrefois, les gens écrivaient des lettres."
    },
    {
      "fr": "quand j'étais petit(e)",
      "ph": "[kahn zhay-tay puh-TEE]",
      "en": "when I was little",
      "ex": "Quand j'étais petit, j'habitais à la campagne."
    },
    {
      "fr": "j'ai grandi",
      "ph": "[zhay grahn-DEE]",
      "en": "I grew up",
      "ex": "J'ai grandi dans une petite ville tranquille."
    },
    {
      "fr": "j'ai étudié",
      "ph": "[zhay ay-tew-DYAY]",
      "en": "I studied",
      "ex": "J'ai étudié le français à l'université."
    },
    {
      "fr": "j'ai commencé",
      "ph": "[zhay koh-mahn-SAY]",
      "en": "I started",
      "ex": "J'ai commencé ce travail il y a trois ans."
    },
    {
      "fr": "j'ai fini",
      "ph": "[zhay fee-NEE]",
      "en": "I finished",
      "ex": "J'ai fini mes études l'année dernière."
    },
    {
      "fr": "j'ai appris",
      "ph": "[zhay ah-PREE]",
      "en": "I learned",
      "ex": "J'ai appris à nager quand j'étais enfant."
    },
    {
      "fr": "j'ai perdu",
      "ph": "[zhay pair-DEW]",
      "en": "I lost",
      "ex": "J'ai perdu mes clés hier soir."
    },
    {
      "fr": "j'ai trouvé",
      "ph": "[zhay troo-VAY]",
      "en": "I found",
      "ex": "J'ai trouvé un nouveau travail le mois dernier."
    },
    {
      "fr": "ils ont déménagé",
      "ph": "[eel zohn day-may-nah-ZHAY]",
      "en": "they moved (house)",
      "ex": "Ils ont déménagé à Paris l'année dernière."
    },
    {
      "fr": "elle a quitté",
      "ph": "[ell ah kee-TAY]",
      "en": "she left",
      "ex": "Elle a quitté son travail au mois de janvier."
    },
    {
      "fr": "il a écrit",
      "ph": "[eel ah ay-KREE]",
      "en": "he wrote",
      "ex": "Il a écrit une lettre à ses parents."
    },
    {
      "fr": "j'ai oublié",
      "ph": "[zhay oo-blee-AY]",
      "en": "I forgot",
      "ex": "J'ai oublié son anniversaire, c'est dommage."
    },
    {
      "fr": "il y a longtemps",
      "ph": "[eel yah lohn-TAHN]",
      "en": "a long time ago",
      "ex": "Il y a longtemps, je vivais en Espagne."
    },
    {
      "fr": "dans le passé",
      "ph": "[dahn luh pah-SAY]",
      "en": "in the past",
      "ex": "Dans le passé, la vie était très différente."
    },
    {
      "fr": "l'enfance",
      "ph": "[lahn-FAHNS]",
      "en": "childhood",
      "ex": "Elle parle souvent de son enfance à la campagne."
    },
    {
      "fr": "pendant que",
      "ph": "[pahn-DAHN kuh]",
      "en": "while",
      "ex": "Il a téléphoné pendant que je dormais."
    }
  ],
  "future": [
    {
      "fr": "demain",
      "ph": "[duh-MAIN]",
      "en": "tomorrow",
      "ex": "Demain, je vais commencer un nouveau travail."
    },
    {
      "fr": "la semaine prochaine",
      "ph": "[lah suh-MEN proh-SHEN]",
      "en": "next week",
      "ex": "La semaine prochaine, nous allons déménager."
    },
    {
      "fr": "le mois prochain",
      "ph": "[luh mwah proh-SHIN]",
      "en": "next month",
      "ex": "Le mois prochain, elle va partir en voyage."
    },
    {
      "fr": "l'année prochaine (f)",
      "ph": "[lah-NAY proh-SHEN]",
      "en": "next year",
      "ex": "L'année prochaine, ils vont se marier."
    },
    {
      "fr": "bientôt",
      "ph": "[byin-TOH]",
      "en": "soon",
      "ex": "Nous allons bientôt recevoir les résultats."
    },
    {
      "fr": "je vais partir",
      "ph": "[zhuh vay par-TEER]",
      "en": "I am going to leave",
      "ex": "Je vais partir en vacances vendredi."
    },
    {
      "fr": "nous allons voyager",
      "ph": "[noo zah-lohn vwah-yah-ZHAY]",
      "en": "we are going to travel",
      "ex": "Nous allons voyager en Asie cet été."
    },
    {
      "fr": "il va déménager",
      "ph": "[eel vah day-may-nah-ZHAY]",
      "en": "he is going to move",
      "ex": "Il va déménager à Marseille bientôt."
    },
    {
      "fr": "elle va se marier",
      "ph": "[el vah suh mah-RYAY]",
      "en": "she is going to get married",
      "ex": "Elle va se marier en juin prochain."
    },
    {
      "fr": "avoir l'intention de",
      "ph": "[ah-vwahr lin-tahn-SYOHN duh]",
      "en": "to intend to",
      "ex": "J’ai l’intention de changer de carrière."
    },
    {
      "fr": "prévoir",
      "ph": "[pray-VWAHR]",
      "en": "to plan/foresee",
      "ex": "Que prévois-tu pour les vacances?"
    },
    {
      "fr": "un projet",
      "ph": "[uñ proh-ZHAY]",
      "en": "a project/plan",
      "ex": "Elle a un nouveau projet professionnel."
    },
    {
      "fr": "organiser",
      "ph": "[or-gah-nee-ZAY]",
      "en": "to organize",
      "ex": "Nous allons organiser une grande fête."
    },
    {
      "fr": "réserver",
      "ph": "[ray-zair-VAY]",
      "en": "to book/reserve",
      "ex": "Il faut réserver l'hôtel à l'avance."
    },
    {
      "fr": "les vacances (f)",
      "ph": "[lay vah-KAHNSS]",
      "en": "vacation",
      "ex": "Les vacances commencent la semaine prochaine."
    },
    {
      "fr": "le voyage",
      "ph": "[luh vwah-YAHZH]",
      "en": "the trip",
      "ex": "Le voyage va durer deux semaines."
    },
    {
      "fr": "l'avenir (m)",
      "ph": "[lah-vuh-NEER]",
      "en": "the future",
      "ex": "Elle pense souvent à l'avenir."
    },
    {
      "fr": "espérer",
      "ph": "[ess-pay-RAY]",
      "en": "to hope",
      "ex": "J’espère réussir mes examens."
    },
    {
      "fr": "rêver de",
      "ph": "[reh-VAY duh]",
      "en": "to dream of",
      "ex": "Il rêve de visiter le Japon."
    },
    {
      "fr": "plus tard",
      "ph": "[plü tar]",
      "en": "later",
      "ex": "On en parlera plus tard."
    },
    {
      "fr": "un jour",
      "ph": "[uñ zhoor]",
      "en": "one day/someday",
      "ex": "Un jour, j'aimerais vivre à l'étranger."
    },
    {
      "fr": "se préparer à",
      "ph": "[suh pray-pah-RAY ah]",
      "en": "to prepare for",
      "ex": "Nous nous préparons à déménager."
    },
    {
      "fr": "dans deux jours",
      "ph": "[dahn duh zhoor]",
      "en": "in two days",
      "ex": "Je pars en vacances dans deux jours."
    },
    {
      "fr": "dans une semaine",
      "ph": "[dahn zewn suh-MEN]",
      "en": "in a week",
      "ex": "Le concert a lieu dans une semaine."
    },
    {
      "fr": "ce week-end",
      "ph": "[suh week-end]",
      "en": "this weekend",
      "ex": "Nous allons à la plage ce week-end."
    },
    {
      "fr": "le futur",
      "ph": "[luh few-TEWR]",
      "en": "the future",
      "ex": "Personne ne connaît vraiment le futur."
    },
    {
      "fr": "planifier",
      "ph": "[plah-nee-FYAY]",
      "en": "to plan",
      "ex": "Nous planifions notre voyage en Italie."
    },
    {
      "fr": "faire des projets",
      "ph": "[fair day proh-ZHAY]",
      "en": "to make plans",
      "ex": "Ils font des projets pour l'été prochain."
    },
    {
      "fr": "un objectif",
      "ph": "[uhn nohb-zhek-TEEF]",
      "en": "a goal",
      "ex": "Mon objectif est d'apprendre le français."
    },
    {
      "fr": "atteindre un objectif",
      "ph": "[ah-TAHN-druh uhn nohb-zhek-TEEF]",
      "en": "to reach a goal",
      "ex": "Elle va atteindre son objectif cette année."
    },
    {
      "fr": "réussir",
      "ph": "[ray-ew-SEER]",
      "en": "to succeed",
      "ex": "Il va réussir son examen, j'en suis sûr."
    },
    {
      "fr": "échouer",
      "ph": "[ay-shoo-AY]",
      "en": "to fail",
      "ex": "J'espère ne pas échouer cette fois-ci."
    },
    {
      "fr": "s'inscrire à",
      "ph": "[sahn-SKREER ah]",
      "en": "to sign up for / enroll in",
      "ex": "Je vais m'inscrire à un cours de français."
    },
    {
      "fr": "un cours",
      "ph": "[uhn koor]",
      "en": "a class / course",
      "ex": "Elle commence un nouveau cours lundi prochain."
    },
    {
      "fr": "je vais étudier",
      "ph": "[zhuh vay ay-tew-DYAY]",
      "en": "I'm going to study",
      "ex": "Je vais étudier à l'étranger l'an prochain."
    },
    {
      "fr": "il va finir",
      "ph": "[eel vah fee-NEER]",
      "en": "he is going to finish",
      "ex": "Il va finir son projet demain matin."
    },
    {
      "fr": "changer de vie",
      "ph": "[shahn-ZHAY duh vee]",
      "en": "to change one's life",
      "ex": "Elle veut changer de vie l'année prochaine."
    },
    {
      "fr": "emménager",
      "ph": "[ahn-may-nah-ZHAY]",
      "en": "to move in",
      "ex": "Nous allons emménager dans un nouvel appartement."
    }
  ],
  "opinions": [
    {
      "fr": "je pense que",
      "ph": "[zhuh pahnss kuh]",
      "en": "I think that",
      "ex": "Je pense que c'est une bonne idée."
    },
    {
      "fr": "je crois que",
      "ph": "[zhuh krwah kuh]",
      "en": "I believe that",
      "ex": "Je crois que le film va commencer bientôt."
    },
    {
      "fr": "à mon avis",
      "ph": "[ah mohn nah-VEE]",
      "en": "in my opinion",
      "ex": "À mon avis, ce restaurant est excellent."
    },
    {
      "fr": "je trouve que",
      "ph": "[zhuh troov kuh]",
      "en": "I find that",
      "ex": "Je trouve que ce livre est passionnant."
    },
    {
      "fr": "être d'accord",
      "ph": "[ET-ruh dah-KOR]",
      "en": "to agree",
      "ex": "Je suis d’accord avec toi."
    },
    {
      "fr": "ne pas être d'accord",
      "ph": "[nuh pah zet-ruh dah-KOR]",
      "en": "to disagree",
      "ex": "Il n’est pas d’accord avec cette décision."
    },
    {
      "fr": "avoir raison",
      "ph": "[ah-vwahr ray-ZOHN]",
      "en": "to be right",
      "ex": "Tu as raison, c’est une excellente solution."
    },
    {
      "fr": "avoir tort",
      "ph": "[ah-vwahr tor]",
      "en": "to be wrong",
      "ex": "Je pense qu’il a tort cette fois."
    },
    {
      "fr": "content(e)",
      "ph": "[kohn-TAHN]",
      "en": "happy/glad",
      "ex": "Elle est très contente de son nouveau travail."
    },
    {
      "fr": "triste",
      "ph": "[treest]",
      "en": "sad",
      "ex": "Il est triste depuis le départ de son ami."
    },
    {
      "fr": "inquiet / inquiète",
      "ph": "[in-KYAY]",
      "en": "worried",
      "ex": "Je suis inquiète pour son examen."
    },
    {
      "fr": "surpris(e)",
      "ph": "[sür-PREE]",
      "en": "surprised",
      "ex": "Nous étions surpris par cette nouvelle."
    },
    {
      "fr": "déçu(e)",
      "ph": "[day-SÜ]",
      "en": "disappointed",
      "ex": "Elle est déçue par le résultat."
    },
    {
      "fr": "fier / fière",
      "ph": "[fyair]",
      "en": "proud",
      "ex": "Il est fier de ses enfants."
    },
    {
      "fr": "j'aime bien",
      "ph": "[zhem byin]",
      "en": "I like",
      "ex": "J’aime bien ce genre de musique."
    },
    {
      "fr": "je préfère",
      "ph": "[zhuh pray-FAIR]",
      "en": "I prefer",
      "ex": "Je préfère le thé au café."
    },
    {
      "fr": "je déteste",
      "ph": "[zhuh day-TEST]",
      "en": "I hate",
      "ex": "Je déteste attendre longtemps."
    },
    {
      "fr": "franchement",
      "ph": "[frahn-shuh-MAHN]",
      "en": "frankly/honestly",
      "ex": "Franchement, je ne suis pas convaincu."
    },
    {
      "fr": "c'est vrai",
      "ph": "[say vray]",
      "en": "that's true",
      "ex": "C’est vrai, elle a beaucoup travaillé."
    },
    {
      "fr": "c'est faux",
      "ph": "[say foh]",
      "en": "that's false",
      "ex": "Non, c'est faux, ce n'est pas possible."
    },
    {
      "fr": "selon moi",
      "ph": "[suh-lohn mwah]",
      "en": "according to me",
      "ex": "Selon moi, il faut réserver à l'avance."
    },
    {
      "fr": "bien sûr",
      "ph": "[byin sür]",
      "en": "of course",
      "ex": "Bien sûr, je peux t’aider demain."
    },
    {
      "fr": "il me semble que",
      "ph": "[eel muh sahn-bluh kuh]",
      "en": "it seems to me that",
      "ex": "Il me semble que c'est une bonne idée."
    },
    {
      "fr": "ça dépend",
      "ph": "[sah day-PAHN]",
      "en": "it depends",
      "ex": "Ça dépend du temps qu'il fait demain."
    },
    {
      "fr": "peut-être",
      "ph": "[puh-TET-ruh]",
      "en": "maybe",
      "ex": "Peut-être qu'il a raison, après tout."
    },
    {
      "fr": "en fait",
      "ph": "[ahn fet]",
      "en": "in fact / actually",
      "ex": "En fait, je ne suis pas du tout d'accord."
    },
    {
      "fr": "par contre",
      "ph": "[par kohn-truh]",
      "en": "on the other hand",
      "ex": "J'aime le café, par contre je déteste le thé."
    },
    {
      "fr": "heureux / heureuse",
      "ph": "[uh-ruh / uh-ruhz]",
      "en": "happy",
      "ex": "Je suis heureux de te revoir enfin."
    },
    {
      "fr": "en colère",
      "ph": "[ahn koh-LAIR]",
      "en": "angry",
      "ex": "Il est en colère contre son collègue."
    },
    {
      "fr": "gêné(e)",
      "ph": "[zheh-NAY]",
      "en": "embarrassed",
      "ex": "Elle est gênée par cette question difficile."
    },
    {
      "fr": "soulagé(e)",
      "ph": "[soo-lah-ZHAY]",
      "en": "relieved",
      "ex": "Je suis soulagé d'avoir fini cet examen."
    },
    {
      "fr": "désolé(e)",
      "ph": "[day-zoh-LAY]",
      "en": "sorry",
      "ex": "Je suis désolé, j'ai complètement oublié."
    },
    {
      "fr": "c'est dommage",
      "ph": "[say doh-MAHZH]",
      "en": "it's a shame",
      "ex": "C'est dommage qu'il ne vienne pas ce soir."
    },
    {
      "fr": "avoir peur de",
      "ph": "[ah-vwahr puhr duh]",
      "en": "to be afraid of",
      "ex": "J'ai peur de parler devant tout le monde."
    },
    {
      "fr": "avoir envie de",
      "ph": "[ah-vwahr ahn-vee duh]",
      "en": "to feel like / want to",
      "ex": "J'ai envie de voyager cet été."
    },
    {
      "fr": "s'inquiéter",
      "ph": "[sahn-kyay-TAY]",
      "en": "to worry",
      "ex": "Ne t'inquiète pas, tout va bien se passer."
    },
    {
      "fr": "ça m'est égal",
      "ph": "[sah may tay-GAL]",
      "en": "I don't mind",
      "ex": "Ça m'est égal, choisis ce que tu veux."
    },
    {
      "fr": "au contraire",
      "ph": "[oh kohn-TRAIR]",
      "en": "on the contrary",
      "ex": "Au contraire, je trouve ça très intéressant."
    }
  ],
  "travel_b1": [
    {
      "fr": "un voyage",
      "ph": "[vwa-YAHZH]",
      "en": "a trip / a journey",
      "ex": "Nous avons fait un voyage inoubliable en Italie."
    },
    {
      "fr": "un séjour",
      "ph": "[say-ZHOOR]",
      "en": "a stay",
      "ex": "Notre séjour à Lisbonne a duré une semaine."
    },
    {
      "fr": "un imprévu",
      "ph": "[an-pray-VU]",
      "en": "an unexpected event",
      "ex": "Il y a eu un imprévu pendant le voyage."
    },
    {
      "fr": "dépayser",
      "ph": "[day-pay-ee-ZAY]",
      "en": "to give a refreshing change of scenery",
      "ex": "Ce pays m'a vraiment dépaysé."
    },
    {
      "fr": "le décalage horaire",
      "ph": "[day-ka-LAHZH oh-RAIR]",
      "en": "jet lag",
      "ex": "J'ai eu du mal à dormir à cause du décalage horaire."
    },
    {
      "fr": "un hébergement",
      "ph": "[ay-bair-zhuh-MAHN]",
      "en": "accommodation",
      "ex": "Nous avons réservé un hébergement bon marché."
    },
    {
      "fr": "une auberge de jeunesse",
      "ph": "[oh-BAIRZH duh zheu-NESS]",
      "en": "a youth hostel",
      "ex": "On a dormi dans une auberge de jeunesse."
    },
    {
      "fr": "un itinéraire",
      "ph": "[ee-tee-nay-RAIR]",
      "en": "an itinerary / route",
      "ex": "L'itinéraire passait par plusieurs villages pittoresques."
    },
    {
      "fr": "faire du camping",
      "ph": "[fair du kahn-PEENG]",
      "en": "to go camping",
      "ex": "Ils préfèrent faire du camping plutôt que dormir à l'hôtel."
    },
    {
      "fr": "un vol retardé",
      "ph": "[vol ruh-tar-DAY]",
      "en": "a delayed flight",
      "ex": "Notre vol a été retardé de trois heures."
    },
    {
      "fr": "rater",
      "ph": "[ra-TAY]",
      "en": "to miss (a train, a flight)",
      "ex": "J'ai raté ma correspondance à Paris."
    },
    {
      "fr": "un souvenir",
      "ph": "[soo-vuh-NEER]",
      "en": "a memory / a souvenir",
      "ex": "Je garde un excellent souvenir de ce voyage."
    },
    {
      "fr": "un guide touristique",
      "ph": "[geed too-ree-STEEK]",
      "en": "a tour guide / guidebook",
      "ex": "Nous avons acheté un guide touristique avant de partir."
    },
    {
      "fr": "se perdre",
      "ph": "[suh PAIRDR]",
      "en": "to get lost",
      "ex": "Nous nous sommes perdus dans la vieille ville."
    },
    {
      "fr": "profiter de",
      "ph": "[pro-fee-TAY duh]",
      "en": "to make the most of",
      "ex": "Il faut profiter de chaque instant du voyage."
    },
    {
      "fr": "une randonnée",
      "ph": "[rahn-do-NAY]",
      "en": "a hike",
      "ex": "On a fait une randonnée magnifique dans les Alpes."
    },
    {
      "fr": "un paysage",
      "ph": "[pay-ee-ZAHZH]",
      "en": "a landscape",
      "ex": "Le paysage était à couper le souffle."
    },
    {
      "fr": "inoubliable",
      "ph": "[ee-noo-blee-AHBL]",
      "en": "unforgettable",
      "ex": "C'était un voyage inoubliable."
    },
    {
      "fr": "dépenser",
      "ph": "[day-pahn-SAY]",
      "en": "to spend (money)",
      "ex": "Nous avons trop dépensé pendant les vacances."
    },
    {
      "fr": "une expérience",
      "ph": "[ex-pay-ree-AHNS]",
      "en": "an experience",
      "ex": "Vivre à l'étranger a été une expérience enrichissante."
    },
    {
      "fr": "à l'étranger",
      "ph": "[ah lay-trahn-ZHAY]",
      "en": "abroad",
      "ex": "Elle a étudié un an à l'étranger."
    },
    {
      "fr": "annuler",
      "ph": "[a-nu-LAY]",
      "en": "to cancel",
      "ex": "Nous avons dû annuler notre réservation à la dernière minute."
    },
    {
      "fr": "réserver",
      "ph": "[ray-zair-VAY]",
      "en": "to book / to reserve",
      "ex": "J'ai réservé une chambre d'hôtel pour trois nuits."
    },
    {
      "fr": "une réservation",
      "ph": "[ray-zair-va-SYON]",
      "en": "a booking / a reservation",
      "ex": "Ma réservation a été confirmée par e-mail."
    },
    {
      "fr": "un billet aller-retour",
      "ph": "[bee-YEH ah-lay-ruh-TOOR]",
      "en": "a round-trip ticket",
      "ex": "J'ai acheté un billet aller-retour pour Marseille."
    },
    {
      "fr": "une correspondance",
      "ph": "[kaw-res-pon-DAHNS]",
      "en": "a connection (train/flight)",
      "ex": "Nous avons raté notre correspondance à Lyon."
    },
    {
      "fr": "le décollage",
      "ph": "[day-kaw-LAHZH]",
      "en": "takeoff",
      "ex": "Le décollage de l'avion a été retardé à cause de la pluie."
    },
    {
      "fr": "l'atterrissage",
      "ph": "[ah-teh-ree-SAHZH]",
      "en": "landing",
      "ex": "L'atterrissage s'est bien passé malgré le vent."
    },
    {
      "fr": "embarquer",
      "ph": "[ahm-bar-KAY]",
      "en": "to board",
      "ex": "Nous devons embarquer dans vingt minutes."
    },
    {
      "fr": "une escale",
      "ph": "[es-KAHL]",
      "en": "a stopover",
      "ex": "Notre vol avait une escale de deux heures à Madrid."
    },
    {
      "fr": "la douane",
      "ph": "[DWAHN]",
      "en": "customs",
      "ex": "Il a fallu attendre longtemps à la douane."
    },
    {
      "fr": "un visa",
      "ph": "[vee-ZAH]",
      "en": "a visa",
      "ex": "Il faut obtenir un visa avant de voyager dans ce pays."
    },
    {
      "fr": "faire ses valises",
      "ph": "[fair say va-LEEZ]",
      "en": "to pack one's bags",
      "ex": "Je fais toujours mes valises la veille du départ."
    },
    {
      "fr": "un office de tourisme",
      "ph": "[aw-FEES duh too-REEZM]",
      "en": "a tourist information office",
      "ex": "Nous sommes passés à l'office de tourisme pour demander un plan de la ville."
    },
    {
      "fr": "une agence de voyages",
      "ph": "[ah-ZHAHNS duh vwa-YAHZH]",
      "en": "a travel agency",
      "ex": "Elle a réservé son voyage dans une agence de voyages."
    },
    {
      "fr": "louer une voiture",
      "ph": "[loo-AY oon vwa-TEWR]",
      "en": "to rent a car",
      "ex": "Nous avons loué une voiture pour visiter la région."
    },
    {
      "fr": "un circuit touristique",
      "ph": "[seer-KWEE too-rees-TEEK]",
      "en": "a guided tour / circuit",
      "ex": "Nous avons suivi un circuit touristique dans le vieux quartier."
    },
    {
      "fr": "s'orienter",
      "ph": "[saw-ryan-TAY]",
      "en": "to find one's bearings",
      "ex": "Sans carte, il est difficile de s'orienter dans une ville inconnue."
    },
    {
      "fr": "un voyageur / une voyageuse",
      "ph": "[vwa-ya-ZHUR / vwa-ya-ZHUHZ]",
      "en": "a traveler",
      "ex": "Les voyageurs attendaient patiemment l'embarquement."
    },
    {
      "fr": "une carte postale",
      "ph": "[kart paws-TAHL]",
      "en": "a postcard",
      "ex": "J'ai envoyé une carte postale à mes grands-parents depuis Nice."
    }
  ],
  "environment": [
    {
      "fr": "l'environnement",
      "ph": "[lahn-vee-ron-MAHN]",
      "en": "the environment",
      "ex": "Il faut protéger l'environnement."
    },
    {
      "fr": "le réchauffement climatique",
      "ph": "[ray-shoh-fmahn klee-ma-TEEK]",
      "en": "global warming",
      "ex": "Le réchauffement climatique inquiète les scientifiques."
    },
    {
      "fr": "polluer",
      "ph": "[po-lway]",
      "en": "to pollute",
      "ex": "Les usines polluent la rivière voisine."
    },
    {
      "fr": "la pollution",
      "ph": "[po-lu-see-OHN]",
      "en": "pollution",
      "ex": "La pollution de l'air augmente en ville."
    },
    {
      "fr": "recycler",
      "ph": "[ruh-see-klay]",
      "en": "to recycle",
      "ex": "Nous recyclons le verre et le papier."
    },
    {
      "fr": "le recyclage",
      "ph": "[ruh-see-KLAHZH]",
      "en": "recycling",
      "ex": "Le recyclage est obligatoire dans notre quartier."
    },
    {
      "fr": "gaspiller",
      "ph": "[gas-pee-YAY]",
      "en": "to waste",
      "ex": "Il ne faut pas gaspiller l'eau potable."
    },
    {
      "fr": "une énergie renouvelable",
      "ph": "[ay-nair-ZHEE ruh-noo-vuh-LAHBL]",
      "en": "renewable energy",
      "ex": "Le pays investit dans les énergies renouvelables."
    },
    {
      "fr": "une espèce menacée",
      "ph": "[es-PESS muh-na-SAY]",
      "en": "an endangered species",
      "ex": "Le panda géant est une espèce menacée."
    },
    {
      "fr": "la déforestation",
      "ph": "[day-fo-res-ta-see-OHN]",
      "en": "deforestation",
      "ex": "La déforestation détruit les habitats naturels."
    },
    {
      "fr": "un déchet",
      "ph": "[day-SHAY]",
      "en": "a piece of waste / rubbish",
      "ex": "Nous produisons trop de déchets plastiques."
    },
    {
      "fr": "réduire",
      "ph": "[ray-DWEER]",
      "en": "to reduce",
      "ex": "Il faut réduire notre consommation d'énergie."
    },
    {
      "fr": "durable",
      "ph": "[du-RAHBL]",
      "en": "sustainable",
      "ex": "Le développement durable est essentiel pour l'avenir."
    },
    {
      "fr": "l'effet de serre",
      "ph": "[lay-FEH duh SAIR]",
      "en": "the greenhouse effect",
      "ex": "Le CO2 aggrave l'effet de serre."
    },
    {
      "fr": "une catastrophe naturelle",
      "ph": "[ka-ta-STROF na-tu-RELL]",
      "en": "a natural disaster",
      "ex": "Les inondations sont une catastrophe naturelle fréquente."
    },
    {
      "fr": "protéger",
      "ph": "[pro-tay-ZHAY]",
      "en": "to protect",
      "ex": "Nous devons protéger la planète pour les générations futures."
    },
    {
      "fr": "un emballage",
      "ph": "[ahn-ba-LAHZH]",
      "en": "packaging",
      "ex": "Il y a trop d'emballages en plastique dans les magasins."
    },
    {
      "fr": "sensibiliser",
      "ph": "[sahn-see-bee-lee-ZAY]",
      "en": "to raise awareness",
      "ex": "Cette campagne sensibilise le public à l'écologie."
    },
    {
      "fr": "l'avenir de la planète",
      "ph": "[la-vuh-NEER duh la pla-NET]",
      "en": "the future of the planet",
      "ex": "L'avenir de la planète nous concerne tous."
    },
    {
      "fr": "selon moi",
      "ph": "[suh-LOHN mwa]",
      "en": "in my opinion",
      "ex": "Selon moi, chacun doit agir pour l'environnement."
    },
    {
      "fr": "il est essentiel que",
      "ph": "[eel ay tay-sahn-see-EL kuh]",
      "en": "it is essential that",
      "ex": "Il est essentiel que nous changions nos habitudes."
    },
    {
      "fr": "le changement climatique",
      "ph": "[shahnzh-mahn klee-ma-TEEK]",
      "en": "climate change",
      "ex": "Le changement climatique inquiète de plus en plus les scientifiques."
    },
    {
      "fr": "les gaz à effet de serre",
      "ph": "[gaz ah eh-FEH duh SEHR]",
      "en": "greenhouse gases",
      "ex": "Les voitures produisent beaucoup de gaz à effet de serre."
    },
    {
      "fr": "l'empreinte carbone",
      "ph": "[ahm-PRENT kar-BAWN]",
      "en": "carbon footprint",
      "ex": "Voyager en avion augmente notre empreinte carbone."
    },
    {
      "fr": "le tri sélectif",
      "ph": "[tree say-lek-TEEF]",
      "en": "waste sorting",
      "ex": "Dans notre immeuble, le tri sélectif est obligatoire."
    },
    {
      "fr": "une ressource naturelle",
      "ph": "[ruh-SOORS na-tew-REL]",
      "en": "a natural resource",
      "ex": "L'eau est une ressource naturelle précieuse."
    },
    {
      "fr": "l'écologie",
      "ph": "[ay-kaw-law-ZHEE]",
      "en": "ecology",
      "ex": "Elle étudie l'écologie à l'université."
    },
    {
      "fr": "écologique",
      "ph": "[ay-kaw-law-ZHEEK]",
      "en": "eco-friendly / ecological",
      "ex": "Nous avons choisi des produits écologiques pour la maison."
    },
    {
      "fr": "la biodiversité",
      "ph": "[byaw-dee-vair-see-TAY]",
      "en": "biodiversity",
      "ex": "La déforestation menace la biodiversité de la forêt amazonienne."
    },
    {
      "fr": "un écosystème",
      "ph": "[ay-kaw-sees-TEHM]",
      "en": "an ecosystem",
      "ex": "Chaque écosystème abrite des espèces uniques."
    },
    {
      "fr": "la sécheresse",
      "ph": "[say-shuh-RES]",
      "en": "drought",
      "ex": "La sécheresse a détruit une grande partie des récoltes cet été."
    },
    {
      "fr": "la fonte des glaces",
      "ph": "[font day GLAHS]",
      "en": "the melting of ice",
      "ex": "La fonte des glaces fait monter le niveau des océans."
    },
    {
      "fr": "le niveau de la mer",
      "ph": "[nee-VOH duh la MAIR]",
      "en": "sea level",
      "ex": "Le niveau de la mer augmente chaque année."
    },
    {
      "fr": "une inondation",
      "ph": "[ee-non-da-SYON]",
      "en": "a flood",
      "ex": "Les fortes pluies ont provoqué une inondation dans le village."
    },
    {
      "fr": "économiser l'eau/l'énergie",
      "ph": "[ay-kaw-naw-mee-ZAY loh / lay-nair-ZHEE]",
      "en": "to save water/energy",
      "ex": "Il est important d'économiser l'eau à la maison."
    },
    {
      "fr": "les énergies fossiles",
      "ph": "[lay zay-nair-ZHEE faw-SEEL]",
      "en": "fossil fuels",
      "ex": "Nous devons réduire notre dépendance aux énergies fossiles."
    },
    {
      "fr": "le covoiturage",
      "ph": "[kaw-vwa-tew-RAHZH]",
      "en": "carpooling",
      "ex": "Le covoiturage permet de réduire la pollution en ville."
    },
    {
      "fr": "les transports en commun",
      "ph": "[trahns-POR ahn kaw-MUHN]",
      "en": "public transport",
      "ex": "Je préfère prendre les transports en commun plutôt que la voiture."
    },
    {
      "fr": "un geste écologique",
      "ph": "[zhest ay-kaw-law-ZHEEK]",
      "en": "an eco-friendly action",
      "ex": "Éteindre les lumières est un petit geste écologique."
    }
  ],
  "media": [
    {
      "fr": "les actualités",
      "ph": "[lay-zak-tu-a-lee-TAY]",
      "en": "the news",
      "ex": "Je regarde les actualités tous les soirs."
    },
    {
      "fr": "une chaîne",
      "ph": "[SHEN]",
      "en": "a channel",
      "ex": "Cette chaîne diffuse des documentaires intéressants."
    },
    {
      "fr": "un réseau social",
      "ph": "[ray-ZOH so-see-AL]",
      "en": "a social network",
      "ex": "Les jeunes passent des heures sur les réseaux sociaux."
    },
    {
      "fr": "partager",
      "ph": "[par-ta-ZHAY]",
      "en": "to share",
      "ex": "Elle partage des photos de ses voyages en ligne."
    },
    {
      "fr": "télécharger",
      "ph": "[tay-lay-shar-ZHAY]",
      "en": "to download",
      "ex": "J'ai téléchargé une nouvelle application hier soir."
    },
    {
      "fr": "un abonnement",
      "ph": "[a-bon-MAHN]",
      "en": "a subscription",
      "ex": "J'ai pris un abonnement à ce magazine."
    },
    {
      "fr": "s'informer",
      "ph": "[san-for-MAY]",
      "en": "to keep oneself informed",
      "ex": "Il est important de s'informer avant de voter."
    },
    {
      "fr": "une source fiable",
      "ph": "[SOORS fee-AHBL]",
      "en": "a reliable source",
      "ex": "Il faut vérifier si la source est fiable."
    },
    {
      "fr": "une fausse nouvelle",
      "ph": "[FOHSS noo-VEL]",
      "en": "a piece of fake news",
      "ex": "Les fausses nouvelles se répandent vite en ligne."
    },
    {
      "fr": "la vie privée",
      "ph": "[vee pree-VAY]",
      "en": "privacy",
      "ex": "Les réseaux sociaux menacent parfois la vie privée."
    },
    {
      "fr": "un portable",
      "ph": "[por-TAHBL]",
      "en": "a mobile phone",
      "ex": "Je ne peux plus me passer de mon portable."
    },
    {
      "fr": "naviguer sur internet",
      "ph": "[na-vee-GAY sur an-tair-NET]",
      "en": "to browse the internet",
      "ex": "Je navigue sur internet pendant des heures le soir."
    },
    {
      "fr": "un(e) influenceur/-euse",
      "ph": "[an-flu-ahn-SEUR]",
      "en": "an influencer",
      "ex": "Cette influenceuse a des millions d'abonnés."
    },
    {
      "fr": "commenter",
      "ph": "[ko-mahn-TAY]",
      "en": "to comment",
      "ex": "Les internautes commentent chaque publication."
    },
    {
      "fr": "une publicité",
      "ph": "[pu-blee-see-TAY]",
      "en": "an advertisement",
      "ex": "Il y a trop de publicités sur ce site."
    },
    {
      "fr": "un journal en ligne",
      "ph": "[zhoor-NAL ahn LEENYUH]",
      "en": "an online newspaper",
      "ex": "Je lis un journal en ligne tous les matins."
    },
    {
      "fr": "la désinformation",
      "ph": "[day-zan-for-ma-see-OHN]",
      "en": "misinformation",
      "ex": "La désinformation circule rapidement sur internet."
    },
    {
      "fr": "rester connecté(e)",
      "ph": "[res-TAY ko-nek-TAY]",
      "en": "to stay connected",
      "ex": "Les jeunes veulent rester connectés en permanence."
    },
    {
      "fr": "dépendre de",
      "ph": "[day-PAHNDR duh]",
      "en": "to depend on",
      "ex": "Beaucoup de gens dépendent de leur téléphone."
    },
    {
      "fr": "un article",
      "ph": "[ar-TEEKL]",
      "en": "an article",
      "ex": "J'ai lu un article intéressant sur ce sujet."
    },
    {
      "fr": "quotidiennement",
      "ph": "[ko-tee-dee-en-MAHN]",
      "en": "daily",
      "ex": "Je consulte les actualités quotidiennement."
    },
    {
      "fr": "les médias",
      "ph": "[may-DYAH]",
      "en": "the media",
      "ex": "Les médias ont beaucoup parlé de cet événement."
    },
    {
      "fr": "la presse écrite",
      "ph": "[pres ay-KREET]",
      "en": "print press",
      "ex": "La presse écrite perd des lecteurs face à internet."
    },
    {
      "fr": "un(e) journaliste",
      "ph": "[zhoor-na-LEEST]",
      "en": "a journalist",
      "ex": "Cette journaliste travaille pour une grande chaîne de télévision."
    },
    {
      "fr": "une émission",
      "ph": "[ay-mee-SYON]",
      "en": "a TV/radio program",
      "ex": "J'ai regardé une émission intéressante sur les animaux hier soir."
    },
    {
      "fr": "la télé-réalité",
      "ph": "[tay-lay ray-ah-lee-TAY]",
      "en": "reality TV",
      "ex": "Je ne regarde jamais la télé-réalité, ça ne m'intéresse pas."
    },
    {
      "fr": "un podcast",
      "ph": "[paw-KAST]",
      "en": "a podcast",
      "ex": "J'écoute un podcast sur l'histoire pendant mes trajets."
    },
    {
      "fr": "diffuser",
      "ph": "[dee-few-ZAY]",
      "en": "to broadcast",
      "ex": "La chaîne va diffuser le match en direct ce soir."
    },
    {
      "fr": "en direct",
      "ph": "[ahn dee-REKT]",
      "en": "live",
      "ex": "L'interview a été diffusée en direct."
    },
    {
      "fr": "un scandale médiatique",
      "ph": "[skahn-DAHL may-dya-TEEK]",
      "en": "a media scandal",
      "ex": "Ce scandale médiatique a fait la une de tous les journaux."
    },
    {
      "fr": "la liberté de la presse",
      "ph": "[lee-bair-TAY duh la PRES]",
      "en": "freedom of the press",
      "ex": "La liberté de la presse est essentielle dans une démocratie."
    },
    {
      "fr": "une publication",
      "ph": "[pew-blee-ka-SYON]",
      "en": "a post / a publication",
      "ex": "Sa dernière publication a reçu des centaines de commentaires."
    },
    {
      "fr": "mettre à jour",
      "ph": "[MET-truh ah ZHOOR]",
      "en": "to update",
      "ex": "N'oublie pas de mettre à jour l'application."
    },
    {
      "fr": "un compte",
      "ph": "[kawnt]",
      "en": "an account",
      "ex": "Elle a créé un compte pour partager ses photos de voyage."
    },
    {
      "fr": "un fil d'actualité",
      "ph": "[feel dak-tew-a-lee-TAY]",
      "en": "a news feed",
      "ex": "Je fais défiler mon fil d'actualité tous les matins."
    },
    {
      "fr": "aimer une publication",
      "ph": "[eh-MAY oon pew-blee-ka-SYON]",
      "en": "to like a post",
      "ex": "Il a aimé toutes mes publications récentes."
    },
    {
      "fr": "surfer sur le web",
      "ph": "[SUR-fay sewr luh WEB]",
      "en": "to surf the web",
      "ex": "Je passe trop de temps à surfer sur le web le soir."
    },
    {
      "fr": "un moteur de recherche",
      "ph": "[maw-TUR duh ruh-SHERSH]",
      "en": "a search engine",
      "ex": "J'ai utilisé un moteur de recherche pour trouver cette information."
    },
    {
      "fr": "la couverture médiatique",
      "ph": "[koo-vair-TEWR may-dya-TEEK]",
      "en": "media coverage",
      "ex": "La couverture médiatique de l'élection a été très intense."
    }
  ],
  "education": [
    {
      "fr": "le parcours scolaire",
      "ph": "[par-KOOR sko-LAIR]",
      "en": "the school / academic path",
      "ex": "Son parcours scolaire a été brillant."
    },
    {
      "fr": "réussir un examen",
      "ph": "[ray-yoo-SEER an eg-za-MAHN]",
      "en": "to pass an exam",
      "ex": "J'ai enfin réussi mon examen de français."
    },
    {
      "fr": "échouer",
      "ph": "[ay-shoo-AY]",
      "en": "to fail",
      "ex": "Il a échoué à son premier essai."
    },
    {
      "fr": "redoubler",
      "ph": "[ruh-doo-BLAY]",
      "en": "to repeat a grade",
      "ex": "Elle a dû redoubler sa classe de seconde."
    },
    {
      "fr": "un diplôme",
      "ph": "[dee-PLOHM]",
      "en": "a diploma / degree",
      "ex": "Il a obtenu son diplôme l'année dernière."
    },
    {
      "fr": "la formation",
      "ph": "[for-ma-see-OHN]",
      "en": "training",
      "ex": "Cette formation dure six mois."
    },
    {
      "fr": "poursuivre ses études",
      "ph": "[poor-SWEEVR say zay-TUD]",
      "en": "to continue one's studies",
      "ex": "Elle poursuit ses études à l'université."
    },
    {
      "fr": "une bourse",
      "ph": "[BOORS]",
      "en": "a scholarship",
      "ex": "Il a reçu une bourse pour étudier à l'étranger."
    },
    {
      "fr": "un stage",
      "ph": "[STAHZH]",
      "en": "an internship",
      "ex": "J'ai fait un stage dans une entreprise française."
    },
    {
      "fr": "s'inscrire à",
      "ph": "[san-skreer ah]",
      "en": "to enrol in",
      "ex": "Je me suis inscrit à un cours du soir."
    },
    {
      "fr": "un objectif",
      "ph": "[ob-zhek-TEEF]",
      "en": "a goal",
      "ex": "Mon objectif est de parler couramment le français."
    },
    {
      "fr": "approfondir",
      "ph": "[a-pro-fon-DEER]",
      "en": "to deepen (knowledge)",
      "ex": "Ce cours permet d'approfondir ses connaissances."
    },
    {
      "fr": "la note",
      "ph": "[NOT]",
      "en": "the grade / mark",
      "ex": "J'ai eu une bonne note à mon dernier devoir."
    },
    {
      "fr": "rendre un devoir",
      "ph": "[RAHNDR an duh-VWAR]",
      "en": "to hand in an assignment",
      "ex": "Je dois rendre ce devoir avant vendredi."
    },
    {
      "fr": "exigeant(e)",
      "ph": "[eg-zee-ZHAHN]",
      "en": "demanding",
      "ex": "Ce professeur est très exigeant."
    },
    {
      "fr": "acquérir des compétences",
      "ph": "[a-kay-REER day kom-pay-TAHNS]",
      "en": "to acquire skills",
      "ex": "Ce stage m'a permis d'acquérir des compétences utiles."
    },
    {
      "fr": "l'enseignement supérieur",
      "ph": "[ahn-sen-yuh-MAHN su-pay-ree-EUR]",
      "en": "higher education",
      "ex": "L'enseignement supérieur est gratuit dans certains pays."
    },
    {
      "fr": "échanger des idées",
      "ph": "[ay-shahn-ZHAY day zee-DAY]",
      "en": "to exchange ideas",
      "ex": "Nous aimons échanger des idées en classe."
    },
    {
      "fr": "apprendre par cœur",
      "ph": "[a-PRAHNDR par KUR]",
      "en": "to learn by heart",
      "ex": "Il faut apprendre ce poème par cœur."
    },
    {
      "fr": "un échange universitaire",
      "ph": "[ay-SHAHNZH u-nee-vair-see-TAIR]",
      "en": "a university exchange",
      "ex": "Elle a fait un échange universitaire au Canada."
    },
    {
      "fr": "persévérer",
      "ph": "[pair-say-vay-RAY]",
      "en": "to persevere",
      "ex": "Il faut persévérer pour atteindre ses objectifs."
    },
    {
      "fr": "un établissement scolaire",
      "ph": "[ay-ta-bliss-mahn skaw-LAIR]",
      "en": "a school / an educational institution",
      "ex": "Cet établissement scolaire accueille des élèves de toute la région."
    },
    {
      "fr": "une matière",
      "ph": "[ma-TYAIR]",
      "en": "a school subject",
      "ex": "Les mathématiques sont ma matière préférée."
    },
    {
      "fr": "un emploi du temps",
      "ph": "[ahm-plwa dew TAHN]",
      "en": "a timetable / a schedule",
      "ex": "Mon emploi du temps est très chargé ce semestre."
    },
    {
      "fr": "assister à un cours",
      "ph": "[ah-sees-TAY ah uhn KOOR]",
      "en": "to attend a class",
      "ex": "Elle assiste à tous ses cours, même le vendredi après-midi."
    },
    {
      "fr": "un cursus",
      "ph": "[kur-SEWS]",
      "en": "a course of study / curriculum",
      "ex": "Il a choisi un cursus scientifique après le lycée."
    },
    {
      "fr": "une filière",
      "ph": "[fee-LYAIR]",
      "en": "an academic track / field of study",
      "ex": "Cette filière prépare les étudiants aux métiers de l'ingénierie."
    },
    {
      "fr": "un(e) camarade de classe",
      "ph": "[ka-ma-RAD duh KLAHS]",
      "en": "a classmate",
      "ex": "Mon camarade de classe m'a aidé à réviser pour l'examen."
    },
    {
      "fr": "faire des recherches",
      "ph": "[fair day ruh-SHERSH]",
      "en": "to do research",
      "ex": "Nous devons faire des recherches pour notre exposé."
    },
    {
      "fr": "présenter un exposé",
      "ph": "[pray-zahn-TAY uhn ek-spaw-ZAY]",
      "en": "to give a presentation",
      "ex": "Demain, je dois présenter un exposé sur la Révolution française."
    },
    {
      "fr": "participer en classe",
      "ph": "[par-tee-see-PAY ahn KLAHS]",
      "en": "to participate in class",
      "ex": "Il participe toujours en classe, même quand c'est difficile."
    },
    {
      "fr": "un contrôle",
      "ph": "[kawn-TROHL]",
      "en": "a test / a quiz",
      "ex": "Nous avons un contrôle de grammaire vendredi prochain."
    },
    {
      "fr": "corriger",
      "ph": "[kaw-ree-ZHAY]",
      "en": "to correct / to grade",
      "ex": "Le professeur a mis deux semaines à corriger nos copies."
    },
    {
      "fr": "un professeur particulier",
      "ph": "[praw-fes-UR par-tee-kew-LYAY]",
      "en": "a private tutor",
      "ex": "Ses parents lui ont trouvé un professeur particulier en maths."
    },
    {
      "fr": "les frais de scolarité",
      "ph": "[fray duh skaw-la-ree-TAY]",
      "en": "tuition fees",
      "ex": "Les frais de scolarité ont beaucoup augmenté cette année."
    },
    {
      "fr": "passer en classe supérieure",
      "ph": "[pah-SAY ahn klahs sew-pay-RYUR]",
      "en": "to move up to the next grade",
      "ex": "Il a travaillé dur pour passer en classe supérieure."
    },
    {
      "fr": "l'orientation professionnelle",
      "ph": "[aw-ryan-ta-SYON praw-fes-yaw-NEL]",
      "en": "career guidance",
      "ex": "Le lycée propose des séances d'orientation professionnelle."
    },
    {
      "fr": "développer son esprit critique",
      "ph": "[dayv-law-PAY sawn es-PREE kree-TEEK]",
      "en": "to develop critical thinking",
      "ex": "L'université nous encourage à développer notre esprit critique."
    },
    {
      "fr": "un débouché professionnel",
      "ph": "[day-boo-SHAY praw-fes-yaw-NEL]",
      "en": "a career opportunity",
      "ex": "Cette formation offre de nombreux débouchés professionnels."
    }
  ],
  "relationships": [
    {
      "fr": "une dispute",
      "ph": "[dee-SPUT]",
      "en": "an argument",
      "ex": "Ils ont eu une dispute à propos de l'argent."
    },
    {
      "fr": "se disputer",
      "ph": "[suh dee-spu-TAY]",
      "en": "to argue",
      "ex": "Mes parents se disputent rarement."
    },
    {
      "fr": "se réconcilier",
      "ph": "[suh ray-kon-see-lee-AY]",
      "en": "to make up / reconcile",
      "ex": "Ils se sont réconciliés après la dispute."
    },
    {
      "fr": "un malentendu",
      "ph": "[ma-lahn-tahn-DU]",
      "en": "a misunderstanding",
      "ex": "C'était juste un malentendu entre nous."
    },
    {
      "fr": "avouer",
      "ph": "[a-voo-AY]",
      "en": "to admit / confess",
      "ex": "Il a avoué qu'il avait tort."
    },
    {
      "fr": "pardonner",
      "ph": "[par-do-NAY]",
      "en": "to forgive",
      "ex": "Je lui ai pardonné son erreur."
    },
    {
      "fr": "faire confiance à",
      "ph": "[fair kon-fee-AHNS ah]",
      "en": "to trust",
      "ex": "Je fais confiance à mes amis proches."
    },
    {
      "fr": "blesser",
      "ph": "[ble-SAY]",
      "en": "to hurt (emotionally)",
      "ex": "Ses paroles m'ont beaucoup blessé."
    },
    {
      "fr": "se sentir trahi(e)",
      "ph": "[suh sahn-TEER tra-EE]",
      "en": "to feel betrayed",
      "ex": "Elle s'est sentie trahie par son ami."
    },
    {
      "fr": "entretenir une relation",
      "ph": "[ahn-truh-tuh-NEER un ruh-la-see-OHN]",
      "en": "to maintain a relationship",
      "ex": "Il faut du temps pour entretenir une relation."
    },
    {
      "fr": "rompre",
      "ph": "[ROHMPR]",
      "en": "to break up",
      "ex": "Ils ont rompu après trois ans ensemble."
    },
    {
      "fr": "exprimer ses sentiments",
      "ph": "[ex-pree-MAY say sahn-tee-MAHN]",
      "en": "to express one's feelings",
      "ex": "Il est difficile d'exprimer ses sentiments."
    },
    {
      "fr": "un reproche",
      "ph": "[ruh-PROSH]",
      "en": "a reproach",
      "ex": "Elle m'a fait des reproches injustes."
    },
    {
      "fr": "tenir compte de",
      "ph": "[tuh-NEER KOHNT duh]",
      "en": "to take into account",
      "ex": "Il faut tenir compte de son avis."
    },
    {
      "fr": "se plaindre de",
      "ph": "[suh PLANDR duh]",
      "en": "to complain about",
      "ex": "Il se plaint souvent de son travail."
    },
    {
      "fr": "compréhensif / compréhensive",
      "ph": "[kohm-pray-ahn-SEEF]",
      "en": "understanding (adj.)",
      "ex": "Mon partenaire est très compréhensif."
    },
    {
      "fr": "se soutenir",
      "ph": "[suh soo-tuh-NEER]",
      "en": "to support each other",
      "ex": "Dans un couple, il faut se soutenir."
    },
    {
      "fr": "un conflit",
      "ph": "[kohn-FLEE]",
      "en": "a conflict",
      "ex": "Ce conflit dure depuis des mois."
    },
    {
      "fr": "régler un problème",
      "ph": "[ray-glay an pro-BLEM]",
      "en": "to resolve a problem",
      "ex": "Nous avons réglé le problème calmement."
    },
    {
      "fr": "si j'étais toi",
      "ph": "[see zhay-TAY twa]",
      "en": "if I were you",
      "ex": "Si j'étais toi, je lui parlerais franchement."
    },
    {
      "fr": "avoir tort / raison",
      "ph": "[av-WAHR TOR / ray-ZOHN]",
      "en": "to be wrong / right",
      "ex": "Je pense que tu as raison."
    },
    {
      "fr": "une amitié",
      "ph": "[ah-mee-TYAY]",
      "en": "a friendship",
      "ex": "Nous avons une amitié qui dure depuis vingt ans."
    },
    {
      "fr": "un(e) proche",
      "ph": "[prawsh]",
      "en": "a close one / a loved one",
      "ex": "J'ai perdu un proche l'année dernière."
    },
    {
      "fr": "le respect mutuel",
      "ph": "[res-PEH mew-tew-EL]",
      "en": "mutual respect",
      "ex": "Une relation solide repose sur le respect mutuel."
    },
    {
      "fr": "s'entendre bien avec",
      "ph": "[sahn-TAHN-druh byen ah-VEK]",
      "en": "to get along well with",
      "ex": "Je m'entends très bien avec mes collègues."
    },
    {
      "fr": "tomber amoureux/amoureuse",
      "ph": "[tawn-BAY ah-moo-RUH / ah-moo-RUHZ]",
      "en": "to fall in love",
      "ex": "Ils sont tombés amoureux dès leur première rencontre."
    },
    {
      "fr": "une relation durable",
      "ph": "[ruh-la-SYON dew-RAH-bluh]",
      "en": "a lasting relationship",
      "ex": "Ils veulent construire une relation durable et solide."
    },
    {
      "fr": "s'engager",
      "ph": "[sahn-ga-ZHAY]",
      "en": "to commit",
      "ex": "Elle hésite à s'engager dans une relation sérieuse."
    },
    {
      "fr": "un couple",
      "ph": "[koo-pluh]",
      "en": "a couple",
      "ex": "Ce couple s'est marié après cinq ans de vie commune."
    },
    {
      "fr": "être fidèle",
      "ph": "[ET-ruh fee-DEL]",
      "en": "to be faithful",
      "ex": "Pour lui, être fidèle est essentiel dans un couple."
    },
    {
      "fr": "tromper",
      "ph": "[trawm-PAY]",
      "en": "to cheat on (someone)",
      "ex": "Elle ne lui a jamais pardonné de l'avoir trompée."
    },
    {
      "fr": "jaloux/jalouse",
      "ph": "[zha-LOO / zha-LOOZ]",
      "en": "jealous",
      "ex": "Il devient jaloux dès qu'elle parle à d'autres personnes."
    },
    {
      "fr": "la jalousie",
      "ph": "[zha-loo-ZEE]",
      "en": "jealousy",
      "ex": "La jalousie peut détruire une relation."
    },
    {
      "fr": "manquer à quelqu'un",
      "ph": "[mahn-KAY ah kel-KUHN]",
      "en": "to be missed by someone",
      "ex": "Tu me manques énormément depuis ton départ."
    },
    {
      "fr": "se rapprocher de",
      "ph": "[suh ra-praw-SHAY duh]",
      "en": "to grow closer to",
      "ex": "Depuis cet incident, nous nous sommes rapprochés."
    },
    {
      "fr": "s'éloigner de",
      "ph": "[say-lwan-YAY duh]",
      "en": "to grow apart from",
      "ex": "Ils se sont éloignés l'un de l'autre au fil des années."
    },
    {
      "fr": "partager des valeurs",
      "ph": "[par-ta-ZHAY day va-LUR]",
      "en": "to share values",
      "ex": "Nous formons un bon couple parce que nous partageons les mêmes valeurs."
    },
    {
      "fr": "compter sur quelqu'un",
      "ph": "[kawn-TAY sewr kel-KUHN]",
      "en": "to count on someone",
      "ex": "Je sais que je peux compter sur toi en cas de problème."
    },
    {
      "fr": "garder le contact",
      "ph": "[gar-DAY luh kawn-TAKT]",
      "en": "to keep in touch",
      "ex": "Même après le lycée, nous avons gardé le contact."
    }
  ],
  "culture": [
    {
      "fr": "un chef-d'œuvre",
      "ph": "[shef-DUVR]",
      "en": "a masterpiece",
      "ex": "Ce film est un véritable chef-d'œuvre."
    },
    {
      "fr": "un metteur en scène",
      "ph": "[me-TEUR ahn SEN]",
      "en": "a director",
      "ex": "Ce metteur en scène est connu pour ses comédies."
    },
    {
      "fr": "un(e) réalisateur/-trice",
      "ph": "[ray-a-lee-za-TEUR]",
      "en": "a film director",
      "ex": "La réalisatrice a reçu plusieurs prix."
    },
    {
      "fr": "un roman",
      "ph": "[ro-MAHN]",
      "en": "a novel",
      "ex": "J'ai lu un roman passionnant cet été."
    },
    {
      "fr": "une intrigue",
      "ph": "[an-TREEG]",
      "en": "a plot",
      "ex": "L'intrigue de ce roman est complexe."
    },
    {
      "fr": "un personnage principal",
      "ph": "[pair-so-NAHZH pran-see-PAL]",
      "en": "a main character",
      "ex": "Le personnage principal est très attachant."
    },
    {
      "fr": "bouleversant(e)",
      "ph": "[bool-vair-SAHN]",
      "en": "deeply moving",
      "ex": "C'est une histoire bouleversante."
    },
    {
      "fr": "décevant(e)",
      "ph": "[day-suh-VAHN]",
      "en": "disappointing",
      "ex": "La fin du film était décevante."
    },
    {
      "fr": "une critique",
      "ph": "[kree-TEEK]",
      "en": "a review",
      "ex": "J'ai lu une bonne critique de ce spectacle."
    },
    {
      "fr": "un tableau",
      "ph": "[ta-BLOH]",
      "en": "a painting",
      "ex": "Ce tableau se trouve au Louvre."
    },
    {
      "fr": "une exposition",
      "ph": "[ex-po-zee-see-OHN]",
      "en": "an exhibition",
      "ex": "Nous avons visité une exposition sur Monet."
    },
    {
      "fr": "un spectacle",
      "ph": "[spek-TAHKL]",
      "en": "a show",
      "ex": "Le spectacle a duré deux heures."
    },
    {
      "fr": "émouvant(e)",
      "ph": "[ay-moo-VAHN]",
      "en": "moving / touching",
      "ex": "La musique du film était émouvante."
    },
    {
      "fr": "un auteur / une autrice",
      "ph": "[oh-TEUR]",
      "en": "an author",
      "ex": "Cet auteur a écrit plusieurs best-sellers."
    },
    {
      "fr": "une œuvre",
      "ph": "[UVR]",
      "en": "a work (of art)",
      "ex": "Cette œuvre date du dix-neuvième siècle."
    },
    {
      "fr": "divertissant(e)",
      "ph": "[dee-vair-tee-SAHN]",
      "en": "entertaining",
      "ex": "Ce spectacle est vraiment très divertissant."
    },
    {
      "fr": "recommander",
      "ph": "[ruh-ko-mahn-DAY]",
      "en": "to recommend",
      "ex": "Je te recommande vivement ce livre."
    },
    {
      "fr": "un point de vue",
      "ph": "[pwan duh VU]",
      "en": "a point of view",
      "ex": "Chacun a son propre point de vue sur l'art."
    },
    {
      "fr": "à mon avis",
      "ph": "[ah mohn a-VEE]",
      "en": "in my opinion",
      "ex": "À mon avis, ce film mérite un oscar."
    },
    {
      "fr": "la mise en scène",
      "ph": "[meez ahn SEN]",
      "en": "the staging / direction",
      "ex": "La mise en scène était vraiment originale."
    },
    {
      "fr": "captivant(e)",
      "ph": "[kap-tee-VAHN]",
      "en": "captivating",
      "ex": "L'histoire est captivante du début à la fin."
    },
    {
      "fr": "un festival",
      "ph": "[fes-tee-VAHL]",
      "en": "a festival",
      "ex": "Nous allons au festival de musique chaque été."
    },
    {
      "fr": "une pièce de théâtre",
      "ph": "[pyes duh tay-AH-truh]",
      "en": "a play",
      "ex": "Cette pièce de théâtre traite de sujets très actuels."
    },
    {
      "fr": "un musée",
      "ph": "[mew-ZAY]",
      "en": "a museum",
      "ex": "Nous avons passé l'après-midi au musée d'art moderne."
    },
    {
      "fr": "un genre littéraire",
      "ph": "[zhahn-ruh lee-tay-RAIR]",
      "en": "a literary genre",
      "ex": "Le fantastique est un genre littéraire que j'adore."
    },
    {
      "fr": "la bande originale",
      "ph": "[bahnd aw-ree-zhee-NAHL]",
      "en": "the soundtrack",
      "ex": "La bande originale du film a beaucoup de succès."
    },
    {
      "fr": "les sous-titres",
      "ph": "[soo-TEE-truh]",
      "en": "subtitles",
      "ex": "Je regarde toujours les films en anglais avec les sous-titres."
    },
    {
      "fr": "doublé(e)",
      "ph": "[doo-BLAY]",
      "en": "dubbed",
      "ex": "Ce film est doublé en français, mais je préfère la version originale."
    },
    {
      "fr": "un scénario",
      "ph": "[say-na-RYOH]",
      "en": "a screenplay / a script",
      "ex": "Le scénario de ce film est vraiment original."
    },
    {
      "fr": "tourner un film",
      "ph": "[toor-NAY uhn feelm]",
      "en": "to shoot a film",
      "ex": "Ils ont tourné ce film dans le sud de la France."
    },
    {
      "fr": "sortir",
      "ph": "[sor-TEER]",
      "en": "to be released (film/book)",
      "ex": "Son nouveau roman sort le mois prochain."
    },
    {
      "fr": "un best-seller",
      "ph": "[best-suh-LUR]",
      "en": "a bestseller",
      "ex": "Ce livre est devenu un best-seller dès sa sortie."
    },
    {
      "fr": "une fresque",
      "ph": "[fresk]",
      "en": "a fresco / a mural",
      "ex": "Cette fresque orne un mur du centre-ville depuis les années 1980."
    },
    {
      "fr": "un artiste peintre",
      "ph": "[ar-TEEST pen-truh]",
      "en": "a painter",
      "ex": "Cet artiste peintre est connu pour ses couleurs vives."
    },
    {
      "fr": "une sculpture",
      "ph": "[skewlp-TEWR]",
      "en": "a sculpture",
      "ex": "La sculpture trônait au centre de la place."
    },
    {
      "fr": "le patrimoine culturel",
      "ph": "[pa-tree-MWAN kewl-tew-REL]",
      "en": "cultural heritage",
      "ex": "Ce château fait partie du patrimoine culturel français."
    },
    {
      "fr": "assister à un concert",
      "ph": "[ah-sees-TAY ah uhn kawn-SAIR]",
      "en": "to attend a concert",
      "ex": "Nous avons assisté à un concert incroyable samedi soir."
    },
    {
      "fr": "le public",
      "ph": "[pew-BLEEK]",
      "en": "the audience",
      "ex": "Le public a applaudi pendant plusieurs minutes."
    },
    {
      "fr": "avoir du succès",
      "ph": "[ah-VWAR dew sewk-SEH]",
      "en": "to be successful",
      "ex": "Ce spectacle a beaucoup de succès auprès des jeunes."
    }
  ],
  "health_b1": [
    {
      "fr": "le bien-être",
      "ph": "[bee-an-ETR]",
      "en": "wellbeing",
      "ex": "Le yoga contribue à mon bien-être quotidien."
    },
    {
      "fr": "mener une vie saine",
      "ph": "[muh-NAY un vee SEN]",
      "en": "to lead a healthy life",
      "ex": "Il essaie de mener une vie saine et équilibrée."
    },
    {
      "fr": "il faut que",
      "ph": "[eel foh kuh]",
      "en": "it is necessary that",
      "ex": "Il faut que tu dormes davantage."
    },
    {
      "fr": "le stress",
      "ph": "[STRESS]",
      "en": "stress",
      "ex": "Le stress affecte la santé de beaucoup de gens."
    },
    {
      "fr": "se détendre",
      "ph": "[suh day-TAHNDR]",
      "en": "to relax",
      "ex": "Je me détends en écoutant de la musique."
    },
    {
      "fr": "faire du sport régulièrement",
      "ph": "[fair du spor ray-gu-lee-air-MAHN]",
      "en": "to exercise regularly",
      "ex": "Il faut faire du sport régulièrement pour rester en forme."
    },
    {
      "fr": "une alimentation équilibrée",
      "ph": "[a-lee-mahn-ta-see-OHN ay-kee-lee-BRAY]",
      "en": "a balanced diet",
      "ex": "Une alimentation équilibrée prévient certaines maladies."
    },
    {
      "fr": "éviter",
      "ph": "[ay-vee-TAY]",
      "en": "to avoid",
      "ex": "Il vaut mieux éviter le sucre le soir."
    },
    {
      "fr": "un conseil",
      "ph": "[kohn-SAY]",
      "en": "a piece of advice",
      "ex": "Le médecin m'a donné un bon conseil."
    },
    {
      "fr": "avoir bonne/mauvaise mine",
      "ph": "[av-WAHR bon MEEN]",
      "en": "to look well / unwell",
      "ex": "Tu as mauvaise mine aujourd'hui, ça va ?"
    },
    {
      "fr": "le sommeil",
      "ph": "[so-MAY]",
      "en": "sleep",
      "ex": "Le manque de sommeil nuit à la concentration."
    },
    {
      "fr": "guérir",
      "ph": "[gay-REER]",
      "en": "to heal / recover",
      "ex": "Il a mis deux semaines à guérir complètement."
    },
    {
      "fr": "soigner",
      "ph": "[swan-YAY]",
      "en": "to treat / take care of",
      "ex": "Ce médecin soigne des patients depuis vingt ans."
    },
    {
      "fr": "se soigner",
      "ph": "[suh swan-YAY]",
      "en": "to look after oneself",
      "ex": "Il faut se soigner dès les premiers symptômes."
    },
    {
      "fr": "il vaudrait mieux",
      "ph": "[eel voh-dray MYUH]",
      "en": "it would be better",
      "ex": "Il vaudrait mieux consulter un médecin rapidement."
    },
    {
      "fr": "devoir",
      "ph": "[duh-VWAHR]",
      "en": "must / should",
      "ex": "Tu devrais faire plus attention à ta santé."
    },
    {
      "fr": "renoncer à",
      "ph": "[ruh-nohn-SAY ah]",
      "en": "to give up",
      "ex": "Il a renoncé à fumer il y a un an."
    },
    {
      "fr": "les bienfaits",
      "ph": "[bee-an-FAY]",
      "en": "the benefits",
      "ex": "Les bienfaits de la méditation sont nombreux."
    },
    {
      "fr": "épuisé(e)",
      "ph": "[ay-pwee-ZAY]",
      "en": "exhausted",
      "ex": "Je me sens épuisé après cette semaine de travail."
    },
    {
      "fr": "prendre soin de soi",
      "ph": "[PRAHNDR swan duh swa]",
      "en": "to take care of oneself",
      "ex": "Il est important de prendre soin de soi."
    },
    {
      "fr": "la santé mentale",
      "ph": "[sahn-TAY mahn-TAL]",
      "en": "mental health",
      "ex": "On parle de plus en plus de la santé mentale."
    },
    {
      "fr": "la santé physique",
      "ph": "[sahn-TAY fee-ZEEK]",
      "en": "physical health",
      "ex": "Le sport est important pour la santé physique."
    },
    {
      "fr": "tomber malade",
      "ph": "[tawn-BAY ma-LAHD]",
      "en": "to get sick",
      "ex": "Je suis tombé malade juste avant les vacances."
    },
    {
      "fr": "un rhume",
      "ph": "[rewm]",
      "en": "a cold",
      "ex": "J'ai attrapé un rhume à cause du changement de temps."
    },
    {
      "fr": "la grippe",
      "ph": "[greep]",
      "en": "the flu",
      "ex": "La grippe circule beaucoup cet hiver."
    },
    {
      "fr": "avoir mal à la tête",
      "ph": "[ah-VWAR mal ah la TET]",
      "en": "to have a headache",
      "ex": "J'ai mal à la tête depuis ce matin."
    },
    {
      "fr": "une maladie",
      "ph": "[ma-la-DEE]",
      "en": "an illness",
      "ex": "Cette maladie se soigne facilement aujourd'hui."
    },
    {
      "fr": "un symptôme",
      "ph": "[sam-TOHM]",
      "en": "a symptom",
      "ex": "La fièvre est un symptôme fréquent de la grippe."
    },
    {
      "fr": "consulter un médecin",
      "ph": "[kawn-sewl-TAY uhn mayd-SEN]",
      "en": "to see a doctor",
      "ex": "Tu devrais consulter un médecin si ça ne va pas mieux."
    },
    {
      "fr": "une ordonnance",
      "ph": "[or-daw-NAHNS]",
      "en": "a prescription",
      "ex": "Le médecin m'a donné une ordonnance pour des antibiotiques."
    },
    {
      "fr": "un médicament",
      "ph": "[may-dee-ka-MAHN]",
      "en": "a medicine",
      "ex": "N'oublie pas de prendre ton médicament après le repas."
    },
    {
      "fr": "se blesser",
      "ph": "[suh bleh-SAY]",
      "en": "to injure oneself",
      "ex": "Il s'est blessé en faisant du sport."
    },
    {
      "fr": "se remettre de",
      "ph": "[suh ruh-MET-truh duh]",
      "en": "to recover from",
      "ex": "Elle met du temps à se remettre de son opération."
    },
    {
      "fr": "l'hygiène de vie",
      "ph": "[lee-zhyen duh VEE]",
      "en": "lifestyle / health habits",
      "ex": "Une bonne hygiène de vie prévient beaucoup de maladies."
    },
    {
      "fr": "être en forme",
      "ph": "[ET-ruh ahn FORM]",
      "en": "to be in good shape",
      "ex": "Depuis qu'il fait du sport, il est en pleine forme."
    },
    {
      "fr": "se muscler",
      "ph": "[suh mews-KLAY]",
      "en": "to build muscle",
      "ex": "Il va à la salle de sport pour se muscler."
    },
    {
      "fr": "faire une pause",
      "ph": "[fair oon POHZ]",
      "en": "to take a break",
      "ex": "Il est important de faire une pause pendant le travail."
    },
    {
      "fr": "se reposer",
      "ph": "[suh ruh-paw-ZAY]",
      "en": "to rest",
      "ex": "Après cette semaine difficile, j'ai besoin de me reposer."
    },
    {
      "fr": "un rendez-vous médical",
      "ph": "[rahn-day-VOO may-dee-KAL]",
      "en": "a medical appointment",
      "ex": "J'ai pris un rendez-vous médical pour la semaine prochaine."
    }
  ],
  "future_plans_b1": [
    {
      "fr": "un rêve",
      "ph": "[REV]",
      "en": "a dream",
      "ex": "Mon rêve est de vivre en France un jour."
    },
    {
      "fr": "réaliser un rêve",
      "ph": "[ray-a-lee-ZAY an REV]",
      "en": "to fulfil a dream",
      "ex": "Elle a enfin réalisé son rêve d'enfance."
    },
    {
      "fr": "envisager de",
      "ph": "[ahn-vee-za-ZHAY duh]",
      "en": "to consider / plan to",
      "ex": "J'envisage de déménager l'année prochaine."
    },
    {
      "fr": "si j'avais...",
      "ph": "[see zha-VAY]",
      "en": "if I had...",
      "ex": "Si j'avais plus d'argent, je voyagerais davantage."
    },
    {
      "fr": "avoir l'intention de",
      "ph": "[av-WAHR lan-tahn-see-OHN duh]",
      "en": "to intend to",
      "ex": "J'ai l'intention de changer de métier bientôt."
    },
    {
      "fr": "un projet",
      "ph": "[pro-ZHAY]",
      "en": "a plan / project",
      "ex": "Nous avons un nouveau projet pour l'été."
    },
    {
      "fr": "à long terme",
      "ph": "[ah lohn TAIRM]",
      "en": "in the long term",
      "ex": "À long terme, j'aimerais créer ma propre entreprise."
    },
    {
      "fr": "atteindre un objectif",
      "ph": "[a-TANDR an ob-zhek-TEEF]",
      "en": "to reach a goal",
      "ex": "Il travaille dur pour atteindre son objectif."
    },
    {
      "fr": "imaginer",
      "ph": "[ee-ma-zhee-NAY]",
      "en": "to imagine",
      "ex": "Imagine ta vie dans dix ans."
    },
    {
      "fr": "se voir + infinitif",
      "ph": "[suh VWAHR]",
      "en": "to see oneself doing (something)",
      "ex": "Je me vois vivre à l'étranger un jour."
    },
    {
      "fr": "un souhait",
      "ph": "[soo-AY]",
      "en": "a wish",
      "ex": "Mon souhait est de voir le monde entier."
    },
    {
      "fr": "espérer",
      "ph": "[es-pay-RAY]",
      "en": "to hope",
      "ex": "J'espère réussir mes examens cette année."
    },
    {
      "fr": "si tout se passe bien",
      "ph": "[see too suh PAHS bee-an]",
      "en": "if all goes well",
      "ex": "Si tout se passe bien, je partirai en septembre."
    },
    {
      "fr": "hypothétique",
      "ph": "[ee-po-tay-TEEK]",
      "en": "hypothetical",
      "ex": "C'est une situation purement hypothétique."
    },
    {
      "fr": "changer de vie",
      "ph": "[shahn-ZHAY duh vee]",
      "en": "to change one's life",
      "ex": "Beaucoup de gens rêvent de changer de vie."
    },
    {
      "fr": "quitter son emploi",
      "ph": "[kee-TAY sohn ahm-PLWA]",
      "en": "to quit one's job",
      "ex": "Elle envisage de quitter son emploi cette année."
    },
    {
      "fr": "s'installer",
      "ph": "[san-sta-LAY]",
      "en": "to settle down",
      "ex": "Nous aimerions nous installer à la campagne."
    },
    {
      "fr": "incertain(e)",
      "ph": "[an-sair-TAN]",
      "en": "uncertain",
      "ex": "L'avenir est toujours incertain."
    },
    {
      "fr": "au cas où",
      "ph": "[oh ka OO]",
      "en": "in case",
      "ex": "Prends un parapluie, au cas où il pleuvrait."
    },
    {
      "fr": "concrétiser",
      "ph": "[kohn-kray-tee-ZAY]",
      "en": "to make happen / realize",
      "ex": "Il veut concrétiser ses projets rapidement."
    },
    {
      "fr": "faire le tour du monde",
      "ph": "[fair luh toor du MOHND]",
      "en": "to travel around the world",
      "ex": "Son rêve est de faire le tour du monde."
    },
    {
      "fr": "à court terme",
      "ph": "[ah koor TAIRM]",
      "en": "short-term",
      "ex": "À court terme, je veux surtout améliorer mon anglais."
    },
    {
      "fr": "à l'avenir",
      "ph": "[ah la-vuh-NEER]",
      "en": "in the future",
      "ex": "À l'avenir, j'aimerais travailler à l'étranger."
    },
    {
      "fr": "une perspective d'avenir",
      "ph": "[pair-spek-TEEV da-vuh-NEER]",
      "en": "a future prospect / outlook",
      "ex": "Ce nouveau poste lui offre de belles perspectives d'avenir."
    },
    {
      "fr": "se lancer dans",
      "ph": "[suh lahn-SAY dahn]",
      "en": "to embark on / to get into",
      "ex": "Il souhaite se lancer dans l'entrepreneuriat l'année prochaine."
    },
    {
      "fr": "créer sa propre entreprise",
      "ph": "[kray-AY sa prawp-ruh ahn-truh-PREEZ]",
      "en": "to start one's own business",
      "ex": "Elle rêve de créer sa propre entreprise un jour."
    },
    {
      "fr": "fonder une famille",
      "ph": "[fawn-DAY oon fa-MEE-yuh]",
      "en": "to start a family",
      "ex": "Ils espèrent fonder une famille d'ici quelques années."
    },
    {
      "fr": "déménager",
      "ph": "[day-may-na-ZHAY]",
      "en": "to move (house/city)",
      "ex": "Nous allons déménager à Lyon pour le travail."
    },
    {
      "fr": "prendre une décision",
      "ph": "[prahn-druh oon day-see-ZYON]",
      "en": "to make a decision",
      "ex": "Il doit prendre une décision importante avant l'été."
    },
    {
      "fr": "peser le pour et le contre",
      "ph": "[puh-ZAY luh poor ay luh KAWN-truh]",
      "en": "to weigh the pros and cons",
      "ex": "Avant de partir, j'ai pesé le pour et le contre."
    },
    {
      "fr": "se fixer un but",
      "ph": "[suh feek-SAY uhn BEW]",
      "en": "to set oneself a goal",
      "ex": "Je me suis fixé un but précis pour cette année."
    },
    {
      "fr": "planifier",
      "ph": "[pla-nee-FYAY]",
      "en": "to plan",
      "ex": "Il faut planifier ce projet en détail."
    },
    {
      "fr": "dans quelques années",
      "ph": "[dahn kel-kuh za-NAY]",
      "en": "in a few years",
      "ex": "Dans quelques années, je voudrais avoir mon propre appartement."
    },
    {
      "fr": "un choix de carrière",
      "ph": "[shwa duh ka-RYAIR]",
      "en": "a career choice",
      "ex": "C'est un choix de carrière difficile à faire."
    },
    {
      "fr": "évoluer professionnellement",
      "ph": "[ay-vaw-lway praw-fes-yaw-nel-MAHN]",
      "en": "to progress professionally",
      "ex": "Elle espère évoluer professionnellement dans les prochaines années."
    },
    {
      "fr": "avoir hâte de",
      "ph": "[ah-VWAR aht duh]",
      "en": "to look forward to",
      "ex": "J'ai hâte de commencer ce nouveau projet."
    },
    {
      "fr": "franchir une étape",
      "ph": "[frahn-SHEER oon ay-TAHP]",
      "en": "to reach a milestone",
      "ex": "Obtenir ce poste serait franchir une étape importante."
    },
    {
      "fr": "se lancer un défi",
      "ph": "[suh lahn-SAY uhn day-FEE]",
      "en": "to set oneself a challenge",
      "ex": "Cette année, je me lance un nouveau défi professionnel."
    },
    {
      "fr": "prendre un nouveau départ",
      "ph": "[prahn-druh uhn noo-VOH day-PAR]",
      "en": "to make a fresh start",
      "ex": "Après cette rupture, elle a décidé de prendre un nouveau départ."
    }
  ],
  "debate": [
    {
      "fr": "néanmoins",
      "ph": "[nay-ah-MWAH]",
      "en": "nevertheless",
      "ex": "Le projet est risqué ; néanmoins, nous continuons."
    },
    {
      "fr": "bien que",
      "ph": "[byan keu]",
      "en": "although (+ subjunctive)",
      "ex": "Bien qu'il soit tard, elle refuse d'abandonner la discussion."
    },
    {
      "fr": "quoique",
      "ph": "[kwa-keu]",
      "en": "even though",
      "ex": "Quoiqu'elle ait raison, il ne veut pas l'admettre."
    },
    {
      "fr": "il me semble que",
      "ph": "[eel meu sanbl keu]",
      "en": "it seems to me that",
      "ex": "Il me semble que cet argument manque de nuance."
    },
    {
      "fr": "à mon avis",
      "ph": "[ah mohn ah-VEE]",
      "en": "in my opinion",
      "ex": "À mon avis, ce débat devrait rester courtois."
    },
    {
      "fr": "force est de constater que",
      "ph": "[fors eh deu con-sta-TAY keu]",
      "en": "it must be acknowledged that",
      "ex": "Force est de constater que les chiffres le confirment."
    },
    {
      "fr": "contrairement à",
      "ph": "[con-trair-MAHN ah]",
      "en": "contrary to",
      "ex": "Contrairement à ce qu'on pense, le sujet divise peu."
    },
    {
      "fr": "dans une certaine mesure",
      "ph": "[dahnz ewn sair-TEN meu-ZEWR]",
      "en": "to a certain extent",
      "ex": "Dans une certaine mesure, je partage votre avis."
    },
    {
      "fr": "en revanche",
      "ph": "[ahn reu-VAHNSH]",
      "en": "on the other hand",
      "ex": "En revanche, cet argument me paraît discutable."
    },
    {
      "fr": "par ailleurs",
      "ph": "[par eye-YEUR]",
      "en": "furthermore",
      "ex": "Par ailleurs, il convient de nuancer ce constat."
    },
    {
      "fr": "remettre en question",
      "ph": "[reu-METR ahn kes-tYOHN]",
      "en": "to call into question",
      "ex": "Il faut remettre en question ces idées reçues."
    },
    {
      "fr": "un point de vue",
      "ph": "[uhn pwan deu vew]",
      "en": "a point of view",
      "ex": "Chacun défend son point de vue avec conviction."
    },
    {
      "fr": "convaincre",
      "ph": "[con-VANKR]",
      "en": "to convince",
      "ex": "Elle a réussi à convaincre tout l'auditoire."
    },
    {
      "fr": "réfuter",
      "ph": "[ray-few-TAY]",
      "en": "to refute",
      "ex": "Il a réfuté chaque argument avec précision."
    },
    {
      "fr": "un argument de poids",
      "ph": "[uhn ar-gew-MAHN deu pwah]",
      "en": "a weighty argument",
      "ex": "Voilà un argument de poids qu'on ne peut ignorer."
    },
    {
      "fr": "soutenir que",
      "ph": "[soot-NEER keu]",
      "en": "to maintain that",
      "ex": "Il soutient que la réforme est nécessaire."
    },
    {
      "fr": "il n'en demeure pas moins que",
      "ph": "[eel nahn deu-MEUR pah mwan keu]",
      "en": "the fact remains that",
      "ex": "Il n'en demeure pas moins que le problème persiste."
    },
    {
      "fr": "nuancer",
      "ph": "[new-ahn-SAY]",
      "en": "to qualify, to add nuance to",
      "ex": "Il faudrait nuancer un peu vos propos."
    },
    {
      "fr": "un préjugé",
      "ph": "[pray-zhew-ZHAY]",
      "en": "a prejudice",
      "ex": "Ce discours repose sur un préjugé tenace."
    },
    {
      "fr": "la controverse",
      "ph": "[con-tro-VAIRS]",
      "en": "controversy",
      "ex": "Cette décision a suscité une vive controverse."
    },
    {
      "fr": "avoir gain de cause",
      "ph": "[ah-vwar gan deu kohz]",
      "en": "to win one's case",
      "ex": "Après un long débat, elle a eu gain de cause."
    },
    {
      "fr": "un débat houleux",
      "ph": "[uhn day-bah oo-LEU]",
      "en": "a heated debate",
      "ex": "La réunion s'est transformée en débat houleux."
    },
    {
      "fr": "de mauvaise foi",
      "ph": "[deu mo-vez fwah]",
      "en": "in bad faith",
      "ex": "Il argumente de mauvaise foi depuis le début."
    },
    {
      "fr": "de prime abord",
      "ph": "[duh preem ah-BOR]",
      "en": "at first glance / initially",
      "ex": "De prime abord, cet argument semble convaincant, mais il ne résiste pas à l'analyse."
    },
    {
      "fr": "il n'empêche que",
      "ph": "[eel na(n)-PESH kuh]",
      "en": "the fact remains that / still",
      "ex": "Il n'empêche que ses chiffres restent contestables."
    },
    {
      "fr": "à cet égard",
      "ph": "[ah set ay-GAR]",
      "en": "in this respect",
      "ex": "À cet égard, il faudrait sans doute revoir la question depuis le début."
    },
    {
      "fr": "un sophisme",
      "ph": "[uh(n) so-FEEZM]",
      "en": "a fallacy",
      "ex": "Son raisonnement repose sur un sophisme que peu de gens ont su déceler."
    },
    {
      "fr": "une pétition de principe",
      "ph": "[ewn pay-tee-syo(n) duh pra(n)-SEEP]",
      "en": "a circular argument / begging the question",
      "ex": "Affirmer que la loi est juste parce qu'elle est la loi relève d'une pétition de principe."
    },
    {
      "fr": "couper court à",
      "ph": "[koo-pay kor ah]",
      "en": "to cut short",
      "ex": "Le modérateur a voulu couper court à la polémique avant qu'elle ne s'envenime."
    },
    {
      "fr": "se retrancher derrière",
      "ph": "[suh ruh-tra(n)-shay deh-RYEHR]",
      "en": "to hide behind (an argument)",
      "ex": "Il se retranche derrière des statistiques douteuses pour éviter de répondre."
    },
    {
      "fr": "un contre-argument",
      "ph": "[uh(n) ko(n)tr-ar-gew-MA(n)]",
      "en": "a counter-argument",
      "ex": "Elle a présenté un contre-argument si solide qu'il a désarçonné son adversaire."
    },
    {
      "fr": "inscrire en faux contre",
      "ph": "[a(n)-skreer a(n) foh ko(n)tr]",
      "en": "to formally deny / refute",
      "ex": "Le ministre s'inscrit en faux contre ces accusations."
    },
    {
      "fr": "caricaturer",
      "ph": "[kah-ree-kah-tew-RAY]",
      "en": "to caricature / misrepresent",
      "ex": "Il est tentant de caricaturer la position adverse pour mieux la disqualifier."
    },
    {
      "fr": "un raisonnement fallacieux",
      "ph": "[uh(n) reh-zon-MA(n) fah-lah-SYUH]",
      "en": "a fallacious / flawed reasoning",
      "ex": "Bien qu'il paraisse logique au premier abord, ce raisonnement est en réalité fallacieux."
    },
    {
      "fr": "tirer les choses au clair",
      "ph": "[tee-ray lay shohz oh klehr]",
      "en": "to get to the bottom of things",
      "ex": "Il serait grand temps de tirer les choses au clair plutôt que de tergiverser."
    },
    {
      "fr": "une pomme de discorde",
      "ph": "[ewn pom duh dees-KORD]",
      "en": "a bone of contention",
      "ex": "La question des retraites demeure une pomme de discorde entre les deux camps."
    },
    {
      "fr": "une idée reçue",
      "ph": "[ewn ee-day ruh-SEW]",
      "en": "a common misconception",
      "ex": "Que les jeunes soient tous désengagés politiquement est une idée reçue qu'il convient de nuancer."
    },
    {
      "fr": "prendre le contre-pied de",
      "ph": "[pra(n)dr luh ko(n)tr-pyay duh]",
      "en": "to take the opposite stance of",
      "ex": "Il a pris le contre-pied de ce qu'affirmait son interlocuteur."
    },
    {
      "fr": "concéder",
      "ph": "[ko(n)-say-DAY]",
      "en": "to concede",
      "ex": "Elle a fini par concéder que son adversaire n'avait pas tort sur ce point précis."
    },
    {
      "fr": "envenimer le débat",
      "ph": "[a(n)-vuh-nee-may luh day-BAH]",
      "en": "to inflame the debate",
      "ex": "Loin d'apaiser les tensions, cette déclaration n'a fait qu'envenimer le débat."
    }
  ],
  "business": [
    {
      "fr": "négocier",
      "ph": "[nay-go-see-AY]",
      "en": "to negotiate",
      "ex": "Les syndicats négocient une hausse de salaire."
    },
    {
      "fr": "un cadre supérieur",
      "ph": "[uhn kadr sew-pay-ree-EUR]",
      "en": "a senior executive",
      "ex": "Elle est devenue cadre supérieur en cinq ans."
    },
    {
      "fr": "la croissance",
      "ph": "[lah krwa-SAHNS]",
      "en": "growth",
      "ex": "La croissance économique a ralenti ce trimestre."
    },
    {
      "fr": "la conjoncture",
      "ph": "[con-zhonk-TEWR]",
      "en": "the economic climate",
      "ex": "La conjoncture actuelle inquiète les investisseurs."
    },
    {
      "fr": "rentable",
      "ph": "[rahn-TAHBL]",
      "en": "profitable",
      "ex": "Cette filiale n'est plus rentable depuis deux ans."
    },
    {
      "fr": "un investissement",
      "ph": "[uhn an-ves-tees-MAHN]",
      "en": "an investment",
      "ex": "Ils ont fait un investissement risqué dans les cryptomonnaies."
    },
    {
      "fr": "la concurrence",
      "ph": "[con-kew-RAHNS]",
      "en": "competition",
      "ex": "La concurrence est de plus en plus rude sur ce marché."
    },
    {
      "fr": "licencier",
      "ph": "[lee-sahn-see-AY]",
      "en": "to lay off",
      "ex": "L'entreprise a dû licencier une centaine d'employés."
    },
    {
      "fr": "la faillite",
      "ph": "[fah-YEET]",
      "en": "bankruptcy",
      "ex": "La société a été placée en faillite l'an dernier."
    },
    {
      "fr": "les actionnaires",
      "ph": "[ak-see-oh-NAIR]",
      "en": "shareholders",
      "ex": "Les actionnaires exigent de meilleurs résultats."
    },
    {
      "fr": "le chiffre d'affaires",
      "ph": "[sheefr dah-FAIR]",
      "en": "turnover, revenue",
      "ex": "Le chiffre d'affaires a doublé en deux ans."
    },
    {
      "fr": "une fusion",
      "ph": "[few-zee-OHN]",
      "en": "a merger",
      "ex": "La fusion des deux groupes a créé un géant industriel."
    },
    {
      "fr": "la mondialisation",
      "ph": "[mon-dee-ah-lee-zah-see-OHN]",
      "en": "globalization",
      "ex": "La mondialisation a bouleversé les chaînes d'approvisionnement."
    },
    {
      "fr": "un cadre réglementaire",
      "ph": "[kadr ray-gleu-mahn-TAIR]",
      "en": "a regulatory framework",
      "ex": "Le cadre réglementaire freine parfois l'innovation."
    },
    {
      "fr": "la relance économique",
      "ph": "[reu-lahns ay-ko-no-MEEK]",
      "en": "economic recovery/stimulus",
      "ex": "Le gouvernement a lancé un plan de relance économique."
    },
    {
      "fr": "une clause",
      "ph": "[klohz]",
      "en": "a clause",
      "ex": "Il faut relire attentivement chaque clause du contrat."
    },
    {
      "fr": "rentabiliser",
      "ph": "[rahn-tah-bee-lee-ZAY]",
      "en": "to make profitable",
      "ex": "Il faudra deux ans pour rentabiliser cet investissement."
    },
    {
      "fr": "la main-d'œuvre",
      "ph": "[man-DUVR]",
      "en": "workforce, labor",
      "ex": "La main-d'œuvre qualifiée se fait rare dans ce secteur."
    },
    {
      "fr": "le pouvoir d'achat",
      "ph": "[poo-vwar dah-SHAH]",
      "en": "purchasing power",
      "ex": "L'inflation a fait chuter le pouvoir d'achat des ménages."
    },
    {
      "fr": "un délit d'initié",
      "ph": "[day-lee dee-nee-see-AY]",
      "en": "insider trading",
      "ex": "Le trader a été condamné pour délit d'initié."
    },
    {
      "fr": "externaliser",
      "ph": "[ex-tair-nah-lee-ZAY]",
      "en": "to outsource",
      "ex": "L'entreprise a décidé d'externaliser la production."
    },
    {
      "fr": "un préavis",
      "ph": "[pray-ah-VEE]",
      "en": "a notice period",
      "ex": "Elle doit respecter un préavis de trois mois."
    },
    {
      "fr": "une filiale",
      "ph": "[ewn fee-LYAL]",
      "en": "a subsidiary",
      "ex": "Le groupe a ouvert une filiale en Asie afin de conquérir de nouveaux marchés."
    },
    {
      "fr": "le siège social",
      "ph": "[luh syezh so-SYAL]",
      "en": "headquarters",
      "ex": "Le siège social de l'entreprise a été transféré à Lyon l'an dernier."
    },
    {
      "fr": "un partenariat stratégique",
      "ph": "[uh(n) par-tuh-nah-ree-ah strah-tay-ZHEEK]",
      "en": "a strategic partnership",
      "ex": "Les deux sociétés ont noué un partenariat stratégique pour développer leurs technologies."
    },
    {
      "fr": "la trésorerie",
      "ph": "[lah tray-zoh-ruh-REE]",
      "en": "cash flow / treasury",
      "ex": "Sans une trésorerie saine, même une entreprise rentable peut se retrouver en difficulté."
    },
    {
      "fr": "un bilan financier",
      "ph": "[uh(n) bee-la(n) fee-na(n)-SYAY]",
      "en": "a financial statement",
      "ex": "Le bilan financier révèle une baisse inquiétante des marges."
    },
    {
      "fr": "une prise de participation",
      "ph": "[ewn preez duh par-tee-see-pah-SYO(n)]",
      "en": "a stake acquisition",
      "ex": "Le fonds d'investissement a réalisé une prise de participation majoritaire dans la start-up."
    },
    {
      "fr": "la valeur ajoutée",
      "ph": "[lah vah-luhr ah-zhoo-TAY]",
      "en": "added value",
      "ex": "Ce service apporte une réelle valeur ajoutée par rapport à ce que propose la concurrence."
    },
    {
      "fr": "un actif",
      "ph": "[uh(n) ak-TEEF]",
      "en": "an asset",
      "ex": "L'entreprise a cédé plusieurs actifs non stratégiques afin de se recentrer sur son cœur de métier."
    },
    {
      "fr": "amortir un investissement",
      "ph": "[ah-mor-teer uh(n) a(n)-ves-tees-MA(n)]",
      "en": "to write off / pay off an investment",
      "ex": "Il faudra plusieurs années pour amortir un investissement aussi coûteux."
    },
    {
      "fr": "la sous-traitance",
      "ph": "[lah soo-treh-TA(n)s]",
      "en": "subcontracting",
      "ex": "Face à la hausse des coûts, l'entreprise a eu recours à la sous-traitance."
    },
    {
      "fr": "un cahier des charges",
      "ph": "[uh(n) kah-yay day sharzh]",
      "en": "a specifications document",
      "ex": "Le prestataire doit respecter scrupuleusement le cahier des charges."
    },
    {
      "fr": "la marge bénéficiaire",
      "ph": "[lah marzh bay-nay-fee-SYEHR]",
      "en": "profit margin",
      "ex": "La marge bénéficiaire s'est réduite en raison de la hausse du coût des matières premières."
    },
    {
      "fr": "un conflit d'intérêts",
      "ph": "[uh(n) ko(n)-flee da(n)-tay-REH]",
      "en": "a conflict of interest",
      "ex": "Le directeur a été écarté du dossier pour qu'aucun conflit d'intérêts ne soit soulevé."
    },
    {
      "fr": "la gouvernance d'entreprise",
      "ph": "[lah goo-vehr-na(n)s da(n)-truh-PREEZ]",
      "en": "corporate governance",
      "ex": "Une gouvernance d'entreprise transparente rassure les investisseurs."
    },
    {
      "fr": "un marché porteur",
      "ph": "[uh(n) mar-shay por-TUHR]",
      "en": "a promising / booming market",
      "ex": "Les énergies renouvelables constituent aujourd'hui un marché porteur."
    },
    {
      "fr": "la surenchère",
      "ph": "[lah sew-ra(n)-SHEHR]",
      "en": "overbidding / one-upmanship",
      "ex": "La surenchère entre les deux groupes a fait grimper le prix du rachat."
    },
    {
      "fr": "une clause de non-concurrence",
      "ph": "[ewn klohz duh no(n) ko(n)-kew-RA(n)s]",
      "en": "a non-compete clause",
      "ex": "Son contrat comporte une clause de non-concurrence valable deux ans."
    }
  ],
  "politics": [
    {
      "fr": "un enjeu",
      "ph": "[uhn ahn-ZHEU]",
      "en": "a stake, an issue",
      "ex": "Le climat est l'un des enjeux majeurs de ce siècle."
    },
    {
      "fr": "le scrutin",
      "ph": "[skrew-TAN]",
      "en": "the vote, ballot",
      "ex": "Le scrutin s'est déroulé sans incident majeur."
    },
    {
      "fr": "un mandat",
      "ph": "[mahn-DAH]",
      "en": "a term of office",
      "ex": "Le président entame son second mandat."
    },
    {
      "fr": "la souveraineté",
      "ph": "[soo-vrehn-TAY]",
      "en": "sovereignty",
      "ex": "La souveraineté nationale reste un sujet sensible."
    },
    {
      "fr": "l'opinion publique",
      "ph": "[oh-pee-nee-OHN pew-BLEEK]",
      "en": "public opinion",
      "ex": "L'opinion publique se montre de plus en plus divisée."
    },
    {
      "fr": "un scandale",
      "ph": "[skahn-DAHL]",
      "en": "a scandal",
      "ex": "Le ministre a démissionné après ce scandale."
    },
    {
      "fr": "la polarisation",
      "ph": "[po-lah-ree-zah-see-OHN]",
      "en": "polarization",
      "ex": "La polarisation du débat public inquiète les analystes."
    },
    {
      "fr": "un clivage",
      "ph": "[klee-VAHZH]",
      "en": "a divide, a split",
      "ex": "Ce sujet crée un clivage profond entre les partis."
    },
    {
      "fr": "l'abstention",
      "ph": "[ahb-stahn-see-OHN]",
      "en": "abstention (not voting)",
      "ex": "L'abstention a atteint un niveau record aux dernières élections."
    },
    {
      "fr": "une réforme",
      "ph": "[ray-FORM]",
      "en": "a reform",
      "ex": "La réforme des retraites continue de diviser l'opinion."
    },
    {
      "fr": "le pouvoir exécutif",
      "ph": "[poo-vwar ayg-zay-kew-TEEF]",
      "en": "the executive branch",
      "ex": "Le pouvoir exécutif a proposé un nouveau texte de loi."
    },
    {
      "fr": "la corruption",
      "ph": "[ko-rewp-see-OHN]",
      "en": "corruption",
      "ex": "La lutte contre la corruption reste une priorité affichée."
    },
    {
      "fr": "un parti d'opposition",
      "ph": "[par-TEE do-po-zee-see-OHN]",
      "en": "an opposition party",
      "ex": "Le parti d'opposition conteste vivement cette décision."
    },
    {
      "fr": "la légitimité",
      "ph": "[lay-zhee-tee-mee-TAY]",
      "en": "legitimacy",
      "ex": "Certains remettent en cause la légitimité du gouvernement."
    },
    {
      "fr": "l'électorat",
      "ph": "[lek-to-RAH]",
      "en": "the electorate",
      "ex": "L'électorat semble de plus en plus méfiant envers les élites."
    },
    {
      "fr": "un discours démagogique",
      "ph": "[dees-koor day-mah-go-ZHEEK]",
      "en": "demagogic speech",
      "ex": "Les analystes dénoncent un discours démagogique."
    },
    {
      "fr": "la gouvernance",
      "ph": "[goo-vair-NAHNS]",
      "en": "governance",
      "ex": "La qualité de la gouvernance locale s'est améliorée."
    },
    {
      "fr": "un projet de loi",
      "ph": "[pro-zheh deu lwah]",
      "en": "a bill (proposed law)",
      "ex": "Le projet de loi sera débattu au parlement la semaine prochaine."
    },
    {
      "fr": "l'ingérence",
      "ph": "[lan-zhay-RAHNS]",
      "en": "interference",
      "ex": "Le pays dénonce une ingérence étrangère dans ses affaires."
    },
    {
      "fr": "le consensus",
      "ph": "[kon-sahn-SEWS]",
      "en": "consensus",
      "ex": "Il est rare qu'un tel consensus émerge entre les partis."
    },
    {
      "fr": "la démocratie participative",
      "ph": "[day-mo-krah-SEE par-tee-see-pah-TEEV]",
      "en": "participatory democracy",
      "ex": "La démocratie participative gagne du terrain dans certaines municipalités."
    },
    {
      "fr": "trancher un débat",
      "ph": "[trahn-SHAY uhn day-BAH]",
      "en": "to settle a debate",
      "ex": "Le référendum devait trancher ce débat une fois pour toutes."
    },
    {
      "fr": "une coalition",
      "ph": "[ewn koh-ah-lee-SYO(n)]",
      "en": "a coalition",
      "ex": "Aucun parti n'ayant obtenu la majorité, une coalition a dû être formée."
    },
    {
      "fr": "le pouvoir législatif",
      "ph": "[luh poo-vwar lay-zhee-slah-TEEF]",
      "en": "legislative power",
      "ex": "Le pouvoir législatif est chargé de voter les lois proposées par le gouvernement."
    },
    {
      "fr": "un référendum",
      "ph": "[uh(n) ray-fay-ra(n)-DOM]",
      "en": "a referendum",
      "ex": "Le gouvernement envisage d'organiser un référendum sur la question."
    },
    {
      "fr": "une motion de censure",
      "ph": "[ewn moh-syo(n) duh sa(n)-SEWR]",
      "en": "a motion of no confidence",
      "ex": "L'opposition a déposé une motion de censure contre le gouvernement."
    },
    {
      "fr": "le clientélisme",
      "ph": "[luh klee-a(n)-tay-LEEZM]",
      "en": "clientelism / political patronage",
      "ex": "Le clientélisme continue de gangrener certaines pratiques électorales locales."
    },
    {
      "fr": "la cote de popularité",
      "ph": "[lah kot duh poh-pew-lah-ree-TAY]",
      "en": "approval rating",
      "ex": "La cote de popularité du président a chuté après ce scandale."
    },
    {
      "fr": "un lobby",
      "ph": "[uh(n) loh-BEE]",
      "en": "a lobby / interest group",
      "ex": "Le lobby agroalimentaire aurait fait pression pour que cette réforme soit retardée."
    },
    {
      "fr": "l'immunité parlementaire",
      "ph": "[lee-mew-nee-tay par-luh-ma(n)-TEHR]",
      "en": "parliamentary immunity",
      "ex": "Le député ne peut être poursuivi sans que son immunité parlementaire soit levée."
    },
    {
      "fr": "une manifestation",
      "ph": "[ewn mah-nee-fes-tah-SYO(n)]",
      "en": "a demonstration",
      "ex": "Une manifestation a rassemblé plusieurs milliers de personnes dans la capitale."
    },
    {
      "fr": "la société civile",
      "ph": "[lah so-syay-tay see-VEEL]",
      "en": "civil society",
      "ex": "La société civile joue un rôle croissant dans le débat public."
    },
    {
      "fr": "un régime autoritaire",
      "ph": "[uh(n) ray-zheem oh-toh-ree-TEHR]",
      "en": "an authoritarian regime",
      "ex": "Ce pays est passé progressivement d'une démocratie fragile à un régime autoritaire."
    },
    {
      "fr": "le populisme",
      "ph": "[luh poh-pew-LEEZM]",
      "en": "populism",
      "ex": "Le populisme prospère souvent sur la défiance envers les élites."
    },
    {
      "fr": "une alternance politique",
      "ph": "[ewn al-tehr-na(n)s poh-lee-TEEK]",
      "en": "a change of political power",
      "ex": "Le pays a connu une alternance politique pacifique après ces élections."
    },
    {
      "fr": "un bras de fer",
      "ph": "[uh(n) brah duh fehr]",
      "en": "a power struggle / standoff",
      "ex": "Un bras de fer oppose le gouvernement aux syndicats depuis des semaines."
    },
    {
      "fr": "décrédibiliser",
      "ph": "[day-kray-dee-bee-lee-ZAY]",
      "en": "to discredit",
      "ex": "Ses adversaires cherchent à le décrédibiliser à quelques mois du scrutin."
    },
    {
      "fr": "un climat délétère",
      "ph": "[uh(n) klee-mah day-lay-TEHR]",
      "en": "a toxic / harmful climate",
      "ex": "Ces propos ont contribué à instaurer un climat délétère au sein de l'Assemblée."
    },
    {
      "fr": "redorer son blason",
      "ph": "[ruh-doh-ray so(n) blah-ZO(n)]",
      "en": "to polish / restore one's image",
      "ex": "Le parti espère redorer son blason avant les prochaines élections."
    }
  ],
  "literature": [
    {
      "fr": "une œuvre",
      "ph": "[ewn UHVR]",
      "en": "a (literary) work",
      "ex": "Cette œuvre a marqué toute une génération d'écrivains."
    },
    {
      "fr": "un récit",
      "ph": "[ray-SEE]",
      "en": "a narrative",
      "ex": "Le récit alterne entre passé et présent."
    },
    {
      "fr": "le narrateur",
      "ph": "[nah-rah-TEUR]",
      "en": "the narrator",
      "ex": "Le narrateur reste anonyme jusqu'à la dernière page."
    },
    {
      "fr": "une métaphore",
      "ph": "[may-tah-FOR]",
      "en": "a metaphor",
      "ex": "L'auteur utilise une métaphore filée tout au long du roman."
    },
    {
      "fr": "le sens figuré",
      "ph": "[sahns fee-gew-RAY]",
      "en": "figurative meaning",
      "ex": "Cette expression doit être comprise au sens figuré."
    },
    {
      "fr": "une intrigue",
      "ph": "[an-TREEG]",
      "en": "a plot",
      "ex": "L'intrigue se dénoue de façon inattendue."
    },
    {
      "fr": "le dénouement",
      "ph": "[day-noo-MAHN]",
      "en": "the ending, resolution",
      "ex": "Le dénouement du roman a surpris tous les lecteurs."
    },
    {
      "fr": "l'ambiguïté",
      "ph": "[ahn-bee-gew-ee-TAY]",
      "en": "ambiguity",
      "ex": "L'ambiguïté du personnage principal rend le texte fascinant."
    },
    {
      "fr": "une allégorie",
      "ph": "[ah-lay-go-REE]",
      "en": "an allegory",
      "ex": "Le roman peut se lire comme une allégorie du pouvoir."
    },
    {
      "fr": "le registre",
      "ph": "[reh-ZHEESTR]",
      "en": "the register (tone)",
      "ex": "L'auteur adopte un registre soutenu tout au long du texte."
    },
    {
      "fr": "évoquer",
      "ph": "[ay-vo-KAY]",
      "en": "to evoke",
      "ex": "Ce poème évoque la nostalgie d'un monde disparu."
    },
    {
      "fr": "sous-entendre",
      "ph": "[soo-zahn-TAHNDR]",
      "en": "to imply",
      "ex": "L'auteur sous-entend une critique de la société."
    },
    {
      "fr": "un chef-d'œuvre",
      "ph": "[shef-DUVR]",
      "en": "a masterpiece",
      "ex": "Ce roman est considéré comme un chef-d'œuvre de la littérature française."
    },
    {
      "fr": "l'ironie",
      "ph": "[lee-ro-NEE]",
      "en": "irony",
      "ex": "L'ironie du texte souligne l'absurdité de la situation."
    },
    {
      "fr": "la portée",
      "ph": "[por-TAY]",
      "en": "the significance, scope",
      "ex": "La portée philosophique de ce texte dépasse son époque."
    },
    {
      "fr": "un personnage complexe",
      "ph": "[pair-so-nazh kohn-PLEX]",
      "en": "a complex character",
      "ex": "Le protagoniste est un personnage complexe et contradictoire."
    },
    {
      "fr": "la quête identitaire",
      "ph": "[keht ee-dahn-tee-TAIR]",
      "en": "the search for identity",
      "ex": "Le roman explore la quête identitaire de son héroïne."
    },
    {
      "fr": "un procédé stylistique",
      "ph": "[pro-say-day stee-lees-TEEK]",
      "en": "a stylistic device",
      "ex": "La répétition est un procédé stylistique fréquent chez cet auteur."
    },
    {
      "fr": "déchiffrer",
      "ph": "[day-shee-FRAY]",
      "en": "to decipher",
      "ex": "Il faut déchiffrer les symboles cachés dans ce texte."
    },
    {
      "fr": "une œuvre engagée",
      "ph": "[uhvr ahn-gah-ZHAY]",
      "en": "a politically committed work",
      "ex": "Ce roman est une œuvre engagée contre l'injustice sociale."
    },
    {
      "fr": "le point de rupture",
      "ph": "[pwan deu rewp-TEWR]",
      "en": "the turning/breaking point",
      "ex": "Le point de rupture du récit survient au troisième chapitre."
    },
    {
      "fr": "un anti-héros",
      "ph": "[ahn-tee ay-RO]",
      "en": "an anti-hero",
      "ex": "Le personnage principal est un véritable anti-héros."
    },
    {
      "fr": "un protagoniste",
      "ph": "[uh(n) proh-tah-goh-NEEST]",
      "en": "a protagonist",
      "ex": "Le protagoniste est confronté à un dilemme moral tout au long du roman."
    },
    {
      "fr": "la trame narrative",
      "ph": "[lah trahm nar-rah-TEEV]",
      "en": "the narrative thread",
      "ex": "La trame narrative se complexifie à mesure que l'intrigue avance."
    },
    {
      "fr": "présager",
      "ph": "[pray-zah-ZHAY]",
      "en": "to foreshadow",
      "ex": "Ce détail en apparence anodin laisse présager le drame à venir."
    },
    {
      "fr": "une analepse",
      "ph": "[ewn ah-nah-LEPS]",
      "en": "a flashback",
      "ex": "L'auteur recourt à une analepse pour que le passé du personnage soit éclairé."
    },
    {
      "fr": "une prolepse",
      "ph": "[ewn proh-LEPS]",
      "en": "a flash-forward",
      "ex": "Une brève prolepse dévoile au lecteur l'issue tragique du récit."
    },
    {
      "fr": "le point de vue narratif",
      "ph": "[luh pwa(n) duh vew nar-rah-TEEF]",
      "en": "the narrative point of view",
      "ex": "Le point de vue narratif change au fil des chapitres, ce qui déstabilise le lecteur."
    },
    {
      "fr": "un monologue intérieur",
      "ph": "[uh(n) moh-noh-log a(n)-tay-RYUHR]",
      "en": "an interior monologue",
      "ex": "Le monologue intérieur permet d'accéder directement aux pensées du personnage."
    },
    {
      "fr": "la symbolique",
      "ph": "[lah sa(n)-boh-LEEK]",
      "en": "the symbolism",
      "ex": "La symbolique de la couleur rouge traverse tout le roman."
    },
    {
      "fr": "une satire",
      "ph": "[ewn sah-TEER]",
      "en": "a satire",
      "ex": "Ce texte est une satire mordante de la bourgeoisie de l'époque."
    },
    {
      "fr": "le pathos",
      "ph": "[luh pah-TOS]",
      "en": "pathos",
      "ex": "L'auteur use du pathos pour que le lecteur éprouve de la compassion."
    },
    {
      "fr": "l'intertextualité",
      "ph": "[la(n)-tehr-tex-twah-lee-TAY]",
      "en": "intertextuality",
      "ex": "L'intertextualité de l'œuvre invite le lecteur à convoquer d'autres textes."
    },
    {
      "fr": "un leitmotiv",
      "ph": "[lite-moh-TEEF]",
      "en": "a leitmotif",
      "ex": "La solitude revient comme un leitmotiv tout au long du recueil."
    },
    {
      "fr": "la vraisemblance",
      "ph": "[lah vreh-sa(n)-BLA(n)s]",
      "en": "verisimilitude / plausibility",
      "ex": "Certains critiques ont reproché à ce roman de manquer de vraisemblance."
    },
    {
      "fr": "une œuvre autobiographique",
      "ph": "[ewn uhvr oh-toh-byoh-grah-FEEK]",
      "en": "an autobiographical work",
      "ex": "Il s'agit d'une œuvre autobiographique dans laquelle l'auteur règle ses comptes avec son passé."
    },
    {
      "fr": "la polysémie",
      "ph": "[lah poh-lee-say-MEE]",
      "en": "polysemy",
      "ex": "La polysémie du titre autorise plusieurs interprétations."
    },
    {
      "fr": "un retournement de situation",
      "ph": "[uh(n) ruh-toor-nuh-ma(n) duh see-twah-syo(n)]",
      "en": "a plot twist",
      "ex": "Le retournement de situation final surprend même le lecteur le plus attentif."
    },
    {
      "fr": "une mise en abyme",
      "ph": "[ewn meez ah(n) ah-BEEM]",
      "en": "a story within a story",
      "ex": "Le roman contient une mise en abyme puisque le personnage principal écrit lui-même un livre."
    }
  ],
  "science": [
    {
      "fr": "la recherche",
      "ph": "[reu-SHAIRSH]",
      "en": "research",
      "ex": "La recherche fondamentale manque souvent de financement."
    },
    {
      "fr": "une découverte",
      "ph": "[day-koo-VAIRT]",
      "en": "a discovery",
      "ex": "Cette découverte pourrait révolutionner la médecine."
    },
    {
      "fr": "l'intelligence artificielle",
      "ph": "[lan-tay-lee-ZHAHNS ar-tee-fee-see-EL]",
      "en": "artificial intelligence",
      "ex": "L'intelligence artificielle transforme de nombreux secteurs."
    },
    {
      "fr": "un essai clinique",
      "ph": "[ay-say klee-NEEK]",
      "en": "a clinical trial",
      "ex": "Le vaccin est actuellement en phase d'essai clinique."
    },
    {
      "fr": "démontrer",
      "ph": "[day-mon-TRAY]",
      "en": "to demonstrate, prove",
      "ex": "L'étude démontre un lien entre les deux phénomènes."
    },
    {
      "fr": "une hypothèse",
      "ph": "[ee-po-TEZ]",
      "en": "a hypothesis",
      "ex": "Les chercheurs ont formulé une nouvelle hypothèse."
    },
    {
      "fr": "un algorithme",
      "ph": "[al-go-REETM]",
      "en": "an algorithm",
      "ex": "Cet algorithme est capable d'apprendre de ses erreurs."
    },
    {
      "fr": "l'éthique scientifique",
      "ph": "[lay-teek see-ahn-tee-FEEK]",
      "en": "scientific ethics",
      "ex": "L'éthique scientifique impose des limites strictes à la recherche."
    },
    {
      "fr": "un brevet",
      "ph": "[breu-VEH]",
      "en": "a patent",
      "ex": "L'entreprise a déposé un brevet pour cette technologie."
    },
    {
      "fr": "reproductible",
      "ph": "[reu-pro-dewk-TEEBL]",
      "en": "reproducible",
      "ex": "Les résultats doivent être reproductibles pour être validés."
    },
    {
      "fr": "le réchauffement climatique",
      "ph": "[ray-sho-feu-MAHN klee-mah-TEEK]",
      "en": "climate change, warming",
      "ex": "Le réchauffement climatique s'accélère plus vite que prévu."
    },
    {
      "fr": "une avancée technologique",
      "ph": "[ah-vahn-SAY tek-no-lo-ZHEEK]",
      "en": "a technological advance",
      "ex": "Cette avancée technologique était impensable il y a dix ans."
    },
    {
      "fr": "les données",
      "ph": "[do-NAY]",
      "en": "data",
      "ex": "Les données doivent être analysées avec rigueur."
    },
    {
      "fr": "une percée",
      "ph": "[pair-SAY]",
      "en": "a breakthrough",
      "ex": "Les scientifiques annoncent une percée majeure dans ce domaine."
    },
    {
      "fr": "génétiquement modifié",
      "ph": "[zhay-nay-teek-MAHN mo-dee-fee-AY]",
      "en": "genetically modified",
      "ex": "Ces cultures sont génétiquement modifiées pour résister aux parasites."
    },
    {
      "fr": "controversé",
      "ph": "[kon-tro-vair-SAY]",
      "en": "controversial",
      "ex": "Ce sujet reste extrêmement controversé au sein de la communauté scientifique."
    },
    {
      "fr": "valider",
      "ph": "[vah-lee-DAY]",
      "en": "to validate",
      "ex": "Il faut que ces résultats soient validés par d'autres équipes."
    },
    {
      "fr": "la biotechnologie",
      "ph": "[bee-oh-tek-no-lo-ZHEE]",
      "en": "biotechnology",
      "ex": "La biotechnologie ouvre de nouvelles perspectives thérapeutiques."
    },
    {
      "fr": "un capteur",
      "ph": "[kap-TEUR]",
      "en": "a sensor",
      "ex": "Le dispositif est équipé de capteurs très sensibles."
    },
    {
      "fr": "l'exploration spatiale",
      "ph": "[lex-plo-rah-see-OHN spah-see-AL]",
      "en": "space exploration",
      "ex": "L'exploration spatiale relance l'intérêt pour l'astrophysique."
    },
    {
      "fr": "mener une étude",
      "ph": "[meu-NAY ewn ay-TEWD]",
      "en": "to conduct a study",
      "ex": "L'équipe a mené une étude sur plusieurs années."
    },
    {
      "fr": "les répercussions",
      "ph": "[ray-pair-kew-see-OHN]",
      "en": "repercussions, consequences",
      "ex": "Cette technologie pourrait avoir des répercussions imprévues."
    },
    {
      "fr": "un chercheur",
      "ph": "[uh(n) shehr-SHUHR]",
      "en": "a researcher",
      "ex": "Le chercheur a consacré dix ans à cette question avant d'aboutir à des résultats concluants."
    },
    {
      "fr": "une expérience",
      "ph": "[ewn ex-pay-RYA(n)s]",
      "en": "an experiment",
      "ex": "L'expérience a été menée dans des conditions strictement contrôlées."
    },
    {
      "fr": "le protocole expérimental",
      "ph": "[luh proh-toh-kol ex-pay-ree-ma(n)-TAL]",
      "en": "the experimental protocol",
      "ex": "Le protocole expérimental a été validé par un comité indépendant."
    },
    {
      "fr": "un échantillon",
      "ph": "[uh(n) ay-sha(n)-tee-YO(n)]",
      "en": "a sample",
      "ex": "L'étude repose sur un échantillon jugé trop restreint par certains scientifiques."
    },
    {
      "fr": "la marge d'erreur",
      "ph": "[lah marzh deh-RUHR]",
      "en": "the margin of error",
      "ex": "Compte tenu de la marge d'erreur, ces résultats doivent être interprétés avec prudence."
    },
    {
      "fr": "une variable",
      "ph": "[ewn vah-RYAHBL]",
      "en": "a variable",
      "ex": "Les chercheurs ont isolé chaque variable afin d'en mesurer l'effet."
    },
    {
      "fr": "la corrélation",
      "ph": "[lah koh-ray-lah-SYO(n)]",
      "en": "the correlation",
      "ex": "Il ne faut pas confondre corrélation et causalité, aussi tentant que cela puisse être."
    },
    {
      "fr": "un biais cognitif",
      "ph": "[uh(n) byeh kog-nee-TEEF]",
      "en": "a cognitive bias",
      "ex": "Ce biais cognitif pousse les individus à privilégier les informations qui confirment leurs croyances."
    },
    {
      "fr": "un comité d'éthique",
      "ph": "[uh(n) koh-mee-tay day-TEEK]",
      "en": "an ethics committee",
      "ex": "Aucune expérimentation sur l'humain ne peut débuter sans que l'aval d'un comité d'éthique soit obtenu."
    },
    {
      "fr": "la modélisation",
      "ph": "[lah moh-day-lee-zah-SYO(n)]",
      "en": "modeling",
      "ex": "La modélisation climatique permet d'anticiper les conséquences du réchauffement."
    },
    {
      "fr": "un consensus scientifique",
      "ph": "[uh(n) ko(n)-sa(n)-sews sya(n)-tee-FEEK]",
      "en": "a scientific consensus",
      "ex": "Il existe un large consensus scientifique sur l'origine humaine du phénomène."
    },
    {
      "fr": "la biodiversité",
      "ph": "[lah byoh-dee-vehr-see-TAY]",
      "en": "biodiversity",
      "ex": "La biodiversité marine est directement menacée par la pollution plastique."
    },
    {
      "fr": "une pandémie",
      "ph": "[ewn pa(n)-day-MEE]",
      "en": "a pandemic",
      "ex": "La pandémie a considérablement accéléré la recherche vaccinale."
    },
    {
      "fr": "le principe de précaution",
      "ph": "[luh pra(n)-seep duh pray-koh-SYO(n)]",
      "en": "the precautionary principle",
      "ex": "Le principe de précaution justifie l'interdiction provisoire de cette substance."
    },
    {
      "fr": "la vulgarisation scientifique",
      "ph": "[lah vewl-gah-ree-zah-syo(n) sya(n)-tee-FEEK]",
      "en": "science popularization",
      "ex": "Cette chaîne s'est spécialisée dans la vulgarisation scientifique à destination du grand public."
    },
    {
      "fr": "la robotique",
      "ph": "[lah roh-boh-TEEK]",
      "en": "robotics",
      "ex": "La robotique révolutionne aussi bien l'industrie que la chirurgie."
    },
    {
      "fr": "le séquençage génétique",
      "ph": "[luh say-ka(n)-sazh zhay-nay-TEEK]",
      "en": "genetic sequencing",
      "ex": "Le séquençage génétique a permis d'identifier rapidement le nouveau variant."
    }
  ],
  "immigration": [
    {
      "fr": "l'identité culturelle",
      "ph": "[lee-dahn-tee-TAY kewl-tew-REL]",
      "en": "cultural identity",
      "ex": "L'identité culturelle évolue au contact d'autres sociétés."
    },
    {
      "fr": "s'intégrer",
      "ph": "[san-tay-GRAY]",
      "en": "to integrate (oneself)",
      "ex": "Il n'est pas toujours facile de s'intégrer dans une société différente."
    },
    {
      "fr": "la diversité",
      "ph": "[dee-vair-see-TAY]",
      "en": "diversity",
      "ex": "La diversité culturelle enrichit le tissu social."
    },
    {
      "fr": "un préjugé",
      "ph": "[pray-zhew-ZHAY]",
      "en": "a prejudice",
      "ex": "Ces préjugés persistent malgré les campagnes de sensibilisation."
    },
    {
      "fr": "la discrimination",
      "ph": "[dees-kree-mee-nah-see-OHN]",
      "en": "discrimination",
      "ex": "La loi interdit toute forme de discrimination à l'embauche."
    },
    {
      "fr": "l'appartenance",
      "ph": "[lah-par-teu-NAHNS]",
      "en": "belonging",
      "ex": "Le sentiment d'appartenance à une communauté rassure certains individus."
    },
    {
      "fr": "la cohabitation",
      "ph": "[ko-ah-bee-tah-see-OHN]",
      "en": "coexistence",
      "ex": "La cohabitation entre différentes cultures n'est pas sans tensions."
    },
    {
      "fr": "le repli identitaire",
      "ph": "[reu-plee ee-dahn-tee-TAIR]",
      "en": "identity withdrawal, retreat",
      "ex": "Le repli identitaire inquiète de nombreux sociologues."
    },
    {
      "fr": "la mixité sociale",
      "ph": "[meex-ee-TAY so-see-AL]",
      "en": "social mixing, diversity",
      "ex": "La mixité sociale reste un enjeu majeur dans certains quartiers."
    },
    {
      "fr": "accueillir",
      "ph": "[ah-keu-YEER]",
      "en": "to welcome, take in",
      "ex": "Ce pays a longtemps accueilli des populations venues d'ailleurs."
    },
    {
      "fr": "un ressortissant",
      "ph": "[reu-sor-tee-SAHN]",
      "en": "a national (of a country)",
      "ex": "Les ressortissants étrangers doivent obtenir un titre de séjour."
    },
    {
      "fr": "la citoyenneté",
      "ph": "[see-twa-yen-TAY]",
      "en": "citizenship",
      "ex": "Elle a obtenu la citoyenneté après dix ans de résidence."
    },
    {
      "fr": "le communautarisme",
      "ph": "[ko-mew-noh-tah-REESM]",
      "en": "communitarianism, sectarianism",
      "ex": "Certains dénoncent une montée du communautarisme."
    },
    {
      "fr": "la laïcité",
      "ph": "[lah-ee-see-TAY]",
      "en": "secularism",
      "ex": "La laïcité est un principe fondamental de la République."
    },
    {
      "fr": "s'assimiler",
      "ph": "[sah-see-mee-LAY]",
      "en": "to assimilate",
      "ex": "Certains estiment qu'il faut s'assimiler pleinement à la culture d'accueil."
    },
    {
      "fr": "la xénophobie",
      "ph": "[zay-no-fo-BEE]",
      "en": "xenophobia",
      "ex": "La montée de la xénophobie inquiète les associations."
    },
    {
      "fr": "une double appartenance",
      "ph": "[doobl ah-par-teu-NAHNS]",
      "en": "dual belonging, identity",
      "ex": "Beaucoup revendiquent une double appartenance culturelle."
    },
    {
      "fr": "le vivre-ensemble",
      "ph": "[veevr ahn-SAHNBL]",
      "en": "living together (social harmony)",
      "ex": "Le vivre-ensemble repose sur le respect mutuel."
    },
    {
      "fr": "marginaliser",
      "ph": "[mar-zhee-nah-lee-ZAY]",
      "en": "to marginalize",
      "ex": "Certaines politiques marginalisent involontairement des minorités."
    },
    {
      "fr": "l'exil",
      "ph": "[lex-EEL]",
      "en": "exile",
      "ex": "L'écrivain a passé vingt ans en exil."
    },
    {
      "fr": "le déracinement",
      "ph": "[day-rah-seen-MAHN]",
      "en": "uprooting",
      "ex": "Le déracinement est souvent difficile à surmonter psychologiquement."
    },
    {
      "fr": "la tolérance",
      "ph": "[to-lay-RAHNS]",
      "en": "tolerance",
      "ex": "La tolérance envers les différences reste un idéal à atteindre."
    },
    {
      "fr": "un demandeur d'asile",
      "ph": "[uh(n) duh-ma(n)-duhr dah-ZEEL]",
      "en": "an asylum seeker",
      "ex": "Le demandeur d'asile attend depuis des mois une réponse de l'administration."
    },
    {
      "fr": "un réfugié",
      "ph": "[uh(n) ray-few-ZHYAY]",
      "en": "a refugee",
      "ex": "Des milliers de réfugiés ont trouvé refuge dans ce pays voisin."
    },
    {
      "fr": "un migrant clandestin",
      "ph": "[uh(n) mee-gra(n) kla(n)-des-TA(n)]",
      "en": "an undocumented migrant",
      "ex": "Les autorités peinent à recenser le nombre exact de migrants clandestins."
    },
    {
      "fr": "la régularisation",
      "ph": "[lah ray-gew-lah-ree-zah-SYO(n)]",
      "en": "regularization (of status)",
      "ex": "Il a obtenu la régularisation de sa situation après plusieurs années de procédure."
    },
    {
      "fr": "un titre de séjour",
      "ph": "[uh(n) teetr duh say-ZHOOR]",
      "en": "a residence permit",
      "ex": "Sans titre de séjour valide, il lui est impossible de travailler légalement."
    },
    {
      "fr": "l'exode",
      "ph": "[lex-OD]",
      "en": "the exodus",
      "ex": "La guerre a provoqué l'exode massif de la population civile."
    },
    {
      "fr": "le pays d'accueil",
      "ph": "[luh pay-ee dah-KUHY]",
      "en": "the host country",
      "ex": "S'intégrer suppose que la langue du pays d'accueil soit apprise le plus tôt possible."
    },
    {
      "fr": "le pays d'origine",
      "ph": "[luh pay-ee doh-ree-ZHEEN]",
      "en": "the country of origin",
      "ex": "Beaucoup gardent des liens étroits avec leur pays d'origine."
    },
    {
      "fr": "une politique migratoire",
      "ph": "[ewn poh-lee-teek mee-grah-TWAHR]",
      "en": "a migration policy",
      "ex": "La politique migratoire européenne fait l'objet de vives tensions entre États membres."
    },
    {
      "fr": "le regroupement familial",
      "ph": "[luh ruh-groop-ma(n) fah-mee-LYAL]",
      "en": "family reunification",
      "ex": "Le regroupement familial permet à un ressortissant étranger de faire venir ses proches."
    },
    {
      "fr": "l'expulsion",
      "ph": "[lex-pewl-SYO(n)]",
      "en": "deportation / expulsion",
      "ex": "Son expulsion a été suspendue à la suite d'un recours devant le tribunal."
    },
    {
      "fr": "la naturalisation",
      "ph": "[lah nah-tew-rah-lee-zah-SYO(n)]",
      "en": "naturalization",
      "ex": "Après dix ans de résidence, elle a enfin obtenu sa naturalisation."
    },
    {
      "fr": "un apatride",
      "ph": "[uh(n) ah-pah-TREED]",
      "en": "a stateless person",
      "ex": "Un apatride ne bénéficie de la protection d'aucun État."
    },
    {
      "fr": "le multiculturalisme",
      "ph": "[luh mewl-tee-kewl-tew-rah-LEEZM]",
      "en": "multiculturalism",
      "ex": "Le multiculturalisme est perçu tantôt comme une richesse, tantôt comme un défi."
    },
    {
      "fr": "l'insertion sociale",
      "ph": "[la(n)-sehr-syo(n) so-SYAL]",
      "en": "social insertion / inclusion",
      "ex": "Ces associations œuvrent pour que l'insertion sociale des nouveaux arrivants soit facilitée."
    },
    {
      "fr": "stigmatiser",
      "ph": "[steeg-mah-tee-ZAY]",
      "en": "to stigmatize",
      "ex": "Il est regrettable que certains discours stigmatisent une partie de la population."
    },
    {
      "fr": "un choc culturel",
      "ph": "[uh(n) shok kewl-tew-REL]",
      "en": "a culture shock",
      "ex": "Elle a d'abord vécu un véritable choc culturel en arrivant dans ce pays."
    }
  ],
  "law": [
    {
      "fr": "un droit fondamental",
      "ph": "[drwah fon-dah-mahn-TAL]",
      "en": "a fundamental right",
      "ex": "La liberté d'expression est un droit fondamental."
    },
    {
      "fr": "la justice",
      "ph": "[zhew-STEES]",
      "en": "justice",
      "ex": "La justice doit être rendue de manière impartiale."
    },
    {
      "fr": "un tribunal",
      "ph": "[tree-bew-NAL]",
      "en": "a court",
      "ex": "L'affaire a été portée devant le tribunal."
    },
    {
      "fr": "plaider",
      "ph": "[pleh-DAY]",
      "en": "to plead (a case)",
      "ex": "L'avocat a plaidé la légitime défense."
    },
    {
      "fr": "un délit",
      "ph": "[day-LEE]",
      "en": "an offense (minor crime)",
      "ex": "Ce délit est passible d'une amende."
    },
    {
      "fr": "un crime",
      "ph": "[kreem]",
      "en": "a crime (serious)",
      "ex": "Ce crime a bouleversé l'opinion publique."
    },
    {
      "fr": "la peine",
      "ph": "[pen]",
      "en": "the sentence, punishment",
      "ex": "La peine encourue peut aller jusqu'à dix ans de prison."
    },
    {
      "fr": "présumé innocent",
      "ph": "[pray-zew-MAY ee-no-SAHN]",
      "en": "presumed innocent",
      "ex": "Tout accusé est présumé innocent jusqu'à sa condamnation."
    },
    {
      "fr": "un jugement",
      "ph": "[zhewzh-MAHN]",
      "en": "a judgment, ruling",
      "ex": "Le jugement sera rendu la semaine prochaine."
    },
    {
      "fr": "faire appel",
      "ph": "[fair ah-PEL]",
      "en": "to appeal (a ruling)",
      "ex": "Son avocat a décidé de faire appel de la décision."
    },
    {
      "fr": "la législation",
      "ph": "[lay-zhees-lah-see-OHN]",
      "en": "legislation",
      "ex": "La législation en vigueur reste floue sur ce point."
    },
    {
      "fr": "abroger",
      "ph": "[ah-bro-ZHAY]",
      "en": "to repeal",
      "ex": "Le parlement envisage d'abroger cette loi controversée."
    },
    {
      "fr": "la déontologie",
      "ph": "[day-on-to-lo-ZHEE]",
      "en": "professional ethics, code of conduct",
      "ex": "Chaque profession possède son propre code de déontologie."
    },
    {
      "fr": "les droits de l'homme",
      "ph": "[drwah deu lom]",
      "en": "human rights",
      "ex": "Cette organisation défend les droits de l'homme dans le monde entier."
    },
    {
      "fr": "moralement condamnable",
      "ph": "[mo-rahl-MAHN kon-dahm-NAHBL]",
      "en": "morally reprehensible",
      "ex": "Certains actes légaux restent moralement condamnables."
    },
    {
      "fr": "la responsabilité pénale",
      "ph": "[reh-spon-sah-bee-lee-TAY pay-NAL]",
      "en": "criminal liability",
      "ex": "La responsabilité pénale d'un mineur diffère de celle d'un adulte."
    },
    {
      "fr": "un dilemme éthique",
      "ph": "[dee-lem ay-TEEK]",
      "en": "an ethical dilemma",
      "ex": "Les médecins font parfois face à de véritables dilemmes éthiques."
    },
    {
      "fr": "enfreindre",
      "ph": "[ahn-FRANDR]",
      "en": "to breach, violate",
      "ex": "Il a enfreint plusieurs clauses de son contrat."
    },
    {
      "fr": "la clause de confidentialité",
      "ph": "[klohz deu kon-fee-dahn-see-ah-lee-TAY]",
      "en": "confidentiality clause",
      "ex": "Il a signé une clause de confidentialité stricte."
    },
    {
      "fr": "un vide juridique",
      "ph": "[veed zhew-ree-DEEK]",
      "en": "a legal loophole, gap",
      "ex": "Ce vide juridique profite à certaines entreprises peu scrupuleuses."
    },
    {
      "fr": "légiférer",
      "ph": "[lay-zhee-fay-RAY]",
      "en": "to legislate",
      "ex": "Il est urgent que le parlement légifère sur ce sujet."
    },
    {
      "fr": "la présomption d'innocence",
      "ph": "[pray-zomp-see-OHN dee-no-SAHNS]",
      "en": "presumption of innocence",
      "ex": "La présomption d'innocence est un principe cardinal du droit."
    },
    {
      "fr": "un avocat",
      "ph": "[uh(n) ah-voh-KAH]",
      "en": "a lawyer",
      "ex": "Son avocat a plaidé la légitime défense devant la cour."
    },
    {
      "fr": "un procureur",
      "ph": "[uh(n) proh-kew-RUHR]",
      "en": "a prosecutor",
      "ex": "Le procureur a requis une peine de cinq ans de prison."
    },
    {
      "fr": "un magistrat",
      "ph": "[uh(n) mah-zhee-STRAH]",
      "en": "a magistrate / judge",
      "ex": "Le magistrat a estimé que les preuves apportées étaient insuffisantes."
    },
    {
      "fr": "un témoin",
      "ph": "[uh(n) tay-MWA(n)]",
      "en": "a witness",
      "ex": "Le témoin a été entendu à huis clos afin que son identité soit protégée."
    },
    {
      "fr": "une preuve",
      "ph": "[ewn pruhv]",
      "en": "evidence / proof",
      "ex": "Aucune preuve tangible n'a été apportée à l'appui de cette accusation."
    },
    {
      "fr": "un verdict",
      "ph": "[uh(n) vehr-DEEKT]",
      "en": "a verdict",
      "ex": "Le verdict sera rendu après plusieurs jours de délibération."
    },
    {
      "fr": "la prescription",
      "ph": "[lah pres-kreep-SYO(n)]",
      "en": "the statute of limitations",
      "ex": "Les faits sont désormais couverts par la prescription."
    },
    {
      "fr": "l'incarcération",
      "ph": "[la(n)-kar-say-rah-SYO(n)]",
      "en": "incarceration",
      "ex": "Son incarcération a duré près de deux ans avant que son procès ne s'ouvre."
    },
    {
      "fr": "un casier judiciaire",
      "ph": "[uh(n) kah-zyay zhew-dee-SYEHR]",
      "en": "a criminal record",
      "ex": "Il a été licencié après la découverte de son casier judiciaire."
    },
    {
      "fr": "la garde à vue",
      "ph": "[lah gard ah vew]",
      "en": "police custody",
      "ex": "Le suspect a été placé en garde à vue pendant quarante-huit heures."
    },
    {
      "fr": "une infraction",
      "ph": "[ewn a(n)-frak-SYO(n)]",
      "en": "an offense / violation",
      "ex": "Cette infraction au code de la route lui a coûté son permis."
    },
    {
      "fr": "un contrat",
      "ph": "[uh(n) ko(n)-TRAH]",
      "en": "a contract",
      "ex": "Un contrat ne peut être rompu unilatéralement sans qu'un motif légitime soit invoqué."
    },
    {
      "fr": "la jurisprudence",
      "ph": "[lah zhew-rees-prew-DA(n)s]",
      "en": "case law",
      "ex": "Cette décision fait désormais jurisprudence en la matière."
    },
    {
      "fr": "un litige",
      "ph": "[uh(n) lee-TEEZH]",
      "en": "a dispute / litigation",
      "ex": "Les deux parties ont préféré régler leur litige à l'amiable."
    },
    {
      "fr": "une amende",
      "ph": "[ewn ah-MA(n)d]",
      "en": "a fine",
      "ex": "Il a été condamné à une lourde amende pour fraude fiscale."
    },
    {
      "fr": "la mise en examen",
      "ph": "[lah meez ah(n) ehg-zah-MA(n)]",
      "en": "being placed under formal investigation",
      "ex": "Sa mise en examen a été confirmée par le juge d'instruction."
    },
    {
      "fr": "une circonstance atténuante",
      "ph": "[ewn seer-ko(n)-sta(n)s ah-tay-NWAHNT]",
      "en": "a mitigating circumstance",
      "ex": "Le tribunal a retenu une circonstance atténuante en raison de son jeune âge."
    }
  ],
  "career": [
    {
      "fr": "un entretien d'embauche",
      "ph": "[ahn-treu-tee-AN dahn-BOSH]",
      "en": "a job interview",
      "ex": "Elle se prépare pour un entretien d'embauche important."
    },
    {
      "fr": "postuler",
      "ph": "[pos-tew-LAY]",
      "en": "to apply (for a job)",
      "ex": "Il a postulé à plusieurs postes ce mois-ci."
    },
    {
      "fr": "un parcours professionnel",
      "ph": "[par-KOOR pro-feh-syo-NEL]",
      "en": "a professional/career path",
      "ex": "Son parcours professionnel est particulièrement atypique."
    },
    {
      "fr": "une reconversion",
      "ph": "[reu-kon-vair-see-OHN]",
      "en": "a career change",
      "ex": "Après quinze ans, elle a entamé une reconversion professionnelle."
    },
    {
      "fr": "les compétences",
      "ph": "[kon-pay-TAHNS]",
      "en": "skills",
      "ex": "Ce poste exige des compétences très spécifiques."
    },
    {
      "fr": "un atout",
      "ph": "[ah-TOO]",
      "en": "an asset, strength",
      "ex": "Sa maîtrise de plusieurs langues est un véritable atout."
    },
    {
      "fr": "une lettre de motivation",
      "ph": "[letr deu mo-tee-vah-see-OHN]",
      "en": "a cover letter",
      "ex": "Il a rédigé une lettre de motivation soignée."
    },
    {
      "fr": "l'ambition",
      "ph": "[lahm-bee-see-OHN]",
      "en": "ambition",
      "ex": "Son ambition l'a poussée à créer sa propre entreprise."
    },
    {
      "fr": "gravir les échelons",
      "ph": "[grah-VEER lay zay-sheu-LOHN]",
      "en": "to climb the ladder",
      "ex": "Elle a gravi les échelons rapidement dans cette entreprise."
    },
    {
      "fr": "un défi",
      "ph": "[day-FEE]",
      "en": "a challenge",
      "ex": "Ce nouveau poste représente un véritable défi."
    },
    {
      "fr": "le réseau professionnel",
      "ph": "[ray-zoh pro-feh-syo-NEL]",
      "en": "professional network",
      "ex": "Il faut que tu développes ton réseau professionnel."
    },
    {
      "fr": "l'épanouissement",
      "ph": "[lay-pah-noo-ees-MAHN]",
      "en": "fulfillment",
      "ex": "Elle recherche avant tout l'épanouissement personnel dans son travail."
    },
    {
      "fr": "un cadre dirigeant",
      "ph": "[kadr dee-ree-ZHAHN]",
      "en": "a top executive",
      "ex": "Il est devenu cadre dirigeant après dix ans dans la société."
    },
    {
      "fr": "la formation continue",
      "ph": "[for-mah-see-OHN kon-tee-NEW]",
      "en": "lifelong/continuing education",
      "ex": "La formation continue permet de rester compétitif sur le marché du travail."
    },
    {
      "fr": "le télétravail",
      "ph": "[tay-lay-trah-VYE]",
      "en": "remote work",
      "ex": "Le télétravail a profondément modifié les habitudes professionnelles."
    },
    {
      "fr": "un CV",
      "ph": "[say-VAY]",
      "en": "a resume, CV",
      "ex": "Il est important que ton CV soit clair et concis."
    },
    {
      "fr": "décrocher un poste",
      "ph": "[day-kro-SHAY uhn post]",
      "en": "to land a job",
      "ex": "Elle a fini par décrocher le poste dont elle rêvait."
    },
    {
      "fr": "l'équilibre vie professionnelle-vie privée",
      "ph": "[lay-kee-leebr vee pro-feh-syo-NEL vee pree-VAY]",
      "en": "work-life balance",
      "ex": "L'équilibre vie professionnelle-vie privée est essentiel à son bien-être."
    },
    {
      "fr": "une promotion",
      "ph": "[pro-mo-see-OHN]",
      "en": "a promotion",
      "ex": "Il espère obtenir une promotion d'ici la fin de l'année."
    },
    {
      "fr": "le marché du travail",
      "ph": "[mar-SHAY dew trah-VYE]",
      "en": "the job market",
      "ex": "Le marché du travail reste très compétitif dans ce secteur."
    },
    {
      "fr": "un préavis de démission",
      "ph": "[pray-ah-VEE deu day-mee-see-OHN]",
      "en": "resignation notice",
      "ex": "Elle doit respecter un préavis de démission de deux mois."
    },
    {
      "fr": "valoriser",
      "ph": "[vah-lo-ree-ZAY]",
      "en": "to highlight, showcase (skills)",
      "ex": "Il faut savoir valoriser ses compétences lors d'un entretien."
    },
    {
      "fr": "un recruteur",
      "ph": "[uh(n) ruh-krew-TUHR]",
      "en": "a recruiter",
      "ex": "Le recruteur a été particulièrement attentif à son parcours atypique."
    },
    {
      "fr": "une offre d'emploi",
      "ph": "[ewn ohfr da(n)-PLWAH]",
      "en": "a job posting",
      "ex": "Il a répondu à une offre d'emploi correspondant parfaitement à son profil."
    },
    {
      "fr": "un stage",
      "ph": "[uh(n) stazh]",
      "en": "an internship",
      "ex": "Ce stage lui a permis de découvrir les coulisses du métier."
    },
    {
      "fr": "un CDI",
      "ph": "[uh(n) say-day-EE]",
      "en": "a permanent contract",
      "ex": "Après deux CDD, elle a enfin décroché un CDI."
    },
    {
      "fr": "un CDD",
      "ph": "[uh(n) say-day-DAY]",
      "en": "a fixed-term contract",
      "ex": "Son CDD n'a pas été renouvelé faute de budget."
    },
    {
      "fr": "une prime",
      "ph": "[ewn preem]",
      "en": "a bonus",
      "ex": "Les employés ont touché une prime exceptionnelle en fin d'année."
    },
    {
      "fr": "démissionner",
      "ph": "[day-mee-syoh-NAY]",
      "en": "to resign",
      "ex": "Il a démissionné sans avoir de nouveau poste en vue."
    },
    {
      "fr": "une clause de mobilité",
      "ph": "[ewn klohz duh moh-bee-lee-TAY]",
      "en": "a mobility clause",
      "ex": "Son contrat comporte une clause de mobilité qu'il n'avait pas anticipée."
    },
    {
      "fr": "le mentorat",
      "ph": "[luh ma(n)-toh-RAH]",
      "en": "mentoring",
      "ex": "Le mentorat a joué un rôle déterminant dans son évolution professionnelle."
    },
    {
      "fr": "l'employabilité",
      "ph": "[la(n)-plwah-yah-bee-lee-TAY]",
      "en": "employability",
      "ex": "La formation continue permet de préserver son employabilité."
    },
    {
      "fr": "un poste vacant",
      "ph": "[uh(n) post vah-KA(n)]",
      "en": "a vacant position",
      "ex": "Aucun candidat interne ne correspondait au poste vacant."
    },
    {
      "fr": "la période d'essai",
      "ph": "[lah pay-ryod deh-SEH]",
      "en": "the probation period",
      "ex": "Il a été confirmé dans ses fonctions à l'issue de la période d'essai."
    },
    {
      "fr": "une compétence transférable",
      "ph": "[ewn ko(n)-pay-ta(n)s tra(n)s-fay-RAHBL]",
      "en": "a transferable skill",
      "ex": "La gestion de projet est une compétence transférable très recherchée."
    },
    {
      "fr": "le réseautage",
      "ph": "[luh ray-zoh-TAZH]",
      "en": "networking",
      "ex": "Le réseautage s'avère souvent aussi déterminant que le diplôme."
    },
    {
      "fr": "la mobilité professionnelle",
      "ph": "[lah moh-bee-lee-tay proh-feh-syoh-NEL]",
      "en": "professional mobility",
      "ex": "La mobilité professionnelle est de plus en plus valorisée par les employeurs."
    },
    {
      "fr": "un tremplin",
      "ph": "[uh(n) tra(n)-PLA(n)]",
      "en": "a stepping stone",
      "ex": "Ce premier emploi a servi de tremplin vers des responsabilités plus importantes."
    },
    {
      "fr": "la charge de travail",
      "ph": "[lah sharzh duh trah-VAHY]",
      "en": "workload",
      "ex": "La charge de travail s'est alourdie depuis que le service a été réorganisé."
    }
  ]
};

const FIB = {
  "greetings": [
    {
      "s": "_____, je m'appelle Sophie.",
      "b": "Bonjour",
      "h": "\"Hello\""
    },
    {
      "s": "Merci beaucoup ! — De _____.",
      "b": "rien",
      "h": "\"You're welcome\""
    },
    {
      "s": "Comment vous _____-vous?",
      "b": "appelez",
      "h": "\"What is your name?\""
    },
    {
      "s": "Enchanté! Je _____ Paul.",
      "b": "suis",
      "h": "\"I am\""
    },
    {
      "s": "_____ vous plaît, un café.",
      "b": "S'il",
      "h": "\"Please\""
    },
    {
      "s": "Ça _____ bien, merci.",
      "b": "va",
      "h": "\"It's going well\""
    },
    {
      "s": "Je ne _____ pas.",
      "b": "comprends",
      "h": "\"I don't understand\""
    },
    {
      "s": "Pouvez-vous _____?",
      "b": "répéter",
      "h": "\"Can you repeat?\""
    }
  ],
  "numbers": [
    {
      "s": "Il est _____ heures du matin.",
      "b": "dix",
      "h": "\"ten\""
    },
    {
      "s": "Combien ça _____?",
      "b": "coûte",
      "h": "\"How much does it cost?\""
    },
    {
      "s": "_____ est mon anniversaire.",
      "b": "Aujourd'hui",
      "h": "\"Today\""
    },
    {
      "s": "À _____ !",
      "b": "demain",
      "h": "\"Until tomorrow\""
    },
    {
      "s": "Il est _____ heures et demie.",
      "b": "trois",
      "h": "any number fits, e.g. \"three\""
    },
    {
      "s": "Le rendez-vous est lundi _____ .",
      "b": "matin",
      "h": "\"morning\""
    }
  ],
  "food": [
    {
      "s": "Je _____ une salade, s'il vous plaît.",
      "b": "voudrais",
      "h": "\"I would like\""
    },
    {
      "s": "C'est _____! Très bon!",
      "b": "délicieux",
      "h": "\"delicious\""
    },
    {
      "s": "L'_____, s'il vous plaît.",
      "b": "addition",
      "h": "\"The bill\""
    },
    {
      "s": "Un café et un _____, s'il vous plaît.",
      "b": "croissant",
      "h": "\"croissant\""
    },
    {
      "s": "De l'_____, s'il vous plaît.",
      "b": "eau",
      "h": "\"water\""
    },
    {
      "s": "Je suis _____.",
      "b": "végétarien",
      "h": "\"vegetarian\""
    },
    {
      "s": "Le _____ est chaud.",
      "b": "café",
      "h": "\"coffee\""
    }
  ],
  "travel": [
    {
      "s": "Où est la _____, s'il vous plaît?",
      "b": "gare",
      "h": "\"train station\""
    },
    {
      "s": "Tournez à _____ puis tout droit.",
      "b": "gauche",
      "h": "\"left\""
    },
    {
      "s": "Je suis _____, pouvez-vous m'aider?",
      "b": "perdu",
      "h": "\"lost\""
    },
    {
      "s": "Continuez tout _____.",
      "b": "droit",
      "h": "\"straight ahead\""
    },
    {
      "s": "Un billet aller-_____, s'il vous plaît.",
      "b": "retour",
      "h": "\"return\""
    },
    {
      "s": "Mon _____ est dans mon sac.",
      "b": "passeport",
      "h": "\"passport\""
    }
  ],
  "family": [
    {
      "s": "J'ai une sœur et un _____.",
      "b": "frère",
      "h": "\"brother\""
    },
    {
      "s": "Mes _____ habitent à Paris.",
      "b": "parents",
      "h": "\"parents\""
    },
    {
      "s": "J'ai vingt-cinq _____.",
      "b": "ans",
      "h": "\"years old\""
    },
    {
      "s": "Elle est _____ depuis deux ans.",
      "b": "mariée",
      "h": "\"married\""
    },
    {
      "s": "Mon père est _____.",
      "b": "médecin",
      "h": "any profession e.g. \"doctor\""
    }
  ],
  "shopping": [
    {
      "s": "Combien _____ cette robe?",
      "b": "coûte",
      "h": "\"costs\""
    },
    {
      "s": "Je _____ une veste bleue.",
      "b": "cherche",
      "h": "\"I'm looking for\""
    },
    {
      "s": "C'est trop _____.",
      "b": "cher",
      "h": "\"expensive\""
    },
    {
      "s": "Vous acceptez la _____?",
      "b": "carte",
      "h": "\"card\""
    },
    {
      "s": "Je voudrais _____ ce pantalon.",
      "b": "essayer",
      "h": "\"to try on\""
    }
  ],
  "home": [
    {
      "s": "Je me _____ à sept heures.",
      "b": "lève",
      "h": "\"get up\""
    },
    {
      "s": "La _____ est dans la cuisine.",
      "b": "table",
      "h": "\"table\""
    },
    {
      "s": "J'_____ à Londres.",
      "b": "habite",
      "h": "\"I live\""
    },
    {
      "s": "Je suis au premier _____.",
      "b": "étage",
      "h": "\"floor\""
    },
    {
      "s": "Fermez la _____, s'il vous plaît.",
      "b": "porte",
      "h": "\"door\""
    }
  ],
  "health": [
    {
      "s": "J'ai mal à la _____.",
      "b": "tête",
      "h": "\"head\""
    },
    {
      "s": "Je suis _____.",
      "b": "malade",
      "h": "\"ill\""
    },
    {
      "s": "Où est la _____?",
      "b": "pharmacie",
      "h": "\"pharmacy\""
    },
    {
      "s": "Appelez une _____!",
      "b": "ambulance",
      "h": "\"ambulance\""
    },
    {
      "s": "J'ai de la _____.",
      "b": "fièvre",
      "h": "\"fever\""
    }
  ],
  "routine": [
    {
      "s": "Je _____ à sept heures du matin.",
      "b": "me réveille",
      "h": "\"I wake up\""
    },
    {
      "s": "Il _____ les dents après le petit-déjeuner.",
      "b": "se brosse",
      "h": "\"brushes (his) teeth\""
    },
    {
      "s": "Nous prenons le _____ à midi.",
      "b": "déjeuner",
      "h": "\"lunch\""
    },
    {
      "s": "Elle part _____ à huit heures.",
      "b": "au travail",
      "h": "\"to work\""
    },
    {
      "s": "D'_____, je rentre à la maison à dix-huit heures.",
      "b": "habitude",
      "h": "\"usually\""
    },
    {
      "s": "Après le dîner, je fais la _____.",
      "b": "vaisselle",
      "h": "\"dishes\""
    },
    {
      "s": "Je me couche et je _____ bien.",
      "b": "dors",
      "h": "\"sleep\""
    }
  ],
  "work": [
    {
      "s": "Elle cherche un _____ depuis deux mois.",
      "b": "emploi",
      "h": "\"job\""
    },
    {
      "s": "Mon _____ est très sympathique.",
      "b": "patron",
      "h": "\"boss\""
    },
    {
      "s": "J'ai un _____ demain matin à neuf heures.",
      "b": "entretien",
      "h": "\"interview\""
    },
    {
      "s": "Il travaille à temps _____, vingt heures par semaine.",
      "b": "partiel",
      "h": "\"part-time\""
    },
    {
      "s": "Elle a beaucoup d'_____ dans ce domaine.",
      "b": "expérience",
      "h": "\"experience\""
    },
    {
      "s": "Nous avons une _____ importante cet après-midi.",
      "b": "réunion",
      "h": "\"meeting\""
    },
    {
      "s": "Il a décidé de _____ de son poste.",
      "b": "démissionner",
      "h": "\"resign\""
    }
  ],
  "hobbies": [
    {
      "s": "Le week-end, je fais du _____ dans le parc.",
      "b": "vélo",
      "h": "\"cycling\""
    },
    {
      "s": "Elle adore la _____, surtout les romans policiers.",
      "b": "lecture",
      "h": "\"reading\""
    },
    {
      "s": "Il joue d'un _____ : la guitare.",
      "b": "instrument",
      "h": "\"instrument\""
    },
    {
      "s": "Nous aimons faire de la _____ en montagne.",
      "b": "randonnée",
      "h": "\"hiking\""
    },
    {
      "s": "Mon passe-temps préféré est la _____.",
      "b": "peinture",
      "h": "\"painting\""
    },
    {
      "s": "Le samedi soir, nous allons au _____.",
      "b": "cinéma",
      "h": "\"cinema\""
    },
    {
      "s": "Elle aime _____ des plats italiens.",
      "b": "cuisiner",
      "h": "\"cook\""
    }
  ],
  "city": [
    {
      "s": "Je dois _____ de l'argent au distributeur.",
      "b": "retirer",
      "h": "\"withdraw\""
    },
    {
      "s": "Il faut _____ ce formulaire avant midi.",
      "b": "remplir",
      "h": "\"fill out\""
    },
    {
      "s": "Nous avons dû _____ pendant une heure à la poste.",
      "b": "faire la queue",
      "h": "\"wait in line\""
    },
    {
      "s": "Elle achète un _____ pour envoyer sa lettre.",
      "b": "timbre",
      "h": "\"stamp\""
    },
    {
      "s": "J'ai perdu ma _____ d'identité.",
      "b": "carte",
      "h": "\"ID card\""
    },
    {
      "s": "Pour un passeport, allez à la _____.",
      "b": "mairie",
      "h": "\"town hall\""
    },
    {
      "s": "Le _____ numéro trois est ouvert.",
      "b": "guichet",
      "h": "\"counter\""
    }
  ],
  "weather": [
    {
      "s": "Aujourd'hui, il fait très _____; prends un parapluie!",
      "b": "mauvais",
      "h": "\"bad (weather)\""
    },
    {
      "s": "En hiver, il _____ souvent dans les montagnes.",
      "b": "neige",
      "h": "\"snows\""
    },
    {
      "s": "La _____ annonce du soleil pour demain.",
      "b": "météo",
      "h": "\"weather forecast\""
    },
    {
      "s": "Au _____, les fleurs commencent à pousser.",
      "b": "printemps",
      "h": "\"spring\""
    },
    {
      "s": "Il faut _____ la nature pour les générations futures.",
      "b": "protéger",
      "h": "\"protect\""
    },
    {
      "s": "La _____ est de vingt-cinq degrés aujourd’hui.",
      "b": "température",
      "h": "\"temperature\""
    },
    {
      "s": "Le _____ souffle fort ce soir.",
      "b": "vent",
      "h": "\"wind\""
    }
  ],
  "past": [
    {
      "s": "_____, je suis allé au marché.",
      "b": "Hier",
      "h": "\"Yesterday\""
    },
    {
      "s": "Nous _____ voyagé en Italie l’année dernière.",
      "b": "avons",
      "h": "\"have (auxiliary)\""
    },
    {
      "s": "Elle _____ née à Paris en 1990.",
      "b": "est",
      "h": "\"is (auxiliary for être verbs)\""
    },
    {
      "s": "Je me _____ très bien de ce voyage.",
      "b": "souviens",
      "h": "\"remember\""
    },
    {
      "s": "Ils se sont _____ à l'université.",
      "b": "rencontrés",
      "h": "\"met\""
    },
    {
      "s": "As-tu _____ mangé ce plat?",
      "b": "déjà",
      "h": "\"already\""
    },
    {
      "s": "_____, les gens n'avaient pas de téléphone portable.",
      "b": "Autrefois",
      "h": "\"In the past\""
    }
  ],
  "future": [
    {
      "s": "_____, je vais visiter mes grands-parents.",
      "b": "Demain",
      "h": "\"Tomorrow\""
    },
    {
      "s": "Nous allons _____ en Grèce cet été.",
      "b": "voyager",
      "h": "\"travel\""
    },
    {
      "s": "Elle a l'_____ de changer de métier.",
      "b": "intention",
      "h": "\"intention\""
    },
    {
      "s": "Il faut _____ les billets à l'avance.",
      "b": "réserver",
      "h": "\"book/reserve\""
    },
    {
      "s": "J'_____ trouver un bon travail l'année prochaine.",
      "b": "espère",
      "h": "\"hope\""
    },
    {
      "s": "Elle _____ de vivre à l’étranger un jour.",
      "b": "rêve",
      "h": "\"dreams\""
    },
    {
      "s": "Nous devons nous _____ pour l’examen.",
      "b": "préparer",
      "h": "\"prepare\""
    }
  ],
  "opinions": [
    {
      "s": "_____, cette idée est excellente.",
      "b": "À mon avis",
      "h": "\"In my opinion\""
    },
    {
      "s": "Je ne suis pas _____ avec toi.",
      "b": "d'accord",
      "h": "\"in agreement\""
    },
    {
      "s": "Elle est très _____ de son travail.",
      "b": "fière",
      "h": "\"proud\""
    },
    {
      "s": "Il est _____ parce qu'il a raté son examen.",
      "b": "déçu",
      "h": "\"disappointed\""
    },
    {
      "s": "Franchement, je _____ que c'est une mauvaise idée.",
      "b": "pense",
      "h": "\"think\""
    },
    {
      "s": "Tu as _____; c’est une bonne solution.",
      "b": "raison",
      "h": "\"right\""
    },
    {
      "s": "Je _____ le café au thé.",
      "b": "préfère",
      "h": "\"prefer\""
    }
  ],
  "travel_b1": [
    {
      "s": "Nous avons fait un _____ inoubliable en Italie l'été dernier.",
      "b": "voyage",
      "h": "\"trip/journey\""
    },
    {
      "s": "Notre _____ à Lisbonne a duré une semaine entière.",
      "b": "séjour",
      "h": "\"stay\""
    },
    {
      "s": "À cause du _____, j'ai eu du mal à dormir les premiers jours.",
      "b": "décalage horaire",
      "h": "\"jet lag\""
    },
    {
      "s": "Nous avons dormi dans une _____ pour économiser de l'argent.",
      "b": "auberge de jeunesse",
      "h": "\"youth hostel\""
    },
    {
      "s": "J'ai _____ ma correspondance parce que le train est arrivé en retard.",
      "b": "raté",
      "h": "\"missed\""
    },
    {
      "s": "Nous nous sommes _____ dans les petites rues de la vieille ville.",
      "b": "perdus",
      "h": "\"got lost\""
    },
    {
      "s": "Il faut _____ de chaque instant pendant les vacances.",
      "b": "profiter",
      "h": "\"make the most (of)\""
    }
  ],
  "environment": [
    {
      "s": "Il faut _____ la planète pour les générations futures.",
      "b": "protéger",
      "h": "\"protect\""
    },
    {
      "s": "Le _____ climatique inquiète de plus en plus de scientifiques.",
      "b": "réchauffement",
      "h": "\"warming\""
    },
    {
      "s": "Nous devons _____ le verre, le papier et le plastique.",
      "b": "recycler",
      "h": "\"recycle\""
    },
    {
      "s": "Il ne faut pas _____ l'eau, surtout pendant les périodes de sécheresse.",
      "b": "gaspiller",
      "h": "\"waste\""
    },
    {
      "s": "Le panda géant est une espèce _____.",
      "b": "menacée",
      "h": "\"endangered\""
    },
    {
      "s": "Il est essentiel que nous _____ nos habitudes de consommation.",
      "b": "changions",
      "h": "\"change\" (subjunctive)"
    },
    {
      "s": "Selon _____, chacun doit agir pour protéger l'environnement.",
      "b": "moi",
      "h": "\"me\""
    },
    {
      "s": "La _____ détruit l'habitat de nombreuses espèces animales.",
      "b": "déforestation",
      "h": "\"deforestation\""
    }
  ],
  "media": [
    {
      "s": "Je regarde les _____ tous les soirs avant de dîner.",
      "b": "actualités",
      "h": "\"news\""
    },
    {
      "s": "Les jeunes passent beaucoup de temps sur les réseaux _____.",
      "b": "sociaux",
      "h": "\"social\" (networks)"
    },
    {
      "s": "Il faut vérifier si la source est _____ avant de partager une information.",
      "b": "fiable",
      "h": "\"reliable\""
    },
    {
      "s": "Les fausses _____ se répandent très vite sur internet.",
      "b": "nouvelles",
      "h": "\"news\" (fake news)"
    },
    {
      "s": "Je ne peux plus me passer de mon _____.",
      "b": "portable",
      "h": "\"mobile phone\""
    },
    {
      "s": "Cette _____ a des millions d'abonnés sur les réseaux sociaux.",
      "b": "influenceuse",
      "h": "\"influencer\" (fem.)"
    },
    {
      "s": "Beaucoup de gens _____ de leur téléphone au quotidien.",
      "b": "dépendent",
      "h": "\"depend\""
    }
  ],
  "education": [
    {
      "s": "J'ai enfin _____ mon examen de français après plusieurs tentatives.",
      "b": "réussi",
      "h": "\"passed\""
    },
    {
      "s": "Elle a dû _____ sa classe à cause de ses mauvaises notes.",
      "b": "redoubler",
      "h": "\"repeat a grade\""
    },
    {
      "s": "Il a obtenu son _____ l'année dernière.",
      "b": "diplôme",
      "h": "\"diploma/degree\""
    },
    {
      "s": "J'ai fait un _____ de trois mois dans une entreprise française.",
      "b": "stage",
      "h": "\"internship\""
    },
    {
      "s": "Elle a reçu une _____ pour étudier à l'étranger.",
      "b": "bourse",
      "h": "\"scholarship\""
    },
    {
      "s": "Mon _____ est de parler couramment le français d'ici un an.",
      "b": "objectif",
      "h": "\"goal\""
    },
    {
      "s": "Il faut _____ pour atteindre ses objectifs académiques.",
      "b": "persévérer",
      "h": "\"persevere\""
    }
  ],
  "relationships": [
    {
      "s": "Mes parents se _____ rarement, ils s'entendent très bien.",
      "b": "disputent",
      "h": "\"argue\""
    },
    {
      "s": "Ils se sont _____ après plusieurs jours de silence.",
      "b": "réconciliés",
      "h": "\"reconciled/made up\""
    },
    {
      "s": "C'était juste un _____, nous nous sommes vite expliqués.",
      "b": "malentendu",
      "h": "\"misunderstanding\""
    },
    {
      "s": "Je lui ai _____ son erreur car il s'est excusé sincèrement.",
      "b": "pardonné",
      "h": "\"forgiven\""
    },
    {
      "s": "Elle s'est sentie _____ quand son ami a répété son secret.",
      "b": "trahie",
      "h": "\"betrayed\""
    },
    {
      "s": "Si j'étais _____, je lui parlerais calmement.",
      "b": "toi",
      "h": "\"you\""
    },
    {
      "s": "Nous avons _____ le problème en discutant calmement.",
      "b": "réglé",
      "h": "\"resolved\""
    }
  ],
  "culture": [
    {
      "s": "Ce film est un véritable _____, selon la critique.",
      "b": "chef-d'œuvre",
      "h": "\"masterpiece\""
    },
    {
      "s": "L'_____ de ce roman est vraiment complexe et surprenante.",
      "b": "intrigue",
      "h": "\"plot\""
    },
    {
      "s": "Le _____ du film est très attachant malgré ses défauts.",
      "b": "personnage",
      "h": "\"character\""
    },
    {
      "s": "La fin du film était plutôt _____, je m'attendais à mieux.",
      "b": "décevante",
      "h": "\"disappointing\""
    },
    {
      "s": "Nous avons visité une _____ consacrée à Monet au musée.",
      "b": "exposition",
      "h": "\"exhibition\""
    },
    {
      "s": "Je te _____ vivement ce roman, il est captivant.",
      "b": "recommande",
      "h": "\"recommend\""
    },
    {
      "s": "À mon _____, ce film mérite vraiment un prix.",
      "b": "avis",
      "h": "\"opinion\""
    }
  ],
  "health_b1": [
    {
      "s": "Il faut que tu _____ davantage pour rester en bonne santé.",
      "b": "dormes",
      "h": "\"sleep\" (subjunctive)"
    },
    {
      "s": "Une alimentation _____ prévient de nombreuses maladies.",
      "b": "équilibrée",
      "h": "\"balanced\""
    },
    {
      "s": "Le médecin m'a donné un bon _____ pour réduire mon stress.",
      "b": "conseil",
      "h": "\"piece of advice\""
    },
    {
      "s": "Tu _____ faire plus attention à ta santé mentale.",
      "b": "devrais",
      "h": "\"should\" (conditional of devoir)"
    },
    {
      "s": "Il vaudrait _____ consulter un spécialiste avant de continuer.",
      "b": "mieux",
      "h": "\"better\""
    },
    {
      "s": "Il a enfin _____ à fumer après plusieurs tentatives.",
      "b": "renoncé",
      "h": "\"given up\""
    },
    {
      "s": "Je me sens complètement _____ après cette semaine chargée.",
      "b": "épuisé",
      "h": "\"exhausted\""
    }
  ],
  "future_plans_b1": [
    {
      "s": "Si j'_____ plus d'argent, je voyagerais beaucoup plus souvent.",
      "b": "avais",
      "h": "\"had\""
    },
    {
      "s": "Mon _____ est de vivre un jour en France.",
      "b": "rêve",
      "h": "\"dream\""
    },
    {
      "s": "J'_____ de déménager à l'étranger l'année prochaine.",
      "b": "envisage",
      "h": "\"am considering\""
    },
    {
      "s": "Si tout se passe _____, je partirai en septembre.",
      "b": "bien",
      "h": "\"well\""
    },
    {
      "s": "Nous aimerions nous _____ à la campagne un jour.",
      "b": "installer",
      "h": "\"settle down\""
    },
    {
      "s": "L'avenir est toujours _____, mais il faut rester optimiste.",
      "b": "incertain",
      "h": "\"uncertain\""
    },
    {
      "s": "Prends un parapluie, au cas _____ il pleuvrait.",
      "b": "où",
      "h": "\"in case\" (au cas où)"
    }
  ],
  "debate": [
    {
      "s": "Bien qu'il _____ tard, il continue de débattre.",
      "b": "soit",
      "h": "\"is\" (subjunctive after bien que)"
    },
    {
      "s": "Je doute qu'elle _____ raison sur ce point.",
      "b": "ait",
      "h": "\"has\" (subjunctive of avoir)"
    },
    {
      "s": "_____ ses efforts, il n'a pas réussi à convaincre le jury.",
      "b": "Malgré",
      "h": "\"despite\""
    },
    {
      "s": "Il faut que tu _____ tes arguments avant le débat.",
      "b": "prépares",
      "h": "\"prepare\" (subjunctive)"
    },
    {
      "s": "_____ , je ne suis pas convaincu par cette théorie.",
      "b": "Néanmoins",
      "h": "\"nevertheless\""
    },
    {
      "s": "Il est essentiel que chacun _____ son opinion librement.",
      "b": "exprime",
      "h": "\"express\" (subjunctive)"
    },
    {
      "s": "Elle a fini par avoir _____ de cause après un débat houleux.",
      "b": "gain",
      "h": "\"to win one's case\" (avoir gain de cause)"
    },
    {
      "s": "_____ qu'il ait tort, il refuse de changer d'avis.",
      "b": "Quoique",
      "h": "\"even though\""
    }
  ],
  "business": [
    {
      "s": "Il est indispensable que l'entreprise _____ ses coûts avant la fin de l'année.",
      "b": "réduise",
      "h": "\"reduce\" (subjunctive)"
    },
    {
      "s": "Bien que les ventes _____ en baisse, les actionnaires restent optimistes.",
      "b": "soient",
      "h": "\"are\" (subjunctive)"
    },
    {
      "s": "La société a été placée en _____ après plusieurs années de pertes.",
      "b": "faillite",
      "h": "\"bankruptcy\""
    },
    {
      "s": "Le _____ d'affaires a augmenté de quinze pour cent.",
      "b": "chiffre",
      "h": "\"turnover\" (chiffre d'affaires)"
    },
    {
      "s": "Il se peut que l'entreprise _____ certains postes à l'étranger.",
      "b": "externalise",
      "h": "\"outsource\" (subjunctive)"
    },
    {
      "s": "_____ la crise, le secteur a connu une croissance inattendue.",
      "b": "Malgré",
      "h": "\"despite\""
    },
    {
      "s": "Les syndicats exigent que la direction _____ les salaires.",
      "b": "augmente",
      "h": "\"increase\" (subjunctive)"
    },
    {
      "s": "Elle doit respecter un _____ de trois mois avant de quitter son poste.",
      "b": "préavis",
      "h": "\"notice period\""
    }
  ],
  "politics": [
    {
      "s": "Il est peu probable que le gouvernement _____ cette réforme avant les élections.",
      "b": "adopte",
      "h": "\"adopt\" (subjunctive)"
    },
    {
      "s": "_____ le scandale, le ministre a refusé de démissionner.",
      "b": "Malgré",
      "h": "\"despite\""
    },
    {
      "s": "Bien que l'abstention _____ élevée, le scrutin reste valide.",
      "b": "soit",
      "h": "\"is\" (subjunctive)"
    },
    {
      "s": "Les journalistes doutent que ce projet de loi _____ voté à temps.",
      "b": "soit",
      "h": "\"be\" (subjunctive passive)"
    },
    {
      "s": "Ce sujet a créé un profond _____ entre les partis politiques.",
      "b": "clivage",
      "h": "\"divide\""
    },
    {
      "s": "Il faudrait que l'électorat _____ mieux informé avant le scrutin.",
      "b": "soit",
      "h": "\"be\" (subjunctive)"
    },
    {
      "s": "Le référendum devait _____ ce débat une fois pour toutes.",
      "b": "trancher",
      "h": "\"settle\" (a debate)"
    },
    {
      "s": "_____ que la légitimité du gouvernement soit contestée, il poursuit ses réformes.",
      "b": "Quoique",
      "h": "\"even though\""
    }
  ],
  "literature": [
    {
      "s": "Il est possible que l'auteur _____ une critique voilée du pouvoir.",
      "b": "fasse",
      "h": "\"make\" (subjunctive of faire)"
    },
    {
      "s": "Bien que le dénouement _____ prévisible, le style reste remarquable.",
      "b": "soit",
      "h": "\"is\" (subjunctive)"
    },
    {
      "s": "Ce texte peut se lire comme une _____ du pouvoir absolu.",
      "b": "allégorie",
      "h": "\"allegory\""
    },
    {
      "s": "Le narrateur _____ souvent des sentiments qu'il ne nomme jamais directement.",
      "b": "sous-entend",
      "h": "\"implies\""
    },
    {
      "s": "On doute que ce roman _____ vraiment un chef-d'œuvre.",
      "b": "soit",
      "h": "\"be\" (subjunctive)"
    },
    {
      "s": "L'auteur emploie une _____ filée pour décrire la solitude du héros.",
      "b": "métaphore",
      "h": "\"metaphor\""
    },
    {
      "s": "Il faut _____ les symboles cachés derrière chaque chapitre.",
      "b": "déchiffrer",
      "h": "\"decipher\""
    },
    {
      "s": "Quoique l'intrigue _____ complexe, le lecteur reste captivé.",
      "b": "soit",
      "h": "\"is\" (subjunctive)"
    }
  ],
  "science": [
    {
      "s": "Ce vaccin _____ été testé sur des milliers de volontaires.",
      "b": "a",
      "h": "\"has\" (passive: a été testé)"
    },
    {
      "s": "Les résultats de l'étude _____ analysés par une équipe indépendante.",
      "b": "sont",
      "h": "\"are\" (passive voice)"
    },
    {
      "s": "Il est peu probable que cette théorie _____ validée si vite.",
      "b": "soit",
      "h": "\"is\" (subjunctive passive)"
    },
    {
      "s": "Cette découverte _____ pourrait transformer la médecine moderne.",
      "b": "majeure",
      "h": "\"major\" (une découverte majeure)"
    },
    {
      "s": "Bien que les données _____ encore incomplètes, les chercheurs restent optimistes.",
      "b": "soient",
      "h": "\"are\" (subjunctive)"
    },
    {
      "s": "Le brevet _____ déposé l'année dernière par cette start-up.",
      "b": "a été",
      "h": "\"was\" (passive voice)"
    },
    {
      "s": "Il faut que ces résultats _____ reproduits par d'autres laboratoires.",
      "b": "soient",
      "h": "\"be\" (subjunctive passive)"
    },
    {
      "s": "Les cultures génétiquement _____ suscitent encore la méfiance du public.",
      "b": "modifiées",
      "h": "\"modified\""
    }
  ],
  "immigration": [
    {
      "s": "Il est important que chacun _____ respecté, quelle que soit son origine.",
      "b": "soit",
      "h": "\"is\" (subjunctive)"
    },
    {
      "s": "Bien que l'intégration _____ des efforts des deux côtés, elle reste possible.",
      "b": "exige",
      "h": "\"requires\" (subjunctive)"
    },
    {
      "s": "Beaucoup revendiquent une double _____ culturelle.",
      "b": "appartenance",
      "h": "\"belonging/identity\""
    },
    {
      "s": "La loi interdit toute forme de _____ à l'embauche.",
      "b": "discrimination",
      "h": "\"discrimination\""
    },
    {
      "s": "Il ne faut pas que ces politiques _____ les minorités.",
      "b": "marginalisent",
      "h": "\"marginalize\" (subjunctive)"
    },
    {
      "s": "Le sentiment d'_____ à une communauté peut rassurer certains individus.",
      "b": "appartenance",
      "h": "\"belonging\""
    },
    {
      "s": "Quoique le débat sur l'identité _____ sensible, il faut pouvoir en discuter.",
      "b": "soit",
      "h": "\"is\" (subjunctive)"
    },
    {
      "s": "_____ les tensions, la cohabitation entre communautés progresse.",
      "b": "Malgré",
      "h": "\"despite\""
    }
  ],
  "law": [
    {
      "s": "Il est essentiel que la loi _____ appliquée de façon équitable.",
      "b": "soit",
      "h": "\"be\" (subjunctive passive)"
    },
    {
      "s": "Tout accusé est _____ innocent jusqu'à sa condamnation.",
      "b": "présumé",
      "h": "\"presumed\""
    },
    {
      "s": "Bien que ce vide juridique _____ connu depuis longtemps, personne ne l'a comblé.",
      "b": "soit",
      "h": "\"is\" (subjunctive)"
    },
    {
      "s": "Le parlement doit _____ rapidement sur cette question éthique.",
      "b": "légiférer",
      "h": "\"legislate\""
    },
    {
      "s": "Son avocat a décidé de faire _____ de la décision du tribunal.",
      "b": "appel",
      "h": "\"appeal\""
    },
    {
      "s": "Il n'est pas certain que cette loi _____ abrogée cette année.",
      "b": "soit",
      "h": "\"be\" (subjunctive passive)"
    },
    {
      "s": "Ces actes restent moralement _____ , même s'ils sont légaux.",
      "b": "condamnables",
      "h": "\"reprehensible\""
    },
    {
      "s": "Il doute que le jugement _____ rendu avant la fin du mois.",
      "b": "soit",
      "h": "\"be\" (subjunctive passive)"
    }
  ],
  "career": [
    {
      "s": "Il est important que vous _____ vos compétences durant l'entretien.",
      "b": "valorisiez",
      "h": "\"highlight\" (subjunctive)"
    },
    {
      "s": "Bien qu'elle _____ peu d'expérience, elle a décroché le poste.",
      "b": "ait",
      "h": "\"has\" (subjunctive of avoir)"
    },
    {
      "s": "Après quinze ans dans le même secteur, il a entamé une _____ professionnelle.",
      "b": "reconversion",
      "h": "\"career change\""
    },
    {
      "s": "Il faut que ton CV _____ clair et concis.",
      "b": "soit",
      "h": "\"be\" (subjunctive)"
    },
    {
      "s": "Elle a fini par _____ le poste dont elle rêvait.",
      "b": "décrocher",
      "h": "\"land\" (a job)"
    },
    {
      "s": "Je doute qu'il _____ une promotion cette année.",
      "b": "obtienne",
      "h": "\"obtain\" (subjunctive)"
    },
    {
      "s": "_____ le marché du travail difficile, elle reste optimiste.",
      "b": "Malgré",
      "h": "\"despite\""
    },
    {
      "s": "Il est essentiel que chacun _____ un bon équilibre entre vie professionnelle et vie privée.",
      "b": "trouve",
      "h": "\"find\" (subjunctive)"
    }
  ]
};

const READINGS = {
  "greetings": {
    "title": "Au café",
    "text": "Marie entre dans un café. Elle dit « Bonjour ! » au serveur. Le serveur répond « Bonjour, madame. Comment allez-vous ? » Marie dit « Ça va bien, merci. » Elle commande un café et un croissant. Ils discutent un peu. Le serveur dit « De rien, au revoir ! »",
    "qs": [
      {
        "q": "Where is Marie?",
        "o": [
          "At home",
          "At a café",
          "At the station",
          "At the market"
        ],
        "a": 1
      },
      {
        "q": "What does she order?",
        "o": [
          "Tea and a sandwich",
          "Coffee and a croissant",
          "Water and bread",
          "Wine"
        ],
        "a": 1
      },
      {
        "q": "How does she say \"thank you\"?",
        "o": [
          "Bonjour",
          "De rien",
          "Merci beaucoup",
          "Au revoir"
        ],
        "a": 2
      }
    ]
  },
  "numbers": {
    "title": "Les courses",
    "text": "Lundi matin, Anna va au marché. Elle achète trois pommes pour deux euros et une baguette pour un euro. Elle demande « Quelle heure est-il ? » Le marchand dit « Il est dix heures. » Anna rentre chez elle pour le déjeuner à midi.",
    "qs": [
      {
        "q": "What day does Anna go to the market?",
        "o": [
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday"
        ],
        "a": 1
      },
      {
        "q": "How much do apples cost?",
        "o": [
          "One euro",
          "Two euros",
          "Three euros",
          "Five euros"
        ],
        "a": 1
      },
      {
        "q": "What time does the vendor say it is?",
        "o": [
          "Eight o'clock",
          "Nine o'clock",
          "Ten o'clock",
          "Eleven o'clock"
        ],
        "a": 2
      }
    ]
  },
  "food": {
    "title": "Au restaurant",
    "text": "Sophie et Paul vont au restaurant. Le serveur dit « Bonsoir ! Une table pour deux ? » Sophie dit « Oui, s'il vous plaît. » Paul choisit une salade et du vin rouge. Sophie choisit du poulet et de l'eau. À la fin, Sophie dit « L'addition, s'il vous plaît. »",
    "qs": [
      {
        "q": "How many people?",
        "o": [
          "One",
          "Two",
          "Three",
          "Four"
        ],
        "a": 1
      },
      {
        "q": "What does Paul drink?",
        "o": [
          "Water",
          "Beer",
          "Red wine",
          "Coffee"
        ],
        "a": 2
      },
      {
        "q": "How do you ask for the bill?",
        "o": [
          "Bonjour",
          "Merci",
          "L'addition, s'il vous plaît",
          "Au revoir"
        ],
        "a": 2
      }
    ]
  },
  "travel": {
    "title": "À la gare",
    "text": "Thomas arrive à Paris. Il cherche la gare. Il demande : « Où est la gare ? » Une dame répond : « Allez tout droit, puis tournez à gauche. C'est à cinq minutes. » Thomas trouve la gare et achète un billet. Il est content !",
    "qs": [
      {
        "q": "What is Thomas looking for?",
        "o": [
          "A hotel",
          "The airport",
          "The train station",
          "A café"
        ],
        "a": 2
      },
      {
        "q": "Which direction first?",
        "o": [
          "Turn left",
          "Turn right",
          "Go straight",
          "Go back"
        ],
        "a": 2
      },
      {
        "q": "How far is the station?",
        "o": [
          "2 min",
          "10 min",
          "5 min",
          "1 min"
        ],
        "a": 2
      }
    ]
  },
  "family": {
    "title": "Ma famille",
    "text": "Je m'appelle Lucas. J'ai une grande famille. Mon père s'appelle Henri et ma mère s'appelle Claire. J'ai deux sœurs et un frère. Mes grands-parents habitent à Lyon. Nous nous réunissons souvent le dimanche.",
    "qs": [
      {
        "q": "How many siblings does Lucas have?",
        "o": [
          "Two",
          "Three",
          "Four",
          "One"
        ],
        "a": 1
      },
      {
        "q": "Where do the grandparents live?",
        "o": [
          "Paris",
          "Lyon",
          "Bordeaux",
          "Marseille"
        ],
        "a": 1
      },
      {
        "q": "When does the family meet?",
        "o": [
          "Saturday",
          "Sunday",
          "Monday",
          "Friday"
        ],
        "a": 1
      }
    ]
  },
  "shopping": {
    "title": "Au magasin",
    "text": "Claire cherche une robe pour une fête. Elle entre dans une boutique. La vendeuse dit : « Bonjour, je peux vous aider ? » Claire répond : « Je cherche une robe rouge. » La vendeuse lui montre plusieurs robes. Claire essaie la robe et dit : « C'est parfait, je la prends ! »",
    "qs": [
      {
        "q": "What is Claire looking for?",
        "o": [
          "A skirt",
          "A dress",
          "A jacket",
          "Shoes"
        ],
        "a": 1
      },
      {
        "q": "What colour?",
        "o": [
          "Blue",
          "Green",
          "Red",
          "White"
        ],
        "a": 2
      },
      {
        "q": "What does Claire say when she decides?",
        "o": [
          "C'est trop cher",
          "De rien",
          "Je la prends",
          "Au revoir"
        ],
        "a": 2
      }
    ]
  },
  "home": {
    "title": "Mon appartement",
    "text": "J'habite dans un appartement au deuxième étage. Il y a deux chambres, un salon, une cuisine et une salle de bains. Je me lève à sept heures du matin et je prends mon petit-déjeuner dans la cuisine. Le soir, je regarde la télévision dans le salon.",
    "qs": [
      {
        "q": "Which floor is the apartment on?",
        "o": [
          "Ground",
          "First",
          "Second",
          "Third"
        ],
        "a": 2
      },
      {
        "q": "Where does the person have breakfast?",
        "o": [
          "Living room",
          "Bedroom",
          "Kitchen",
          "Bathroom"
        ],
        "a": 2
      },
      {
        "q": "What time do they get up?",
        "o": [
          "6am",
          "7am",
          "8am",
          "9am"
        ],
        "a": 1
      }
    ]
  },
  "health": {
    "title": "Chez le médecin",
    "text": "Pierre n'est pas bien. Il a mal à la gorge et de la fièvre. Il va chez le médecin. Le médecin dit : « Ouvrez la bouche. » Puis il donne une ordonnance à Pierre. « Allez à la pharmacie et prenez ce médicament. Reposez-vous. »",
    "qs": [
      {
        "q": "What symptoms does Pierre have?",
        "o": [
          "Headache and cold",
          "Sore throat and fever",
          "Back pain",
          "Stomachache"
        ],
        "a": 1
      },
      {
        "q": "What does the doctor give him?",
        "o": [
          "A ticket",
          "A receipt",
          "A prescription",
          "A bill"
        ],
        "a": 2
      },
      {
        "q": "Where must Pierre go next?",
        "o": [
          "The hospital",
          "The supermarket",
          "The pharmacy",
          "Home only"
        ],
        "a": 2
      }
    ]
  },
  "routine": {
    "title": "La journée de Camille",
    "text": "Camille se réveille à six heures et demie. Elle se douche, s'habille et prend son petit-déjeuner avec un café. À huit heures, elle part au travail en bus. Le soir, elle rentre à la maison, prépare le dîner et regarde la télévision. Avant de se coucher, elle dit à son mari : « Je suis fatiguée, mais la journée était bonne. »",
    "qs": [
      {
        "q": "What time does Camille wake up?",
        "o": [
          "Six thirty",
          "Seven o’clock",
          "Eight o’clock",
          "Nine o’clock"
        ],
        "a": 0
      },
      {
        "q": "How does she get to work?",
        "o": [
          "By car",
          "By bus",
          "By train",
          "On foot"
        ],
        "a": 1
      },
      {
        "q": "What does she say before bed?",
        "o": [
          "She is hungry",
          "She is bored",
          "She is tired but had a good day",
          "She wants to sleep early"
        ],
        "a": 2
      }
    ]
  },
  "work": {
    "title": "Un nouvel emploi",
    "text": "Thomas cherche un emploi depuis trois mois. Aujourd'hui, il a un entretien d'embauche dans une grande entreprise. Il met son costume et prépare son CV. Pendant l'entretien, la patronne lui demande : « Quelles sont vos compétences? » Thomas répond calmement et parle de son expérience. Une semaine plus tard, l'entreprise l'embauche à temps plein.",
    "qs": [
      {
        "q": "How long has Thomas been looking for a job?",
        "o": [
          "One week",
          "Three months",
          "One year",
          "Two days"
        ],
        "a": 1
      },
      {
        "q": "What does the boss ask him?",
        "o": [
          "His age",
          "His salary",
          "His skills",
          "His address"
        ],
        "a": 2
      },
      {
        "q": "What is the outcome?",
        "o": [
          "He is rejected",
          "He resigns",
          "He is hired full-time",
          "He quits the interview"
        ],
        "a": 2
      }
    ]
  },
  "hobbies": {
    "title": "Les loisirs de Marc",
    "text": "Marc a beaucoup de loisirs. Le lundi, il fait de la natation à la piscine. Le mercredi, il joue de la guitare avec des amis. Le week-end, il aime faire de la randonnée à la montagne ou lire un bon roman. Un jour, son ami lui demande : « Tu n'es jamais fatigué avec tous ces loisirs? » Marc répond en riant : « Non, ça me détend! »",
    "qs": [
      {
        "q": "What does Marc do on Mondays?",
        "o": [
          "He paints",
          "He swims",
          "He dances",
          "He cooks"
        ],
        "a": 1
      },
      {
        "q": "What instrument does he play?",
        "o": [
          "Piano",
          "Violin",
          "Guitar",
          "Drums"
        ],
        "a": 2
      },
      {
        "q": "What does Marc say about his hobbies?",
        "o": [
          "They tire him out",
          "They relax him",
          "He wants to stop",
          "He has no time"
        ],
        "a": 1
      }
    ]
  },
  "city": {
    "title": "Une matinée en ville",
    "text": "Ce matin, Sophie a beaucoup de choses à faire en ville. D'abord, elle va à la banque pour retirer de l'argent. Ensuite, elle passe à la poste pour envoyer un colis à sa sœur. À la mairie, elle doit remplir un formulaire et faire la queue pendant vingt minutes. L'employé au guichet lui demande : « Avez-vous votre carte d'identité? » Sophie répond : « Oui, la voici. »",
    "qs": [
      {
        "q": "Where does Sophie go first?",
        "o": [
          "The post office",
          "The town hall",
          "The bank",
          "The pharmacy"
        ],
        "a": 2
      },
      {
        "q": "What does she send at the post office?",
        "o": [
          "A letter",
          "A package",
          "Money",
          "A form"
        ],
        "a": 1
      },
      {
        "q": "What does the clerk ask for?",
        "o": [
          "Her address",
          "Her ID card",
          "Her passport",
          "Her phone number"
        ],
        "a": 1
      }
    ]
  },
  "weather": {
    "title": "Un week-end à la montagne",
    "text": "Le week-end dernier, Élodie et ses amis sont allés à la montagne. Le samedi, il faisait beau et ils ont fait une randonnée sous le soleil. Mais dimanche matin, la météo a changé : le ciel était couvert de nuages et il a commencé à pleuvoir. Élodie a dit à ses amis : « Quel dommage, on ne peut plus faire de photos! » Heureusement, l'après-midi, le soleil est revenu et la température est remontée.",
    "qs": [
      {
        "q": "What was the weather like on Saturday?",
        "o": [
          "Rainy",
          "Snowy",
          "Nice",
          "Windy"
        ],
        "a": 2
      },
      {
        "q": "What happened Sunday morning?",
        "o": [
          "It got sunny",
          "It started raining",
          "It snowed",
          "There was a storm"
        ],
        "a": 1
      },
      {
        "q": "What did Élodie say?",
        "o": [
          "She was happy",
          "She wanted to leave",
          "It was a shame they could not take photos",
          "She was cold"
        ],
        "a": 2
      }
    ]
  },
  "past": {
    "title": "Un voyage inoubliable",
    "text": "L'année dernière, Julien et sa femme sont allés en Espagne. Ils ont visité Barcelone et ont mangé de la paella dans un petit restaurant. Un soir, ils ont rencontré un couple français en vacances. Julien leur a raconté : « Nous sommes venus ici il y a dix ans, pour notre lune de miel! » Le couple a beaucoup ri, et tous les quatre ont passé une excellente soirée ensemble.",
    "qs": [
      {
        "q": "Where did Julien and his wife go?",
        "o": [
          "Italy",
          "Spain",
          "Portugal",
          "France"
        ],
        "a": 1
      },
      {
        "q": "What did they eat?",
        "o": [
          "Pizza",
          "Paella",
          "Croissants",
          "Pasta"
        ],
        "a": 1
      },
      {
        "q": "What did Julien tell the other couple?",
        "o": [
          "They were on their first trip",
          "They came here for their honeymoon ten years ago",
          "They just got married",
          "They live in Barcelona"
        ],
        "a": 1
      }
    ]
  },
  "future": {
    "title": "Les projets de Léa",
    "text": "Léa a beaucoup de projets pour l'année prochaine. Le mois prochain, elle va déménager à Lyon pour un nouveau travail. Elle a l'intention d'apprendre l'italien avant son voyage en Italie. Son ami lui demande : « Tu vas rester longtemps à Lyon? » Léa répond : « Je ne sais pas encore, mais j'espère trouver un appartement près du centre-ville. » Elle rêve aussi d'organiser un grand voyage avec ses amis dans deux ans.",
    "qs": [
      {
        "q": "What is Léa going to do next month?",
        "o": [
          "Get married",
          "Move to Lyon",
          "Travel to Italy",
          "Learn English"
        ],
        "a": 1
      },
      {
        "q": "What does she intend to learn?",
        "o": [
          "Spanish",
          "English",
          "Italian",
          "German"
        ],
        "a": 2
      },
      {
        "q": "What does she hope to find?",
        "o": [
          "A new job",
          "An apartment near downtown",
          "A travel partner",
          "A car"
        ],
        "a": 1
      }
    ]
  },
  "opinions": {
    "title": "Une discussion entre amis",
    "text": "Marc et Sophie discutent d'un nouveau restaurant en ville. Sophie dit : « Je trouve que ce restaurant est excellent, les plats sont délicieux! » Marc répond : « Je ne suis pas d'accord. À mon avis, les prix sont trop élevés. » Sophie est un peu surprise par son opinion, mais elle respecte son avis. Finalement, ils décident d'essayer un autre restaurant ensemble la semaine prochaine.",
    "qs": [
      {
        "q": "What does Sophie think of the restaurant?",
        "o": [
          "It’s too expensive",
          "It’s excellent",
          "It’s too far",
          "It’s boring"
        ],
        "a": 1
      },
      {
        "q": "What is Marc’s opinion?",
        "o": [
          "He agrees with Sophie",
          "He thinks the prices are too high",
          "He loved the food",
          "He wants to go back"
        ],
        "a": 1
      },
      {
        "q": "What do they decide to do?",
        "o": [
          "Never eat out again",
          "Try another restaurant together next week",
          "Argue more",
          "Go to the same restaurant again"
        ],
        "a": 1
      }
    ]
  },
  "travel_b1": {
    "title": "Un voyage inoubliable",
    "text": "L'été dernier, Camille et son frère ont fait un voyage en Grèce pendant deux semaines. Ils avaient réservé un petit hébergement près de la mer, mais à leur arrivée, ils ont découvert qu'il y avait eu un problème de réservation. Heureusement, le propriétaire leur a trouvé une auberge de jeunesse toute proche. Pendant leur séjour, ils ont fait une randonnée magnifique jusqu'à un village de montagne, où le paysage était à couper le souffle. Malheureusement, au retour, ils ont raté leur vol à cause d'une grève des transports, ce qui les a beaucoup stressés. Malgré cet imprévu, Camille garde un excellent souvenir de ce voyage et espère y retourner l'année prochaine.",
    "qs": [
      {
        "q": "Where did Camille and her brother travel?",
        "o": [
          "Italy",
          "Greece",
          "Spain",
          "Portugal"
        ],
        "a": 1
      },
      {
        "q": "What problem did they have with their accommodation?",
        "o": [
          "It was too expensive",
          "There was a reservation problem",
          "It was closed",
          "It was too far from the sea"
        ],
        "a": 1
      },
      {
        "q": "What happened on their way back?",
        "o": [
          "They lost their luggage",
          "They missed their flight",
          "They got sick",
          "They ran out of money"
        ],
        "a": 1
      }
    ]
  },
  "environment": {
    "title": "Agir pour la planète",
    "text": "De plus en plus de jeunes s'inquiètent du réchauffement climatique et de ses conséquences sur notre planète. Dans beaucoup de villes, les habitants sont encouragés à recycler leurs déchets et à réduire leur consommation d'énergie. Certaines entreprises investissent également dans les énergies renouvelables comme le solaire et l'éolien. Cependant, la déforestation continue de menacer de nombreuses espèces animales, en particulier dans les forêts tropicales. Selon plusieurs experts, il est essentiel que chaque gouvernement agisse rapidement pour limiter la pollution. À mon avis, chacun peut faire un petit geste au quotidien, comme gaspiller moins d'eau ou éviter le plastique à usage unique.",
    "qs": [
      {
        "q": "What are city residents encouraged to do?",
        "o": [
          "Drive more",
          "Recycle waste and reduce energy use",
          "Use more plastic",
          "Cut down trees"
        ],
        "a": 1
      },
      {
        "q": "What continues to threaten animal species?",
        "o": [
          "Recycling",
          "Renewable energy",
          "Deforestation",
          "Solar power"
        ],
        "a": 2
      },
      {
        "q": "What does the author suggest everyone can do?",
        "o": [
          "Ignore the problem",
          "Wait for the government",
          "Make small daily efforts",
          "Move to another country"
        ],
        "a": 2
      }
    ]
  },
  "media": {
    "title": "Toujours connectés",
    "text": "Aujourd'hui, la plupart des jeunes consultent leur portable dès le réveil pour vérifier leurs messages et les actualités. Les réseaux sociaux occupent une place importante dans leur vie quotidienne, parfois même trop importante. De nombreux internautes partagent des photos et des vidéos sans toujours vérifier si la source de l'information est fiable. Les fausses nouvelles se répandent rapidement, surtout lorsqu'un influenceur populaire les partage sans réfléchir. Certains experts recommandent de limiter le temps passé devant un écran pour protéger sa vie privée et sa santé mentale. Il est donc important de s'informer intelligemment plutôt que de rester connecté en permanence.",
    "qs": [
      {
        "q": "What do most young people do as soon as they wake up?",
        "o": [
          "Eat breakfast",
          "Check their phone",
          "Go for a run",
          "Call their parents"
        ],
        "a": 1
      },
      {
        "q": "What spreads quickly, especially when a popular influencer shares it?",
        "o": [
          "Good news",
          "Fake news",
          "Job offers",
          "Weather reports"
        ],
        "a": 1
      },
      {
        "q": "What do experts recommend?",
        "o": [
          "Buying a new phone",
          "Limiting screen time",
          "Deleting social media completely",
          "Watching more TV"
        ],
        "a": 1
      }
    ]
  },
  "education": {
    "title": "Un parcours pas toujours facile",
    "text": "Thomas a toujours été un élève sérieux, mais son parcours scolaire n'a pas été sans difficultés. En classe de seconde, il a échoué à un examen important et a même envisagé de redoubler. Grâce au soutien de ses professeurs, il a finalement réussi à obtenir de meilleures notes et à poursuivre ses études normalement. Aujourd'hui, il est inscrit à l'université où il prépare un diplôme en économie. Il a également obtenu une bourse qui lui permet de financer un stage à l'étranger l'été prochain. Son objectif est d'acquérir des compétences pratiques avant de chercher un premier emploi.",
    "qs": [
      {
        "q": "What happened to Thomas in his second year of high school?",
        "o": [
          "He won a prize",
          "He failed an important exam",
          "He changed schools",
          "He became a teacher"
        ],
        "a": 1
      },
      {
        "q": "What is Thomas currently doing?",
        "o": [
          "Working full-time",
          "Studying economics at university",
          "Travelling around the world",
          "Repeating a grade"
        ],
        "a": 1
      },
      {
        "q": "What will the scholarship allow him to do?",
        "o": [
          "Buy a car",
          "Finance an internship abroad",
          "Pay for a diploma",
          "Move to another country permanently"
        ],
        "a": 1
      }
    ]
  },
  "relationships": {
    "title": "Une réconciliation",
    "text": "Léa et sa meilleure amie Sarah se sont disputées après un grand malentendu au sujet d'une fête. Pendant plusieurs jours, elles ne se sont pas parlé, et Léa se sentait blessée par les mots de son amie. Un soir, Sarah a décidé de l'appeler pour avouer qu'elle avait mal réagi et pour s'excuser sincèrement. Léa, compréhensive, a accepté ses excuses et lui a pardonné. Elles ont discuté calmement pour régler le problème et éviter que cela ne se reproduise. Depuis, leur amitié est plus forte qu'avant, car elles ont appris à mieux exprimer leurs sentiments.",
    "qs": [
      {
        "q": "Why did Léa and Sarah stop talking to each other?",
        "o": [
          "A misunderstanding about a party",
          "A financial issue",
          "A family problem",
          "A disagreement about school"
        ],
        "a": 0
      },
      {
        "q": "What did Sarah do one evening?",
        "o": [
          "She moved away",
          "She called Léa to apologize",
          "She wrote a letter",
          "She ignored Léa completely"
        ],
        "a": 1
      },
      {
        "q": "What happened to their friendship afterward?",
        "o": [
          "It ended completely",
          "It became stronger",
          "It stayed the same",
          "They never spoke again"
        ],
        "a": 1
      }
    ]
  },
  "culture": {
    "title": "Une soirée au théâtre",
    "text": "Hier soir, je suis allée voir un spectacle avec des amis dans un petit théâtre du centre-ville. La mise en scène était originale et les acteurs jouaient avec beaucoup d'énergie. L'histoire racontait la vie d'un peintre célèbre dont les tableaux sont maintenant exposés dans une grande exposition à Paris. Certains passages étaient bouleversants, notamment quand le personnage principal parlait de ses rêves inachevés. À la fin, le public a applaudi pendant plusieurs minutes tant le spectacle était captivant. À mon avis, ce chef-d'œuvre mérite vraiment d'être vu par le plus grand nombre.",
    "qs": [
      {
        "q": "Where did the narrator go last night?",
        "o": [
          "To a museum",
          "To a small theatre",
          "To a concert hall",
          "To a cinema"
        ],
        "a": 1
      },
      {
        "q": "What was the show about?",
        "o": [
          "A famous painter's life",
          "A war story",
          "A love story between strangers",
          "A sports competition"
        ],
        "a": 0
      },
      {
        "q": "How did the audience react at the end?",
        "o": [
          "They left immediately",
          "They applauded for several minutes",
          "They booed the actors",
          "They fell asleep"
        ],
        "a": 1
      }
    ]
  },
  "health_b1": {
    "title": "Prendre soin de soi",
    "text": "Depuis quelques mois, Julien se sentait souvent épuisé et stressé à cause de son travail. Son médecin lui a conseillé de mener une vie plus saine et de dormir davantage. Il lui a recommandé de faire du sport régulièrement et d'adopter une alimentation plus équilibrée. Julien a aussi commencé à pratiquer le yoga pour se détendre après ses journées chargées. Il vaudrait mieux, selon son médecin, qu'il renonce à travailler le week-end pour se reposer davantage. Grâce à ces changements, Julien se sent aujourd'hui beaucoup plus énergique et de meilleure humeur.",
    "qs": [
      {
        "q": "How was Julien feeling for the past few months?",
        "o": [
          "Energetic and happy",
          "Exhausted and stressed",
          "Bored",
          "Sick with a cold"
        ],
        "a": 1
      },
      {
        "q": "What did his doctor recommend?",
        "o": [
          "Working more on weekends",
          "Exercising regularly and eating better",
          "Taking medication",
          "Sleeping less"
        ],
        "a": 1
      },
      {
        "q": "How does Julien feel now?",
        "o": [
          "Worse than before",
          "More energetic and in a better mood",
          "Exactly the same",
          "Confused"
        ],
        "a": 1
      }
    ]
  },
  "future_plans_b1": {
    "title": "Des projets d'avenir",
    "text": "Manon a toujours rêvé de faire le tour du monde avant d'avoir trente ans. Cette année, elle a enfin décidé de concrétiser ce projet et a commencé à économiser de l'argent. Si tout se passe bien, elle partira l'année prochaine pour un voyage d'au moins six mois. Elle envisage aussi de quitter son emploi actuel pour se consacrer entièrement à ce rêve. Si elle avait plus de temps, elle aimerait aussi apprendre une nouvelle langue avant son départ. Son entourage la trouve courageuse, même si l'avenir reste incertain et que certains projets pourraient changer en cours de route.",
    "qs": [
      {
        "q": "What is Manon's dream?",
        "o": [
          "To buy a house",
          "To travel around the world",
          "To become a teacher",
          "To open a restaurant"
        ],
        "a": 1
      },
      {
        "q": "What is she doing this year?",
        "o": [
          "Ignoring her dream",
          "Saving money to make it happen",
          "Getting married",
          "Starting a new job"
        ],
        "a": 1
      },
      {
        "q": "What does she consider doing before leaving?",
        "o": [
          "Selling her car",
          "Learning a new language",
          "Adopting a pet",
          "Buying a new phone"
        ],
        "a": 1
      }
    ]
  },
  "debate": {
    "title": "Faut-il réglementer les réseaux sociaux ?",
    "text": "Depuis quelques années, la question de la réglementation des réseaux sociaux suscite un débat houleux au sein de la société. Certains estiment qu'il est urgent que les gouvernements imposent des règles strictes afin de limiter la désinformation. D'autres, en revanche, soutiennent que toute régulation excessive risquerait de porter atteinte à la liberté d'expression. Bien que les plateformes affirment lutter contre les contenus haineux, force est de constater que les résultats restent limités. Il me semble que la solution ne réside pas uniquement dans la loi, mais aussi dans l'éducation aux médias. Quoique ce débat soit loin d'être tranché, il n'en demeure pas moins que la confiance du public envers ces plateformes continue de s'éroder. Néanmoins, certains experts doutent qu'une régulation efficace puisse voir le jour sans coopération internationale. En définitive, chacun devra nuancer son point de vue face à la complexité du problème.",
    "qs": [
      {
        "q": "What is the main tension described in the text?",
        "o": [
          "Regulation vs. freedom of expression",
          "Money vs. privacy",
          "Youth vs. adults",
          "Government vs. courts"
        ],
        "a": 0
      },
      {
        "q": "What do social media platforms claim to do?",
        "o": [
          "Ignore hateful content",
          "Fight hateful content",
          "Encourage debate",
          "Sell user data"
        ],
        "a": 1
      },
      {
        "q": "What alternative solution does the author suggest alongside regulation?",
        "o": [
          "Higher taxes",
          "Media literacy education",
          "Banning platforms",
          "Court rulings"
        ],
        "a": 1
      }
    ]
  },
  "business": {
    "title": "La semaine de quatre jours",
    "text": "De plus en plus d'entreprises françaises expérimentent la semaine de travail de quatre jours. Les partisans de cette réforme soutiennent qu'elle améliore la productivité tout en réduisant le stress des salariés. Il semble en effet que les employés soient plus motivés lorsqu'ils bénéficient d'un jour de repos supplémentaire. Toutefois, certains chefs d'entreprise craignent que cette organisation ne nuise à la compétitivité face à la concurrence internationale. Par ailleurs, il n'est pas certain que tous les secteurs puissent s'adapter à ce modèle, notamment ceux qui exigent une présence continue. Néanmoins, plusieurs études montrent que le chiffre d'affaires de certaines sociétés pilotes n'a pas diminué malgré la réduction du temps de travail. Quoique le débat reste vif, de plus en plus de cadres supérieurs y voient une opportunité de repenser l'organisation du travail.",
    "qs": [
      {
        "q": "What is the main topic of the article?",
        "o": [
          "A four-day work week experiment",
          "A new tax policy",
          "A merger between companies",
          "An immigration law"
        ],
        "a": 0
      },
      {
        "q": "What concern do some business leaders express?",
        "o": [
          "Employees will quit",
          "It may hurt competitiveness",
          "Salaries will rise too fast",
          "Offices will close"
        ],
        "a": 1
      },
      {
        "q": "What did studies on pilot companies show?",
        "o": [
          "Revenue dropped significantly",
          "Revenue did not necessarily decrease",
          "Employees became less motivated",
          "The model failed everywhere"
        ],
        "a": 1
      }
    ]
  },
  "politics": {
    "title": "La défiance envers les institutions",
    "text": "Depuis plusieurs années, la défiance des citoyens envers les institutions politiques ne cesse de croître. Beaucoup estiment que les élites sont déconnectées des réalités quotidiennes, ce qui alimente la polarisation du débat public. Il semble que l'abstention record aux dernières élections traduise avant tout un sentiment de lassitude plutôt qu'un désintérêt total pour la politique. Certains analystes soutiennent qu'il faudrait renforcer la démocratie participative afin de redonner confiance à l'électorat. D'autres, en revanche, craignent que ces mécanismes ne fassent que compliquer davantage la prise de décision. Quoi qu'il en soit, il n'en demeure pas moins que la légitimité des institutions dépendra largement de leur capacité à se réformer. Bien que le consensus soit difficile à atteindre sur ce sujet, la plupart des observateurs s'accordent sur l'urgence d'agir.",
    "qs": [
      {
        "q": "What does growing public distrust mainly stem from, according to the text?",
        "o": [
          "Feeling disconnected from elites",
          "High taxes",
          "Foreign interference",
          "Corruption scandals only"
        ],
        "a": 0
      },
      {
        "q": "What do some analysts propose as a solution?",
        "o": [
          "Abolishing elections",
          "Strengthening participatory democracy",
          "Reducing voting age",
          "Increasing abstention"
        ],
        "a": 1
      },
      {
        "q": "What do most observers agree on, despite differing views?",
        "o": [
          "Nothing needs to change",
          "The urgency of reform",
          "Elections should be canceled",
          "The government is fully legitimate"
        ],
        "a": 1
      }
    ]
  },
  "literature": {
    "title": "La littérature engagée",
    "text": "La littérature engagée occupe une place centrale dans le patrimoine culturel francophone. De nombreux écrivains ont choisi de mettre leur plume au service d'une cause, qu'il s'agisse de la justice sociale, du colonialisme ou de la condition humaine. Il est frappant de constater que ces œuvres, bien qu'ancrées dans leur époque, conservent une portée universelle. Certains critiques estiment qu'il faut que le lecteur déchiffre les multiples niveaux de sens pour saisir pleinement le message de l'auteur. D'autres soutiennent, en revanche, que l'ambiguïté du texte permet à chacun d'en tirer sa propre interprétation. Quoi qu'il en soit, ces récits continuent d'évoquer des questions qui n'ont rien perdu de leur actualité. Il n'en demeure pas moins que la frontière entre littérature engagée et propagande reste, pour beaucoup, sujette à débat.",
    "qs": [
      {
        "q": "What is committed literature (littérature engagée) primarily concerned with?",
        "o": [
          "Serving a cause such as social justice",
          "Entertainment only",
          "Grammar rules",
          "Foreign trade"
        ],
        "a": 0
      },
      {
        "q": "What do some critics believe the reader must do?",
        "o": [
          "Ignore the historical context",
          "Decipher multiple levels of meaning",
          "Memorize the text",
          "Translate the work"
        ],
        "a": 1
      },
      {
        "q": "What ongoing debate does the text mention?",
        "o": [
          "The line between committed literature and propaganda",
          "Which language to write in",
          "Whether novels should be short",
          "Copyright law"
        ],
        "a": 0
      }
    ]
  },
  "science": {
    "title": "L'intelligence artificielle en médecine",
    "text": "L'intelligence artificielle est de plus en plus utilisée pour diagnostiquer certaines maladies. Plusieurs algorithmes ont été développés afin d'analyser des images médicales avec une précision parfois supérieure à celle des spécialistes humains. Il est indéniable que ces outils pourraient accélérer considérablement les diagnostics, notamment dans les régions où les médecins manquent. Toutefois, certains experts craignent que ces technologies ne soient adoptées trop rapidement, avant que leur fiabilité n'ait été pleinement démontrée. D'autres redoutent que les données utilisées pour entraîner ces algorithmes ne reflètent pas la diversité de la population, ce qui pourrait fausser les résultats. Il n'en demeure pas moins que la recherche dans ce domaine progresse à une vitesse remarquable. Bien que l'éthique scientifique impose des limites strictes, beaucoup s'accordent à dire que cette avancée technologique transformera profondément la médecine de demain.",
    "qs": [
      {
        "q": "What is AI increasingly used for, according to the text?",
        "o": [
          "Diagnosing diseases",
          "Writing prescriptions",
          "Replacing nurses",
          "Building hospitals"
        ],
        "a": 0
      },
      {
        "q": "What concern do some experts raise?",
        "o": [
          "Technology is too expensive",
          "Technologies may be adopted before reliability is proven",
          "AI is too slow",
          "Doctors refuse to use it"
        ],
        "a": 1
      },
      {
        "q": "What issue is raised about the training data?",
        "o": [
          "It is too large",
          "It may not reflect population diversity",
          "It is outdated by decades",
          "It is never analyzed"
        ],
        "a": 1
      }
    ]
  },
  "immigration": {
    "title": "Identité et appartenance dans une société plurielle",
    "text": "Dans une société de plus en plus plurielle, la question de l'identité culturelle occupe une place centrale dans le débat public. Beaucoup de personnes issues de l'immigration revendiquent une double appartenance, refusant de choisir entre leur culture d'origine et celle du pays d'accueil. Il semble que ce sentiment de double appartenance soit souvent mal compris, voire perçu comme un manque d'intégration. Certains sociologues estiment qu'il faut que la société repense la notion même d'intégration, en l'envisageant comme un processus réciproque plutôt qu'à sens unique. D'autres, en revanche, craignent que cette approche ne favorise le communautarisme au détriment du vivre-ensemble. Quoi qu'il en soit, il n'en demeure pas moins que la diversité culturelle continue d'enrichir la société, malgré les tensions qu'elle peut parfois engendrer. Bien que la xénophobie persiste dans certains discours, la majorité des citoyens semble aspirer à une cohabitation apaisée.",
    "qs": [
      {
        "q": "What do many people of immigrant background claim, according to the text?",
        "o": [
          "A dual cultural belonging",
          "Full assimilation only",
          "Rejection of both cultures",
          "A single national identity"
        ],
        "a": 0
      },
      {
        "q": "What do some sociologists suggest rethinking?",
        "o": [
          "The notion of integration as reciprocal",
          "Border control policies",
          "Language requirements",
          "Citizenship tests"
        ],
        "a": 0
      },
      {
        "q": "What do most citizens seem to aspire to, per the conclusion?",
        "o": [
          "Complete separation",
          "A peaceful coexistence",
          "Ending immigration",
          "Strict assimilation only"
        ],
        "a": 1
      }
    ]
  },
  "law": {
    "title": "Éthique et intelligence artificielle : un vide juridique",
    "text": "Le développement rapide de l'intelligence artificielle pose des questions juridiques et éthiques inédites. De nombreux experts estiment qu'il existe aujourd'hui un véritable vide juridique concernant la responsabilité en cas de préjudice causé par une machine autonome. Qui doit être tenu responsable lorsqu'un algorithme prend une décision moralement condamnable ? Le concepteur, l'utilisateur, ou l'entreprise elle-même ? Il est indispensable que le législateur légifère rapidement afin de combler ce vide, avant que des situations dramatiques ne se multiplient. Certains juristes soutiennent qu'il faudrait adapter la notion de responsabilité pénale à ces nouvelles technologies, tandis que d'autres redoutent qu'une réglementation trop stricte ne freine l'innovation. Quoi qu'il en soit, il n'en demeure pas moins que la présomption d'innocence et les droits fondamentaux doivent être préservés, quelle que soit la complexité technologique en jeu.",
    "qs": [
      {
        "q": "What legal problem does the text identify regarding AI?",
        "o": [
          "A legal loophole about liability for AI decisions",
          "A tax loophole",
          "A copyright issue",
          "A labor dispute"
        ],
        "a": 0
      },
      {
        "q": "What question does the author pose about accountability?",
        "o": [
          "Who should be held responsible: designer, user, or company",
          "Which country should regulate AI",
          "How much AI costs",
          "Who invented AI"
        ],
        "a": 0
      },
      {
        "q": "What do some jurists fear about strict regulation?",
        "o": [
          "It might slow down innovation",
          "It would be too cheap",
          "It would eliminate courts",
          "It would increase crime"
        ],
        "a": 0
      }
    ]
  },
  "career": {
    "title": "Repenser sa carrière",
    "text": "De plus en plus de salariés envisagent une reconversion professionnelle en milieu de carrière. Il ne s'agit plus seulement de gravir les échelons, mais de rechercher un véritable épanouissement dans son travail quotidien. Beaucoup estiment qu'il est essentiel que leur emploi ait du sens, au-delà du simple salaire. Bien que ce choix implique souvent des sacrifices financiers, nombreux sont ceux qui affirment ne jamais avoir regretté leur décision. Les employeurs, quant à eux, doivent s'adapter à ces nouvelles attentes en proposant davantage de formation continue et de flexibilité, notamment à travers le télétravail. Il n'en demeure pas moins que le marché du travail reste incertain, et il n'est pas garanti que chacun puisse facilement décrocher le poste de ses rêves. Quoi qu'il en soit, cette quête d'équilibre entre vie professionnelle et vie privée semble s'imposer comme une priorité durable pour toute une génération.",
    "qs": [
      {
        "q": "What are more employees considering mid-career, per the text?",
        "o": [
          "A career change",
          "Early retirement",
          "Working two jobs",
          "Moving abroad only"
        ],
        "a": 0
      },
      {
        "q": "What do many believe is essential about their job?",
        "o": [
          "That it pays the most",
          "That it has meaning",
          "That it requires no effort",
          "That it is temporary"
        ],
        "a": 1
      },
      {
        "q": "What must employers adapt to, according to the text?",
        "o": [
          "New employee expectations like flexibility and training",
          "Lower taxes",
          "Shorter work weeks only",
          "Stricter dress codes"
        ],
        "a": 0
      }
    ]
  }
};

const GRAMMAR = {
  "A1": [
    {
      "id": "articles",
      "title": "Articles: le, la, les, un, une, des",
      "content": "\n<p>French nouns have <strong>grammatical gender</strong> (masculine or feminine) and number. Articles must match.</p>\n<table><tr><th></th><th>Definite (the)</th><th>Indefinite (a/an)</th></tr>\n<tr><td>Masc. sing.</td><td>le / l'</td><td>un</td></tr>\n<tr><td>Fem. sing.</td><td>la / l'</td><td>une</td></tr>\n<tr><td>Plural</td><td>les</td><td>des</td></tr></table>\n<div class=\"example-box\">le café ☕ · la table 🪑 · l'eau 💧 · les enfants 👧<br>un homme · une femme · des amis</div>\n<div class=\"note\">⚠️ Use <strong>l'</strong> before any noun starting with a vowel or silent h: l'ami, l'hôtel</div>",
      "quiz": [
        {
          "q": "Choose: \"___ café est chaud.\"",
          "o": [
            "Le",
            "La",
            "Les",
            "Une"
          ],
          "a": 0
        },
        {
          "q": "Choose: \"___ table est grande.\"",
          "o": [
            "Le",
            "La",
            "Un",
            "Des"
          ],
          "a": 1
        },
        {
          "q": "Choose: \"J'ai ___ ami.\"",
          "o": [
            "le",
            "la",
            "un",
            "des"
          ],
          "a": 2
        },
        {
          "q": "Choose: \"___ enfants jouent.\"",
          "o": [
            "Le",
            "La",
            "Les",
            "Un"
          ],
          "a": 2
        },
        {
          "q": "Choose: \"Je bois ___ eau.\"",
          "o": [
            "le",
            "la",
            "l'",
            "un"
          ],
          "a": 2
        }
      ]
    },
    {
      "id": "pronouns",
      "title": "Subject Pronouns",
      "content": "\n<p>French has 8 subject pronouns. <strong>vous</strong> is both plural \"you\" and the formal/polite \"you\".</p>\n<table><tr><th>French</th><th>English</th></tr>\n<tr><td>je</td><td>I</td></tr>\n<tr><td>tu</td><td>you (informal)</td></tr>\n<tr><td>il / elle / on</td><td>he / she / one/we (informal)</td></tr>\n<tr><td>nous</td><td>we</td></tr>\n<tr><td>vous</td><td>you (plural or formal)</td></tr>\n<tr><td>ils / elles</td><td>they (masc/mixed / fem)</td></tr></table>\n<div class=\"example-box\">Je suis étudiant. · Tu parles bien! · Il est médecin. · Nous habitons à Paris.</div>\n<div class=\"note\">⚠️ Use <strong>tu</strong> with friends/family. Use <strong>vous</strong> with strangers, bosses, older people.</div>",
      "quiz": [
        {
          "q": "\"___ suis français.\"",
          "o": [
            "Tu",
            "Je",
            "Il",
            "Nous"
          ],
          "a": 1
        },
        {
          "q": "\"___ parles bien français!\"",
          "o": [
            "Je",
            "Tu",
            "Vous",
            "Ils"
          ],
          "a": 1
        },
        {
          "q": "Formal \"you\" in French:",
          "o": [
            "tu",
            "je",
            "vous",
            "ils"
          ],
          "a": 2
        },
        {
          "q": "\"___ habitons à Paris.\" (we)",
          "o": [
            "Vous",
            "Ils",
            "Nous",
            "On"
          ],
          "a": 2
        },
        {
          "q": "\"___ sont étudiants.\" (they, mixed group)",
          "o": [
            "Elles",
            "Ils",
            "Nous",
            "Vous"
          ],
          "a": 1
        }
      ]
    },
    {
      "id": "etre",
      "title": "Verb être (to be)",
      "content": "\n<p><strong>Être</strong> is one of the most important verbs. It is irregular — memorise it!</p>\n<table><tr><th>Pronoun</th><th>être</th><th>Meaning</th></tr>\n<tr><td>je</td><td>suis</td><td>I am</td></tr>\n<tr><td>tu</td><td>es</td><td>you are</td></tr>\n<tr><td>il/elle</td><td>est</td><td>he/she is</td></tr>\n<tr><td>nous</td><td>sommes</td><td>we are</td></tr>\n<tr><td>vous</td><td>êtes</td><td>you are</td></tr>\n<tr><td>ils/elles</td><td>sont</td><td>they are</td></tr></table>\n<div class=\"example-box\">Je suis professeur. · Elle est belle. · Nous sommes fatigués. · Ils sont à Paris.</div>",
      "quiz": [
        {
          "q": "\"Je ___ français.\"",
          "o": [
            "es",
            "est",
            "suis",
            "sommes"
          ],
          "a": 2
        },
        {
          "q": "\"Elle ___ médecin.\"",
          "o": [
            "suis",
            "es",
            "est",
            "sont"
          ],
          "a": 2
        },
        {
          "q": "\"Nous ___ fatigués.\"",
          "o": [
            "êtes",
            "sommes",
            "sont",
            "suis"
          ],
          "a": 1
        },
        {
          "q": "\"Vous ___ prêts?\"",
          "o": [
            "sont",
            "sommes",
            "êtes",
            "est"
          ],
          "a": 2
        },
        {
          "q": "\"Ils ___ à Paris.\"",
          "o": [
            "est",
            "sommes",
            "sont",
            "êtes"
          ],
          "a": 2
        }
      ]
    },
    {
      "id": "avoir",
      "title": "Verb avoir (to have)",
      "content": "\n<p><strong>Avoir</strong> means \"to have\" and is also used to form past tenses. Irregular!</p>\n<table><tr><th>Pronoun</th><th>avoir</th><th>Meaning</th></tr>\n<tr><td>je</td><td>ai</td><td>I have</td></tr>\n<tr><td>tu</td><td>as</td><td>you have</td></tr>\n<tr><td>il/elle</td><td>a</td><td>he/she has</td></tr>\n<tr><td>nous</td><td>avons</td><td>we have</td></tr>\n<tr><td>vous</td><td>avez</td><td>you have</td></tr>\n<tr><td>ils/elles</td><td>ont</td><td>they have</td></tr></table>\n<div class=\"example-box\">J'ai un chien. · Tu as une sœur? · Il a vingt ans. · Nous avons faim.</div>\n<div class=\"note\">⚠️ Age uses avoir: \"J'ai vingt ans\" (I am twenty = I have twenty years)</div>",
      "quiz": [
        {
          "q": "\"J'___ un chien.\"",
          "o": [
            "es",
            "ai",
            "a",
            "avons"
          ],
          "a": 1
        },
        {
          "q": "\"Elle ___ vingt ans.\"",
          "o": [
            "ai",
            "as",
            "a",
            "ont"
          ],
          "a": 2
        },
        {
          "q": "\"Nous ___ faim.\"",
          "o": [
            "avez",
            "ont",
            "avons",
            "a"
          ],
          "a": 2
        },
        {
          "q": "\"Ils ___ deux enfants.\"",
          "o": [
            "ont",
            "avons",
            "a",
            "ai"
          ],
          "a": 0
        },
        {
          "q": "\"Tu ___ une voiture?\"",
          "o": [
            "ai",
            "as",
            "a",
            "avez"
          ],
          "a": 1
        }
      ]
    },
    {
      "id": "er_verbs",
      "title": "Regular -ER Verbs",
      "content": "\n<p>Most French verbs end in <strong>-er</strong>. Remove -er and add these endings:</p>\n<table><tr><th>Pronoun</th><th>Ending</th><th>parler (to speak)</th></tr>\n<tr><td>je</td><td>-e</td><td>je parle</td></tr>\n<tr><td>tu</td><td>-es</td><td>tu parles</td></tr>\n<tr><td>il/elle</td><td>-e</td><td>il parle</td></tr>\n<tr><td>nous</td><td>-ons</td><td>nous parlons</td></tr>\n<tr><td>vous</td><td>-ez</td><td>vous parlez</td></tr>\n<tr><td>ils/elles</td><td>-ent</td><td>ils parlent</td></tr></table>\n<div class=\"example-box\">Common -ER verbs: parler (speak) · habiter (live) · manger (eat) · aimer (like/love) · travailler (work) · écouter (listen)</div>",
      "quiz": [
        {
          "q": "\"Tu _____ bien français.\" (parler)",
          "o": [
            "parle",
            "parles",
            "parlons",
            "parlez"
          ],
          "a": 1
        },
        {
          "q": "\"Nous _____ à Paris.\" (habiter)",
          "o": [
            "habite",
            "habites",
            "habitons",
            "habitez"
          ],
          "a": 2
        },
        {
          "q": "\"Elle _____ le chocolat.\" (aimer)",
          "o": [
            "aimes",
            "aimez",
            "aime",
            "aimons"
          ],
          "a": 2
        },
        {
          "q": "\"Ils _____ dans un bureau.\" (travailler)",
          "o": [
            "travaille",
            "travaillent",
            "travaillons",
            "travaillez"
          ],
          "a": 1
        },
        {
          "q": "\"Vous _____ beaucoup.\" (manger)",
          "o": [
            "mange",
            "mangez",
            "mangeons",
            "manges"
          ],
          "a": 1
        }
      ]
    },
    {
      "id": "negation",
      "title": "Negation: ne… pas",
      "content": "\n<p>To make a sentence negative, place <strong>ne</strong> before the verb and <strong>pas</strong> after it.</p>\n<table><tr><th>Positive</th><th>Negative</th></tr>\n<tr><td>Je parle français.</td><td>Je <strong>ne</strong> parle <strong>pas</strong> français.</td></tr>\n<tr><td>Il est médecin.</td><td>Il <strong>n'</strong>est <strong>pas</strong> médecin.</td></tr>\n<tr><td>Nous avons un chien.</td><td>Nous <strong>n'</strong>avons <strong>pas</strong> de chien.</td></tr></table>\n<div class=\"example-box\">Je ne comprends pas. · Il n'est pas là. · Elle ne mange pas de viande.</div>\n<div class=\"note\">⚠️ <strong>ne</strong> becomes <strong>n'</strong> before a vowel or h: n'est pas, n'habite pas</div>",
      "quiz": [
        {
          "q": "Negative of \"Je parle français\":",
          "o": [
            "Je pas parle français",
            "Je ne parle pas français",
            "Je parle ne pas français",
            "Ne je parle français"
          ],
          "a": 1
        },
        {
          "q": "Negative of \"Il est là\":",
          "o": [
            "Il est ne pas là",
            "Il n'est pas là",
            "Il pas est là",
            "Ne il est là"
          ],
          "a": 1
        },
        {
          "q": "Where does \"pas\" go?",
          "o": [
            "Before the verb",
            "After the subject",
            "After the verb",
            "At the end"
          ],
          "a": 2
        },
        {
          "q": "\"Je ___ comprends ___.\"",
          "o": [
            "pas/ne",
            "ne/pas",
            "n'/pas",
            "pas/n'"
          ],
          "a": 1
        },
        {
          "q": "ne → ___ before a vowel",
          "o": [
            "ni",
            "n'",
            "na",
            "nu"
          ],
          "a": 1
        }
      ]
    },
    {
      "id": "adjectives",
      "title": "Adjectives: Gender & Agreement",
      "content": "\n<p>French adjectives must <strong>agree</strong> with the noun in gender and number.</p>\n<table><tr><th></th><th>Masculine</th><th>Feminine</th></tr>\n<tr><td>Singular</td><td>grand</td><td>grande</td></tr>\n<tr><td>Plural</td><td>grands</td><td>grandes</td></tr></table>\n<div class=\"example-box\">un homme grand · une femme grande · des amis sympathiques · une robe rouge · un livre intéressant</div>\n<div class=\"note\">⚠️ Most adjectives go AFTER the noun in French. Exceptions: grand, petit, bon, beau, nouveau, jeune, vieux go BEFORE.</div>",
      "quiz": [
        {
          "q": "\"Une femme _____.\" (grand)",
          "o": [
            "grand",
            "grandes",
            "grande",
            "grands"
          ],
          "a": 2
        },
        {
          "q": "\"Des hommes _____.\" (sympathique)",
          "o": [
            "sympathique",
            "sympathiques",
            "sympathiquement",
            "sympathiquement"
          ],
          "a": 1
        },
        {
          "q": "Adjectives usually go:",
          "o": [
            "Before the noun",
            "After the noun",
            "Before the verb",
            "At the end of sentence"
          ],
          "a": 1
        },
        {
          "q": "\"Un ___ livre.\" (petit — before noun)",
          "o": [
            "petite",
            "petits",
            "petit",
            "petites"
          ],
          "a": 2
        },
        {
          "q": "\"Une ___ fille.\" (beau — before noun, fem)",
          "o": [
            "beau",
            "belle",
            "bel",
            "beaux"
          ],
          "a": 1
        }
      ]
    },
    {
      "id": "questions",
      "title": "Asking Questions",
      "content": "\n<p>Three ways to ask questions in French:</p>\n<table><tr><th>Method</th><th>Example</th><th>Style</th></tr>\n<tr><td>Rising intonation</td><td>Tu parles français?</td><td>Informal</td></tr>\n<tr><td>Est-ce que…</td><td>Est-ce que tu parles français?</td><td>Neutral</td></tr>\n<tr><td>Inversion</td><td>Parles-tu français?</td><td>Formal</td></tr></table>\n<div class=\"example-box\">Question words: Qui (who) · Quoi/Que (what) · Où (where) · Quand (when) · Comment (how) · Combien (how many/much) · Pourquoi (why)</div>",
      "quiz": [
        {
          "q": "Most informal way to ask a question:",
          "o": [
            "Inversion",
            "Est-ce que",
            "Rising intonation",
            "Que"
          ],
          "a": 2
        },
        {
          "q": "\"___\" means \"where\":",
          "o": [
            "Qui",
            "Quand",
            "Où",
            "Comment"
          ],
          "a": 2
        },
        {
          "q": "\"___\" means \"how much/many\":",
          "o": [
            "Pourquoi",
            "Combien",
            "Quoi",
            "Quand"
          ],
          "a": 1
        },
        {
          "q": "Formal question style:",
          "o": [
            "Rising intonation",
            "Est-ce que",
            "Inversion",
            "Que"
          ],
          "a": 2
        },
        {
          "q": "\"___\" means \"why\":",
          "o": [
            "Comment",
            "Qui",
            "Où",
            "Pourquoi"
          ],
          "a": 3
        }
      ]
    }
  ],
  "A2": [
    {
      "id": "passe_compose",
      "title": "Passé Composé (Past Tense)",
      "content": "\n<p>The <strong>passé composé</strong> is the main past tense for completed actions. It uses <strong>avoir</strong> or <strong>être</strong> + past participle.</p>\n<table><tr><th>Auxiliary</th><th>Verbs</th><th>Example</th></tr>\n<tr><td>avoir</td><td>most verbs</td><td>J'<strong>ai mangé</strong> (I ate)</td></tr>\n<tr><td>être</td><td>movement/state verbs + reflexives</td><td>Je <strong>suis allé(e)</strong> (I went)</td></tr></table>\n<div class=\"example-box\">Regular -ER → -é: parler → parlé · Regular -IR → -i: finir → fini · Irregular: avoir → eu · être → été · faire → fait</div>\n<div class=\"note\">⚠️ With être: the past participle agrees with subject: Elle est allée · Ils sont partis</div>",
      "quiz": [
        {
          "q": "\"I ate\" in passé composé:",
          "o": [
            "Je mangeais",
            "J'ai mangé",
            "Je mange",
            "Je mangerai"
          ],
          "a": 1
        },
        {
          "q": "\"She went\" (aller → être):",
          "o": [
            "Elle a allé",
            "Elle est allé",
            "Elle est allée",
            "Elle a allée"
          ],
          "a": 2
        },
        {
          "q": "Past participle of \"faire\":",
          "o": [
            "faisé",
            "faisi",
            "fait",
            "faisé"
          ],
          "a": 2
        },
        {
          "q": "Past participle of \"avoir\":",
          "o": [
            "avé",
            "avi",
            "avu",
            "eu"
          ],
          "a": 3
        },
        {
          "q": "Which auxiliary does \"partir\" use?",
          "o": [
            "avoir",
            "être",
            "aller",
            "faire"
          ],
          "a": 1
        }
      ]
    },
    {
      "id": "futur_proche",
      "title": "Futur Proche (Near Future)",
      "content": "\n<p>Use <strong>aller + infinitive</strong> to talk about near future plans (like \"going to do something\").</p>\n<table><tr><th>Subject</th><th>aller</th><th>+ Infinitive</th></tr>\n<tr><td>je</td><td>vais</td><td>je vais manger</td></tr>\n<tr><td>tu</td><td>vas</td><td>tu vas partir</td></tr>\n<tr><td>il/elle</td><td>va</td><td>il va travailler</td></tr>\n<tr><td>nous</td><td>allons</td><td>nous allons voir</td></tr>\n<tr><td>vous</td><td>allez</td><td>vous allez faire</td></tr>\n<tr><td>ils/elles</td><td>vont</td><td>ils vont venir</td></tr></table>\n<div class=\"example-box\">Je vais manger ce soir. · Elle va partir demain. · Nous allons visiter Paris.</div>",
      "quiz": [
        {
          "q": "\"I am going to eat\":",
          "o": [
            "Je vais mange",
            "Je vais manger",
            "Je va manger",
            "Je aller manger"
          ],
          "a": 1
        },
        {
          "q": "\"She is going to leave\":",
          "o": [
            "Elle va partir",
            "Elle vais partir",
            "Elle aller partir",
            "Elle allez partir"
          ],
          "a": 0
        },
        {
          "q": "\"We are going to see\":",
          "o": [
            "Nous va voir",
            "Nous allons voir",
            "Nous vont voir",
            "Nous allez voir"
          ],
          "a": 1
        },
        {
          "q": "Futur proche formula:",
          "o": [
            "être + participe",
            "avoir + infinitif",
            "aller + infinitif",
            "vouloir + infinitif"
          ],
          "a": 2
        },
        {
          "q": "\"They (m) are going to work\":",
          "o": [
            "Ils va travailler",
            "Ils allons travailler",
            "Ils vont travailler",
            "Ils allez travailler"
          ],
          "a": 2
        }
      ]
    }
  ],
  "B1": [
    {
      "id": "imparfait_passe_compose",
      "title": "L'imparfait vs le passé composé",
      "content": "<p>En français, on utilise deux temps principaux pour parler du passé : le <strong>passé composé</strong> et l'<strong>imparfait</strong>. Ils ne sont pas interchangeables : chacun a un rôle précis dans le récit.</p><table><tr><th>Usage</th><th>Temps</th></tr><tr><td>Action précise, terminée</td><td>Passé composé</td></tr><tr><td>Description, habitude, contexte</td><td>Imparfait</td></tr><tr><td>Événement soudain</td><td>Passé composé</td></tr><tr><td>Situation qui dure dans le passé</td><td>Imparfait</td></tr></table><div class=\"example-box\">Quand j'étais petit, j'habitais à Lyon. (imparfait = description)<br>Un jour, j'ai déménagé à Paris. (passé composé = événement précis)</div><div class=\"note\">⚠️ Dans un même récit, on combine souvent les deux temps : l'imparfait pose le décor, le passé composé raconte l'action.</div>",
      "quiz": [
        {
          "q": "Choose the correct form: \"Quand j'étais enfant, je _____ souvent à la plage avec ma famille.\"",
          "o": [
            "suis allé",
            "allais",
            "vais aller",
            "irai"
          ],
          "a": 1
        },
        {
          "q": "Choose the correct form: \"Hier soir, elle _____ un excellent film au cinéma.\"",
          "o": [
            "regardait",
            "a regardé",
            "regarde",
            "regardera"
          ],
          "a": 1
        },
        {
          "q": "Which tense describes an ongoing situation or background description in the past?",
          "o": [
            "Passé composé",
            "Futur simple",
            "Imparfait",
            "Conditionnel"
          ],
          "a": 2
        },
        {
          "q": "Choose the correct form: \"Il _____ la vaisselle quand le téléphone a sonné.\"",
          "o": [
            "a fait",
            "fait",
            "faisait",
            "ferait"
          ],
          "a": 2
        },
        {
          "q": "Which sentence correctly uses the passé composé for a completed, specific action?",
          "o": [
            "Je mangeais une pomme tous les jours.",
            "J'ai mangé une pomme ce matin.",
            "Je mange une pomme demain.",
            "Je mangerais une pomme."
          ],
          "a": 1
        }
      ]
    },
    {
      "id": "comparatifs_superlatifs",
      "title": "Les comparatifs et les superlatifs",
      "content": "<p>Pour comparer deux éléments, on utilise <strong>plus... que</strong>, <strong>moins... que</strong> ou <strong>aussi... que</strong>. Pour exprimer un degré extrême, on utilise le <strong>superlatif</strong> avec <strong>le/la/les plus</strong> ou <strong>le/la/les moins</strong>.</p><table><tr><th>Comparatif</th><th>Exemple</th></tr><tr><td>plus... que (+)</td><td>Elle est plus rapide que lui.</td></tr><tr><td>moins... que (−)</td><td>Ce film est moins intéressant que l'autre.</td></tr><tr><td>aussi... que (=)</td><td>Il est aussi grand que son frère.</td></tr></table><div class=\"example-box\">C'est le meilleur restaurant de la ville. · C'est la solution la plus simple.</div><div class=\"note\">⚠️ Les adjectifs <strong>bon</strong> et <strong>mauvais</strong> ont des formes irrégulières : meilleur(e) et pire (ou plus mauvais).</div>",
      "quiz": [
        {
          "q": "Complete: \"Ce livre est _____ intéressant que le film.\"",
          "o": [
            "plus",
            "le plus",
            "meilleur",
            "très"
          ],
          "a": 0
        },
        {
          "q": "What is the comparative form of \"bon\" (good)?",
          "o": [
            "plus bon",
            "meilleur",
            "le meilleur",
            "bonnement"
          ],
          "a": 1
        },
        {
          "q": "Complete: \"C'est _____ restaurant de tout le quartier.\"",
          "o": [
            "plus bon",
            "le meilleur",
            "meilleur",
            "le plus bon"
          ],
          "a": 1
        },
        {
          "q": "Which structure expresses equality?",
          "o": [
            "plus... que",
            "moins... que",
            "aussi... que",
            "le plus... de"
          ],
          "a": 2
        },
        {
          "q": "Complete: \"Elle court _____ vite que moi.\"",
          "o": [
            "aussi",
            "le plus",
            "la plus",
            "meilleure"
          ],
          "a": 0
        }
      ]
    },
    {
      "id": "pronoms_relatifs",
      "title": "Les pronoms relatifs : qui, que, dont, où",
      "content": "<p>Les pronoms relatifs permettent de relier deux phrases et d'éviter les répétitions. Le choix du pronom dépend de sa fonction dans la phrase.</p><table><tr><th>Pronom</th><th>Fonction</th></tr><tr><td>qui</td><td>Sujet du verbe</td></tr><tr><td>que</td><td>Complément d'objet direct</td></tr><tr><td>dont</td><td>Remplace \"de + nom\"</td></tr><tr><td>où</td><td>Lieu ou temps</td></tr></table><div class=\"example-box\">La femme qui parle est ma professeure. · Le livre que je lis est passionnant. · C'est le film dont je t'ai parlé. · Voici la ville où je suis né.</div><div class=\"note\">⚠️ On ne dit jamais \"que je t'ai parlé\" : le verbe \"parler de\" exige \"dont\", pas \"que\".</div>",
      "quiz": [
        {
          "q": "Complete: \"C'est le professeur _____ m'a beaucoup aidé.\"",
          "o": [
            "que",
            "qui",
            "dont",
            "où"
          ],
          "a": 1
        },
        {
          "q": "Complete: \"Voici le livre _____ je t'ai recommandé.\"",
          "o": [
            "qui",
            "dont",
            "que",
            "où"
          ],
          "a": 2
        },
        {
          "q": "Complete: \"C'est la maison _____ j'ai grandi.\"",
          "o": [
            "qui",
            "que",
            "dont",
            "où"
          ],
          "a": 3
        },
        {
          "q": "Which relative pronoun replaces \"de + noun\"?",
          "o": [
            "qui",
            "que",
            "dont",
            "où"
          ],
          "a": 2
        },
        {
          "q": "Complete: \"C'est un sujet _____ on parle beaucoup en ce moment.\"",
          "o": [
            "que",
            "qui",
            "dont",
            "où"
          ],
          "a": 2
        }
      ]
    },
    {
      "id": "subjonctif_il_faut_que",
      "title": "Introduction au subjonctif : il faut que",
      "content": "<p>Le subjonctif est utilisé après certaines expressions comme <strong>il faut que</strong>, <strong>il est important que</strong> ou <strong>vouloir que</strong>, pour exprimer une nécessité, un souhait ou un doute.</p><table><tr><th>Pronom</th><th>Parler</th><th>Finir</th></tr><tr><td>que je</td><td>parle</td><td>finisse</td></tr><tr><td>que tu</td><td>parles</td><td>finisses</td></tr><tr><td>qu'il/elle</td><td>parle</td><td>finisse</td></tr><tr><td>que nous</td><td>parlions</td><td>finissions</td></tr></table><div class=\"example-box\">Il faut que tu fasses tes devoirs. · Il est essentiel que nous protégions l'environnement.</div><div class=\"note\">⚠️ Certains verbes sont irréguliers au subjonctif : être (que je sois), avoir (que j'aie), faire (que je fasse), aller (que j'aille).</div>",
      "quiz": [
        {
          "q": "Complete: \"Il faut que tu _____ tes devoirs avant ce soir.\"",
          "o": [
            "fais",
            "feras",
            "fasses",
            "faisais"
          ],
          "a": 2
        },
        {
          "q": "Complete: \"Il est important que nous _____ à l'heure.\"",
          "o": [
            "sommes",
            "soyons",
            "serons",
            "étions"
          ],
          "a": 1
        },
        {
          "q": "What follows \"il faut que\" in French?",
          "o": [
            "The indicative",
            "The infinitive",
            "The subjunctive",
            "The conditional"
          ],
          "a": 2
        },
        {
          "q": "Complete: \"Il faut que j'_____ plus de patience.\"",
          "o": [
            "ai",
            "aie",
            "avais",
            "aurai"
          ],
          "a": 1
        },
        {
          "q": "Which sentence correctly uses the subjunctive?",
          "o": [
            "Il faut que tu vas au marché.",
            "Il faut que tu ailles au marché.",
            "Il faut que tu iras au marché.",
            "Il faut que tu allais au marché."
          ],
          "a": 1
        }
      ]
    },
    {
      "id": "conditionnel_present",
      "title": "Le conditionnel présent",
      "content": "<p>Le conditionnel présent sert à exprimer une hypothèse, un souhait poli ou un conseil. Il se forme avec le radical du futur simple + les terminaisons de l'imparfait.</p><table><tr><th>Pronom</th><th>Terminaison</th><th>Parler</th></tr><tr><td>je</td><td>-ais</td><td>parlerais</td></tr><tr><td>tu</td><td>-ais</td><td>parlerais</td></tr><tr><td>il/elle</td><td>-ait</td><td>parlerait</td></tr><tr><td>nous</td><td>-ions</td><td>parlerions</td></tr></table><div class=\"example-box\">Je voudrais un café, s'il vous plaît. · Si j'avais le temps, je voyagerais plus souvent. · Tu devrais te reposer.</div><div class=\"note\">⚠️ Le conditionnel se forme souvent avec des radicaux irréguliers : être → ser-, avoir → aur-, faire → fer-, aller → ir-.</div>",
      "quiz": [
        {
          "q": "Complete: \"Si j'avais plus de temps, je _____ davantage.\"",
          "o": [
            "voyage",
            "voyagerai",
            "voyagerais",
            "voyageais"
          ],
          "a": 2
        },
        {
          "q": "What is the conditional stem of \"être\"?",
          "o": [
            "êt-",
            "ser-",
            "fu-",
            "soy-"
          ],
          "a": 1
        },
        {
          "q": "Complete politely: \"Je _____ un renseignement, s'il vous plaît.\"",
          "o": [
            "voudrais",
            "veux",
            "voulais",
            "voudrai"
          ],
          "a": 0
        },
        {
          "q": "Complete: \"À ta place, je lui _____ la vérité.\"",
          "o": [
            "dis",
            "dirais",
            "disais",
            "dirai"
          ],
          "a": 1
        },
        {
          "q": "Which ending is used for \"nous\" in the conditional?",
          "o": [
            "-ons",
            "-ions",
            "-ait",
            "-ais"
          ],
          "a": 1
        }
      ]
    },
    {
      "id": "pronoms_complement",
      "title": "Les pronoms compléments (direct et indirect)",
      "content": "<p>Les pronoms compléments remplacent un nom déjà mentionné pour éviter les répétitions. On distingue les compléments d'objet direct (COD) et indirect (COI).</p><table><tr><th>Personne</th><th>COD</th><th>COI</th></tr><tr><td>1re sg.</td><td>me</td><td>me</td></tr><tr><td>2e sg.</td><td>te</td><td>te</td></tr><tr><td>3e sg.</td><td>le/la</td><td>lui</td></tr><tr><td>3e pl.</td><td>les</td><td>leur</td></tr></table><div class=\"example-box\">Je vois Marie → Je la vois. · Je parle à Marie → Je lui parle. · Je donne le livre à mes amis → Je le leur donne.</div><div class=\"note\">⚠️ Le pronom se place généralement juste avant le verbe conjugué, sauf à l'impératif affirmatif : Donne-le-moi !</div>",
      "quiz": [
        {
          "q": "Complete: \"Je vois mes parents ce soir.\" → \"Je _____ vois ce soir.\"",
          "o": [
            "leur",
            "les",
            "lui",
            "le"
          ],
          "a": 1
        },
        {
          "q": "Complete: \"Je parle à mon frère.\" → \"Je _____ parle.\"",
          "o": [
            "le",
            "la",
            "lui",
            "les"
          ],
          "a": 2
        },
        {
          "q": "Which pronoun replaces an indirect object for \"à mes amis\" (plural)?",
          "o": [
            "les",
            "leur",
            "lui",
            "eux"
          ],
          "a": 1
        },
        {
          "q": "Complete: \"Il donne le cadeau à sa sœur.\" → \"Il _____ donne.\"",
          "o": [
            "le lui",
            "la lui",
            "lui le",
            "le la"
          ],
          "a": 0
        },
        {
          "q": "In the affirmative imperative, where does the pronoun go?",
          "o": [
            "Before the verb",
            "After the verb, attached with a hyphen",
            "At the beginning of the sentence",
            "It is omitted"
          ],
          "a": 1
        }
      ]
    }
  ],
  "B2": [
    {
      "id": "subjunctive-opinion",
      "title": "Le subjonctif après l'opinion, le doute et l'émotion",
      "content": "<p>Le subjonctif s'emploie après de nombreuses expressions exprimant le doute, l'émotion, la volonté ou une opinion négative/incertaine. Il indique que l'action n'est pas présentée comme un fait certain, mais comme une possibilité, un souhait ou un jugement subjectif.</p><table><tr><th>Déclencheur</th><th>Exemple</th></tr><tr><td>il faut que</td><td>il faut que tu viennes</td></tr><tr><td>je doute que</td><td>je doute qu'il ait raison</td></tr><tr><td>il est possible que</td><td>il est possible qu'elle soit en retard</td></tr><tr><td>je suis content(e) que</td><td>je suis content que tu sois là</td></tr><tr><td>il est essentiel que</td><td>il est essentiel que nous agissions</td></tr></table><div class=\"example-box\">Je doute qu'il vienne à la réunion. · Il est regrettable que ce projet échoue. · Nous ne pensons pas qu'elle ait tort.</div><div class=\"note\">⚠️ Attention : après \"je pense que\" ou \"je crois que\" à la forme affirmative, on utilise l'indicatif ; c'est seulement à la forme négative ou interrogative que le doute apparaît et que le subjonctif devient possible : je ne pense pas qu'il vienne.</div>",
      "quiz": [
        {
          "q": "Which sentence correctly uses the subjunctive?",
          "o": [
            "Je doute qu'il vient.",
            "Je doute qu'il vienne.",
            "Je doute qu'il viendra.",
            "Je doute qu'il venait."
          ],
          "a": 1
        },
        {
          "q": "Complete: \"Il est essentiel que tu _____ à l'heure.\"",
          "o": [
            "arrives",
            "arrive",
            "arriveras",
            "arrivais"
          ],
          "a": 1
        },
        {
          "q": "Which verb form is correct? \"Je suis surpris qu'elle _____ déjà partie.\"",
          "o": [
            "est",
            "soit",
            "sera",
            "était"
          ],
          "a": 1
        },
        {
          "q": "\"Je pense qu'il ___ raison\" (affirmative opinion) requires:",
          "o": [
            "the subjunctive",
            "the indicative",
            "the imperative",
            "the conditional"
          ],
          "a": 1
        },
        {
          "q": "Which sentence is grammatically correct?",
          "o": [
            "Il est possible qu'il pleuve demain.",
            "Il est possible qu'il pleut demain.",
            "Il est possible qu'il pleuvra demain.",
            "Il est possible qu'il pleuvait demain."
          ],
          "a": 0
        }
      ]
    },
    {
      "id": "passive-voice",
      "title": "La voix passive",
      "content": "<p>La voix passive met en valeur l'action subie plutôt que celui qui l'accomplit. Elle se forme avec l'auxiliaire être conjugué au temps voulu, suivi du participe passé du verbe, qui s'accorde en genre et en nombre avec le sujet. L'agent, lorsqu'il est mentionné, est introduit par \"par\" (ou parfois \"de\" pour des verbes de sentiment ou d'état).</p><table><tr><th>Voix active</th><th>Voix passive</th></tr><tr><td>Le gouvernement propose la loi.</td><td>La loi est proposée par le gouvernement.</td></tr><tr><td>Les chercheurs ont validé les résultats.</td><td>Les résultats ont été validés par les chercheurs.</td></tr><tr><td>On respecte le professeur.</td><td>Le professeur est respecté de tous.</td></tr></table><div class=\"example-box\">Le projet de loi a été adopté par l'Assemblée. · Ces résultats seront publiés la semaine prochaine. · La décision sera annoncée demain.</div><div class=\"note\">⚠️ Seuls les verbes transitifs directs (qui prennent un complément d'objet direct) peuvent être mis au passif ; le participe passé s'accorde toujours avec le sujet de la phrase passive.</div>",
      "quiz": [
        {
          "q": "Which sentence is in the passive voice?",
          "o": [
            "Le ministre a signé le décret.",
            "Le décret a été signé par le ministre.",
            "Le ministre signera le décret.",
            "Le décret signe le ministre."
          ],
          "a": 1
        },
        {
          "q": "Complete the passive: \"Les résultats _____ publiés demain.\"",
          "o": [
            "seront",
            "sont été",
            "ont",
            "avaient"
          ],
          "a": 0
        },
        {
          "q": "In the passive voice, the past participle agrees with:",
          "o": [
            "the agent (par + noun)",
            "the subject of the sentence",
            "the direct object",
            "it never agrees"
          ],
          "a": 1
        },
        {
          "q": "Which preposition often introduces the agent of feeling/state verbs (e.g. \"respecté ___ tous\")?",
          "o": [
            "par",
            "à",
            "de",
            "pour"
          ],
          "a": 2
        },
        {
          "q": "Turn active to passive: \"On construit la maison.\" →",
          "o": [
            "La maison est construite.",
            "La maison construit.",
            "La maison a construit.",
            "La maison se construit par on."
          ],
          "a": 0
        }
      ]
    },
    {
      "id": "gerund",
      "title": "Le gérondif (en + participe présent)",
      "content": "<p>Le gérondif se forme avec \"en\" suivi du participe présent (radical de la 1ère personne du pluriel au présent + -ant). Il exprime la simultanéité, la manière, la condition ou la cause, et se rapporte toujours au sujet de la phrase principale.</p><table><tr><th>Verbe</th><th>Gérondif</th></tr><tr><td>parler (nous parlons)</td><td>en parlant</td></tr><tr><td>finir (nous finissons)</td><td>en finissant</td></tr><tr><td>prendre (nous prenons)</td><td>en prenant</td></tr><tr><td>être (irrégulier)</td><td>en étant</td></tr><tr><td>avoir (irrégulier)</td><td>en ayant</td></tr></table><div class=\"example-box\">Elle négocie tout en restant courtoise. · En travaillant davantage, tu réussiras cet examen. · Il a répondu en souriant.</div><div class=\"note\">⚠️ Ne confondez pas le gérondif (en + participe présent, invariable, précédé de \"en\") avec le participe présent employé seul, qui peut avoir une valeur d'adjectif verbal ou de proposition relative sans \"en\".</div>",
      "quiz": [
        {
          "q": "What is the gerund form of \"finir\"?",
          "o": [
            "en finissant",
            "en finant",
            "en fini",
            "en finir"
          ],
          "a": 0
        },
        {
          "q": "The gerund typically expresses:",
          "o": [
            "a future certainty",
            "simultaneity, manner, or cause",
            "a past completed action",
            "a polite request"
          ],
          "a": 1
        },
        {
          "q": "Complete: \"Il apprend le français _____ regardant des films.\"",
          "o": [
            "par",
            "en",
            "à",
            "de"
          ],
          "a": 1
        },
        {
          "q": "What is the irregular gerund of \"être\"?",
          "o": [
            "en étant",
            "en soyant",
            "en été",
            "en sois"
          ],
          "a": 0
        },
        {
          "q": "Which sentence correctly uses the gerund?",
          "o": [
            "En marchant, elle a trouvé une solution.",
            "En marche, elle a trouvé une solution.",
            "En marché, elle a trouvé une solution.",
            "En marcher, elle a trouvé une solution."
          ],
          "a": 0
        }
      ]
    },
    {
      "id": "connectors-concession",
      "title": "Les connecteurs de contraste et de concession",
      "content": "<p>Le français dispose d'un riche éventail de connecteurs pour nuancer une opinion ou exprimer une concession. Certains exigent le subjonctif (bien que, quoique), d'autres l'indicatif (cependant, néanmoins, alors que), et leur registre varie de l'oral courant à l'écrit très soutenu.</p><table><tr><th>Connecteur</th><th>Mode</th><th>Exemple</th></tr><tr><td>bien que</td><td>subjonctif</td><td>Bien qu'il pleuve, nous sortons.</td></tr><tr><td>quoique</td><td>subjonctif</td><td>Quoiqu'elle soit fatiguée, elle continue.</td></tr><tr><td>cependant</td><td>indicatif</td><td>Il est tard ; cependant, nous continuons.</td></tr><tr><td>néanmoins</td><td>indicatif</td><td>Le risque est réel ; néanmoins, nous persistons.</td></tr><tr><td>malgré + nom</td><td>—</td><td>Malgré la pluie, nous sortons.</td></tr></table><div class=\"example-box\">Bien que le projet soit ambitieux, l'équipe reste confiante. · Le marché ralentit ; néanmoins, les investisseurs restent optimistes. · Quoiqu'il ait tort, il refuse de le reconnaître.</div><div class=\"note\">⚠️ \"Malgré\" est une préposition suivie d'un nom (malgré la fatigue), tandis que \"bien que\" et \"quoique\" sont suivis d'une proposition au subjonctif (bien qu'elle soit fatiguée).</div>",
      "quiz": [
        {
          "q": "\"Bien que\" is always followed by:",
          "o": [
            "the indicative",
            "the subjunctive",
            "the conditional",
            "the infinitive"
          ],
          "a": 1
        },
        {
          "q": "Which connector is followed by a noun, not a clause?",
          "o": [
            "bien que",
            "malgré",
            "quoique",
            "alors que"
          ],
          "a": 1
        },
        {
          "q": "Complete: \"Bien qu'il _____ raison, personne ne l'écoute.\"",
          "o": [
            "a",
            "ait",
            "aura",
            "avait"
          ],
          "a": 1
        },
        {
          "q": "Which pair of connectors both require the subjunctive?",
          "o": [
            "cependant / néanmoins",
            "bien que / quoique",
            "malgré / cependant",
            "néanmoins / malgré"
          ],
          "a": 1
        },
        {
          "q": "Which sentence is correct?",
          "o": [
            "Malgré qu'il pleuve, nous sortons.",
            "Malgré la pluie, nous sortons.",
            "Bien que la pluie, nous sortons.",
            "Cependant la pluie, nous sortons."
          ],
          "a": 1
        }
      ]
    },
    {
      "id": "reported-speech",
      "title": "Le discours indirect et la concordance des temps",
      "content": "<p>Le discours indirect rapporte les paroles de quelqu'un sans les citer textuellement. Lorsque le verbe introducteur est au passé (il a dit que...), les temps du discours direct doivent être décalés selon des règles précises de concordance des temps.</p><table><tr><th>Discours direct</th><th>Discours indirect (verbe au passé)</th></tr><tr><td>présent</td><td>imparfait</td></tr><tr><td>passé composé</td><td>plus-que-parfait</td></tr><tr><td>futur simple</td><td>conditionnel présent</td></tr><tr><td>futur proche</td><td>allait + infinitif</td></tr></table><div class=\"example-box\">« Je viendrai demain » → Il a dit qu'il viendrait le lendemain. · « J'ai fini » → Elle a affirmé qu'elle avait fini. · « Je pars » → Il a annoncé qu'il partait.</div><div class=\"note\">⚠️ Les indicateurs temporels changent aussi : \"demain\" devient \"le lendemain\", \"hier\" devient \"la veille\", \"maintenant\" devient \"à ce moment-là\".</div>",
      "quiz": [
        {
          "q": "Direct: \"Je viendrai demain.\" Reported (past introducer): \"Il a dit qu'il _____ le lendemain.\"",
          "o": [
            "viendra",
            "viendrait",
            "vienne",
            "venait"
          ],
          "a": 1
        },
        {
          "q": "What does \"hier\" become in reported speech (past tense)?",
          "o": [
            "aujourd'hui",
            "la veille",
            "le lendemain",
            "maintenant"
          ],
          "a": 1
        },
        {
          "q": "Direct: \"J'ai fini.\" → Reported: \"Elle a dit qu'elle _____ fini.\"",
          "o": [
            "a",
            "avait",
            "ait",
            "aurait"
          ],
          "a": 1
        },
        {
          "q": "A present tense verb in direct speech becomes which tense in reported speech (past introducer)?",
          "o": [
            "the future",
            "the imperfect",
            "the subjunctive",
            "the present"
          ],
          "a": 1
        },
        {
          "q": "Direct: \"Je pars maintenant.\" Reported: \"Il a annoncé qu'il partait _____.\"",
          "o": [
            "maintenant",
            "à ce moment-là",
            "demain",
            "hier"
          ],
          "a": 1
        }
      ]
    },
    {
      "id": "negation-register",
      "title": "La négation nuancée et le registre soutenu",
      "content": "<p>Au niveau B2, il convient de maîtriser des formes de négation plus nuancées que \"ne...pas\", ainsi que les tournures du registre soutenu employées à l'écrit ou dans un discours formel, notamment le \"ne\" explétif et l'inversion du sujet.</p><table><tr><th>Forme</th><th>Sens</th><th>Exemple</th></tr><tr><td>ne...guère</td><td>hardly, barely</td><td>Il ne travaille guère.</td></tr><tr><td>ne...que</td><td>only</td><td>Elle ne boit que de l'eau.</td></tr><tr><td>ne...point</td><td>not at all (littéraire)</td><td>Je ne le connais point.</td></tr><tr><td>ne explétif</td><td>(sans valeur négative)</td><td>Je crains qu'il ne pleuve.</td></tr></table><div class=\"example-box\">Peut-être viendra-t-il demain. · Sans doute est-elle déjà partie. · Nous craignons que la situation ne s'aggrave.</div><div class=\"note\">⚠️ Le \"ne\" explétif après des verbes comme \"craindre que\" ou \"avant que\" n'a pas de sens négatif ; il appartient au registre soutenu et peut être omis à l'oral courant sans changer le sens.</div>",
      "quiz": [
        {
          "q": "What does \"ne...guère\" mean?",
          "o": [
            "never",
            "hardly/barely",
            "only",
            "not at all"
          ],
          "a": 1
        },
        {
          "q": "What does \"ne...que\" express?",
          "o": [
            "negation of the whole sentence",
            "restriction (\"only\")",
            "emphasis",
            "a question"
          ],
          "a": 1
        },
        {
          "q": "The \"ne explétif\" in \"je crains qu'il ne vienne\" means:",
          "o": [
            "I fear he won't come",
            "I fear he will come (ne has no negative value)",
            "I don't fear anything",
            "I hope he comes"
          ],
          "a": 1
        },
        {
          "q": "Which sentence shows subject inversion typical of formal register?",
          "o": [
            "Il viendra peut-être demain.",
            "Peut-être viendra-t-il demain.",
            "Peut-être il viendra demain.",
            "Il peut-être viendra demain."
          ],
          "a": 1
        },
        {
          "q": "\"ne...point\" belongs to which register?",
          "o": [
            "very informal/slang",
            "neutral everyday speech",
            "literary/formal register",
            "text messaging"
          ],
          "a": 2
        }
      ]
    }
  ]
};

const DIALOGUES = {
  "greetings": {
    "title": "Nouvelle rencontre",
    "lines": [
      {
        "who": "A",
        "fr": "Bonjour ! Je m'appelle Claire.",
        "en": "Hello! My name is Claire."
      },
      {
        "who": "B",
        "fr": "Enchanté, Claire. Je m'appelle Marc.",
        "en": "Nice to meet you, Claire. My name is Marc."
      },
      {
        "who": "A",
        "fr": "Comment ça va, Marc ?",
        "en": "How are you, Marc?"
      },
      {
        "who": "B",
        "fr": "Ça va bien, merci. Et toi ?",
        "en": "I'm fine, thanks. And you?"
      },
      {
        "who": "A",
        "fr": "Très bien, merci. Tu es d'où ?",
        "en": "Very well, thanks. Where are you from?"
      },
      {
        "who": "B",
        "fr": "Je suis de Lyon. Et toi ?",
        "en": "I'm from Lyon. And you?"
      },
      {
        "who": "A",
        "fr": "Je suis de Paris.",
        "en": "I'm from Paris."
      },
      {
        "who": "B",
        "fr": "Ravi de te rencontrer.",
        "en": "Glad to meet you."
      },
      {
        "who": "A",
        "fr": "Moi aussi. À bientôt !",
        "en": "Me too. See you soon!"
      },
      {
        "who": "B",
        "fr": "À bientôt, Claire !",
        "en": "See you soon, Claire!"
      }
    ]
  },
  "numbers": {
    "title": "L'heure et le prix",
    "lines": [
      {
        "who": "A",
        "fr": "Excusez-moi, quelle heure est-il ?",
        "en": "Excuse me, what time is it?"
      },
      {
        "who": "B",
        "fr": "Il est trois heures et demie.",
        "en": "It's half past three."
      },
      {
        "who": "A",
        "fr": "Merci beaucoup. Et ce livre, c'est combien ?",
        "en": "Thank you very much. And this book, how much is it?"
      },
      {
        "who": "B",
        "fr": "Il coûte dix euros.",
        "en": "It costs ten euros."
      },
      {
        "who": "A",
        "fr": "Et ce stylo, s'il vous plaît ?",
        "en": "And this pen, please?"
      },
      {
        "who": "B",
        "fr": "Le stylo coûte deux euros cinquante.",
        "en": "The pen costs two euros fifty."
      },
      {
        "who": "A",
        "fr": "D'accord, je prends les deux.",
        "en": "Okay, I'll take both."
      },
      {
        "who": "B",
        "fr": "Ça fait douze euros cinquante en tout.",
        "en": "That's twelve euros fifty in total."
      },
      {
        "who": "A",
        "fr": "Voici quinze euros.",
        "en": "Here is fifteen euros."
      },
      {
        "who": "B",
        "fr": "Merci, voici votre monnaie.",
        "en": "Thank you, here is your change."
      }
    ]
  },
  "food": {
    "title": "Au café",
    "lines": [
      {
        "who": "A",
        "fr": "Bonjour, vous avez choisi ?",
        "en": "Hello, have you decided?"
      },
      {
        "who": "B",
        "fr": "Oui, je voudrais un café et un croissant, s'il vous plaît.",
        "en": "Yes, I would like a coffee and a croissant, please."
      },
      {
        "who": "A",
        "fr": "Très bien. Et pour boire, autre chose ?",
        "en": "Very good. And anything else to drink?"
      },
      {
        "who": "B",
        "fr": "Un jus d'orange aussi, merci.",
        "en": "An orange juice too, thanks."
      },
      {
        "who": "A",
        "fr": "D'accord. C'est tout ?",
        "en": "Okay. Is that all?"
      },
      {
        "who": "B",
        "fr": "Oui, c'est tout. Ça fait combien ?",
        "en": "Yes, that's all. How much is that?"
      },
      {
        "who": "A",
        "fr": "Ça fait huit euros cinquante.",
        "en": "That comes to eight euros fifty."
      },
      {
        "who": "B",
        "fr": "Voici dix euros.",
        "en": "Here is ten euros."
      },
      {
        "who": "A",
        "fr": "Merci, voici votre monnaie.",
        "en": "Thank you, here is your change."
      },
      {
        "who": "B",
        "fr": "Merci beaucoup, bonne journée !",
        "en": "Thank you very much, have a good day!"
      }
    ]
  },
  "travel": {
    "title": "À la gare",
    "lines": [
      {
        "who": "A",
        "fr": "Excusez-moi, où est la gare, s'il vous plaît ?",
        "en": "Excuse me, where is the train station, please?"
      },
      {
        "who": "B",
        "fr": "Elle est tout droit, puis à gauche.",
        "en": "It's straight ahead, then to the left."
      },
      {
        "who": "A",
        "fr": "C'est loin d'ici ?",
        "en": "Is it far from here?"
      },
      {
        "who": "B",
        "fr": "Non, c'est à cinq minutes à pied.",
        "en": "No, it's five minutes on foot."
      },
      {
        "who": "A",
        "fr": "Merci ! Et il y a un train pour Paris ce matin ?",
        "en": "Thanks! And is there a train to Paris this morning?"
      },
      {
        "who": "B",
        "fr": "Oui, il y a un train à dix heures.",
        "en": "Yes, there is a train at ten o'clock."
      },
      {
        "who": "A",
        "fr": "Parfait, merci beaucoup.",
        "en": "Perfect, thank you very much."
      },
      {
        "who": "B",
        "fr": "Je vous en prie, bon voyage !",
        "en": "You're welcome, have a good trip!"
      }
    ]
  },
  "family": {
    "title": "Ma famille",
    "lines": [
      {
        "who": "A",
        "fr": "Tu as des frères et sœurs ?",
        "en": "Do you have brothers and sisters?"
      },
      {
        "who": "B",
        "fr": "Oui, j'ai un frère et une sœur.",
        "en": "Yes, I have a brother and a sister."
      },
      {
        "who": "A",
        "fr": "Comment s'appellent-ils ?",
        "en": "What are their names?"
      },
      {
        "who": "B",
        "fr": "Mon frère s'appelle Paul et ma sœur s'appelle Léa.",
        "en": "My brother is called Paul and my sister is called Léa."
      },
      {
        "who": "A",
        "fr": "Et tes parents, ils habitent où ?",
        "en": "And your parents, where do they live?"
      },
      {
        "who": "B",
        "fr": "Ils habitent à Marseille, avec mes grands-parents.",
        "en": "They live in Marseille, with my grandparents."
      },
      {
        "who": "A",
        "fr": "Tu as des enfants ?",
        "en": "Do you have children?"
      },
      {
        "who": "B",
        "fr": "Oui, j'ai deux enfants, un garçon et une fille.",
        "en": "Yes, I have two children, a boy and a girl."
      },
      {
        "who": "A",
        "fr": "C'est une belle famille !",
        "en": "That's a lovely family!"
      },
      {
        "who": "B",
        "fr": "Merci ! Et toi, tu as des enfants aussi ?",
        "en": "Thanks! And you, do you have children too?"
      }
    ]
  },
  "shopping": {
    "title": "Dans un magasin",
    "lines": [
      {
        "who": "A",
        "fr": "Bonjour, je peux vous aider ?",
        "en": "Hello, can I help you?"
      },
      {
        "who": "B",
        "fr": "Oui, je cherche une robe bleue.",
        "en": "Yes, I'm looking for a blue dress."
      },
      {
        "who": "A",
        "fr": "Quelle taille faites-vous ?",
        "en": "What size are you?"
      },
      {
        "who": "B",
        "fr": "Je fais du trente-huit.",
        "en": "I'm a size thirty-eight."
      },
      {
        "who": "A",
        "fr": "Voici une robe bleue en taille trente-huit. Vous voulez l'essayer ?",
        "en": "Here is a blue dress in size thirty-eight. Would you like to try it on?"
      },
      {
        "who": "B",
        "fr": "Oui, où sont les cabines d'essayage ?",
        "en": "Yes, where are the fitting rooms?"
      },
      {
        "who": "A",
        "fr": "Elles sont là-bas, à droite.",
        "en": "They are over there, on the right."
      },
      {
        "who": "B",
        "fr": "Merci. C'est combien, cette robe ?",
        "en": "Thanks. How much is this dress?"
      },
      {
        "who": "A",
        "fr": "Elle coûte quarante-cinq euros.",
        "en": "It costs forty-five euros."
      },
      {
        "who": "B",
        "fr": "D'accord, je vais l'essayer.",
        "en": "Okay, I'm going to try it on."
      }
    ]
  },
  "home": {
    "title": "Chez moi",
    "lines": [
      {
        "who": "A",
        "fr": "Tu habites où ?",
        "en": "Where do you live?"
      },
      {
        "who": "B",
        "fr": "J'habite dans un petit appartement au centre-ville.",
        "en": "I live in a small apartment in the city center."
      },
      {
        "who": "A",
        "fr": "Il y a combien de pièces ?",
        "en": "How many rooms are there?"
      },
      {
        "who": "B",
        "fr": "Il y a une chambre, un salon et une cuisine.",
        "en": "There is a bedroom, a living room and a kitchen."
      },
      {
        "who": "A",
        "fr": "Et le matin, qu'est-ce que tu fais chez toi ?",
        "en": "And in the morning, what do you do at home?"
      },
      {
        "who": "B",
        "fr": "Je me lève à sept heures et je prends le petit-déjeuner.",
        "en": "I get up at seven o'clock and I have breakfast."
      },
      {
        "who": "A",
        "fr": "Tu manges quoi le matin ?",
        "en": "What do you eat in the morning?"
      },
      {
        "who": "B",
        "fr": "Je mange du pain et je bois du café.",
        "en": "I eat bread and I drink coffee."
      },
      {
        "who": "A",
        "fr": "Et le soir, tu rentres tard ?",
        "en": "And in the evening, do you come home late?"
      },
      {
        "who": "B",
        "fr": "Non, je rentre à six heures et je regarde la télévision.",
        "en": "No, I come home at six o'clock and I watch television."
      }
    ]
  },
  "health": {
    "title": "À la pharmacie",
    "lines": [
      {
        "who": "A",
        "fr": "Bonjour, je ne me sens pas bien.",
        "en": "Hello, I don't feel well."
      },
      {
        "who": "B",
        "fr": "Qu'est-ce qui ne va pas ?",
        "en": "What's wrong?"
      },
      {
        "who": "A",
        "fr": "J'ai mal à la tête et j'ai un peu de fièvre.",
        "en": "I have a headache and I have a bit of a fever."
      },
      {
        "who": "B",
        "fr": "Depuis quand avez-vous ces symptômes ?",
        "en": "Since when have you had these symptoms?"
      },
      {
        "who": "A",
        "fr": "Depuis hier soir.",
        "en": "Since last night."
      },
      {
        "who": "B",
        "fr": "Vous avez aussi mal à la gorge ?",
        "en": "Do you also have a sore throat?"
      },
      {
        "who": "A",
        "fr": "Oui, un peu, et je tousse aussi.",
        "en": "Yes, a little, and I'm coughing too."
      },
      {
        "who": "B",
        "fr": "Je vous conseille ce médicament, deux fois par jour.",
        "en": "I recommend this medicine, twice a day."
      },
      {
        "who": "A",
        "fr": "Merci beaucoup, monsieur.",
        "en": "Thank you very much, sir."
      },
      {
        "who": "B",
        "fr": "De rien, reposez-vous bien !",
        "en": "You're welcome, get plenty of rest!"
      }
    ]
  },
  "routine": {
    "title": "Une journée typique",
    "lines": [
      {
        "who": "A",
        "fr": "Décris-moi ta journée typique.",
        "en": "Describe your typical day to me."
      },
      {
        "who": "B",
        "fr": "Alors, je me réveille à six heures et demie, puis je prends une douche.",
        "en": "Well, I wake up at half past six, then I take a shower."
      },
      {
        "who": "A",
        "fr": "Et après, qu'est-ce que tu fais ?",
        "en": "And after that, what do you do?"
      },
      {
        "who": "B",
        "fr": "Je prends le petit-déjeuner rapidement, et ensuite je pars au travail vers huit heures.",
        "en": "I have breakfast quickly, and then I leave for work around eight o'clock."
      },
      {
        "who": "A",
        "fr": "Tu travailles jusqu'à quelle heure ?",
        "en": "What time do you work until?"
      },
      {
        "who": "B",
        "fr": "Je travaille jusqu'à dix-sept heures, puis je rentre à la maison en métro.",
        "en": "I work until five o'clock, then I go home by subway."
      },
      {
        "who": "A",
        "fr": "Qu'est-ce que tu fais le soir ?",
        "en": "What do you do in the evening?"
      },
      {
        "who": "B",
        "fr": "En général, je prépare le dîner et je regarde un peu la télévision avant de me coucher.",
        "en": "Generally, I make dinner and watch a bit of television before going to bed."
      },
      {
        "who": "A",
        "fr": "Tu te couches tard ?",
        "en": "Do you go to bed late?"
      },
      {
        "who": "B",
        "fr": "Non, je me couche vers vingt-deux heures parce que je dois me lever tôt le lendemain.",
        "en": "No, I go to bed around ten o'clock because I have to get up early the next day."
      }
    ]
  },
  "work": {
    "title": "L'entretien d'embauche",
    "lines": [
      {
        "who": "A",
        "fr": "Bonjour, merci d'être venu. Pouvez-vous vous présenter ?",
        "en": "Hello, thanks for coming. Can you introduce yourself?"
      },
      {
        "who": "B",
        "fr": "Bonjour, je m'appelle Thomas et je suis développeur informatique depuis cinq ans.",
        "en": "Hello, my name is Thomas and I've been a software developer for five years."
      },
      {
        "who": "A",
        "fr": "Pourquoi voulez-vous travailler dans notre entreprise ?",
        "en": "Why do you want to work at our company?"
      },
      {
        "who": "B",
        "fr": "Parce que j'aime beaucoup vos projets et je voudrais apprendre de nouvelles compétences.",
        "en": "Because I really like your projects and I would like to learn new skills."
      },
      {
        "who": "A",
        "fr": "Quelles sont vos qualités principales ?",
        "en": "What are your main qualities?"
      },
      {
        "who": "B",
        "fr": "Je suis organisé, patient et j'aime travailler en équipe.",
        "en": "I am organized, patient and I like working in a team."
      },
      {
        "who": "A",
        "fr": "Et vos horaires actuels, comment se passent-ils ?",
        "en": "And your current hours, how do they work?"
      },
      {
        "who": "B",
        "fr": "Je travaille du lundi au vendredi, de neuf heures à dix-huit heures.",
        "en": "I work Monday to Friday, from nine to six."
      },
      {
        "who": "A",
        "fr": "Très bien. Nous vous contacterons la semaine prochaine.",
        "en": "Very good. We will contact you next week."
      },
      {
        "who": "B",
        "fr": "Merci beaucoup pour cet entretien, au revoir !",
        "en": "Thank you very much for this interview, goodbye!"
      }
    ]
  },
  "hobbies": {
    "title": "Le week-end dernier",
    "lines": [
      {
        "who": "A",
        "fr": "Qu'est-ce que tu aimes faire le week-end ?",
        "en": "What do you like to do on the weekend?"
      },
      {
        "who": "B",
        "fr": "J'aime faire du sport et lire des romans policiers.",
        "en": "I like doing sports and reading detective novels."
      },
      {
        "who": "A",
        "fr": "Tu fais quel genre de sport ?",
        "en": "What kind of sport do you do?"
      },
      {
        "who": "B",
        "fr": "Je fais du vélo le samedi matin avec des amis.",
        "en": "I go cycling on Saturday mornings with friends."
      },
      {
        "who": "A",
        "fr": "Ça a l'air sympa ! Et le dimanche ?",
        "en": "That sounds nice! And on Sundays?"
      },
      {
        "who": "B",
        "fr": "Le dimanche, je reste souvent à la maison pour cuisiner ou peindre.",
        "en": "On Sundays, I often stay home to cook or paint."
      },
      {
        "who": "A",
        "fr": "Tu peins depuis longtemps ?",
        "en": "Have you been painting for a long time?"
      },
      {
        "who": "B",
        "fr": "Depuis deux ans environ, c'est devenu ma passion.",
        "en": "For about two years, it has become my passion."
      },
      {
        "who": "A",
        "fr": "J'aimerais bien voir tes tableaux un jour.",
        "en": "I would love to see your paintings sometime."
      },
      {
        "who": "B",
        "fr": "Avec plaisir, je peux t'inviter chez moi ce week-end !",
        "en": "With pleasure, I can invite you to my place this weekend!"
      }
    ]
  },
  "city": {
    "title": "En ville",
    "lines": [
      {
        "who": "A",
        "fr": "Excusez-moi, savez-vous où se trouve la poste ?",
        "en": "Excuse me, do you know where the post office is?"
      },
      {
        "who": "B",
        "fr": "Oui, elle est juste après la banque, sur la place centrale.",
        "en": "Yes, it's just past the bank, on the main square."
      },
      {
        "who": "A",
        "fr": "Et la banque, elle ferme à quelle heure ?",
        "en": "And the bank, what time does it close?"
      },
      {
        "who": "B",
        "fr": "Elle ferme normalement à dix-sept heures, sauf le vendredi.",
        "en": "It normally closes at five o'clock, except on Fridays."
      },
      {
        "who": "A",
        "fr": "D'accord. Je dois aussi retirer de l'argent au distributeur.",
        "en": "Okay. I also need to withdraw money from the cash machine."
      },
      {
        "who": "B",
        "fr": "Il y en a un juste devant la banque, à côté de l'entrée.",
        "en": "There is one right in front of the bank, next to the entrance."
      },
      {
        "who": "A",
        "fr": "Merci beaucoup pour ces informations.",
        "en": "Thank you very much for this information."
      },
      {
        "who": "B",
        "fr": "Je vous en prie. Vous cherchez autre chose en ville ?",
        "en": "You're welcome. Are you looking for anything else in town?"
      },
      {
        "who": "A",
        "fr": "Oui, je cherche aussi une pharmacie de garde.",
        "en": "Yes, I'm also looking for an on-duty pharmacy."
      },
      {
        "who": "B",
        "fr": "Il y en a une ouverte vingt-quatre heures sur vingt-quatre près de l'hôpital.",
        "en": "There is one open twenty-four hours near the hospital."
      }
    ]
  },
  "weather": {
    "title": "La météo du jour",
    "lines": [
      {
        "who": "A",
        "fr": "Tu as vu la météo pour aujourd'hui ?",
        "en": "Did you see the weather forecast for today?"
      },
      {
        "who": "B",
        "fr": "Oui, il va faire beau et chaud cet après-midi.",
        "en": "Yes, it's going to be nice and warm this afternoon."
      },
      {
        "who": "A",
        "fr": "Super, on pourrait aller à la plage alors !",
        "en": "Great, we could go to the beach then!"
      },
      {
        "who": "B",
        "fr": "Bonne idée, mais il paraît qu'il va y avoir du vent ce soir.",
        "en": "Good idea, but apparently it's going to be windy this evening."
      },
      {
        "who": "A",
        "fr": "Ce n'est pas grave, on rentrera avant la tombée de la nuit.",
        "en": "That's okay, we'll go home before nightfall."
      },
      {
        "who": "B",
        "fr": "D'accord. Et demain, il va pleuvoir toute la journée.",
        "en": "Okay. And tomorrow, it's going to rain all day."
      },
      {
        "who": "A",
        "fr": "Alors on devrait prévoir une activité à l'intérieur pour demain.",
        "en": "Then we should plan an indoor activity for tomorrow."
      },
      {
        "who": "B",
        "fr": "On pourrait visiter le musée ou aller au cinéma.",
        "en": "We could visit the museum or go to the movies."
      },
      {
        "who": "A",
        "fr": "Allons au cinéma, ça me plairait beaucoup.",
        "en": "Let's go to the movies, I would like that a lot."
      },
      {
        "who": "B",
        "fr": "Parfait, je réserve les billets ce soir.",
        "en": "Perfect, I'll book the tickets tonight."
      }
    ]
  },
  "past": {
    "title": "Le week-end passé",
    "lines": [
      {
        "who": "A",
        "fr": "Qu'est-ce que tu as fait le week-end dernier ?",
        "en": "What did you do last weekend?"
      },
      {
        "who": "B",
        "fr": "Samedi, je suis allé au marché avec ma sœur, puis nous avons déjeuné au restaurant.",
        "en": "On Saturday, I went to the market with my sister, then we had lunch at a restaurant."
      },
      {
        "who": "A",
        "fr": "Et l'après-midi, qu'est-ce que vous avez fait ?",
        "en": "And in the afternoon, what did you do?"
      },
      {
        "who": "B",
        "fr": "Nous avons visité une exposition de photographie au centre-ville.",
        "en": "We visited a photography exhibition downtown."
      },
      {
        "who": "A",
        "fr": "Ça a l'air intéressant ! Et dimanche ?",
        "en": "That sounds interesting! And Sunday?"
      },
      {
        "who": "B",
        "fr": "Dimanche, j'ai dormi tard, puis j'ai regardé un film avec des amis.",
        "en": "On Sunday, I slept in, then I watched a movie with friends."
      },
      {
        "who": "A",
        "fr": "Vous avez regardé quel film ?",
        "en": "What movie did you watch?"
      },
      {
        "who": "B",
        "fr": "Nous avons regardé une comédie française, c'était très drôle.",
        "en": "We watched a French comedy, it was very funny."
      },
      {
        "who": "A",
        "fr": "Tu as passé un bon week-end alors !",
        "en": "You had a good weekend then!"
      },
      {
        "who": "B",
        "fr": "Oui, vraiment, et toi, qu'est-ce que tu as fait ?",
        "en": "Yes, really, and you, what did you do?"
      }
    ]
  },
  "future": {
    "title": "Projets pour le mois prochain",
    "lines": [
      {
        "who": "A",
        "fr": "Tu as des projets pour le mois prochain ?",
        "en": "Do you have plans for next month?"
      },
      {
        "who": "B",
        "fr": "Oui, je vais partir en vacances en Espagne avec ma famille.",
        "en": "Yes, I'm going to go on vacation to Spain with my family."
      },
      {
        "who": "A",
        "fr": "Combien de temps allez-vous rester là-bas ?",
        "en": "How long are you going to stay there?"
      },
      {
        "who": "B",
        "fr": "Nous allons rester deux semaines, à Barcelone et à Madrid.",
        "en": "We are going to stay two weeks, in Barcelona and Madrid."
      },
      {
        "who": "A",
        "fr": "Vous allez visiter des monuments célèbres ?",
        "en": "Are you going to visit famous landmarks?"
      },
      {
        "who": "B",
        "fr": "Bien sûr, nous allons voir la Sagrada Família et le musée du Prado.",
        "en": "Of course, we are going to see the Sagrada Família and the Prado museum."
      },
      {
        "who": "A",
        "fr": "Ça va être un beau voyage ! Et après les vacances ?",
        "en": "That's going to be a lovely trip! And after the vacation?"
      },
      {
        "who": "B",
        "fr": "Après, je vais commencer un nouveau travail à Lyon.",
        "en": "After that, I'm going to start a new job in Lyon."
      },
      {
        "who": "A",
        "fr": "Félicitations ! Tu vas déménager alors ?",
        "en": "Congratulations! Are you going to move then?"
      },
      {
        "who": "B",
        "fr": "Oui, je vais chercher un appartement le mois prochain.",
        "en": "Yes, I'm going to look for an apartment next month."
      }
    ]
  },
  "opinions": {
    "title": "Discussion sur un film",
    "lines": [
      {
        "who": "A",
        "fr": "Tu as aimé le film qu'on a regardé hier soir ?",
        "en": "Did you like the movie we watched last night?"
      },
      {
        "who": "B",
        "fr": "Pas vraiment, je l'ai trouvé un peu ennuyeux.",
        "en": "Not really, I found it a bit boring."
      },
      {
        "who": "A",
        "fr": "Ah bon ? Moi, je pense que c'était excellent !",
        "en": "Really? I think it was excellent!"
      },
      {
        "who": "B",
        "fr": "Je ne suis pas d'accord, l'histoire était trop lente à mon avis.",
        "en": "I don't agree, the story was too slow in my opinion."
      },
      {
        "who": "A",
        "fr": "Mais les acteurs jouaient très bien, non ?",
        "en": "But the actors performed very well, didn't they?"
      },
      {
        "who": "B",
        "fr": "C'est vrai, les acteurs étaient bons, mais le scénario manquait d'action.",
        "en": "That's true, the actors were good, but the script lacked action."
      },
      {
        "who": "A",
        "fr": "Tu préfères quel genre de films alors ?",
        "en": "What kind of movies do you prefer then?"
      },
      {
        "who": "B",
        "fr": "Je préfère les films d'action ou les comédies.",
        "en": "I prefer action movies or comedies."
      },
      {
        "who": "A",
        "fr": "D'accord, on choisira un film différent la prochaine fois.",
        "en": "Okay, we'll choose a different movie next time."
      },
      {
        "who": "B",
        "fr": "Oui, bonne idée, on pourra voter tous les deux !",
        "en": "Yes, good idea, we can both vote!"
      }
    ]
  },
  "travel_b1": {
    "title": "Un souvenir de voyage",
    "lines": [
      {
        "who": "A",
        "fr": "Tu ne devineras jamais ce qui m'est arrivé pendant mon voyage en Espagne.",
        "en": "You'll never guess what happened to me during my trip to Spain."
      },
      {
        "who": "B",
        "fr": "Raconte-moi tout, j'adore tes histoires de vacances.",
        "en": "Tell me everything, I love your vacation stories."
      },
      {
        "who": "A",
        "fr": "On a raté notre train à Barcelone parce que le taxi est arrivé en retard.",
        "en": "We missed our train in Barcelona because the taxi arrived late."
      },
      {
        "who": "B",
        "fr": "Oh non, qu'est-ce que vous avez fait alors?",
        "en": "Oh no, what did you do then?"
      },
      {
        "who": "A",
        "fr": "Heureusement, il y avait un autre train deux heures plus tard, mais nous avons dû payer un supplément.",
        "en": "Luckily, there was another train two hours later, but we had to pay an extra fee."
      },
      {
        "who": "B",
        "fr": "C'est vraiment dommage. Et le reste du voyage s'est bien passé?",
        "en": "That's really a shame. And did the rest of the trip go well?"
      },
      {
        "who": "A",
        "fr": "Oui, malgré ce petit incident, nous avons visité des endroits magnifiques et mangé des tapas délicieuses.",
        "en": "Yes, despite that small incident, we visited beautiful places and ate delicious tapas."
      },
      {
        "who": "B",
        "fr": "Donc finalement, ce contretemps ne vous a pas gâché les vacances.",
        "en": "So in the end, that setback didn't ruin your vacation."
      },
      {
        "who": "A",
        "fr": "Pas du tout, au contraire, on en rit encore aujourd'hui.",
        "en": "Not at all, on the contrary, we still laugh about it today."
      },
      {
        "who": "B",
        "fr": "C'est le plus important, garder le sourire malgré les imprévus.",
        "en": "That's the most important thing, keeping a smile despite the unexpected."
      }
    ]
  },
  "environment": {
    "title": "Le tri au bureau",
    "lines": [
      {
        "who": "A",
        "fr": "Je trouve qu'on ne recycle pas assez au bureau, il faut faire quelque chose.",
        "en": "I find that we don't recycle enough at the office, we need to do something."
      },
      {
        "who": "B",
        "fr": "Tu as raison, mais je pense que les employés ne sont pas assez informés.",
        "en": "You're right, but I think the employees aren't informed enough."
      },
      {
        "who": "A",
        "fr": "On pourrait installer des poubelles de tri dans chaque salle, non?",
        "en": "We could install sorting bins in every room, couldn't we?"
      },
      {
        "who": "B",
        "fr": "Bonne idée, mais il faudrait aussi organiser une réunion pour expliquer les règles.",
        "en": "Good idea, but we'd also need to organize a meeting to explain the rules."
      },
      {
        "who": "A",
        "fr": "D'accord, et si on encourageait les gens à apporter leurs propres tasses au lieu des gobelets en plastique?",
        "en": "Okay, and what if we encouraged people to bring their own cups instead of plastic ones?"
      },
      {
        "who": "B",
        "fr": "Exactement, ça réduirait beaucoup nos déchets quotidiens.",
        "en": "Exactly, that would greatly reduce our daily waste."
      },
      {
        "who": "A",
        "fr": "Je crois qu'on devrait aussi proposer ces idées à la direction.",
        "en": "I think we should also propose these ideas to management."
      },
      {
        "who": "B",
        "fr": "Oui, plus on est nombreux à insister, plus vite les choses changeront.",
        "en": "Yes, the more of us insist, the faster things will change."
      },
      {
        "who": "A",
        "fr": "Alors on prépare une petite présentation ensemble?",
        "en": "So shall we prepare a short presentation together?"
      },
      {
        "who": "B",
        "fr": "Avec plaisir, je suis convaincu que ça vaut le coup.",
        "en": "Gladly, I'm convinced it's worth it."
      }
    ]
  },
  "media": {
    "title": "Trop d'écrans",
    "lines": [
      {
        "who": "A",
        "fr": "Tu as vu cette information qui circule sur les réseaux sociaux?",
        "en": "Did you see that news going around on social media?"
      },
      {
        "who": "B",
        "fr": "Laquelle? Il y en a tellement en ce moment.",
        "en": "Which one? There's so much going around right now."
      },
      {
        "who": "A",
        "fr": "Celle sur la nouvelle loi concernant le temps d'écran des adolescents.",
        "en": "The one about the new law on teenagers' screen time."
      },
      {
        "who": "B",
        "fr": "Ah oui, j'en ai entendu parler, mais je ne sais pas si c'est vraiment fiable.",
        "en": "Oh yes, I heard about it, but I don't know if it's really reliable."
      },
      {
        "who": "A",
        "fr": "C'est justement le problème, on partage des articles sans vérifier la source.",
        "en": "That's exactly the problem, we share articles without checking the source."
      },
      {
        "who": "B",
        "fr": "Tu as raison, moi-même je passe trop de temps à faire défiler mon fil d'actualité sans réfléchir.",
        "en": "You're right, I myself spend too much time scrolling my feed without thinking."
      },
      {
        "who": "A",
        "fr": "Peut-être qu'on devrait essayer de limiter notre utilisation du téléphone le soir.",
        "en": "Maybe we should try to limit our phone use in the evening."
      },
      {
        "who": "B",
        "fr": "Bonne idée, on pourrait se fixer un objectif ensemble, comme une heure maximum par jour.",
        "en": "Good idea, we could set a goal together, like one hour maximum per day."
      },
      {
        "who": "A",
        "fr": "D'accord, et on se donne des nouvelles pour voir si on tient nos résolutions.",
        "en": "Okay, and we'll check in with each other to see if we're keeping our resolutions."
      },
      {
        "who": "B",
        "fr": "Ça me motive, je suis partant pour essayer.",
        "en": "That motivates me, I'm up for trying."
      }
    ]
  },
  "education": {
    "title": "Le stress des examens",
    "lines": [
      {
        "who": "A",
        "fr": "Je suis vraiment stressée à cause de mes examens la semaine prochaine.",
        "en": "I'm really stressed because of my exams next week."
      },
      {
        "who": "B",
        "fr": "Je comprends, moi aussi j'ai du mal à dormir en ce moment.",
        "en": "I understand, I'm also having trouble sleeping right now."
      },
      {
        "who": "A",
        "fr": "En plus, je ne sais pas encore quelle filière choisir pour l'année prochaine.",
        "en": "On top of that, I still don't know which course of study to choose for next year."
      },
      {
        "who": "B",
        "fr": "Tu hésites entre quoi exactement?",
        "en": "What exactly are you hesitating between?"
      },
      {
        "who": "A",
        "fr": "Entre continuer en économie ou changer pour des études de langues.",
        "en": "Between continuing in economics or switching to language studies."
      },
      {
        "who": "B",
        "fr": "À mon avis, il faut choisir ce qui te passionne vraiment, pas seulement ce qui semble plus facile.",
        "en": "In my opinion, you should choose what really excites you, not just what seems easier."
      },
      {
        "who": "A",
        "fr": "Tu as raison, mais j'ai peur de faire le mauvais choix.",
        "en": "You're right, but I'm afraid of making the wrong choice."
      },
      {
        "who": "B",
        "fr": "Personne n'est parfaitement sûr de son avenir, l'important c'est d'essayer.",
        "en": "Nobody is perfectly sure about their future, what matters is trying."
      },
      {
        "who": "A",
        "fr": "Merci, ça me rassure un peu de parler avec toi.",
        "en": "Thanks, it reassures me a bit to talk with you."
      },
      {
        "who": "B",
        "fr": "N'oublie pas de te reposer aussi, le stress n'aide jamais à bien réviser.",
        "en": "Don't forget to rest too, stress never helps you study well."
      }
    ]
  },
  "relationships": {
    "title": "Une réconciliation",
    "lines": [
      {
        "who": "A",
        "fr": "Je suis encore un peu fâché à propos de samedi dernier.",
        "en": "I'm still a bit upset about last Saturday."
      },
      {
        "who": "B",
        "fr": "Je sais, et je voulais justement m'excuser pour ça.",
        "en": "I know, and I actually wanted to apologize for that."
      },
      {
        "who": "A",
        "fr": "Tu as annulé notre sortie à la dernière minute sans vraiment d'explication.",
        "en": "You canceled our outing at the last minute without really explaining."
      },
      {
        "who": "B",
        "fr": "Tu as raison, j'aurais dû te prévenir plus tôt, c'était irrespectueux de ma part.",
        "en": "You're right, I should have told you earlier, it was disrespectful of me."
      },
      {
        "who": "A",
        "fr": "J'avais l'impression que notre amitié ne comptait plus autant pour toi.",
        "en": "I had the feeling our friendship didn't matter as much to you anymore."
      },
      {
        "who": "B",
        "fr": "Pas du tout, j'ai eu un problème de famille et je n'ai pas su comment te le dire.",
        "en": "Not at all, I had a family problem and I didn't know how to tell you."
      },
      {
        "who": "A",
        "fr": "Ah, je ne savais pas, tu aurais pu m'en parler directement.",
        "en": "Oh, I didn't know, you could have talked to me about it directly."
      },
      {
        "who": "B",
        "fr": "Tu as raison, la prochaine fois je serai plus honnête avec toi.",
        "en": "You're right, next time I'll be more honest with you."
      },
      {
        "who": "A",
        "fr": "D'accord, j'apprécie que tu reconnaisses ton erreur.",
        "en": "Okay, I appreciate that you're acknowledging your mistake."
      },
      {
        "who": "B",
        "fr": "Merci de ta compréhension, on se reprend ce week-end?",
        "en": "Thanks for understanding, shall we try again this weekend?"
      }
    ]
  },
  "culture": {
    "title": "Critique de film",
    "lines": [
      {
        "who": "A",
        "fr": "Alors, qu'est-ce que tu as pensé du dernier film de ce réalisateur?",
        "en": "So, what did you think of this director's latest film?"
      },
      {
        "who": "B",
        "fr": "Franchement, je l'ai trouvé un peu long, mais l'histoire était touchante.",
        "en": "Honestly, I found it a bit long, but the story was touching."
      },
      {
        "who": "A",
        "fr": "Je suis d'accord sur la longueur, par contre j'ai adoré la mise en scène.",
        "en": "I agree about the length, on the other hand I loved the direction."
      },
      {
        "who": "B",
        "fr": "Oui, les images étaient magnifiques, surtout les scènes en extérieur.",
        "en": "Yes, the visuals were magnificent, especially the outdoor scenes."
      },
      {
        "who": "A",
        "fr": "Et les acteurs, tu les as trouvés convaincants?",
        "en": "And the actors, did you find them convincing?"
      },
      {
        "who": "B",
        "fr": "L'actrice principale était excellente, mais je trouve que certains dialogues manquaient de naturel.",
        "en": "The lead actress was excellent, but I think some dialogue lacked naturalness."
      },
      {
        "who": "A",
        "fr": "C'est vrai, quelques répliques semblaient un peu forcées.",
        "en": "That's true, a few lines seemed a bit forced."
      },
      {
        "who": "B",
        "fr": "Malgré tout, je le recommanderais pour la photographie et la musique.",
        "en": "Despite everything, I'd recommend it for the cinematography and the music."
      },
      {
        "who": "A",
        "fr": "Moi aussi, même si ce n'est pas parfait, ça vaut le détour.",
        "en": "Me too, even if it's not perfect, it's worth checking out."
      },
      {
        "who": "B",
        "fr": "On devrait aller voir sa prochaine sortie ensemble.",
        "en": "We should go see his next release together."
      }
    ]
  },
  "health_b1": {
    "title": "Conseils du médecin",
    "lines": [
      {
        "who": "A",
        "fr": "Docteur, je me sens fatigué depuis plusieurs semaines, je ne sais pas pourquoi.",
        "en": "Doctor, I've been feeling tired for several weeks, I don't know why."
      },
      {
        "who": "B",
        "fr": "Dites-moi, comment est votre alimentation en ce moment?",
        "en": "Tell me, how is your diet at the moment?"
      },
      {
        "who": "A",
        "fr": "Pas terrible, je mange souvent des plats rapides et je saute parfois le petit-déjeuner.",
        "en": "Not great, I often eat fast food and I sometimes skip breakfast."
      },
      {
        "who": "B",
        "fr": "Il faut absolument que vous preniez un vrai repas le matin, c'est essentiel pour votre énergie.",
        "en": "You absolutely must have a real meal in the morning, it's essential for your energy."
      },
      {
        "who": "A",
        "fr": "D'accord, et pour le sommeil, je me couche assez tard à cause du travail.",
        "en": "Okay, and as for sleep, I go to bed rather late because of work."
      },
      {
        "who": "B",
        "fr": "Vous devriez essayer de dormir au moins sept heures par nuit, sinon votre corps ne récupère pas assez.",
        "en": "You should try to sleep at least seven hours a night, otherwise your body doesn't recover enough."
      },
      {
        "who": "A",
        "fr": "Je vais essayer, mais c'est difficile de changer mes habitudes.",
        "en": "I'll try, but it's hard to change my habits."
      },
      {
        "who": "B",
        "fr": "Il faut y aller progressivement, et il serait bon aussi de faire un peu d'exercice chaque jour.",
        "en": "You need to go gradually, and it would also be good to exercise a little every day."
      },
      {
        "who": "A",
        "fr": "Une marche le soir, par exemple?",
        "en": "A walk in the evening, for example?"
      },
      {
        "who": "B",
        "fr": "Exactement, même vingt minutes suffiraient pour commencer à voir une différence.",
        "en": "Exactly, even twenty minutes would be enough to start seeing a difference."
      }
    ]
  },
  "future_plans_b1": {
    "title": "Rêves d'avenir",
    "lines": [
      {
        "who": "A",
        "fr": "Si tu pouvais vivre n'importe où dans le monde, où irais-tu?",
        "en": "If you could live anywhere in the world, where would you go?"
      },
      {
        "who": "B",
        "fr": "Je crois que je choisirais une petite ville au bord de la mer, peut-être au Portugal.",
        "en": "I think I'd choose a small town by the sea, maybe in Portugal."
      },
      {
        "who": "A",
        "fr": "Vraiment? Moi, si j'avais assez d'argent, j'achèterais une maison à la montagne.",
        "en": "Really? Me, if I had enough money, I'd buy a house in the mountains."
      },
      {
        "who": "B",
        "fr": "Ça te ressemble bien, tu as toujours aimé la nature et le calme.",
        "en": "That sounds just like you, you've always loved nature and quiet."
      },
      {
        "who": "A",
        "fr": "Et si tu pouvais changer de métier demain, qu'est-ce que tu ferais?",
        "en": "And if you could change careers tomorrow, what would you do?"
      },
      {
        "who": "B",
        "fr": "Je deviendrais probablement photographe, j'ai toujours adoré capturer des moments.",
        "en": "I'd probably become a photographer, I've always loved capturing moments."
      },
      {
        "who": "A",
        "fr": "C'est un beau rêve, pourquoi tu ne commences pas maintenant, à temps partiel?",
        "en": "That's a beautiful dream, why don't you start now, part-time?"
      },
      {
        "who": "B",
        "fr": "Tu as peut-être raison, si je m'organisais mieux, je pourrais essayer les week-ends.",
        "en": "You might be right, if I organized myself better, I could try it on weekends."
      },
      {
        "who": "A",
        "fr": "Exactement, il ne faut jamais attendre le moment parfait pour commencer.",
        "en": "Exactly, you should never wait for the perfect moment to start."
      },
      {
        "who": "B",
        "fr": "Merci de m'encourager, ça me donne vraiment envie d'essayer.",
        "en": "Thanks for encouraging me, it really makes me want to try."
      }
    ]
  },
  "debate": {
    "title": "Un débat animé",
    "lines": [
      {
        "who": "A",
        "fr": "Je ne pense pas qu'il soit raisonnable d'interdire totalement les voitures en centre-ville.",
        "en": "I don't think it's reasonable to completely ban cars in the city center."
      },
      {
        "who": "B",
        "fr": "Au contraire, il est indispensable qu'on prenne des mesures radicales pour réduire la pollution.",
        "en": "On the contrary, it's essential that we take radical measures to reduce pollution."
      },
      {
        "who": "A",
        "fr": "Certes, mais il faudrait d'abord que les transports en commun soient suffisamment développés.",
        "en": "Granted, but public transport would first need to be sufficiently developed."
      },
      {
        "who": "B",
        "fr": "C'est vrai, cependant je doute que les autorités attendent la solution parfaite pour agir.",
        "en": "That's true, however I doubt the authorities will wait for the perfect solution to act."
      },
      {
        "who": "A",
        "fr": "Je crains surtout que cette interdiction ne pénalise les habitants des zones mal desservies.",
        "en": "I mostly fear that this ban would penalize residents of poorly served areas."
      },
      {
        "who": "B",
        "fr": "Il est possible que certains soient pénalisés au début, mais l'urgence climatique exige des sacrifices.",
        "en": "It's possible some would be penalized at first, but the climate emergency demands sacrifices."
      },
      {
        "who": "A",
        "fr": "Je comprends ton point de vue, bien que je ne sois pas convaincu que ce soit la meilleure priorité.",
        "en": "I understand your point of view, although I'm not convinced this is the best priority."
      },
      {
        "who": "B",
        "fr": "Quelle que soit la mesure choisie, il faut qu'on agisse avant qu'il ne soit trop tard.",
        "en": "Whatever measure is chosen, we need to act before it's too late."
      },
      {
        "who": "A",
        "fr": "Sur ce point, je suis d'accord, même si nos méthodes divergent.",
        "en": "On that point, I agree, even if our methods differ."
      },
      {
        "who": "B",
        "fr": "L'essentiel est que le débat existe et qu'on cherche ensemble des solutions durables.",
        "en": "What matters is that the debate exists and that we seek lasting solutions together."
      }
    ]
  },
  "business": {
    "title": "Une négociation",
    "lines": [
      {
        "who": "A",
        "fr": "Avant de signer, j'aimerais que nous revoyions les clauses concernant les délais de livraison.",
        "en": "Before signing, I'd like us to review the clauses concerning delivery deadlines."
      },
      {
        "who": "B",
        "fr": "Bien sûr, quelles sont vos réserves exactement à ce sujet?",
        "en": "Of course, what exactly are your reservations about this?"
      },
      {
        "who": "A",
        "fr": "Il me semble que trente jours soient insuffisants pour garantir une qualité constante.",
        "en": "It seems to me that thirty days are insufficient to guarantee consistent quality."
      },
      {
        "who": "B",
        "fr": "Je comprends votre inquiétude, mais il faudrait que nous restions compétitifs face à nos concurrents.",
        "en": "I understand your concern, but we need to remain competitive against our rivals."
      },
      {
        "who": "A",
        "fr": "Peut-être pourrions-nous envisager un compromis, disons quarante-cinq jours avec des pénalités en cas de retard.",
        "en": "Perhaps we could consider a compromise, say forty-five days with penalties in case of delay."
      },
      {
        "who": "B",
        "fr": "C'est une proposition intéressante, à condition que les pénalités soient raisonnables pour les deux parties.",
        "en": "That's an interesting proposal, provided the penalties are reasonable for both parties."
      },
      {
        "who": "A",
        "fr": "Nous pourrions aussi ajouter une clause de révision après six mois, pour ajuster si nécessaire.",
        "en": "We could also add a review clause after six months, to adjust if necessary."
      },
      {
        "who": "B",
        "fr": "J'y suis favorable, pourvu que cela n'alourdisse pas trop la procédure administrative.",
        "en": "I'm in favor, provided it doesn't make the administrative process too cumbersome."
      },
      {
        "who": "A",
        "fr": "Dans ce cas, je propose que nos juristes finalisent les détails d'ici la fin de la semaine.",
        "en": "In that case, I propose our lawyers finalize the details by the end of the week."
      },
      {
        "who": "B",
        "fr": "Parfait, je transmets votre proposition à la direction dès aujourd'hui.",
        "en": "Perfect, I'll pass your proposal on to management today."
      }
    ]
  },
  "politics": {
    "title": "Une réforme controversée",
    "lines": [
      {
        "who": "A",
        "fr": "Je ne suis pas certain que cette réforme fiscale produise les effets escomptés.",
        "en": "I'm not certain this tax reform will produce the expected effects."
      },
      {
        "who": "B",
        "fr": "Il est vrai que les résultats restent incertains, mais il fallait bien que le gouvernement agisse face au déficit.",
        "en": "It's true the results remain uncertain, but the government had to act given the deficit."
      },
      {
        "who": "A",
        "fr": "Peut-être, cependant je doute qu'une simple hausse des impôts suffise à résoudre le problème structurel.",
        "en": "Perhaps, however I doubt a simple tax increase is enough to solve the structural problem."
      },
      {
        "who": "B",
        "fr": "Tu as sans doute raison sur ce point, à moins que des réformes plus profondes n'accompagnent la mesure.",
        "en": "You're probably right on that point, unless deeper reforms accompany the measure."
      },
      {
        "who": "A",
        "fr": "C'est justement ce qui m'inquiète, qu'on se contente d'une solution superficielle par manque de courage politique.",
        "en": "That's exactly what worries me, that we settle for a superficial solution out of lack of political courage."
      },
      {
        "who": "B",
        "fr": "Je partage en partie ton scepticisme, bien qu'il faille reconnaître que le contexte économique complique tout.",
        "en": "I partly share your skepticism, although it must be acknowledged that the economic context complicates everything."
      },
      {
        "who": "A",
        "fr": "En tout cas, j'aimerais que les citoyens soient mieux informés avant qu'on ne vote une telle loi.",
        "en": "In any case, I'd like citizens to be better informed before such a law is voted on."
      },
      {
        "who": "B",
        "fr": "Là-dessus, nous sommes d'accord: quel que soit notre avis, la transparence reste indispensable.",
        "en": "On that we agree: whatever our opinion, transparency remains essential."
      },
      {
        "who": "A",
        "fr": "Espérons que le débat parlementaire permette d'affiner le texte avant son adoption définitive.",
        "en": "Let's hope the parliamentary debate allows the text to be refined before its final adoption."
      },
      {
        "who": "B",
        "fr": "Souhaitons-le, car il serait dommage que cette réforme échoue faute de dialogue.",
        "en": "Let's hope so, because it would be a shame if this reform failed for lack of dialogue."
      }
    ]
  },
  "literature": {
    "title": "Un club de lecture",
    "lines": [
      {
        "who": "A",
        "fr": "Je trouve fascinant que l'auteur ait choisi de ne jamais nommer son personnage principal.",
        "en": "I find it fascinating that the author chose never to name the main character."
      },
      {
        "who": "B",
        "fr": "Oui, cela renforce l'idée que ce récit pourrait être celui de n'importe qui, pas seulement d'un individu précis.",
        "en": "Yes, it reinforces the idea that this story could belong to anyone, not just one specific person."
      },
      {
        "who": "A",
        "fr": "Il est possible que ce choix reflète justement le thème de la perte d'identité qui traverse tout le roman.",
        "en": "It's possible this choice reflects precisely the theme of lost identity that runs through the whole novel."
      },
      {
        "who": "B",
        "fr": "Exactement, et je ne crois pas que ce soit un hasard si la ville elle-même reste anonyme.",
        "en": "Exactly, and I don't think it's a coincidence that the city itself remains unnamed."
      },
      {
        "who": "A",
        "fr": "Ce qui m'a le plus marqué, c'est que malgré la tristesse du sujet, l'écriture reste pleine d'espoir.",
        "en": "What struck me most is that despite the sadness of the subject, the writing remains full of hope."
      },
      {
        "who": "B",
        "fr": "Je suis d'accord, bien que certains passages m'aient semblé un peu répétitifs vers le milieu du livre.",
        "en": "I agree, although some passages seemed a bit repetitive to me around the middle of the book."
      },
      {
        "who": "A",
        "fr": "C'est vrai, quoique je pense que cette répétition soit voulue, pour souligner la monotonie du quotidien du héros.",
        "en": "That's true, though I think that repetition is deliberate, to underline the monotony of the hero's daily life."
      },
      {
        "who": "B",
        "fr": "Intéressant, je n'avais pas envisagé la répétition sous cet angle-là.",
        "en": "Interesting, I hadn't considered the repetition from that angle."
      },
      {
        "who": "A",
        "fr": "C'est pour cela que j'adore nos discussions, elles m'aident à voir les textes autrement.",
        "en": "That's why I love our discussions, they help me see the texts differently."
      },
      {
        "who": "B",
        "fr": "Moi aussi, j'ai hâte de voir ce que les autres membres du club en pensent.",
        "en": "Me too, I can't wait to see what the other club members think."
      }
    ]
  },
  "science": {
    "title": "Une avancée scientifique",
    "lines": [
      {
        "who": "A",
        "fr": "Avez-vous entendu parler de cette avancée en matière de modification génétique?",
        "en": "Have you heard about this breakthrough in genetic modification?"
      },
      {
        "who": "B",
        "fr": "Oui, il paraît qu'on puisse désormais corriger certaines maladies héréditaires avant la naissance.",
        "en": "Yes, it seems that certain hereditary diseases can now be corrected before birth."
      },
      {
        "who": "A",
        "fr": "C'est remarquable, mais je crains que cela ne pose de sérieuses questions éthiques.",
        "en": "That's remarkable, but I fear it raises serious ethical questions."
      },
      {
        "who": "B",
        "fr": "Lesquelles, selon vous? Il me semble que soigner des maladies graves soit plutôt positif.",
        "en": "Which ones, in your view? It seems to me that treating serious diseases is rather positive."
      },
      {
        "who": "A",
        "fr": "Certes, mais qui décide de la limite entre soigner une maladie et améliorer des caractéristiques génétiques?",
        "en": "True, but who decides the line between treating a disease and enhancing genetic traits?"
      },
      {
        "who": "B",
        "fr": "C'est une question légitime, bien qu'il existe déjà des comités chargés d'encadrer ces pratiques.",
        "en": "That's a legitimate question, although there are already committees responsible for overseeing these practices."
      },
      {
        "who": "A",
        "fr": "J'aimerais être aussi confiant que vous, mais je doute que la régulation suive le rythme des découvertes.",
        "en": "I'd like to be as confident as you, but I doubt regulation keeps pace with discoveries."
      },
      {
        "who": "B",
        "fr": "Il est vrai que la science avance parfois plus vite que la loi ne peut s'adapter.",
        "en": "It's true that science sometimes moves faster than the law can adapt."
      },
      {
        "who": "A",
        "fr": "Il faudrait donc qu'un débat public ait lieu avant que ces technologies ne se généralisent.",
        "en": "A public debate should therefore take place before these technologies become widespread."
      },
      {
        "who": "B",
        "fr": "Là-dessus, je vous rejoins entièrement, la transparence doit précéder le progrès.",
        "en": "On that I fully agree with you, transparency must precede progress."
      }
    ]
  },
  "immigration": {
    "title": "Entre deux cultures",
    "lines": [
      {
        "who": "A",
        "fr": "Parfois, je me demande si je dois me sentir plus français ou plus algérien.",
        "en": "Sometimes I wonder if I should feel more French or more Algerian."
      },
      {
        "who": "B",
        "fr": "Je comprends ce sentiment, moi-même j'ai grandi entre deux cultures sans jamais choisir vraiment l'une ou l'autre.",
        "en": "I understand that feeling, I myself grew up between two cultures without ever really choosing one or the other."
      },
      {
        "who": "A",
        "fr": "Il est étrange que certains attendent qu'on choisisse une seule identité, comme si les deux ne pouvaient coexister.",
        "en": "It's strange that some people expect us to choose a single identity, as if the two couldn't coexist."
      },
      {
        "who": "B",
        "fr": "Exactement, je ne pense pas qu'il soit nécessaire de renoncer à une culture pour appartenir pleinement à une autre.",
        "en": "Exactly, I don't think it's necessary to give up one culture to fully belong to another."
      },
      {
        "who": "A",
        "fr": "Pourtant, au travail, j'ai l'impression qu'on me perçoive toujours d'abord comme étranger, malgré ma nationalité française.",
        "en": "And yet at work, I feel like I'm always seen as a foreigner first, despite my French nationality."
      },
      {
        "who": "B",
        "fr": "C'est malheureusement fréquent, bien que les mentalités évoluent lentement, génération après génération.",
        "en": "That's unfortunately common, although attitudes are slowly changing, generation after generation."
      },
      {
        "who": "A",
        "fr": "J'aimerais qu'on reconnaisse que l'identité puisse être plurielle, sans que cela remette en cause l'appartenance à un pays.",
        "en": "I'd like people to recognize that identity can be plural, without that calling into question belonging to a country."
      },
      {
        "who": "B",
        "fr": "Je suis convaincu que c'est justement cette diversité qui enrichit notre société, pour peu qu'on apprenne à l'accepter.",
        "en": "I'm convinced it's exactly this diversity that enriches our society, as long as we learn to accept it."
      },
      {
        "who": "A",
        "fr": "Merci de me dire ça, ça me fait du bien d'en parler avec quelqu'un qui vit la même chose.",
        "en": "Thank you for saying that, it does me good to talk about it with someone who experiences the same thing."
      },
      {
        "who": "B",
        "fr": "On n'est pas seuls, même si on a parfois l'impression du contraire.",
        "en": "We're not alone, even if we sometimes feel otherwise."
      }
    ]
  },
  "law": {
    "title": "Un dilemme juridique",
    "lines": [
      {
        "who": "A",
        "fr": "Maître, pensez-vous que le droit à la vie privée doive primer sur la liberté de la presse dans cette affaire?",
        "en": "Counselor, do you think the right to privacy should take precedence over freedom of the press in this case?"
      },
      {
        "who": "B",
        "fr": "C'est une question délicate, il conviendrait que les tribunaux évaluent chaque cas selon son contexte particulier.",
        "en": "It's a delicate question, the courts should evaluate each case according to its particular context."
      },
      {
        "who": "A",
        "fr": "Certes, mais ne craignez-vous pas qu'une jurisprudence trop restrictive ne nuise à la liberté d'informer?",
        "en": "True, but aren't you afraid that overly restrictive case law would harm the freedom to inform?"
      },
      {
        "who": "B",
        "fr": "Il est vrai que cet équilibre reste fragile, bien que la loi prévoie déjà des exceptions pour l'intérêt public.",
        "en": "It's true that this balance remains fragile, although the law already provides exceptions for public interest."
      },
      {
        "who": "A",
        "fr": "Encore faudrait-il que l'on définisse clairement ce que recouvre cette notion d'intérêt public.",
        "en": "We would still need to clearly define what this notion of public interest covers."
      },
      {
        "who": "B",
        "fr": "Vous avez raison, c'est précisément là que réside toute la difficulté de l'interprétation juridique.",
        "en": "You're right, that's precisely where the whole difficulty of legal interpretation lies."
      },
      {
        "who": "A",
        "fr": "Selon vous, la nouvelle proposition de loi apporterait-elle davantage de clarté sur ce point?",
        "en": "In your view, would the new bill bring more clarity on this point?"
      },
      {
        "who": "B",
        "fr": "Je le pense, à condition que les amendements proposés par le Sénat soient retenus dans le texte final.",
        "en": "I think so, provided the amendments proposed by the Senate are kept in the final text."
      },
      {
        "who": "A",
        "fr": "Espérons donc que le législateur parvienne à un compromis satisfaisant pour toutes les parties concernées.",
        "en": "Let's hope, then, that the lawmakers reach a compromise satisfactory to all parties involved."
      },
      {
        "who": "B",
        "fr": "C'est également mon souhait, car la sécurité juridique profite autant aux citoyens qu'à la presse elle-même.",
        "en": "That is also my wish, as legal certainty benefits citizens as much as the press itself."
      }
    ]
  },
  "career": {
    "title": "Un entretien d'embauche",
    "lines": [
      {
        "who": "A",
        "fr": "Merci d'être venu. Pourriez-vous nous expliquer pourquoi vous souhaitez rejoindre notre entreprise?",
        "en": "Thank you for coming. Could you explain why you'd like to join our company?"
      },
      {
        "who": "B",
        "fr": "Avec plaisir. Je suis convaincu que vos valeurs correspondent parfaitement à ma vision du travail en équipe.",
        "en": "Gladly. I'm convinced your values align perfectly with my vision of teamwork."
      },
      {
        "who": "A",
        "fr": "Quelles sont, selon vous, vos principales qualités pour ce poste de chef de projet?",
        "en": "In your view, what are your main strengths for this project manager position?"
      },
      {
        "who": "B",
        "fr": "Je dirais ma capacité d'organisation, ainsi que mon aisance à communiquer avec des équipes variées.",
        "en": "I'd say my organizational skills, as well as my ease communicating with diverse teams."
      },
      {
        "who": "A",
        "fr": "Il arrive que nos projets connaissent des imprévus importants. Comment réagiriez-vous face à une telle situation?",
        "en": "Our projects sometimes face significant unforeseen events. How would you react to such a situation?"
      },
      {
        "who": "B",
        "fr": "Je m'efforcerais avant tout de garder mon calme, puis d'identifier rapidement des solutions alternatives avec l'équipe.",
        "en": "I would first try to stay calm, then quickly identify alternative solutions with the team."
      },
      {
        "who": "A",
        "fr": "Avez-vous des questions concernant le poste ou l'entreprise avant que nous ne poursuivions?",
        "en": "Do you have any questions about the position or the company before we continue?"
      },
      {
        "who": "B",
        "fr": "Oui, j'aimerais savoir quelles perspectives d'évolution seraient envisageables après une première année.",
        "en": "Yes, I'd like to know what growth opportunities might be possible after a first year."
      },
      {
        "who": "A",
        "fr": "D'ici deux ou trois ans, un poste de responsable pourrait tout à fait s'ouvrir à vous.",
        "en": "Within two or three years, a management position could well open up for you."
      },
      {
        "who": "B",
        "fr": "C'est très encourageant, cela confirme mon souhait de m'investir durablement au sein de votre structure.",
        "en": "That's very encouraging, it confirms my wish to commit long-term within your organization."
      }
    ]
  }
};

const PHRASES = {
  "small_talk": {
    "title": "Small Talk",
    "icon": "🗨️",
    "items": [
      {
        "fr": "Ça va ?",
        "ph": "[sa VA]",
        "en": "How's it going? / You OK?"
      },
      {
        "fr": "Ça roule ?",
        "ph": "[sa ROOL]",
        "en": "How's it going? (very casual)"
      },
      {
        "fr": "Quoi de neuf ?",
        "ph": "[kwa duh NUHF]",
        "en": "What's new?"
      },
      {
        "fr": "Il fait beau aujourd'hui.",
        "ph": "[eel feh BOH oh-zhoor-DWEE]",
        "en": "It's nice out today."
      },
      {
        "fr": "Quel temps de chien !",
        "ph": "[kel tahn duh SHYAN]",
        "en": "What awful weather! (lit. \"dog weather\")"
      },
      {
        "fr": "T'as passé un bon week-end ?",
        "ph": "[ta pah-SAY uhn bon week-END]",
        "en": "Did you have a good weekend?"
      },
      {
        "fr": "On se connaît, non ?",
        "ph": "[on suh ko-NEH nohn]",
        "en": "Don't we know each other?"
      },
      {
        "fr": "Ça fait un bail !",
        "ph": "[sa feh uhn BYE]",
        "en": "It's been ages! (long time no see)"
      },
      {
        "fr": "Qu'est-ce que tu deviens ?",
        "ph": "[kess kuh tew duh-VYAN]",
        "en": "What have you been up to?"
      },
      {
        "fr": "Bonne continuation !",
        "ph": "[bun kon-tee-nwa-see-OHN]",
        "en": "All the best / good luck going forward (said when parting)"
      }
    ]
  },
  "emergencies": {
    "title": "Emergencies",
    "icon": "🚨",
    "items": [
      {
        "fr": "Au secours !",
        "ph": "[oh suh-KOOR]",
        "en": "Help! (calling for help)"
      },
      {
        "fr": "Appelez une ambulance !",
        "ph": "[ap-lay ewn ahn-bew-LAHNS]",
        "en": "Call an ambulance!"
      },
      {
        "fr": "Appelez les secours !",
        "ph": "[ap-lay lay suh-KOOR]",
        "en": "Call emergency services!"
      },
      {
        "fr": "C'est urgent !",
        "ph": "[seh toor-ZHAHN]",
        "en": "It's urgent!"
      },
      {
        "fr": "Il y a eu un accident.",
        "ph": "[eel ya ew uhn ak-see-DAHN]",
        "en": "There's been an accident."
      },
      {
        "fr": "J'ai besoin d'un médecin.",
        "ph": "[zhay buh-ZWAN duhn med-SAN]",
        "en": "I need a doctor."
      },
      {
        "fr": "Le 15, c'est le SAMU (urgences médicales).",
        "ph": "[luh kanz seh luh sa-MEW]",
        "en": "15 is the number for medical emergencies (France)."
      },
      {
        "fr": "Le 17, c'est la police.",
        "ph": "[luh dees-SET seh la po-LEES]",
        "en": "17 is the number for police (France)."
      },
      {
        "fr": "Le 18, c'est les pompiers.",
        "ph": "[luh deez-WEET seh lay pom-PYAY]",
        "en": "18 is the number for the fire department (France)."
      },
      {
        "fr": "On m'a volé mon sac !",
        "ph": "[on ma vo-LAY mon SAK]",
        "en": "My bag was stolen!"
      }
    ]
  },
  "texting": {
    "title": "Texting & Chat",
    "icon": "💬",
    "items": [
      {
        "fr": "Mdr",
        "ph": "[em-day-air]",
        "en": "LOL (mort de rire = \"dying of laughter\")"
      },
      {
        "fr": "À plus (A+)",
        "ph": "[ah PLEWSS]",
        "en": "See ya / later"
      },
      {
        "fr": "T'es où ?",
        "ph": "[teh OO]",
        "en": "Where are you?"
      },
      {
        "fr": "Ça marche !",
        "ph": "[sa MARSH]",
        "en": "Sounds good! / Works for me!"
      },
      {
        "fr": "Grave",
        "ph": "[GRAHV]",
        "en": "Totally / seriously (agreement, very informal)"
      },
      {
        "fr": "Jsp (je sais pas)",
        "ph": "[zhuh say PAH]",
        "en": "IDK / I don't know"
      },
      {
        "fr": "Bref",
        "ph": "[BREF]",
        "en": "Anyway / long story short"
      },
      {
        "fr": "Tkt",
        "ph": "[teh-kuh-teh]",
        "en": "Don't worry (t'inquiète)"
      },
      {
        "fr": "Dispo ce soir ?",
        "ph": "[dees-POH suh SWAHR]",
        "en": "Free tonight?"
      },
      {
        "fr": "J'arrive !",
        "ph": "[zha-REEV]",
        "en": "I'm on my way / coming!"
      }
    ]
  },
  "restaurant_polite": {
    "title": "Dining Out",
    "icon": "🍽️",
    "items": [
      {
        "fr": "Je suis allergique aux fruits de mer.",
        "ph": "[zhuh swee zal-air-ZHEEK oh frwee duh MAIR]",
        "en": "I'm allergic to seafood."
      },
      {
        "fr": "Je suis végétarien(ne).",
        "ph": "[zhuh swee vay-zhay-ta-RYAN(-YEN)]",
        "en": "I'm vegetarian."
      },
      {
        "fr": "Sans gluten, s'il vous plaît.",
        "ph": "[sahn glew-TEN seel voo PLEH]",
        "en": "Gluten-free, please."
      },
      {
        "fr": "C'était délicieux, compliments au chef.",
        "ph": "[say-TEH day-lee-SYUH kom-plee-MAHN oh SHEF]",
        "en": "That was delicious, compliments to the chef."
      },
      {
        "fr": "Excusez-moi, il y a une erreur sur l'addition.",
        "ph": "[ex-kew-zay MWA eel ya ewn air-UHR sewr la-dee-see-OHN]",
        "en": "Excuse me, there's a mistake on the bill."
      },
      {
        "fr": "Ce n'est pas assez cuit.",
        "ph": "[suh neh pa za-SAY kwee]",
        "en": "This isn't cooked enough."
      },
      {
        "fr": "Pourriez-vous refaire chauffer ce plat ?",
        "ph": "[poo-ryay voo ruh-fair sho-FAY suh PLA]",
        "en": "Could you reheat this dish?"
      },
      {
        "fr": "On peut avoir l'addition, s'il vous plaît ?",
        "ph": "[on puh ah-vwar la-dee-see-OHN seel voo PLEH]",
        "en": "Could we get the check, please?"
      },
      {
        "fr": "C'était un vrai régal.",
        "ph": "[say-TEH tuhn vreh ray-GAL]",
        "en": "That was a real treat / so good."
      },
      {
        "fr": "Pourriez-vous mettre la sauce à part ?",
        "ph": "[poo-ryay voo met-ruh la SOHS ah PAR]",
        "en": "Could you put the sauce on the side?"
      }
    ]
  },
  "asking_help": {
    "title": "Asking for Help",
    "icon": "🙋",
    "items": [
      {
        "fr": "Excusez-moi de vous déranger.",
        "ph": "[ex-kew-zay MWA duh voo day-rahn-ZHAY]",
        "en": "Sorry to bother you."
      },
      {
        "fr": "Pourriez-vous m'aider, s'il vous plaît ?",
        "ph": "[poo-ryay voo may-DAY seel voo PLEH]",
        "en": "Could you help me, please?"
      },
      {
        "fr": "Vous savez où se trouve la gare ?",
        "ph": "[voo sah-VAY oo suh troov la GAR]",
        "en": "Do you know where the train station is?"
      },
      {
        "fr": "Je cherche... vous connaissez ?",
        "ph": "[zhuh SHERSH... voo ko-nay-SAY]",
        "en": "I'm looking for... do you know it?"
      },
      {
        "fr": "C'est loin d'ici ?",
        "ph": "[seh LWAN dee-SEE]",
        "en": "Is it far from here?"
      },
      {
        "fr": "Vous pourriez répéter, s'il vous plaît ?",
        "ph": "[voo poo-ryay ray-pay-TAY seel voo PLEH]",
        "en": "Could you repeat that, please?"
      },
      {
        "fr": "Je suis un peu perdu(e).",
        "ph": "[zhuh swee zuhn puh pair-DEW]",
        "en": "I'm a bit lost."
      },
      {
        "fr": "Est-ce que vous parlez anglais ?",
        "ph": "[ess kuh voo par-lay ahn-GLEH]",
        "en": "Do you speak English?"
      },
      {
        "fr": "Merci beaucoup, c'est très gentil.",
        "ph": "[mair-see bo-KOO seh treh zhahn-TEE]",
        "en": "Thank you so much, that's very kind."
      },
      {
        "fr": "Vous pouvez me l'indiquer sur le plan ?",
        "ph": "[voo poo-vay muh lan-dee-KAY sewr luh PLAHN]",
        "en": "Can you show me on the map?"
      }
    ]
  },
  "phone_calls": {
    "title": "Phone Calls",
    "icon": "📞",
    "items": [
      {
        "fr": "Allô ?",
        "ph": "[ah-LOH]",
        "en": "Hello? (answering the phone)"
      },
      {
        "fr": "C'est de la part de qui ?",
        "ph": "[seh duh la par duh KEE]",
        "en": "Who's calling?"
      },
      {
        "fr": "Ne quittez pas.",
        "ph": "[nuh kee-tay PAH]",
        "en": "Please hold / don't hang up."
      },
      {
        "fr": "Je vous le/la passe.",
        "ph": "[zhuh voo luh/la PASS]",
        "en": "I'll put you through to him/her."
      },
      {
        "fr": "Puis-je laisser un message ?",
        "ph": "[pwee zhuh lay-say uhn may-SAHZH]",
        "en": "Can I leave a message?"
      },
      {
        "fr": "Vous pouvez lui dire de me rappeler ?",
        "ph": "[voo poo-vay lwee deer duh muh rap-LAY]",
        "en": "Can you tell them to call me back?"
      },
      {
        "fr": "Ça capte mal.",
        "ph": "[sa KAPT mal]",
        "en": "The signal's bad."
      },
      {
        "fr": "Je vous entends mal.",
        "ph": "[zhuh voo zahn-TAHN mal]",
        "en": "I can't hear you well."
      },
      {
        "fr": "On m'a raccroché au nez.",
        "ph": "[on ma rak-ro-SHAY oh NAY]",
        "en": "They hung up on me."
      },
      {
        "fr": "Je te/vous rappelle plus tard.",
        "ph": "[zhuh tuh/voo rap-EL plew TAR]",
        "en": "I'll call you back later."
      }
    ]
  },
  "compliments": {
    "title": "Compliments",
    "icon": "👍",
    "items": [
      {
        "fr": "C'est génial !",
        "ph": "[seh zhay-nee-AL]",
        "en": "That's great/awesome!"
      },
      {
        "fr": "T'as trop la classe.",
        "ph": "[ta troh la KLASS]",
        "en": "You look so classy/cool. (casual)"
      },
      {
        "fr": "Bien joué !",
        "ph": "[byan zhoo-AY]",
        "en": "Well done! / Nice one!"
      },
      {
        "fr": "Chapeau !",
        "ph": "[sha-POH]",
        "en": "Hats off to you! (impressed)"
      },
      {
        "fr": "T'assures grave.",
        "ph": "[ta-SEWR grahv]",
        "en": "You're killing it. (very casual slang)"
      },
      {
        "fr": "C'est du beau travail.",
        "ph": "[seh dew boh tra-VYE]",
        "en": "That's fine work."
      },
      {
        "fr": "J'adore ta tenue !",
        "ph": "[zha-DOR ta tuh-NEW]",
        "en": "I love your outfit!"
      },
      {
        "fr": "Tu as bon goût.",
        "ph": "[tew ah bon GOO]",
        "en": "You have good taste."
      },
      {
        "fr": "Franchement, respect.",
        "ph": "[frahnsh-MAHN res-PEK]",
        "en": "Honestly, respect. (impressed)"
      },
      {
        "fr": "Tu gères !",
        "ph": "[tew ZHAIR]",
        "en": "You've got this handled! / You're crushing it!"
      }
    ]
  },
  "disagreeing_politely": {
    "title": "Polite Disagreement",
    "icon": "🤝",
    "items": [
      {
        "fr": "Je ne suis pas tout à fait d'accord.",
        "ph": "[zhuh nuh swee pa too ta feh dak-KOR]",
        "en": "I don't entirely agree."
      },
      {
        "fr": "Je vois les choses un peu différemment.",
        "ph": "[zhuh vwa lay SHOHZ uhn puh dee-fay-rah-MAHN]",
        "en": "I see things a bit differently."
      },
      {
        "fr": "Oui, mais...",
        "ph": "[wee MEH]",
        "en": "Yes, but... (softener before disagreeing)"
      },
      {
        "fr": "Je comprends ton point de vue, cependant...",
        "ph": "[zhuh kom-PRAHN ton pwan duh VEW suh-pahn-DAHN]",
        "en": "I understand your point, however..."
      },
      {
        "fr": "Ce n'est pas tout à fait ça.",
        "ph": "[suh neh pa too ta feh SA]",
        "en": "That's not quite it."
      },
      {
        "fr": "Excusez-moi si je me trompe, mais...",
        "ph": "[ex-kew-zay MWA see zhuh muh TROHMP meh]",
        "en": "Sorry if I'm mistaken, but..."
      },
      {
        "fr": "Permettez-moi de nuancer un peu.",
        "ph": "[pair-meh-tay MWA duh new-ahn-SAY uhn puh]",
        "en": "Let me qualify that a bit."
      },
      {
        "fr": "Je suis désolé(e), ce n'était pas mon intention.",
        "ph": "[zhuh swee day-zo-LAY suh nay-TEH pa mon nan-tahn-see-OHN]",
        "en": "I'm sorry, that wasn't my intention."
      },
      {
        "fr": "On peut ne pas être d'accord.",
        "ph": "[on puh nuh pa zet-ruh dak-KOR]",
        "en": "We can agree to disagree."
      },
      {
        "fr": "Sans vouloir te contredire...",
        "ph": "[sahn voo-lwar tuh kon-truh-DEER]",
        "en": "Without meaning to contradict you..."
      }
    ]
  }
};

const TOPIC_PHRASES = {
  "greetings": [
    {
      "fr": "Comment vous appelez-vous ?",
      "ph": "[ko-mahn voo za-play voo]",
      "en": "What is your name? (formal)"
    },
    {
      "fr": "Je m'appelle Sophie.",
      "ph": "[zhuh ma-pell so-fee]",
      "en": "My name is Sophie."
    },
    {
      "fr": "Enchanté(e) de faire votre connaissance.",
      "ph": "[ahn-shahn-tay duh fair vo-truh ko-nay-sahns]",
      "en": "Pleased to make your acquaintance."
    },
    {
      "fr": "D'où venez-vous ?",
      "ph": "[doo vuh-nay voo]",
      "en": "Where are you from?"
    },
    {
      "fr": "Je viens d'Angleterre.",
      "ph": "[zhuh vyahn dahn-gluh-tair]",
      "en": "I come from England."
    },
    {
      "fr": "Depuis combien de temps habitez-vous ici ?",
      "ph": "[duh-pwee kom-byahn duh tahn a-bee-tay voo ee-see]",
      "en": "How long have you lived here?"
    },
    {
      "fr": "On se reverra bientôt.",
      "ph": "[on suh ruh-vair-ah byahn-toh]",
      "en": "We will see each other again soon."
    },
    {
      "fr": "Passez le bonjour à votre famille.",
      "ph": "[pah-say luh bon-zhoor ah vo-truh fa-mee]",
      "en": "Say hello to your family."
    },
    {
      "fr": "Ça fait longtemps qu'on ne s'est pas vus.",
      "ph": "[sah fay lohn-tahn kon nuh say pah vew]",
      "en": "It has been a long time since we saw each other."
    },
    {
      "fr": "Je suis ravi(e) de vous rencontrer.",
      "ph": "[zhuh swee rah-vee duh voo rahn-kon-tray]",
      "en": "I am delighted to meet you."
    }
  ],
  "numbers": [
    {
      "fr": "Quelle heure est-il ?",
      "ph": "[kel ur eh-teel]",
      "en": "What time is it?"
    },
    {
      "fr": "Il est trois heures et demie.",
      "ph": "[eel eh trwa zur ay duh-mee]",
      "en": "It is half past three."
    },
    {
      "fr": "Quelle est la date aujourd'hui ?",
      "ph": "[kel eh la daht oh-zhoor-dwee]",
      "en": "What is the date today?"
    },
    {
      "fr": "Nous sommes le douze mars.",
      "ph": "[noo som luh dooz mars]",
      "en": "It is March 12th."
    },
    {
      "fr": "Ça coûte combien ?",
      "ph": "[sah koot kom-byahn]",
      "en": "How much does that cost?"
    },
    {
      "fr": "Ça fait combien en tout ?",
      "ph": "[sah fay kom-byahn ahn too]",
      "en": "How much is that in total?"
    },
    {
      "fr": "Je voudrais deux kilos de pommes.",
      "ph": "[zhuh voo-dray duh kee-lo duh pom]",
      "en": "I would like two kilos of apples."
    },
    {
      "fr": "Le train part à quelle heure ?",
      "ph": "[luh trahn par ah kel ur]",
      "en": "What time does the train leave?"
    },
    {
      "fr": "J'ai rendez-vous à dix heures.",
      "ph": "[zhay rahn-day-voo ah dee zur]",
      "en": "I have an appointment at ten o'clock."
    },
    {
      "fr": "Il y en a combien ?",
      "ph": "[eel ee ahn ah kom-byahn]",
      "en": "How many of them are there?"
    }
  ],
  "food": [
    {
      "fr": "Est-ce que vous avez une table pour deux ?",
      "ph": "[ess kuh voo za-vay ewn tahbl poor duh]",
      "en": "Do you have a table for two?"
    },
    {
      "fr": "Je voudrais commander, s'il vous plaît.",
      "ph": "[zhuh voo-dray ko-mahn-day seel voo play]",
      "en": "I would like to order, please."
    },
    {
      "fr": "Qu'est-ce que vous me conseillez ?",
      "ph": "[kess kuh voo muh kon-say-yay]",
      "en": "What do you recommend?"
    },
    {
      "fr": "Est-ce qu'il y a des noix dedans ?",
      "ph": "[ess keel ee ah day nwah duh-dahn]",
      "en": "Are there nuts in it?"
    },
    {
      "fr": "Je suis allergique aux fruits de mer.",
      "ph": "[zhuh swee zah-lair-zheek oh frwee duh mair]",
      "en": "I am allergic to seafood."
    },
    {
      "fr": "Je suis végétarien(ne).",
      "ph": "[zhuh swee vay-zhay-tar-yahn]",
      "en": "I am vegetarian."
    },
    {
      "fr": "L'addition, s'il vous plaît.",
      "ph": "[la-dee-syon seel voo play]",
      "en": "The bill, please."
    },
    {
      "fr": "Est-ce que le service est compris ?",
      "ph": "[ess kuh luh sair-vees eh kom-pree]",
      "en": "Is service included?"
    },
    {
      "fr": "C'était délicieux, merci.",
      "ph": "[say-tay day-lee-syuh mair-see]",
      "en": "It was delicious, thank you."
    },
    {
      "fr": "Un verre d'eau, s'il vous plaît.",
      "ph": "[uhn vair doh seel voo play]",
      "en": "A glass of water, please."
    }
  ],
  "travel": [
    {
      "fr": "Où est la gare, s'il vous plaît ?",
      "ph": "[oo eh la gar seel voo play]",
      "en": "Where is the train station, please?"
    },
    {
      "fr": "Je voudrais un billet aller-retour pour Paris.",
      "ph": "[zhuh voo-dray uhn bee-yay ah-lay ruh-toor poor pa-ree]",
      "en": "I would like a round-trip ticket to Paris."
    },
    {
      "fr": "À quelle heure part le prochain bus ?",
      "ph": "[ah kel ur par luh pro-shahn bews]",
      "en": "What time does the next bus leave?"
    },
    {
      "fr": "Est-ce que c'est loin d'ici ?",
      "ph": "[ess kuh say lwahn dee-see]",
      "en": "Is it far from here?"
    },
    {
      "fr": "Pouvez-vous m'indiquer le chemin ?",
      "ph": "[poo-vay voo mahn-dee-kay luh shuh-mahn]",
      "en": "Can you show me the way?"
    },
    {
      "fr": "Je me suis perdu(e).",
      "ph": "[zhuh muh swee pair-dew]",
      "en": "I am lost."
    },
    {
      "fr": "Où puis-je trouver un taxi ?",
      "ph": "[oo pwee zhuh troo-vay uhn tak-see]",
      "en": "Where can I find a taxi?"
    },
    {
      "fr": "Cette valise n'est pas à moi.",
      "ph": "[set va-leez neh pah ah mwah]",
      "en": "This suitcase is not mine."
    },
    {
      "fr": "À quel quai part le train ?",
      "ph": "[ah kel kay par luh trahn]",
      "en": "Which platform does the train leave from?"
    },
    {
      "fr": "Pouvez-vous m'aider avec mes bagages ?",
      "ph": "[poo-vay voo may-day a-vek may ba-gazh]",
      "en": "Can you help me with my luggage?"
    }
  ],
  "family": [
    {
      "fr": "J'ai deux frères et une sœur.",
      "ph": "[zhay duh frair ay ewn suhr]",
      "en": "I have two brothers and one sister."
    },
    {
      "fr": "Je suis marié(e) depuis cinq ans.",
      "ph": "[zhuh swee mar-yay duh-pwee sank ahn]",
      "en": "I have been married for five years."
    },
    {
      "fr": "Mes parents habitent à la campagne.",
      "ph": "[may pa-rahn a-beet ah la kahn-pañ]",
      "en": "My parents live in the countryside."
    },
    {
      "fr": "Nous avons trois enfants.",
      "ph": "[noo za-vohn trwa zahn-fahn]",
      "en": "We have three children."
    },
    {
      "fr": "Ma fille a dix ans.",
      "ph": "[ma fee ah dee zahn]",
      "en": "My daughter is ten years old."
    },
    {
      "fr": "Est-ce que vous avez des frères et sœurs ?",
      "ph": "[ess kuh voo za-vay day frair ay suhr]",
      "en": "Do you have brothers and sisters?"
    },
    {
      "fr": "Toute ma famille se réunit à Noël.",
      "ph": "[toot ma fa-mee suh ray-ew-nee ah no-el]",
      "en": "My whole family gets together at Christmas."
    },
    {
      "fr": "Mon grand-père me manque beaucoup.",
      "ph": "[mon grahn-pair muh mahnk boh-koo]",
      "en": "I miss my grandfather a lot."
    },
    {
      "fr": "Elle ressemble beaucoup à sa mère.",
      "ph": "[el ruh-sahnbl boh-koo ah sa mair]",
      "en": "She looks a lot like her mother."
    },
    {
      "fr": "Je m'entends bien avec mes beaux-parents.",
      "ph": "[zhuh mahn-tahn byahn a-vek may boh-pa-rahn]",
      "en": "I get along well with my in-laws."
    }
  ],
  "shopping": [
    {
      "fr": "Je regarde seulement, merci.",
      "ph": "[zhuh ruh-gard suhl-mahn mair-see]",
      "en": "I am just looking, thank you."
    },
    {
      "fr": "Est-ce que je peux l'essayer ?",
      "ph": "[ess kuh zhuh puh lay-say-yay]",
      "en": "Can I try it on?"
    },
    {
      "fr": "Avez-vous une taille plus grande ?",
      "ph": "[a-vay voo ewn tie plew grahnd]",
      "en": "Do you have a bigger size?"
    },
    {
      "fr": "Où sont les cabines d'essayage ?",
      "ph": "[oo son lay ka-been day-say-yazh]",
      "en": "Where are the fitting rooms?"
    },
    {
      "fr": "C'est trop cher pour moi.",
      "ph": "[say troh shair poor mwah]",
      "en": "That is too expensive for me."
    },
    {
      "fr": "Est-ce que vous avez ceci dans une autre couleur ?",
      "ph": "[ess kuh voo za-vay suh-see dahn zewn ohtr koo-luhr]",
      "en": "Do you have this in another color?"
    },
    {
      "fr": "Je le prends.",
      "ph": "[zhuh luh prahn]",
      "en": "I'll take it."
    },
    {
      "fr": "Est-ce que je peux payer par carte ?",
      "ph": "[ess kuh zhuh puh pay-yay par kart]",
      "en": "Can I pay by card?"
    },
    {
      "fr": "Est-ce que je peux avoir un reçu ?",
      "ph": "[ess kuh zhuh puh a-vwar uhn ruh-sew]",
      "en": "Can I have a receipt?"
    },
    {
      "fr": "Est-ce que je peux l'échanger ou me faire rembourser ?",
      "ph": "[ess kuh zhuh puh lay-shahn-zhay oo muh fair rahm-boor-say]",
      "en": "Can I exchange it or get a refund?"
    }
  ],
  "home": [
    {
      "fr": "J'habite dans un petit appartement.",
      "ph": "[zha-beet dahn zuhn puh-tee ta-par-tuh-mahn]",
      "en": "I live in a small apartment."
    },
    {
      "fr": "Il y a trois chambres chez moi.",
      "ph": "[eel ee ah trwa shahn-bruh shay mwah]",
      "en": "There are three bedrooms in my home."
    },
    {
      "fr": "La cuisine est au rez-de-chaussée.",
      "ph": "[la kwee-zeen eh toh ray duh sho-say]",
      "en": "The kitchen is on the ground floor."
    },
    {
      "fr": "Je dois faire le ménage ce week-end.",
      "ph": "[zhuh dwa fair luh may-nazh suh week-end]",
      "en": "I need to do the cleaning this weekend."
    },
    {
      "fr": "Le chauffage ne fonctionne pas.",
      "ph": "[luh sho-fazh nuh fonk-syon pah]",
      "en": "The heating is not working."
    },
    {
      "fr": "Est-ce que vous pouvez réparer la fuite d'eau ?",
      "ph": "[ess kuh voo poo-vay ray-pa-ray la fweet doh]",
      "en": "Can you fix the water leak?"
    },
    {
      "fr": "Nous cherchons un appartement à louer.",
      "ph": "[noo shair-shon uhn na-par-tuh-mahn ah loo-ay]",
      "en": "We are looking for an apartment to rent."
    },
    {
      "fr": "Le loyer est trop élevé.",
      "ph": "[luh lwa-yay eh troh ay-luh-vay]",
      "en": "The rent is too high."
    },
    {
      "fr": "J'aimerais changer les meubles du salon.",
      "ph": "[zhem-ray shahn-zhay lay muh-bluh dew sa-lon]",
      "en": "I would like to change the living room furniture."
    },
    {
      "fr": "Mes voisins sont très bruyants.",
      "ph": "[may vwa-zahn son treh brwee-yahn]",
      "en": "My neighbors are very noisy."
    }
  ],
  "health": [
    {
      "fr": "Je ne me sens pas bien.",
      "ph": "[zhuh nuh muh sahn pah byahn]",
      "en": "I do not feel well."
    },
    {
      "fr": "J'ai mal à la tête.",
      "ph": "[zhay mal ah la tet]",
      "en": "I have a headache."
    },
    {
      "fr": "J'ai de la fièvre depuis hier.",
      "ph": "[zhay duh la fee-evr duh-pwee ee-air]",
      "en": "I have had a fever since yesterday."
    },
    {
      "fr": "Pouvez-vous me recommander un médecin ?",
      "ph": "[poo-vay voo muh ruh-ko-mahn-day uhn mayd-sahn]",
      "en": "Can you recommend a doctor?"
    },
    {
      "fr": "J'ai besoin de prendre rendez-vous.",
      "ph": "[zhay buh-zwahn duh prahndr rahn-day-voo]",
      "en": "I need to make an appointment."
    },
    {
      "fr": "Je suis allergique à la pénicilline.",
      "ph": "[zhuh swee zah-lair-zheek ah la pay-nee-see-leen]",
      "en": "I am allergic to penicillin."
    },
    {
      "fr": "Où est la pharmacie la plus proche ?",
      "ph": "[oo eh la far-ma-see la plew prosh]",
      "en": "Where is the nearest pharmacy?"
    },
    {
      "fr": "Avez-vous quelque chose contre le mal de tête ?",
      "ph": "[a-vay voo kel-kuh shohz kontr luh mal duh tet]",
      "en": "Do you have something for a headache?"
    },
    {
      "fr": "Je me suis fait mal au bras.",
      "ph": "[zhuh muh swee fay mal oh brah]",
      "en": "I hurt my arm."
    },
    {
      "fr": "Il faut appeler une ambulance.",
      "ph": "[eel foh a-play ewn ahn-bew-lahns]",
      "en": "We need to call an ambulance."
    }
  ],
  "routine": [
    {
      "fr": "Je me lève tous les jours à sept heures.",
      "ph": "[zhuh muh lev too lay zhoor ah set ur]",
      "en": "I get up every day at seven o'clock."
    },
    {
      "fr": "D'habitude, je prends le petit-déjeuner rapidement.",
      "ph": "[da-bee-tewd zhuh prahn luh puh-tee day-zhuh-nay ra-peed-mahn]",
      "en": "I usually have breakfast quickly."
    },
    {
      "fr": "Je passe environ une heure dans les transports.",
      "ph": "[zhuh pass ahn-vee-ron ewn ur dahn lay trahns-por]",
      "en": "I spend about an hour commuting."
    },
    {
      "fr": "Le soir, j'aime me détendre devant la télé.",
      "ph": "[luh swar zhem muh day-tahndr duh-vahn la tay-lay]",
      "en": "In the evening, I like to relax in front of the TV."
    },
    {
      "fr": "Je fais du sport deux fois par semaine.",
      "ph": "[zhuh fay dew spor duh fwa par suh-mehn]",
      "en": "I do sports twice a week."
    },
    {
      "fr": "En général, je me couche vers onze heures.",
      "ph": "[ahn zhay-nay-ral zhuh muh koosh vair onz ur]",
      "en": "Generally, I go to bed around eleven."
    },
    {
      "fr": "Le week-end, ma routine est différente.",
      "ph": "[luh week-end ma roo-teen eh dee-fay-rahnt]",
      "en": "On weekends, my routine is different."
    },
    {
      "fr": "J'essaie de manger équilibré tous les jours.",
      "ph": "[zhess-ay duh mahn-zhay ay-kee-lee-bray too lay zhoor]",
      "en": "I try to eat balanced meals every day."
    },
    {
      "fr": "Je consacre du temps à mes e-mails avant de commencer.",
      "ph": "[zhuh kon-sakr dew tahn ah may ee-mel a-vahn duh ko-mahn-say]",
      "en": "I spend time on my emails before starting."
    },
    {
      "fr": "Certains jours, ma routine change complètement.",
      "ph": "[sair-tahn zhoor ma roo-teen shahnzh kom-plet-mahn]",
      "en": "Some days, my routine changes completely."
    }
  ],
  "work": [
    {
      "fr": "Je travaille dans le marketing depuis trois ans.",
      "ph": "[zhuh tra-vie dahn luh mar-kuh-teeng duh-pwee trwa zahn]",
      "en": "I have worked in marketing for three years."
    },
    {
      "fr": "Quelles sont vos responsabilités principales ?",
      "ph": "[kel son voh ray-spon-sa-bee-lee-tay prahn-see-pal]",
      "en": "What are your main responsibilities?"
    },
    {
      "fr": "Je serais disponible pour commencer dès le mois prochain.",
      "ph": "[zhuh suh-ray dee-spo-neebl poor ko-mahn-say deh luh mwa pro-shahn]",
      "en": "I would be available to start next month."
    },
    {
      "fr": "J'ai de l'expérience dans la gestion de projet.",
      "ph": "[zhay duh lek-spay-ryahns dahn la zhes-tyon duh pro-zhay]",
      "en": "I have experience in project management."
    },
    {
      "fr": "Pourriez-vous décrire votre parcours professionnel ?",
      "ph": "[poo-ryay voo day-kreer vo-truh par-koor pro-fes-yo-nel]",
      "en": "Could you describe your professional background?"
    },
    {
      "fr": "Nous avons une réunion à quatorze heures.",
      "ph": "[noo za-von zewn ray-ew-nyon ah ka-torz ur]",
      "en": "We have a meeting at 2pm."
    },
    {
      "fr": "J'aimerais prendre un jour de congé la semaine prochaine.",
      "ph": "[zhem-ray prahndr uhn zhoor duh kon-zhay la suh-mehn pro-shen]",
      "en": "I would like to take a day off next week."
    },
    {
      "fr": "Mon collègue m'a beaucoup aidé sur ce dossier.",
      "ph": "[mon ko-leg ma boh-koo ay-day sewr suh do-syay]",
      "en": "My colleague helped me a lot with this file."
    },
    {
      "fr": "Je dois envoyer ce rapport avant la fin de la journée.",
      "ph": "[zhuh dwa ahn-vwa-yay suh ra-por a-vahn la fahn duh la zhoor-nay]",
      "en": "I have to send this report before the end of the day."
    },
    {
      "fr": "Quel est le salaire pour ce poste ?",
      "ph": "[kel eh luh sa-lair poor suh post]",
      "en": "What is the salary for this position?"
    }
  ],
  "hobbies": [
    {
      "fr": "Qu'est-ce que tu aimes faire pendant ton temps libre ?",
      "ph": "[kess kuh tew em fair pahn-dahn ton tahn leebr]",
      "en": "What do you like to do in your free time?"
    },
    {
      "fr": "Je joue de la guitare depuis mon enfance.",
      "ph": "[zhuh zhoo duh la gee-tar duh-pwee mon nahn-fahns]",
      "en": "I have played the guitar since childhood."
    },
    {
      "fr": "Ça te dirait de venir avec nous ce week-end ?",
      "ph": "[sah tuh dee-ray duh vuh-neer a-vek noo suh week-end]",
      "en": "Would you like to come with us this weekend?"
    },
    {
      "fr": "Je passe mon temps libre à lire des romans.",
      "ph": "[zhuh pass mon tahn leebr ah leer day ro-mahn]",
      "en": "I spend my free time reading novels."
    },
    {
      "fr": "Je suis passionné(e) de photographie.",
      "ph": "[zhuh swee pah-syo-nay duh fo-to-gra-fee]",
      "en": "I am passionate about photography."
    },
    {
      "fr": "On pourrait aller faire une randonnée dimanche.",
      "ph": "[on poo-ray a-lay fair ewn rahn-do-nay dee-mahnsh]",
      "en": "We could go hiking on Sunday."
    },
    {
      "fr": "Je fais partie d'un club de football.",
      "ph": "[zhuh fay par-tee duhn kluhb duh foot-bol]",
      "en": "I am part of a football club."
    },
    {
      "fr": "Ça m'aide à me détendre après le travail.",
      "ph": "[sah maid ah muh day-tahndr a-pray luh tra-vie]",
      "en": "It helps me relax after work."
    },
    {
      "fr": "Je n'ai jamais essayé, mais ça m'intéresse.",
      "ph": "[zhuh nay zha-may ay-say-yay may sah mahn-tay-res]",
      "en": "I have never tried it, but I am interested."
    },
    {
      "fr": "Ça fait longtemps que je veux apprendre à peindre.",
      "ph": "[sah fay lohn-tahn kuh zhuh vuh a-prahndr ah pahndr]",
      "en": "I have wanted to learn to paint for a long time."
    }
  ],
  "city": [
    {
      "fr": "Excusez-moi, comment aller à la mairie ?",
      "ph": "[ex-kew-zay mwah ko-mahn ah-lay ah la may-ree]",
      "en": "Excuse me, how do I get to the town hall?"
    },
    {
      "fr": "Où est-ce que je peux acheter un ticket de bus ?",
      "ph": "[oo ess kuh zhuh puh ash-tay uhn tee-kay duh bews]",
      "en": "Where can I buy a bus ticket?"
    },
    {
      "fr": "Est-ce qu'il y a un distributeur de billets près d'ici ?",
      "ph": "[ess keel ee ah uhn dee-stree-bew-tuhr duh bee-yay pray dee-see]",
      "en": "Is there an ATM nearby?"
    },
    {
      "fr": "Quels sont les horaires d'ouverture de la bibliothèque ?",
      "ph": "[kel son lay zo-rair doo-vair-tewr duh la beeb-lee-o-tek]",
      "en": "What are the library's opening hours?"
    },
    {
      "fr": "Je cherche l'office de tourisme.",
      "ph": "[zhuh shersh lo-fees duh too-reezm]",
      "en": "I am looking for the tourist office."
    },
    {
      "fr": "Est-ce que ce quartier est sûr le soir ?",
      "ph": "[ess kuh suh kar-tyay eh sewr luh swar]",
      "en": "Is this neighborhood safe at night?"
    },
    {
      "fr": "Comment fonctionne le système de vélos en libre-service ?",
      "ph": "[ko-mahn fonk-syon luh sees-tem duh vay-lo ahn leebr sair-vees]",
      "en": "How does the bike-share system work?"
    },
    {
      "fr": "Où puis-je jeter ce genre de déchets ?",
      "ph": "[oo pwee zhuh zhuh-tay suh zhahnr duh day-shay]",
      "en": "Where can I throw away this kind of waste?"
    },
    {
      "fr": "Il y a des travaux sur cette route.",
      "ph": "[eel ee ah day tra-vo sewr set root]",
      "en": "There is construction on this road."
    },
    {
      "fr": "Je voudrais signaler un problème dans mon quartier.",
      "ph": "[zhuh voo-dray see-ña-lay uhn pro-blem dahn mon kar-tyay]",
      "en": "I would like to report a problem in my neighborhood."
    }
  ],
  "weather": [
    {
      "fr": "Quel temps va-t-il faire demain ?",
      "ph": "[kel tahn va-teel fair duh-mahn]",
      "en": "What will the weather be like tomorrow?"
    },
    {
      "fr": "On annonce de la pluie pour tout le week-end.",
      "ph": "[on ah-nons duh la plwee poor too luh week-end]",
      "en": "Rain is forecast for the whole weekend."
    },
    {
      "fr": "S'il fait beau, on pourrait pique-niquer dans le parc.",
      "ph": "[seel fay boh on poo-ray peek-nee-kay dahn luh park]",
      "en": "If the weather is nice, we could have a picnic in the park."
    },
    {
      "fr": "Il vaut mieux prendre un parapluie, au cas où.",
      "ph": "[eel voh myuh prahndr uhn pa-ra-plwee oh kah oo]",
      "en": "It is better to take an umbrella, just in case."
    },
    {
      "fr": "Il fait beaucoup plus froid que d'habitude.",
      "ph": "[eel fay boh-koo plew frwa kuh da-bee-tewd]",
      "en": "It is much colder than usual."
    },
    {
      "fr": "Avec cette chaleur, je préfère rester à l'intérieur.",
      "ph": "[a-vek set sha-luhr zhuh pray-fair res-tay ah lahn-tay-ryuhr]",
      "en": "With this heat, I would rather stay indoors."
    },
    {
      "fr": "Le temps devrait s'améliorer en fin de semaine.",
      "ph": "[luh tahn duh-vray sa-may-lyo-ray ahn fahn duh suh-mehn]",
      "en": "The weather should improve by the end of the week."
    },
    {
      "fr": "Il y a du vent, n'oublie pas ta veste.",
      "ph": "[eel ee ah dew vahn noo-blee pah ta vest]",
      "en": "It is windy, do not forget your jacket."
    },
    {
      "fr": "On annonce de la neige pour cette nuit.",
      "ph": "[on ah-nons duh la nezh poor set nwee]",
      "en": "Snow is forecast for tonight."
    },
    {
      "fr": "À cause de l'orage, le vol a été annulé.",
      "ph": "[ah kohz duh lo-razh luh vol ah ay-tay a-new-lay]",
      "en": "Because of the storm, the flight was cancelled."
    }
  ],
  "past": [
    {
      "fr": "L'année dernière, je suis allé(e) en Italie.",
      "ph": "[la-nay dair-nyair zhuh swee zah-lay ahn ee-ta-lee]",
      "en": "Last year, I went to Italy."
    },
    {
      "fr": "Quand j'étais enfant, j'habitais à la campagne.",
      "ph": "[kahn zhay-tay ahn-fahn zha-bee-tay ah la kahn-pañ]",
      "en": "When I was a child, I lived in the countryside."
    },
    {
      "fr": "Qu'est-ce que tu as fait le week-end dernier ?",
      "ph": "[kess kuh tew ah fay luh week-end dair-nyay]",
      "en": "What did you do last weekend?"
    },
    {
      "fr": "J'ai rencontré mon meilleur ami à l'école.",
      "ph": "[zhay rahn-kon-tray mon may-yuhr a-mee ah lay-kol]",
      "en": "I met my best friend at school."
    },
    {
      "fr": "Nous avons visité plusieurs musées pendant nos vacances.",
      "ph": "[noo za-von vee-zee-tay plew-zyuhr mew-zay pahn-dahn noh va-kahns]",
      "en": "We visited several museums during our vacation."
    },
    {
      "fr": "Je n'avais jamais mangé ça avant.",
      "ph": "[zhuh na-vay zha-may mahn-zhay sah a-vahn]",
      "en": "I had never eaten that before."
    },
    {
      "fr": "Elle travaillait comme infirmière avant de déménager.",
      "ph": "[el tra-va-yay kom ahn-feer-myair a-vahn duh day-may-na-zhay]",
      "en": "She worked as a nurse before moving."
    },
    {
      "fr": "Il y a cinq ans, je ne parlais pas du tout français.",
      "ph": "[eel ee ah sank ahn zhuh nuh par-lay pah dew too frahn-say]",
      "en": "Five years ago, I did not speak French at all."
    },
    {
      "fr": "Nous nous sommes rencontrés par hasard.",
      "ph": "[noo noo som rahn-kon-tray par a-zar]",
      "en": "We met by chance."
    },
    {
      "fr": "C'était l'un des meilleurs moments de ma vie.",
      "ph": "[say-tay luhn day may-yuhr mo-mahn duh ma vee]",
      "en": "It was one of the best moments of my life."
    }
  ],
  "future": [
    {
      "fr": "L'année prochaine, je vais déménager à Lyon.",
      "ph": "[la-nay pro-shen zhuh vay day-may-na-zhay ah lyon]",
      "en": "Next year, I am going to move to Lyon."
    },
    {
      "fr": "Qu'est-ce que tu comptes faire après tes études ?",
      "ph": "[kess kuh tew kont fair a-pray tay zay-tewd]",
      "en": "What do you plan to do after your studies?"
    },
    {
      "fr": "Nous prévoyons de partir en vacances en août.",
      "ph": "[noo pray-vwa-yon duh par-teer ahn va-kahns ahn oot]",
      "en": "We are planning to go on vacation in August."
    },
    {
      "fr": "J'espère trouver un travail plus intéressant.",
      "ph": "[zhes-pair troo-vay uhn tra-vie plew zahn-tay-ray-sahn]",
      "en": "I hope to find a more interesting job."
    },
    {
      "fr": "Dans dix ans, j'aimerais avoir ma propre entreprise.",
      "ph": "[dahn dee zahn zhem-ray a-vwar ma propr ahn-truh-preez]",
      "en": "In ten years, I would like to have my own business."
    },
    {
      "fr": "Si j'ai le temps, j'apprendrai une nouvelle langue.",
      "ph": "[see zhay luh tahn zha-prahn-dray ewn noo-vel lahng]",
      "en": "If I have time, I will learn a new language."
    },
    {
      "fr": "On va se marier au printemps prochain.",
      "ph": "[on va suh mar-yay oh prahn-tahn pro-shahn]",
      "en": "We are getting married next spring."
    },
    {
      "fr": "Je vais probablement changer de métier bientôt.",
      "ph": "[zhuh vay pro-ba-bluh-mahn shahn-zhay duh may-tyay byahn-toh]",
      "en": "I will probably change careers soon."
    },
    {
      "fr": "Qu'est-ce que tu feras si tu ne trouves pas de logement ?",
      "ph": "[kess kuh tew fuh-rah see tew nuh troov pah duh lozh-mahn]",
      "en": "What will you do if you do not find housing?"
    },
    {
      "fr": "Une fois que j'aurai fini mes études, je voyagerai.",
      "ph": "[ewn fwa kuh zho-ray fee-nee may zay-tewd zhuh vwa-ya-zhuh-ray]",
      "en": "Once I have finished my studies, I will travel."
    }
  ],
  "opinions": [
    {
      "fr": "À mon avis, ce n'est pas une bonne idée.",
      "ph": "[ah mon a-vee suh nay pah zewn bon ee-day]",
      "en": "In my opinion, that is not a good idea."
    },
    {
      "fr": "Qu'est-ce que tu en penses ?",
      "ph": "[kess kuh tew ahn pahns]",
      "en": "What do you think about it?"
    },
    {
      "fr": "Je pense que tu as raison.",
      "ph": "[zhuh pahns kuh tew ah ray-zon]",
      "en": "I think you are right."
    },
    {
      "fr": "Je ne suis pas du tout d'accord avec toi.",
      "ph": "[zhuh nuh swee pah dew too da-kor a-vek twa]",
      "en": "I do not agree with you at all."
    },
    {
      "fr": "Je trouve que c'est une excellente idée.",
      "ph": "[zhuh troov kuh say tewn ex-say-lahnt ee-day]",
      "en": "I think it is an excellent idea."
    },
    {
      "fr": "Personnellement, je préférerais l'autre option.",
      "ph": "[pair-so-nel-mahn zhuh pray-fay-ruh-ray lohtr op-syon]",
      "en": "Personally, I would prefer the other option."
    },
    {
      "fr": "Il me semble que la situation s'améliore.",
      "ph": "[eel muh sahnbl kuh la see-twa-syon sa-may-lyor]",
      "en": "It seems to me that the situation is improving."
    },
    {
      "fr": "Tu n'as pas tort, mais je vois les choses différemment.",
      "ph": "[tew nah pah tor may zhuh vwa lay shohz dee-fay-ra-mahn]",
      "en": "You are not wrong, but I see things differently."
    },
    {
      "fr": "Ça dépend vraiment des circonstances.",
      "ph": "[sah day-pahn vray-mahn day seer-kon-stahns]",
      "en": "It really depends on the circumstances."
    },
    {
      "fr": "Selon moi, il vaudrait mieux attendre.",
      "ph": "[suh-lon mwah eel vo-dray myuh a-tahndr]",
      "en": "In my opinion, it would be better to wait."
    }
  ],
  "travel_b1": [
    {
      "fr": "Le vol a été retardé de plusieurs heures.",
      "ph": "[luh vol a ay-TAY ruh-tar-DAY duh plew-ZYUR uhr]",
      "en": "The flight was delayed by several hours."
    },
    {
      "fr": "J'ai raté ma correspondance.",
      "ph": "[zhay ra-TAY ma ko-res-pon-DAHNS]",
      "en": "I missed my connection."
    },
    {
      "fr": "Est-ce que vous pourriez m'indiquer où se trouve la gare la plus proche?",
      "ph": "[es kuh voo poo-RYAY man-dee-KAY oo suh troov la gar la plew prosh]",
      "en": "Could you tell me where the nearest station is?"
    },
    {
      "fr": "Nous avons dû changer nos plans à la dernière minute.",
      "ph": "[noo za-VON dew shahn-ZHAY no plahn a la dair-NYAIR mee-NEWT]",
      "en": "We had to change our plans at the last minute."
    },
    {
      "fr": "C'était le plus beau voyage que j'aie jamais fait.",
      "ph": "[say-TAY luh plew boh vwa-YAZH kuh zhay zha-MAY fay]",
      "en": "It was the most beautiful trip I've ever taken."
    },
    {
      "fr": "J'ai perdu mes bagages à l'aéroport.",
      "ph": "[zhay pair-DEW may ba-GAZH a lah-ay-ro-POR]",
      "en": "I lost my luggage at the airport."
    },
    {
      "fr": "Il faudrait que je signale la perte de mon passeport.",
      "ph": "[eel foh-DRAY kuh zhuh see-NYAL la pairt duh mon pass-POR]",
      "en": "I need to report the loss of my passport."
    },
    {
      "fr": "On a fait du camping pendant une semaine.",
      "ph": "[on a fay dew kahm-PEENG pahn-DAHN ewn suh-MEN]",
      "en": "We went camping for a week."
    },
    {
      "fr": "Je recommande vivement cet endroit.",
      "ph": "[zhuh ruh-ko-MAHND veev-MAHN set ahn-DRWA]",
      "en": "I highly recommend this place."
    },
    {
      "fr": "Le trajet a pris beaucoup plus de temps que prévu.",
      "ph": "[luh tra-ZHAY a pree boh-KOO plew duh tahn kuh pray-VEW]",
      "en": "The journey took much longer than expected."
    }
  ],
  "environment": [
    {
      "fr": "Le réchauffement climatique nous concerne tous.",
      "ph": "[luh ray-shohf-MAHN klee-ma-TEEK noo kon-SAIRN too]",
      "en": "Climate change concerns all of us."
    },
    {
      "fr": "Il faudrait réduire notre consommation d'énergie.",
      "ph": "[eel foh-DRAY ray-DWEER noh-truh kon-so-ma-SYON day-nair-ZHEE]",
      "en": "We should reduce our energy consumption."
    },
    {
      "fr": "À mon avis, il est urgent d'agir contre la pollution.",
      "ph": "[a mon a-VEE eel ay tewr-ZHAHN da-ZHEER kon-truh la po-lew-SYON]",
      "en": "In my opinion, it's urgent to act against pollution."
    },
    {
      "fr": "Je trie mes déchets pour protéger l'environnement.",
      "ph": "[zhuh tree may day-SHAY poor pro-tay-ZHAY lahn-vee-ron-MAHN]",
      "en": "I sort my waste to protect the environment."
    },
    {
      "fr": "Les énergies renouvelables sont l'avenir.",
      "ph": "[lay zay-nair-ZHEE ruh-noo-vuh-LA-bluh son lav-NEER]",
      "en": "Renewable energy is the future."
    },
    {
      "fr": "On devrait moins utiliser les emballages en plastique.",
      "ph": "[on duh-VRAY mwan zew-tee-lee-ZAY lay zahm-ba-LAZH ahn plas-TEEK]",
      "en": "We should use less plastic packaging."
    },
    {
      "fr": "Je pense qu'il faut changer nos habitudes de consommation.",
      "ph": "[zhuh pahns keel foh shahn-ZHAY noh za-bee-TEWD duh kon-so-ma-SYON]",
      "en": "I think we need to change our consumption habits."
    },
    {
      "fr": "La déforestation a des conséquences graves.",
      "ph": "[la day-fo-res-ta-SYON a day kon-say-KAHNS grahv]",
      "en": "Deforestation has serious consequences."
    },
    {
      "fr": "Chacun peut faire un geste pour la planète.",
      "ph": "[sha-KUN puh fair uhn zhest poor la pla-NET]",
      "en": "Everyone can do something for the planet."
    },
    {
      "fr": "Le gouvernement devrait investir davantage dans l'écologie.",
      "ph": "[luh goo-vair-nuh-MAHN duh-VRAY an-vess-TEER da-van-TAZH dahn lay-ko-lo-ZHEE]",
      "en": "The government should invest more in ecology."
    }
  ],
  "media": [
    {
      "fr": "Je m'informe principalement sur les réseaux sociaux.",
      "ph": "[zhuh man-FORM pran-see-pal-MAHN sewr lay ray-zoh so-SYOH]",
      "en": "I get my news mainly from social media."
    },
    {
      "fr": "Cette nouvelle a fait le tour d'internet.",
      "ph": "[set noo-VEL a fay luh toor dan-tair-NET]",
      "en": "This news went around the internet."
    },
    {
      "fr": "Il faut vérifier ses sources avant de partager une information.",
      "ph": "[eel foh vay-ree-FYAY say soors a-VAHN duh par-ta-ZHAY ewn an-for-ma-SYON]",
      "en": "You have to check your sources before sharing information."
    },
    {
      "fr": "Je passe trop de temps sur mon téléphone.",
      "ph": "[zhuh pahs troh duh tahn sewr mon tay-lay-FON]",
      "en": "I spend too much time on my phone."
    },
    {
      "fr": "Les fausses nouvelles se répandent très vite.",
      "ph": "[lay fohs noo-VEL suh ray-PAHND tray veet]",
      "en": "Fake news spreads very fast."
    },
    {
      "fr": "Je préfère lire le journal plutôt que regarder la télévision.",
      "ph": "[zhuh pray-FAIR leer luh zhoor-NAL plew-TOH kuh ruh-gar-DAY la tay-lay-vee-ZYON]",
      "en": "I prefer reading the paper to watching TV."
    },
    {
      "fr": "On ne peut pas croire tout ce qu'on voit en ligne.",
      "ph": "[on nuh puh pa krwar too suh kon vwa ahn LEEN-yuh]",
      "en": "You can't believe everything you see online."
    },
    {
      "fr": "Cette application est devenue indispensable pour moi.",
      "ph": "[set a-plee-ka-SYON ay duh-vuh-NEW an-dees-pahn-SA-bluh poor mwa]",
      "en": "This app has become essential for me."
    },
    {
      "fr": "Je me suis désabonné(e) de plusieurs comptes.",
      "ph": "[zhuh muh swee day-za-bo-NAY duh plew-ZYUR kont]",
      "en": "I unfollowed several accounts."
    },
    {
      "fr": "Les médias jouent un rôle important dans la société.",
      "ph": "[lay may-DYA zhoo uhn rohl an-por-TAHN dahn la so-syay-TAY]",
      "en": "The media plays an important role in society."
    }
  ],
  "education": [
    {
      "fr": "J'ai un examen important la semaine prochaine.",
      "ph": "[zhay uhn eg-za-MAN an-por-TAHN la suh-MEN pro-SHEN]",
      "en": "I have an important exam next week."
    },
    {
      "fr": "Je révise mes cours tous les soirs.",
      "ph": "[zhuh ray-VEEZ may koor too lay swar]",
      "en": "I review my lessons every evening."
    },
    {
      "fr": "Ce cours est plus difficile que je ne le pensais.",
      "ph": "[suh koor ay plew dee-fee-SEEL kuh zhuh nuh luh pahn-SAY]",
      "en": "This course is harder than I thought."
    },
    {
      "fr": "J'ai réussi à obtenir mon diplôme l'année dernière.",
      "ph": "[zhay ray-ew-SEE a ob-tuh-NEER mon dee-PLOHM la-NAY dair-NYAIR]",
      "en": "I managed to get my degree last year."
    },
    {
      "fr": "Le professeur nous a donné beaucoup de devoirs.",
      "ph": "[luh pro-fay-SUR noo za do-NAY boh-KOO duh duh-VWAR]",
      "en": "The teacher gave us a lot of homework."
    },
    {
      "fr": "Je dois rendre mon mémoire avant vendredi.",
      "ph": "[zhuh dwa RAHN-druh mon may-MWAR a-VAHN vahn-druh-DEE]",
      "en": "I have to submit my dissertation before Friday."
    },
    {
      "fr": "J'aimerais poursuivre mes études à l'étranger.",
      "ph": "[zhem-RAY poor-SWEE-vruh may zay-TEWD a lay-trahn-ZHAY]",
      "en": "I'd like to continue my studies abroad."
    },
    {
      "fr": "Je me suis inscrit(e) à un cours de soutien.",
      "ph": "[zhuh muh swee zan-SKREE a uhn koor duh soo-TYAN]",
      "en": "I signed up for a tutoring course."
    },
    {
      "fr": "Les notes ne reflètent pas toujours nos vraies compétences.",
      "ph": "[lay noht nuh ruh-FLET pa too-ZHOOR noh vray kom-pay-TAHNS]",
      "en": "Grades don't always reflect our real abilities."
    },
    {
      "fr": "J'ai raté mon examen mais je vais le repasser.",
      "ph": "[zhay ra-TAY mon eg-za-MAN may zhuh vay luh ruh-pa-SAY]",
      "en": "I failed my exam but I'm going to retake it."
    }
  ],
  "relationships": [
    {
      "fr": "Je pense qu'on devrait en parler calmement.",
      "ph": "[zhuh pahns kon duh-VRAY ahn par-LAY kalm-MAHN]",
      "en": "I think we should talk about it calmly."
    },
    {
      "fr": "Je me suis senti(e) blessé(e) par ce que tu as dit.",
      "ph": "[zhuh muh swee sahn-TEE bles-SAY par suh kuh tew a dee]",
      "en": "I felt hurt by what you said."
    },
    {
      "fr": "Ce n'était pas mon intention de te faire du mal.",
      "ph": "[suh nay-TAY pa mon an-tahn-SYON duh tuh fair dew mal]",
      "en": "It wasn't my intention to hurt you."
    },
    {
      "fr": "On s'est réconciliés après cette dispute.",
      "ph": "[on say ray-kon-see-LYAY a-pray set dees-PEWT]",
      "en": "We made up after that argument."
    },
    {
      "fr": "J'ai besoin de passer plus de temps avec toi.",
      "ph": "[zhay buh-ZWAN duh pa-SAY plew duh tahn a-VEK twa]",
      "en": "I need to spend more time with you."
    },
    {
      "fr": "Il faut qu'on trouve un compromis.",
      "ph": "[eel foh kon troov uhn kom-pro-MEE]",
      "en": "We need to find a compromise."
    },
    {
      "fr": "Je te fais confiance malgré ce qui s'est passé.",
      "ph": "[zhuh tuh fay kon-FYAHNS mal-GRAY suh kee say pa-SAY]",
      "en": "I trust you despite what happened."
    },
    {
      "fr": "Cette relation me rend vraiment heureux/heureuse.",
      "ph": "[set ruh-la-SYON muh rahn vray-MAHN uh-RUH / uh-RUZ]",
      "en": "This relationship makes me truly happy."
    },
    {
      "fr": "On ne se comprend plus comme avant.",
      "ph": "[on nuh suh kom-PRAHN plew kom a-VAHN]",
      "en": "We don't understand each other like we used to."
    },
    {
      "fr": "Je m'excuse pour mon comportement d'hier soir.",
      "ph": "[zhuh mex-KEWZ poor mon kom-por-tuh-MAHN dyair swar]",
      "en": "I apologize for my behavior last night."
    }
  ],
  "culture": [
    {
      "fr": "Ce film m'a beaucoup touché(e).",
      "ph": "[suh feelm ma boh-KOO too-SHAY]",
      "en": "This film moved me a lot."
    },
    {
      "fr": "Je trouve que l'intrigue est un peu prévisible.",
      "ph": "[zhuh troov kuh lan-TREEG ay tuhn puh pray-vee-ZEE-bluh]",
      "en": "I find the plot a bit predictable."
    },
    {
      "fr": "Cet auteur a un style d'écriture vraiment unique.",
      "ph": "[set oh-TUR a uhn steel day-KREE-tewr vray-MAHN ew-NEEK]",
      "en": "This author has a truly unique writing style."
    },
    {
      "fr": "L'exposition vaut vraiment le détour.",
      "ph": "[lex-po-zee-SYON voh vray-MAHN luh day-TOOR]",
      "en": "The exhibition is really worth the trip."
    },
    {
      "fr": "Je n'ai pas pu m'arrêter de lire ce roman.",
      "ph": "[zhuh nay pa pew ma-ray-TAY duh leer suh ro-MAHN]",
      "en": "I couldn't stop reading this novel."
    },
    {
      "fr": "La mise en scène était particulièrement réussie.",
      "ph": "[la meez ahn sen ay-TAY par-tee-kew-lyair-MAHN ray-ew-SEE]",
      "en": "The staging was particularly well done."
    },
    {
      "fr": "Ce livre m'a fait réfléchir sur ma propre vie.",
      "ph": "[suh LEE-vruh ma fay ray-flay-SHEER sewr ma pro-pruh vee]",
      "en": "This book made me reflect on my own life."
    },
    {
      "fr": "Les critiques étaient plutôt mitigées.",
      "ph": "[lay kree-TEEK ay-TAY plew-TOH mee-tee-ZHAY]",
      "en": "The reviews were rather mixed."
    },
    {
      "fr": "Je recommande ce film sans hésiter.",
      "ph": "[zhuh ruh-ko-MAHND suh feelm sahn zay-zee-TAY]",
      "en": "I recommend this film without hesitation."
    },
    {
      "fr": "Cette œuvre reflète bien son époque.",
      "ph": "[set UH-vruh ruh-FLET byan son ay-POK]",
      "en": "This work reflects its era well."
    }
  ],
  "health_b1": [
    {
      "fr": "Je devrais faire plus attention à mon alimentation.",
      "ph": "[zhuh duh-VRAY fair plew za-tahn-SYON a mon a-lee-mahn-ta-SYON]",
      "en": "I should pay more attention to my diet."
    },
    {
      "fr": "Il faudrait que tu consultes un médecin rapidement.",
      "ph": "[eel foh-DRAY kuh tew kon-SEWLT uhn mayd-SAN ra-peed-MAHN]",
      "en": "You should see a doctor quickly."
    },
    {
      "fr": "J'essaie de faire du sport régulièrement.",
      "ph": "[zhes-SAY duh fair dew spor ray-gew-lyair-MAHN]",
      "en": "I try to exercise regularly."
    },
    {
      "fr": "Je n'arrive pas à bien dormir ces derniers temps.",
      "ph": "[zhuh na-REEV pa a byan dor-MEER say dair-NYAY tahn]",
      "en": "I haven't been sleeping well lately."
    },
    {
      "fr": "Tu devrais te reposer davantage.",
      "ph": "[tew duh-VRAY tuh ruh-po-ZAY da-van-TAZH]",
      "en": "You should rest more."
    },
    {
      "fr": "J'ai décidé d'arrêter de fumer.",
      "ph": "[zhay day-see-DAY da-ray-TAY duh few-MAY]",
      "en": "I've decided to quit smoking."
    },
    {
      "fr": "Manger équilibré est essentiel pour rester en forme.",
      "ph": "[mahn-ZHAY ay-kee-lee-BRAY ay ay-sahn-SYEL poor res-TAY ahn form]",
      "en": "Eating a balanced diet is essential to stay fit."
    },
    {
      "fr": "Le stress a un impact important sur la santé.",
      "ph": "[luh stres a uhn nam-PAKT an-por-TAHN sewr la sahn-TAY]",
      "en": "Stress has a major impact on health."
    },
    {
      "fr": "Je me sens beaucoup mieux depuis que je fais du yoga.",
      "ph": "[zhuh muh sahn boh-KOO myuh duh-PWEE kuh zhuh fay dew yo-GA]",
      "en": "I feel much better since I started doing yoga."
    },
    {
      "fr": "Il vaut mieux prévenir que guérir.",
      "ph": "[eel voh myuh pray-vuh-NEER kuh gay-REER]",
      "en": "Prevention is better than cure."
    }
  ],
  "future_plans_b1": [
    {
      "fr": "Si j'avais plus de temps, je voyagerais davantage.",
      "ph": "[see zha-VAY plew duh tahn zhuh vwa-ya-zhuh-RAY da-van-TAZH]",
      "en": "If I had more time, I'd travel more."
    },
    {
      "fr": "J'aimerais bien changer de carrière un jour.",
      "ph": "[zhem-RAY byan shahn-ZHAY duh ka-RYAIR uhn zhoor]",
      "en": "I'd really like to change careers one day."
    },
    {
      "fr": "Dans quelques années, j'espère avoir mon propre appartement.",
      "ph": "[dahn kel-kuh za-NAY zhes-PAIR a-VWAR mon pro-pruh a-par-tuh-MAHN]",
      "en": "In a few years, I hope to have my own apartment."
    },
    {
      "fr": "Si je gagnais au loto, j'achèterais une maison.",
      "ph": "[see zhuh ga-NYAY oh lo-TOH zha-shet-RAY ewn may-ZOHN]",
      "en": "If I won the lottery, I'd buy a house."
    },
    {
      "fr": "Je rêve de m'installer à l'étranger.",
      "ph": "[zhuh rev duh man-sta-LAY a lay-trahn-ZHAY]",
      "en": "I dream of settling abroad."
    },
    {
      "fr": "J'ai l'intention de reprendre mes études plus tard.",
      "ph": "[zhay lan-tahn-SYON duh ruh-PRAHN-druh may zay-TEWD plew tar]",
      "en": "I intend to go back to studying later."
    },
    {
      "fr": "Si tout se passe bien, je déménagerai en septembre.",
      "ph": "[see too suh pahs byan zhuh day-may-nazh-RAY ahn sep-TAHM-bruh]",
      "en": "If all goes well, I'll move in September."
    },
    {
      "fr": "Je voudrais fonder une famille un jour.",
      "ph": "[zhuh voo-DRAY fon-DAY ewn fa-MEE-yuh uhn zhoor]",
      "en": "I'd like to start a family one day."
    },
    {
      "fr": "Il se peut que je change de métier bientôt.",
      "ph": "[eel suh puh kuh zhuh shahnzh duh may-TYAY byan-TOH]",
      "en": "I might change jobs soon."
    },
    {
      "fr": "Mon rêve serait de faire le tour du monde.",
      "ph": "[mon rev suh-RAY duh fair luh toor dew mond]",
      "en": "My dream would be to travel around the world."
    }
  ],
  "debate": [
    {
      "fr": "Je comprends votre point de vue, mais je ne suis pas entièrement d'accord.",
      "ph": "[zhuh kom-PRAHN vo-truh pwan duh vew may zhuh nuh swee pa zahn-tyair-MAHN da-KOR]",
      "en": "I understand your point of view, but I don't entirely agree."
    },
    {
      "fr": "Il me semble que vous négligez un aspect essentiel du problème.",
      "ph": "[eel muh SAHM-bluh kuh voo nay-glee-ZHAY uhn nas-PAY ay-sahn-SYEL dew pro-BLEM]",
      "en": "It seems to me you're overlooking an essential aspect of the problem."
    },
    {
      "fr": "Je dois admettre que votre argument n'est pas dénué de sens.",
      "ph": "[zhuh dwa ad-MET-truh kuh vo-truh ar-gew-MAHN nay pa day-NEW-ay duh sahns]",
      "en": "I must admit your argument isn't without merit."
    },
    {
      "fr": "Permettez-moi de nuancer ce que vous venez de dire.",
      "ph": "[pair-may-TAY mwa duh new-ahn-SAY suh kuh voo vuh-NAY duh deer]",
      "en": "Allow me to qualify what you just said."
    },
    {
      "fr": "Cela dit, il convient de rappeler que le contexte a son importance.",
      "ph": "[suh-la dee eel kon-VYAN duh ra-play-KAY kuh luh kon-TEKST a son nam-por-TAHNS]",
      "en": "That said, it should be noted that context matters."
    },
    {
      "fr": "Je concède que ma position n'est pas parfaite.",
      "ph": "[zhuh kon-SED kuh ma po-zee-SYON nay pa par-FET]",
      "en": "I concede that my position isn't perfect."
    },
    {
      "fr": "Il est indéniable que cette question divise l'opinion.",
      "ph": "[eel ay tan-day-NYA-bluh kuh set kes-TYON dee-VEEZ lo-pee-NYON]",
      "en": "It's undeniable that this issue divides opinion."
    },
    {
      "fr": "Laissez-moi vous convaincre du contraire.",
      "ph": "[lay-SAY mwa voo kon-VAN-kruh dew kon-TRAIR]",
      "en": "Let me convince you otherwise."
    },
    {
      "fr": "Ce raisonnement me paraît quelque peu simpliste.",
      "ph": "[suh ray-zon-MAHN muh pa-RAY kel-kuh puh san-PLEEST]",
      "en": "This reasoning seems somewhat simplistic to me."
    },
    {
      "fr": "En fin de compte, tout dépend du point de vue adopté.",
      "ph": "[ahn fan duh kont too day-PAHN dew pwan duh vew a-dop-TAY]",
      "en": "Ultimately, it all depends on the perspective taken."
    }
  ],
  "business": [
    {
      "fr": "Nous aimerions renégocier les termes du contrat.",
      "ph": "[noo zem-RYON ruh-nay-go-SYAY lay tairm dew kon-TRA]",
      "en": "We'd like to renegotiate the terms of the contract."
    },
    {
      "fr": "Cette offre nous semble tout à fait raisonnable.",
      "ph": "[set OH-fruh noo SAHM-bluh too ta fay ray-zo-NA-bluh]",
      "en": "This offer seems quite reasonable to us."
    },
    {
      "fr": "Pourriez-vous nous accorder un délai supplémentaire?",
      "ph": "[poo-RYAY voo noo za-kor-DAY uhn day-LAY sew-play-mahn-TAIR]",
      "en": "Could you grant us an extra deadline?"
    },
    {
      "fr": "Il faudrait revoir certaines clauses avant de signer.",
      "ph": "[eel foh-DRAY ruh-VWAR sair-TEN klohz a-VAHN duh see-NYAY]",
      "en": "We should review certain clauses before signing."
    },
    {
      "fr": "Nous sommes disposés à trouver un compromis.",
      "ph": "[noo som dees-po-ZAY a troo-VAY uhn kom-pro-MEE]",
      "en": "We're willing to find a compromise."
    },
    {
      "fr": "Cette proposition ne correspond pas à nos attentes.",
      "ph": "[set pro-po-zee-SYON nuh ko-res-PON pa za noh za-TAHNT]",
      "en": "This proposal doesn't match our expectations."
    },
    {
      "fr": "Il serait dans notre intérêt mutuel de conclure cet accord.",
      "ph": "[eel suh-RAY dahn noh-truh an-tay-RAY mew-TWEL duh kon-KLEWR set a-KOR]",
      "en": "It would be in our mutual interest to conclude this deal."
    },
    {
      "fr": "Nous devons évaluer les risques avant de nous engager.",
      "ph": "[noo duh-VON zay-va-lew-AY lay reesk a-VAHN duh noo zahn-ga-ZHAY]",
      "en": "We need to assess the risks before committing."
    },
    {
      "fr": "Le budget alloué à ce projet a été revu à la hausse.",
      "ph": "[luh bew-ZHAY a-loo-AY a suh pro-ZHAY a ay-TAY ruh-VEW a la ohs]",
      "en": "The budget allocated to this project was revised upward."
    },
    {
      "fr": "Nous comptons sur votre collaboration pour mener ce projet à bien.",
      "ph": "[noo kon-TON sewr vo-truh ko-la-bo-ra-SYON poor muh-NAY suh pro-ZHAY a byan]",
      "en": "We're counting on your collaboration to see this project through."
    }
  ],
  "politics": [
    {
      "fr": "Ce gouvernement peine à tenir ses promesses électorales.",
      "ph": "[suh goo-vair-nuh-MAHN pen a tuh-NEER say pro-MES ay-lek-to-RAL]",
      "en": "This government is struggling to keep its election promises."
    },
    {
      "fr": "Il y a un fossé grandissant entre les citoyens et leurs représentants.",
      "ph": "[eel ya uhn fo-SAY grahn-dee-SAHN ahn-truh lay see-twa-YAN ay luhr ruh-pray-zahn-TAHN]",
      "en": "There's a growing gap between citizens and their representatives."
    },
    {
      "fr": "Cette réforme suscite de vives controverses.",
      "ph": "[set ray-FORM sew-SEET duh veev kon-tro-VAIRS]",
      "en": "This reform is sparking heated controversy."
    },
    {
      "fr": "Quelle que soit son orientation politique, chacun a le droit de s'exprimer.",
      "ph": "[kel kuh swa son o-ryahn-ta-SYON po-lee-TEEK sha-KUN a luh drwa duh sex-pree-MAY]",
      "en": "Whatever one's political leaning, everyone has the right to speak out."
    },
    {
      "fr": "Le débat public devrait se fonder sur des faits plutôt que sur des émotions.",
      "ph": "[luh day-BA pew-BLEEK duh-VRAY suh fon-DAY sewr day fay plew-TOH kuh sewr day zay-mo-SYON]",
      "en": "Public debate should be based on facts rather than emotions."
    },
    {
      "fr": "Cette politique risque d'aggraver les inégalités sociales.",
      "ph": "[set po-lee-TEEK reesk da-gra-VAY lay zee-nay-ga-lee-TAY so-SYAL]",
      "en": "This policy risks worsening social inequality."
    },
    {
      "fr": "Les électeurs semblent de plus en plus désabusés.",
      "ph": "[lay zay-lek-TUR SAHM-bluh duh plew zahn plew day-za-bew-ZAY]",
      "en": "Voters seem increasingly disillusioned."
    },
    {
      "fr": "Il faudrait davantage de transparence dans la prise de décision.",
      "ph": "[eel foh-DRAY da-van-TAZH duh trahns-pa-RAHNS dahn la preez duh day-see-ZYON]",
      "en": "There should be more transparency in decision-making."
    },
    {
      "fr": "Ce sujet ne devrait pas être instrumentalisé à des fins partisanes.",
      "ph": "[suh sew-ZHAY nuh duh-VRAY pa ET-ruh an-strew-mahn-ta-lee-ZAY a day fan par-tee-ZAN]",
      "en": "This issue shouldn't be exploited for partisan ends."
    },
    {
      "fr": "La coalition au pouvoir peine à trouver un consensus.",
      "ph": "[la ko-a-lee-SYON oh poo-VWAR pen a troo-VAY uhn kon-sahn-SEWS]",
      "en": "The ruling coalition is struggling to reach a consensus."
    }
  ],
  "literature": [
    {
      "fr": "L'auteur aborde le thème de l'identité de manière subtile.",
      "ph": "[loh-TUR a-BORD luh tem duh lee-dahn-tee-TAY duh ma-NYAIR sewb-TEEL]",
      "en": "The author approaches the theme of identity subtly."
    },
    {
      "fr": "Ce roman met en lumière les contradictions de la société.",
      "ph": "[suh ro-MAHN met ahn lew-MYAIR lay kon-tra-deek-SYON duh la so-syay-TAY]",
      "en": "This novel highlights the contradictions of society."
    },
    {
      "fr": "Le narrateur adopte un point de vue résolument critique.",
      "ph": "[luh na-ra-TUR a-DOPT uhn pwan duh vew ray-zo-lew-MAHN kree-TEEK]",
      "en": "The narrator takes a resolutely critical viewpoint."
    },
    {
      "fr": "Cette métaphore filée traverse tout le récit.",
      "ph": "[set may-ta-FOR fee-LAY tra-VAIRS too luh ray-SEE]",
      "en": "This extended metaphor runs through the whole story."
    },
    {
      "fr": "L'ambiguïté du dénouement laisse place à l'interprétation.",
      "ph": "[lahn-bee-gew-ee-TAY dew day-noo-MAHN les plas a lan-tair-pray-ta-SYON]",
      "en": "The ambiguity of the ending leaves room for interpretation."
    },
    {
      "fr": "Ce personnage incarne à lui seul le conflit central de l'œuvre.",
      "ph": "[suh pair-so-NAZH an-KARN a lwee suhl luh kon-FLEE sahn-TRAL duh LUH-vruh]",
      "en": "This character alone embodies the central conflict of the work."
    },
    {
      "fr": "Le style de l'auteur se caractérise par une grande économie de mots.",
      "ph": "[luh steel duh loh-TUR suh ka-rak-tay-REEZ par ewn grahnd ay-ko-no-MEE duh moh]",
      "en": "The author's style is marked by great economy of words."
    },
    {
      "fr": "Cette œuvre s'inscrit dans un courant littéraire bien précis.",
      "ph": "[set UH-vruh san-SKREE dahn zuhn koo-RAHN lee-tay-RAIR byan pray-SEE]",
      "en": "This work fits within a very specific literary movement."
    },
    {
      "fr": "La symbolique de ce passage m'échappe encore un peu.",
      "ph": "[la san-bo-LEEK duh suh pa-SAZH may-SHAP ahn-KOR uhn puh]",
      "en": "The symbolism of this passage still escapes me a bit."
    },
    {
      "fr": "L'ouvrage interroge la notion de mémoire collective.",
      "ph": "[loo-VRAZH an-tay-ROZH la no-SYON duh may-MWAR ko-lek-TEEV]",
      "en": "The book questions the notion of collective memory."
    }
  ],
  "science": [
    {
      "fr": "Cette étude remet en question les théories précédentes.",
      "ph": "[set ay-TEWD ruh-met ahn kes-TYON lay tay-o-REE pray-say-DAHNT]",
      "en": "This study calls previous theories into question."
    },
    {
      "fr": "Les résultats de cette expérience restent à confirmer.",
      "ph": "[lay ray-zewl-TA duh set ex-pay-RYAHNS rest a kon-feer-MAY]",
      "en": "The results of this experiment still need to be confirmed."
    },
    {
      "fr": "Il est essentiel de garantir la reproductibilité des recherches.",
      "ph": "[eel ay tay-sahn-SYEL duh ga-rahn-TEER la ruh-pro-dewk-tee-bee-lee-TAY day ruh-SHERSH]",
      "en": "It's essential to ensure the reproducibility of research."
    },
    {
      "fr": "Cette avancée soulève des questions éthiques importantes.",
      "ph": "[set a-vahn-SAY soo-LEV day kes-TYON zay-TEEK an-por-TAHNT]",
      "en": "This breakthrough raises important ethical questions."
    },
    {
      "fr": "Les chercheurs peinent à obtenir un financement suffisant.",
      "ph": "[lay shair-SHUR pen a ob-tuh-NEER uhn fee-nahns-MAHN sew-fee-ZAHN]",
      "en": "Researchers are struggling to get sufficient funding."
    },
    {
      "fr": "Ce protocole expérimental n'a pas été validé par des pairs.",
      "ph": "[suh pro-to-KOL ex-pay-ree-mahn-TAL na pa ay-TAY va-lee-DAY par day pair]",
      "en": "This experimental protocol hasn't been peer-reviewed."
    },
    {
      "fr": "L'intelligence artificielle pose de nouveaux dilemmes moraux.",
      "ph": "[lan-tay-lee-ZHAHNS ar-tee-fee-SYEL pohz duh noo-voh dee-LEM mo-ROH]",
      "en": "Artificial intelligence poses new moral dilemmas."
    },
    {
      "fr": "Il faut se méfier des conclusions hâtives.",
      "ph": "[eel foh suh may-FYAY day kon-klew-ZYON a-TEEV]",
      "en": "We must be wary of hasty conclusions."
    },
    {
      "fr": "Cette découverte pourrait révolutionner le domaine médical.",
      "ph": "[set day-koo-VAIRT poo-RAY ray-vo-lew-syo-NAY luh do-MEN may-dee-KAL]",
      "en": "This discovery could revolutionize the medical field."
    },
    {
      "fr": "Le principe de précaution devrait guider ces recherches.",
      "ph": "[luh pran-SEEP duh pray-koh-SYON duh-VRAY gee-DAY say ruh-SHERSH]",
      "en": "The precautionary principle should guide this research."
    }
  ],
  "immigration": [
    {
      "fr": "Je me sens partagé(e) entre deux cultures.",
      "ph": "[zhuh muh sahn par-ta-ZHAY ahn-truh duh kewl-TEWR]",
      "en": "I feel torn between two cultures."
    },
    {
      "fr": "L'intégration ne signifie pas renoncer à ses origines.",
      "ph": "[lan-tay-gra-SYON nuh see-nyee-FEE pa ruh-non-SAY a say zo-ree-ZHEEN]",
      "en": "Integration doesn't mean giving up one's origins."
    },
    {
      "fr": "Il n'est pas toujours facile de se sentir chez soi dans un nouveau pays.",
      "ph": "[eel nay pa too-ZHOOR fa-SEEL duh suh sahn-TEER shay swa dahn zuhn noo-voh pay-EE]",
      "en": "It's not always easy to feel at home in a new country."
    },
    {
      "fr": "Cette communauté a su préserver ses traditions tout en s'adaptant.",
      "ph": "[set ko-mew-noh-TAY a sew pray-zair-VAY say tra-dee-SYON too tahn sa-dap-TAHN]",
      "en": "This community has managed to preserve its traditions while adapting."
    },
    {
      "fr": "Le sentiment d'appartenance se construit avec le temps.",
      "ph": "[luh sahn-tee-MAHN da-par-tuh-NAHNS suh kon-STRWEE a-vek luh tahn]",
      "en": "A sense of belonging is built over time."
    },
    {
      "fr": "On me demande souvent d'où je viens vraiment.",
      "ph": "[on muh duh-MAHND soo-VAHN doo zhuh vyan vray-MAHN]",
      "en": "People often ask me where I'm really from."
    },
    {
      "fr": "La double culture est à la fois une richesse et un défi.",
      "ph": "[la DOO-bluh kewl-TEWR ay ta la fwa ewn ree-SHES ay uhn day-FEE]",
      "en": "Having a dual culture is both an asset and a challenge."
    },
    {
      "fr": "Les préjugés compliquent parfois le processus d'intégration.",
      "ph": "[lay pray-zhew-ZHAY kom-PLEEK par-FWA luh pro-say-SEWS dan-tay-gra-SYON]",
      "en": "Prejudice sometimes complicates the integration process."
    },
    {
      "fr": "Je ne me reconnais pleinement ni dans l'un ni dans l'autre pays.",
      "ph": "[zhuh nuh muh ruh-ko-NAY plen-MAHN nee dahn luhn nee dahn LOH-truh pay-EE]",
      "en": "I don't fully identify with either country."
    },
    {
      "fr": "Chaque génération vit son rapport à l'identité différemment.",
      "ph": "[shak zhay-nay-ra-SYON vee son ra-POR a lee-dahn-tee-TAY dee-fay-rah-MAHN]",
      "en": "Each generation experiences its relationship to identity differently."
    }
  ],
  "law": [
    {
      "fr": "Tout accusé a droit à un procès équitable.",
      "ph": "[too ta-kew-ZAY a drwa a uhn pro-SAY ay-kee-TA-bluh]",
      "en": "Every defendant has the right to a fair trial."
    },
    {
      "fr": "Cette loi soulève un véritable dilemme éthique.",
      "ph": "[set lwa soo-LEV uhn vay-ree-TA-bluh dee-LEM ay-TEEK]",
      "en": "This law raises a real ethical dilemma."
    },
    {
      "fr": "Il conviendrait de consulter un avocat avant de signer quoi que ce soit.",
      "ph": "[eel kon-vyan-DRAY duh kon-sewl-TAY uhn a-vo-KA a-VAHN duh see-NYAY kwa kuh suh swa]",
      "en": "It would be wise to consult a lawyer before signing anything."
    },
    {
      "fr": "Nul n'est censé ignorer la loi.",
      "ph": "[newl nay sahn-SAY ee-nyo-RAY la lwa]",
      "en": "Ignorance of the law is no excuse."
    },
    {
      "fr": "Ce jugement fera sans doute l'objet d'un appel.",
      "ph": "[suh zhewzh-MAHN fuh-RA sahn doot lob-ZHAY duhn a-PEL]",
      "en": "This ruling will no doubt be appealed."
    },
    {
      "fr": "Les droits fondamentaux doivent être protégés en toutes circonstances.",
      "ph": "[lay drwa fon-da-mahn-TOH dwav ET-ruh pro-tay-ZHAY ahn toot seer-kon-STAHNS]",
      "en": "Fundamental rights must be protected under all circumstances."
    },
    {
      "fr": "Cette clause pourrait être considérée comme abusive.",
      "ph": "[set klohz poo-RAY ET-ruh kon-see-day-RAY kom a-bew-ZEEV]",
      "en": "This clause could be considered unfair."
    },
    {
      "fr": "La charge de la preuve incombe à l'accusation.",
      "ph": "[la sharzh duh la pruhv an-KOMB a la-kew-za-SYON]",
      "en": "The burden of proof lies with the prosecution."
    },
    {
      "fr": "Il existe un vide juridique concernant cette question.",
      "ph": "[eel eg-ZEEST uhn veed zhew-ree-DEEK kon-sair-NAHN set kes-TYON]",
      "en": "There's a legal gray area concerning this issue."
    },
    {
      "fr": "Cette affaire soulève un précédent important.",
      "ph": "[set a-FAIR soo-LEV uhn pray-say-DAHN an-por-TAHN]",
      "en": "This case sets an important precedent."
    }
  ],
  "career": [
    {
      "fr": "Pourriez-vous me parler des perspectives d'évolution au sein de l'entreprise?",
      "ph": "[poo-RYAY voo muh par-LAY day pair-spek-TEEV day-vo-lew-SYON oh san duh lahn-truh-PREEZ]",
      "en": "Could you tell me about growth opportunities within the company?"
    },
    {
      "fr": "Je pense que mon expérience correspond parfaitement à ce poste.",
      "ph": "[zhuh pahns kuh mon ex-pay-RYAHNS ko-res-PON par-fet-MAHN a suh post]",
      "en": "I think my experience is a perfect match for this role."
    },
    {
      "fr": "J'aimerais relever de nouveaux défis professionnels.",
      "ph": "[zhem-RAY ruh-luh-VAY duh noo-voh day-FEE pro-fay-syo-NEL]",
      "en": "I'd like to take on new professional challenges."
    },
    {
      "fr": "Quelles sont les qualités que vous recherchez chez le candidat idéal?",
      "ph": "[kel son lay ka-lee-TAY kuh voo ruh-shair-SHAY shay luh kahn-dee-DA ee-day-AL]",
      "en": "What qualities are you looking for in the ideal candidate?"
    },
    {
      "fr": "Je suis à l'aise pour travailler en équipe comme en autonomie.",
      "ph": "[zhuh swee za lez poor tra-va-YAY ahn ay-KEEP kom ahn oh-to-no-MEE]",
      "en": "I'm comfortable working both in a team and independently."
    },
    {
      "fr": "J'envisage une reconversion professionnelle.",
      "ph": "[zhahn-vee-ZAZH ewn ruh-kon-vair-SYON pro-fay-syo-NEL]",
      "en": "I'm considering a career change."
    },
    {
      "fr": "Ce poste me permettrait de développer de nouvelles compétences.",
      "ph": "[suh post muh pair-met-RAY duh day-vlo-PAY duh noo-VEL kom-pay-TAHNS]",
      "en": "This role would let me develop new skills."
    },
    {
      "fr": "Je souhaiterais négocier mon salaire avant d'accepter l'offre.",
      "ph": "[zhuh sweh-tuh-RAY nay-go-SYAY mon sa-LAIR a-VAHN dak-sep-TAY LOH-fruh]",
      "en": "I'd like to negotiate my salary before accepting the offer."
    },
    {
      "fr": "Mon principal atout est ma capacité d'adaptation.",
      "ph": "[mon pran-see-PAL a-TOO ay ma ka-pa-see-TAY da-dap-ta-SYON]",
      "en": "My main strength is my adaptability."
    },
    {
      "fr": "J'aspire à évoluer vers un poste à responsabilités.",
      "ph": "[zhas-PEER a ay-vo-lew-AY vair uhn post a res-pon-sa-bee-lee-TAY]",
      "en": "I aspire to move into a position with more responsibility."
    }
  ]
};

const VERB_CONJUGATIONS = [
  {
    "infinitive": "être",
    "english": "to be",
    "present": {
      "je": "suis",
      "tu": "es",
      "il": "est",
      "nous": "sommes",
      "vous": "êtes",
      "ils": "sont"
    },
    "passeCompose": {
      "je": "ai été",
      "tu": "as été",
      "il": "a été",
      "nous": "avons été",
      "vous": "avez été",
      "ils": "ont été"
    },
    "futurSimple": {
      "je": "serai",
      "tu": "seras",
      "il": "sera",
      "nous": "serons",
      "vous": "serez",
      "ils": "seront"
    }
  },
  {
    "infinitive": "avoir",
    "english": "to have",
    "present": {
      "je": "ai",
      "tu": "as",
      "il": "a",
      "nous": "avons",
      "vous": "avez",
      "ils": "ont"
    },
    "passeCompose": {
      "je": "ai eu",
      "tu": "as eu",
      "il": "a eu",
      "nous": "avons eu",
      "vous": "avez eu",
      "ils": "ont eu"
    },
    "futurSimple": {
      "je": "aurai",
      "tu": "auras",
      "il": "aura",
      "nous": "aurons",
      "vous": "aurez",
      "ils": "auront"
    }
  },
  {
    "infinitive": "aller",
    "english": "to go",
    "present": {
      "je": "vais",
      "tu": "vas",
      "il": "va",
      "nous": "allons",
      "vous": "allez",
      "ils": "vont"
    },
    "passeCompose": {
      "je": "suis allé",
      "tu": "es allé",
      "il": "est allé",
      "nous": "sommes allés",
      "vous": "êtes allés",
      "ils": "sont allés"
    },
    "futurSimple": {
      "je": "irai",
      "tu": "iras",
      "il": "ira",
      "nous": "irons",
      "vous": "irez",
      "ils": "iront"
    }
  },
  {
    "infinitive": "faire",
    "english": "to do / to make",
    "present": {
      "je": "fais",
      "tu": "fais",
      "il": "fait",
      "nous": "faisons",
      "vous": "faites",
      "ils": "font"
    },
    "passeCompose": {
      "je": "ai fait",
      "tu": "as fait",
      "il": "a fait",
      "nous": "avons fait",
      "vous": "avez fait",
      "ils": "ont fait"
    },
    "futurSimple": {
      "je": "ferai",
      "tu": "feras",
      "il": "fera",
      "nous": "ferons",
      "vous": "ferez",
      "ils": "feront"
    }
  },
  {
    "infinitive": "vouloir",
    "english": "to want",
    "present": {
      "je": "veux",
      "tu": "veux",
      "il": "veut",
      "nous": "voulons",
      "vous": "voulez",
      "ils": "veulent"
    },
    "passeCompose": {
      "je": "ai voulu",
      "tu": "as voulu",
      "il": "a voulu",
      "nous": "avons voulu",
      "vous": "avez voulu",
      "ils": "ont voulu"
    },
    "futurSimple": {
      "je": "voudrai",
      "tu": "voudras",
      "il": "voudra",
      "nous": "voudrons",
      "vous": "voudrez",
      "ils": "voudront"
    }
  },
  {
    "infinitive": "pouvoir",
    "english": "to be able to / can",
    "present": {
      "je": "peux",
      "tu": "peux",
      "il": "peut",
      "nous": "pouvons",
      "vous": "pouvez",
      "ils": "peuvent"
    },
    "passeCompose": {
      "je": "ai pu",
      "tu": "as pu",
      "il": "a pu",
      "nous": "avons pu",
      "vous": "avez pu",
      "ils": "ont pu"
    },
    "futurSimple": {
      "je": "pourrai",
      "tu": "pourras",
      "il": "pourra",
      "nous": "pourrons",
      "vous": "pourrez",
      "ils": "pourront"
    }
  },
  {
    "infinitive": "devoir",
    "english": "to have to / must",
    "present": {
      "je": "dois",
      "tu": "dois",
      "il": "doit",
      "nous": "devons",
      "vous": "devez",
      "ils": "doivent"
    },
    "passeCompose": {
      "je": "ai dû",
      "tu": "as dû",
      "il": "a dû",
      "nous": "avons dû",
      "vous": "avez dû",
      "ils": "ont dû"
    },
    "futurSimple": {
      "je": "devrai",
      "tu": "devras",
      "il": "devra",
      "nous": "devrons",
      "vous": "devrez",
      "ils": "devront"
    }
  },
  {
    "infinitive": "savoir",
    "english": "to know",
    "present": {
      "je": "sais",
      "tu": "sais",
      "il": "sait",
      "nous": "savons",
      "vous": "savez",
      "ils": "savent"
    },
    "passeCompose": {
      "je": "ai su",
      "tu": "as su",
      "il": "a su",
      "nous": "avons su",
      "vous": "avez su",
      "ils": "ont su"
    },
    "futurSimple": {
      "je": "saurai",
      "tu": "sauras",
      "il": "saura",
      "nous": "saurons",
      "vous": "saurez",
      "ils": "sauront"
    }
  },
  {
    "infinitive": "parler",
    "english": "to speak",
    "present": {
      "je": "parle",
      "tu": "parles",
      "il": "parle",
      "nous": "parlons",
      "vous": "parlez",
      "ils": "parlent"
    },
    "passeCompose": {
      "je": "ai parlé",
      "tu": "as parlé",
      "il": "a parlé",
      "nous": "avons parlé",
      "vous": "avez parlé",
      "ils": "ont parlé"
    },
    "futurSimple": {
      "je": "parlerai",
      "tu": "parleras",
      "il": "parlera",
      "nous": "parlerons",
      "vous": "parlerez",
      "ils": "parleront"
    }
  },
  {
    "infinitive": "manger",
    "english": "to eat",
    "present": {
      "je": "mange",
      "tu": "manges",
      "il": "mange",
      "nous": "mangeons",
      "vous": "mangez",
      "ils": "mangent"
    },
    "passeCompose": {
      "je": "ai mangé",
      "tu": "as mangé",
      "il": "a mangé",
      "nous": "avons mangé",
      "vous": "avez mangé",
      "ils": "ont mangé"
    },
    "futurSimple": {
      "je": "mangerai",
      "tu": "mangeras",
      "il": "mangera",
      "nous": "mangerons",
      "vous": "mangerez",
      "ils": "mangeront"
    }
  },
  {
    "infinitive": "habiter",
    "english": "to live",
    "present": {
      "je": "habite",
      "tu": "habites",
      "il": "habite",
      "nous": "habitons",
      "vous": "habitez",
      "ils": "habitent"
    },
    "passeCompose": {
      "je": "ai habité",
      "tu": "as habité",
      "il": "a habité",
      "nous": "avons habité",
      "vous": "avez habité",
      "ils": "ont habité"
    },
    "futurSimple": {
      "je": "habiterai",
      "tu": "habiteras",
      "il": "habitera",
      "nous": "habiterons",
      "vous": "habiterez",
      "ils": "habiteront"
    }
  },
  {
    "infinitive": "aimer",
    "english": "to like / to love",
    "present": {
      "je": "aime",
      "tu": "aimes",
      "il": "aime",
      "nous": "aimons",
      "vous": "aimez",
      "ils": "aiment"
    },
    "passeCompose": {
      "je": "ai aimé",
      "tu": "as aimé",
      "il": "a aimé",
      "nous": "avons aimé",
      "vous": "avez aimé",
      "ils": "ont aimé"
    },
    "futurSimple": {
      "je": "aimerai",
      "tu": "aimeras",
      "il": "aimera",
      "nous": "aimerons",
      "vous": "aimerez",
      "ils": "aimeront"
    }
  },
  {
    "infinitive": "comprendre",
    "english": "to understand",
    "present": {
      "je": "comprends",
      "tu": "comprends",
      "il": "comprend",
      "nous": "comprenons",
      "vous": "comprenez",
      "ils": "comprennent"
    },
    "passeCompose": {
      "je": "ai compris",
      "tu": "as compris",
      "il": "a compris",
      "nous": "avons compris",
      "vous": "avez compris",
      "ils": "ont compris"
    },
    "futurSimple": {
      "je": "comprendrai",
      "tu": "comprendras",
      "il": "comprendra",
      "nous": "comprendrons",
      "vous": "comprendrez",
      "ils": "comprendront"
    }
  },
  {
    "infinitive": "prendre",
    "english": "to take",
    "present": {
      "je": "prends",
      "tu": "prends",
      "il": "prend",
      "nous": "prenons",
      "vous": "prenez",
      "ils": "prennent"
    },
    "passeCompose": {
      "je": "ai pris",
      "tu": "as pris",
      "il": "a pris",
      "nous": "avons pris",
      "vous": "avez pris",
      "ils": "ont pris"
    },
    "futurSimple": {
      "je": "prendrai",
      "tu": "prendras",
      "il": "prendra",
      "nous": "prendrons",
      "vous": "prendrez",
      "ils": "prendront"
    }
  },
  {
    "infinitive": "voir",
    "english": "to see",
    "present": {
      "je": "vois",
      "tu": "vois",
      "il": "voit",
      "nous": "voyons",
      "vous": "voyez",
      "ils": "voient"
    },
    "passeCompose": {
      "je": "ai vu",
      "tu": "as vu",
      "il": "a vu",
      "nous": "avons vu",
      "vous": "avez vu",
      "ils": "ont vu"
    },
    "futurSimple": {
      "je": "verrai",
      "tu": "verras",
      "il": "verra",
      "nous": "verrons",
      "vous": "verrez",
      "ils": "verront"
    }
  },
  {
    "infinitive": "venir",
    "english": "to come",
    "present": {
      "je": "viens",
      "tu": "viens",
      "il": "vient",
      "nous": "venons",
      "vous": "venez",
      "ils": "viennent"
    },
    "passeCompose": {
      "je": "suis venu",
      "tu": "es venu",
      "il": "est venu",
      "nous": "sommes venus",
      "vous": "êtes venus",
      "ils": "sont venus"
    },
    "futurSimple": {
      "je": "viendrai",
      "tu": "viendras",
      "il": "viendra",
      "nous": "viendrons",
      "vous": "viendrez",
      "ils": "viendront"
    }
  },
  {
    "infinitive": "dire",
    "english": "to say",
    "present": {
      "je": "dis",
      "tu": "dis",
      "il": "dit",
      "nous": "disons",
      "vous": "dites",
      "ils": "disent"
    },
    "passeCompose": {
      "je": "ai dit",
      "tu": "as dit",
      "il": "a dit",
      "nous": "avons dit",
      "vous": "avez dit",
      "ils": "ont dit"
    },
    "futurSimple": {
      "je": "dirai",
      "tu": "diras",
      "il": "dira",
      "nous": "dirons",
      "vous": "direz",
      "ils": "diront"
    }
  },
  {
    "infinitive": "mettre",
    "english": "to put",
    "present": {
      "je": "mets",
      "tu": "mets",
      "il": "met",
      "nous": "mettons",
      "vous": "mettez",
      "ils": "mettent"
    },
    "passeCompose": {
      "je": "ai mis",
      "tu": "as mis",
      "il": "a mis",
      "nous": "avons mis",
      "vous": "avez mis",
      "ils": "ont mis"
    },
    "futurSimple": {
      "je": "mettrai",
      "tu": "mettras",
      "il": "mettra",
      "nous": "mettrons",
      "vous": "mettrez",
      "ils": "mettront"
    }
  },
  {
    "infinitive": "finir",
    "english": "to finish",
    "present": {
      "je": "finis",
      "tu": "finis",
      "il": "finit",
      "nous": "finissons",
      "vous": "finissez",
      "ils": "finissent"
    },
    "passeCompose": {
      "je": "ai fini",
      "tu": "as fini",
      "il": "a fini",
      "nous": "avons fini",
      "vous": "avez fini",
      "ils": "ont fini"
    },
    "futurSimple": {
      "je": "finirai",
      "tu": "finiras",
      "il": "finira",
      "nous": "finirons",
      "vous": "finirez",
      "ils": "finiront"
    }
  },
  {
    "infinitive": "partir",
    "english": "to leave",
    "present": {
      "je": "pars",
      "tu": "pars",
      "il": "part",
      "nous": "partons",
      "vous": "partez",
      "ils": "partent"
    },
    "passeCompose": {
      "je": "suis parti",
      "tu": "es parti",
      "il": "est parti",
      "nous": "sommes partis",
      "vous": "êtes partis",
      "ils": "sont partis"
    },
    "futurSimple": {
      "je": "partirai",
      "tu": "partiras",
      "il": "partira",
      "nous": "partirons",
      "vous": "partirez",
      "ils": "partiront"
    }
  }
];

const EXAMS = {
  "A1": {
    "readingPassage": {
      "text": "Bonjour ! Je m'appelle Marie. J'ai vingt ans et j'habite à Paris. J'aime le café et les croissants. Le matin, je vais à l'école en bus.",
      "qs": [
        {
          "q": "What is the person's name?",
          "o": [
            "Sophie",
            "Marie",
            "Claire",
            "Anne"
          ],
          "a": 1
        },
        {
          "q": "How old is she?",
          "o": [
            "Eighteen",
            "Twenty",
            "Twenty-two",
            "Thirty"
          ],
          "a": 1
        },
        {
          "q": "Where does she live?",
          "o": [
            "Lyon",
            "Marseille",
            "Paris",
            "Nice"
          ],
          "a": 2
        },
        {
          "q": "How does she go to school?",
          "o": [
            "By car",
            "On foot",
            "By bus",
            "By bike"
          ],
          "a": 2
        }
      ]
    },
    "listening": [
      {
        "fr": "Il est huit heures du matin.",
        "q": "What time is it?",
        "o": [
          "6:00 AM",
          "8:00 AM",
          "8:00 PM",
          "10:00 AM"
        ],
        "a": 1
      },
      {
        "fr": "Je voudrais un café, s'il vous plaît.",
        "q": "What does the person want?",
        "o": [
          "A tea",
          "A croissant",
          "A coffee",
          "Water"
        ],
        "a": 2
      },
      {
        "fr": "Ma sœur a douze ans.",
        "q": "How old is the sister?",
        "o": [
          "10",
          "12",
          "20",
          "2"
        ],
        "a": 1
      },
      {
        "fr": "Le chat est sous la table.",
        "q": "Where is the cat?",
        "o": [
          "On the table",
          "Under the table",
          "Next to the chair",
          "In the kitchen"
        ],
        "a": 1
      },
      {
        "fr": "Nous sommes lundi aujourd'hui.",
        "q": "What day is it today?",
        "o": [
          "Sunday",
          "Monday",
          "Tuesday",
          "Friday"
        ],
        "a": 1
      }
    ],
    "grammarVocab": [
      {
        "q": "Complete: \"Je ___ étudiant.\"",
        "o": [
          "ai",
          "es",
          "suis",
          "sont"
        ],
        "a": 2
      },
      {
        "q": "What does \"Bonjour\" mean?",
        "o": [
          "Goodbye",
          "Good evening",
          "Hello",
          "Good night"
        ],
        "a": 2
      },
      {
        "q": "Complete: \"Tu ___ français.\"",
        "o": [
          "es",
          "est",
          "sommes",
          "êtes"
        ],
        "a": 0
      },
      {
        "q": "How do you say \"thank you\" in French?",
        "o": [
          "S'il vous plaît",
          "Merci",
          "Pardon",
          "De rien"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Nous ___ à Paris.\"",
        "o": [
          "habite",
          "habites",
          "habitons",
          "habitez"
        ],
        "a": 2
      },
      {
        "q": "What does \"au revoir\" mean?",
        "o": [
          "Hello",
          "Please",
          "Goodbye",
          "Yes"
        ],
        "a": 2
      },
      {
        "q": "Choose the correct number: \"trois\"",
        "o": [
          "1",
          "2",
          "3",
          "4"
        ],
        "a": 2
      },
      {
        "q": "Complete: \"J'___ un chat.\"",
        "o": [
          "ai",
          "as",
          "a",
          "avons"
        ],
        "a": 0
      },
      {
        "q": "What is the French word for \"table\"?",
        "o": [
          "Chaise",
          "Table",
          "Porte",
          "Fenêtre"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Elle ___ vingt ans.\"",
        "o": [
          "a",
          "as",
          "ai",
          "avez"
        ],
        "a": 0
      },
      {
        "q": "Which article is correct: \"___ maison\" (feminine)?",
        "o": [
          "le",
          "la",
          "les",
          "un"
        ],
        "a": 1
      },
      {
        "q": "What does \"Comment allez-vous ?\" mean?",
        "o": [
          "What is your name?",
          "How old are you?",
          "How are you?",
          "Where are you from?"
        ],
        "a": 2
      },
      {
        "q": "Complete: \"Ils ___ à l'école.\"",
        "o": [
          "va",
          "vas",
          "vont",
          "allons"
        ],
        "a": 2
      },
      {
        "q": "How do you say \"yes\" in French?",
        "o": [
          "Non",
          "Oui",
          "Peut-être",
          "Si"
        ],
        "a": 1
      },
      {
        "q": "What does \"merci beaucoup\" mean?",
        "o": [
          "Excuse me",
          "Thank you very much",
          "You're welcome",
          "Good morning"
        ],
        "a": 1
      }
    ]
  },
  "A2": {
    "readingPassage": {
      "text": "Salut Paul, le week-end dernier, je suis allée à la montagne avec ma famille. Nous avons pris le train samedi matin et nous sommes arrivés à midi. Il a fait très beau, alors nous avons fait une longue randonnée. Le soir, nous avons mangé dans un petit restaurant du village. Je suis rentrée dimanche soir, un peu fatiguée mais très contente. À bientôt, Claire",
      "qs": [
        {
          "q": "When did Claire go to the mountains?",
          "o": [
            "Last week",
            "Last weekend",
            "Yesterday",
            "Next weekend"
          ],
          "a": 1
        },
        {
          "q": "How did they travel?",
          "o": [
            "By car",
            "By plane",
            "By train",
            "By bus"
          ],
          "a": 2
        },
        {
          "q": "What was the weather like?",
          "o": [
            "Rainy",
            "Very nice",
            "Cold",
            "Windy"
          ],
          "a": 1
        },
        {
          "q": "How did Claire feel when she returned?",
          "o": [
            "Angry",
            "Bored",
            "Tired but happy",
            "Sick"
          ],
          "a": 2
        }
      ]
    },
    "listening": [
      {
        "fr": "Hier soir, j'ai regardé un film avec mes amis.",
        "q": "What did the person do last night?",
        "o": [
          "Went to a restaurant",
          "Watched a movie with friends",
          "Studied for an exam",
          "Went shopping"
        ],
        "a": 1
      },
      {
        "fr": "Le train part à quinze heures trente.",
        "q": "What time does the train leave?",
        "o": [
          "1:30 PM",
          "3:30 PM",
          "5:30 PM",
          "3:30 AM"
        ],
        "a": 1
      },
      {
        "fr": "Je pense que ce livre est très intéressant.",
        "q": "What is the person's opinion about the book?",
        "o": [
          "It's boring",
          "It's too long",
          "It's very interesting",
          "It's expensive"
        ],
        "a": 2
      },
      {
        "fr": "Nous avons visité le musée la semaine dernière.",
        "q": "What did they do last week?",
        "o": [
          "Visited a museum",
          "Went to the beach",
          "Cooked dinner",
          "Played sports"
        ],
        "a": 0
      },
      {
        "fr": "D'habitude, je me lève à sept heures pour aller au travail.",
        "q": "What time does the person usually get up?",
        "o": [
          "6:00",
          "7:00",
          "8:00",
          "9:00"
        ],
        "a": 1
      }
    ],
    "grammarVocab": [
      {
        "q": "Complete: \"Hier, j'___ au cinéma.\"",
        "o": [
          "vais",
          "suis allé",
          "vas",
          "allait"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Elle se ___ tous les matins à sept heures.\"",
        "o": [
          "lève",
          "lèves",
          "levons",
          "lèvent"
        ],
        "a": 0
      },
      {
        "q": "What does \"je pense que\" mean?",
        "o": [
          "I want that",
          "I think that",
          "I know that",
          "I hope that"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Nous avons ___ un bon repas hier soir.\"",
        "o": [
          "manger",
          "mangé",
          "mange",
          "manges"
        ],
        "a": 1
      },
      {
        "q": "Choose the correct past participle: \"Elle est ___ à huit heures.\"",
        "o": [
          "arrivé",
          "arrivée",
          "arrivés",
          "arriver"
        ],
        "a": 1
      },
      {
        "q": "What does \"d'habitude\" mean?",
        "o": [
          "Sometimes",
          "Never",
          "Usually",
          "Rarely"
        ],
        "a": 2
      },
      {
        "q": "Complete: \"Je me suis ___ avant de partir.\"",
        "o": [
          "douché",
          "douche",
          "douchez",
          "douchent"
        ],
        "a": 0
      },
      {
        "q": "Which sentence expresses a preference correctly?",
        "o": [
          "Je préfère le thé au café.",
          "Je préfère le thé le café.",
          "Je préfère le thé que café.",
          "Je préfère le thé de café."
        ],
        "a": 0
      },
      {
        "q": "Complete: \"Le film était ___ que le livre.\"",
        "o": [
          "meilleur",
          "bon",
          "le meilleur",
          "bien"
        ],
        "a": 0
      },
      {
        "q": "What does \"malheureusement\" mean?",
        "o": [
          "Fortunately",
          "Unfortunately",
          "Finally",
          "Suddenly"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Qu'est-ce que tu as fait ___ week-end ?\"",
        "o": [
          "le",
          "la",
          "les",
          "l'"
        ],
        "a": 0
      },
      {
        "q": "Choose the correct form: \"Ils ___ visité Paris l'année dernière.\"",
        "o": [
          "ont",
          "sont",
          "avons",
          "a"
        ],
        "a": 0
      },
      {
        "q": "What does \"à mon avis\" mean?",
        "o": [
          "At my house",
          "In my opinion",
          "On my way",
          "At my time"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Nous nous sommes ___ vers minuit.\"",
        "o": [
          "couché",
          "couchés",
          "couchée",
          "coucher"
        ],
        "a": 1
      },
      {
        "q": "What is the opposite of \"toujours\" ?",
        "o": [
          "Souvent",
          "Parfois",
          "Jamais",
          "Encore"
        ],
        "a": 2
      }
    ]
  },
  "B1": {
    "readingPassage": {
      "text": "Quand j'étais enfant, je vivais à la campagne avec mes parents. Nous avions une petite maison entourée de champs, et je passais mes journées à jouer dehors. Il y a cinq ans, j'ai déménagé à Paris pour poursuivre mes études universitaires. Au début, je me sentais un peu perdue dans cette grande ville bruyante. Cependant, j'ai rencontré des amis formidables qui m'ont aidée à m'adapter. Aujourd'hui, je ne pourrais plus imaginer vivre ailleurs qu'en ville. Si je devais choisir, je resterais probablement à Paris pour toujours. Mais parfois, le week-end, je retourne voir mes parents pour retrouver le calme de la campagne.",
      "qs": [
        {
          "q": "Where did the narrator live as a child?",
          "o": [
            "In Paris",
            "In the countryside",
            "In a small coastal town",
            "Abroad"
          ],
          "a": 1
        },
        {
          "q": "Why did the narrator move to Paris?",
          "o": [
            "For a new job",
            "To pursue university studies",
            "To be with family",
            "To travel around Europe"
          ],
          "a": 1
        },
        {
          "q": "How did the narrator feel at first in Paris?",
          "o": [
            "Excited and confident",
            "A little lost and overwhelmed",
            "Angry and frustrated",
            "Completely indifferent"
          ],
          "a": 1
        },
        {
          "q": "What does the narrator sometimes do on weekends?",
          "o": [
            "Visit parents in the countryside",
            "Go to museums",
            "Work extra hours",
            "Travel abroad"
          ],
          "a": 0
        }
      ]
    },
    "listening": [
      {
        "fr": "Je voudrais réserver une table pour deux personnes ce soir, s'il vous plaît.",
        "q": "What does the speaker want to do?",
        "o": [
          "Cancel a reservation",
          "Book a table for two this evening",
          "Order food to take away",
          "Ask for the bill"
        ],
        "a": 1
      },
      {
        "fr": "Hier, il a plu toute la journée, donc nous sommes restés à la maison.",
        "q": "What did they do because of the rain?",
        "o": [
          "Went out anyway",
          "Stayed home",
          "Went to the beach",
          "Cancelled a trip"
        ],
        "a": 1
      },
      {
        "fr": "Pourriez-vous m'indiquer où se trouve la gare la plus proche?",
        "q": "What is the speaker asking for?",
        "o": [
          "Directions to the nearest train station",
          "The time",
          "A hotel recommendation",
          "Help carrying luggage"
        ],
        "a": 0
      },
      {
        "fr": "Si j'avais plus de temps, je ferais du sport tous les jours.",
        "q": "What would the speaker do with more time?",
        "o": [
          "Travel more",
          "Exercise every day",
          "Read more books",
          "Sleep longer"
        ],
        "a": 1
      },
      {
        "fr": "Mon frère, qui habite à Lyon, vient nous rendre visite ce week-end.",
        "q": "Who is coming to visit this weekend?",
        "o": [
          "A friend from Lyon",
          "The speaker's brother, who lives in Lyon",
          "A cousin",
          "A colleague"
        ],
        "a": 1
      }
    ],
    "grammarVocab": [
      {
        "q": "Complete: \"Quand j'étais petit, je ___ souvent à la piscine.\"",
        "o": [
          "suis allé",
          "allais",
          "irai",
          "allé"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Hier soir, je ___ un excellent film.\"",
        "o": [
          "voyais",
          "ai vu",
          "verrai",
          "voir"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"C'est le livre ___ m'a beaucoup plu.\"",
        "o": [
          "que",
          "qui",
          "dont",
          "où"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Voici la maison ___ nous avons achetée l'année dernière.\"",
        "o": [
          "qui",
          "que",
          "dont",
          "où"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"C'est un sujet ___ on parle beaucoup en ce moment.\"",
        "o": [
          "qui",
          "que",
          "dont",
          "lequel"
        ],
        "a": 2
      },
      {
        "q": "Complete: \"Ce restaurant est ___ que l'autre.\"",
        "o": [
          "plus bon",
          "meilleur",
          "plus meilleur",
          "le meilleur"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Elle court ___ vite que son frère.\"",
        "o": [
          "plus",
          "aussi",
          "autant",
          "tant"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Si j'avais de l'argent, je ___ un nouveau téléphone.\"",
        "o": [
          "achète",
          "achèterai",
          "achèterais",
          "ai acheté"
        ],
        "a": 2
      },
      {
        "q": "Complete: \"___ -vous m'aider, s'il vous plaît?\"",
        "o": [
          "Pourriez",
          "Pouvez",
          "Pourrez",
          "Avez pu"
        ],
        "a": 0
      },
      {
        "q": "Complete: \"Tu as vu Marie? Oui, je ___ ai vue hier.\"",
        "o": [
          "le",
          "la",
          "lui",
          "les"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Je ___ ai téléphoné hier soir.\" (à mon ami)",
        "o": [
          "le",
          "la",
          "lui",
          "les"
        ],
        "a": 2
      },
      {
        "q": "Complete: \"Tu vas à Paris? Oui, j'___ vais demain.\"",
        "o": [
          "y",
          "en",
          "le",
          "lui"
        ],
        "a": 0
      },
      {
        "q": "Complete: \"Tu veux du café? Oui, j'___ veux bien.\"",
        "o": [
          "y",
          "en",
          "le",
          "la"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Je ___ la vaisselle quand le téléphone a sonné.\"",
        "o": [
          "faisais",
          "ai fait",
          "ferai",
          "fait"
        ],
        "a": 0
      },
      {
        "q": "What does \"davantage\" mean?",
        "o": [
          "less",
          "more",
          "never",
          "always"
        ],
        "a": 1
      }
    ]
  },
  "B2": {
    "readingPassage": {
      "text": "De plus en plus de villes françaises cherchent à réduire la place de la voiture en centre-ville. Bien que cette transition soit saluée par de nombreux écologistes, elle suscite également une vive opposition chez certains commerçants. Ces derniers craignent que la baisse de fréquentation ne soit inévitable si l'accès en voiture devient plus difficile. Il est pourtant essentiel que les pouvoirs publics prennent en compte les besoins de tous les habitants, y compris ceux qui vivent en périphérie. Plusieurs études ont été menées afin d'évaluer l'impact réel de ces mesures sur le commerce local. Les résultats, bien que contrastés, montrent néanmoins une légère progression de la fréquentation piétonne dans les quartiers concernés. Il n'en demeure pas moins que certains ajustements doivent être apportés, notamment en matière de transports en commun. Sans une offre de transport public renforcée, il semble peu probable que cette politique soit pleinement acceptée par la population. Le débat reste donc ouvert, et il est peu probable qu'un consensus soit trouvé à court terme.",
      "qs": [
        {
          "q": "What are French cities trying to reduce in city centers?",
          "o": [
            "Public transport",
            "Car presence",
            "Pedestrian zones",
            "Bicycle lanes"
          ],
          "a": 1
        },
        {
          "q": "Who opposes this change, according to the passage?",
          "o": [
            "Ecologists",
            "Some shopkeepers and merchants",
            "Tourists",
            "Politicians"
          ],
          "a": 1
        },
        {
          "q": "What is the overall tone of the passage regarding this policy?",
          "o": [
            "Strongly against it",
            "Fully supportive without reservation",
            "Nuanced, weighing benefits and concerns",
            "Dismissive of the entire debate"
          ],
          "a": 2
        },
        {
          "q": "What do the studies show about pedestrian foot traffic?",
          "o": [
            "A sharp decline",
            "No change at all",
            "A slight increase",
            "Complete stagnation"
          ],
          "a": 2
        }
      ]
    },
    "listening": [
      {
        "fr": "Bien qu'il ait beaucoup plu ce matin, nous avons quand même décidé de partir en randonnée.",
        "q": "What did they decide to do despite the rain?",
        "o": [
          "Stay home",
          "Go on a hike anyway",
          "Cancel all plans",
          "Wait until the afternoon"
        ],
        "a": 1
      },
      {
        "fr": "Il est essentiel que vous soumettiez votre candidature avant la fin de la semaine.",
        "q": "What is the listener being told to do?",
        "o": [
          "Submit an application before the end of the week",
          "Wait for a response",
          "Cancel their application",
          "Attend an interview"
        ],
        "a": 0
      },
      {
        "fr": "Le projet a été approuvé à l'unanimité par le conseil municipal.",
        "q": "What happened to the project?",
        "o": [
          "It was rejected",
          "It was approved unanimously by the city council",
          "It was postponed",
          "It was modified"
        ],
        "a": 1
      },
      {
        "fr": "Je doute qu'elle puisse terminer ce rapport avant demain, étant donné la charge de travail actuelle.",
        "q": "What does the speaker doubt?",
        "o": [
          "That she will attend the meeting",
          "That she can finish the report before tomorrow",
          "That she likes her job",
          "That she will be promoted"
        ],
        "a": 1
      },
      {
        "fr": "Le directeur nous a informés que la réunion avait été reportée à la semaine suivante.",
        "q": "What were they informed about?",
        "o": [
          "The meeting had been postponed to the following week",
          "The meeting was cancelled entirely",
          "A new director was appointed",
          "The budget was cut"
        ],
        "a": 0
      }
    ],
    "grammarVocab": [
      {
        "q": "Complete: \"Je doute qu'il ___ raison.\"",
        "o": [
          "a",
          "ait",
          "aura",
          "avait"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Il est important que vous ___ à l'heure.\"",
        "o": [
          "êtes",
          "soyez",
          "serez",
          "étiez"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Je souhaite qu'elle ___ son examen.\"",
        "o": [
          "réussit",
          "réussisse",
          "réussira",
          "a réussi"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Cette décision ___ par le comité la semaine dernière.\"",
        "o": [
          "a pris",
          "a été prise",
          "prenait",
          "prend"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Le rapport ___ par la directrice avant la réunion.\"",
        "o": [
          "sera rédigé",
          "rédigera",
          "rédige",
          "a rédigé"
        ],
        "a": 0
      },
      {
        "q": "Complete: \"Il a répondu au téléphone ___ sa voiture.\"",
        "o": [
          "en conduisant",
          "conduisant",
          "à conduire",
          "pour conduire"
        ],
        "a": 0
      },
      {
        "q": "What does the gerund express in \"Il a réussi en travaillant dur\"?",
        "o": [
          "Opposition",
          "Manner or means",
          "Purpose",
          "A contrary-to-fact condition"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"___ il soit fatigué, il continue de travailler.\"",
        "o": [
          "Bien que",
          "Parce que",
          "Alors que",
          "Puisque"
        ],
        "a": 0
      },
      {
        "q": "Complete: \"Quoiqu'elle ___ jeune, elle a beaucoup d'expérience.\"",
        "o": [
          "est",
          "soit",
          "sera",
          "était"
        ],
        "a": 1
      },
      {
        "q": "Direct: \"Je viendrai demain.\" Reported: \"Il a dit qu'il ___ le lendemain.\"",
        "o": [
          "viendra",
          "viendrait",
          "vient",
          "est venu"
        ],
        "a": 1
      },
      {
        "q": "Direct: \"Où habites-tu?\" Reported: \"Il m'a demandé ___ j'habitais.\"",
        "o": [
          "que",
          "qu'est-ce que",
          "où",
          "si"
        ],
        "a": 2
      },
      {
        "q": "In formal register, which expression best means \"nevertheless\"?",
        "o": [
          "du coup",
          "n'empêche que",
          "néanmoins",
          "genre"
        ],
        "a": 2
      },
      {
        "q": "Which verb is the more formal equivalent of \"aider\"?",
        "o": [
          "filer un coup de main",
          "assister",
          "aider quelqu'un",
          "donner un coup de main"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Nous partirons à moins qu'il ne ___ .\"",
        "o": [
          "pleut",
          "pleuve",
          "pleuvra",
          "pleuvait"
        ],
        "a": 1
      },
      {
        "q": "Complete: \"Ces mesures ___ appliquées progressivement.\"",
        "o": [
          "seront",
          "sera",
          "serai",
          "étaient"
        ],
        "a": 0
      }
    ]
  }
};

