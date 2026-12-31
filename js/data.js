// Données de base : catégories, symptômes, aliments, plats décomposés, repas neutres.

import { TIPS } from './tips.js';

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
  { id: 'diarrhee', name: 'Diarrhées', emoji: '💩' },
  { id: 'gaz', name: 'Gaz fréquents', emoji: '💨' },
  { id: 'gazdouloureux', name: 'Gaz douloureux', emoji: '😖' },
  { id: 'ballonnement', name: 'Ballonnements', emoji: '🎈' },
  { id: 'crampe', name: 'Crampes / mal de ventre', emoji: '🌀' },
  { id: 'nausee', name: 'Nausées', emoji: '🤢' },
  { id: 'reflux', name: 'Reflux / brûlures', emoji: '🔥' },
  { id: 'constipation', name: 'Constipation', emoji: '🧱' },
  { id: 'fatigue', name: 'Sensation de fatigue', emoji: '😴' },
  { id: 'autre', name: 'Autres', emoji: '✏️' },
];

export const MEALS = [
  { id: 'petitdej', name: 'Petit déjeuner', emoji: '🥐' },
  { id: 'dejeuner', name: 'Déjeuner', emoji: '🥗' },
  { id: 'diner', name: 'Dîner', emoji: '🍲' },
  { id: 'collation', name: 'Collation', emoji: '🍪' },
  { id: 'rapide', name: 'Hors repas', emoji: '⚡' },
];

/** Boutons rapides de l'accueil, tant qu'ils n'ont pas été personnalisés. */
export const MAX_QUICK = 4;
export const QUICK = [
  { text: 'Thé', emoji: '🍵' },
  { text: 'Tisane', emoji: '🌿' },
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
cafeine laitier > cappuccino|café noisette|latte|café au lait|café crème|flat white|macchiato ; matcha latte ; thé au lait
cafeine > matcha
cafeine sucre > coca|coca cola|pepsi ; coca zéro|coca light|pepsi max ; boisson énergisante|red bull|redbull|monster ; thé glacé|ice tea|icetea
cafeine laitier sucre > frappuccino|café frappé|café glacé ; bubble tea
cafeine alcool sucre > irish coffee|espresso martini
sucre > sucre|sucre roux ; miel ; confiture|gelée de fruits ; sirop|sirop d'érable|sirop d'agave ; bonbon|carambar|dragée|bonbons|haribo|sucette|réglisse|guimauve|chamallow ; chewing-gum|chewing gum ; édulcorant|aspartame|sucralose|stévia|xylitol|sorbitol ; soda|limonade|sprite|fanta|orangina|schweppes|tonic|seven up ; caramel ; meringue ; pâte de fruits ; barbe à papa
sucre fruit > jus d'orange|jus de fruits|jus|jus de pomme|jus de raisin|jus multifruits|jus d'ananas ; sorbet ; fruits secs/raisins secs/abricots secs/figues sèches/dattes|datte ; fruits au sirop ; oasis|tropico|capri sun
fruit > smoothie ; compote|compote de pomme|compote de fruits
gluten > pain|pain blanc|pain grillé|tartine ; baguette ; pain complet/pain aux céréales/pain de seigle ; pain de mie|toast ; biscotte|biscottes|cracotte ; pâtes|spaghetti|spaghettis|macaroni|penne|tagliatelles|coquillettes|fusilli|farfalle|linguine|vermicelles de blé ; nouilles|noodles|ramen nature|udon ; semoule|couscous nature ; blé/ebly/boulgour/orge/épeautre/seigle ; farine ; céréales|muesli|granola|corn flakes ; wrap|tortilla|galette de blé ; pita|naan nature|pain pita ; crackers/gressin/bretzel ; pain d'épices ; seitan ; gnocchis de blé ; chapelure ; pâte à pizza
gluten > sandwich ; bagel ; panure|pané|panée|panés
feculent > flocons d'avoine|porridge|avoine|overnight oats ; riz|riz blanc|riz basmati|riz complet|riz thaï ; pomme de terre|pommes de terre|patate|pomme vapeur ; patate douce ; quinoa ; sarrasin ; polenta|maïzena ; pain sans gluten ; pâtes sans gluten ; galette de riz|galettes de riz|galette de maïs ; tapioca|manioc ; millet ; nouilles de riz|vermicelles de riz|vermicelles ; châtaigne|marron ; igname|banane plantain|plantain
feculent legume > maïs ; popcorn salé|popcorn|pop-corn|pop corn
fruit > pomme ; poire ; banane ; orange ; clémentine|mandarine ; citron|citron vert|jus de citron ; pamplemousse|pomelo ; fraise ; framboise ; myrtille ; mûre ; cerise ; raisin ; pêche ; nectarine|brugnon ; abricot ; prune ; pruneau ; mangue ; ananas ; kiwi ; melon ; pastèque ; figue ; grenade ; litchi ; papaye ; fruit de la passion ; kaki ; rhubarbe ; groseille/cassis ; noix de coco ; fruit ; fruits rouges ; goyave
fruit > salade de fruits
fruit gras > avocat ; guacamole ; olive|olives|tapenade
legume > légumes|légume|poêlée de légumes|légumes vapeur|légumes cuits ; carotte ; courgette ; haricots verts|haricot vert|haricots ; épinard ; tomate|tomate cerise ; sauce tomate|coulis de tomate ; aubergine ; poivron ; brocoli ; chou-fleur|chou fleur ; chou|chou rouge|chou blanc/chou kale|kale ; choux de bruxelles|chou de bruxelles ; poireau ; oignon ; échalote ; ail ; champignon|champignons de paris|cèpe|girolle ; potiron/potimarron/courge/butternut/citrouille ; céleri ; fenouil ; betterave ; navet ; panais ; artichaut ; asperge ; blette ; endive cuite ; salsifis ; topinambour ; cornichon ; petits pois|petit pois ; algue|nori ; bambou|pousse de bambou ; soupe|velouté|potage ; ratatouille ; purée de carotte ; gaspacho|gazpacho ; kimchi doux|choucroute nature
legume cru > salade|salade verte|laitue|mâche|roquette|iceberg|mesclun ; concombre ; radis ; crudités ; carottes râpées/céleri râpé ; endive ; coleslaw nature ; germes de soja|pousses de soja
legume epice > kimchi
legumineuse > lentilles|lentille|lentilles corail ; pois chiches|pois chiche ; haricots rouges|haricot rouge ; haricots blancs|haricot blanc|flageolets|mogettes ; pois cassés ; fèves|fève|edamame ; soja/tofu/tempeh ; lait de soja ; lupin ; yaourt au soja|yaourt soja
legumineuse gras > houmous|hummus ; falafel ; cacahuète|cacahuètes ; beurre de cacahuète
laitier > lait|lait demi-écrémé|lait écrémé|verre de lait ; lait sans lactose ; yaourt|yaourt nature|yogourt|yaourt grec|skyr ; fromage blanc|petit suisse|faisselle ; kéfir|lait fermenté|lait ribot ; cottage cheese
laitier gras > fromage|fromages|plateau de fromages ; camembert/brie/coulommiers ; comté/gruyère/emmental/beaufort/gouda/cheddar/cantal/saint-nectaire/tomme/mimolette/babybel/kiri/vache qui rit ; parmesan/grana padano/pecorino ; mozzarella|mozza/burrata ; feta ; chèvre|fromage de chèvre|chèvre chaud ; roquefort/bleu d'auvergne|fromage bleu|bleu de bresse/gorgonzola/munster/maroilles/époisses/pont-l'évêque/morbier/vacherin|mont d'or ; raclette fromage|reblochon ; ricotta|mascarpone ; boursin|philadelphia|fromage frais|st moret ; crème|crème fraîche|crème liquide ; beurre ; béchamel ; chantilly ; halloumi
laitier sucre > yaourt aux fruits|yaourt vanille|yaourt à la vanille|yop|yaourt sucré|yaourt à boire ; lait au chocolat|chocolat au lait|chocolat chaud|nesquik|banania ; crème dessert|danette|mousse au chocolat|liégeois ; milkshake ; glace|crème glacée|cornet de glace|magnum ; flan|panna cotta ; riz au lait
gras > huile|huile d'olive ; mayonnaise|mayo|aïoli ; margarine|végétaline ; vinaigrette|sauce salade ; lait de coco|coco|crème de coco ; pesto ; chips|pringles ; noix/noix de cajou|cajou/noisette/amande/pistache/noix de pécan|pécan/fruits à coque ; graines|graines de tournesol/graines de chia/graines de lin/sésame|tahini ; friture|frit ; sauce béarnaise|sauce hollandaise
feculent gras > frites|frite|potatoes|pommes sautées|pommes dauphine|rösti|croquettes de pomme de terre
gras sucre > chocolat noir|chocolat|carré de chocolat ; pâte à tartiner|nutella ; praliné ; nougat ; halva
gras sucre laitier > chocolat blanc/kinder|kinder bueno/twix/mars/snickers/kitkat
oeuf > œuf|oeuf|œuf dur|œuf à la coque|œuf mollet|œuf poché ; œuf au plat|œufs brouillés ; omelette
oeuf gras > œuf mayo|œuf mayonnaise ; œufs mimosa
viande > poulet|blanc de poulet|filet de poulet|poulet rôti|volaille|escalope de poulet ; dinde|escalope de dinde ; bœuf|boeuf|tournedos|onglet|viande des grisons|steak|steak haché|entrecôte|bavette|rosbif|faux-filet ; veau|escalope de veau|rôti de veau ; porc|rôti de porc|côte de porc|filet mignon|échine ; jambon|jambon blanc|blanc de dinde ; lapin ; viande|viande hachée ; foie ; pintade ; cheval ; gibier|chevreuil|sanglier
viande gras > agneau|gigot|côtelette d'agneau ; canard/magret/confit de canard/foie gras ; saucisse|chipolata|knacki|saucisse de strasbourg ; saucisson|saucisson sec/charcuterie/salami/rosette/coppa/jambon cru/jambon sec/prosciutto/bacon/lardons|lardon/pancetta/mortadelle ; pâté|rillettes|terrine ; boudin|boudin noir|boudin blanc ; andouillette ; ribs/travers de porc/poitrine de porc ; boulettes de viande|boulette de viande
viande gras epice > merguez ; chorizo ; nduja
viande gluten gras > nuggets|nuggets de poulet|poulet frit|poulet pané|tenders|wings|cordon bleu|escalope milanaise|kfc|schnitzel
viande cru > tartare de bœuf|tartare ; carpaccio|carpaccio de bœuf
poisson > poisson|poisson blanc|filet de poisson ; cabillaud/colin/merlu/lieu noir|lieu jaune/loup de mer|filet de bar/dorade/sole/limande/lotte/églefin/raie/julienne/merlan ; saumon|pavé de saumon ; thon|thon en boîte ; truite ; sardine|sardines ; maquereau ; anchois ; hareng ; crevettes/gambas/langoustine/homard/crabe/surimi ; moules|moule ; coquille saint-jacques|saint-jacques|noix de saint-jacques ; calamar|calamars|poulpe|seiche|encornet ; fruits de mer ; bulots|bigorneaux
poisson cru > saumon fumé|truite fumée|gravlax ; sashimi|tartare de saumon|tartare de thon|ceviche ; huître|huîtres ; tarama
poisson gluten gras > poisson pané|poisson frit|beignet de calamar|calamars frits|fish and chips|croquette de poisson|acras|accras
epice > piment|harissa|sriracha|tabasco|sambal|piment d'espelette|sauce piquante|wasabi ; épices|épicé|épicée|piquant/curry/cumin/paprika/curcuma/poivre/ras el hanout/garam masala ; moutarde ; gingembre ; sauce samouraï|sauce algérienne
gluten gras laitier > croissant ; brioche|brioche nature|pain brioché ; pâte feuilletée|feuilleté ; pâte brisée|pâte sablée|pâte à tarte ; gougères
gluten gras laitier sucre > pain au chocolat|chocolatine ; pain aux raisins ; chausson aux pommes ; viennoiserie/croissant aux amandes/pain suisse/chouquettes
gluten gras sucre laitier oeuf > gâteau/gâteau au yaourt/gâteau au chocolat/quatre-quarts/cake sucré|cake/fondant au chocolat/moelleux au chocolat/marbré/brownie/muffin/cupcake/madeleine/financier/carrot cake/banana bread/bûche de noël|bûche/génoise ; biscuit|biscuits|gâteaux secs|cookie|cookies|petit beurre|sablé|sablés|palet breton|spéculoos|oreo|prince|bn ; galette des rois|frangipane ; crêpe|crêpes|crêpe au sucre ; gaufre|gaufres ; pancake|pancakes ; pain perdu ; tarte sucrée|tarte|tartelette ; tarte au citron|tarte au citron meringuée ; tarte aux pommes|tarte tatin/tarte aux fruits/tarte aux fraises/crumble/tarte normande ; éclair|éclair au chocolat/chou à la crème/profiteroles/religieuse/paris-brest/mille-feuille|millefeuille/saint-honoré ; tiramisu ; cheesecake ; beignet/donut/churros/bugnes ; clafoutis/far breton/kouign-amann/cannelé ; baba au rhum ; opéra/fraisier/framboisier/forêt noire ; couronne des rois|brioche des rois ; panettone/kouglof/stollen
gluten gras sucre > baklava/corne de gazelle/makrout/pâtisserie orientale ; barre de céréales|barre protéinée
gras sucre oeuf > macaron
laitier oeuf sucre gras > crème brûlée/île flottante/crème anglaise/œufs au lait/crème caramel
feculent laitier gras > gratin dauphinois ; purée|purée de pomme de terre|purée maison|aligot ; truffade ; gratin|gratin de pommes de terre
feculent laitier gras viande > tartiflette ; raclette ; hachis parmentier|parmentier ; parmentier de canard
feculent laitier gras > risotto ; risotto aux champignons ; fondue savoyarde sans pain
gluten laitier gras > fondue|fondue savoyarde ; pâtes au fromage|mac and cheese|macaroni au fromage|gratin de pâtes ; croque-monsieur végétarien|grilled cheese ; ravioli au fromage|raviolis au fromage|ravioles|tortellini au fromage
gluten laitier gras viande > croque-monsieur|croque monsieur|croque ; pâtes carbonara|carbonara ; lasagnes|lasagne|lasagnes bolognaise|cannelloni ; flammekueche|tarte flambée ; endives au jambon ; coquillettes jambon fromage ; welsh ; pizza quatre fromages jambon ; pizza reine|pizza hawaïenne|pizza jambon ; tortellini|ravioli|raviolis
gluten laitier gras viande oeuf > quiche lorraine|quiche|tarte salée ; croque-madame|croque madame ; cake salé|cake au jambon|cake aux olives
gluten laitier gras legume > pizza|pizza margherita|calzone ; pizza végétarienne ; quiche aux légumes|tarte aux légumes|tarte aux poireaux|flamiche
laitier gras legume > gratin de légumes|gratin de courgettes|gratin de chou-fleur|gratin d'aubergines|aubergines à la parmesane|parmigiana ; tzatziki ; salade grecque ; tomate mozzarella|tomates mozzarella|tomate mozza|caprese
gluten laitier gras viande epice > pizza pepperoni|pizza chorizo|pizza orientale ; tacos|tacos français|french tacos
gluten viande legume > spaghetti bolognaise|pâtes bolognaise|bolognaise|sauce bolognaise|pâtes bolo ; couscous poulet
gluten viande legume legumineuse epice > couscous|couscous royal
gluten viande gras laitier legume > burger|hamburger|cheeseburger|big mac|mcdo|mac do|mac donald|macdo|burger king|whopper|double cheese ; kebab|döner|doner|grec frites ; club sandwich ; bagel au saumon fromage
gluten viande gras > hot-dog|hot dog ; jambon-beurre|jambon beurre|sandwich jambon beurre ; friand|feuilleté à la saucisse|saucisse briochée|pâté en croûte|pâté croûte ; samoussa/samosa ; nems|nem|rouleau impérial ; gyoza|gyozas|raviolis vapeur|bouchées vapeur|dim sum|raviolis chinois|bao ; vol-au-vent|bouchée à la reine
gluten poisson gras legume > sandwich au thon|sandwich thon crudités|pan bagnat|wrap au thon
gluten viande gras legume > sandwich au poulet|sandwich poulet crudités|wrap au poulet|sandwich poulet
gluten viande cru gras legume > salade césar|salade caesar
poisson cru legume oeuf > salade niçoise
viande legume feculent > pot-au-feu|pot au feu ; blanquette de veau à l'ancienne|navarin ; bœuf bourguignon|bourguignon/bœuf aux carottes/daube ; tajine|tajine de poulet|tajine d'agneau ; tomates farcies|courgettes farcies|légumes farcis ; poulet basquaise|osso bucco|osso buco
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
laitier > whey|shaker|shaker protéiné|protéines|protéine en poudre
gras > lait d'amande|lait végétal|boisson végétale
feculent > lait de riz|lait d'avoine
sucre > gelée|dragibus
legumineuse gluten > steak végétal|steak de soja|galette végétale|boulettes végétales
gluten > gluten
laitier > lactose
- > chicorée ; doliprane|paracétamol|efferalgan ; spasfon|spasfon lyoc ; smecta ; probiotiques|probiotique|ultra levure ; ibuprofène|advil|nurofen|aspirine|anti-inflammatoire
cafeine > ricoré
cafeine laitier sucre > chaï latte|chai latte|chaï ; mokaccino|mocha
alcool sucre > apérol|apérol spritz|hugo|hugo spritz ; piña colada ; vin chaud ; muscat|sauternes|monbazillac
alcool gluten sucre > panaché|monaco|picon bière ; desperados
sucre > cocktail sans alcool|virgin mojito|mocktail|virgin colada ; diabolo|diabolo menthe ; citronnade ; eau aromatisée|sirop à l'eau ; glace à l'eau|granité|mister freeze ; marrons glacés|crème de marron ; kombucha ; cacao|poudre de cacao
sucre fruit > nectar|nectar d'abricot ; açaï bowl|acai bowl ; pâte de coing
sucre laitier > lait concentré ; actimel|yakult
sucre laitier gluten > ovomaltine
gras sucre > calisson ; caramel au beurre salé
gras sucre laitier > truffe au chocolat|truffes au chocolat|papillote au chocolat|papillotes chocolat|ferrero|rocher au chocolat ; parfait glacé|nougat glacé|vacherin glacé|omelette norvégienne
sucre feculent > mochi ; popcorn sucré|popcorn caramel
fruit > fruit du dragon|pitaya ; kumquat ; mirabelle|reine-claude|quetsche ; coing ; physalis ; açaï
legume > macédoine ; pois gourmands|pois gourmand|mange-tout ; tomates séchées ; chou chinois|bok choy|pak choï|pak choi ; jus de tomate|jus de légumes|jus de carotte ; cœur de palmier|cœurs de palmier ; salsa|sauce salsa ; truffe ; quorn ; haricots beurre ; cresson ; patisson|courge spaghetti ; julienne de légumes ; soupe chinoise|soupe thaï
legume gras > caviar d'aubergine|baba ganoush ; chips de légumes ; poireaux vinaigrette
legume cru > pickles|légumes marinés ; salade de tomates|salade de concombre|salade de carottes|salade d'endives
legume legumineuse feculent > buddha bowl
laitier gras > cancoillotte ; stracciatella ; escargots|escargots au beurre ; sauce blanche|sauce au yaourt|sauce fromagère
gras > chia pudding|pudding de chia ; sauce tartare ; sauce au beurre
viande > rognons|abats|tripes|langue de bœuf|ris de veau ; chapon|poularde ; caille ; autruche ; bouillon de poulet|bouillon de bœuf
viande gras > paupiettes|paupiette de veau ; jarret de porc|jambonneau ; lard
viande legume gras > chou farci ; salade landaise|salade de gésiers|gésiers
viande gluten gras > corn dog ; empanada|empanadas ; tourte|tourte à la viande ; katsu|poulet katsu|tonkatsu ; pastilla ; brick|bricks ; lahmacun|pizza turque ; gyros ; feuilleté au jambon
viande gluten gras laitier > boulettes suédoises ; panini ; escalope à la crème|escalope normande ; crêpe jambon fromage|crêpe salée|galette jambon fromage ; croissant au jambon
viande feculent > donburi
viande gluten gras epice feculent > katsu curry
viande legume legumineuse gluten epice > chorba|harira
viande sucre gras > porc au caramel|porc aigre-doux ; poulet général tao|poulet aigre-doux ; canard à l'orange|canard laqué
poisson gluten gras laitier oeuf > quenelles|quenelle
poisson gras > rillettes de thon|rillettes de poisson|rillettes de saumon
poisson gluten gras > lasagnes au saumon ; toast au saumon|toasts au saumon|blinis au saumon
poisson laitier gras gluten > pâtes au saumon ; feuilleté au saumon|koulibiac
gluten > croûtons ; ciabatta ; pain burger|pain à burger|bun ; pain azyme ; soba ; crumpet ; pain au levain
gluten gras > focaccia|foccacia|fougasse ; tuc|biscuits apéritifs|gâteaux apéro|petits fours|bouchées apéritif|toasts apéritif|canapés ; tempura
gluten legume gras > onion rings ; pissaladière|tarte à l'oignon
gluten feculent > gnocchi|gnocchis
gluten fruit gras > avocado toast|toast à l'avocat|tartine avocat
gluten laitier gras > roulé au fromage|feuilleté au fromage ; pâtes au beurre ; pain au lait|pain viennois ; palmier|arlette
gluten legume epice > pâtes arrabiata|penne arrabiata
gluten legume legumineuse > couscous végétarien|couscous de légumes
feculent legume > poêlée campagnarde
feculent legume cru legumineuse > salade de quinoa
feculent gras > nachos|tortilla chips|doritos|chips de maïs ; galette de pomme de terre|galettes de pomme de terre
feculent gras epice > patatas bravas
feculent laitier gras gluten > arancini
legumineuse gras > curly ; socca|panisse ; mezze|mezzé|mezzés
legumineuse sucre > pâte de haricot rouge|dorayaki
oeuf laitier gras > œuf cocotte|œufs cocotte
oeuf gluten gras > brick à l'œuf ; œuf bénédicte|œufs bénédicte
`;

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
  { meal: 'petitdej', name: 'Galettes banane', text: 'Galette de riz, banane, tisane', tip: 'Écrase la banane mûre sur les galettes, avec une pincée de sel.' },
  { meal: 'petitdej', name: 'Omelette du dimanche', text: 'Omelette, pomme de terre, jambon', tip: 'Avec des restes de pommes de terre vapeur, juste dorés.' },
  { meal: 'petitdej', name: 'Porridge aux myrtilles', text: "Flocons d'avoine, lait d'amande, myrtille", tip: 'Laisse gonfler les flocons 5 minutes hors du feu, ils seront plus doux.' },
  { meal: 'dejeuner', name: 'Wok tout calme', text: 'Nouilles de riz, poulet, carotte, courgette', tip: 'Un peu d\'huile, du sel et du gingembre. Ni ail ni piment.' },
  { meal: 'dejeuner', name: 'Salade de riz tiède', text: 'Riz, thon, haricots verts, œuf dur', tip: 'Thon au naturel, filet d\'huile d\'olive et quelques herbes.' },
  { meal: 'dejeuner', name: 'Dinde et purée douce', text: 'Dinde, purée de carotte, riz', tip: 'Mixe les carottes avec un peu d\'huile d\'olive, sans crème.' },
  { meal: 'dejeuner', name: 'Truite au four', text: 'Truite, pomme de terre, épinard', tip: 'En papillote avec des herbes, 15 minutes suffisent.' },
  { meal: 'diner', name: 'Velouté de courgette', text: 'Soupe, pomme de terre, jambon', tip: 'Courgette sans la peau et une pomme de terre pour le crémeux, sans crème.' },
  { meal: 'diner', name: 'Millet et poulet', text: 'Millet, poulet, potiron', tip: 'Le millet cuit en 15 minutes et change du riz.' },
  { meal: 'diner', name: 'Omelette du soir', text: 'Omelette, courgette, pain sans gluten', tip: 'Courgette fondue à la poêle avant d\'ajouter les œufs.' },
  { meal: 'diner', name: 'Riz au bouillon', text: 'Bouillon, riz, œuf poché, carotte', tip: 'La version express quand tu n\'as envie de rien.' },
  { meal: 'collation', name: 'Clémentine et tisane', text: 'Clémentine, tisane', tip: 'Simple, frais, et ça sent bon.' },
  { meal: 'collation', name: 'Galette et jambon', text: 'Galette de riz, jambon', tip: 'Pour les petites faims salées.' },
  { meal: 'collation', name: 'Fraises toutes simples', text: 'Fraise', tip: 'Une petite poignée, sans sucre ajouté.' },
  { meal: 'collation', name: 'Œuf de secours', text: 'Œuf dur', tip: 'Il cale bien quand la faim arrive avant le dîner.' },
];
