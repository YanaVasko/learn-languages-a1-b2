// ══════════════════════════════════════════════════════════════
// DATA
// ══════════════════════════════════════════════════════════════
const PLAN = {
  A1:[
    {week:1,title:'Greetings & Introductions',icon:'👋',topic:'greetings',focus:'Say hello, introduce yourself, basic courtesy'},
    {week:2,title:'Numbers, Time & Dates',icon:'🔢',topic:'numbers',focus:'Count, tell the time, days & months'},
    {week:3,title:'Food & Eating Out',icon:'🥐',topic:'food',focus:'Order food, read a menu, describe tastes'},
    {week:4,title:'Travel & Directions',icon:'🗺️',topic:'travel',focus:'Navigate, ask for help, buy tickets'},
    {week:5,title:'Family & People',icon:'👨‍👩‍👧',topic:'family',focus:'Describe your family, relationships'},
    {week:6,title:'Shopping & Money',icon:'🛍️',topic:'shopping',focus:'Shop, prices, clothes, sizes'},
    {week:7,title:'Home & Daily Life',icon:'🏠',topic:'home',focus:'Rooms, furniture, daily routine'},
    {week:8,title:'Health & Emergencies',icon:'🏥',topic:'health',focus:'Body, symptoms, ask for help'},
  ],
  A2:[
    {week:1,title:'Daily Routine',icon:'⏰',topic:'routine',focus:'Morning to night activities'},
    {week:2,title:'Work & Professions',icon:'💼',topic:'work',focus:'Jobs, workplace, skills'},
    {week:3,title:'Hobbies & Leisure',icon:'🎨',topic:'hobbies',focus:'Sports, arts, entertainment'},
    {week:4,title:'City & Services',icon:'🏙️',topic:'city',focus:'Banks, post office, services'},
    {week:5,title:'Weather & Nature',icon:'🌤️',topic:'weather',focus:'Seasons, forecast, environment'},
    {week:6,title:'Past Events',icon:'📅',topic:'past',focus:'Passé composé, telling stories'},
    {week:7,title:'Future Plans',icon:'🚀',topic:'future',focus:'Futur proche, making plans'},
    {week:8,title:'Feelings & Opinions',icon:'💬',topic:'opinions',focus:'Express views, agree/disagree'},
  ]
};

const VOCAB = {
  greetings:[
    {fr:'Bonjour',ph:'[bon-ZHOOR]',en:'Hello / Good morning',ex:'Bonjour! Comment allez-vous?'},
    {fr:'Bonsoir',ph:'[bon-SWAHR]',en:'Good evening',ex:'Bonsoir, madame.'},
    {fr:'Bonne nuit',ph:'[bun NWEE]',en:'Good night',ex:'Bonne nuit! À demain.'},
    {fr:'Au revoir',ph:'[oh ruh-VWAHR]',en:'Goodbye',ex:'Au revoir et merci!'},
    {fr:'Salut',ph:'[sa-LEW]',en:'Hi (informal)',ex:'Salut, ça va?'},
    {fr:'S\'il vous plaît',ph:'[seel voo PLEH]',en:'Please (formal)',ex:'Un café, s\'il vous plaît.'},
    {fr:'S\'il te plaît',ph:'[seel tuh PLEH]',en:'Please (informal)',ex:'Aide-moi, s\'il te plaît.'},
    {fr:'Merci',ph:'[mehr-SEE]',en:'Thank you',ex:'Merci beaucoup!'},
    {fr:'De rien',ph:'[duh RYEH]',en:'You\'re welcome',ex:'— Merci! — De rien.'},
    {fr:'Excusez-moi',ph:'[ex-kew-zay MWAH]',en:'Excuse me (formal)',ex:'Excusez-moi, où est la gare?'},
    {fr:'Pardon',ph:'[par-DOH]',en:'Sorry / Pardon',ex:'Pardon, je ne comprends pas.'},
    {fr:'Oui',ph:'[wee]',en:'Yes',ex:'Oui, j\'aime le français!'},
    {fr:'Non',ph:'[noh]',en:'No',ex:'Non, merci.'},
    {fr:'Comment vous appelez-vous?',ph:'[koh-mah voo za-play VOO]',en:'What is your name? (formal)',ex:'Bonjour, comment vous appelez-vous?'},
    {fr:'Je m\'appelle…',ph:'[zhuh ma-PELL]',en:'My name is…',ex:'Je m\'appelle Marie.'},
    {fr:'Enchanté(e)',ph:'[on-shahn-TAY]',en:'Nice to meet you',ex:'Enchanté! Je suis Paul.'},
    {fr:'Comment allez-vous?',ph:'[koh-mah ta-lay VOO]',en:'How are you? (formal)',ex:'Bonjour! Comment allez-vous?'},
    {fr:'Ça va?',ph:'[sa VA]',en:'How\'s it going? (informal)',ex:'Salut, ça va?'},
    {fr:'Ça va bien, merci.',ph:'[sa va BYEH]',en:'I\'m fine, thank you.',ex:'Ça va bien, merci.'},
    {fr:'Parlez-vous anglais?',ph:'[par-lay voo on-GLEH]',en:'Do you speak English?',ex:'Parlez-vous anglais, s\'il vous plaît?'},
    {fr:'Je ne comprends pas.',ph:'[zhuh nuh kohm-PROH pa]',en:'I don\'t understand.',ex:'Je suis désolé, je ne comprends pas.'},
    {fr:'Pouvez-vous répéter?',ph:'[poo-vay voo ray-pay-TAY]',en:'Can you repeat that?',ex:'Pouvez-vous répéter, s\'il vous plaît?'},
  ],
  numbers:[
    {fr:'zéro',ph:'[ZAY-ro]',en:'0',ex:'Zéro faute — parfait!'},
    {fr:'un / une',ph:'[uh / ewn]',en:'1',ex:'Un café, s\'il vous plaît.'},
    {fr:'deux',ph:'[duh]',en:'2',ex:'Deux billets, s\'il vous plaît.'},
    {fr:'trois',ph:'[twah]',en:'3',ex:'Trois personnes.'},
    {fr:'quatre',ph:'[KAT-ruh]',en:'4',ex:'Quatre heures.'},
    {fr:'cinq',ph:'[sank]',en:'5',ex:'Cinq euros.'},
    {fr:'six',ph:'[sees]',en:'6',ex:'Six enfants.'},
    {fr:'sept',ph:'[set]',en:'7',ex:'Sept jours.'},
    {fr:'huit',ph:'[weet]',en:'8',ex:'Huit heures du matin.'},
    {fr:'neuf',ph:'[nuhf]',en:'9',ex:'Neuf euros.'},
    {fr:'dix',ph:'[dees]',en:'10',ex:'Dix minutes.'},
    {fr:'vingt',ph:'[vah]',en:'20',ex:'Vingt ans.'},
    {fr:'trente',ph:'[tront]',en:'30',ex:'Trente euros.'},
    {fr:'cent',ph:'[sah]',en:'100',ex:'Cent euros.'},
    {fr:'Quelle heure est-il?',ph:'[kell uhr ay TEEL]',en:'What time is it?',ex:'Quelle heure est-il, s\'il vous plaît?'},
    {fr:'Il est… heures.',ph:'[eel ay… uhr]',en:'It is… o\'clock.',ex:'Il est trois heures.'},
    {fr:'le matin',ph:'[luh ma-TAH]',en:'morning',ex:'Je travaille le matin.'},
    {fr:'l\'après-midi',ph:'[la-preh mee-DEE]',en:'afternoon',ex:'Rendez-vous l\'après-midi.'},
    {fr:'le soir',ph:'[luh SWAHR]',en:'evening',ex:'On dîne le soir.'},
    {fr:'aujourd\'hui',ph:'[oh-zhoor-DWEE]',en:'today',ex:'Aujourd\'hui il fait beau.'},
    {fr:'demain',ph:'[duh-MAH]',en:'tomorrow',ex:'À demain!'},
    {fr:'hier',ph:'[ee-EHR]',en:'yesterday',ex:'Hier, j\'ai mangé une crêpe.'},
    {fr:'Combien ça coûte?',ph:'[kohm-byeh sa KOOT]',en:'How much does it cost?',ex:'Excusez-moi, combien ça coûte?'},
  ],
  food:[
    {fr:'une boulangerie',ph:'[ewn boo-lan-zhuh-REE]',en:'a bakery',ex:'Il y a une boulangerie près d\'ici.'},
    {fr:'un café',ph:'[uh ka-FAY]',en:'a coffee / café',ex:'Un café, s\'il vous plaît.'},
    {fr:'un croissant',ph:'[uh kwah-SAH]',en:'a croissant',ex:'Je voudrais un croissant.'},
    {fr:'du pain',ph:'[dew PAH]',en:'bread',ex:'Une baguette de pain.'},
    {fr:'de l\'eau',ph:'[duh LOH]',en:'water',ex:'De l\'eau, s\'il vous plaît.'},
    {fr:'du vin',ph:'[dew VAH]',en:'wine',ex:'Un verre de vin rouge.'},
    {fr:'une bière',ph:'[ewn BYEHR]',en:'a beer',ex:'Une bière pression, s\'il vous plaît.'},
    {fr:'le menu',ph:'[luh muh-NEW]',en:'the menu',ex:'Le menu, s\'il vous plaît.'},
    {fr:'Je voudrais…',ph:'[zhuh voo-DREH]',en:'I would like…',ex:'Je voudrais une salade.'},
    {fr:'C\'est délicieux!',ph:'[say day-lee-SYUH]',en:'It\'s delicious!',ex:'Mmm, c\'est délicieux!'},
    {fr:'L\'addition, s\'il vous plaît.',ph:'[la-dee-SYOH]',en:'The bill, please.',ex:'L\'addition, s\'il vous plaît!'},
    {fr:'une table pour deux',ph:'[ewn TAB-luh poor DUH]',en:'a table for two',ex:'Une table pour deux, s\'il vous plaît.'},
    {fr:'le petit-déjeuner',ph:'[puh-tee day-zhuh-NAY]',en:'breakfast',ex:'Le petit-déjeuner est à huit heures.'},
    {fr:'le déjeuner',ph:'[day-zhuh-NAY]',en:'lunch',ex:'On se retrouve pour le déjeuner?'},
    {fr:'le dîner',ph:'[dee-NAY]',en:'dinner',ex:'Le dîner est servi à vingt heures.'},
    {fr:'chaud / froid',ph:'[shoh / fwah]',en:'hot / cold',ex:'Le café est chaud.'},
    {fr:'sucré / salé',ph:'[sew-KRAY / sa-LAY]',en:'sweet / savoury',ex:'Je préfère le sucré.'},
    {fr:'végétarien(ne)',ph:'[vay-zhay-ta-RYEH]',en:'vegetarian',ex:'Je suis végétarienne.'},
    {fr:'sans gluten',ph:'[sah GLOO-teh]',en:'gluten-free',ex:'Avez-vous des plats sans gluten?'},
    {fr:'Bon appétit!',ph:'[boh na-pay-TEE]',en:'Enjoy your meal!',ex:'Bon appétit, tout le monde!'},
    {fr:'le fromage',ph:'[luh froh-MAZH]',en:'cheese',ex:'Du fromage, s\'il vous plaît.'},
    {fr:'la viande',ph:'[la VYAHND]',en:'meat',ex:'Je mange de la viande.'},
    {fr:'les légumes',ph:'[lay lay-GEWM]',en:'vegetables',ex:'Des légumes frais, s\'il vous plaît.'},
  ],
  travel:[
    {fr:'Où est…?',ph:'[oo AY]',en:'Where is…?',ex:'Où est la gare, s\'il vous plaît?'},
    {fr:'la gare',ph:'[la GAR]',en:'the train station',ex:'La gare est à cinq minutes.'},
    {fr:'l\'aéroport',ph:'[lay-roh-POR]',en:'the airport',ex:'Comment aller à l\'aéroport?'},
    {fr:'l\'hôtel',ph:'[lo-TELL]',en:'the hotel',ex:'Je cherche un hôtel.'},
    {fr:'le métro',ph:'[luh may-TROH]',en:'the metro',ex:'Le métro est par là.'},
    {fr:'le bus',ph:'[luh BEWS]',en:'the bus',ex:'Quel bus pour le centre-ville?'},
    {fr:'un billet',ph:'[uh bee-YEH]',en:'a ticket',ex:'Un billet aller-retour, s\'il vous plaît.'},
    {fr:'à gauche',ph:'[a GOHSH]',en:'to the left',ex:'Tournez à gauche.'},
    {fr:'à droite',ph:'[a DRWAHT]',en:'to the right',ex:'Prenez à droite.'},
    {fr:'tout droit',ph:'[too DRWAH]',en:'straight ahead',ex:'Continuez tout droit.'},
    {fr:'près d\'ici',ph:'[preh dee-SEE]',en:'near here',ex:'Est-ce que c\'est près d\'ici?'},
    {fr:'loin d\'ici',ph:'[lwah dee-SEE]',en:'far from here',ex:'C\'est loin d\'ici?'},
    {fr:'Je suis perdu(e).',ph:'[zhuh swee pehr-DEW]',en:'I am lost.',ex:'Excusez-moi, je suis perdu.'},
    {fr:'une chambre',ph:'[ewn SHAHM-bruh]',en:'a room',ex:'Je voudrais une chambre pour deux nuits.'},
    {fr:'le passeport',ph:'[luh pas-POR]',en:'the passport',ex:'Voici mon passeport.'},
    {fr:'Avez-vous…?',ph:'[a-vay voo]',en:'Do you have…?',ex:'Avez-vous une chambre libre?'},
    {fr:'la sortie',ph:'[la sor-TEE]',en:'the exit',ex:'Où est la sortie?'},
    {fr:'le centre-ville',ph:'[sahn-truh VEEL]',en:'city centre',ex:'Comment aller au centre-ville?'},
    {fr:'Aidez-moi.',ph:'[ay-day MWAH]',en:'Help me.',ex:'Aidez-moi, s\'il vous plaît!'},
    {fr:'C\'est combien?',ph:'[say kohm-BYEH]',en:'How much is it?',ex:'C\'est combien, ce billet?'},
  ],
  family:[
    {fr:'la famille',ph:'[la fa-MEE]',en:'the family',ex:'J\'aime ma famille.'},
    {fr:'la mère',ph:'[la MEHR]',en:'the mother',ex:'Ma mère s\'appelle Anne.'},
    {fr:'le père',ph:'[luh PEHR]',en:'the father',ex:'Mon père est médecin.'},
    {fr:'la sœur',ph:'[la SUHR]',en:'the sister',ex:'J\'ai une sœur.'},
    {fr:'le frère',ph:'[luh FREHR]',en:'the brother',ex:'Mon frère a vingt ans.'},
    {fr:'les parents',ph:'[lay pa-RAH]',en:'the parents',ex:'Mes parents habitent à Paris.'},
    {fr:'les enfants',ph:'[lay zon-FAH]',en:'the children',ex:'J\'ai deux enfants.'},
    {fr:'le fils',ph:'[luh FEES]',en:'the son',ex:'Mon fils s\'appelle Thomas.'},
    {fr:'la fille',ph:'[la FEE]',en:'the daughter',ex:'Ma fille a cinq ans.'},
    {fr:'le mari',ph:'[luh ma-REE]',en:'the husband',ex:'Mon mari travaille à Lyon.'},
    {fr:'la femme',ph:'[la FAM]',en:'the wife / woman',ex:'Ma femme est professeure.'},
    {fr:'les grands-parents',ph:'[lay grahn-pa-RAH]',en:'the grandparents',ex:'Mes grands-parents sont à la retraite.'},
    {fr:'le grand-père',ph:'[luh grahn-PEHR]',en:'the grandfather',ex:'Mon grand-père a soixante ans.'},
    {fr:'la grand-mère',ph:'[la grahn-MEHR]',en:'the grandmother',ex:'Ma grand-mère fait de bons gâteaux.'},
    {fr:'un ami / une amie',ph:'[uh na-MEE / ewn a-MEE]',en:'a friend',ex:'C\'est mon meilleur ami.'},
    {fr:'célibataire',ph:'[say-lee-ba-TEHR]',en:'single',ex:'Je suis célibataire.'},
    {fr:'marié(e)',ph:'[ma-ree-AY]',en:'married',ex:'Elle est mariée depuis deux ans.'},
    {fr:'J\'ai … ans.',ph:'[zhay … ah]',en:'I am … years old.',ex:'J\'ai vingt-cinq ans.'},
    {fr:'Quel âge avez-vous?',ph:'[kell azh a-vay VOO]',en:'How old are you?',ex:'Quel âge avez-vous?'},
    {fr:'Il/Elle s\'appelle…',ph:'[eel/ell sa-PELL]',en:'His/Her name is…',ex:'Il s\'appelle Pierre.'},
  ],
  shopping:[
    {fr:'combien coûte…?',ph:'[kohm-BYEH koot]',en:'how much does… cost?',ex:'Combien coûte cette robe?'},
    {fr:'C\'est trop cher.',ph:'[say troh SHEHR]',en:'It\'s too expensive.',ex:'C\'est trop cher pour moi.'},
    {fr:'Je cherche…',ph:'[zhuh SHEHRSH]',en:'I\'m looking for…',ex:'Je cherche une veste bleue.'},
    {fr:'Avez-vous une taille…?',ph:'[a-vay voo ewn TI]',en:'Do you have a size…?',ex:'Avez-vous une taille M?'},
    {fr:'Je voudrais essayer.',ph:'[zhuh voo-DREH ay-say-YAY]',en:'I\'d like to try it on.',ex:'Je voudrais essayer ce pantalon.'},
    {fr:'Où sont les cabines?',ph:'[oo soh lay ka-BEEN]',en:'Where are the changing rooms?',ex:'Où sont les cabines, s\'il vous plaît?'},
    {fr:'Je le prends.',ph:'[zhuh luh PRAHN]',en:'I\'ll take it.',ex:'C\'est parfait, je le prends.'},
    {fr:'Vous acceptez la carte?',ph:'[voo ak-sep-tay la KART]',en:'Do you accept card?',ex:'Vous acceptez la carte bancaire?'},
    {fr:'le marché',ph:'[luh mar-SHAY]',en:'the market',ex:'Je vais au marché le dimanche.'},
    {fr:'le supermarché',ph:'[luh sew-pehr-mar-SHAY]',en:'the supermarket',ex:'Je fais mes courses au supermarché.'},
    {fr:'la caisse',ph:'[la KESS]',en:'the checkout / till',ex:'La caisse est par là.'},
    {fr:'un reçu',ph:'[uh ruh-SEW]',en:'a receipt',ex:'Puis-je avoir un reçu?'},
    {fr:'les soldes',ph:'[lay SOLD]',en:'the sales',ex:'Les soldes commencent demain.'},
    {fr:'une promotion',ph:'[ewn pro-mo-SYOH]',en:'a special offer',ex:'Il y a une promotion sur le café.'},
    {fr:'rouge / bleu / vert',ph:'[roozh / bluh / vehr]',en:'red / blue / green',ex:'Je préfère le rouge.'},
    {fr:'grand / petit',ph:'[grahn / puh-TEE]',en:'large / small',ex:'Avez-vous ce modèle en grand?'},
    {fr:'cher / pas cher',ph:'[shehr / pa SHEHR]',en:'expensive / cheap',ex:'C\'est pas cher!'},
    {fr:'une boutique',ph:'[ewn boo-TEEK]',en:'a shop / boutique',ex:'Il y a une belle boutique en centre-ville.'},
    {fr:'payer',ph:'[pay-YAY]',en:'to pay',ex:'Je voudrais payer par carte.'},
    {fr:'la monnaie',ph:'[la mo-NEH]',en:'change / coins',ex:'Vous avez la monnaie?'},
  ],
  home:[
    {fr:'la maison',ph:'[la meh-ZOH]',en:'the house',ex:'J\'habite dans une maison.'},
    {fr:'l\'appartement',ph:'[la-par-tuh-MAH]',en:'the apartment',ex:'J\'ai un appartement en ville.'},
    {fr:'la chambre',ph:'[la SHAHM-bruh]',en:'the bedroom',ex:'Ma chambre est grande.'},
    {fr:'la cuisine',ph:'[la kwee-ZEEN]',en:'the kitchen',ex:'La cuisine est moderne.'},
    {fr:'le salon',ph:'[luh sa-LOH]',en:'the living room',ex:'On regarde la télé dans le salon.'},
    {fr:'la salle de bains',ph:'[la sal duh BAH]',en:'the bathroom',ex:'La salle de bains est à gauche.'},
    {fr:'les toilettes',ph:'[lay twa-LET]',en:'the toilet',ex:'Où sont les toilettes?'},
    {fr:'la porte',ph:'[la PORT]',en:'the door',ex:'Fermez la porte, s\'il vous plaît.'},
    {fr:'la fenêtre',ph:'[la fuh-NEH-truh]',en:'the window',ex:'Ouvrez la fenêtre!'},
    {fr:'le lit',ph:'[luh LEE]',en:'the bed',ex:'Le lit est très confortable.'},
    {fr:'la table',ph:'[la TAB-luh]',en:'the table',ex:'La table est dans la cuisine.'},
    {fr:'la chaise',ph:'[la SHEZ]',en:'the chair',ex:'Asseyez-vous sur la chaise.'},
    {fr:'se lever',ph:'[suh luh-VAY]',en:'to get up',ex:'Je me lève à sept heures.'},
    {fr:'se coucher',ph:'[suh koo-SHAY]',en:'to go to bed',ex:'Je me couche à vingt-deux heures.'},
    {fr:'le matin',ph:'[luh ma-TAH]',en:'morning',ex:'Le matin, je prends le café.'},
    {fr:'habiter',ph:'[a-bee-TAY]',en:'to live (somewhere)',ex:'J\'habite à Londres.'},
    {fr:'près de',ph:'[preh duh]',en:'near / close to',ex:'J\'habite près du centre.'},
    {fr:'loin de',ph:'[lwah duh]',en:'far from',ex:'C\'est loin de la gare?'},
    {fr:'au rez-de-chaussée',ph:'[oh ray duh shoh-SAY]',en:'on the ground floor',ex:'L\'appartement est au rez-de-chaussée.'},
    {fr:'au premier étage',ph:'[oh pruh-MYAY ay-TAZH]',en:'on the first floor',ex:'Je suis au premier étage.'},
  ],
  health:[
    {fr:'J\'ai mal à…',ph:'[zhay mal a]',en:'I have pain in / My … hurts',ex:'J\'ai mal à la tête.'},
    {fr:'la tête',ph:'[la TET]',en:'the head',ex:'J\'ai mal à la tête.'},
    {fr:'le dos',ph:'[luh DOH]',en:'the back',ex:'J\'ai mal au dos.'},
    {fr:'l\'estomac',ph:'[les-to-MA]',en:'the stomach',ex:'J\'ai mal à l\'estomac.'},
    {fr:'la gorge',ph:'[la GORZH]',en:'the throat',ex:'J\'ai mal à la gorge.'},
    {fr:'Je suis malade.',ph:'[zhuh swee ma-LAD]',en:'I am ill.',ex:'Je suis malade depuis deux jours.'},
    {fr:'de la fièvre',ph:'[duh la FYEH-vruh]',en:'a fever',ex:'J\'ai de la fièvre.'},
    {fr:'le médecin',ph:'[luh mayd-SAN]',en:'the doctor',ex:'Je dois voir le médecin.'},
    {fr:'la pharmacie',ph:'[la far-ma-SEE]',en:'the pharmacy',ex:'Où est la pharmacie?'},
    {fr:'un médicament',ph:'[uh may-dee-ka-MAH]',en:'a medicine',ex:'J\'ai besoin d\'un médicament.'},
    {fr:'Appelez une ambulance!',ph:'[a-play ewn ahm-bew-LAHS]',en:'Call an ambulance!',ex:'Appelez une ambulance, vite!'},
    {fr:'Appelez la police!',ph:'[a-play la po-LEES]',en:'Call the police!',ex:'Appelez la police, s\'il vous plaît!'},
    {fr:'Je suis allergique à…',ph:'[zhuh swee za-lehr-ZHEEK a]',en:'I\'m allergic to…',ex:'Je suis allergique aux noix.'},
    {fr:'Ça fait mal.',ph:'[sa fay MAL]',en:'It hurts.',ex:'Ça fait mal ici.'},
    {fr:'l\'hôpital',ph:'[lo-pee-TAL]',en:'the hospital',ex:'Il faut aller à l\'hôpital.'},
    {fr:'au secours!',ph:'[oh suh-KOOR]',en:'Help!',ex:'Au secours! Quelqu\'un est blessé!'},
    {fr:'fatigué(e)',ph:'[fa-tee-GAY]',en:'tired',ex:'Je suis très fatigué.'},
    {fr:'Je me sens bien.',ph:'[zhuh muh sah BYEH]',en:'I feel well.',ex:'Je me sens bien, merci.'},
    {fr:'une ordonnance',ph:'[ewn or-do-NAHS]',en:'a prescription',ex:'Avez-vous une ordonnance?'},
    {fr:'les urgences',ph:'[lay ewR-ZHAHS]',en:'emergency room',ex:'Les urgences sont à droite.'},
  ],
};

const FIB = {
  greetings:[
    {s:'_____, je m\'appelle Sophie.',b:'Bonjour',h:'"Hello"'},
    {s:'Merci beaucoup ! — De _____.',b:'rien',h:'"You\'re welcome"'},
    {s:'Comment vous _____-vous?',b:'appelez',h:'"What is your name?"'},
    {s:'Enchanté! Je _____ Paul.',b:'suis',h:'"I am"'},
    {s:'_____ vous plaît, un café.',b:'S\'il',h:'"Please"'},
    {s:'Ça _____ bien, merci.',b:'va',h:'"It\'s going well"'},
    {s:'Je ne _____ pas.',b:'comprends',h:'"I don\'t understand"'},
    {s:'Pouvez-vous _____?',b:'répéter',h:'"Can you repeat?"'},
  ],
  numbers:[
    {s:'Il est _____ heures du matin.',b:'dix',h:'"ten"'},
    {s:'Combien ça _____?',b:'coûte',h:'"How much does it cost?"'},
    {s:'_____ est mon anniversaire.',b:'Aujourd\'hui',h:'"Today"'},
    {s:'À _____ !',b:'demain',h:'"Until tomorrow"'},
    {s:'Il est _____ heures et demie.',b:'trois',h:'any number fits, e.g. "three"'},
    {s:'Le rendez-vous est lundi _____ .',b:'matin',h:'"morning"'},
  ],
  food:[
    {s:'Je _____ une salade, s\'il vous plaît.',b:'voudrais',h:'"I would like"'},
    {s:'C\'est _____! Très bon!',b:'délicieux',h:'"delicious"'},
    {s:'L\'_____, s\'il vous plaît.',b:'addition',h:'"The bill"'},
    {s:'Un café et un _____, s\'il vous plaît.',b:'croissant',h:'"croissant"'},
    {s:'De l\'_____, s\'il vous plaît.',b:'eau',h:'"water"'},
    {s:'Je suis _____.',b:'végétarien',h:'"vegetarian"'},
    {s:'Le _____ est chaud.',b:'café',h:'"coffee"'},
  ],
  travel:[
    {s:'Où est la _____, s\'il vous plaît?',b:'gare',h:'"train station"'},
    {s:'Tournez à _____ puis tout droit.',b:'gauche',h:'"left"'},
    {s:'Je suis _____, pouvez-vous m\'aider?',b:'perdu',h:'"lost"'},
    {s:'Continuez tout _____.',b:'droit',h:'"straight ahead"'},
    {s:'Un billet aller-_____, s\'il vous plaît.',b:'retour',h:'"return"'},
    {s:'Mon _____ est dans mon sac.',b:'passeport',h:'"passport"'},
  ],
  family:[
    {s:'J\'ai une sœur et un _____.',b:'frère',h:'"brother"'},
    {s:'Mes _____ habitent à Paris.',b:'parents',h:'"parents"'},
    {s:'J\'ai vingt-cinq _____.',b:'ans',h:'"years old"'},
    {s:'Elle est _____ depuis deux ans.',b:'mariée',h:'"married"'},
    {s:'Mon père est _____.',b:'médecin',h:'any profession e.g. "doctor"'},
  ],
  shopping:[
    {s:'Combien _____ cette robe?',b:'coûte',h:'"costs"'},
    {s:'Je _____ une veste bleue.',b:'cherche',h:'"I\'m looking for"'},
    {s:'C\'est trop _____.',b:'cher',h:'"expensive"'},
    {s:'Vous acceptez la _____?',b:'carte',h:'"card"'},
    {s:'Je voudrais _____ ce pantalon.',b:'essayer',h:'"to try on"'},
  ],
  home:[
    {s:'Je me _____ à sept heures.',b:'lève',h:'"get up"'},
    {s:'La _____ est dans la cuisine.',b:'table',h:'"table"'},
    {s:'J\'_____ à Londres.',b:'habite',h:'"I live"'},
    {s:'Je suis au premier _____.',b:'étage',h:'"floor"'},
    {s:'Fermez la _____, s\'il vous plaît.',b:'porte',h:'"door"'},
  ],
  health:[
    {s:'J\'ai mal à la _____.',b:'tête',h:'"head"'},
    {s:'Je suis _____.',b:'malade',h:'"ill"'},
    {s:'Où est la _____?',b:'pharmacie',h:'"pharmacy"'},
    {s:'Appelez une _____!',b:'ambulance',h:'"ambulance"'},
    {s:'J\'ai de la _____.',b:'fièvre',h:'"fever"'},
  ],
};

const READINGS = {
  greetings:{title:'Au café',text:'Marie entre dans un café. Elle dit « Bonjour ! » au serveur. Le serveur répond « Bonjour, madame. Comment allez-vous ? » Marie dit « Ça va bien, merci. » Elle commande un café et un croissant. Ils discutent un peu. Le serveur dit « De rien, au revoir ! »',qs:[{q:'Where is Marie?',o:['At home','At a café','At the station','At the market'],a:1},{q:'What does she order?',o:['Tea and a sandwich','Coffee and a croissant','Water and bread','Wine'],a:1},{q:'How does she say "thank you"?',o:['Bonjour','De rien','Merci beaucoup','Au revoir'],a:2}]},
  numbers:{title:'Les courses',text:'Lundi matin, Anna va au marché. Elle achète trois pommes pour deux euros et une baguette pour un euro. Elle demande « Quelle heure est-il ? » Le marchand dit « Il est dix heures. » Anna rentre chez elle pour le déjeuner à midi.',qs:[{q:'What day does Anna go to the market?',o:['Sunday','Monday','Tuesday','Wednesday'],a:1},{q:'How much do apples cost?',o:['One euro','Two euros','Three euros','Five euros'],a:1},{q:'What time does the vendor say it is?',o:['Eight o\'clock','Nine o\'clock','Ten o\'clock','Eleven o\'clock'],a:2}]},
  food:{title:'Au restaurant',text:'Sophie et Paul vont au restaurant. Le serveur dit « Bonsoir ! Une table pour deux ? » Sophie dit « Oui, s\'il vous plaît. » Paul choisit une salade et du vin rouge. Sophie choisit du poulet et de l\'eau. À la fin, Sophie dit « L\'addition, s\'il vous plaît. »',qs:[{q:'How many people?',o:['One','Two','Three','Four'],a:1},{q:'What does Paul drink?',o:['Water','Beer','Red wine','Coffee'],a:2},{q:'How do you ask for the bill?',o:['Bonjour','Merci','L\'addition, s\'il vous plaît','Au revoir'],a:2}]},
  travel:{title:'À la gare',text:'Thomas arrive à Paris. Il cherche la gare. Il demande : « Où est la gare ? » Une dame répond : « Allez tout droit, puis tournez à gauche. C\'est à cinq minutes. » Thomas trouve la gare et achète un billet. Il est content !',qs:[{q:'What is Thomas looking for?',o:['A hotel','The airport','The train station','A café'],a:2},{q:'Which direction first?',o:['Turn left','Turn right','Go straight','Go back'],a:2},{q:'How far is the station?',o:['2 min','10 min','5 min','1 min'],a:2}]},
  family:{title:'Ma famille',text:'Je m\'appelle Lucas. J\'ai une grande famille. Mon père s\'appelle Henri et ma mère s\'appelle Claire. J\'ai deux sœurs et un frère. Mes grands-parents habitent à Lyon. Nous nous réunissons souvent le dimanche.',qs:[{q:'How many siblings does Lucas have?',o:['Two','Three','Four','One'],a:1},{q:'Where do the grandparents live?',o:['Paris','Lyon','Bordeaux','Marseille'],a:1},{q:'When does the family meet?',o:['Saturday','Sunday','Monday','Friday'],a:1}]},
  shopping:{title:'Au magasin',text:'Claire cherche une robe pour une fête. Elle entre dans une boutique. La vendeuse dit : « Bonjour, je peux vous aider ? » Claire répond : « Je cherche une robe rouge. » La vendeuse lui montre plusieurs robes. Claire essaie la robe et dit : « C\'est parfait, je la prends ! »',qs:[{q:'What is Claire looking for?',o:['A skirt','A dress','A jacket','Shoes'],a:1},{q:'What colour?',o:['Blue','Green','Red','White'],a:2},{q:'What does Claire say when she decides?',o:['C\'est trop cher','De rien','Je la prends','Au revoir'],a:2}]},
  home:{title:'Mon appartement',text:'J\'habite dans un appartement au deuxième étage. Il y a deux chambres, un salon, une cuisine et une salle de bains. Je me lève à sept heures du matin et je prends mon petit-déjeuner dans la cuisine. Le soir, je regarde la télévision dans le salon.',qs:[{q:'Which floor is the apartment on?',o:['Ground','First','Second','Third'],a:2},{q:'Where does the person have breakfast?',o:['Living room','Bedroom','Kitchen','Bathroom'],a:2},{q:'What time do they get up?',o:['6am','7am','8am','9am'],a:1}]},
  health:{title:'Chez le médecin',text:'Pierre n\'est pas bien. Il a mal à la gorge et de la fièvre. Il va chez le médecin. Le médecin dit : « Ouvrez la bouche. » Puis il donne une ordonnance à Pierre. « Allez à la pharmacie et prenez ce médicament. Reposez-vous. »',qs:[{q:'What symptoms does Pierre have?',o:['Headache and cold','Sore throat and fever','Back pain','Stomachache'],a:1},{q:'What does the doctor give him?',o:['A ticket','A receipt','A prescription','A bill'],a:2},{q:'Where must Pierre go next?',o:['The hospital','The supermarket','The pharmacy','Home only'],a:2}]},
};

// ── GRAMMAR DATA ──────────────────────────────────────────────
const GRAMMAR = {
  A1:[
    {id:'articles',title:'Articles: le, la, les, un, une, des',content:`
<p>French nouns have <strong>grammatical gender</strong> (masculine or feminine) and number. Articles must match.</p>
<table><tr><th></th><th>Definite (the)</th><th>Indefinite (a/an)</th></tr>
<tr><td>Masc. sing.</td><td>le / l'</td><td>un</td></tr>
<tr><td>Fem. sing.</td><td>la / l'</td><td>une</td></tr>
<tr><td>Plural</td><td>les</td><td>des</td></tr></table>
<div class="example-box">le café ☕ · la table 🪑 · l'eau 💧 · les enfants 👧<br>un homme · une femme · des amis</div>
<div class="note">⚠️ Use <strong>l'</strong> before any noun starting with a vowel or silent h: l'ami, l'hôtel</div>`,
    quiz:[
      {q:'Choose: "___ café est chaud."',o:['Le','La','Les','Une'],a:0},
      {q:'Choose: "___ table est grande."',o:['Le','La','Un','Des'],a:1},
      {q:'Choose: "J\'ai ___ ami."',o:['le','la','un','des'],a:2},
      {q:'Choose: "___ enfants jouent."',o:['Le','La','Les','Un'],a:2},
      {q:'Choose: "Je bois ___ eau."',o:['le','la','l\'','un'],a:2},
    ]},
    {id:'pronouns',title:'Subject Pronouns',content:`
<p>French has 8 subject pronouns. <strong>vous</strong> is both plural "you" and the formal/polite "you".</p>
<table><tr><th>French</th><th>English</th></tr>
<tr><td>je</td><td>I</td></tr>
<tr><td>tu</td><td>you (informal)</td></tr>
<tr><td>il / elle / on</td><td>he / she / one/we (informal)</td></tr>
<tr><td>nous</td><td>we</td></tr>
<tr><td>vous</td><td>you (plural or formal)</td></tr>
<tr><td>ils / elles</td><td>they (masc/mixed / fem)</td></tr></table>
<div class="example-box">Je suis étudiant. · Tu parles bien! · Il est médecin. · Nous habitons à Paris.</div>
<div class="note">⚠️ Use <strong>tu</strong> with friends/family. Use <strong>vous</strong> with strangers, bosses, older people.</div>`,
    quiz:[
      {q:'"___ suis français."',o:['Tu','Je','Il','Nous'],a:1},
      {q:'"___ parles bien français!"',o:['Je','Tu','Vous','Ils'],a:1},
      {q:'Formal "you" in French:',o:['tu','je','vous','ils'],a:2},
      {q:'"___ habitons à Paris." (we)',o:['Vous','Ils','Nous','On'],a:2},
      {q:'"___ sont étudiants." (they, mixed group)',o:['Elles','Ils','Nous','Vous'],a:1},
    ]},
    {id:'etre',title:'Verb être (to be)',content:`
<p><strong>Être</strong> is one of the most important verbs. It is irregular — memorise it!</p>
<table><tr><th>Pronoun</th><th>être</th><th>Meaning</th></tr>
<tr><td>je</td><td>suis</td><td>I am</td></tr>
<tr><td>tu</td><td>es</td><td>you are</td></tr>
<tr><td>il/elle</td><td>est</td><td>he/she is</td></tr>
<tr><td>nous</td><td>sommes</td><td>we are</td></tr>
<tr><td>vous</td><td>êtes</td><td>you are</td></tr>
<tr><td>ils/elles</td><td>sont</td><td>they are</td></tr></table>
<div class="example-box">Je suis professeur. · Elle est belle. · Nous sommes fatigués. · Ils sont à Paris.</div>`,
    quiz:[
      {q:'"Je ___ français."',o:['es','est','suis','sommes'],a:2},
      {q:'"Elle ___ médecin."',o:['suis','es','est','sont'],a:2},
      {q:'"Nous ___ fatigués."',o:['êtes','sommes','sont','suis'],a:1},
      {q:'"Vous ___ prêts?"',o:['sont','sommes','êtes','est'],a:2},
      {q:'"Ils ___ à Paris."',o:['est','sommes','sont','êtes'],a:2},
    ]},
    {id:'avoir',title:'Verb avoir (to have)',content:`
<p><strong>Avoir</strong> means "to have" and is also used to form past tenses. Irregular!</p>
<table><tr><th>Pronoun</th><th>avoir</th><th>Meaning</th></tr>
<tr><td>je</td><td>ai</td><td>I have</td></tr>
<tr><td>tu</td><td>as</td><td>you have</td></tr>
<tr><td>il/elle</td><td>a</td><td>he/she has</td></tr>
<tr><td>nous</td><td>avons</td><td>we have</td></tr>
<tr><td>vous</td><td>avez</td><td>you have</td></tr>
<tr><td>ils/elles</td><td>ont</td><td>they have</td></tr></table>
<div class="example-box">J\'ai un chien. · Tu as une sœur? · Il a vingt ans. · Nous avons faim.</div>
<div class="note">⚠️ Age uses avoir: "J'ai vingt ans" (I am twenty = I have twenty years)</div>`,
    quiz:[
      {q:'"J\'___ un chien."',o:['es','ai','a','avons'],a:1},
      {q:'"Elle ___ vingt ans."',o:['ai','as','a','ont'],a:2},
      {q:'"Nous ___ faim."',o:['avez','ont','avons','a'],a:2},
      {q:'"Ils ___ deux enfants."',o:['ont','avons','a','ai'],a:0},
      {q:'"Tu ___ une voiture?"',o:['ai','as','a','avez'],a:1},
    ]},
    {id:'er_verbs',title:'Regular -ER Verbs',content:`
<p>Most French verbs end in <strong>-er</strong>. Remove -er and add these endings:</p>
<table><tr><th>Pronoun</th><th>Ending</th><th>parler (to speak)</th></tr>
<tr><td>je</td><td>-e</td><td>je parle</td></tr>
<tr><td>tu</td><td>-es</td><td>tu parles</td></tr>
<tr><td>il/elle</td><td>-e</td><td>il parle</td></tr>
<tr><td>nous</td><td>-ons</td><td>nous parlons</td></tr>
<tr><td>vous</td><td>-ez</td><td>vous parlez</td></tr>
<tr><td>ils/elles</td><td>-ent</td><td>ils parlent</td></tr></table>
<div class="example-box">Common -ER verbs: parler (speak) · habiter (live) · manger (eat) · aimer (like/love) · travailler (work) · écouter (listen)</div>`,
    quiz:[
      {q:'"Tu _____ bien français." (parler)',o:['parle','parles','parlons','parlez'],a:1},
      {q:'"Nous _____ à Paris." (habiter)',o:['habite','habites','habitons','habitez'],a:2},
      {q:'"Elle _____ le chocolat." (aimer)',o:['aimes','aimez','aime','aimons'],a:2},
      {q:'"Ils _____ dans un bureau." (travailler)',o:['travaille','travaillent','travaillons','travaillez'],a:1},
      {q:'"Vous _____ beaucoup." (manger)',o:['mange','mangez','mangeons','manges'],a:1},
    ]},
    {id:'negation',title:'Negation: ne… pas',content:`
<p>To make a sentence negative, place <strong>ne</strong> before the verb and <strong>pas</strong> after it.</p>
<table><tr><th>Positive</th><th>Negative</th></tr>
<tr><td>Je parle français.</td><td>Je <strong>ne</strong> parle <strong>pas</strong> français.</td></tr>
<tr><td>Il est médecin.</td><td>Il <strong>n\'</strong>est <strong>pas</strong> médecin.</td></tr>
<tr><td>Nous avons un chien.</td><td>Nous <strong>n\'</strong>avons <strong>pas</strong> de chien.</td></tr></table>
<div class="example-box">Je ne comprends pas. · Il n'est pas là. · Elle ne mange pas de viande.</div>
<div class="note">⚠️ <strong>ne</strong> becomes <strong>n'</strong> before a vowel or h: n'est pas, n'habite pas</div>`,
    quiz:[
      {q:'Negative of "Je parle français":',o:['Je pas parle français','Je ne parle pas français','Je parle ne pas français','Ne je parle français'],a:1},
      {q:'Negative of "Il est là":',o:['Il est ne pas là','Il n\'est pas là','Il pas est là','Ne il est là'],a:1},
      {q:'Where does "pas" go?',o:['Before the verb','After the subject','After the verb','At the end'],a:2},
      {q:'"Je ___ comprends ___."',o:['pas/ne','ne/pas','n\'/pas','pas/n\''],a:1},
      {q:'ne → ___ before a vowel',o:['ni','n\'','na','nu'],a:1},
    ]},
    {id:'adjectives',title:'Adjectives: Gender & Agreement',content:`
<p>French adjectives must <strong>agree</strong> with the noun in gender and number.</p>
<table><tr><th></th><th>Masculine</th><th>Feminine</th></tr>
<tr><td>Singular</td><td>grand</td><td>grande</td></tr>
<tr><td>Plural</td><td>grands</td><td>grandes</td></tr></table>
<div class="example-box">un homme grand · une femme grande · des amis sympathiques · une robe rouge · un livre intéressant</div>
<div class="note">⚠️ Most adjectives go AFTER the noun in French. Exceptions: grand, petit, bon, beau, nouveau, jeune, vieux go BEFORE.</div>`,
    quiz:[
      {q:'"Une femme _____." (grand)',o:['grand','grandes','grande','grands'],a:2},
      {q:'"Des hommes _____." (sympathique)',o:['sympathique','sympathiques','sympathiquement','sympathiquement'],a:1},
      {q:'Adjectives usually go:',o:['Before the noun','After the noun','Before the verb','At the end of sentence'],a:1},
      {q:'"Un ___ livre." (petit — before noun)',o:['petite','petits','petit','petites'],a:2},
      {q:'"Une ___ fille." (beau — before noun, fem)',o:['beau','belle','bel','beaux'],a:1},
    ]},
    {id:'questions',title:'Asking Questions',content:`
<p>Three ways to ask questions in French:</p>
<table><tr><th>Method</th><th>Example</th><th>Style</th></tr>
<tr><td>Rising intonation</td><td>Tu parles français?</td><td>Informal</td></tr>
<tr><td>Est-ce que…</td><td>Est-ce que tu parles français?</td><td>Neutral</td></tr>
<tr><td>Inversion</td><td>Parles-tu français?</td><td>Formal</td></tr></table>
<div class="example-box">Question words: Qui (who) · Quoi/Que (what) · Où (where) · Quand (when) · Comment (how) · Combien (how many/much) · Pourquoi (why)</div>`,
    quiz:[
      {q:'Most informal way to ask a question:',o:['Inversion','Est-ce que','Rising intonation','Que'],a:2},
      {q:'"___" means "where":',o:['Qui','Quand','Où','Comment'],a:2},
      {q:'"___" means "how much/many":',o:['Pourquoi','Combien','Quoi','Quand'],a:1},
      {q:'Formal question style:',o:['Rising intonation','Est-ce que','Inversion','Que'],a:2},
      {q:'"___" means "why":',o:['Comment','Qui','Où','Pourquoi'],a:3},
    ]},
  ],
  A2:[
    {id:'passe_compose',title:'Passé Composé (Past Tense)',content:`
<p>The <strong>passé composé</strong> is the main past tense for completed actions. It uses <strong>avoir</strong> or <strong>être</strong> + past participle.</p>
<table><tr><th>Auxiliary</th><th>Verbs</th><th>Example</th></tr>
<tr><td>avoir</td><td>most verbs</td><td>J'<strong>ai mangé</strong> (I ate)</td></tr>
<tr><td>être</td><td>movement/state verbs + reflexives</td><td>Je <strong>suis allé(e)</strong> (I went)</td></tr></table>
<div class="example-box">Regular -ER → -é: parler → parlé · Regular -IR → -i: finir → fini · Irregular: avoir → eu · être → été · faire → fait</div>
<div class="note">⚠️ With être: the past participle agrees with subject: Elle est allée · Ils sont partis</div>`,quiz:[
      {q:'"I ate" in passé composé:',o:['Je mangeais','J\'ai mangé','Je mange','Je mangerai'],a:1},
      {q:'"She went" (aller → être):',o:['Elle a allé','Elle est allé','Elle est allée','Elle a allée'],a:2},
      {q:'Past participle of "faire":',o:['faisé','faisi','fait','faisé'],a:2},
      {q:'Past participle of "avoir":',o:['avé','avi','avu','eu'],a:3},
      {q:'Which auxiliary does "partir" use?',o:['avoir','être','aller','faire'],a:1},
    ]},
    {id:'futur_proche',title:'Futur Proche (Near Future)',content:`
<p>Use <strong>aller + infinitive</strong> to talk about near future plans (like "going to do something").</p>
<table><tr><th>Subject</th><th>aller</th><th>+ Infinitive</th></tr>
<tr><td>je</td><td>vais</td><td>je vais manger</td></tr>
<tr><td>tu</td><td>vas</td><td>tu vas partir</td></tr>
<tr><td>il/elle</td><td>va</td><td>il va travailler</td></tr>
<tr><td>nous</td><td>allons</td><td>nous allons voir</td></tr>
<tr><td>vous</td><td>allez</td><td>vous allez faire</td></tr>
<tr><td>ils/elles</td><td>vont</td><td>ils vont venir</td></tr></table>
<div class="example-box">Je vais manger ce soir. · Elle va partir demain. · Nous allons visiter Paris.</div>`,quiz:[
      {q:'"I am going to eat":',o:['Je vais mange','Je vais manger','Je va manger','Je aller manger'],a:1},
      {q:'"She is going to leave":',o:['Elle va partir','Elle vais partir','Elle aller partir','Elle allez partir'],a:0},
      {q:'"We are going to see":',o:['Nous va voir','Nous allons voir','Nous vont voir','Nous allez voir'],a:1},
      {q:'Futur proche formula:',o:['être + participe','avoir + infinitif','aller + infinitif','vouloir + infinitif'],a:2},
      {q:'"They (m) are going to work":',o:['Ils va travailler','Ils allons travailler','Ils vont travailler','Ils allez travailler'],a:2},
    ]},
  ]
};

// ── EXAM QUESTIONS ────────────────────────────────────────────
const EXAM_Q = [
  // Vocabulary
  {cat:'Vocabulary',q:'What does "Bonjour" mean?',o:['Goodbye','Good evening','Hello','Good night'],a:2},
  {cat:'Vocabulary',q:'How do you say "thank you" in French?',o:['S\'il vous plaît','Merci','De rien','Pardon'],a:1},
  {cat:'Vocabulary',q:'"Où est la gare?" means:',o:['Where is the hotel?','Where is the airport?','Where is the train station?','Where is the bus?'],a:2},
  {cat:'Vocabulary',q:'What does "Je voudrais" mean?',o:['I have','I want','I would like','I need'],a:2},
  {cat:'Vocabulary',q:'"Au revoir" means:',o:['Hello','Good morning','Please','Goodbye'],a:3},
  {cat:'Vocabulary',q:'How do you say "I am lost"?',o:['Je suis perdu','Je suis malade','Je suis fatigué','Je suis content'],a:0},
  {cat:'Vocabulary',q:'"L\'addition" means:',o:['The menu','The plate','The bill','The table'],a:2},
  {cat:'Vocabulary',q:'How do you say "I don\'t understand"?',o:['Je ne parle pas','Je ne comprends pas','Je ne sais pas','Je n\'aime pas'],a:1},
  {cat:'Vocabulary',q:'"Tournez à gauche" means:',o:['Turn right','Go straight','Turn left','Stop'],a:2},
  {cat:'Vocabulary',q:'"J\'ai mal à la tête" means:',o:['I have a fever','My head hurts','I am tired','I am sick'],a:1},
  // Grammar
  {cat:'Grammar',q:'Complete: "Je ___ étudiant."',o:['ai','es','suis','sont'],a:2},
  {cat:'Grammar',q:'Complete: "Elle ___ vingt ans."',o:['est','suis','a','ont'],a:2},
  {cat:'Grammar',q:'Negative of "Je parle français":',o:['Je parle pas français','Je ne parle pas français','Pas je parle français','Je parle ne français'],a:1},
  {cat:'Grammar',q:'Complete: "___ café est chaud." (the)',o:['La','Les','Le','Un'],a:2},
  {cat:'Grammar',q:'Complete: "Nous ___ à Paris." (habiter)',o:['habitons','habite','habitez','habitent'],a:0},
  {cat:'Grammar',q:'Complete: "Tu ___ bien!" (parler)',o:['parle','parlons','parles','parlez'],a:2},
  {cat:'Grammar',q:'"Elle est grande." — What does grande agree with?',o:['The verb','The subject (elle)','The object','Nothing'],a:1},
  {cat:'Grammar',q:'Which pronoun means "we" (informal spoken)?',o:['vous','ils','nous','on'],a:3},
  {cat:'Grammar',q:'Complete: "Vous ___ prêts?" (être)',o:['sommes','êtes','sont','est'],a:1},
  {cat:'Grammar',q:'How do you make a question informally?',o:['Inversion only','Est-ce que only','Rising intonation','You can\'t'],a:2},
  // Listening/Reading (presented as text)
  {cat:'Reading',q:'Read: "Je m\'appelle Marie. J\'ai vingt ans." How old is Marie?',o:['Ten','Fifteen','Twenty','Twenty-five'],a:2},
  {cat:'Reading',q:'Read: "Il est trois heures et demie." What time is it?',o:['3:00','3:15','3:30','3:45'],a:2},
  {cat:'Reading',q:'Read: "Je voudrais un café et un croissant." What does the person order?',o:['Tea and bread','Coffee and croissant','Water and cake','Wine and cheese'],a:1},
  {cat:'Reading',q:'Read: "Tournez à droite, puis allez tout droit." First instruction?',o:['Go straight','Turn left','Turn right','Stop'],a:2},
  {cat:'Reading',q:'Read: "J\'habite près de la gare." Where does the person live?',o:['Far from the station','Near the station','At the airport','In the centre'],a:1},
  // Numbers/Time
  {cat:'Numbers',q:'"Vingt" means:',o:['Ten','Twelve','Twenty','Two'],a:2},
  {cat:'Numbers',q:'How do you say "What time is it?"',o:['Quel âge avez-vous?','Quelle heure est-il?','Combien ça coûte?','Comment allez-vous?'],a:1},
  {cat:'Numbers',q:'"Il est sept heures" means:',o:['It is 6 o\'clock','It is 7 o\'clock','It is 8 o\'clock','It is 9 o\'clock'],a:1},
  {cat:'Numbers',q:'What does "demain" mean?',o:['Today','Yesterday','Tomorrow','Now'],a:2},
  {cat:'Numbers',q:'"Combien ça coûte?" means:',o:['How are you?','What time is it?','How much does it cost?','Where is it?'],a:2},
];

// ── STATE ─────────────────────────────────────────────────────
let level = 'A1';
let currentTopic = null;
let currentTab = 'flashcard';
let fcIdx = 0, fcKnown = 0;
let mcIdx = 0, mcQs = [];
let fibIdx = 0;
let lqIdx = 0;
let rdgAns = {};
let gramIdx = 0, gramQIdx = 0, gramScore = 0;
let examQs = [], examIdx = 0, examScore = 0, examTimer = null, examSecs = 0;
let recog = null, recInt = null, isRec = false;
let dashCurrentTab = 'plan';
let progress = {};  // {topicId: true}

function loadProgress(){try{progress=JSON.parse(localStorage.getItem('fr_prog')||'{}')}catch(e){progress={}}}
function saveProgress(){try{localStorage.setItem('fr_prog',JSON.stringify(progress))}catch(e){}}
loadProgress();

// ── NAVIGATION ────────────────────────────────────────────────
function show(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goLevel(){
  location.href='index.html';
}

function goBack(){
  stopRec();
  const active=document.querySelector('.screen.active').id;
  if(active==='screen-exam')stopExam();
  show('screen-dash');
  document.getElementById('back-btn').style.display='none';
  document.getElementById('topbar-title').textContent='🇫🇷 Learn French';
}

function openTopic(topicId){
  currentTopic=topicId;
  fcIdx=0;fcKnown=0;mcIdx=0;fibIdx=0;lqIdx=0;rdgAns={};
  const week=PLAN[level].find(w=>w.topic===topicId);
  document.getElementById('topbar-title').textContent=(week?week.icon+' ':'')+topicId.charAt(0).toUpperCase()+topicId.slice(1);
  document.getElementById('back-btn').style.display='inline-block';
  show('screen-topic');
  renderExTabs();
  showTab('flashcard');
}

function renderExTabs(){
  const tabs=['flashcard','quiz','fill','speak','listen','read'];
  const labels={flashcard:'Flashcards',quiz:'Quiz',fill:'Fill Blank',speak:'Speak',listen:'Listen',read:'Read'};
  document.getElementById('ex-tabs').innerHTML=tabs.map(t=>`<button class="tab-btn${t==='flashcard'?' active':''}" onclick="showTab('${t}',this)">${labels[t]}</button>`).join('');
}

function showTab(t,btn){
  currentTab=t;
  stopRec();
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  else{const tabs={flashcard:0,quiz:1,fill:2,speak:3,listen:4,read:5};const all=document.querySelectorAll('.tab-btn');if(all[tabs[t]])all[tabs[t]].classList.add('active');}
  setPb(0);
  if(t==='flashcard')renderFC();
  else if(t==='quiz')renderMC();
  else if(t==='fill')renderFIB();
  else if(t==='speak')renderSpeak();
  else if(t==='listen')renderListen();
  else if(t==='read')renderRead();
}

function setPb(p){document.getElementById('prog-bar').style.width=p+'%';}

// ── DASHBOARD ─────────────────────────────────────────────────
function renderDash(){
  const hdr=document.getElementById('dash-header');
  const done=PLAN[level].filter(w=>progress[w.topic]).length;
  hdr.className='dash-header'+(level==='A2'?' a2':'');
  document.getElementById('screen-dash').classList.toggle('lvl-a2',level==='A2');
  document.getElementById('dash-title').textContent=level==='A1'?'A1 – Beginner Plan':'A2 – Elementary Plan';
  document.getElementById('stat-done').textContent=done;
  document.getElementById('stat-total').textContent=PLAN[level].length;
  document.getElementById('stat-pct').textContent=Math.round(done/PLAN[level].length*100)+'%';
}

function dashTab(tab,btn){
  dashCurrentTab=tab;
  document.querySelectorAll('.bn-item').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  const c=document.getElementById('dash-content');
  if(tab==='plan')renderPlan(c);
  else if(tab==='topics')renderTopicList(c);
  else if(tab==='grammar')renderGrammarList(c);
  else if(tab==='tables')renderTables(c);
  else if(tab==='exam')renderExamIntro(c);
}

function renderPlan(c){
  const weeks=PLAN[level];
  let html=`<p class="section-label">8-Week Learning Plan</p>`;
  weeks.forEach((w,i)=>{
    const done=progress[w.topic];
    const isCurrent=!done&&(i===0||progress[weeks[i-1]?.topic]);
    html+=`<div class="week-card${done?' done':isCurrent?' active':''}" onclick="openTopic('${w.topic}')">
      <span class="wk-num">W${w.week}</span>
      <div class="wk-info"><div class="wk-title">${w.icon} ${w.title}</div><div class="wk-sub">${w.focus}</div>
        <div class="wk-progress"><div class="wk-progress-fill" style="width:${done?100:0}%"></div></div>
      </div>
      ${done?'<span class="wk-check">✅</span>':'<span class="wk-badge">→</span>'}
    </div>`;
  });
  c.innerHTML=html;
}

function renderTopicList(c){
  let html=`<p class="section-label">All Topics</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">`;
  PLAN[level].forEach(w=>{
    const done=progress[w.topic];
    html+=`<button onclick="openTopic('${w.topic}')" style="background:#fff;border-radius:var(--r);padding:14px;border:2px solid ${done?'var(--green)':'var(--gray-m)'};cursor:pointer;text-align:left">
      <div style="font-size:24px;margin-bottom:6px">${w.icon}</div>
      <div style="font-size:14px;font-weight:700">${w.title}</div>
      ${done?'<div style="font-size:11px;color:var(--green);margin-top:4px">✅ Complete</div>':''}
    </button>`;
  });
  html+=`</div>`;
  c.innerHTML=html;
}

function renderGrammarList(c){
  const rules=GRAMMAR[level]||[];
  let html=`<p class="section-label">${level} Grammar Lessons</p>`;
  rules.forEach((r,i)=>{
    html+=`<div class="week-card" onclick="openGrammar(${i})">
      <span class="wk-num">${i+1}</span>
      <div class="wk-info"><div class="wk-title">📐 ${r.title}</div></div>
      <span class="wk-badge">→</span>
    </div>`;
  });
  c.innerHTML=html;
}

function openGrammar(idx){
  gramIdx=idx;gramQIdx=0;gramScore=0;
  document.getElementById('topbar-title').textContent='📐 Grammar';
  document.getElementById('back-btn').style.display='inline-block';
  show('screen-grammar');
  renderGrammarLesson();
}

function renderGrammarLesson(){
  const r=GRAMMAR[level][gramIdx];
  document.getElementById('grammar-content').innerHTML=`
    <div class="gram-rule"><h3>${r.title}</h3>${r.content}</div>
    <button class="check-btn" onclick="startGrammarQuiz()" style="margin-bottom:20px">Practice Quiz →</button>`;
}

function startGrammarQuiz(){
  gramQIdx=0;gramScore=0;
  renderGrammarQ();
}

function renderGrammarQ(){
  const r=GRAMMAR[level][gramIdx];
  if(gramQIdx>=r.quiz.length){
    document.getElementById('grammar-content').innerHTML=`
      <div class="complete"><div class="icon">🏅</div>
      <h3>Quiz Complete!</h3>
      <p>Score: <span class="sbadge ${gramScore>=r.quiz.length*.6?'g':'r'}">${gramScore}/${r.quiz.length}</span></p>
      <button class="check-btn" style="margin-top:14px" onclick="renderGrammarLesson()">Review Lesson</button>
      <button class="check-btn" style="margin-top:10px;background:var(--gray-l);color:var(--text)" onclick="goBack()">Back</button></div>`;
    return;
  }
  const q=r.quiz[gramQIdx];
  document.getElementById('grammar-content').innerHTML=`
    <div style="font-size:12px;color:var(--gray);margin-bottom:6px">Question ${gramQIdx+1}/${r.quiz.length}</div>
    <div class="card"><div class="mc-q">${q.q}</div></div>
    <div class="mc-opts">${q.o.map((o,i)=>`<button class="mc-opt" onclick="checkGramQ(${i},${q.a})">${o}</button>`).join('')}</div>
    <div class="fb" id="gfb"></div>
    <button class="next-btn" id="gnxt" onclick="nextGramQ()">Next →</button>`;
}

function checkGramQ(chosen,correct){
  const fb=document.getElementById('gfb');
  if(fb.classList.contains('show'))return;
  document.querySelectorAll('.mc-opt')[correct].classList.add('correct');
  if(chosen===correct){gramScore++;fb.textContent='✅ Correct!';fb.className='fb show ok';}
  else{document.querySelectorAll('.mc-opt')[chosen].classList.add('wrong');fb.textContent='❌ Incorrect.';fb.className='fb show bad';}
  document.getElementById('gnxt').classList.add('show');
}

function nextGramQ(){gramQIdx++;renderGrammarQ();}

// ── REFERENCE TABLES ──────────────────────────────────────────
function renderTables(c){
  c.innerHTML=`
  <div class="quick-nav" id="tbl-nav">
    <button class="qn-btn active" onclick="showTable('numbers',this)">🔢 Numbers</button>
    <button class="qn-btn" onclick="showTable('months',this)">📅 Months</button>
    <button class="qn-btn" onclick="showTable('days',this)">📆 Days</button>
    <button class="qn-btn" onclick="showTable('colors',this)">🎨 Colors</button>
    <button class="qn-btn" onclick="showTable('verbs',this)">📝 Key Verbs</button>
  </div>
  <div id="tbl-content"></div>`;
  showTable('numbers');
}

const TABLES={
  numbers:`<p class="section-label">Numbers 0–100</p>
  <div class="ref-table-wrap"><table class="ref-table">
  <tr><th>Number</th><th>French</th><th>Pronunciation</th></tr>
  <tr><td>0</td><td>zéro</td><td>[ZAY-ro]</td></tr>
  <tr><td>1</td><td>un / une</td><td>[uh / ewn]</td></tr>
  <tr><td>2</td><td>deux</td><td>[duh]</td></tr>
  <tr><td>3</td><td>trois</td><td>[twah]</td></tr>
  <tr><td>4</td><td>quatre</td><td>[KAT-ruh]</td></tr>
  <tr><td>5</td><td>cinq</td><td>[sank]</td></tr>
  <tr><td>6</td><td>six</td><td>[sees]</td></tr>
  <tr><td>7</td><td>sept</td><td>[set]</td></tr>
  <tr><td>8</td><td>huit</td><td>[weet]</td></tr>
  <tr><td>9</td><td>neuf</td><td>[nuhf]</td></tr>
  <tr><td>10</td><td>dix</td><td>[dees]</td></tr>
  <tr><td>11</td><td>onze</td><td>[onz]</td></tr>
  <tr><td>12</td><td>douze</td><td>[dooz]</td></tr>
  <tr><td>13</td><td>treize</td><td>[trehz]</td></tr>
  <tr><td>14</td><td>quatorze</td><td>[ka-TORZ]</td></tr>
  <tr><td>15</td><td>quinze</td><td>[kanz]</td></tr>
  <tr><td>16</td><td>seize</td><td>[sez]</td></tr>
  <tr><td>17</td><td>dix-sept</td><td>[dee-SET]</td></tr>
  <tr><td>18</td><td>dix-huit</td><td>[dee-ZWEET]</td></tr>
  <tr><td>19</td><td>dix-neuf</td><td>[dee-ZNUHF]</td></tr>
  <tr><td>20</td><td>vingt</td><td>[vah]</td></tr>
  <tr><td>21</td><td>vingt et un</td><td>[vah tay uh]</td></tr>
  <tr><td>30</td><td>trente</td><td>[tront]</td></tr>
  <tr><td>40</td><td>quarante</td><td>[ka-RONT]</td></tr>
  <tr><td>50</td><td>cinquante</td><td>[san-KONT]</td></tr>
  <tr><td>60</td><td>soixante</td><td>[swah-SONT]</td></tr>
  <tr><td>70</td><td>soixante-dix</td><td>[swah-sont-DEES]</td></tr>
  <tr><td>80</td><td>quatre-vingts</td><td>[kat-ruh-VAH]</td></tr>
  <tr><td>90</td><td>quatre-vingt-dix</td><td>[kat-ruh-vah-DEES]</td></tr>
  <tr><td>100</td><td>cent</td><td>[sah]</td></tr>
  </table></div>`,
  months:`<p class="section-label">Months of the Year</p>
  <div class="ref-table-wrap"><table class="ref-table">
  <tr><th>🗓️</th><th>English</th><th>French</th><th>Pronunciation</th></tr>
  <tr><td>01</td><td>January</td><td>janvier</td><td>[zhahn-VYAY]</td></tr>
  <tr><td>02</td><td>February</td><td>février</td><td>[fay-VRYAY]</td></tr>
  <tr><td>03</td><td>March</td><td>mars</td><td>[mars]</td></tr>
  <tr><td>04</td><td>April</td><td>avril</td><td>[a-VREEL]</td></tr>
  <tr><td>05</td><td>May</td><td>mai</td><td>[meh]</td></tr>
  <tr><td>06</td><td>June</td><td>juin</td><td>[zhwah]</td></tr>
  <tr><td>07</td><td>July</td><td>juillet</td><td>[zhwee-YAY]</td></tr>
  <tr><td>08</td><td>August</td><td>août</td><td>[oot]</td></tr>
  <tr><td>09</td><td>September</td><td>septembre</td><td>[sep-TOM-bruh]</td></tr>
  <tr><td>10</td><td>October</td><td>octobre</td><td>[ok-TOB-ruh]</td></tr>
  <tr><td>11</td><td>November</td><td>novembre</td><td>[no-VOM-bruh]</td></tr>
  <tr><td>12</td><td>December</td><td>décembre</td><td>[day-SOM-bruh]</td></tr>
  </table></div>
  <div class="gram-rule"><div class="example-box">Mon anniversaire est <strong>en</strong> janvier. (My birthday is in January.)<br>Nous sommes <strong>en</strong> mars. (It is March.)</div></div>`,
  days:`<p class="section-label">Days of the Week</p>
  <div class="ref-table-wrap"><table class="ref-table">
  <tr><th>🗓️</th><th>English</th><th>French</th><th>Pronunciation</th></tr>
  <tr><td>Mon</td><td>Monday</td><td>lundi</td><td>[luhn-DEE]</td></tr>
  <tr><td>Tue</td><td>Tuesday</td><td>mardi</td><td>[mar-DEE]</td></tr>
  <tr><td>Wed</td><td>Wednesday</td><td>mercredi</td><td>[mehr-kruh-DEE]</td></tr>
  <tr><td>Thu</td><td>Thursday</td><td>jeudi</td><td>[zhuh-DEE]</td></tr>
  <tr><td>Fri</td><td>Friday</td><td>vendredi</td><td>[von-druh-DEE]</td></tr>
  <tr><td>Sat</td><td>Saturday</td><td>samedi</td><td>[sam-DEE]</td></tr>
  <tr><td>Sun</td><td>Sunday</td><td>dimanche</td><td>[dee-MONSH]</td></tr>
  </table></div>
  <div class="gram-rule"><div class="example-box">Le lundi = on Mondays (every Monday)<br>Lundi = this Monday</div></div>`,
  colors:`<p class="section-label">Colors</p>
  <div class="ref-table-wrap"><table class="ref-table">
  <tr><th>Color</th><th>English</th><th>French (m/f)</th><th>Pronunciation</th></tr>
  <tr><td><span class="color-swatch" style="background:#ef4444"></span></td><td>Red</td><td>rouge / rouge</td><td>[roozh]</td></tr>
  <tr><td><span class="color-swatch" style="background:#3b82f6"></span></td><td>Blue</td><td>bleu / bleue</td><td>[bluh]</td></tr>
  <tr><td><span class="color-swatch" style="background:#22c55e"></span></td><td>Green</td><td>vert / verte</td><td>[vehr / vehrt]</td></tr>
  <tr><td><span class="color-swatch" style="background:#facc15;border:1px solid #ccc"></span></td><td>Yellow</td><td>jaune / jaune</td><td>[zhon]</td></tr>
  <tr><td><span class="color-swatch" style="background:#f97316"></span></td><td>Orange</td><td>orange / orange</td><td>[oh-RONZH]</td></tr>
  <tr><td><span class="color-swatch" style="background:#a855f7"></span></td><td>Purple</td><td>violet / violette</td><td>[vyo-LAY / vyo-LET]</td></tr>
  <tr><td><span class="color-swatch" style="background:#ec4899"></span></td><td>Pink</td><td>rose / rose</td><td>[roz]</td></tr>
  <tr><td><span class="color-swatch" style="background:#111827"></span></td><td>Black</td><td>noir / noire</td><td>[nwahr]</td></tr>
  <tr><td><span class="color-swatch" style="background:#f9fafb;border:1px solid #ccc"></span></td><td>White</td><td>blanc / blanche</td><td>[blah / blonsh]</td></tr>
  <tr><td><span class="color-swatch" style="background:#6b7280"></span></td><td>Grey</td><td>gris / grise</td><td>[gree / greez]</td></tr>
  <tr><td><span class="color-swatch" style="background:#92400e"></span></td><td>Brown</td><td>marron / marron</td><td>[ma-ROH]</td></tr>
  </table></div>
  <div class="gram-rule"><div class="example-box">une robe <strong>rouge</strong> · un livre <strong>bleu</strong> · des chaussures <strong>noires</strong></div>
  <div class="note">⚠️ Colors agree with noun gender: un chat <strong>noir</strong> · une voiture <strong>noire</strong></div></div>`,
  verbs:`<p class="section-label">Essential Verbs</p>
  <div class="ref-table-wrap"><table class="ref-table">
  <tr><th>Infinitive</th><th>English</th><th>je / tu / il / nous / vous / ils</th></tr>
  <tr><td>être</td><td>to be</td><td>suis / es / est / sommes / êtes / sont</td></tr>
  <tr><td>avoir</td><td>to have</td><td>ai / as / a / avons / avez / ont</td></tr>
  <tr><td>aller</td><td>to go</td><td>vais / vas / va / allons / allez / vont</td></tr>
  <tr><td>faire</td><td>to do/make</td><td>fais / fais / fait / faisons / faites / font</td></tr>
  <tr><td>vouloir</td><td>to want</td><td>veux / veux / veut / voulons / voulez / veulent</td></tr>
  <tr><td>pouvoir</td><td>can/to be able</td><td>peux / peux / peut / pouvons / pouvez / peuvent</td></tr>
  <tr><td>parler</td><td>to speak</td><td>parle / parles / parle / parlons / parlez / parlent</td></tr>
  <tr><td>manger</td><td>to eat</td><td>mange / manges / mange / mangeons / mangez / mangent</td></tr>
  <tr><td>habiter</td><td>to live</td><td>habite / habites / habite / habitons / habitez / habitent</td></tr>
  <tr><td>aimer</td><td>to like/love</td><td>aime / aimes / aime / aimons / aimez / aiment</td></tr>
  <tr><td>comprendre</td><td>to understand</td><td>comprends / comprends / comprend / comprenons / comprenez / comprennent</td></tr>
  <tr><td>prendre</td><td>to take</td><td>prends / prends / prend / prenons / prenez / prennent</td></tr>
  </table></div>`
};

function showTable(name,btn){
  if(btn){document.querySelectorAll('#tbl-nav .qn-btn').forEach(b=>{b.classList.remove('active');b.style.background='';b.style.borderColor='';});btn.classList.add('active');}
  document.getElementById('tbl-content').innerHTML=TABLES[name]||'';
}

// ── EXAM ──────────────────────────────────────────────────────
function renderExamIntro(c){
  c.innerHTML=`
  <div class="exam-intro">
    <div class="big-icon">🎓</div>
    <h2>A1 Certificate Exam Prep</h2>
    <p>This mock test mirrors the official DELF A1 exam structure: vocabulary, grammar, reading comprehension and numbers.<br><br>
    <strong>30 questions · 25 minutes · Pass mark: 60%</strong><br><br>
    The real DELF A1 tests: listening, reading, writing and speaking. This app covers reading, grammar and vocabulary.</p>
    <button class="exam-start-btn" onclick="startExam()">Start Mock Exam 🚀</button>
  </div>
  <div class="gram-rule" style="margin-top:0">
    <h3>📋 What to Expect in the Real DELF A1</h3>
    <table>
      <tr><th>Section</th><th>Task</th><th>Points</th></tr>
      <tr><td>🎧 Listening</td><td>Short dialogues, fill forms</td><td>25</td></tr>
      <tr><td>📖 Reading</td><td>Signs, messages, short texts</td><td>25</td></tr>
      <tr><td>✍️ Writing</td><td>Fill forms, write a short message</td><td>25</td></tr>
      <tr><td>🗣️ Speaking</td><td>Introduce yourself, role-play</td><td>25</td></tr>
    </table>
    <div class="note">⚠️ Total: 100 points. You need 50 to pass, with at least 5/25 in each section.</div>
  </div>
  <div class="gram-rule">
    <h3>💡 Exam Tips</h3>
    <p>• <strong>Greetings & introductions</strong> — always tested in speaking<br>
    • <strong>Numbers, dates, time</strong> — essential for listening<br>
    • <strong>Articles & basic verbs</strong> — core grammar tested<br>
    • <strong>Short texts</strong> (café menus, signs, messages) — reading section<br>
    • <strong>Filling in a form</strong> — name, age, nationality, address</p>
  </div>`;
}

function startExam(){
  examQs=[...EXAM_Q].sort(()=>Math.random()-.5);
  examIdx=0;examScore=0;
  document.getElementById('topbar-title').textContent='🎓 Mock A1 Exam';
  document.getElementById('back-btn').style.display='inline-block';
  show('screen-exam');
  examSecs=25*60;
  renderExamQ();
  examTimer=setInterval(()=>{
    examSecs--;
    const el=document.getElementById('exam-timer');
    if(el){
      const m=Math.floor(examSecs/60),s=examSecs%60;
      el.textContent=m+':'+(s<10?'0':'')+s;
      el.className='exam-timer'+(examSecs<120?' ':'ok');
    }
    if(examSecs<=0){clearInterval(examTimer);finishExam();}
  },1000);
}

function stopExam(){clearInterval(examTimer);examTimer=null;}

function renderExamQ(){
  if(examIdx>=examQs.length){finishExam();return;}
  const q=examQs[examIdx];
  const m=Math.floor(examSecs/60),s=examSecs%60;
  document.getElementById('exam-content').innerHTML=`
    <div class="exam-timer ok" id="exam-timer">${m}:${s<10?'0':''}${s}</div>
    <div class="pb-wrap"><div class="pb" style="width:${examIdx/examQs.length*100}%"></div></div>
    <div class="exam-qnum">${examIdx+1} / ${examQs.length} · <span style="color:var(--blue)">${q.cat}</span></div>
    <div class="card"><div class="mc-q">${q.q}</div></div>
    <div class="mc-opts">${q.o.map((o,i)=>`<button class="mc-opt" onclick="checkExamQ(${i},${q.a})">${o}</button>`).join('')}</div>
    <div class="fb" id="efb"></div>
    <button class="next-btn" id="enxt" onclick="nextExamQ()">Next →</button>`;
}

function checkExamQ(chosen,correct){
  const fb=document.getElementById('efb');
  if(fb.classList.contains('show'))return;
  document.querySelectorAll('#exam-content .mc-opt')[correct].classList.add('correct');
  if(chosen===correct){examScore++;fb.textContent='✅ Correct!';fb.className='fb show ok';}
  else{document.querySelectorAll('#exam-content .mc-opt')[chosen].classList.add('wrong');fb.textContent='❌ Incorrect. The right answer is highlighted.';fb.className='fb show bad';}
  document.getElementById('enxt').classList.add('show');
}

function nextExamQ(){examIdx++;renderExamQ();}

function finishExam(){
  stopExam();
  const pct=Math.round(examScore/examQs.length*100);
  const pass=pct>=60;
  document.getElementById('exam-content').innerHTML=`
    <div class="exam-result">
      <div class="grade ${pass?'pass':'fail'}">${pct}%</div>
      <h2>${pass?'🎉 Passed!':'😕 Not yet…'}</h2>
      <p>${examScore} / ${examQs.length} correct</p>
      ${pass?`<div class="cert-badge"><h3>🏅 A1 Ready</h3><p>You demonstrate A1-level knowledge!<br>Consider booking the real DELF A1 exam.</p></div>`:`<div style="background:var(--red-l);border-radius:var(--r);padding:14px;margin:14px 0;font-size:14px">Keep practising! Focus on grammar and vocabulary sections. Aim for 60%+ to pass.</div>`}
      <div class="gram-rule" style="text-align:left;margin-top:14px">
        <h3>Score breakdown</h3>
        <p style="font-size:13px;margin-top:6px">Score: <strong>${examScore}/${examQs.length}</strong> (${pct}%)</p>
        <p style="font-size:13px;margin-top:4px">Pass mark: <strong>60% (18/30)</strong></p>
        <p style="font-size:13px;margin-top:4px">Status: <strong style="color:${pass?'var(--green)':'var(--red)'}">${pass?'PASS ✅':'FAIL ❌'}</strong></p>
      </div>
      <button class="check-btn" style="margin-top:10px" onclick="startExam()">Retry Exam 🔄</button>
      <button class="check-btn" style="margin-top:8px;background:var(--gray-l);color:var(--text)" onclick="goBack()">Back to Dashboard</button>
    </div>`;
}

// ── FLASHCARDS ────────────────────────────────────────────────
function renderFC(){
  fcIdx=0;fcKnown=0;
  showFC();
}
function showFC(){
  const cards=VOCAB[currentTopic]||[];
  if(fcIdx>=cards.length){
    setPb(100);
    document.getElementById('exercise-area').innerHTML=`<div class="complete"><div class="icon">🎉</div><h3>All done!</h3><p>You reviewed ${cards.length} cards.<br>Known: <span class="sbadge g">${fcKnown}/${cards.length}</span></p><button class="check-btn" onclick="markDone();renderFC()">Restart</button></div>`;
    markDone();return;
  }
  setPb(Math.round(fcIdx/cards.length*100));
  const c=cards[fcIdx];
  document.getElementById('exercise-area').innerHTML=`
    <div class="fc-wrap"><div class="fc" id="fc" onclick="document.getElementById('fc').classList.toggle('flipped')">
      <div class="cf cf-front"><div class="big">${c.fr}</div><div class="ph">${c.ph}</div><div class="hint">Tap to reveal</div></div>
      <div class="cf cf-back"><div class="en">${c.en}</div><div class="ex">"${c.ex}"</div></div>
    </div></div>
    <div class="fc-nav"><button class="btn-again" onclick="fcAns(false)">🔁 Again</button><button class="btn-know" onclick="fcAns(true)">✓ Got it</button></div>
    <div class="fc-prog">${fcIdx+1}/${cards.length} · ✓ ${fcKnown} known</div>`;
}
function fcAns(know){if(know)fcKnown++;fcIdx++;showFC();}

// ── MULTIPLE CHOICE ───────────────────────────────────────────
function renderMC(){
  const cards=VOCAB[currentTopic]||[];
  mcQs=cards.map((c,i)=>{
    const wrong=cards.filter((_,j)=>j!==i).sort(()=>Math.random()-.5).slice(0,3).map(x=>x.en);
    const opts=[...wrong,c.en].sort(()=>Math.random()-.5);
    return{q:`What does "${c.fr}" mean?`,sub:c.ph,opts,ans:opts.indexOf(c.en)};
  });
  mcIdx=0;showMC();
}
function showMC(){
  if(mcIdx>=mcQs.length){setPb(100);document.getElementById('exercise-area').innerHTML=`<div class="complete"><div class="icon">🏆</div><h3>Quiz complete!</h3><button class="check-btn" onclick="renderMC()">Restart</button></div>`;return;}
  setPb(Math.round(mcIdx/mcQs.length*100));
  const q=mcQs[mcIdx];
  document.getElementById('exercise-area').innerHTML=`
    <div class="card"><div class="mc-q">${q.q}</div><div class="mc-sub">${q.sub}</div></div>
    <div class="mc-opts">${q.opts.map((o,i)=>`<button class="mc-opt" onclick="checkMC(${i},${q.ans})">${o}</button>`).join('')}</div>
    <div class="fb" id="mfb"></div><button class="next-btn" id="mnxt" onclick="mcIdx++;showMC()">Next →</button>`;
}
function checkMC(chosen,correct){
  const fb=document.getElementById('mfb');if(fb.classList.contains('show'))return;
  document.querySelectorAll('.mc-opt')[correct].classList.add('correct');
  if(chosen===correct){fb.textContent='✅ Correct!';fb.className='fb show ok';}
  else{document.querySelectorAll('.mc-opt')[chosen].classList.add('wrong');fb.textContent='❌ Incorrect.';fb.className='fb show bad';}
  document.getElementById('mnxt').classList.add('show');
}

// ── FILL IN BLANK ─────────────────────────────────────────────
// NOTE: previously this JSON.stringify()'d the data array straight into an
// onclick="..." attribute. FIB sentences/hints contain double quotes (the
// hint strings are literally wrapped in "…"), so the serialized JSON broke
// out of the double-quoted attribute and silently corrupted the button's
// markup — Check never fired. Fixed by looking FIB[currentTopic] up fresh
// inside each handler instead of round-tripping it through HTML.
function renderFIB(){
  fibIdx=0;showFIB();
}
function showFIB(){
  const data=FIB[currentTopic]||[];
  if(fibIdx>=data.length){setPb(100);document.getElementById('exercise-area').innerHTML=`<div class="complete"><div class="icon">✍️</div><h3>All done!</h3><button class="check-btn" onclick="renderFIB()">Restart</button></div>`;return;}
  setPb(Math.round(fibIdx/data.length*100));
  const item=data[fibIdx];
  const disp=item.s.replace('_____','<span style="color:var(--blue);font-weight:700">_____</span>');
  document.getElementById('exercise-area').innerHTML=`
    <div class="card"><div class="fib-sentence">${disp}</div>
      <input class="fib-inp" id="fi" placeholder="Type the missing word…" autocomplete="off" autocorrect="off" spellcheck="false">
      <div class="fib-hint">💡 ${item.h}</div>
      <div class="fb" id="ffb"></div>
      <button class="check-btn" onclick="checkFIB()">Check ✓</button>
    </div>`;
  document.getElementById('fi').onkeydown=e=>{if(e.key==='Enter')checkFIB();};
  document.getElementById('fi').focus();
}
function checkFIB(){
  const data=FIB[currentTopic]||[];
  const inp=document.getElementById('fi');
  const val=inp.value.trim().toLowerCase().replace(/['']/g,"'");
  const ans=data[fibIdx].b.toLowerCase().replace(/['']/g,"'");
  const fb=document.getElementById('ffb');
  if(val===ans){inp.classList.add('correct');fb.textContent='✅ Correct! "'+data[fibIdx].b+'"';fb.className='fb show ok';setTimeout(()=>{fibIdx++;showFIB();},1100);}
  else{inp.classList.add('wrong');fb.textContent='❌ Answer: '+data[fibIdx].b;fb.className='fb show bad';setTimeout(()=>{inp.classList.remove('wrong');fb.className='fb';inp.value='';},2000);}
}

// ── SPEAK ─────────────────────────────────────────────────────
function renderSpeak(){
  showSpeakPhrase(0);
}
function showSpeakPhrase(idx){
  const phrases=(VOCAB[currentTopic]||[]).slice(0,10).map(c=>c.fr);
  document.getElementById('exercise-area').innerHTML=`
    <div class="card"><h3>🎙️ Say this aloud</h3><p class="desc">Tap mic, speak, compare with the phrase.</p>
      <div style="text-align:center;padding:20px 0">
        <div style="font-size:26px;font-weight:800;margin-bottom:6px">${phrases[idx]}</div>
        <div style="font-size:12px;color:var(--gray);margin-bottom:16px">${(VOCAB[currentTopic]||[])[idx]?.ph||''}</div>
        <button class="speak-btn" id="sb" onclick="toggleRec()">🎤 Tap to speak</button>
        <div id="rs" style="font-size:13px;color:var(--gray);margin-top:10px"></div>
      </div>
      <div style="display:flex;gap:8px;margin-top:8px">
        ${idx>0?`<button class="check-btn" style="background:var(--gray-l);color:var(--text)" onclick="showSpeakPhrase(${idx-1})">← Prev</button>`:''}
        ${idx<phrases.length-1?`<button class="check-btn" onclick="showSpeakPhrase(${idx+1})">Next →</button>`:''}
      </div>
    </div>
    <div class="card"><h3>All phrases</h3><p class="desc">Tap to practice any phrase.</p>
      ${phrases.map((p,i)=>`<div class="phrase-row" style="cursor:pointer" onclick="showSpeakPhrase(${i})"><span class="fr">${p}</span><span style="font-size:18px">${i===idx?'🎤':'▶️'}</span></div>`).join('')}
    </div>`;
}

function toggleRec(){
  if(isRec){stopRec();return;}
  const sb=document.getElementById('sb'),rs=document.getElementById('rs');
  if('webkitSpeechRecognition' in window||'SpeechRecognition' in window){
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    recog=new SR();recog.lang='fr-FR';recog.interimResults=true;recog.continuous=false;
    recog.onstart=()=>{isRec=true;sb.className='speak-btn rec';sb.textContent='⏹ Stop';rs.textContent='🔴 Listening…';};
    recog.onresult=e=>{rs.textContent='📝 Heard: '+Array.from(e.results).map(r=>r[0].transcript).join('');};
    recog.onend=()=>{stopRec();if(!rs.textContent.startsWith('📝'))rs.textContent='✅ Compare with phrase above!';};
    recog.onerror=()=>{stopRec();rs.textContent='⚠️ Allow microphone access.';};
    recog.start();
  } else {
    isRec=true;sb.className='speak-btn rec';sb.textContent='⏹ Stop';rs.textContent='🔴 Recording…';
    recInt=setTimeout(()=>{stopRec();if(rs)rs.textContent='✅ Compare with phrase above!';},3000);
  }
}
function stopRec(){
  isRec=false;
  if(recog){try{recog.stop();}catch(e){}recog=null;}
  if(recInt){clearTimeout(recInt);recInt=null;}
  const sb=document.getElementById('sb');
  if(sb){sb.className='speak-btn';sb.textContent='🎤 Tap to speak';}
}

// ── LISTEN ────────────────────────────────────────────────────
function renderListen(){
  lqIdx=0;
  const cards=(VOCAB[currentTopic]||[]).slice(0,12);
  document.getElementById('exercise-area').innerHTML=`
    <div class="card"><h3>🎧 Tap to hear</h3><p class="desc">Tap 🔊 to hear the pronunciation using text-to-speech.</p>
      ${cards.map((c,i)=>`<div class="phrase-row"><div style="flex:2"><div class="fr">${c.fr}</div><div style="font-size:11px;color:var(--gray)">${c.ph}</div></div><span class="en">${c.en}</span><span style="font-size:20px;cursor:pointer" onclick="ttsIdx(${i})">🔊</span></div>`).join('')}
    </div>
    <div class="card" id="lq-card"><h3>🎯 Listen Quiz</h3><p class="desc">Press play, pick the meaning.</p><div id="lq"></div></div>`;
  showLQ();
}
function tts(t){if('speechSynthesis' in window){const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';u.rate=0.85;window.speechSynthesis.cancel();window.speechSynthesis.speak(u);}}
function ttsIdx(i){const cards=(VOCAB[currentTopic]||[]).slice(0,12);if(cards[i])tts(cards[i].fr);}
function showLQ(){
  const cards=(VOCAB[currentTopic]||[]).slice(0,12);
  const c=cards[lqIdx%cards.length];
  const wrong=cards.filter((_,i)=>i!==lqIdx%cards.length).sort(()=>Math.random()-.5).slice(0,3).map(x=>x.en);
  const opts=[...wrong,c.en].sort(()=>Math.random()-.5);
  document.getElementById('lq').innerHTML=`
    <button style="width:100%;padding:13px;border-radius:10px;border:none;background:var(--yellow-l);color:var(--yellow);font-size:15px;font-weight:600;cursor:pointer;margin-bottom:10px" onclick="tts(document.getElementById('lq-audio-text').textContent)">🔊 Play audio</button>
    <span id="lq-audio-text" style="display:none">${c.fr}</span>
    <div class="mc-opts">${opts.map((o,i)=>`<button class="mc-opt" onclick="checkLQ(this,${o===c.en})">${o}</button>`).join('')}</div>
    <div class="fb" id="lfb"></div>
    <button class="next-btn" id="lnxt" onclick="lqIdx++;showLQ()">Next →</button>`;
  setTimeout(()=>tts(c.fr),400);
}
function checkLQ(btn,ok){
  const fb=document.getElementById('lfb');if(fb.classList.contains('show'))return;
  const cards=(VOCAB[currentTopic]||[]).slice(0,12);
  const c=cards[lqIdx%cards.length];
  if(ok){btn.classList.add('correct');fb.textContent='✅ Correct!';fb.className='fb show ok';}
  else{btn.classList.add('wrong');fb.textContent='❌ It means: '+c.en;fb.className='fb show bad';document.querySelectorAll('#lq .mc-opt').forEach(b=>{if(b.textContent===c.en)b.classList.add('correct');});}
  document.getElementById('lnxt').classList.add('show');
}

// ── READ ──────────────────────────────────────────────────────
function renderRead(){
  const r=READINGS[currentTopic];
  if(!r){document.getElementById('exercise-area').innerHTML='<div class="card"><p>No reading for this topic yet.</p></div>';return;}
  rdgAns={};
  document.getElementById('exercise-area').innerHTML=`
    <div class="card"><h3>📖 ${r.title}</h3><p class="desc">Read then answer the questions.</p>
      <div class="reading-text">${r.text}</div>
    </div>
    <div class="card"><h3>Comprehension</h3>
      ${r.qs.map((q,qi)=>`
        <div style="margin-bottom:14px">
          <div style="font-size:14px;font-weight:700;margin-bottom:8px">${qi+1}. ${q.q}</div>
          <div class="mc-opts">${q.o.map((o,oi)=>`<button class="mc-opt" id="rq${qi}_${oi}" onclick="checkRQ(${qi},${oi})">${o}</button>`).join('')}</div>
          <div class="fb" id="rfb${qi}"></div>
        </div>`).join('')}
    </div>`;
}
function checkRQ(qi,chosen){
  const r=READINGS[currentTopic];
  const correct=r.qs[qi].a;
  const fb=document.getElementById('rfb'+qi);if(fb.classList.contains('show'))return;
  document.getElementById('rq'+qi+'_'+correct).classList.add('correct');
  if(chosen===correct){fb.textContent='✅ Correct!';fb.className='fb show ok';}
  else{document.getElementById('rq'+qi+'_'+chosen).classList.add('wrong');fb.textContent='❌ Correct: '+r.qs[qi].o[correct];fb.className='fb show bad';}
  rdgAns[qi]=chosen===correct;
  setPb(Math.round(Object.keys(rdgAns).length/r.qs.length*100));
}

function markDone(){
  if(currentTopic){progress[currentTopic]=true;saveProgress();renderDash();}
}

// ── INIT ──────────────────────────────────────────────────────
(function init(){
  const params=new URLSearchParams(location.search);
  level=params.get('level')||localStorage.getItem('fr_level')||'A1';
  if(level!=='A1'&&level!=='A2')level='A1';
  localStorage.setItem('fr_level',level);
  document.getElementById('level-badge').textContent=level;
  renderDash();
  dashTab('plan',document.querySelector('.bn-item'));
})();
