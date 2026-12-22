/* Teasers (V113 : conversations entre les trois voix) : quinze transmissions brouillées, programmées jusqu'à la veille de l'EVG : une par protagoniste, des sujets du groupe, puis tous ensemble.
   Jamais plein écran d'office : un bandeau « appel entrant », et la scène démarre au toucher (l'iPhone exige ce toucher pour la voix).
   Un seul bandeau, pour la plus récente non vue. Le profil Thomas ne voit rien. Rien n'est écrit dans Firebase. */
(()=>{
const VUS='evg_teasers_vus',RELANCES='evg_teasers_relances',FIN=Date.parse('2027-02-26T00:00:00+01:00');
const P='assets/pj-',V='-v71.webp';
const QUI={
 patron:{n:'El Patrón',c:'#f5b942',i:P+'patron-v109.webp'},tecnico:{n:'El Técnico',c:'#16c172',i:P+'tecnico-v108.webp',x:'68%'},debilo:{n:'El Débilo',c:'#a45cff',i:P+'debilo-v108.webp',i2:P+'debilo-miami-v108.webp'},
 fumadora:{n:'La Fumadora',c:'#ff2a85',i:P+'fumadora'+V},policia:{n:'La Policía',c:'#58a6ff',i:P+'policia'+V},
 toro:{n:'El Toro',c:'#ff6b3d',i:P+'toro'+V},roger:{n:'Señor Roger',c:'#7be08a',i:P+'roger'+V},
 noel:{n:'Noël du cartel',c:'#ff5a5f',e:'🎄'},
 reveillon:{n:'Les bonnes résolutions',c:'#ffd166',e:'🎆'},
 clement:{n:'La caméra de Clément',c:'#58fff2',e:'📹'},
 charles:{n:'Le Ministère',c:'#ffb703',e:'🥃'},
 biz:{n:'Le biz du Débilo',c:'#a45cff',e:'💸'},
 match:{n:'Le grand match',c:'#16c172',e:'⚽'},
 alerte:{n:'Fuite de dernière minute',c:'#ff3b30',e:'🚨'},
 tous:{n:'Toute la bande',c:'#ffd166',i:'assets/thomas-tete-v63.webp'}
};
/* pas : [voix, ce qu'elle dit, ce qui s'affiche (vide = la réplique), effet, personnage montré (vide = celui qui parle)]. rep : [réponse, chute]. Dépôt public : ne rien écrire ici qui dévoile une surprise. */
const T=[
{id:'noel',d:'2026-12-24T18:00',a:'GROS COLIS.\nIl est emballé dans du jambon.',b:'Ouvrir le paquet',f:'JOYEUX NOËL.\nMême au journaliste.',pas:[
 ['patron','Joyeux Noël. Nous offrons un jambon à chacun. Au nom du club.','JOYEUX NOËL.\nLe cartel régale.','scan'],
 ['tecnico','Un jambon… Regardez cette tranche… si fine, si tendre… Mais c’est de la dentelle ! C’est du chocolat chaud un dimanche d’hiver !','','rouge'],
 ['patron','C’est du jambon.'],
 ['debilo','Wesh, moi j’ai fait le Père Noël sur le scooter ! En Y, avec la hotte ! Brraaa ! Le renne, il a même pas suivi !'],
 ['patron','Et Thomas ? Qu’est-ce qu’il a demandé, Thomas ?'],
 ['tecnico','Une raquette, un bandeau, et Federer ! Trois cadeaux, trois passes dans le vent !'],
 ['debilo','Et sa meuf, là, Ambre, euh… Amandine ? Elle a demandé quoi ?'],
 ['patron','Ambre. Elle a demandé qu’il range la raquette, le bandeau et Federer.'],
 ['debilo','Patrón, y a un paquet pour toi ! C’est gros, ça brille, ça a deux grandes oreilles !','DEUX GRANDES OREILLES ?','mire'],
 ['patron','Donne.','DONNE.','noir'],
 ['debilo','Ah non, pardon. C’est un lapin en chocolat.'],
 ['tecnico','¡Golazo! Le lapin est titulaire ! Sortez les pyjamas et allez vous coucher !','','rouge'],
 ['patron','Le Noël a changé. Bref. Parlons de la bûche.']],
 rep:[['Merci pour le jambon','Il te sera facturé. Le cartel n’est pas une association.'],['Pauvre Patrón','Il a gardé le lapin. Il lui parle, le soir.']]},
{id:'reveillon',d:'2026-12-31T18:00',a:'DERNIER APPEL DE L’ANNÉE.\nPersonne ne s’écoute.',b:'Souhaiter la bonne année',f:'BONNE ANNÉE.\nPas un mot à Thomas.',pas:[
 ['tecnico','Dernière soirée… le silence… la neige… et boum ! L’année deux mille vingt-six rentre au vestiaire ! Debout, tout le monde !','L’ANNÉE 2026\nRENTRE AU VESTIAIRE.','scan'],
 ['patron','Écoute… Nous sommes concentrés sur nos objectifs. Résolution numéro un : la coupe.'],
 ['tecnico','Laquelle ? Celle que le petit a gagnée en pantoufles ?'],
 ['patron','Stop. Toi tu me parles pas de la puce argentine.','STOP.','rouge'],
 ['debilo','Une puce ? Wesh, faut mettre du produit, frère ! Moi, ma résolution, c’est les claquettes d’hiver !'],
 ['patron','Des claquettes d’hiver ?'],
 ['debilo','Avec deux paires de chaussettes ! J’en ai déjà vendu quatre cents ! Mercééé !','','mire'],
 ['tecnico','Et Thomas, sa résolution ?'],
 ['patron','Raconter son titre de BMX en trente-neuf minutes, au lieu de quarante. Le jeune progresse.'],
 ['tecnico','Une minute de gagnée ! Quel tempo ! C’est Mozart avec un guidon !'],
 ['debilo','Trop fort, Thomas ! Bon, il se marie quand, déjà ? C’est avant ou après le concert ?'],
 ['patron','Il se marie en mars. Mais avant, il est à nous.','AVANT LE MARIAGE,\nIL EST À NOUS.','rouge']],
 rep:[['Bonne année, Patrón','Il a dit merci. Il a regardé sa montre.'],['Moi, j’arrête l’alcool','Charles vient de s’évanouir.']]},
{id:'clement',d:'2027-01-23T18:00',a:'ÇA TOURNE.\nTu es dans le champ.',b:'Couper la caméra',f:'ÇA TOURNE ENCORE.\nDis quelque chose.',pas:[
 ['patron','Écoute… Nous avons un problème de communication. Il s’appelle Clément. Il filme.','CLÉMENT FILME.','scan'],
 ['tecnico','Il filme ! Un plan serré… une assiette… il zoome… OH LA PATATA BRAVA ! Quelle bravoure ! Quelle lumière !','','rouge'],
 ['patron','Mon profil gauche n’est pas validé par le service image.'],
 ['debilo','Moi il m’a filmé en train de passer la douane en Y ! Le douanier, il a fait coucou !'],
 ['patron','Ce qui se passe à Saragosse ne va pas chez Ambre.','RIEN NE VA\nCHEZ AMBRE.','rouge'],
 ['debilo','C’est qui, Ambre ? La maquilleuse du concert ?'],
 ['patron','La mariée.','LA MARIÉE.','noir'],
 ['debilo','Ah ouais ! Trop bien, frère ! Elle est au courant ?'],
 ['tecnico','Clément, mon petit, si tu filmes Thomas, filme ses pieds ! Le génie, chez les petits gabarits, ça part des pieds !'],
 ['patron','Je sens que tu vas me parler de quelqu’un.'],
 ['tecnico','Je n’ai rien dit ! J’ai juste soupiré ! Ohhh… la Pulga…'],
 ['patron','Coupez la caméra. Fin de la conférence de presse.','FIN DE LA CONFÉRENCE\nDE PRESSE.','tord']],
 rep:[['Clément, pose ça','Il a zoomé.'],['Je suis bien, là ?','De profil, oui. Reste de profil.']]},
{id:'charles',d:'2027-01-14T19:00',a:'COMMUNIQUÉ OFFICIEL.\nLe Ministère des Chupitos.',b:'Se mettre au garde-à-vous',f:'LE MINISTRE\nT’ÉCOUTE.',pas:[
 ['patron','Silence. Le ministre Charles présente son budget. C’est un projet que nous soutenons.','LE MINISTRE\nPRÉSENTE SON BUDGET.','scan'],
 ['tecnico','Il entre… il pose le plateau… douze verres, zéro goutte à côté ! Le toucher de velours ! Il a laissé sa carte de visite sur le comptoir !','','rouge'],
 ['debilo','C’est un vrai ministre ? Demande-lui pour mon scooter, il est garé sur un rond-point depuis juillet !'],
 ['patron','C’est le seul ministre qui tient ses promesses.'],
 ['tecnico','Toi aussi, tu avais promis quelque chose, Patrón… Une coupe… Avec des oreilles…'],
 ['patron','Bref. Parlons de la transition vers les chupitos.','BREF.','noir'],
 ['debilo','Les chupitos, c’est des petits chiots ?'],
 ['tecnico','Mais oui, mon petit ! Et ils sont douze, et ils aboient !'],
 ['patron','Article un : Thomas ne paie rien.','ARTICLE 1 :\nTHOMAS NE PAIE RIEN.','rouge'],
 ['patron','Article deux : un verre d’eau entre deux. Pas content ? Triplé de verres d’eau.','ARTICLE 2 :\nUN VERRE D’EAU ENTRE DEUX.','scan'],
 ['debilo','L’eau, je m’en occupe ! J’ai un contact ! Il a un robinet !','','tord']],
 rep:[['Vive le ministre','Il te compte dans la prochaine tournée.'],['Je vote contre','Vote enregistré. Un chupito pour toi.']]},
{id:'biz',d:'2027-02-01T19:00',a:'OFFRE À SAISIR.\nTrès peu légale. Non, pardon : très peu chère.',b:'Voir l’offre',f:'ALORS,\ntu prends ?',pas:[
 ['debilo','Bienvenue à la boutique de l’ovni ! C’est le J, c’est le S, et c’est moins cher par trois !','LA BOUTIQUE\nDE L’OVNI.','mire'],
 ['patron','On va pas se mentir. Nous aimerions voir les comptes.'],
 ['debilo','Les comptes ? C’est un sac, frère. Quand il ferme plus, c’est que ça a marché.','QUAND LE SAC\nNE FERME PLUS.','scan'],
 ['tecnico','Quelle comptabilité ! C’est instinctif ! Il ne compte pas l’argent, il le caresse !','','rouge'],
 ['patron','Et qu’est-ce que tu vends, exactement ?'],
 ['debilo','Des chemises hawaïennes, des places pour le concert, et des bouts de pelouse de tes matchs. Personne a couru dessus, c’est comme neuf !'],
 ['tecnico','Sortez les pyjamas ! Il l’a couché avec un bout de gazon !','','tord'],
 ['patron','Intéressant. Le commerce a changé. Avant, il fallait un produit.'],
 ['debilo','T’es dans le cartel ou pas, toi ? T’as ramené les cartes ? On fait un Uno ?'],
 ['patron','J’ai une direction sportive, une villa de quatre mille mètres carrés et un service juridique.'],
 ['debilo','Ouais, mais t’as un plus quatre ?','T’AS UN +4 ?','noir'],
 ['tecnico','Et pour Thomas, mon petit, qu’est-ce que tu as pour Thomas ?'],
 ['debilo','Pour lui, c’est gratuit. C’est le sang. Il m’a dis merci, j’ai pleuré dans le casque.']],
 rep:[['Je prends la pelouse','Vendu. Livraison entre demain et jamais.'],['C’est une arnaque','Il préfère le mot aventure.']]},
{id:'match',d:'2027-02-08T19:00',a:'EN DIRECT DU STADE.\nIl reste une minute.',b:'Prendre sa place',f:'IL DEMANDE\nton avis.',pas:[
 ['tecnico','Quatre-vingt-dixième minute… El Patrón est seul… tout doucement… il s’approche… SEUL DEVANT LE BUT !','SEUL DEVANT LE BUT.','scan'],
 ['patron','Écoute… Je suis concentré sur mes objectifs.'],
 ['tecnico','Tire ! Mais tire ! Le petit, il aurait déjà marqué, douché, et couché les enfants !','','rouge'],
 ['patron','Pardon ? Quel petit ?'],
 ['tecnico','LA PULGA ! LE GÉNIE ! LE PIED GAUCHE !','LA PULGA !','mire'],
 ['patron','Pas content.','PAS CONTENT.','noir'],
 ['tecnico','Aïe aïe aïe ! Il pose son cigare ! Un ! Deux ! Trois !'],
 ['patron','Triplé.','TRIPLÉ.','rouge'],
 ['tecnico','Mais dans le mauvais but, Patrón ! Les trois ! Notre gardien est en pyjama !','','tord'],
 ['patron','La vérité d’un but n’est pas celle de l’autre.'],
 ['debilo','Eh, pardon, je cherche la scène ! C’est par où, le concert ? Oh, j’ai marché sur un truc rond !'],
 ['tecnico','BUT DU DÉBILO ! En claquettes ! Il a nettoyé la lunette ! Non mais attends, tu vois ce qu’il vient de faire ?!','BUT DU DÉBILO !\nEN CLAQUETTES !','mire'],
 ['debilo','Mercééé ! C’était à qui, le ballon ? Je le rends ou je le vends ?'],
 ['patron','J’avais préparé cette action pendant six mois.'],
 ['tecnico','Et Thomas, en tribune, qui dit qu’il aurait fait mieux ! En BMX !'],
 ['patron','Qu’il s’échauffe. Son moment arrive.']],
 rep:[['C’était une passe','El Patrón t’invite à dîner. Il choisira l’angle de la table.'],['Vive les claquettes','Le Débilo a signé trois ans. Il n’a pas lu.']]},
{id:'alerte',d:'2027-02-24T19:00',a:'ALERTE.\nTHOMAS A POSÉ UNE QUESTION.',b:'Quelle question ?',f:'TIENS BON.\nPlus qu’un jour et demi.',pas:[
 ['debilo','Wesh, alerte ! Thomas m’a appelé ! Il m’a demandé ce que je faisais ce week-end !','THOMAS A APPELÉ\nLE DÉBILO.','rouge'],
 ['patron','Écoute… Respire. Qu’est-ce que tu as répondu ?'],
 ['debilo','La vérité, frère ! J’ai dis : je vais voir Sara Gosse. Avec tous tes potes.','« JE VAIS VOIR\nSARA GOSSE. »','noir'],
 ['tecnico','Oh là là là là ! Il l’a dit ! À vingt centimètres de la ligne ! Arrêtez les rotatives !','','mire'],
 ['patron','Et lui ?'],
 ['debilo','Il a dis : c’est qui, Sara ? J’ai dis : je sais pas, mais elle a des gosses à s’occuper, la dame !'],
 ['tecnico','IL A SAUVÉ LE BALLON SUR LA LIGNE ! Sans le vouloir ! En claquettes ! C’est du génie pur !','SAUVÉ SUR LA LIGNE !','rouge'],
 ['patron','Six mois de secret. Sauvés par une faute de prononciation.'],
 ['debilo','Mercééé !'],
 ['patron','Le renseignement a changé.'],
 ['tecnico','Même le petit, il n’aurait pas osé celle-là !'],
 ['patron','Pas content.','PAS CONTENT.','noir'],
 ['debilo','Oh non, il va encore parler de tripes !'],
 ['patron','Plus personne ne répond à Thomas. C’est une consigne du club.','PLUS PERSONNE\nNE RÉPOND.','scan'],
 ['debilo','Trop tard, il m’a renvoyé un cœur. Je l’aime trop, ce mec.']],
 rep:[['Je n’ai rien dit','Continue comme ça. Encore un jour et demi.'],['Il m’a appelé aussi','Tu as une angine. Depuis maintenant.']]},
{id:'patron',d:'2026-12-22T18:00',a:'TRANSMISSION INTERCEPTÉE.\nNe prévenez pas Thomas.',b:'Décrocher',pas:[
 ['patron','Señores. Écoutez… Vous êtes dans l’opération.','SEÑORES.\nVous êtes dans l’opération.','scan'],
 ['patron','Vendredi vingt-six février. Saragosse. C’est un projet.','26 FÉVRIER.\nSARAGOSSE.','mire'],
 ['tecnico','Saragosse… la cathédrale, le fleuve, le soir qui tombe… et Thomas qui entre sur la pelouse ! Oh là là là là ! Mais quel régal !','','rouge'],
 ['patron','On va pas se mentir, j’avais prévu un powerpoint. Quarante diapositives.'],
 ['tecnico','Un powerpoint ! Tu l’entends, celui-là ? Un homme quitte le célibat d’un crochet intérieur, et lui, il fait des camemberts !'],
 ['debilo','Wesh la team ! Y a des camemberts ? Trop bien, frère, j’ai rien mangé depuis la Canebière !'],
 ['patron','Thomas est un jeune du centre de formation. Il va falloir qu’il mérite ses minutes de jeu.'],
 ['debilo','Thomas ? Le sang ! Mon meilleur pote ! C’est lui qui chante au concert ?'],
 ['patron','Il n’y a pas de concert.'],
 ['debilo','Ah ouais, d’accord, c’est une surprise. T’inquiète, je dis rien. J’ai vendu huit cents places.','','tord'],
 ['patron','Le cartel a changé.'],
 ['patron','Thomas sait qu’il se prépare quelque chose. Il ne sait pas quoi. Il dort mal.','Thomas ne sait rien.\nIl dort mal.','noir'],
 ['tecnico','Il dort mal ! Normal ! Le petit aussi dormait mal, avant de soulever la coupe aux grandes…'],
 ['patron','Bref. Parlons de la transition vers la boîte de nuit.','BREF.','noir'],
 ['debilo','Il a l’œil qui saute, le Patrón. C’est le wifi ?'],
 ['patron','D’ici là, des gens vont vous appeler. Ils travaillent tous pour nous. Enfin, pour moi.','Des gens vont vous appeler.','scan'],
 ['patron','Un seul mot à Thomas, et vous payez toutes les tournées. Pas content ? Triplé.','UN SEUL MOT\nET VOUS PAYEZ TOUT.','rouge'],
 ['debilo','C’est le J, c’est le S ! On se voit au concert !']],
 rep:[['Compris, Patrón','Bien. Cette conversation n’a jamais existé.'],['C’est qui, les autres ?','Chaque chose en son temps. Le prochain commence doucement. Ça ne dure pas.']]},
{id:'tecnico',d:'2027-01-08T18:00',a:'FRÉQUENCE INCONNUE.\nQuelqu’un hurle.',b:'Baisser le son',pas:[
 ['tecnico','Bonsoir… il fait doux… la pelouse est belle… ET C’EST PARTI ! Bienvenue à l’entraînement ! ¡Vamos!','BIENVENUE\nÀ L’ENTRAÎNEMENT !','scan'],
 ['tecnico','Douze joueurs sur le terrain ! Onze qui savent, et Thomas !','11 qui savent.\nEt Thomas.','tord'],
 ['patron','Écoute… Il est dix-huit heures. Tu transpires déjà.'],
 ['tecnico','C’est de l’amour, Patrón ! C’est de l’amour qui coule !'],
 ['patron','Nous avions demandé un point presse. Structuré. Deux minutes.'],
 ['tecnico','Deux minutes ? Le petit, en deux minutes, il en dribble sept, il embrasse sa mère et il rend la monnaie !','','rouge'],
 ['patron','Toi tu me parles pas de la puce argentine.'],
 ['debilo','Encore la puce ! Mais lavez-vous, les gars ! Moi je me gratte depuis Noël, frère !'],
 ['tecnico','Et regardez Thomas ! Petit gabarit, centre de gravité très bas ! Le toucher de velours, la caresse ! Il a posé sa tasse sans la renverser !'],
 ['patron','C’est une tasse. On va pas se mentir.'],
 ['debilo','Le toucher de velours ? Moi aussi j’ai un survêt en velours ! Il gratte, mais il brille la nuit !'],
 ['patron','On va parler de Thomas. C’est un bon joueur. Il doit prendre ses responsabilités.'],
 ['tecnico','Oh, il pose une question ! Le groupe se regarde ! Personne ne répond ! Non mais tu vois cette défense ?!','Il pose une question…\nPERSONNE NE RÉPOND !','mire'],
 ['debilo','Si, moi j’ai répondu ! J’ai dis : t’inquiète, le sang, c’est une surprise, tu verras bien le vingt-six !'],
 ['patron','Tu as dit quoi ?','TU AS DIT QUOI ?','noir'],
 ['debilo','Le vingt-six ! J’ai pas dis de quel mois, je suis pas fou ! C’est carré comme en Corée !'],
 ['tecnico','But contre son camp ! Mais quel but contre son camp ! Une œuvre d’art !','BUT CONTRE SON CAMP !','rouge'],
 ['patron','Le secret professionnel a changé.'],
 ['tecnico','Le foie est déjà à l’échauffement ! Il fait des montées de genoux !','LE FOIE\nS’ÉCHAUFFE.','scan']],
 rep:[['Qui est titulaire ?','Tout le monde ! Et Charles est déjà sur le banc, avec les verres !'],['Moins fort !','Impossible ! C’est le volume minimum !']]},
{id:'fumadora',d:'2027-01-18T19:00',a:'ELLE NE DONNE PAS SON NOM.\nElle demande du feu.',b:'Lui répondre',pas:[
 ['patron','La Fumadora. Elle sait tout sur tout le monde. Elle ne parle qu’à nous.','Elle sait tout\nsur tout le monde.','noir','fumadora'],
 ['tecnico','Cette fumée… elle monte… elle hésite… elle élimine le plafonnier d’un crochet extérieur ! Mais quel régal !','','rouge','fumadora'],
 ['patron','Elle expire. C’est tout ce qu’elle fait.'],
 ['debilo','Moi elle m’a demandé du feu, j’ai ramené le barbecue ! On a fait des merguez, trop bien !','','tord'],
 ['patron','Elle dit que l’un de vous a failli tout raconter à Thomas.','L’UN DE VOUS\nA FAILLI PARLER.','rouge','fumadora'],
 ['tecnico','Un traître dans le vestiaire ! Clément, avec son téléphone greffé à la main ? Charles, après la troisième tournée ?'],
 ['debilo','C’est pas moi, frère ! Enfin j’crois pas ! Attends, c’est quoi, déjà, le secret ?'],
 ['patron','Elle a un prénom. Elle a souri.','Elle a un prénom.\n███████','tord','fumadora'],
 ['tecnico','Elle a souri ! Comme sourit le petit, quand le gardien est déjà assis et que…'],
 ['patron','Stop. Pas la puce argentine. Pas devant une dame.','STOP.','noir'],
 ['tecnico','Tu peux avoir la villa, le cigare, les statistiques ! Lui, quand il touche un verre du pied gauche, les anges applaudissent debout !'],
 ['patron','Très bien. Le génie, le velours. Pas content ? Triplé.','PAS CONTENT ?\nTRIPLÉ.','rouge'],
 ['debilo','Mais pourquoi vous parlez de tripes ? On va en Espagne ! C’est jambon, là-bas !'],
 ['patron','Elle dit aussi : prenez une veste. Le vent de Saragosse ne plaisante pas.','PRENEZ UNE VESTE.','scan','fumadora'],
 ['debilo','Sara qui ? Elle a des gosses ? Bah faut les couvrir aussi !'],
 ['tecnico','Même le vent, là-bas, il a un toucher de velours !'],
 ['patron','Elle a raccroché. Elle raccroche toujours la première. On va pas se mentir, nous apprécions le geste.','Elle a raccroché.','noir','fumadora']],
 rep:[['C’est pas moi !','Personne ne t’avait accusé. Intéressant.'],['C’est Clément','Elle souffle la fumée. Ça ne veut pas dire non.']]},
{id:'debilo',d:'2027-01-28T19:00',a:'NUMÉRO MASQUÉ.\nIl a donné son nom quand même.',b:'Décrocher',pas:[
 ['debilo','Wesh la team ! C’est moi ! J’ai une mission secrète ! C’est le J, c’est le S !','MISSION SECRÈTE.\n(Il le crie.)','mire'],
 ['patron','Écoute… Personne ne t’a confié de mission.'],
 ['debilo','Ben si ! T’as dis : surtout, touche à rien ! Donc j’ai touché à rien, et après j’ai tout vendu !'],
 ['patron','Nous avons planifié six mois. Un tableau. Des colonnes. Des couleurs.'],
 ['tecnico','Un tableur ! Mais le football, c’est pas un tableur, Patrón, c’est de la transpiration et du cœur ! Laisse jouer le petit Marseillais !','','rouge'],
 ['debilo','Je dois surtout pas le dire à Thomas. Attends. C’est pas Thomas, là ? Vous êtes sûrs ?','C’est pas Thomas, là ?\nVous êtes sûrs ?','tord'],
 ['patron','Thomas, c’est celui qui porte deux maillots l’un sur l’autre. L’USAP et le Barça.'],
 ['debilo','Le génie ! Deux maillots ! Comme ça, si y en a un qui perd, il a gagné quand même !'],
 ['tecnico','Mais c’est brillant ! Tu vois ce qu’il vient de dire ?! C’est un ovni, ce gamin !'],
 ['debilo','Merci tonton ! Bon, j’ai perdu le plan. Mais j’ai trouvé un plan de métro, ça va le faire !','PLAN PERDU.\nPlan de métro trouvé.','scan'],
 ['patron','C’est le métro de Marseille.'],
 ['debilo','T’inquiète, on change à Castellane !'],
 ['patron','Il n’y a pas de métro à Saragosse. Il y a un tramway.','Il n’y a pas de métro.','noir'],
 ['debilo','Pas grave ! J’ai loué un petit train ! Celui avec la cloche ! Cinquante balles la journée, le monsieur il m’a rendu de la monnaie !'],
 ['patron','Un petit train. Pour tout le groupe.'],
 ['tecnico','Douze places assises ! Une vue dégagée ! Le toucher de velours sur les pavés ! C’est du génie pur !'],
 ['patron','Mon plan coûtait quatre mille euros. Le cartel a changé.','LE CARTEL\nA CHANGÉ.','rouge'],
 ['debilo','C’est carré ! Et Thomas, on le met devant, il fera la cloche !']],
 rep:[['Qui l’a engagé ?','Personne. Il est arrivé avec les pizzas.'],['Rends le plan','Il l’a plié en avion. Très bel avion.']]},
{id:'policia',d:'2027-02-05T19:00',a:'POLICÍA.\nOuvrez cette appli.',b:'J’ai rien fait',pas:[
 ['debilo','Allô ? Wesh, c’est moi ! Je suis au poste ! Mais tranquille, je gère, ils sont trop gentils !','Le Débilo est au poste.','rouge','policia'],
 ['patron','Écoute… Qu’est-ce que tu as fait ?'],
 ['debilo','Rien ! J’ai levé la roue devant la cathédrale ! Le petit stunt ! Brraaa ! Ils ont applaudis, et après ils m’ont emmené !'],
 ['tecnico','En Y ! Devant la basilique ! Le guidon tenu du bout des doigts ! Mais quel caviar, mais quelle offrande !','','mire'],
 ['patron','Nous ne commentons pas une procédure en cours.'],
 ['debilo','Ils voulaient savoir qui prépare l’EVG. J’ai rien dis ! J’ai juste donné la liste !','IL N’A RIEN DIT.\nIl a donné la liste.','scan'],
 ['patron','Quelle liste ?','QUELLE LISTE ?','noir'],
 ['debilo','Cyprien, Théo, Clément, Charles, Axel, Yohann, tout le monde ! Et toi, à profession, j’ai mis : monsieur avec un cigare.'],
 ['tecnico','Et moi ? Qu’est-ce que tu as mis pour moi ?'],
 ['debilo','Tonton. Crie beaucoup. A pris le soleil.'],
 ['tecnico','C’est le plus beau portrait qu’on ait fait de moi !'],
 ['patron','Et sur Thomas, ils ont quelque chose ?'],
 ['debilo','Un dossier gros comme ça ! Quatorze posters de Federer, et une photo de… comment déjà… Ambre ! Petite, la photo.','14 POSTERS DE FEDERER.\n1 petite photo d’Ambre.','tord','policia'],
 ['tecnico','Faute professionnelle ! Carton jaune ! Thomas, mon petit, le marquage individuel, c’est elle !'],
 ['patron','Le jeune doit revoir son placement.'],
 ['debilo','Du coup ils veulent venir ! Je leur ai vendu douze places pour le concert !','LA POLICÍA\nVEUT VENIR.','mire','policia'],
 ['patron','Il n’y a pas de concert.'],
 ['debilo','C’est ce que j’ai dis au chef. Il en a repris deux.'],
 ['patron','Six mois que nous évitons la police. Lui, il lui fait un prix de groupe. Le cartel a changé.']],
 rep:[['Raccroche, Débilo','Il a mis le haut-parleur. Le commissaire te salue.'],['Quelle photo ?','Celle où tu dors. Elle est au mur, maintenant.']]},
{id:'toro',d:'2027-02-12T19:00',a:'BRUITS DE PAS.\nLe téléphone tremble.',b:'Ne pas bouger',pas:[
 ['tecnico','Le sable… le silence… et tout à coup… EL TORO ! Il entre dans l’arène ! Oh là là là là !','EL TORO\nENTRE DANS L’ARÈNE !','rouge','toro'],
 ['tecnico','Il souffle ! Il gratte le sol ! Il cherche un volontaire !','Il cherche\nun volontaire.','tord','toro'],
 ['patron','Écoute… Nous allons proposer un journaliste.'],
 ['tecnico','Moi ? Mais je suis déjà en eau ! Il va glisser, le pauvre !'],
 ['debilo','Oh la vache, il est beau ! Il s’appelle comment ? On peut monter dessus en Y ?'],
 ['patron','C’est un taureau.'],
 ['debilo','Ah. C’est pour ça qu’il répond pas à mon vocal.'],
 ['tecnico','Il regarde Yohann ! Yohann, en costume de flamenco ! Il tourne ! Il évite ! Mais c’est de la dentelle, c’est du velours !','Il regarde Yohann.\nYohann danse.','scan','toro'],
 ['patron','Yohann a une vraie marge de progression.'],
 ['tecnico','Un taureau, un petit, on l’a déjà vu ! Un soir, la Pulga en a éliminé quatre comme ça, sur un mouchoir de poche…'],
 ['patron','Toi, tu me parles pas de la puce argentine.','PAS LA PUCE\nARGENTINE.','noir'],
 ['debilo','Y a des puces sur le taureau ? Ah non, moi je monte plus !'],
 ['patron','Et Thomas ? Le jeune doit se montrer dans les duels.'],
 ['tecnico','Il est petit, mais costaud ! Zéro panique ! Il regarde le taureau, il lui parle de BMX !'],
 ['debilo','Au bout de quarante minutes, le taureau, il s’est couché.','LE TAUREAU\nS’EST COUCHÉ.','mire'],
 ['tecnico','Sortez les pyjamas ! Même pour le taureau !'],
 ['tecnico','Et il se relève ! Il charge ! Ah non… il vient juste réserver sa place au karting !','IL VEUT JUSTE\nFAIRE DU KARTING.','mire','toro'],
 ['patron','Le karting, c’est sobre. Pour tout le monde. Même les cornes.','KARTING : SOBRE.','scan'],
 ['debilo','Je lui ai vendu un casque. Avec deux trous. Sur mesure, frère !']],
 rep:[['Olé !','Grave erreur. Il a pris ça pour une invitation.'],['Je suis déjà loin','Lui aussi. Il est juste derrière toi.']]},
{id:'roger',d:'2027-02-19T19:00',a:'APPEL TRÈS CHIC.\nTenez-vous droits.',b:'Ajuster son bandeau',pas:[
 ['patron','Nous avons eu Señor Roger. Un homme élégant. Un peu comme nous.','SEÑOR ROGER.\nImpeccable.','scan','roger'],
 ['tecnico','Ce revers… cette main… Ohhh… il ne frappe pas la balle, il lui lit un poème !','','rouge','roger'],
 ['debilo','C’est lequel, Roger ? C’est lui qui fait la première partie du concert ?'],
 ['patron','Je lui ai dit : Thomas se marie. Il a dit : qui ?','« Thomas se marie. »\n« Qui ? »','noir','roger'],
 ['tecnico','Aïe ! En pleine lunette ! Il a nettoyé le cœur du petit Thomas !'],
 ['debilo','Il connaît pas Thomas ? Mais c’est une star, Thomas ! Moi je l’ai en fond d’écran !'],
 ['patron','J’ai insisté. Il accepte de venir. Dans l’appli. Pas plus loin.','Il vient.\nDans l’appli.','mire','roger'],
 ['tecnico','Patrón, je te vois venir ! Tu as négocié sa venue comme un virement ! Où est la passion ?'],
 ['patron','La négociation a changé. Avant, on parlait d’argent. Maintenant, on parle d’argent, mais debout.'],
 ['tecnico','Un vrai roi, ça n’a pas besoin de négocier ! Le petit, on lui ouvre les portes, et il s’excuse d’entrer !'],
 ['patron','Tu étais à une phrase de finir ta journée tranquille.','','noir'],
 ['debilo','Moi j’ai envoyé un cadeau à Roger ! Une raquette de plage ! Et une balle, mais la balle est restée à Marseille.'],
 ['patron','Et Ambre, dans tout ça ?'],
 ['tecnico','Ambre mène au score ! Et de loin ! Mais Thomas garde un poster sur le banc, on ne sait jamais !'],
 ['debilo','Il a une femme et un Roger ? Trop fort, Thomas. Quel génie.'],
 ['patron','Thomas, c’est ton moment. Il faut choisir ton maillot.'],
 ['patron','Pas un mot à Thomas. Il serait capable de reporter le mariage.','PAS UN MOT\nÀ THOMAS.','tord']],
 rep:[['Il signe des autographes ?','Il a signé l’addition. À ton nom.'],['Et Djokovic ?','On ne prononce pas ce nom. Jamais.']]},
{id:'tous',d:'2027-02-25T18:00',a:'TOUTES LES LIGNES SONNENT.\nEn même temps.',b:'Tout décrocher',pas:[
 ['patron','Señores. C’est l’heure. Nous avons travaillé six mois pour ce moment.','SEÑORES.\nC’EST L’HEURE.','noir'],
 ['tecnico','Je suis calme… je respire… je suis très calme… LES SACS SONT FAITS ?! ILS SONT FAITS, LES SACS ?!','LES SACS SONT FAITS ?','rouge'],
 ['debilo','Moi c’est bon ! Douze chemises hawaïennes, un sac de billets, et une brosse à dents pour tout le monde ! Mais une seule, hein !','UNE BROSSE À DENTS.\nPour tout le monde.','tord'],
 ['patron','La Policía ferme les yeux.','La Policía\nferme les yeux.','scan','policia'],
 ['patron','La Fumadora garde la porte.','La Fumadora\ngarde la porte.','noir','fumadora'],
 ['patron','El Toro s’échauffe. Señor Roger regarde de loin.','El Toro s’échauffe.\nSeñor Roger regarde de loin.','mire','toro'],
 ['tecnico','Patrón, avant de partir… je voulais te dire… tu cours très vite. C’est du TGV. C’est beau, un TGV.'],
 ['patron','Merci.'],
 ['tecnico','Mais lui, c’est Mozart !','','rouge'],
 ['patron','J’ai failli te laisser monter devant.'],
 ['debilo','Arrêtez de vous engueuler, les gars, vous vous aimez ! Moi je vous aime ! J’aime même la puce !'],
 ['patron','Et Thomas ?'],
 ['tecnico','Thomas ! Il quitte le marquage du célibat ! Il lève la tête ! Tout un peuple derrière lui, de Pollestres jusqu’à Béziers !'],
 ['patron','Nous l’avons recruté jeune. On va pas se mentir… je suis fier du petit.','JE SUIS FIER\nDU PETIT.','mire'],
 ['tecnico','IL A DIT LE PETIT ! PATRÓN A DIT LE PETIT ! Je pleure ! Je pleure dans mon maillot !'],
 ['patron','Je parlais de Thomas. Bref.','','noir'],
 ['patron','Carte d’identité. Chargeur. Et pas un mot à Thomas.','CARTE D’IDENTITÉ.\nCHARGEUR.\nSILENCE.','scan','roger'],
 ['debilo','C’est carré ! Et demain, c’est qui qui ouvre le concert ?'],
 ['patron','Thomas.'],
 ['debilo','Je le savais ! Je le savais, frère ! C’est le J, c’est le S !'],
 ['patron','Demain, Saragosse.','DEMAIN,\nSARAGOSSE.','rouge','tous']],
 rep:[['On est prêts','Personne n’est jamais prêt. C’est ça qui est beau.'],['J’ai pas fait mon sac','Il te reste une nuit. Cours.']]}
];
T.forEach(t=>t.t=Date.parse(t.d+':00+01:00'));T.sort((a,b)=>a.t-b.t);

const ls={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const g=n=>{try{return new Function('return typeof '+n+'!=="undefined"?'+n+':undefined')()}catch(e){}};
const now=()=>{const q=new URLSearchParams(location.search).get('now'),d=q?Date.parse(q.length<17?q+':00+01:00':q):NaN;return isNaN(d)?Date.now():d};
const TV=/[?&]tv/.test(location.search),CALME=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Rien tant qu'aucun profil n'est choisi : ce pourrait être Thomas. */
const moi=()=>ls.g('evg_user')||'',permis=()=>!TV&&!!moi()&&!/^thomas/i.test(moi());
const vus=()=>{try{const v=JSON.parse(ls.g(VUS));return Array.isArray(v)?v:[]}catch(e){return []}};
const voir=id=>{const v=vus();if(!v.includes(id)){v.push(id);ls.s(VUS,JSON.stringify(v))}};
const date=t=>new Date(t.t).toLocaleDateString('fr-FR',{day:'numeric',month:'long',timeZone:'Europe/Paris'});
const muet=()=>{const t=g('tree'),r=g('radio');return ls.g('t58_pat')==='0'||ls.g('evg_voix_choix')==='off'||!!(r&&r.enabled===false)||!!(t&&t.league&&t.league.fun&&t.league.fun.cfg&&t.league.fun.cfg.mute)};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const btn=(c,x,f)=>{const b=el('button',c,x);b.type='button';b.onclick=f;return b};

const css=`.tz-non .tzMenu{display:none!important}.tz-non .vzMHero button:nth-last-child(2){grid-column:1/-1}
#tzAppel{position:fixed;left:12px;right:12px;bottom:calc(98px + env(safe-area-inset-bottom));z-index:58;max-width:460px;margin:auto;display:flex;align-items:center;gap:12px;padding:10px 4px 10px 10px;border-radius:18px;background:#0b0712;border:1px solid var(--q);color:#fff;font-family:Inter,system-ui,sans-serif;box-shadow:0 10px 28px #000a;transition:transform .3s,opacity .3s}
#tzAppel.off{transform:translateY(160%);opacity:0}
#tzAppel .av{width:52px;height:52px;flex:none;border-radius:12px;overflow:hidden;position:relative;background:#1b1230}
#tzAppel .av img{width:100%;height:100%;object-fit:cover;object-position:50% 8%;filter:grayscale(1) contrast(1.8) blur(3px)}
#tzAppel .av canvas,#tzScene canvas,#tzListe canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none}
#tzAppel .av canvas{opacity:.45}
#tzAppel span{flex:1;min-width:0;font-size:14px;line-height:1.3}#tzAppel b{display:block;font-size:15px}
#tzAppel button{font:800 14px Inter,system-ui;min-height:44px;border:0;border-radius:12px;color:#140a20;background:var(--q);padding:0 14px}
#tzAppel button.x{background:none;color:#fff;min-width:44px;padding:0}
#tzScene,#tzListe{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;color:#fff;background:#050308;font-family:Inter,system-ui,sans-serif;box-sizing:border-box}
#tzScene{padding:0;overflow:hidden}#tzScene::backdrop,#tzListe::backdrop{background:#050308}
#tzScene .im{position:absolute;inset:0;background:50% 12%/cover no-repeat;opacity:0;transition:opacity .15s}
#tzScene .im.on{opacity:1}#tzScene .im.e{display:grid;place-items:center;padding-bottom:26vh;box-sizing:border-box;font-size:150px}
#tzScene .vo{position:absolute;inset:0;background:linear-gradient(#050308cc 0,#05030800 24%,#050308e6 68%,#050308)}
#tzScene canvas{opacity:.16;mix-blend-mode:screen}#tzScene.fort canvas{opacity:.8;mix-blend-mode:normal}
#tzScene .li{position:absolute;inset:0;background:repeating-linear-gradient(#0000 0 3px,#0005 3px 5px);pointer-events:none}
#tzScene .ef{position:absolute;inset:0;pointer-events:none;opacity:0}
#tzScene.fort .ef.mire{opacity:.85;background:linear-gradient(90deg,#fff 14%,#ffd21f 0 28%,#35d6e8 0 43%,#19c37d 0 57%,#ff2a85 0 71%,#c8102e 0 86%,#2a3bff 0)}
#tzScene.fort .ef.noir{opacity:1;background:#000}#tzScene.fort .ef.rouge{opacity:.75;background:#c8102e}
#tzScene.fort .ef.scan{opacity:1;background:repeating-linear-gradient(#0000 0 6px,#000c 6px 12px)}
#tzScene.fort.tord .im,#tzScene.fort.tord .bas{transform:translateX(12px) skewX(-7deg)}
#tzScene .ht{position:absolute;top:calc(16px + env(safe-area-inset-top));left:18px;right:8px;display:flex;align-items:center;justify-content:space-between;font:800 14px ui-monospace,Menlo,monospace;color:var(--q);text-shadow:0 1px 4px #000}
#tzScene .ht button{min-width:48px;min-height:48px;border:0;background:none;color:#fff;font-size:20px}
#tzScene .bas{position:absolute;left:0;right:0;bottom:0;max-height:85%;overflow:auto;padding:0 22px calc(26px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;gap:20px;text-align:center}
#tzScene .tx{margin:0;min-height:132px;display:grid;place-items:center;max-width:460px;font:800 27px/1.25 ui-monospace,Menlo,monospace;white-space:pre-line;text-wrap:balance;text-shadow:0 2px 12px #000}
#tzScene .tx.pt{font-size:21px}#tzScene .tx.tp{font-size:18px;line-height:1.35}
#tzScene .bs{display:flex;flex-direction:column;gap:12px;width:100%;max-width:340px;min-height:116px}
#tzScene .bs button{min-height:52px;padding:8px 16px;border-radius:14px;border:1px solid #ffffff55;background:#ffffff14;color:#fff;font:800 17px/1.2 Inter,system-ui}
#tzScene .bs button.go{background:var(--q);border-color:var(--q);color:#140a20}
#tzScene .bs button.li2{border:0;background:none;font-size:15px;min-height:44px;color:#ddd6ea;text-decoration:underline}
#tzScene .eq{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 8px;max-width:360px}#tzScene .eq img{height:24px}
#tzListe{padding:calc(16px + env(safe-area-inset-top)) 16px calc(24px + env(safe-area-inset-bottom));overflow:auto;background:#0b0712}
#tzListe[open]{display:block}
#tzListe .en{display:flex;align-items:center;justify-content:space-between;max-width:560px;margin:0 auto 4px}#tzListe h2{margin:0;font:400 34px/1 "Bebas Neue",Impact,sans-serif;letter-spacing:1px}
#tzListe .en button{min-width:48px;min-height:48px;border:0;border-radius:50%;background:#ffffff14;color:#fff;font-size:18px}
#tzListe p{max-width:560px;margin:0 auto 16px;font-size:15px;line-height:1.4;color:#ddd6ea}
#tzListe .gr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;max-width:560px;margin:auto}
#tzListe .gr button{position:relative;aspect-ratio:3/4;border:0;border-radius:16px;overflow:hidden;padding:0;background:#1b1230;color:#fff;text-align:left}
#tzListe .gr button:disabled{color:#fff;opacity:1}
#tzListe .gr img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 10%}#tzListe .gr i{position:absolute;inset:0 0 25%;display:grid;place-items:center;font-style:normal;font-size:76px}
#tzListe .gr span{position:absolute;left:0;right:0;bottom:0;padding:34px 12px 12px;background:linear-gradient(#0000,#050308 65%);font:600 13px/1.3 Inter,system-ui}#tzListe .gr b{display:block;font:400 24px/1.05 "Bebas Neue",Impact,sans-serif;letter-spacing:.5px}
#tzListe .lk canvas{opacity:.5}
@media (max-height:600px){#tzScene .tx{min-height:64px;font-size:21px}#tzScene .bas{gap:10px}#tzScene .bs{min-height:0}}
@media (prefers-reduced-motion:reduce){#tzScene.fort canvas{opacity:.3}#tzScene.fort .ef{opacity:0!important}#tzScene.fort.tord .im,#tzScene.fort.tord .bas{transform:none}#tzAppel{transition:none}}`;
{const s=el('style');s.id='tzCss';s.textContent=css;document.head.appendChild(s)}

/* Friture : une petite image de bruit, redessinée 10 fois par seconde seulement quand elle est à l'écran. */
function friture(c,vive){
  c.width=90;c.height=160;const x=c.getContext('2d'),im=x.createImageData(90,160),d=new Uint32Array(im.data.buffer);
  const f=()=>{for(let i=0;i<d.length;i++){const v=Math.random()*255|0;d[i]=0xff000000|v<<16|v<<8|v}x.putImageData(im,0,0)};
  f();if(!vive||CALME)return;const h=setInterval(()=>{if(!c.isConnected)return clearInterval(h);if(!document.hidden)f()},100);
}

/* ---- Voix : générée par le serveur, gardée sur le téléphone par le moteur des voix ---- */
const sons={};
function son(v,t){
  const k=v+t;if(sons[k])return sons[k];
  return sons[k]=fetch('/api/fish-tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:t,voice:v})})
    .then(r=>{if(!r.ok)throw r.status;return r.blob()}).then(b=>URL.createObjectURL(b)).catch(()=>{delete sons[k];return null});
}
/* Les phrases l'une après l'autre, pour ne pas saturer le service gratuit. */
async function preparer(t){if(muet())return;for(const p of t.pas.slice(0,3))await son(p[0],p[1])}
const VIDE='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

/* ---- La scène ---- */
let scene=null;
function jouer(t,apercu){
  if(scene)scene.fermer();
  try{window.EVG_VOIX&&EVG_VOIX.couper();window.stopAllBoardSounds&&stopAllBoardSounds()}catch(e){}
  oter();
  const q=QUI[t.id],d=el('dialog');d.id='tzScene';d.style.setProperty('--q',q.c);d.setAttribute('aria-label','Transmission : '+q.n);
  const im=el('div','im'),ef=el('div','ef'),cv=el('canvas'),ht=el('div','ht'),bas=el('div','bas'),tx=el('p','tx'),bs=el('div','bs'),nom=el('span',null,'● LIGNE BROUILLÉE');
  tx.setAttribute('aria-live','polite');
  const x=btn('','✕',()=>fermer());x.setAttribute('aria-label','Raccrocher');ht.append(nom,x);bas.append(tx,bs);d.append(im,el('div','vo'),ef,cv,el('div','li'),ht,bas);
  document.body.appendChild(d);friture(cv,true);
  const au=new Audio();au.__voix=1;let tour=0,h=0,flash=0;
  const fermer=()=>{tour++;clearTimeout(h);clearTimeout(flash);au.pause();document.removeEventListener('visibilitychange',cache);scene=null;d.close();d.remove()};
  /* Téléphone verrouillé ou autre appli : la voix se tait et la scène passe directement à la fin. */
  const cache=()=>{if(document.hidden&&!au.paused){tour++;clearTimeout(h);au.pause();chute()}};
  document.addEventListener('visibilitychange',cache);
  d.addEventListener('cancel',e=>{e.preventDefault();fermer()});
  scene={fermer};
  const brouille=e=>{ef.className='ef '+(e||'');d.classList.toggle('tord',e==='tord');d.classList.add('fort');clearTimeout(flash);flash=setTimeout(()=>d.classList.remove('fort'),260)};
  const dire=s=>{tx.textContent=s.replace(/ ([!?:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');tx.classList.toggle('pt',s.length>44);tx.classList.toggle('tp',s.length>90)};
  const visage=k=>{const p=k&&QUI[k];im.className='im'+(p?' on':'')+(p&&p.e?' e':'');im.style.backgroundImage=p&&p.i?'url('+(p.i2&&T.indexOf(t)%2?p.i2:p.i)+')':'';im.style.backgroundPositionX=p&&p.x||'';im.style.backgroundSize=k==='tous'?'86% auto':'';im.textContent=p&&p.e||''};
  const boutons=(...l)=>bs.replaceChildren(...l);
  const attendre=ms=>new Promise(r=>{h=setTimeout(r,ms)});
  function parler(url){return new Promise(r=>{au.onended=()=>r(true);au.onerror=()=>r(false);au.onpause=()=>{if(!au.ended)r(false)};au.src=url;au.play().catch(()=>r(false))})}
  async function lancer(){
    const n=++tour;au.onended=au.onerror=au.onpause=null;voir(t.id);
    const voix=!muet();if(voix){au.src=VIDE;au.play().catch(()=>{})}
    nom.textContent='● '+q.n.toUpperCase();boutons(btn('li2','Passer',()=>{tour++;clearTimeout(h);au.pause();chute()}));
    brouille('noir');dire('Connexion…');visage();
    if(voix){preparer(t);await Promise.race([son(t.pas[0][0],t.pas[0][1]),attendre(12000)])}else await attendre(700);
    let avant='';
    for(const [i,[v,dit,court,effet,montre]] of t.pas.entries()){
      const ecrit=court||dit;if(voix)t.pas.slice(i+1,i+4).forEach(p=>son(p[0],p[1]));
      if(n!==tour)return;
      /* Une phrase pas prête en 4 s passe en texte seul : la scène ne se bloque jamais. */
      const url=voix?await Promise.race([son(v,dit),attendre(4000)]):null;
      if(n!==tour)return;
      if(url&&v!==avant){try{const w=window.EVG_VOIX&&EVG_VOIX.signal?EVG_VOIX.signal(v):0;if(w)await attendre(w)}catch(e){}avant=v}
      if(n!==tour)return;
      nom.textContent='● '+QUI[v].n.toUpperCase();nom.style.color=QUI[v].c;if(effet)brouille(effet);dire(ecrit);visage(montre||v);
      const ok=url&&await parler(url);if(n!==tour)return;
      await attendre(ok?(t.pas[i+1]&&t.pas[i+1][0]!==v?180:350):Math.max(1900,ecrit.length*58));
    }
    if(n===tour)chute();
  }
  function chute(){
    nom.textContent='● '+q.n.toUpperCase();nom.style.color='';
    brouille('scan');visage(t.id);dire(t.id==='tous'?'DEMAIN,\nSARAGOSSE.':t.f||q.n.toUpperCase()+'\nattend ta réponse.');
    boutons(...t.rep.map(([r,s])=>btn('go',r,()=>{
      brouille('tord');dire(s);
      const suiv=T[T.indexOf(t)+1],bout=[btn('go','Raccrocher',fermer),btn('li2','Réécouter',lancer)];
      if(suiv&&!apercu&&suiv.t>now())bout.push(el('small',null,'Prochaine transmission le '+date(suiv)+'.'));
      if(t.id==='tous'){const e=el('div','eq');['cyprien','theo','clement','charles','axel','yohann','maxime','antoine','nicolas','romain','valentin'].forEach(k=>{const i=el('img');i.src='assets/mw-n-'+k+'.png';i.alt=k;e.append(i)});bout.unshift(e)}
      boutons(...bout)})));
  }
  brouille('scan');dire(t.a);boutons(btn('go',t.b,lancer),btn('li2','Plus tard',fermer));
  d.showModal();preparer(t);
}

/* ---- Bandeau d'appel ---- */
let bandeau=null,minuterie=0;
function oter(){clearTimeout(minuterie);if(bandeau){const b=bandeau;bandeau=null;b.classList.add('off');setTimeout(()=>b.remove(),350)}}
function due(){if(!permis()||now()>=FIN)return null;const t=T.filter(x=>x.t<=now()).pop();return t&&!vus().includes(t.id)?t:null}
/* Trois lancements au plus par teaser : après, il attend dans le menu. */
function relances(){try{return JSON.parse(ls.g(RELANCES))||{}}catch(e){return {}}}
const libre=()=>window.__introDone===true&&!document.hidden&&!document.querySelector('dialog[open],#whoModal,#obModal,#evgTeaserVid,#alModal,#b57,#bb71,#t55.on,#sr61,#voixBulle.on')&&!document.body.matches('.teaser-active,.f-driving');
function appeler(t){
  const q=QUI[t.id],b=el('div'),a=el('div','av'),c=el('canvas'),s=el('span');
  if(q.i){const i=el('img');i.src=q.i;i.alt='';a.append(i)}
  a.append(c);friture(c,true);
  b.id='tzAppel';b.className='off';b.setAttribute('role','status');b.style.setProperty('--q',q.c);
  s.append(el('b',null,'Transmission brouillée'),'Quelqu’un essaie de vous joindre.');
  const x=btn('x','✕',()=>{voir(t.id);oter()});x.setAttribute('aria-label','Ignorer cet appel');
  b.append(a,s,btn('','Écouter',()=>jouer(t)),x);
  document.body.appendChild(b);bandeau=b;requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.remove('off')));
  minuterie=setTimeout(oter,15000);
}
function guetter(){
  if(sessionStorageLu())return;let calme=0;
  const h=setInterval(()=>{
    document.documentElement.classList.toggle('tz-non',!permis());
    if(!libre()){calme=0;return}
    if(++calme<4)return; /* deux secondes d'écran tranquille : on ne coupe jamais l'entrée dans l'appli */
    const t=due();if(!t)return;
    const r=relances();clearInterval(h);marquer();if((r[t.id]||0)>=3)return;
    r[t.id]=(r[t.id]||0)+1;ls.s(RELANCES,JSON.stringify(r));appeler(t);
  },500);
}
/* Une seule fois par lancement, même en revenant d'un jeu. */
function sessionStorageLu(){try{return sessionStorage.getItem('evg_teaser_appel')==='1'}catch(e){return false}}
function marquer(){try{sessionStorage.setItem('evg_teaser_appel','1')}catch(e){}}

/* ---- Liste, depuis le menu ---- */
function ouvrir(){
  if(!permis())return;
  oter();document.getElementById('tzListe')?.remove();
  const d=el('dialog');d.id='tzListe';d.setAttribute('aria-label','Les transmissions');
  const chef=/^cyprien/i.test(moi()),en=el('div','en'),gr=el('div','gr'),fin=()=>{d.close();d.remove()};
  const x=btn('','✕',fin);x.setAttribute('aria-label','Fermer');en.append(el('h2',null,'Les transmissions'),x);
  T.forEach(t=>{
    const q=QUI[t.id],ouvert=t.t<=now(),b=btn(ouvert?'':'lk','',()=>jouer(t,!ouvert)),s=el('span');
    if(ouvert||chef){if(q.i){const i=el('img');i.src=q.i;i.alt='';if(q.x)i.style.objectPosition=q.x+' 10%';b.append(i)}else b.append(el('i',null,q.e))}
    if(!ouvert){const c=el('canvas');b.append(c);friture(c,false);b.disabled=!chef}
    s.append(el('b',null,ouvert||chef?q.n:'Ligne brouillée'),ouvert?(vus().includes(t.id)?'Réécouter':'Nouveau'):'Le '+date(t)+(chef?' · aperçu':''));
    b.append(s);gr.append(b)});
  d.append(en,el('p',null,chef?'Toi seul peux ouvrir les transmissions à venir. Les autres attendent la date.':'Une nouvelle arrive de temps en temps, jusqu’à la veille du départ. Pas un mot à Thomas.'),gr);
  d.addEventListener('close',()=>d.remove());document.body.appendChild(d);d.showModal();
}
window.evgTeasers={ouvrir,jouer:id=>{const t=T.find(x=>x.id===id);if(t&&permis())jouer(t)},liste:T};
document.documentElement.classList.toggle('tz-non',!permis());
document.addEventListener('click',()=>document.documentElement.classList.toggle('tz-non',!permis()),true);
guetter();
})();
