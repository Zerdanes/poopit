// Tout ce que dit la goose, hors conseils propres à un aliment (voir tips.js).

/** Accueil, à toute heure. */
export const HOME_PHRASES = [
  'Honk ! On mange quoi de bon aujourd\'hui ?',
  'Tu as bu un verre d\'eau ? Moi oui, j\'habite dans une mare.',
  'Je suis fière de toi. Oui, même pour le caca.',
  'Note ton repas pendant que tu t\'en souviens, je ne juge jamais.',
  'Tu es jolie comme une miette de pain. C\'est mon plus beau compliment.',
  'Petit rappel de l\'oie : respire, détends ton ventre, relâche les épaules.',
  'Plus tu notes, plus je deviens détective. Sherlonk Holmes.',
  'Un ventre content, c\'est une pookie contente.',
  'J\'ai mis mon chapeau de fête. On fête quoi ? Toi.',
  'Prout. Pardon, c\'était pour détendre l\'atmosphère.',
  'Si quelqu\'un t\'embête aujourd\'hui, je le pince.',
  'Je marche comme je veux, tu manges comme tu peux.',
  'Ton ventre et toi, vous êtes dans la même équipe.',
  'J\'ai tout vu. Non, je ne dirai rien pour les chips.',
  'Une journée compliquée, ça compte aussi. On note et on avance.',
  'Tu fais de ton mieux, et ton mieux est très bien.',
  'Je suis une oie simple : je vois une pookie, je suis contente.',
  'Pas besoin d\'être parfaite, juste de penser à noter.',
  'Honk honk. En langue d\'oie, ça veut dire « je t\'aime bien ».',
  'Aujourd\'hui, on écoute son ventre. Il parle bizarre, mais il parle.',
  'Mon plan du jour : me dandiner et veiller sur toi.',
  'Le caca, tout le monde en parle peu, mais tout le monde y pense.',
];

/** Accueil, selon le moment de la journée. */
export const HOUR_PHRASES = {
  matin: ['Bien dormi ? On commence par un grand verre d\'eau.', 'Bonjour toi ! Un petit déj, même petit, et c\'est parti.', 'Café à jeun ? Croque un petit truc avant, ton ventre préfère.', 'Il est tôt, même pour une oie. Courage !'],
  midi: ['C\'est l\'heure du miam ! Tu me raconteras ?', 'Mange tranquille, assise, et sans courir. Honk.', 'Pose ton téléphone le temps du repas. Enfin… note d\'abord.'],
  apresmidi: ['Petit creux ? Une banane ou une compote, et ça repart.', 'Tu as noté ton déjeuner ? Je dis ça, je ne dis rien.', 'Deux minutes pour t\'étirer ? Je le fais avec toi. Honk… aïe.'],
  soir: ['Ce soir, quelque chose de doux et de chaud ?', 'Dîne pas trop tard, ton ventre aussi veut dormir.', 'On fait le bilan de la journée ? Un appui et c\'est noté.', 'Tu as bien mérité ta soirée, pookie.'],
  nuit: ['Tu ne dors pas ? Une tisane et au lit.', 'Chut… je dors sur une patte. Ça va, toi ?', 'Mal au ventre cette nuit ? Bouillotte, et note-le pour demain.'],
};

/** Conseils généraux : digestion, habitudes, méthode. */
export const ADVICE = [
  'Mange lentement et mâche bien : la digestion commence dans la bouche.',
  'Garde 2 à 3 h entre le dîner et le coucher.',
  'Cuis tes légumes : le cuit est plus doux que le cru.',
  'Change une seule chose à la fois, sinon impossible de trouver le coupable.',
  'Bois tout au long de la journée plutôt que beaucoup pendant le repas.',
  'Marche 10 minutes après manger, ton ventre adore.',
  'Reviens aux repas neutres deux ou trois jours, puis réintroduis un aliment à la fois.',
  'Pour tester un aliment : une petite portion, puis deux jours d\'observation.',
  'Des repas à heures régulières, et ton transit prend le rythme.',
  'Trois repas moyens passent mieux qu\'un énorme le soir.',
  'Augmente les fibres petit à petit. D\'un coup, c\'est concert de gaz assuré.',
  'Le stress se sent aussi dans le ventre. Quelques respirations lentes avant de manger, ça aide.',
  'Les bulles, les pailles et les chewing-gums font avaler de l\'air : ballonnements garantis.',
  'Aux toilettes, un petit tabouret sous les pieds facilite vraiment les choses.',
  'Quand l\'envie arrive, vas-y ! Se retenir n\'aide pas le transit.',
  'Pèle et épépine tes légumes si ton ventre est irrité.',
  'Rince bien les légumineuses en conserve : une partie des sucres à gaz part avec l\'eau.',
  'Une huile parfumée à l\'ail donne le goût, avec beaucoup moins de gaz.',
  'Après une diarrhée, bois souvent et par petites gorgées, avec un bouillon salé.',
  'Note aussi les jours où tout va bien : c\'est là qu\'on trouve tes aliments amis.',
  'Le cycle, le sommeil et le stress jouent aussi sur le ventre. Tu peux ajouter un symptôme pour les suivre.',
  'Un aliment suspect n\'est pas coupable tout de suite : attends plusieurs fois avant de l\'accuser.',
  'Ne supprime pas toute une famille d\'aliments longtemps sans l\'avis d\'un médecin ou d\'une diététicienne.',
  'Un bon gras cru, comme un filet d\'huile d\'olive, passe mieux qu\'une friture.',
  'Dormir la tête un peu surélevée aide en cas de reflux.',
  'Le ventre aime le chaud : bouillotte, soupe, tisane.',
];

/** Petites anecdotes pour quand on touche la goose. */
export const FACTS = [
  'Ton intestin abrite des milliers de milliards de bactéries. Dis bonjour à tes colocataires.',
  'Ton intestin grêle mesure plusieurs mètres. C\'est plus long que moi, chapeau compris.',
  'Faire entre une dizaine et une vingtaine de prouts par jour, c\'est normal. Honk, c\'est de la science.',
  'Entre trois fois par jour et trois fois par semaine : la normale est large, chacune son rythme.',
  'Un repas met en général un à trois jours pour faire tout le voyage.',
  'Le ventre a son propre réseau de neurones. D\'où les papillons.',
  'Les gargouillis, ça s\'appelle des borborygmes. À replacer en soirée.',
  'La betterave peut colorer ton caca en rouge. Pas de panique !',
  'Une oie peut dormir debout sur une patte. Moi, je dors partout.',
  'Les affinages longs, comme le comté ou le parmesan, ne contiennent presque plus de lactose.',
  'Une banane verte et une banane mûre n\'ont pas le même effet : la mûre est plus facile à digérer.',
];

/** Phrases d'arrivée sur chaque page. */
export const GREETINGS = {
  repas: ['Raconte-moi tout, même les frites volées.', 'Écris comme tu parles, je reconnais les plats.', 'Miam ! C\'était quoi ?', 'Un mot en pointillés ? Touche-le et apprends-moi.', 'Pense à la sauce, au pain et à la boisson !', 'Je note, tu mâches.'],
  modifier: ['On corrige ? Personne ne saura rien.', 'Une petite retouche ? Pas de souci.'],
  symptomes: ['Oh non, le ventre fait des siennes ? Dis-moi tout.', 'Zéro gêne ici. J\'ai tout entendu.', 'Un appui et c\'est noté. Je suis là.', 'Courage, pookie. On va trouver le coupable.'],
  historique: ['Touche une pastille pour voir quel aliment se cache derrière.', 'Nos archives secrètes. Enfin, secrètes entre nous.', 'Touche un repas pour le revoir ou le corriger.', 'Le PDF est pratique pour montrer tout ça à un médecin.'],
  vide: ['C\'est tout vide ici. On commence par un repas ?'],
  correlations: ['Sherlonk Holmes enquête. Continue de tout noter !', 'Il me faut encore quelques repas pour y voir clair.'],
  reglages: ['Ici, c\'est les coulisses. Pense à la sauvegarde !', 'Tu peux tout changer ici. Sauf moi.', 'Un aliment à toi ? Ajoute-le ici.'],
};

/** Ce que la goose dit après un symptôme. */
export const SYMPTOM_ADVICE = {
  diarrhee: ['Bois beaucoup, par petites gorgées. Riz, carotte cuite et banane sont tes copains aujourd\'hui.', 'Un bouillon salé remplace ce que tu perds. Et on laisse le café de côté.', 'Repos pour le ventre : pas de lait, pas de gras, pas de cru pour le moment.', 'Si ça dure plus de deux ou trois jours, ou avec de la fièvre ou du sang, on appelle le médecin.'],
  gaz: ['Prout alors ! Une petite marche aide vraiment à faire circuler tout ça.', 'Mieux dehors que dedans, comme on dit dans la mare.', 'Une tisane de fenouil ou de menthe peut aider.', 'Repense à ton dernier repas : oignon, ail, légumineuses, chou ?'],
  gazdouloureux: ['Allonge-toi sur le côté gauche, genoux repliés, avec une bouillotte. Ça soulage souvent.', 'Masse ton ventre doucement, en rond, dans le sens des aiguilles d\'une montre.', 'Sur le dos, ramène les genoux vers la poitrine. La pose officielle du prout.'],
  ballonnement: ['Desserre la ceinture, évite les bulles et les chewing-gums pour le moment.', 'Dix minutes de marche, et on souffle.', 'Tu n\'es pas « gonflée », tu es en travaux. Ça va passer.'],
  crampe: ['Bouillotte sur le ventre et respiration lente. Je reste à côté de toi.', 'Installe-toi au chaud et mange léger au prochain repas.', 'Si la douleur est très forte ou inhabituelle, on n\'attend pas : on appelle un médecin.'],
  nausee: ['Petites gorgées d\'eau fraîche, un peu de gingembre, et on évite les odeurs fortes.', 'Un peu d\'air frais et des bouchées sèches, comme une galette de riz.', 'Reste assise plutôt qu\'allongée, et mange par toutes petites quantités.'],
  reflux: ['Reste assise bien droite et attends 2 à 3 h avant de t\'allonger.', 'Café, alcool, menthe, chocolat et tomate peuvent l\'aggraver. On les évite ce soir.', 'Un oreiller de plus cette nuit, et ça ira mieux.'],
  constipation: ['De l\'eau, un kiwi ou deux pruneaux, et on bouge un peu les pattes.', 'Un petit tabouret sous les pieds aux toilettes. Vraiment, essaie.', 'Prends ton temps, sans pousser. Je monte la garde devant la porte.'],
  fatigue: ['Un verre d\'eau et une vraie pause. Même les oies font la sieste.', 'Note l\'heure, repose-toi. Un gros repas peut aussi donner ce coup de barre.', 'Va au lit tôt ce soir, ordre de la goose.'],
  autre: ['Je note ! Écris-moi ce que tu ressens pour t\'en souvenir.'],
  perso: ['C\'est noté. Prends soin de toi, pookie.', 'Noté ! Je garde un œil dessus.', 'Je suis là. On surveille ça ensemble.'],
};

/** Réactions à un repas tout doux. */
export const NEUTRAL_REACTIONS = ['Miam, tout doux ça !', 'Ton ventre te dit merci.', 'Validé par la goose. Honk !', 'Un choix très raisonnable, pookie.', 'Ça, c\'est un repas câlin.', 'Dix sur dix. J\'en voudrais un bout.'];

/** Réactions à un repas selon la catégorie la plus remarquable, dans cet ordre. */
export const MEAL_REACTIONS = {
  alcool: ['Santé ! Un verre d\'eau entre deux, promis ?', 'Tchin ! Je t\'attends avec un grand verre d\'eau.'],
  legumineuse: ['Prévision météo : vent modéré à fort. Honk.', 'Les légumineuses, c\'est bon. Et sonore.'],
  epice: ['Ouh, ça pique ! On surveille l\'entrée et la sortie.', 'Courageuse ! Je souffle dessus pour toi.'],
  cru: ['Du cru ! Mâche bien, ton ventre fera le reste.', 'Croquant ! On voit ce que ton ventre en dit.'],
  gras: ['C\'était bon ? Alors zéro regret. Une petite marche et hop.', 'Riche et délicieux. La digestion prendra son temps.'],
  laitier: ['Team fromage ! Je note, et je garde un œil dessus.', 'Un peu de laitier : on regarde si ton ventre est d\'accord.'],
  cafeine: ['Attention, pookie rechargée à bloc.', 'Café, thé… les toilettes ne sont jamais loin.'],
  sucre: ['Une douceur, ça compte pour le moral.', 'Sucré ! Je veux bien la dernière bouchée.'],
  gluten: ['Du pain ? Une miette pour l\'oie, s\'il te plaît.', 'Noté ! Les miettes sont pour moi.'],
};

export const MEAL_SAVED = ['C\'est noté ! Je surveille ton ventre.', 'Merci pour le rapport, pookie.', 'Hop, dans le carnet. Honk !', 'Miam. Enfin, noté.'];
