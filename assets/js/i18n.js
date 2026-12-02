/* Ghost Studio — language switch.
   The portfolio opens in French (default). A small FR / EN button in the bar switches to English.
   Texts are written in English in the templates; this file translates what is shown into French.
   Client mock-ups (posts, stories, site previews) keep their own language. */
(function () {
  'use strict';

  var KEY = 'gs-lang';
  var lang = 'fr';
  try { lang = localStorage.getItem(KEY) === 'en' ? 'en' : 'fr'; } catch (e) {}
  var q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'fr') lang = q;
  document.documentElement.lang = lang;

  var FR = {
    // Bar & menu
    'Skip to content': 'Aller au contenu',
    'Studio': 'Studio',
    'Web': 'Web',
    'Social': 'Social',
    'Start a project': 'Démarrer un projet',
    'Booking new projects for early 2027': 'Nouveaux projets dès début 2027',
    'Ghost Studio, home': 'Ghost Studio, accueil',
    'Main': 'Principal',
    'Mobile': 'Mobile',
    'Open menu': 'Ouvrir le menu',
    'Close menu': 'Fermer le menu',
    'Please turn on JavaScript to see the portfolio.': 'Activez JavaScript pour voir le portfolio.',

    // Hero & stack
    'This is how we': 'Voici comment',
    'Build your brand': 'On construit votre marque',
    'Listen': 'Écouter',
    'Shape': 'Façonner',
    'Build': 'Construire',
    'Contact': 'Contact',
    'Hand over': 'Transmettre',
    'Shift': 'Faites',
    'your ideas': 'évoluer vos idées',
    'Into real': 'en vraie',
    'growth': 'croissance',
    'Don’t wait for the perfect moment. Bring the idea; we design it, build it and launch it with you.': 'N’attendez pas le moment parfait. Apportez l’idée : on la conçoit, on la construit et on la lance avec vous.',

    // Studio (Listen)
    'Who are we?': 'Qui sommes-nous ?',
    'A small team of designers and developers. We let the work do the talking — hence the ghost.': 'Une petite équipe de designers et de développeurs. On laisse le travail parler pour nous — d’où le fantôme.',
    'Websites and social media for brands that care how things look. One team, from first call to launch day.': 'Sites web et réseaux sociaux pour les marques qui soignent leur image. Une seule équipe, du premier appel au jour du lancement.',
    'Work with us': 'Travailler avec nous',
    'Design': 'Design',
    'Websites': 'Sites web',
    'Landing pages': 'Landing pages',
    'E-commerce': 'E-commerce',
    'Booking': 'Réservation',
    'What can we do for': 'Que pouvons-nous faire pour',
    'you?': 'vous ?',
    'Design systems': 'Design systems',
    'Social media': 'Réseaux sociaux',
    'Feed & stories': 'Feed & stories',
    'Ads': 'Publicités',
    'What we offer': 'Ce que nous proposons',
    'And for social media': 'Et pour les réseaux sociaux',
    'How a project runs': 'Comment se déroule un projet',
    'A first call and a short brief. We ask what success looks like and who it is for.': 'Un premier appel et un brief court. On vous demande à quoi ressemble la réussite et à qui s’adresse le projet.',
    'Direction boards, then real pages. You see the work in a browser and on a phone from week two.': 'Des planches de direction, puis de vraies pages. Vous voyez le travail dans un navigateur et sur téléphone dès la deuxième semaine.',
    'We design and develop in the same team, so nothing gets lost between Figma and code.': 'On conçoit et on développe dans la même équipe, donc rien ne se perd entre Figma et le code.',
    'Templates, guidelines and training, so your team can keep going without us.': 'Templates, guidelines et formation, pour que votre équipe puisse continuer sans nous.',

    // Web (Shape)
    'We build websites': 'On construit des sites',
    '— not just pages': '— pas juste des pages',
    'Each project is designed and built in one team, from the brand to the code. Pick a folder to open the project.': 'Chaque projet est conçu et construit par une seule équipe, de la marque au code. Choisissez un dossier pour ouvrir le projet.',
    'Case study': 'Étude de cas',
    'The brief, the build and the result': 'Le brief, la réalisation et le résultat',
    'Live demo': 'Démo en direct',
    'Click through the site, desktop & mobile': 'Parcourez le site, sur ordinateur et mobile',

    // Social (Build)
    'What can we': 'Que pouvons-nous',
    'post for you?': 'publier pour vous ?',
    'Feeds planned as one composition, campaigns with a clear idea, and template systems your team can run every week. The cream notes are our latest campaigns.': 'Des feeds pensés comme une seule composition, des campagnes avec une idée claire et des systèmes de templates que votre équipe utilise chaque semaine. Les notes crème sont nos dernières campagnes.',
    'Instagram grids': 'Grilles Instagram',
    'Stories': 'Stories',
    'Carousels': 'Carrousels',
    'Product ads': 'Publicités produit',
    'Campaign launches': 'Lancements de campagne',
    'Content calendars': 'Calendriers de contenu',
    'Story templates': 'Templates de stories',
    'Social identity': 'Identité sociale',

    // Contact
    'How can we help you': 'Comment pouvons-nous vous aider',
    'Pick a note and it opens in your email, ready to send. Or simply write your own.': 'Choisissez une note : elle s’ouvre dans votre messagerie, prête à envoyer. Ou écrivez simplement la vôtre.',
    'We need a website that actually brings in clients.': 'Il nous faut un site qui attire vraiment des clients.',
    'Our online store looks fine, but it doesn’t sell.': 'Notre boutique en ligne est jolie, mais elle ne vend pas.',
    'Guests should be able to book us without calling.': 'Nos clients devraient pouvoir réserver sans appeler.',
    'Can you plan and design our Instagram feed for the launch?': 'Pouvez-vous planifier et designer notre feed Instagram pour le lancement ?',
    'I have an idea. I just don’t know where to start.': 'J’ai une idée. Je ne sais juste pas par où commencer.',
    '— Business website': '— Site vitrine',
    '— E-commerce': '— E-commerce',
    '— Booking platform': '— Plateforme de réservation',
    '— Social media design': '— Design réseaux sociaux',
    '— Something new': '— Autre chose',
    'Business website': 'Site vitrine',
    'Booking platform': 'Plateforme de réservation',
    'Something new': 'Autre chose',
    'Send': 'Envoyer',
    'Creative ideas. Digital experiences.': 'Idées créatives. Expériences digitales.',

    // 404
    'Nothing here': 'Rien ici',
    'This page has vanished, or it never existed. The work is still on the home page.': 'Cette page a disparu, ou elle n’a jamais existé. Le travail est toujours sur la page d’accueil.',
    'Go to the home page': 'Aller à l’accueil',
    'Not found — Ghost Studio': 'Introuvable — Ghost Studio',
    'Ghost Studio — Creative ideas. Digital experiences.': 'Ghost Studio — Idées créatives. Expériences digitales.',

    // Project page
    'Web design & development': 'Design & développement web',
    'Social media design': 'Design réseaux sociaux',
    'Client': 'Client',
    'Year': 'Année',
    'Services': 'Services',
    'Technology': 'Technologies',
    'Platforms': 'Plateformes',
    'Open the live demo': 'Ouvrir la démo',
    'Project files': 'Fichiers du projet',
    'The brief and the build': 'Le brief et la réalisation',
    'Next project': 'Projet suivant',
    'About the project': 'À propos du projet',
    'Colour and typography': 'Couleurs et typographie',

    // Demo page
    'Back to the work': 'Retour aux projets',
    'Desktop': 'Ordinateur',
    'Preview size': 'Taille de l’aperçu',
    'Open full screen': 'Plein écran',
    'This is what your clients will see. Scroll inside the preview, then switch to mobile.': 'Voici ce que vos clients verront. Faites défiler l’aperçu, puis passez en mobile.',
    'This is the real website. Click through every page, then switch to mobile.': 'C’est le vrai site. Parcourez chaque page, puis passez en mobile.',
    'Read the case study': 'Lire l’étude de cas',
    'Start a similar project': 'Lancer un projet similaire',

    // Project categories
    'Estate website & bookings': 'Site de domaine & réservations',
    'E-commerce website': 'Site e-commerce',
    'Flower shop e-commerce': 'E-commerce de fleuriste',
    'Product website': 'Site produit',
    'Architect portfolio website': 'Portfolio d’architecte',
    'Brand website & shop': 'Site de marque & boutique',
    'Instagram campaign': 'Campagne Instagram',
    'Launch campaign & carousels': 'Campagne de lancement & carrousels',
    'Product advertising': 'Publicité produit',
    'Social media visual identity': 'Identité visuelle réseaux sociaux',



    // Thérapy by Lina Khouili
    'Cosmetics brand redesign': 'Refonte d’une marque de cosmétiques',
    'A cinematic redesign for a natural cosmetics brand: each product line gets its own film, colour and ritual, with the live catalogue built in.': 'Une refonte cinématographique pour une marque de cosmétiques naturels : chaque gamme a son film, sa couleur et son rituel, avec le vrai catalogue intégré.',
    'Thérapy by Lina Khouili, natural cosmetics, Tunisia': 'Thérapy by Lina Khouili, cosmétiques naturels, Tunisie',
    'Art direction, Web design, Front-end development, Video editing': 'Direction artistique, Web design, Développement front-end, Montage vidéo',
    'How do you redesign a natural cosmetics brand so every product line feels like its own ritual, without touching the store that already sells?': 'Comment repenser une marque de cosmétiques naturels pour que chaque gamme devienne un rituel, sans toucher à la boutique qui vend déjà ?',
    'The home page reads like a short film in five chapters: Hair, Face, Body, Authentics and Accessories. Each chapter takes its colour from the brand’s own product film, from the champagne of the Huile Lavante to the olive of the henna ritual, and the page lights up in that tone as you scroll.': 'La page d’accueil se lit comme un court film en cinq chapitres : Hair, Face, Body, Authentics et Accessories. Chaque chapitre prend sa couleur dans le film produit de la marque, du champagne de l’Huile Lavante à l’olive du rituel au henné, et la page s’éclaire de ce ton au fil du défilement.',
    'The boutique holds the 65 live products with their prices in dinars, sale prices, filters and search. A product drawer shows the description, how to use it and the full composition, and “Ajouter au panier” goes straight to the existing WooCommerce store, so the cart, checkout and payment keep working as before.': 'La boutique contient les 65 produits en ligne avec leurs prix en dinars, les promotions, des filtres et une recherche. Un panneau produit montre la description, le mode d’emploi et la composition complète, et « Ajouter au panier » mène directement à la boutique WooCommerce existante : panier, commande et paiement fonctionnent comme avant.',
    '5 product chapters, 4 brand films': '5 chapitres produits, 4 films de marque',
    '65 live products with filters, search and a product drawer': '65 produits en ligne avec filtres, recherche et panneau produit',
    'Cart and checkout stay on the existing WooCommerce store': 'Panier et commande restent sur la boutique WooCommerce existante',
    'Hair chapter': 'Chapitre Hair',
    'Authentics ritual': 'Rituel Authentics',
    'Boutique': 'Boutique',
    'Product drawer': 'Panneau produit',
    'Body chapter, mobile': 'Chapitre Body, mobile',

    // Varenne
    'Accounting firm website': 'Site de cabinet d’expertise comptable',
    'A calm, figures-first website for a Paris accounting firm, with an online fee simulator that feeds straight into the appointment form.': 'Un site calme où les chiffres sont les héros, pour un cabinet d’expertise comptable parisien, avec un simulateur d’honoraires relié directement au formulaire de rendez-vous.',
    'Varenne Expertise, chartered accounting firm, Paris 7e': 'Varenne Expertise, cabinet d’expertise comptable, Paris 7e',
    'Art direction, Web design, Development, Motion': 'Direction artistique, Web design, Développement, Motion',
    'How does an accounting firm stand out from stock photos and blue palettes, and turn visitors into appointment requests?': 'Comment un cabinet comptable peut-il se démarquer des photos de stock et des palettes bleues, et transformer ses visiteurs en demandes de rendez-vous ?',
    'Most accounting websites lean on stock photography and blue palettes. Varenne goes editorial instead: anthracite, paper white and warm neutrals, oversized figures, a ledger-grid motif and one signal green reserved for positive numbers.': 'La plupart des sites comptables misent sur des photos de stock et des palettes bleues. Varenne choisit l’éditorial : anthracite, blanc papier et neutres chauds, chiffres surdimensionnés, motif de grille comptable et un seul vert réservé aux chiffres positifs.',
    'The home page tells one story: a pinned scroll sequence turns a shoebox of receipts into a reconciled ledger, then a live dashboard. Visitors estimate their monthly fee in the simulator and book a first call with the amount already filled in.': 'La page d’accueil raconte une seule histoire : au défilement, une boîte à chaussures de justificatifs devient un grand livre rapproché, puis un tableau de bord en direct. Les visiteurs estiment leurs honoraires mensuels dans le simulateur et réservent un premier échange avec le montant déjà renseigné.',
    'Fee simulator linked to the appointment form': 'Simulateur d’honoraires relié au formulaire de rendez-vous',
    '6 service pages, team, FAQ and contact': '6 pages de missions, équipe, FAQ et contact',
    'Lighthouse 100 on performance, SEO and best practices': 'Lighthouse 100 en performance, SEO et bonnes pratiques',
    'Home': 'Accueil',
    'Scroll story': 'Histoire au défilement',
    'Missions': 'Missions',
    'Missions, hover preview': 'Missions, aperçu au survol',
    'Fee simulator': 'Simulateur d’honoraires',
    'The firm': 'Le cabinet',
    'Appointment form': 'Formulaire de rendez-vous',
    'Appointment confirmed': 'Rendez-vous confirmé',
    'Real screens of the website, page by page. Scroll inside the preview, then switch to mobile.': 'Les vrais écrans du site, page par page. Faites défiler l’aperçu, puis passez en mobile.',

    // Château Montclair
    'A quiet, editorial website for a family wine estate, bringing the wines, the guest rooms and the tasting visits under one roof.': 'Un site calme et éditorial pour un domaine viticole familial, qui réunit les vins, les chambres d’hôtes et les visites de dégustation sous un même toit.',
    'Château Montclair, wine estate & guest house': 'Château Montclair, domaine viticole & maison d’hôtes',
    'Art direction, Web design, Booking UX, Development': 'Direction artistique, Web design, UX de réservation, Développement',
    'How do we bring a wine estate, its rooms and its tastings into one place guests actually book from?': 'Comment réunir un domaine viticole, ses chambres et ses dégustations en un seul endroit où les clients réservent vraiment ?',
    'Montclair had three separate websites: one for the wine, one for the rooms and one for weddings. We brought them together around the estate itself, with long photographic pages for each season and a single booking flow for stays and tastings.': 'Montclair avait trois sites séparés : un pour le vin, un pour les chambres et un pour les mariages. Nous les avons réunis autour du domaine lui-même, avec de longues pages photographiques pour chaque saison et un seul parcours de réservation pour les séjours et les dégustations.',
    'The site is built in React with a headless CMS the family edits themselves. Room availability and tasting slots come from their booking system, and the wine shop connects to their existing Shopify store.': 'Le site est construit en React avec un CMS headless que la famille modifie elle-même. Les disponibilités des chambres et les créneaux de dégustation viennent de leur système de réservation, et la boutique de vins est reliée à leur boutique Shopify existante.',
    'Direct room bookings up 63%': 'Réservations directes de chambres : +63 %',
    'One site instead of three': 'Un seul site au lieu de trois',

    // Maison Olea
    'A slow, sun-washed online store for a family olive oil house, built around harvest stories rather than discount banners.': 'Une boutique en ligne lente et ensoleillée pour une maison d’huile d’olive familiale, construite autour des histoires de récolte plutôt que des bannières de promotion.',
    'Maison Olea, olive oil house': 'Maison Olea, maison d’huile d’olive',
    'Art direction, Web design, Front-end development, Shopify integration': 'Direction artistique, Web design, Développement front-end, Intégration Shopify',
    'How can a small olive oil house sell online without looking like every other shop?': 'Comment une petite maison d’huile d’olive peut-elle vendre en ligne sans ressembler à toutes les autres boutiques ?',
    'Maison Olea sells three oils from one grove. The old site looked like every other shop, so we rebuilt it around the harvest calendar: each oil gets its own season, tasting notes and a long editorial page.': 'Maison Olea vend trois huiles issues d’une seule oliveraie. L’ancien site ressemblait à toutes les autres boutiques : nous l’avons reconstruit autour du calendrier de récolte. Chaque huile a sa saison, ses notes de dégustation et une longue page éditoriale.',
    'The storefront runs on a headless Shopify setup with a React front end. Product pages load in under a second on mobile, and the subscription flow was cut from five steps to two.': 'La boutique tourne sur Shopify en headless avec un front-end React. Les pages produit se chargent en moins d’une seconde sur mobile, et le parcours d’abonnement est passé de cinq étapes à deux.',
    'Mobile conversion up 41%': 'Conversion mobile : +41 %',
    'Subscription sign-ups doubled in the first harvest': 'Abonnements doublés dès la première récolte',

    // Maison Pétale
    'A complete online flower shop: catalogue, product sizes, a bouquet builder, cart, checkout and an admin dashboard the boutique runs itself.': 'Une boutique de fleurs en ligne complète : catalogue, tailles de produits, atelier de bouquets, panier, commande et un tableau de bord que la boutique gère elle-même.',
    'Maison Pétale, flower boutique (white-label platform by Ghost Process)': 'Maison Pétale, boutique de fleurs (plateforme en marque blanche par Ghost Process)',
    'E-commerce design, Development, Admin dashboard, Bilingual FR / AR': 'Design e-commerce, Développement, Tableau de bord admin, Bilingue FR / AR',
    'Can a small flower boutique run a real online shop, in French and Arabic, and manage it alone without touching code?': 'Une petite boutique de fleurs peut-elle tenir une vraie boutique en ligne, en français et en arabe, et la gérer seule sans toucher au code ?',
    'Customers browse 21 bouquets across categories and collections, filter and sort them, pick a size (S, M or L) and check out with cash on delivery or a WhatsApp confirmation. Delivery fees follow the zone, and delivery becomes free above a set amount.': 'Les clients parcourent 21 bouquets par catégories et collections, les filtrent et les trient, choisissent une taille (S, M ou L) et commandent avec paiement à la livraison ou confirmation WhatsApp. Les frais de livraison dépendent de la zone, et la livraison devient gratuite au-delà d’un certain montant.',
    'In the bouquet atelier the customer chooses stems one by one and watches the bouquet draw itself with a live price. The shop switches between French and Arabic with a full right-to-left layout. Behind it, an admin dashboard handles orders, stock, products, custom requests and every brand setting, from the name and colours to delivery zones.': 'Dans l’atelier, le client choisit les tiges une à une et voit le bouquet se dessiner avec le prix en direct. La boutique passe du français à l’arabe avec une mise en page entièrement de droite à gauche. En coulisses, un tableau de bord gère les commandes, le stock, les produits, les demandes sur mesure et tous les réglages de la marque, du nom et des couleurs aux zones de livraison.',
    '21 products, 8 categories, 6 collections': '21 produits, 8 catégories, 6 collections',
    'French and Arabic, full right-to-left layout': 'Français et arabe, mise en page de droite à gauche',
    'Bouquet builder with live price': 'Atelier de bouquets avec prix en direct',
    'Admin dashboard: orders, stock, products, settings': 'Tableau de bord : commandes, stock, produits, réglages',

    // Halden
    'A calm, confident marketing site for a bank built for freelancers, with live product previews instead of stock photos.': 'Un site marketing calme et assuré pour une banque pensée pour les freelances, avec de vrais aperçus du produit au lieu de photos de stock.',
    'Halden, banking for freelancers': 'Halden, la banque des freelances',
    'Web design, Design system, Interaction design, Development': 'Web design, Design system, Design d’interaction, Développement',
    'How do you explain business banking to freelancers without sounding like a spreadsheet?': 'Comment expliquer la banque professionnelle aux freelances sans ressembler à un tableur ?',
    'Halden needed to explain invoicing, tax pots and payouts without sounding like a spreadsheet. We designed the site around the product itself: every section shows the real interface doing one job.': 'Halden devait expliquer la facturation, les réserves pour impôts et les virements sans ressembler à un tableur. Nous avons conçu le site autour du produit lui-même : chaque section montre la vraie interface en train de faire une tâche.',
    'Built as a static React site with interactive product demos, a pricing calculator and a component library the Halden team now uses for every new page.': 'Un site React statique avec des démos produit interactives, un simulateur de prix et une bibliothèque de composants que l’équipe Halden utilise désormais pour chaque nouvelle page.',
    'Sign-up rate up 28%': 'Taux d’inscription : +28 %',
    'Pages shipped by the in-house team: 34': 'Pages publiées par l’équipe interne : 34',

    // Inès Marzouki
    'A portfolio for an independent architect in Tunis, designed like a set of drawing sheets: grid paper, title blocks, dimension lines and one Sidi Bou Saïd blue.': 'Un portfolio pour une architecte indépendante à Tunis, conçu comme un jeu de planches : papier quadrillé, cartouches, lignes de cote et un seul bleu Sidi Bou Saïd.',
    'Inès Marzouki, independent architect, Tunis': 'Inès Marzouki, architecte indépendante, Tunis',
    'Web design, Development, Copywriting': 'Web design, Développement, Rédaction',
    'How do you show an architect who draws every plan herself and follows every site in person?': 'Comment montrer une architecte qui dessine chaque plan elle-même et suit chaque chantier en personne ?',
    'Every page is a numbered sheet, from A-01 Index to A-05 Contact. Each project pairs the built photograph with the ground-floor plan she drew, generated in the browser so the drawings stay sharp at any size.': 'Chaque page est une planche numérotée, de A-01 Index à A-05 Contact. Chaque projet associe la photo du bâtiment au plan du rez-de-chaussée qu’elle a dessiné, généré dans le navigateur pour rester net à toutes les tailles.',
    'The site opens with a section drawing that traces itself, then lets visitors filter the work, browse services and fees, read the FAQ and send an enquiry through a form that checks every field before it is sent.': 'Le site s’ouvre sur une coupe qui se dessine toute seule, puis permet de filtrer les projets, de consulter les services et honoraires, de lire la FAQ et d’envoyer une demande via un formulaire qui vérifie chaque champ avant l’envoi.',
    '5 pages: Index, Work, About, Services, Contact': '5 pages : Index, Projets, À propos, Services, Contact',
    '6 projects, each with its own drawn plan': '6 projets, chacun avec son propre plan',
    'Enquiry form with field-by-field checks': 'Formulaire de demande vérifié champ par champ',

    // Rove Coffee
    'A loud, warm website for a specialty roaster, with a coffee finder quiz and a subscription shop.': 'Un site chaleureux et affirmé pour un torréfacteur de spécialité, avec un quiz pour trouver son café et une boutique d’abonnements.',
    'Rove Coffee Co., specialty roaster': 'Rove Coffee Co., torréfacteur de spécialité',
    'Web design, Development, Quiz UX, Copywriting': 'Web design, Développement, UX du quiz, Rédaction',
    'How do we help people choose a coffee they have never tasted?': 'Comment aider les gens à choisir un café qu’ils n’ont jamais goûté ?',
    'Rove roasts bright, fruity coffee and wanted a site with the same energy. We pushed big type, saturated orange and playful product shots, then balanced it with a very simple shop.': 'Rove torréfie un café vif et fruité et voulait un site avec la même énergie. Nous avons misé sur une grande typographie, un orange saturé et des photos produit ludiques, équilibrés par une boutique très simple.',
    'The coffee finder asks four questions and recommends a bag. It now starts one in three subscriptions.': 'Le quiz pose quatre questions et recommande un paquet. Il est aujourd’hui à l’origine d’un abonnement sur trois.',
    '1 in 3 subscriptions start in the finder': '1 abonnement sur 3 commence par le quiz',
    'Average order value up 22%': 'Panier moyen : +22 %',

    // FORMA
    'A story system for the opening of a reformer pilates studio: ten templates, one visual language of plum, blush and lime with soft 3D objects.': 'Un système de stories pour l’ouverture d’un studio de pilates reformer : dix templates, un seul langage visuel prune, rose poudré et citron vert, avec des objets 3D tout en douceur.',
    'Social identity, Story templates, 3D art direction': 'Identité sociale, Templates de stories, Direction artistique 3D',
    'Instagram stories': 'Stories Instagram',
    'Launch': 'Lancement',
    'Class spotlight': 'Cours à la une',
    'Poll': 'Sondage',
    'Countdown': 'Compte à rebours',
    'First-class offer': 'Offre premier cours',
    'Tips': 'Conseils',
    'Timetable': 'Planning',
    'Q&A': 'Questions-réponses',
    'Open house': 'Portes ouvertes',
    'Memberships': 'Abonnements',
    'How do you open a pilates studio on Instagram so it feels calm and premium, and still fills the first classes?': 'Comment ouvrir un studio de pilates sur Instagram avec une image calme et haut de gamme, tout en remplissant les premiers cours ?',
    'The identity rests on three things: a deep plum and blush palette with one electric lime accent, a bold sans paired with a light italic serif, and soft 3D spheres and rings that echo pilates equipment.': 'L’identité repose sur trois choses : une palette prune profond et rose poudré avec un seul accent citron vert électrique, une linéale grasse associée à une serif italique légère, et des sphères et anneaux 3D qui rappellent le matériel de pilates.',
    'From that we built ten story templates the studio can reuse every week: launch, class spotlight, poll, countdown, first-class offer, tips, timetable, Q&A, open-house event and memberships.': 'À partir de là, nous avons créé dix templates de stories que le studio réutilise chaque semaine : lancement, cours à la une, sondage, compte à rebours, offre premier cours, conseils, planning, questions-réponses, portes ouvertes et abonnements.',
    '10 story templates, 1080 × 1920': '10 templates de stories, 1080 × 1920',
    'Palette: plum, blush, lime': 'Palette : prune, rose poudré, citron vert',
    'Reusable every week by the studio': 'Réutilisables chaque semaine par le studio',

    // Slow Mornings
    'A three-week autumn campaign for Rove: feed, stories and a recipe carousel built around the first coffee of the day.': 'Une campagne d’automne de trois semaines pour Rove : feed, stories et un carrousel recette autour du premier café de la journée.',
    'Campaign concept, Feed planning, Post & story design, Template system': 'Concept de campagne, Planification du feed, Design de posts & stories, Système de templates',
    'Instagram feed, Stories, Carousels': 'Feed Instagram, Stories, Carrousels',
    'How do we launch an autumn blend so the whole feed tells one story?': 'Comment lancer un mélange d’automne pour que tout le feed raconte une seule histoire ?',
    'Slow Mornings launched Rove’s autumn blend. We planned the feed as one composition, so the grid reads as a pattern from a distance and as single posts up close.': 'Slow Mornings a lancé le mélange d’automne de Rove. Nous avons pensé le feed comme une seule composition : de loin, la grille forme un motif ; de près, chaque post se lit seul.',
    'The campaign ran across 18 posts, 24 stories and four carousels, with a reusable template set handed over to Rove’s in-house team.': 'La campagne a compté 18 posts, 24 stories et quatre carrousels, avec un jeu de templates réutilisables transmis à l’équipe interne de Rove.',

    // Pulse Run Club
    'Launch content for a city run club: race-day carousels, bold route posters and stories that work as weekly reminders.': 'Du contenu de lancement pour un club de course urbain : carrousels jour de course, affiches de parcours percutantes et stories qui servent de rappels hebdomadaires.',
    'Visual identity for social, Carousel design, Story templates, Motion guidelines': 'Identité visuelle sociale, Design de carrousels, Templates de stories, Guidelines motion',
    'Instagram, Strava club, Posters': 'Instagram, Club Strava, Affiches',
    'How do we get people to a weekly run with one post they can’t scroll past?': 'Comment faire venir les gens à une course hebdomadaire avec un post impossible à ignorer ?',
    'Pulse meets every Thursday at 7pm. Their content needed to feel like a poster on a lamp post: one big idea, readable at a glance, impossible to scroll past.': 'Pulse se retrouve chaque jeudi à 19 h. Leur contenu devait ressembler à une affiche sur un lampadaire : une seule grande idée, lisible d’un coup d’œil, impossible à ignorer.',
    'We built a type-led system with a single cobalt, a warning yellow and a set of route maps drawn as simple lines. Every week the team swaps the route and the date.': 'Nous avons créé un système typographique avec un seul bleu cobalt, un jaune signalétique et des cartes de parcours dessinées en lignes simples. Chaque semaine, l’équipe change le parcours et la date.',

    // Skin Rituals
    'Paid social and product ads for a botanical skincare line: soft, editorial and built to sell one product at a time.': 'Publicités sociales et produit pour une ligne de soins botaniques : douces, éditoriales et pensées pour vendre un produit à la fois.',
    'Ad creative, Art direction, Copywriting, Format adaptation': 'Création publicitaire, Direction artistique, Rédaction, Déclinaison des formats',
    'Meta ads, Instagram, Pinterest': 'Publicités Meta, Instagram, Pinterest',
    'How can ads sell one product at a time and still feel like a magazine?': 'Comment des publicités peuvent-elles vendre un produit à la fois tout en ressemblant à un magazine ?',
    'Fleur sells five products and wanted ads that felt like a magazine page, not a sale. Each product got its own colour moment and a short ritual written in the brand’s voice.': 'Fleur vend cinq produits et voulait des publicités qui ressemblent à une page de magazine, pas à des soldes. Chaque produit a son moment de couleur et un court rituel écrit dans la voix de la marque.',
    'We produced static and story ads in four formats, plus an A/B system of headlines that let the team test copy without redesigning.': 'Nous avons produit des publicités statiques et stories en quatre formats, ainsi qu’un système de titres A/B qui permet à l’équipe de tester les textes sans tout redesigner.',

    // Olea Social Identity
    'A complete social identity for Maison Olea, matching the new website: grid system, harvest posts and story templates.': 'Une identité sociale complète pour Maison Olea, assortie au nouveau site : système de grille, posts de récolte et templates de stories.',
    'Social identity, Brand guidelines, Template design, Content calendar': 'Identité sociale, Guidelines de marque, Design de templates, Calendrier de contenu',
    'Instagram, Pinterest, Newsletter': 'Instagram, Pinterest, Newsletter',
    'How does the feed feel like the same place as the new website?': 'Comment faire en sorte que le feed ressemble au même endroit que le nouveau site ?',
    'After the website launch, Olea needed a feed that felt like the same place. We extended the site’s colours and serif into a social system with five post types and a seasonal rhythm.': 'Après le lancement du site, Olea avait besoin d’un feed qui ressemble au même endroit. Nous avons prolongé les couleurs et la serif du site dans un système social à cinq types de posts et un rythme saisonnier.',
    'The handover included a brand book for social, 40 editable templates and a content calendar planned around the harvest.': 'La livraison comprenait un guide de marque pour les réseaux sociaux, 40 templates modifiables et un calendrier de contenu organisé autour de la récolte.',
  };

  // Patterns for texts built from several parts.
  var RULES = [
    [/^Project (\d+) · 2 folders inside$/, 'Projet $1 · 2 dossiers à l’intérieur'],
    [/^Email Ghost Studio: (.+)$/, function (m, t) { return 'Écrire à Ghost Studio : ' + tr(t); }],
    [/^Open project (.+), (.+)$/, function (m, a, b) { return 'Ouvrir le projet ' + a + ', ' + tr(b); }],
    [/^Open the (.+) case study$/, 'Ouvrir l’étude de cas $1'],
    [/^Open story (\d+): (.+)$/, function (m, n, t) { return 'Ouvrir la story ' + n + ' : ' + tr(t); }],
    [/^(.+) story (\d+): (.+)$/, function (m, a, n, t) { return tr(a) + ', story ' + n + ' : ' + tr(t); }],
    [/^(.+) website, desktop$/, 'Site $1, ordinateur'],
    [/^(.+) website, mobile$/, 'Site $1, mobile'],
    [/^(.+) on mobile$/, '$1 sur mobile'],
    [/^(.+) website$/, 'Site $1'],
    [/^(Varenne|Thérapy by Lina Khouili): (.+)$/, function (m, a, t) { return a + ' : ' + tr(t); }],
    [/^(.+) — Live demo · Ghost Studio$/, function (m, a) { return tr(a) + ' — Démo · Ghost Studio'; }],
    [/^(.+) — Ghost Studio$/, function (m, a) { return tr(a) + ' — Ghost Studio'; }],
  ];

  function tr(s) {
    if (Object.prototype.hasOwnProperty.call(FR, s)) return FR[s];
    for (var i = 0; i < RULES.length; i++) {
      if (RULES[i][0].test(s)) return s.replace(RULES[i][0], RULES[i][1]);
    }
    return s;
  }

  // Client mock-ups keep their own language.
  var SKIP = '.site, iframe, script, style, .ffold__screen, .dp__view, .sva__view, .demo__view, .post, .story, .carousel, .sboard__stage, .board__feed, .board__single, .board__stories, .board__carousel, .gs-lang';
  var ATTRS = ['aria-label', 'alt', 'placeholder', 'title'];

  function translateText(node) {
    var raw = node.nodeValue;
    var t = raw.replace(/\s+/g, ' ').trim();
    if (!t || !/[A-Za-z]/.test(t)) return;
    var out = tr(t);
    if (out !== t) {
      var lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
      node.nodeValue = lead + out + trail;
    }
  }
  function translateEl(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute && el.getAttribute(ATTRS[i]);
      if (v) { var o = tr(v.trim()); if (o !== v.trim()) el.setAttribute(ATTRS[i], o); }
    }
    // Contact notes: the e-mail they open is in French too.
    if (el.matches && el.matches('a.cnote__card[href^="mailto:"]')) {
      var href = el.getAttribute('href');
      var mm = href.match(/^mailto:([^?]+)\?subject=([^&]*)&body=(.*)$/);
      if (mm) {
        var subj = decodeURIComponent(mm[2]), body = decodeURIComponent(mm[3]);
        var sp = subj.split(' — ');
        if (sp.length === 2) subj = sp[0] + ' — ' + tr(sp[1]);
        body = tr(body.trim()) + '\n\n';
        el.setAttribute('href', 'mailto:' + mm[1] + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body));
      }
    }
  }
  function walk(root) {
    if (root.nodeType === 3) { if (!(root.parentElement && root.parentElement.closest(SKIP))) translateText(root); return; }
    if (root.nodeType !== 1 || root.closest(SKIP)) return;
    translateEl(root);
    var all = root.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) if (!all[i].closest(SKIP)) translateEl(all[i]);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    for (var j = 0; j < list.length; j++) if (!(list[j].parentElement && list[j].parentElement.closest(SKIP))) translateText(list[j]);
  }

  var busy = false;
  function run(target) {
    busy = true;
    walk(target || document.body);
    var t = tr(document.title); if (t !== document.title) document.title = t;
    busy = false;
  }

  // The FR / EN switch, placed in the top bar.
  function addSwitch() {
    var bar = document.querySelector('.nav__inner');
    if (!bar || bar.querySelector('.gs-lang')) return;
    var box = document.createElement('div');
    box.className = 'gs-lang';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', lang === 'fr' ? 'Langue' : 'Language');
    ['fr', 'en'].forEach(function (code) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'gs-lang__btn' + (code === lang ? ' is-on' : '');
      b.textContent = code.toUpperCase();
      b.setAttribute('aria-pressed', String(code === lang));
      b.setAttribute('lang', code);
      b.setAttribute('aria-label', code === 'fr' ? 'Français' : 'English');
      b.addEventListener('click', function () {
        if (code === lang) return;
        try { localStorage.setItem(KEY, code); } catch (e) {}
        var u = new URL(location.href);
        u.searchParams.delete('lang');
        if (code === 'en') u.searchParams.set('lang', 'en');
        location.href = u.toString();
      });
      box.appendChild(b);
    });
    var links = bar.querySelector('.nav__links');
    if (links && window.matchMedia('(min-width: 761px)').matches) {
      // Centred on the page, under Studio · Web · Social.
      box.classList.add('gs-lang--center');
      bar.appendChild(box);
      return;
    }
    var cta = bar.querySelector('.nav__cta');
    if (cta) {
      // Under the "Start a project" button.
      var col = document.createElement('div');
      col.className = 'nav__cta-col';
      bar.insertBefore(col, cta);
      col.appendChild(cta);
      col.appendChild(box);
    } else {
      bar.insertBefore(box, bar.querySelector('.nav__toggle'));
    }
  }

  // Keep the language when moving between pages of the portfolio.
  function keepLangInLinks() {
    if (lang !== 'en') return;
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var h = a.getAttribute('href');
      if (!h || /^(https?:|mailto:|tel:|#)/.test(h) || a.target === '_blank' || h.indexOf('demos/') === 0) return;
      var u = new URL(h, location.href);
      if (u.origin !== location.origin && location.protocol !== 'file:') return;
      if (!u.searchParams.has('lang')) { u.searchParams.set('lang', 'en'); a.setAttribute('href', u.pathname.split('/').pop() + u.search + u.hash); }
    }, true);
  }

  function start() {
    addSwitch();
    keepLangInLinks();
    if (lang !== 'fr') return;
    run();
    new MutationObserver(function (muts) {
      if (busy) return;
      busy = true;
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'characterData') { if (!(m.target.parentElement && m.target.parentElement.closest(SKIP))) translateText(m.target); }
        else if (m.type === 'attributes') { if (!m.target.closest(SKIP)) translateEl(m.target); }
        else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      }
      var t = tr(document.title); if (t !== document.title) document.title = t;
      busy = false;
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
