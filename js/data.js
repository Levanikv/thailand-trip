// ─────────────────────────────────────────────────────────────
//  Toutes les données du voyage. Modifie ce fichier pour mettre
//  à jour l'app (dates, hôtels réservés, activités…).
//  Réservé : vols Air France, hôtels de Bangkok et Chiang Mai.
//  Dates à partir du 25 janv. : proposition, à ajuster.
// ─────────────────────────────────────────────────────────────
window.TRIP = {
  title: 'Thaïlande',
  start: '2027-01-18',
  end: '2027-02-04',

  // Étapes dans l'ordre. "from"/"to" = nuits sur place.
  stops: [
    { id: 'paris-aller', name: 'Paris', th: 'Départ', from: '2027-01-18', to: '2027-01-18', lat: 49.0097, lon: 2.5479, offmap: true,
      blurb: 'Décollage de Paris-CDG à 14 h 15 (AF134, terminal 2E). Arrivée à Bangkok le 19 janvier à 7 h 35.',
      infos: [
        { t: 'À faire avant de partir', b: 'Remplir la TDAC (carte d’arrivée en ligne) dans les 3 jours avant l’arrivée. Vérifier passeport (valide 6 mois après le retour). Prévenir la banque, activer une eSIM.' },
        { t: 'Décalage horaire', b: '+6 h par rapport à Paris en janvier.' },
      ],
      hotels: [], todo: [] },

    { id: 'bangkok', name: 'Bangkok', th: 'กรุงเทพฯ', from: '2027-01-19', to: '2027-01-21', lat: 13.7563, lon: 100.5018,
      blurb: 'Temples dorés, street food et rooftops. Arrivée au petit matin : l’hôtel est réservé dès la nuit du 18, la chambre vous attend.',
      infos: [
        { t: 'Se déplacer', b: 'BTS (Skytrain) et MRT pour éviter les bouchons. Grab ou Bolt pour les taxis. Bateau Chao Phraya Express (drapeau orange) pour les temples au bord du fleuve.' },
        { t: 'Depuis l’aéroport', b: 'Airport Rail Link depuis BKK jusqu’à Phaya Thai (~30 min), puis BTS. Sinon taxi officiel au niveau 1 (compteur + 50 THB + péages).' },
        { t: 'Attention', b: 'Le “temple est fermé aujourd’hui” est une arnaque classique. Taxis : exiger le compteur.' },
      ],
      hotels: [
        { id: 'h-bkk1', title: 'Grande Centre Point Surawong', sub: '18 → 21 janv. · 3 nuits', lat: 13.7282, lon: 100.5296, status: 'booked',
          from: '2027-01-18', to: '2027-01-21',
          kv: [['Chambre', 'Deluxe King'], ['Check-in', 'dès 14 h'], ['Check-out', 'avant 12 h'], ['À régler sur place', '≈ 16 320 THB'], ['Annulation gratuite', 'jusqu’au 15 janv.'], ['Téléphone', '+66 2 079 5888']],
          b: '299 Surawong Road, Bang Rak — entre Silom et le fleuve. Réservé dès la nuit du 18 pour avoir la chambre en arrivant à 7 h 35. Transfert aéroport possible (payant) : contacter l’hôtel avant le départ. Via Hotels.com.',
          link: 'https://www.google.com/maps/search/?api=1&query=Grande+Centre+Point+Surawong+Bangkok' },
      ],
      todo: [
        { id: 'grand-palace', title: 'Grand Palais & Wat Phra Kaew', sub: 'Incontournable · 2–3 h', lat: 13.7500, lon: 100.4913, b: 'Arriver à l’ouverture (8 h 30) pour éviter la foule et la chaleur. Tenue couvrante obligatoire. Billet ~500 THB.' },
        { id: 'wat-pho', title: 'Wat Pho', sub: 'Bouddha couché · 1 h', lat: 13.7465, lon: 100.4927, b: 'Le Bouddha couché de 46 m. École de massage traditionnel sur place : 30 min de massage thaï à faire absolument.' },
        { id: 'wat-arun', title: 'Wat Arun', sub: 'Au coucher du soleil', lat: 13.7437, lon: 100.4889, b: 'Traverser en bac depuis Tha Tien (quelques bahts). Le plus beau : depuis la rive opposée au coucher du soleil.' },
        { id: 'yaowarat', title: 'Chinatown — Yaowarat', sub: 'Street food · le soir', lat: 13.7400, lon: 100.5100, b: 'À partir de 18 h. Nouilles, fruits de mer grillés, mango sticky rice. Y aller le ventre vide.' },
        { id: 'jodd', title: 'Jodd Fairs', sub: 'Marché de nuit · tous les soirs', lat: 13.7577, lon: 100.5659, b: 'Marché de nuit moderne près de Rama 9. Le célèbre “volcano ribs”. NB : Chatuchak n’ouvre que le week-end, il ne tombe pas sur vos dates.' },
        { id: 'rooftop', title: 'Rooftop — Lebua Sky Bar', sub: 'Vue · dress code', lat: 13.7216, lon: 100.5170, b: 'Dress code smart casual (pas de tongs ni de shorts pour les hommes). Alternatives : Octave (Marriott Sukhumvit), Tichuca.' },
        { id: 'khlongs', title: 'Balade sur les khlongs', sub: 'Long-tail · 1 h', lat: 13.7450, lon: 100.4820, b: 'Les canaux de Thonburi en bateau long-tail. Négocier le prix avant de monter (~1 500 THB le bateau / heure).' },
      ] },

    { id: 'chiangmai', name: 'Chiang Mai', th: 'เชียงใหม่', from: '2027-01-21', to: '2027-01-25', lat: 18.7883, lon: 98.9853,
      blurb: 'Le nord, plus frais et plus lent. Vieille ville entourée de douves, temples en teck, montagnes et éléphants.',
      infos: [
        { t: 'Météo', b: 'Matins frais (15–18 °C) en janvier, surtout en montagne : prendre un pull.' },
        { t: 'Se déplacer', b: 'Songthaew rouges (taxis partagés, ~30–50 THB la course en ville), Grab, ou scooter (permis international obligatoire, casque).' },
        { t: 'Le week-end', b: 'Samedi 23 : Wualai Walking Street. Dimanche 24 : Sunday Walking Street (Ratchadamnoen), le plus grand marché de la ville.' },
      ],
      hotels: [
        { id: 'h-cnx', title: 'Chiang Mai Marriott Hotel', sub: '21 → 25 janv. · 4 nuits · petit-déj inclus', lat: 18.7826, lon: 99.0004, status: 'booked',
          from: '2027-01-21', to: '2027-01-25',
          kv: [['Chambre', 'Premium, vue montagne'], ['Inclus', 'Petit-déjeuner'], ['Check-in', 'dès 15 h'], ['Check-out', 'avant 12 h'], ['À régler sur place', '≈ 40 360 THB'], ['Annulation gratuite', 'jusqu’au 20 janv.']],
          b: '108 Chang Klan Road, à deux pas du Night Bazaar et à 10 min de la vieille ville. Transfert aéroport possible (payant) : prévenir l’hôtel 24 h avant. Tél. +66 53 253 666. Via Hotels.com.',
          link: 'https://www.google.com/maps/search/?api=1&query=Chiang+Mai+Marriott+Hotel' },
      ],
      todo: [
        { id: 'doi-suthep', title: 'Doi Suthep', sub: 'Temple en montagne · ½ journée', lat: 18.8048, lon: 98.9216, b: 'Le temple doré qui domine la ville. 306 marches (ou funiculaire). Y aller tôt, vue sur toute la vallée.' },
        { id: 'elephants', title: 'Elephant Nature Park', sub: 'Éthique · journée', lat: 19.2148, lon: 98.8589, b: 'Sanctuaire sans balade à dos d’éléphant. Réserver plusieurs semaines à l’avance, les places partent vite.', link: 'https://www.elephantnaturepark.org' },
        { id: 'chedi-luang', title: 'Wat Chedi Luang', sub: 'Vieille ville', lat: 18.7870, lon: 98.9865, b: 'Immense chedi en ruine au cœur de la vieille ville. “Monk chat” l’après-midi : discuter avec des moines.' },
        { id: 'sunday-market', title: 'Sunday Walking Street', sub: 'Dim. 24 janv. · dès 16 h', lat: 18.7880, lon: 98.9930, b: 'Toute la rue Ratchadamnoen devient piétonne. Artisanat, street food, massages des pieds.' },
        { id: 'saturday-market', title: 'Wualai Walking Street', sub: 'Sam. 23 janv. · dès 17 h', lat: 18.7795, lon: 98.9870, b: 'Marché du samedi soir, rue des orfèvres en argent. Plus petit et plus local que celui du dimanche.' },
        { id: 'khao-soi', title: 'Khao soi', sub: 'Le plat du nord', lat: 18.7955, lon: 98.9850, b: 'Soupe de nouilles au curry coco. Adresses : Khao Soi Khun Yai (midi seulement), Khao Soi Mae Sai.' },
        { id: 'nimman', title: 'Nimman', sub: 'Cafés & soirées', lat: 18.7990, lon: 98.9680, b: 'Le quartier branché : cafés de spécialité, boutiques, bars. Parfait pour une soirée.' },
        { id: 'inthanon', title: 'Doi Inthanon', sub: 'Point culminant · journée', lat: 18.5883, lon: 98.4867, b: 'Le plus haut sommet du pays (2 565 m), cascades et pagodes jumelles. Il y fait froid le matin.' },
      ] },

    { id: 'phuket', name: 'Phuket', th: 'ภูเก็ต', from: '2027-01-25', to: '2027-01-28', lat: 7.8804, lon: 98.3923,
      blurb: 'Porte d’entrée de la mer d’Andaman. La vieille ville sino-portugaise et les plages de la côte ouest.',
      infos: [
        { t: 'Depuis l’aéroport', b: 'L’aéroport est au nord de l’île : 45 min à 1 h jusqu’à Old Town ou Kata. Grab ou taxi à prix fixe.' },
        { t: 'Plages', b: 'Kata et Karon : plus calmes que Patong. Respecter les drapeaux rouges (courants).' },
      ],
      hotels: [
        { id: 'h-hkt', title: 'Hôtel Phuket', sub: 'À réserver · 25 → 28 janv.', lat: 7.8842, lon: 98.3880, status: 'todo',
          b: 'Old Town (charme, proche de l’embarcadère de Rassada pour Phi Phi) ou Kata (plage).',
          link: 'https://www.google.com/maps/search/hotels+Phuket+Old+Town' },
      ],
      todo: [
        { id: 'old-town', title: 'Phuket Old Town', sub: 'Balade · fin de journée', lat: 7.8842, lon: 98.3880, b: 'Maisons sino-portugaises colorées sur Thalang Road et Soi Romanee. Cafés et petits restos.' },
        { id: 'big-buddha', title: 'Big Buddha', sub: 'Vue panoramique', lat: 7.8275, lon: 98.3128, b: 'Statue de 45 m en marbre blanc au sommet de la colline. Tenue couvrante (sarongs prêtés sur place).' },
        { id: 'promthep', title: 'Cap Promthep', sub: 'Coucher de soleil', lat: 7.7620, lon: 98.3053, b: 'Le spot coucher de soleil le plus connu de l’île. Arriver 45 min avant.' },
        { id: 'kata', title: 'Plage de Kata', sub: 'Baignade', lat: 7.8205, lon: 98.2980, b: 'Belle plage, plus familiale. Kata Noi juste à côté, encore plus calme.' },
      ] },

    { id: 'phiphi', name: 'Koh Phi Phi', th: 'เกาะพีพี', from: '2027-01-28', to: '2027-01-31', lat: 7.7407, lon: 98.7784,
      blurb: 'Falaises calcaires, eau turquoise, pas de voitures. Snorkeling et le point de vue au-dessus de l’isthme.',
      infos: [
        { t: 'À l’arrivée', b: 'Taxe d’entrée sur l’île (~20 THB) au débarcadère de Tonsai. Pas de voitures : tout se fait à pied ou en long-tail.' },
        { t: 'Bagages', b: 'Prévoir un sac facile à porter, les chemins sont en sable et l’hôtel peut être à 15 min à pied.' },
        { t: 'Maya Bay', b: 'Baignade interdite, accès par un ponton et créneaux limités. Frais de parc national en plus du tour.' },
      ],
      hotels: [
        { id: 'h-pp', title: 'Hôtel Koh Phi Phi', sub: 'À réserver · 28 → 31 janv.', lat: 7.7360, lon: 98.7730, status: 'todo',
          b: 'Tonsai (animé, proche du port) ou Long Beach (calme, transfert en long-tail).',
          link: 'https://www.google.com/maps/search/hotels+Koh+Phi+Phi' },
      ],
      todo: [
        { id: 'viewpoint', title: 'Phi Phi Viewpoint', sub: 'Lever ou coucher du soleil', lat: 7.7342, lon: 98.7783, b: 'La vue iconique sur les deux baies. ~30 min de montée raide, petite entrée payante.' },
        { id: 'maya', title: 'Maya Bay & Phi Phi Leh', sub: 'Tour en bateau · ½ journée', lat: 7.6779, lon: 98.7660, b: 'Partir tôt (7 h) pour éviter la foule. Pileh Lagoon et Viking Cave sur le même tour.' },
        { id: 'bamboo', title: 'Bamboo Island', sub: 'Snorkeling · journée', lat: 7.8180, lon: 98.7890, b: 'Sable blanc et eau claire au nord de l’île. Souvent combiné avec Mosquito Island.' },
        { id: 'long-beach', title: 'Long Beach', sub: 'Baignade & snorkeling', lat: 7.7280, lon: 98.7700, b: 'Accessible à pied (30 min) ou en long-tail. Snorkeling avec des requins à pointe noire tôt le matin.' },
      ] },

    { id: 'railay', name: 'Railay', th: 'ไร่เลย์', from: '2027-01-31', to: '2027-02-02', lat: 8.0115, lon: 98.8380,
      blurb: 'Presqu’île accessible uniquement en bateau. Falaises immenses, escalade et couchers de soleil sur Railay West.',
      infos: [
        { t: 'Arrivée', b: 'Le ferry s’arrête au large : transfert en long-tail jusqu’à la plage, les pieds dans l’eau. Short et sac étanche.' },
        { t: 'Marées', b: 'À marée basse, Railay East devient de la vase : les long-tails partent alors de Railay West.' },
      ],
      hotels: [
        { id: 'h-railay', title: 'Hôtel Railay', sub: 'À réserver · 31 janv. → 2 févr. · 2 nuits', lat: 8.0119, lon: 98.8372, status: 'todo',
          b: 'Railay West pour la plage et le coucher de soleil, East (moins cher) à 5 min à pied.',
          link: 'https://www.google.com/maps/search/hotels+Railay+Beach' },
      ],
      todo: [
        { id: 'phra-nang', title: 'Plage de Phra Nang', sub: 'La plus belle', lat: 8.0058, lon: 98.8370, b: 'Grotte de la princesse et falaises qui plongent dans la mer. Y aller tôt le matin.' },
        { id: 'lagoon', title: 'Viewpoint & Lagoon', sub: 'Sportif · 1–2 h', lat: 8.0100, lon: 98.8395, b: 'Montée très raide avec des cordes, terrain glissant. Bonnes chaussures, pas après la pluie.' },
        { id: 'climbing', title: 'Escalade', sub: 'Débutants bienvenus · ½ journée', lat: 8.0125, lon: 98.8405, b: 'L’un des meilleurs spots au monde. Cours d’initiation d’une demi-journée dans les écoles de Railay East.' },
        { id: 'kayak', title: 'Kayak autour des falaises', sub: '1–2 h', lat: 8.0140, lon: 98.8340, b: 'Location sur Railay West. À faire à marée haute.' },
        { id: 'tonsai', title: 'Tonsai Beach', sub: 'Ambiance hippie', lat: 8.0160, lon: 98.8320, b: 'À pied à marée basse depuis Railay West, sinon par le chemin dans la jungle. Bars reggae.' },
      ] },

    { id: 'bangkok-retour', name: 'Bangkok', th: 'Retour', from: '2027-02-02', to: '2027-02-04', lat: 13.7563, lon: 100.5018,
      blurb: 'Deux dernières nuits en ville avant le vol retour. Massage, derniers achats, dernier pad thaï.',
      infos: [
        { t: 'Vol du 4', b: 'AF199 décolle à 11 h 30 de BKK : être à l’aéroport vers 8 h 30. Dormir près d’une station Airport Rail Link (~30 min jusqu’à BKK) ou à côté de l’aéroport.' },
      ],
      hotels: [
        { id: 'h-bkk2', title: 'Hôtel Bangkok — retour', sub: 'À réserver · 2 → 4 févr. · 2 nuits', lat: 13.7560, lon: 100.5340, status: 'todo',
          b: 'Près d’une station Airport Rail Link (Makkasan, Ratchaprarop, Phaya Thai) pour rejoindre BKK facilement.',
          link: 'https://www.google.com/maps/search/hotels+near+Phaya+Thai+Bangkok' },
      ],
      todo: [
        { id: 'iconsiam', title: 'Iconsiam', sub: 'Shopping · marché flottant indoor', lat: 13.7266, lon: 100.5106, b: 'Centre commercial géant au bord du fleuve, avec un marché flottant reconstitué au sous-sol (très bonne street food).' },
        { id: 'massage', title: 'Dernier massage', sub: 'Avant le vol', lat: 13.7380, lon: 100.5600, b: 'Health Land (Asok) : massages de qualité à prix raisonnables, réserver la veille.' },
      ] },

    { id: 'paris-retour', name: 'Paris', th: 'Retour', from: '2027-02-04', to: '2027-02-04', lat: 49.0097, lon: 2.5479, offmap: true,
      blurb: 'Vol retour AF199 le 4 février : décollage de Bangkok à 11 h 30, arrivée à Paris-CDG (terminal 2E) à 18 h 40.',
      infos: [ { t: 'Douane', b: 'Franchise : 200 cigarettes, 1 L d’alcool fort, 430 € de marchandises par personne (voyage aérien).' } ],
      hotels: [], todo: [] },
  ],

  // Trajets entre les étapes.
  legs: [
    { id: 't1', from: 'paris-aller', to: 'bangkok', date: '2027-01-18', mode: 'Avion', dur: '11 h 20 direct', status: 'booked',
      dep: '14:15', arr: '07:35', arrNote: '+1', flight: 'AF134',
      kv: [['Vol', 'Air France AF134'], ['Avion', 'Airbus A350-900'], ['Départ', 'lun. 18 · 14 h 15 · CDG 2E'], ['Arrivée', 'mar. 19 · 7 h 35 · BKK'], ['Cabine', 'Economy'], ['Bagages', '1 en soute 23 kg + cabine 12 kg']],
      title: 'Paris CDG → Bangkok BKK', b: 'Vol direct de jour, arrivée le 19 au petit matin. Enregistrement en ligne 30 h avant dans l’app Air France, et choisir les sièges. Penser à la TDAC (carte d’arrivée) dans les 3 jours avant.' },
    { id: 't2', from: 'bangkok', to: 'chiangmai', date: '2027-01-21', mode: 'Avion', dur: '1 h 15', status: 'todo',
      title: 'Bangkok → Chiang Mai', b: 'Thai, Thai AirAsia, Thai Lion Air, Nok Air. Attention à l’aéroport : BKK (Suvarnabhumi) ou DMK (Don Mueang). Alternative : train de nuit couchettes (~12 h).' },
    { id: 't3', from: 'chiangmai', to: 'phuket', date: '2027-01-25', mode: 'Avion', dur: '~2 h direct', status: 'todo',
      title: 'Chiang Mai → Phuket', b: 'Vols directs Thai AirAsia / Bangkok Airways. Sinon escale à Bangkok.' },
    { id: 't4', from: 'phuket', to: 'phiphi', date: '2027-01-28', mode: 'Ferry', dur: '~2 h', status: 'todo',
      title: 'Phuket → Koh Phi Phi', b: 'Depuis l’embarcadère de Rassada. Billet avec transfert hôtel possible. Speedboat plus rapide (~1 h) mais plus cher et plus agité.' },
    { id: 't5', from: 'phiphi', to: 'railay', date: '2027-01-31', mode: 'Ferry', dur: '~1 h 30', status: 'todo',
      title: 'Koh Phi Phi → Railay', b: 'Ferry vers Ao Nang avec arrêt à Railay West, puis transfert en long-tail jusqu’à la plage.' },
    { id: 't6', from: 'railay', to: 'bangkok-retour', date: '2027-02-02', mode: 'Bateau + avion', dur: '~3 h porte à porte', status: 'todo',
      title: 'Railay → Krabi → Bangkok', b: 'Long-tail jusqu’à Ao Nang (15 min), taxi jusqu’à l’aéroport de Krabi KBV (40 min), puis vol de 1 h 20 vers BKK ou DMK.' },
    { id: 't7', from: 'bangkok-retour', to: 'paris-retour', date: '2027-02-04', mode: 'Avion', dur: '13 h 10 direct', status: 'booked',
      dep: '11:30', arr: '18:40', flight: 'AF199',
      kv: [['Vol', 'Air France AF199'], ['Avion', 'Airbus A350-900'], ['Départ', 'jeu. 4 · 11 h 30 · BKK'], ['Arrivée', 'jeu. 4 · 18 h 40 · CDG 2E'], ['Cabine', 'Economy'], ['Bagages', '1 en soute 23 kg + cabine 12 kg']],
      title: 'Bangkok BKK → Paris CDG', b: 'Être à l’aéroport vers 8 h 30. Faire la détaxe (VAT refund) avant l’enregistrement si besoin.' },
  ],

  // Infos générales.
  infos: [
    { id: 'entree', title: 'Entrée & visa', sub: 'Passeport, TDAC',
      items: [
        'Passeport valide au moins 6 mois après la date de retour.',
        'Français : exemption de visa pour un séjour touristique court. Vérifier la durée en vigueur sur diplomatie.gouv.fr avant le départ.',
        'TDAC (Thailand Digital Arrival Card) obligatoire, à remplir en ligne dans les 3 jours avant l’arrivée.',
        'Billet retour et adresse du premier hôtel peuvent être demandés à l’arrivée.',
      ], link: 'https://tdac.immigration.go.th' },
    { id: 'argent', title: 'Argent', sub: 'Baht, cash, cartes',
      items: [
        'Monnaie : baht thaïlandais (THB). Vérifier le taux du jour.',
        'Les distributeurs prennent ~220 THB de frais par retrait : retirer de grosses sommes.',
        'Cash indispensable sur les îles, les marchés et dans les long-tails.',
        'Pourboires non obligatoires, mais appréciés (massages, guides).',
      ] },
    { id: 'transport', title: 'Transports locaux', sub: 'Grab, BTS, long-tail',
      items: [
        'Grab et Bolt : prix fixés à l’avance, pas de négociation.',
        'Bangkok : BTS / MRT, cartes Rabbit ou paiement par carte sans contact.',
        'Long-tails et tuk-tuks : toujours fixer le prix avant de monter.',
        'Scooter : permis international + casque, sinon l’assurance ne couvre rien.',
      ] },
    { id: 'sante', title: 'Santé', sub: 'Assurance, moustiques, eau',
      items: [
        'Assurance voyage avec rapatriement : vérifier celle de la carte bancaire.',
        'Répulsif anti-moustiques (dengue), crème solaire, petite pharmacie.',
        'Eau en bouteille uniquement. Les glaçons en restaurant sont industriels et sûrs.',
        'Pharmacies partout (Boots, Watsons) avec des pharmaciens anglophones.',
      ] },
    { id: 'pratique', title: 'Pratique', sub: 'Prises, eSIM, météo',
      items: [
        'Électricité 220 V, prises A, B, C et O : un adaptateur universel suffit.',
        'eSIM (AIS, TrueMove, Airalo…) à activer avant le départ.',
        'Janvier : saison sèche, 30–33 °C au sud, frais le matin à Chiang Mai.',
        'Décalage : +6 h par rapport à Paris.',
      ] },
    { id: 'culture', title: 'Savoir-vivre', sub: 'Temples, respect',
      items: [
        'Temples : épaules et genoux couverts, chaussures retirées.',
        'Ne jamais toucher la tête de quelqu’un ni pointer les pieds vers un Bouddha.',
        'Grand respect de la famille royale : aucune critique, même en plaisantant.',
        'Le wai (mains jointes) pour saluer ou remercier.',
      ] },
    { id: 'urgences', title: 'Urgences', sub: 'Numéros utiles',
      items: [
        'Police touristique : 1155 (anglophone)',
        'Ambulance : 1669',
        'Police : 191',
        'Ambassade de France à Bangkok : +66 2 657 5100 · 35 Charoen Krung Soi 36',
      ] },
  ],
};
