// Données de base : catégories, symptômes, aliments, plats décomposés, repas neutres, phrases de la goose.

/** Catégories d'aliments. `effect` : effet possible, affiché quand l'aliment n'a pas son propre conseil. */
export const CATEGORIES = [
  { id: 'alcool', name: 'Alcool', color: '#8E44AD', effect: "Irrite l'estomac et accélère le transit. Peut donner nausées, reflux et diarrhée le lendemain." },
  { id: 'gluten', name: 'Gluten', color: '#D9BC8C', effect: 'Le blé contient des sucres qui fermentent : ballonnements et gaz possibles si tu y es sensible.' },
  { id: 'fruit', name: 'Fruit', color: '#8EDB4F', effect: 'Fibres et fructose : aide le transit, mais peut donner des gaz en grande quantité.' },
  { id: 'legume', name: 'Légume', color: '#1E7B3A', effect: 'Bon pour le transit. Bien cuit, il est beaucoup plus facile à digérer.' },
  { id: 'laitier', name: 'Produit laitier', color: '#FFFFFF', effect: 'Le lactose peut provoquer gaz, ballonnements et diarrhée si on le digère mal.' },
  { id: 'gras', name: 'Produit gras', color: '#FF8FC0', effect: "Ralentit la digestion : lourdeurs, nausées ou reflux possibles, parfois selles molles." },
  { id: 'epice', name: 'Produit épicé', color: '#9B1C1C', effect: 'Peut irriter : brûlures, crampes et transit accéléré.' },
  { id: 'cru', name: 'Produit cru', color: '#FF6F61', effect: 'Plus difficile à digérer que le cuit : gaz et ballonnements possibles.' },
  { id: 'viande', name: 'Viande', color: '#F5861F', effect: 'Longue à digérer, surtout rouge ou grasse. La volaille passe plus facilement.' },
  { id: 'poisson', name: 'Poisson', color: '#FFD92E', effect: 'Souvent bien toléré, surtout blanc et cuit simplement. Les fruits de mer sont plus délicats.' },
  { id: 'cigarette', name: 'Cigarette', color: '#1B1B1B', effect: 'La nicotine stimule le transit et favorise le reflux.' },
  { id: 'cafeine', name: 'Café / caféine', color: '#7B4A2B', effect: 'Réveille aussi les intestins : envie pressante, reflux ou nausées à jeun.' },
  { id: 'sucre', name: 'Sucré / édulcorant', color: '#2EC4C6', effect: "Beaucoup de sucre attire l'eau dans l'intestin. Les édulcorants « -ol » donnent gaz et diarrhée." },
  { id: 'legumineuse', name: 'Légumineuse', color: '#3D7DD8', effect: 'Fermente beaucoup, donc gaz fréquents. Commence par de petites portions bien cuites.' },
  { id: 'feculent', name: 'Féculent sans gluten', color: '#9AA5B1', effect: 'En général doux pour le ventre et bien rassasiant.' },
  { id: 'oeuf', name: 'Œuf', color: '#C7B5F0', effect: 'Bien toléré par la plupart des gens, surtout cuit avec peu de gras.' },
];

export const SYMPTOMS = [
  { id: 'diarrhee', name: 'Diarrhées', emoji: '💩', advice: "Bois beaucoup, par petites gorgées. Riz, carotte cuite et banane sont tes copains aujourd'hui." },
  { id: 'gaz', name: 'Gaz fréquents', emoji: '💨', advice: 'Prout alors ! Une petite marche aide vraiment à faire circuler tout ça.' },
  { id: 'gazdouloureux', name: 'Gaz douloureux', emoji: '😖', advice: 'Allonge-toi sur le côté gauche, genoux repliés, avec une bouillotte. Ça soulage souvent.' },
  { id: 'ballonnement', name: 'Ballonnements', emoji: '🎈', advice: 'Desserre la ceinture, évite les bulles et les chewing-gums pour le moment.' },
  { id: 'crampe', name: 'Crampes / mal de ventre', emoji: '🌀', advice: 'Bouillotte sur le ventre et respiration lente. Je reste à côté de toi.' },
  { id: 'nausee', name: 'Nausées', emoji: '🤢', advice: 'Petites gorgées d\'eau fraîche, un peu de gingembre, et on évite les odeurs fortes.' },
  { id: 'reflux', name: 'Reflux / brûlures', emoji: '🔥', advice: "Reste assise bien droite et attends 2 à 3 h avant de t'allonger." },
  { id: 'constipation', name: 'Constipation', emoji: '🧱', advice: "De l'eau, un kiwi ou deux pruneaux, et on bouge un peu les pattes." },
  { id: 'fatigue', name: 'Sensation de fatigue', emoji: '😴', advice: 'Un verre d\'eau et une vraie pause. Même les oies font la sieste.' },
  { id: 'autre', name: 'Autres', emoji: '✏️', advice: 'Je note ! Écris-moi ce que tu ressens pour t\'en souvenir.' },
];

export const MEALS = [
  { id: 'petitdej', name: 'Petit déjeuner', emoji: '🥐' },
  { id: 'dejeuner', name: 'Déjeuner', emoji: '🥗' },
  { id: 'diner', name: 'Dîner', emoji: '🍲' },
  { id: 'collation', name: 'Collation', emoji: '🍪' },
  { id: 'rapide', name: 'Hors repas', emoji: '⚡' },
];

/** Boutons rapides de l'accueil. */
export const QUICK = [
  { text: 'Cigarette', emoji: '🚬' },
  { text: 'Café', emoji: '☕' },
  { text: "Verre d'alcool", emoji: '🍷' },
];

/**
 * Aliments et plats, regroupés par combinaison de catégories : `catégories > nom|synonyme ; nom|synonyme`.
 * `/` sépare des aliments distincts qui partagent le même conseil.
 * Une ligne `- >` contient les aliments neutres, reconnus mais sans couleur.
 */
const FOOD_LINES = `
- > eau|eau plate ; tisane|infusion ; camomille ; verveine ; eau de coco ; bouillon ; sel ; vinaigre ; herbes|persil|basilic|ciboulette|thym|coriandre|menthe ; levure ; gélatine ; rooibos
- > eau gazeuse|eau pétillante|perrier|san pellegrino|badoit
alcool > verre d'alcool|alcool|digestif|apéro alcoolisé ; vin|vin rouge|vin blanc|rosé|vin rosé|verre de vin ; champagne/prosecco/crémant/mousseux ; cidre ; rhum ; vodka ; whisky|whiskey ; gin ; tequila ; pastis|ricard ; sangria ; kir ; porto ; martini ; cognac ; armagnac ; saké ; shot
alcool gluten > bière|pinte|ipa|blonde
alcool sucre > cocktail|mojito|spritz|margarita|gin tonic|cosmopolitan|sex on the beach|punch|ti punch|cuba libre ; liqueur|limoncello|baileys|get 27
- > bière sans alcool
cigarette > cigarette|clope|tabac|cigare|roulée|chicha ; vapoteuse|vape|cigarette électronique|puff
cafeine > café|expresso|espresso|café noir|café allongé|déca|décaféiné|americano ; thé|thé vert|thé noir|earl grey ; maté
cafeine laitier > cappuccino|latte|café au lait|café crème|flat white|macchiato ; matcha latte ; thé au lait
cafeine > matcha
cafeine sucre > coca|coca cola|pepsi ; coca zéro|coca light|pepsi max ; boisson énergisante|red bull|redbull|monster ; thé glacé|ice tea|icetea
cafeine laitier sucre > frappuccino|café frappé|café glacé ; bubble tea
cafeine alcool sucre > irish coffee|espresso martini
sucre > sucre|sucre roux ; miel ; confiture|gelée de fruits ; sirop|sirop d'érable|sirop d'agave ; bonbon|bonbons|haribo|sucette|réglisse|guimauve|chamallow ; chewing-gum|chewing gum ; édulcorant|aspartame|sucralose|stévia|xylitol|sorbitol ; soda|limonade|sprite|fanta|orangina|schweppes|tonic|seven up ; caramel ; meringue ; pâte de fruits ; barbe à papa
sucre fruit > jus d'orange|jus de fruits|jus|jus de pomme|jus de raisin|jus multifruits|jus d'ananas ; sorbet ; fruits secs/raisins secs/abricots secs/figues sèches/dattes|datte ; fruits au sirop ; oasis|tropico|capri sun
fruit > smoothie ; compote|compote de pomme|compote de fruits
gluten > pain|pain blanc|pain grillé|tartine ; baguette ; pain complet/pain aux céréales/pain de seigle ; pain de mie|toast ; biscotte|biscottes|cracotte ; pâtes|spaghetti|spaghettis|macaroni|penne|tagliatelles|coquillettes|fusilli|farfalle|linguine|vermicelles de blé ; nouilles|ramen nature|udon ; semoule|couscous nature ; blé/ebly/boulgour/orge/épeautre/seigle ; farine ; céréales|muesli|granola|corn flakes ; wrap|tortilla|galette de blé ; pita|naan nature|pain pita ; crackers/gressin/bretzel ; pain d'épices ; seitan ; gnocchis de blé ; chapelure ; pâte à pizza
gluten > sandwich ; bagel ; panure|pané|panée|panés
feculent > flocons d'avoine|porridge|avoine|overnight oats ; riz|riz blanc|riz basmati|riz complet|riz thaï ; pomme de terre|pommes de terre|patate|pomme vapeur ; patate douce ; quinoa ; sarrasin ; polenta|maïzena ; pain sans gluten ; pâtes sans gluten ; galette de riz|galettes de riz|galette de maïs ; tapioca|manioc ; millet ; nouilles de riz|vermicelles de riz|vermicelles ; châtaigne|marron ; igname|banane plantain|plantain
feculent legume > maïs ; popcorn salé
fruit > pomme ; poire ; banane ; orange ; clémentine|mandarine ; citron|citron vert|jus de citron ; pamplemousse|pomelo ; fraise ; framboise ; myrtille ; mûre ; cerise ; raisin ; pêche ; nectarine|brugnon ; abricot ; prune ; pruneau ; mangue ; ananas ; kiwi ; melon ; pastèque ; figue ; grenade ; litchi ; papaye ; fruit de la passion ; kaki ; rhubarbe ; groseille/cassis ; noix de coco ; fruit ; fruits rouges ; goyave
fruit > salade de fruits
fruit gras > avocat ; guacamole ; olive|olives|tapenade
legume > légumes|légume|poêlée de légumes|légumes vapeur|légumes cuits ; carotte ; courgette ; haricots verts|haricot vert|haricots ; épinard ; tomate|tomate cerise ; sauce tomate|coulis de tomate ; aubergine ; poivron ; brocoli ; chou-fleur|chou fleur ; chou|chou rouge|chou blanc/chou kale|kale ; choux de bruxelles|chou de bruxelles ; poireau ; oignon ; échalote ; ail ; champignon|champignons de paris|cèpe|girolle ; potiron/potimarron/courge/butternut/citrouille ; céleri ; fenouil ; betterave ; navet ; panais ; artichaut ; asperge ; blette ; endive cuite ; salsifis ; topinambour ; cornichon ; petits pois|petit pois ; algue|nori ; bambou|pousse de bambou ; soupe|velouté|potage ; ratatouille ; purée de carotte ; gaspacho|gazpacho ; kimchi doux|choucroute nature
legume cru > salade|salade verte|laitue|mâche|roquette|iceberg|mesclun ; concombre ; radis ; crudités ; carottes râpées/céleri râpé ; endive ; coleslaw nature ; germes de soja|pousses de soja
legume epice > kimchi
legumineuse > lentilles|lentille|lentilles corail ; pois chiches|pois chiche ; haricots rouges|haricot rouge ; haricots blancs|haricot blanc|flageolets|mogettes ; pois cassés ; fèves|fève|edamame ; soja/tofu/tempeh ; lait de soja ; lupin ; yaourt au soja|yaourt soja
legumineuse gras > houmous|hummus ; falafel ; cacahuète|cacahuètes ; beurre de cacahuète
laitier > lait|lait demi-écrémé|lait écrémé|verre de lait ; lait sans lactose ; yaourt|yaourt nature|yogourt|yaourt grec|skyr ; fromage blanc|petit suisse|faisselle ; kéfir|lait fermenté|lait ribot ; cottage cheese
laitier gras > fromage|fromages|plateau de fromages ; camembert/brie/coulommiers ; comté/gruyère/emmental/beaufort/gouda/cheddar/cantal/saint-nectaire/tomme/mimolette/babybel/kiri/vache qui rit ; parmesan/grana padano/pecorino ; mozzarella|mozza/burrata ; feta ; chèvre|fromage de chèvre|chèvre chaud ; roquefort/bleu/gorgonzola ; raclette fromage|reblochon ; ricotta|mascarpone ; boursin|philadelphia|fromage frais|st moret ; crème|crème fraîche|crème liquide ; beurre ; béchamel ; chantilly ; halloumi
laitier sucre > yaourt aux fruits|yaourt sucré|yaourt à boire ; lait au chocolat|chocolat au lait|chocolat chaud|nesquik|banania ; crème dessert|danette|mousse au chocolat|liégeois ; milkshake ; glace|crème glacée|cornet de glace|magnum ; flan|panna cotta ; riz au lait
gras > huile|huile d'olive ; mayonnaise|mayo|aïoli ; margarine|végétaline ; vinaigrette|sauce salade ; lait de coco|crème de coco ; pesto ; chips ; noix/noix de cajou|cajou/noisette/amande/pistache/noix de pécan|pécan/fruits à coque ; graines|graines de tournesol/graines de chia/graines de lin/sésame|tahini ; friture|frit ; sauce béarnaise|sauce hollandaise
feculent gras > frites|frite|potatoes|pommes sautées|pommes dauphine|rösti|croquettes de pomme de terre
gras sucre > chocolat noir|chocolat|carré de chocolat ; pâte à tartiner|nutella ; praliné ; nougat ; halva
gras sucre laitier > chocolat blanc/kinder|kinder bueno/twix/mars/snickers/kitkat
oeuf > œuf|oeuf|œuf dur|œuf à la coque|œuf mollet|œuf poché ; œuf au plat|œufs brouillés ; omelette
oeuf gras > œuf mayo|œuf mayonnaise ; œufs mimosa
viande > poulet|blanc de poulet|filet de poulet|poulet rôti|volaille|escalope de poulet ; dinde|escalope de dinde ; bœuf|boeuf|steak|steak haché|entrecôte|bavette|rosbif|faux-filet ; veau|escalope de veau|rôti de veau ; porc|rôti de porc|côte de porc|filet mignon|échine ; jambon|jambon blanc|blanc de dinde ; lapin ; viande|viande hachée ; foie ; pintade ; cheval ; gibier|chevreuil|sanglier
viande gras > agneau|gigot|côtelette d'agneau ; canard/magret/confit de canard/foie gras ; saucisse|chipolata|knacki|saucisse de strasbourg ; saucisson|saucisson sec/charcuterie/salami/rosette/coppa/jambon cru/jambon sec/prosciutto/bacon/lardons|lardon/pancetta/mortadelle ; pâté|rillettes|terrine ; boudin|boudin noir|boudin blanc ; andouillette ; ribs/travers de porc/poitrine de porc ; boulettes de viande|boulette de viande
viande gras epice > merguez ; chorizo ; nduja
viande gluten gras > nuggets|nuggets de poulet|poulet frit|poulet pané|tenders|wings|cordon bleu|escalope milanaise|kfc|schnitzel
viande cru > tartare de bœuf|tartare ; carpaccio|carpaccio de bœuf
poisson > poisson|poisson blanc|filet de poisson ; cabillaud/colin/merlu/lieu/bar/dorade/sole/limande/lotte/églefin/raie/julienne/merlan ; saumon|pavé de saumon ; thon|thon en boîte ; truite ; sardine|sardines ; maquereau ; anchois ; hareng ; crevettes/gambas/langoustine/homard/crabe/surimi ; moules|moule ; coquille saint-jacques|saint-jacques|noix de saint-jacques ; calamar|calamars|poulpe|seiche|encornet ; fruits de mer ; bulots|bigorneaux
poisson cru > saumon fumé|truite fumée|gravlax ; sashimi|tartare de saumon|tartare de thon|ceviche ; huître|huîtres ; tarama
poisson gluten gras > poisson pané|poisson frit|beignet de calamar|calamars frits|fish and chips|croquette de poisson|acras|accras
epice > piment|harissa|sriracha|tabasco|sambal|piment d'espelette|sauce piquante|wasabi ; épices|épicé|épicée|piquant/curry/cumin/paprika/curcuma/poivre/ras el hanout/garam masala ; moutarde ; gingembre ; sauce samouraï|sauce algérienne
gluten gras laitier > croissant ; brioche|brioche nature|pain brioché ; pâte feuilletée|feuilleté ; pâte brisée|pâte sablée|pâte à tarte ; gougères
gluten gras laitier sucre > pain au chocolat|chocolatine ; pain aux raisins ; chausson aux pommes ; viennoiserie/croissant aux amandes/pain suisse/chouquettes
gluten gras sucre laitier oeuf > gâteau/gâteau au yaourt/gâteau au chocolat/quatre-quarts/cake sucré/fondant au chocolat/moelleux au chocolat/marbré/brownie/muffin/cupcake/madeleine/financier/carrot cake/banana bread/bûche de noël/génoise ; biscuit|biscuits|gâteaux secs|cookie|cookies|petit beurre|sablé|sablés|palet breton|spéculoos|oreo|prince|bn|granola biscuit|goûter ; galette des rois|frangipane ; crêpe|crêpes|crêpe au sucre ; gaufre|gaufres ; pancake|pancakes ; pain perdu ; tarte sucrée|tarte|tartelette ; tarte au citron|tarte au citron meringuée ; tarte aux pommes|tarte tatin/tarte aux fruits/tarte aux fraises/crumble/tarte normande ; éclair|éclair au chocolat/chou à la crème/profiteroles/religieuse/paris-brest/mille-feuille|millefeuille/saint-honoré ; tiramisu ; cheesecake ; beignet/donut/churros/bugnes ; clafoutis/far breton/kouign-amann/cannelé ; baba au rhum ; opéra/fraisier/framboisier/forêt noire ; couronne des rois|brioche des rois ; panettone/kouglof/stollen
gluten gras sucre > baklava/corne de gazelle/makrout/pâtisserie orientale ; barre de céréales|barre protéinée
gras sucre oeuf > macaron
laitier oeuf sucre gras > crème brûlée/île flottante/crème anglaise/œufs au lait/crème caramel
feculent laitier gras > gratin dauphinois ; purée|purée de pomme de terre|purée maison|aligot ; truffade ; gratin|gratin de pommes de terre
feculent laitier gras viande > tartiflette ; raclette ; hachis parmentier|parmentier ; parmentier de canard
feculent laitier gras > risotto ; risotto aux champignons ; fondue savoyarde sans pain
gluten laitier gras > fondue|fondue savoyarde ; pâtes au fromage|mac and cheese|macaroni au fromage|gratin de pâtes ; croque-monsieur végétarien|grilled cheese ; ravioli au fromage|raviolis au fromage|ravioles|tortellini au fromage
gluten laitier gras viande > croque-monsieur|croque monsieur ; pâtes carbonara|carbonara ; lasagnes|lasagne|lasagnes bolognaise|cannelloni ; flammekueche|tarte flambée ; endives au jambon ; coquillettes jambon fromage ; welsh ; pizza quatre fromages jambon ; pizza reine|pizza jambon ; tortellini|ravioli|raviolis
gluten laitier gras viande oeuf > quiche lorraine|quiche|tarte salée ; croque-madame|croque madame ; cake salé|cake au jambon
gluten laitier gras legume > pizza|pizza margherita|calzone ; pizza végétarienne ; quiche aux légumes|tarte aux légumes|tarte aux poireaux|flamiche
laitier gras legume > gratin de légumes|gratin de courgettes|gratin de chou-fleur|gratin d'aubergines|aubergines à la parmesane|parmigiana ; tzatziki ; salade grecque ; tomate mozzarella|tomates mozzarella|tomate mozza|caprese
gluten laitier gras viande epice > pizza pepperoni|pizza chorizo|pizza orientale ; tacos|tacos français|french tacos
gluten viande legume > spaghetti bolognaise|pâtes bolognaise|bolognaise|sauce bolognaise|pâtes bolo ; couscous poulet
gluten viande legume legumineuse epice > couscous|couscous royal
gluten viande gras laitier legume > burger|hamburger|cheeseburger|big mac|mcdo|mac do|mac donald|macdo|burger king|whopper|double cheese ; kebab|döner|doner|grec frites ; club sandwich ; bagel au saumon fromage
gluten viande gras > hot-dog|hot dog ; jambon-beurre|jambon beurre|sandwich jambon beurre ; friand|feuilleté à la saucisse|saucisse briochée|pâté en croûte|pâté croûte ; samoussa/samosa ; nems|nem|rouleau impérial ; gyoza|gyozas|raviolis vapeur|raviolis chinois|bao ; vol-au-vent|bouchée à la reine
gluten poisson gras legume > sandwich au thon|sandwich thon crudités|pan bagnat|wrap au thon
gluten viande gras legume > sandwich au poulet|sandwich poulet crudités|wrap au poulet|sandwich poulet
gluten viande cru gras legume > salade césar|salade caesar
poisson cru legume oeuf > salade niçoise
viande legume feculent > pot-au-feu|pot au feu ; blanquette de veau à l'ancienne|navarin ; bœuf bourguignon|bourguignon/bœuf aux carottes/daube ; tajine|tajine de poulet|tajine d'agneau ; tomates farcies|courgettes farcies|légumes farcis ; poulet basquaise|osso bucco
viande laitier gras legume > blanquette|blanquette de veau ; moussaka ; bœuf stroganoff
viande gras legume feculent > choucroute|choucroute garnie ; coq au vin ; potée
viande gras legumineuse > cassoulet ; petit salé aux lentilles|saucisse lentilles|saucisses lentilles
viande legumineuse epice legume > chili con carne|chili ; feijoada
legumineuse epice legume > chili sin carne|chili végétarien ; dahl|dhal|dal|curry de lentilles|curry de pois chiches
viande epice gras > poulet curry|curry de poulet/poulet tikka/tikka masala/butter chicken/poulet tandoori/colombo ; curry thaï|curry vert|curry rouge ; rougail saucisse|rougail
viande feculent epice gras > jambalaya|biryani
poisson viande feculent legume > paëlla|paella
feculent legume oeuf gras > riz cantonais ; pad thaï|pad thai ; bibimbap ; tortilla espagnole|omelette aux pommes de terre
gluten legume viande > nouilles sautées|yakisoba|chow mein|wok de nouilles ; ramen|ramen au porc
feculent legume viande cru > bo bun|bobun ; rouleau de printemps|rouleaux de printemps ; pho|phô
poisson cru feculent > sushi|sushis|maki|makis|california roll|california ; chirashi ; poke bowl|poké bowl|poke|poké
legumineuse legume > soupe miso|miso
poisson feculent legume > soupe de poisson|bouillabaisse ; brandade|brandade de morue ; aïoli de morue|cabillaud riz carottes
poisson feculent gras > moules-frites|moules frites
viande feculent gras > steak-frites|steak frites|poulet frites
gluten laitier oeuf viande > galette complète|galette bretonne au froment
feculent laitier oeuf viande > galette de sarrasin|galette|galette bretonne|galette saucisse
gluten legume cru legumineuse > taboulé|salade de boulgour
gluten legume gras > soupe à l'oignon ; bruschetta ; fajitas/burrito/enchiladas/quesadilla
gluten laitier gras > cheese naan|naan au fromage|cheese nan ; blinis
feculent legume cru > salade de riz ; salade de pommes de terre|salade piémontaise ; salade composée
legume gras cru > coleslaw|céleri rémoulade
legumineuse legume cru epice > salade mexicaine ; salade de lentilles
sucre > ketchup ; sauce barbecue ; sauce soja sucrée|sauce teriyaki|teriyaki ; sauce aigre-douce
gluten > sauce soja
laitier > whey|protéine en poudre
gras > lait d'amande|lait végétal|boisson végétale
feculent > lait de riz|lait d'avoine
sucre > gelée|dragibus
legumineuse gluten > steak végétal|steak de soja|galette végétale|boulettes végétales
gluten > gluten
laitier > lactose
`;

/** Conseils et effets propres à un aliment (nom principal ou synonyme). `soft` : doux pour le ventre, `watch` : souvent gênant. */
const TIPS = {
  soft: {
    'eau': "La meilleure amie de ton transit. Vise un verre à chaque repas et entre les repas.",
    'tisane': 'Fenouil, menthe ou camomille : parfait après un repas un peu lourd.',
    'bouillon': 'Hydrate et réchauffe, idéal quand rien ne passe.',
    'riz': 'Le grand classique du ventre fragile : il se digère facilement et calme la diarrhée.',
    'pomme de terre': 'Vapeur ou en purée légère, elle est très douce. Frite, beaucoup moins !',
    'patate douce': 'Douce et rassasiante. Garde une portion moyenne, elle contient des sucres qui fermentent.',
    'quinoa': 'Sans gluten et bien toléré. Rince-le avant cuisson, sinon il est amer.',
    "flocons d'avoine": "Leurs fibres douces régulent le transit dans les deux sens. Prends-les certifiés si tu évites le gluten.",
    'polenta': 'Sans gluten et très digeste.',
    'carotte': 'Bien cuite, elle calme la diarrhée et se digère toute seule.',
    'courgette': 'Cuite et sans la peau, c\'est un des légumes les plus doux.',
    'haricots verts': 'Bien cuits, ils passent en général sans bruit.',
    'épinard': 'Cuit, il est doux et riche en magnésium.',
    'potiron': 'Fondant et doux, parfait en soupe. Portion raisonnable pour éviter les gaz.',
    'soupe': 'Des légumes cuits et mixés : plus faciles à digérer que les légumes entiers.',
    'banane': 'Bien mûre, elle est douce et aide en cas de diarrhée.',
    'compote': 'La pomme cuite est bien plus douce que la pomme crue. Choisis sans sucre ajouté.',
    'myrtille': 'Une petite poignée passe bien et fait du bien aux intestins.',
    'fraise': 'Bien tolérée en petite portion.',
    'orange': 'Souvent bien tolérée, mais acide : évite si tu as des brûlures.',
    'clémentine': 'Un fruit plutôt doux. Une ou deux, c\'est parfait.',
    'poulet': 'Une des viandes les plus faciles à digérer, surtout grillée ou vapeur.',
    'dinde': 'Maigre et digeste, comme le poulet.',
    'jambon': 'Maigre et facile à digérer. Regarde juste la liste des additifs.',
    'cabillaud': 'Poisson blanc maigre : presque impossible de faire plus doux.',
    'poisson': 'Blanc et cuit vapeur ou au four, il est très digeste.',
    'saumon': 'Riche en oméga-3. Plus gras que le poisson blanc, donc portion raisonnable.',
    'œuf': 'Dur, coque ou poché, il est en général bien toléré.',
    'lait sans lactose': 'Le goût du lait sans le lactose, souvent plus facile à digérer.',
    'pain sans gluten': 'Pratique pour tester si le gluten te dérange.',
    'galette de riz': 'Croustillante et légère, bonne base de collation.',
    'gingembre': 'En petite quantité, il aide contre les nausées.',
  },
  watch: {
    'eau gazeuse': 'Les bulles, ça gonfle le ventre… et ça ressort !',
    'bière sans alcool': 'Sans alcool, mais avec des bulles et du gluten.',
    'café': 'Stimule le transit en quelques minutes. À jeun, il peut donner des nausées.',
    'thé': 'Plus doux que le café, mais à jeun il peut aussi donner des nausées.',
    'coca': 'Bulles, sucre et caféine : trio gagnant pour les ballonnements.',
    'coca zéro': 'Bulles, caféine et édulcorants : ballonnements possibles.',
    'boisson énergisante': 'Beaucoup de caféine et de sucre : palpitations du ventre garanties.',
    'cigarette': 'La nicotine stimule le transit et favorise le reflux.',
    'verre d\'alcool': "Irrite l'estomac. Un verre d'eau entre chaque verre aide beaucoup.",
    'vin': "Acide et irritant pour certains ventres. Pense au verre d'eau à côté.",
    'bière': 'Alcool, gluten et bulles : elle cumule !',
    'chewing-gum': 'On avale de l\'air et des édulcorants « -ol » : gaz et diarrhée possibles.',
    'édulcorant': 'Les « -ol » (sorbitol, xylitol…) ont un effet laxatif à forte dose.',
    'lentilles': 'Rince-les bien et commence petit. Les lentilles corail sont plus douces.',
    'pois chiches': 'Prout potentiel élevé. Rincés et sans leur peau, ils passent mieux.',
    'haricots rouges': 'Très fermentescibles. Toujours bien cuits et bien rincés.',
    'haricots blancs': 'Le célèbre légume musical. Petite portion conseillée !',
    'houmous': 'Pois chiches et ail : délicieux, mais ça fermente.',
    'oignon': 'Un des plus gros fournisseurs de gaz, même cuit. À tester sans pendant quelques jours.',
    'ail': 'Fermente beaucoup. Une huile parfumée à l\'ail est mieux tolérée.',
    'échalote': 'Même famille que l\'oignon, mêmes effets.',
    'poireau': 'Le vert est mieux toléré que le blanc.',
    'chou': 'Riche en composés soufrés : gaz fréquents et… odorants.',
    'chou-fleur': 'Très bon mais très venteux. Bien cuit et en petite portion.',
    'choux de bruxelles': 'Petits, mignons, et terriblement gazeux.',
    'brocoli': 'Les têtes bien cuites passent mieux que la tige.',
    'champignon': 'Contient du mannitol, un sucre qui fermente chez beaucoup de gens.',
    'artichaut': 'Excellent, mais très fermentescible.',
    'topinambour': 'Le champion du monde des gaz. Tu es prévenue.',
    'poivron': 'La peau est difficile à digérer : pelé et cuit, c\'est mieux.',
    'concombre': 'Mieux sans peau ni pépins si tu as tendance à avoir des renvois.',
    'salade': 'Les feuilles crues peuvent gonfler le ventre. Mâche bien !',
    'tomate': 'Un peu acide : prudence si tu as des brûlures.',
    'pomme': 'Crue, elle contient des sucres qui fermentent. En compote, elle est plus douce.',
    'poire': 'Riche en sorbitol : elle accélère le transit.',
    'cerise': 'Une poignée ça va, un saladier… bonne chance.',
    'pruneau': 'Laxatif naturel. Super contre la constipation, à éviter en cas de diarrhée.',
    'kiwi': 'Deux par jour aident vraiment en cas de constipation.',
    'mangue': 'Riche en fructose, gaz possibles si tu en manges beaucoup.',
    'pastèque': 'Pleine d\'eau, mais aussi de fructose : petite tranche.',
    'avocat': 'De bons gras, mais il peut gonfler au-delà d\'un quart ou d\'une moitié.',
    'lait': 'Le lactose est mal digéré par beaucoup d\'adultes : gaz et diarrhée possibles.',
    'yaourt': 'Mieux toléré que le lait, car ses ferments digèrent une partie du lactose.',
    'fromage': 'Les fromages affinés n\'ont presque plus de lactose, mais ils restent gras.',
    'comté': 'Affiné, donc presque sans lactose. Reste gras.',
    'glace': 'Lactose, sucre et froid : trois raisons de surprendre ton ventre.',
    'crème': 'Grasse et lactée : attention aux grandes quantités.',
    'pain': 'Le pain au levain est souvent mieux toléré que le pain blanc classique.',
    'pain complet': 'Beaucoup de fibres : bon contre la constipation, moins si tu es ballonnée.',
    'pâtes': 'Bien tolérées si le gluten te convient. C\'est souvent la sauce, la coupable !',
    'frites': 'La pomme de terre est douce, le bain d\'huile beaucoup moins.',
    'chips': 'Gras et sel : à grignoter, pas à vider.',
    'burger': 'Pain, viande, fromage et sauce : une digestion longue, prévois une marche.',
    'pizza': 'Gluten, fromage et tomate : si ça coince, difficile de savoir qui accuser !',
    'kebab': 'Très gras et souvent plein d\'oignons crus.',
    'raclette': 'Du bonheur en poêlon, mais très gras. Un thé chaud après, plutôt que de l\'eau glacée.',
    'tartiflette': 'Pommes de terre, reblochon, lardons, oignons : ton ventre va bosser.',
    'galette des rois': 'Pâte feuilletée et frangipane : gluten, beurre, œufs et amandes. Une part, pas la couronne !',
    'gratin dauphinois': 'Pommes de terre et crème : la patate est douce, la crème un peu moins.',
    'cassoulet': 'Haricots et saucisse. Préviens ton entourage.',
    'huître': 'Crue, elle est plus risquée. Fraîcheur impeccable obligatoire.',
    'sushi': 'Le riz est doux, le poisson cru un peu moins. Attention au wasabi.',
    'piment': 'La capsaïcine irrite… à l\'entrée comme à la sortie.',
    'épices': 'Le piquant irrite ; le curcuma ou le cumin doux passent mieux.',
    'chocolat noir': 'Un ou deux carrés, c\'est parfait. Plus, ça peut donner du reflux.',
    'jus d\'orange': 'Acide et sucré sans les fibres : le fruit entier est mieux.',
    'fruits secs': 'Sucres et fibres très concentrés : petite poignée seulement.',
  },
};

/** Développe `FOOD_LINES` en liste `{ names: [nom, ...synonymes], cats: [...], tip?, level? }`. */
export const FOODS = FOOD_LINES.split('\n').filter((l) => l.trim()).flatMap((line) => {
  const cut = line.indexOf('>');
  const cats = line.slice(0, cut).trim().split(/\s+/).filter((c) => c !== '-');
  return line.slice(cut + 1).split(';').flatMap((group) => {
    const kin = group.split('/').map((f) => f.split('|').map((n) => n.trim()));
    const level = Object.keys(TIPS).find((l) => kin.flat().some((n) => TIPS[l][n]));
    const shared = level && TIPS[level][kin[0][0]];
    return kin.map((names) => {
      const own = level && names.map((n) => TIPS[level][n]).find(Boolean);
      return { names, cats, ...((own ?? shared) && { tip: own ?? shared, level }) };
    });
  });
});

/** Aliments neutres mis en avant dans « Où commencer », rangés pour composer une assiette. */
export const NEUTRAL = {
  base: { title: 'Une base', foods: ['riz', 'pomme de terre', 'quinoa', 'polenta', 'patate douce', "flocons d'avoine"] },
  proteine: { title: 'Une protéine', foods: ['poulet', 'dinde', 'cabillaud', 'œuf', 'jambon', 'saumon'] },
  legume: { title: 'Un légume bien cuit', foods: ['carotte', 'courgette', 'haricots verts', 'épinard', 'potiron', 'soupe'] },
  douceur: { title: 'Une douceur', foods: ['banane', 'compote', 'myrtille', 'clémentine', 'fraise', 'galette de riz'] },
};

/** Repas neutres. `text` est relu par le détecteur quand on choisit « J'ai mangé ça ». */
export const NEUTRAL_MEALS = [
  { meal: 'petitdej', name: 'Porridge tout doux', text: "Flocons d'avoine, eau, banane", tip: 'Cuis-le à l\'eau ou au lait sans lactose, banane bien mûre écrasée dedans.' },
  { meal: 'petitdej', name: 'Œufs du matin', text: 'Œuf à la coque, pain sans gluten, clémentine', tip: 'Des protéines dès le matin évitent le coup de barre de 11 h.' },
  { meal: 'petitdej', name: 'Riz au petit déj', text: 'Riz, lait d\'amande, compote', tip: 'Riz bien cuit, lait d\'amande et compote : comme un riz au lait, sans lactose.' },
  { meal: 'petitdej', name: 'Croustillant léger', text: 'Galette de riz, œuf dur, tisane', tip: 'Rapide, sans gluten et sans lactose.' },
  { meal: 'petitdej', name: 'Bol jambon-patate', text: 'Pomme de terre, jambon', tip: 'Le petit déj salé, très apaisant les lendemains difficiles.' },
  { meal: 'dejeuner', name: 'Le trio zen', text: 'Riz, poulet, carotte', tip: 'Le classique du ventre fragile. Un filet d\'huile d\'olive à la fin, pas pendant la cuisson.' },
  { meal: 'dejeuner', name: 'Cabillaud vapeur', text: 'Cabillaud, pomme de terre, courgette', tip: 'Tout au panier vapeur, avec un peu de sel et de citron si tu n\'as pas de brûlures.' },
  { meal: 'dejeuner', name: 'Bowl tiède au quinoa', text: 'Quinoa, dinde, haricots verts', tip: 'Rince bien le quinoa et sers tiède plutôt que froid.' },
  { meal: 'dejeuner', name: 'Omelette toute simple', text: 'Omelette, riz, épinard', tip: 'Poêle bien chaude et très peu de matière grasse.' },
  { meal: 'dejeuner', name: 'Saumon cocooning', text: 'Saumon, patate douce, courgette', tip: 'Au four en papillote, sans oignon ni ail.' },
  { meal: 'dejeuner', name: 'Pâtes sans gluten douces', text: 'Pâtes sans gluten, poulet, courgette', tip: 'Une sauce de courgette mixée remplace très bien la crème.' },
  { meal: 'diner', name: 'Soupe câlin', text: 'Soupe, riz, œuf poché', tip: 'Potiron et carotte mixés, sans oignon. On finit la journée en douceur.' },
  { meal: 'diner', name: 'Écrasé et jambon', text: 'Pomme de terre, jambon, carotte', tip: 'Écrase les pommes de terre avec leur eau de cuisson, sans beurre ni lait.' },
  { meal: 'diner', name: 'Bouillon réconfort', text: 'Bouillon, nouilles de riz, poulet, carotte', tip: 'Idéal après une journée de nausées : chaud, salé et facile.' },
  { meal: 'diner', name: 'Polenta et dinde', text: 'Polenta, dinde, haricots verts', tip: 'Une polenta crémeuse à l\'eau et un filet d\'huile d\'olive.' },
  { meal: 'diner', name: 'Poisson blanc du soir', text: 'Poisson blanc, riz, épinard', tip: 'Léger, il se digère avant d\'aller au lit.' },
  { meal: 'collation', name: 'Banane mûre', text: 'Banane', tip: 'Avec des petites taches brunes, elle est plus facile à digérer.' },
  { meal: 'collation', name: 'Compote et galette', text: 'Compote, galette de riz', tip: 'Compote sans sucre ajouté.' },
  { meal: 'collation', name: 'Poignée de myrtilles', text: 'Myrtille, tisane', tip: 'Une petite poignée suffit.' },
  { meal: 'collation', name: 'Œuf de secours', text: 'Œuf dur', tip: 'Il cale bien quand la faim arrive avant le dîner.' },
];

export const ADVICE = [
  'Mange lentement et mâche bien : la digestion commence dans la bouche.',
  'Garde 2 à 3 h entre le dîner et le coucher.',
  'Cuis tes légumes : le cuit est plus doux que le cru.',
  'Change une seule chose à la fois, sinon impossible de trouver le coupable.',
  'Bois tout au long de la journée plutôt que beaucoup pendant le repas.',
  'Marche 10 minutes après manger, ton ventre adore.',
  'Reviens aux repas neutres deux ou trois jours, puis réintroduis un aliment à la fois.',
];

export const HOME_PHRASES = [
  'Honk ! On mange quoi de bon aujourd\'hui ?',
  'Tu as bu un verre d\'eau ? Moi oui, j\'habite dans une mare.',
  'Je suis fière de toi. Oui, même pour le caca.',
  'Note ton repas pendant que tu t\'en souviens, je ne juge jamais.',
  'Tu es jolie comme une miette de pain. C\'est mon plus beau compliment.',
  'Petit rappel de l\'oie : respire, détends ton ventre, relâche les épaules.',
  'Plus tu notes, plus je deviens détective. Sherlonk Holmes.',
  'Un ventre content, c\'est une pookie contente.',
];

export const NEUTRAL_REACTIONS = ['Miam, tout doux ça !', 'Ton ventre te dit merci.', 'Validé par la goose. Honk !', 'Un choix très raisonnable, pookie.'];
