/* Teasers (V110 : conversations entre les trois voix) : quinze transmissions brouillées, programmées jusqu'à la veille de l'EVG : une par protagoniste, des sujets du groupe, puis tous ensemble.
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
 ['patron','Joyeux Noël, señores. Le cartel offre un jambon à chacun.','JOYEUX NOËL.\nLe cartel régale.','scan'],
 ['tecnico','Un jambon ! Et moi, j’ai reçu une boîte de pastilles pour la gorge !'],
 ['patron','C’était un cadeau pour nous tous.','','tord'],
 ['debilo','Moi j’ai demandé au Père Noël s’il cherchait un associé. Il fait tout à perte, le mec. Zéro biz.'],
 ['tecnico','Et Thomas ? Qu’est-ce qu’il a demandé, Thomas ?'],
 ['patron','Une raquette. Un bandeau. Et Federer.'],
 ['tecnico','Et Ambre, elle a demandé quoi ?'],
 ['patron','Qu’il range la raquette, le bandeau et Federer.'],
 ['debilo','Patrón, y a un paquet pour toi. C’est gros, ça a deux grandes oreilles !','DEUX GRANDES OREILLES ?','mire'],
 ['patron','Enfin. La coupe.'],
 ['debilo','Ah non. C’est un lapin.'],
 ['patron','Pas content.'],
 ['debilo','Oh là, il va mettre un triplé ! Rangez le sapin !'],
 ['tecnico','¡Golazo! Le lapin est titulaire, la coupe reste à la maison !','','rouge']],
 rep:[['Merci pour le jambon','Il te sera facturé. Le cartel n’est pas une association.'],['Pauvre Patrón','Il a gardé le lapin. Il lui parle, le soir.']]},
{id:'reveillon',d:'2026-12-31T18:00',a:'DERNIER APPEL DE L’ANNÉE.\nPersonne ne s’écoute.',b:'Souhaiter la bonne année',f:'BONNE ANNÉE.\nPas un mot à Thomas.',pas:[
 ['tecnico','Dernière journée du championnat, messieurs dames ! L’année deux mille vingt-six rentre au vestiaire !','L’ANNÉE 2026\nRENTRE AU VESTIAIRE.','scan'],
 ['patron','Bonne résolution : cette année, je gagne la coupe.'],
 ['tecnico','Je l’ai archivée, celle-là ! J’ai la même phrase en cassette, en disque et en streaming !','','rouge'],
 ['debilo','Moi ma résolution, c’est d’arrêter de vendre des trucs que j’ai pas. J’en ai déjà vendu douze, des résolutions.'],
 ['patron','Et le journaliste ?'],
 ['tecnico','Je parlerai moins fort !','JE PARLERAI\nMOINS FORT !','tord'],
 ['patron','On vient de perdre une vitre.'],
 ['debilo','Et Thomas, il a pris quoi comme résolution ?'],
 ['patron','Raconter le BMX en trente-neuf minutes au lieu de quarante.'],
 ['tecnico','Une minute de gagnée ! C’est l’exploit de l’hiver !'],
 ['patron','L’année prochaine, il se marie. Mais avant, il est à nous.','AVANT LE MARIAGE,\nIL EST À NOUS.','rouge']],
 rep:[['Bonne année, Patrón','Il a dit merci. Il a regardé sa montre.'],['Moi, j’arrête l’alcool','Charles vient de s’évanouir.']]},
{id:'clement',d:'2027-01-23T18:00',a:'ÇA TOURNE.\nTu es dans le champ.',b:'Couper la caméra',f:'ÇA TOURNE ENCORE.\nDis quelque chose.',pas:[
 ['patron','On a un problème. Il s’appelle Clément. Il filme.','CLÉMENT FILME.','scan'],
 ['tecnico','Enfin un confrère ! Le grand reportage ! La vérité en images !'],
 ['patron','Il filme ses pieds une fois sur deux.'],
 ['tecnico','Les pieds, chez moi, en Argentine, c’est sacré ! Le petit roi, on lui filme que ça !'],
 ['debilo','Moi il m’a filmé en train de compter mes billets. J’ai recompté pour la caméra, j’en avais plus.','','tord'],
 ['patron','Ce qui se passe à Saragosse ne va pas chez Ambre.','RIEN NE VA\nCHEZ AMBRE.','rouge'],
 ['debilo','Trop tard, il a demandé si elle préférait le montage avec ou sans musique.'],
 ['tecnico','Avec mes commentaires ! Version longue ! Six heures !'],
 ['patron','Six heures de toi, même Ambre annule le mariage.'],
 ['debilo','Je peux lui vendre un cache pour l’objectif. C’est une chaussette. Dix balles.'],
 ['patron','Prends-en deux. Une pour Clément, une pour le journaliste.']],
 rep:[['Clément, pose ça','Il a zoomé.'],['Je suis bien, là ?','De profil, oui. Reste de profil.']]},
{id:'charles',d:'2027-01-14T19:00',a:'COMMUNIQUÉ OFFICIEL.\nLe Ministère des Chupitos.',b:'Se mettre au garde-à-vous',f:'LE MINISTRE\nT’ÉCOUTE.',pas:[
 ['patron','Silence. Le ministre Charles prépare son budget.','LE MINISTRE\nPRÉPARE SON BUDGET.','scan'],
 ['tecnico','Le ministre entre dans l’hémicycle ! Il pose son plateau ! Il a déjà servi l’opposition !'],
 ['debilo','C’est un vrai ministre ? Parce que j’ai une histoire de scooter, à la douane…'],
 ['patron','C’est le seul ministre qui tient ses promesses. Une tournée promise, une tournée servie.'],
 ['tecnico','Alors que toi, une coupe promise…','','tord'],
 ['patron','Pas content ? Triplé.'],
 ['tecnico','Triplé de quoi ? De chaises ? Tu n’as pas quitté le bar !'],
 ['tecnico','Jamais ! Article premier de la Constitution : Thomas ne paie rien !','ARTICLE 1 :\nTHOMAS NE PAIE RIEN.','rouge'],
 ['debilo','Et l’article deux ?'],
 ['patron','Un verre d’eau entre deux. Même le cartel respecte l’article deux.','ARTICLE 2 :\nUN VERRE D’EAU ENTRE DEUX.','scan'],
 ['debilo','L’eau, je la fais à cinq euros.'],
 ['tecnico','Scandale au Ministère ! Le Débilo a privatisé l’eau !']],
 rep:[['Vive le ministre','Il te compte dans la prochaine tournée.'],['Je vote contre','Vote enregistré. Un chupito pour toi.']]},
{id:'biz',d:'2027-02-01T19:00',a:'OFFRE À SAISIR.\nTrès peu légale. Non, pardon : très peu chère.',b:'Voir l’offre',f:'ALORS,\ntu prends ?',pas:[
 ['debilo','Bienvenue à la boutique de l’ovni ! Tout doit partir, moi le premier !','TOUT DOIT PARTIR.\nLui le premier.','mire'],
 ['patron','Qu’est-ce que tu vends ?'],
 ['debilo','Des bouts de pelouse de tes matchs. Très bon état. Personne a couru dessus.'],
 ['tecnico','¡Magnífico! Il l’a tué ! Avec un bout de pelouse !','','rouge'],
 ['patron','Combien tu en as vendu ?'],
 ['debilo','Quatre mille. J’ai acheté une voiture, un snack, et la moitié d’un phare.'],
 ['tecnico','Quarante ans de presse, et je loue un studio ! Et lui, il a un phare !'],
 ['debilo','La moitié. Celle qui éclaire pas.','LA MOITIÉ\nQUI N’ÉCLAIRE PAS.','noir'],
 ['patron','Et pour Thomas, tu as quelque chose ?'],
 ['debilo','Une photo dédicacée de lui-même. Il l’a achetée deux fois.'],
 ['tecnico','Et le roi argentin, tu as quelque chose du roi argentin ?'],
 ['debilo','Un lacet. Mais c’est pas donné, il fait douze centimètres.'],
 ['patron','Douze centimètres. C’est lui en entier.','','tord']],
 rep:[['Je prends la pelouse','Vendu. Livraison entre demain et jamais.'],['C’est une arnaque','Il préfère le mot aventure.']]},
{id:'match',d:'2027-02-08T19:00',a:'EN DIRECT DU STADE.\nIl reste une minute.',b:'Prendre sa place',f:'IL DEMANDE\nton avis.',pas:[
 ['tecnico','Saragosse, quatre-vingt-dixième minute ! El Patrón est seul devant le but !','SEUL DEVANT LE BUT.','scan'],
 ['patron','Je contrôle.'],
 ['tecnico','Il contrôle ! Il se recoiffe ! Il salue un ami en tribune ! Tire, par pitié !'],
 ['patron','Je choisis mon angle.'],
 ['tecnico','Il y a sept mètres trente-deux d’angles ! Prends-en un !','','rouge'],
 ['debilo','Eh, excusez-moi, je passe avec les chips. Attention, chaud devant ! Oh pardon, j’ai marché sur un truc rond.'],
 ['tecnico','BUT ! Le Débilo a marqué ! ¡Golazo! Avec un plateau de chips !','BUT DU DÉBILO !\nAVEC LES CHIPS !','mire'],
 ['debilo','C’était à vous, le ballon ? Je peux vous le revendre.'],
 ['patron','C’était une passe. Ma passe.'],
 ['tecnico','Le roi argentin a appelé ! Il veut le maillot du vendeur de chips !'],
 ['patron','Pas content.','PAS CONTENT.','noir'],
 ['tecnico','Attention ! Quand il n’est pas content, il met un triplé ! Et il part ! Un ! Deux ! Trois !'],
 ['patron','Triplé.','TRIPLÉ.','rouge'],
 ['tecnico','Dans le mauvais but ! Les trois ! Dans le mauvais but !','','mire'],
 ['patron','Je n’ai jamais dit lequel.'],
 ['tecnico','Et pendant ce temps, Thomas est convaincu qu’il aurait fait mieux ! En BMX !']],
 rep:[['C’était une passe','El Patrón t’invite à dîner. Il choisira l’angle de la table.'],['Vive les chips','Le Débilo a signé trois ans. Il n’a pas lu.']]},
{id:'alerte',d:'2027-02-24T19:00',a:'ALERTE.\nTHOMAS A POSÉ UNE QUESTION.',b:'Quelle question ?',f:'TIENS BON.\nPlus qu’un jour et demi.',pas:[
 ['debilo','Alerte ! Alerte ! Thomas m’a appelé ! Il m’a demandé ce que je faisais ce week-end !','THOMAS A APPELÉ\nLE DÉBILO.','rouge'],
 ['patron','Et tu as répondu quoi ?'],
 ['debilo','J’ai paniqué. J’ai dit : rien, je vais pas à Saragosse.','« JE VAIS PAS\nÀ SARAGOSSE. »','noir'],
 ['tecnico','¡Madre mía! Il l’a dit ! Il l’a dit avec le nom de la ville !'],
 ['patron','Et lui ?'],
 ['debilo','Il a dit : c’est où, Saragosse ? J’ai dit : à côté de Marseille.'],
 ['tecnico','Sauvé par la géographie ! Quel arrêt sur la ligne !','SAUVÉ PAR\nLA GÉOGRAPHIE !','mire'],
 ['patron','Pas content. Mais alors, pas content du tout.'],
 ['debilo','Aïe. Triplé ?'],
 ['patron','Quadruplé.','QUADRUPLÉ.','rouge'],
 ['patron','Désormais, plus personne ne répond au téléphone. Vous êtes tous malades.'],
 ['debilo','J’ai des faux certificats. Y en a un où je suis enceinte, mais ça passe.'],
 ['tecnico','Et moi, je me tais jusqu’à vendredi ! Parole de journaliste !'],
 ['patron','Dix euros qu’il tient quatre secondes.'],
 ['tecnico','JE TIENDRAI !','','tord'],
 ['patron','Deux.','DEUX.','noir']],
 rep:[['Je n’ai rien dit','Continue comme ça. Encore un jour et demi.'],['Il m’a appelé aussi','Tu as une angine. Depuis maintenant.']]},
{id:'patron',d:'2026-12-22T18:00',a:'TRANSMISSION INTERCEPTÉE.\nNe prévenez pas Thomas.',b:'Décrocher',pas:[
 ['patron','Señores. Vous êtes dans l’opération.','SEÑORES.\nVous êtes dans l’opération.','scan'],
 ['patron','Vendredi vingt-six février. Saragosse.','26 FÉVRIER.\nSARAGOSSE.','mire'],
 ['tecnico','¡Saragosse! La ville où El Patrón a raté un but vide, messieurs dames ! Vide ! Même le gardien était gêné !','','rouge'],
 ['patron','Le but avait bougé.'],
 ['tecnico','Le but avait bougé ! Trente ans de journalisme, on ne me l’avait jamais faite !'],
 ['patron','Toi, en trente ans, tu n’as jamais touché un ballon. Même en photo.','','tord'],
 ['tecnico','Il quitte la France, il débarque en Espagne, il dit : je serai le roi du ballon rond ! Et on attend toujours la couronne !'],
 ['patron','Roi du ballon rond, et roi du cartel. La couronne est au pressing.'],
 ['tecnico','Le cartel ? Quel cartel ? Moi, à Buenos Aires, un cartel, c’est une affiche !'],
 ['tecnico','Il est allé à Madrid pour la coupe aux grandes oreilles ! Il est revenu avec un magnet pour le frigo !'],
 ['patron','La coupe a de grandes oreilles. Elle m’entend arriver. Elle s’en va.'],
 ['debilo','Wesh, c’est qui qui crie ? J’étais tranquille à Marseille, moi. On m’a dit : viens, y a un match.'],
 ['debilo','Je suis dans mon coin, je fais mon biz. J’ai vendu trois cents écharpes de l’EVG. Y a une faute dessus, mais ça part tout seul.'],
 ['debilo','Sur la Canebière, on m’appelle l’ovni. Je passe, personne comprend, et y a plus de stock.'],
 ['patron','Ce n’est pas un match. C’est l’EVG de Thomas.'],
 ['debilo','Ah, Thomas ! Le petit de Pollestres qui pleure quand Federer perd ?'],
 ['tecnico','Lui-même ! Une fois devant Wimbledon, une fois à Noël ! Quelle régularité !'],
 ['patron','Thomas sait qu’il se prépare quelque chose. Il ne sait pas quoi. Il dort mal.','Thomas ne sait rien.\nIl dort mal.','tord'],
 ['debilo','Attends, moi aussi je sais pas quoi. Ça veut dire que c’est mon EVG ?'],
 ['patron','D’ici là, des gens vont vous appeler. Ils travaillent tous pour moi. Enfin, presque tous.','Des gens vont vous appeler.','noir'],
 ['tecnico','Presque ! Il parle de moi ! Je suis un journaliste libre !'],
 ['patron','Libre, oui. Personne ne t’a jamais recruté.'],
 ['patron','Un seul mot à Thomas, et vous payez toutes les tournées.','UN SEUL MOT\nET VOUS PAYEZ TOUT.','rouge']],
 rep:[['Compris, Patrón','Bien. Cette conversation n’a jamais existé.'],['C’est qui, les autres ?','Chaque chose en son temps. Le prochain parle très, très fort.']]},
{id:'tecnico',d:'2027-01-08T18:00',a:'FRÉQUENCE INCONNUE.\nQuelqu’un hurle.',b:'Baisser le son',pas:[
 ['tecnico','Et c’est parti, mesdames et messieurs ! Bienvenue à l’entraînement !','BIENVENUE\nÀ L’ENTRAÎNEMENT !','scan'],
 ['tecnico','Sur le terrain, douze joueurs ! Onze qui savent, et Thomas !','11 qui savent.\nEt Thomas.','tord'],
 ['patron','Et un qui hurle depuis la tribune. Baisse le son.'],
 ['tecnico','Je baisserai le son quand tu marqueras ! Dimanche, sept tirs, sept pigeons touchés !','','rouge'],
 ['patron','Les pigeons étaient hors-jeu.'],
 ['tecnico','Mon père est argentin, ma mère est française, et ni l’un ni l’autre n’a compris cette phrase !'],
 ['patron','Personne ne me comprend. C’est le prix de la couronne.'],
 ['tecnico','Le roi, je sais qui c’est ! Il est petit, il est argentin, et le ballon, il le caresse ! Toi, tu le convoques !','','rouge'],
 ['patron','Pas content ? Triplé.'],
 ['tecnico','Triplé ! Lui, ses triplés, il les met en chaussons, avant le petit déjeuner !'],
 ['patron','Il est petit. Je l’ai peut-être eu dans ma poche.'],
 ['tecnico','Dans ta poche ? Tu ne lui arrives pas à la cheville, et sa cheville, elle est à vingt centimètres du sol !'],
 ['debilo','Il fait quoi comme poste, le pigeon ? Parce que nous à Marseille, on a des gabians, c’est costaud, ça défend bien.'],
 ['tecnico','Le Marseillais recrute des mouettes ! Et on revient à Thomas ! Il fait le tour du terrain en BMX !'],
 ['patron','Champion à douze ans. Il va encore nous le raconter pendant quarante minutes.'],
 ['tecnico','Quarante minutes ! Et les prolongations !'],
 ['debilo','Moi il me l’a raconté deux fois. La deuxième, c’était pour me réveiller de la première.'],
 ['debilo','Mais j’ai vendu les places ! Dix balles l’histoire du BMX, quinze avec les bruitages ! J’ai fait un billet, mon sang !'],
 ['patron','Le cartel prend trente pour cent.'],
 ['debilo','Le cartel, il a déjà acheté une place, Patrón.'],
 ['tecnico','Oh, il pose une question ! Le groupe se regarde ! Personne ne répond ! Quelle défense !','Il pose une question…\nPERSONNE NE RÉPOND !','mire'],
 ['debilo','Si, moi j’ai répondu. J’ai dit : c’est une surprise, tu verras bien le vingt-six.'],
 ['patron','Tu as dit quoi ?','TU AS DIT QUOI ?','noir'],
 ['debilo','Le vingt-six ! J’ai pas dit de quel mois, je suis pas fou !'],
 ['tecnico','But contre son camp ! ¡Madre mía! Fermez le stade !','BUT CONTRE SON CAMP !','rouge'],
 ['tecnico','Le coup d’envoi approche ! Le foie est déjà à l’échauffement !','LE FOIE\nS’ÉCHAUFFE.','scan']],
 rep:[['Qui est titulaire ?','Tout le monde ! Et Charles est déjà sur le banc, avec les verres !'],['Moins fort !','Impossible ! C’est le volume minimum !']]},
{id:'fumadora',d:'2027-01-18T19:00',a:'ELLE NE DONNE PAS SON NOM.\nElle demande du feu.',b:'Lui répondre',pas:[
 ['patron','La Fumadora. Elle sait tout sur tout le monde. Elle ne parle qu’à moi.','Elle sait tout\nsur tout le monde.','noir','fumadora'],
 ['tecnico','Faux ! Elle m’a parlé hier ! En direct ! En exclusivité !'],
 ['patron','Elle t’a dit : pousse-toi.'],
 ['tecnico','Et avec quelle intensité ! Quelle voix ! J’ai encore des frissons !'],
 ['debilo','Moi elle m’a demandé du feu. J’ai appelé les pompiers. J’ai mal compris, je crois.','','tord'],
 ['patron','Elle dit que l’un de vous a failli tout raconter à Thomas.','L’UN DE VOUS\nA FAILLI PARLER.','rouge','fumadora'],
 ['tecnico','Un traître ! Des noms ! Clément, avec son téléphone greffé à la main ? Charles, après la troisième tournée ?'],
 ['debilo','C’est pas moi ! Enfin, demande quand même, je me souviens pas de tout.'],
 ['patron','Elle a un prénom. Elle a souri.','Elle a un prénom.\n███████','tord','fumadora'],
 ['tecnico','Donne-le, ce prénom ! Le public a le droit de savoir !'],
 ['patron','Le public a surtout le droit de te couper le micro.'],
 ['tecnico','Et toi, qui t’a coupé les jambes ? Deux buts en trois saisons, dont un avec le dos !','','rouge'],
 ['patron','C’était un très beau dos.'],
 ['tecnico','En Argentine, on pleure quand on marque ! Lui, il marque, il regarde sa montre ! Je ne comprends pas cet homme !'],
 ['patron','J’avais rendez-vous avec le cartel. Le cartel du jambon. On ne fait pas attendre le jambon.'],
 ['patron','Et puis, quand je ne suis pas content, je mets un triplé.','PAS CONTENT ?\nTRIPLÉ.','rouge'],
 ['tecnico','Triplé à l’entraînement ! Contre des plots !'],
 ['patron','Un des plots m’avait mal regardé. Pas content. Triplé.'],
 ['debilo','Et Thomas, il fume ?'],
 ['patron','Thomas, il bleuit.'],
 ['patron','Elle dit aussi : prenez une veste. Le vent de Saragosse ne plaisante pas.','PRENEZ UNE VESTE.','scan','fumadora'],
 ['debilo','Moi j’ai pris un maillot de bain. C’est au bord de la mer, non ?'],
 ['debilo','Par contre, des vestes, j’en ai quarante dans le coffre. Vingt balles. Pour Thomas, trente, c’est le marié.'],
 ['patron','Elle a raccroché. Elle raccroche toujours la première.','Elle a raccroché.','noir','fumadora']],
 rep:[['C’est pas moi !','Personne ne t’avait accusé. Intéressant.'],['C’est Clément','Elle souffle la fumée. Ça ne veut pas dire non.']]},
{id:'debilo',d:'2027-01-28T19:00',a:'NUMÉRO MASQUÉ.\nIl a donné son nom quand même.',b:'Décrocher',pas:[
 ['debilo','Wesh la team ! C’est moi ! On m’a confié une mission secrète !','MISSION SECRÈTE.\n(Il le crie.)','mire'],
 ['patron','Personne ne t’a rien confié.'],
 ['debilo','Ben si. T’as dit : surtout, ne touche à rien. J’ai pris ça pour une mission.'],
 ['tecnico','Et il a touché à tout, messieurs dames ! Du grand art ! Il a mis le mois de février à la poubelle !'],
 ['debilo','Je dois surtout pas le dire à Thomas. Attends. C’est pas Thomas, là ? Vous êtes sûrs ?','C’est pas Thomas, là ?\nVous êtes sûrs ?','tord'],
 ['patron','Thomas, c’est celui qui a deux maillots l’un sur l’autre. L’USAP et le Barça.'],
 ['debilo','Ah, c’est un seul gars ? Moi je croyais que c’était deux mecs très proches.'],
 ['debilo','Bon, j’ai perdu le plan. Mais j’ai trouvé un plan de métro, ça va le faire !','PLAN PERDU.\nPlan de métro trouvé.','scan'],
 ['tecnico','Le plan de Marseille ! Il nous emmène au Vieux-Port ! Patrón, réagis, pour une fois que tu cours !','','rouge'],
 ['patron','Je ne cours pas. Je me place.'],
 ['tecnico','Il se place ! Quatre-vingt-dix minutes au même endroit ! Il y a un arbre qui a pris racine à côté de lui !'],
 ['patron','L’arbre a mis moins de buts que moi.'],
 ['tecnico','Un de moins ! Un seul !'],
 ['patron','J’ai quitté la France pour devenir une légende. Pas pour qu’on me compare à un arbre.'],
 ['tecnico','Même l’arbre a une coupe ! Le jardinier est passé mardi !'],
 ['patron','Là, je ne suis pas content. Et tu sais ce que je fais, quand je ne suis pas content.'],
 ['debilo','Un caprice ?'],
 ['patron','Un triplé.'],
 ['patron','L’année prochaine, je la gagne.'],
 ['tecnico','Il dit ça tous les ans ! Même la coupe connaît la phrase par cœur !'],
 ['tecnico','Une légende, c’est une histoire que personne n’a vue ! Là-dessus, on est d’accord !','','rouge'],
 ['debilo','Quoi, y’a pas de métro à Saragosse ? Ah. Bah on marchera !','Il n’y a pas de métro.','noir'],
 ['debilo','C’est pas grave, j’ai déjà vendu soixante tickets de métro. Le biz, c’est la confiance.'],
 ['debilo','Je fais Marseille-Saragosse en Y, sur une roue, avec le jambon sur le porte-bagages. À l’aise.'],
 ['patron','Il ne comprend rien, et il gagne plus que nous deux.'],
 ['debilo','Vous vous disputez, mais au fond vous vous aimez, hein ? Comme Thomas et Djokovic.'],
 ['patron','Raccrochez-lui au nez. Pour Thomas.','','tord']],
 rep:[['Qui l’a engagé ?','Personne. Il est arrivé avec les pizzas.'],['Rends le plan','Il l’a plié en avion. Très bel avion.']]},
{id:'policia',d:'2027-02-05T19:00',a:'POLICÍA.\nOuvrez cette appli.',b:'J’ai rien fait',pas:[
 ['debilo','Allô ? C’est encore moi ! Je suis au poste ! Mais tranquille, je gère !','Le Débilo est au poste.','rouge','policia'],
 ['patron','Qu’est-ce que tu as fait ?'],
 ['debilo','Rien ! Je leur ai demandé le chemin. Et si je pouvais essayer la sirène.'],
 ['tecnico','Et il l’a essayée ! Pendant quarante minutes ! Tout le quartier est debout, messieurs dames !'],
 ['debilo','Ils voulaient savoir qui prépare l’EVG. J’ai rien dit ! J’ai juste donné la liste !','IL N’A RIEN DIT.\nIl a donné la liste.','scan'],
 ['patron','Quelle liste ?','QUELLE LISTE ?','noir'],
 ['debilo','Cyprien, Théo, Clément, Charles, Axel, Yohann, tout le monde ! Même toi ! Profession : attaquant. Le policier, il a rigolé.'],
 ['tecnico','¡Qué maravilla! Même la police a vu ses statistiques !','','rouge'],
 ['patron','Et le journaliste, ils l’ont noté ?'],
 ['debilo','Oui. Dans nuisances sonores. Franco-argentin, crie dans les deux langues.'],
 ['tecnico','C’est de la censure ! Je proteste ! J’exige mon avocat et un micro !'],
 ['patron','Et le cartel, ils en ont parlé ?'],
 ['debilo','Oui. Ils ont dit : c’est qui ? J’ai dit : c’est un monsieur avec beaucoup de jambon.'],
 ['debilo','Et vos adresses ! Et une photo de tout le monde !','Et vos adresses.\nEt vos photos.','tord'],
 ['patron','Et sur Thomas, ils ont quelque chose ?'],
 ['debilo','Un dossier gros comme ça. Quatorze posters de Federer, et une photo d’Ambre. Petite, la photo.'],
 ['tecnico','Ambre appréciera ! Carton jaune pour le futur marié !'],
 ['debilo','Du coup ils sont super sympas. Ils demandent s’il reste de la place !','LA POLICÍA\nVEUT VENIR.','mire','policia'],
 ['debilo','Je leur ai vendu douze porte-clés Thomas. Ils ont payé en billets. Même la fouille, elle m’a rapporté !'],
 ['debilo','À la douane, pareil. Je suis un ovni, moi. Ils cherchent la soucoupe, je passe à pied.'],
 ['tecnico','Voilà un vrai dribble ! Patrón, prends des notes, il a passé plus de défenseurs que toi !'],
 ['patron','Dis-leur qu’on est complet. Et rends la sirène.']],
 rep:[['Raccroche, Débilo','Il a mis le haut-parleur. Le commissaire te salue.'],['Quelle photo ?','Celle où tu dors. Elle est au mur, maintenant.']]},
{id:'toro',d:'2027-02-12T19:00',a:'BRUITS DE PAS.\nLe téléphone tremble.',b:'Ne pas bouger',pas:[
 ['tecnico','Attention, le voilà ! El Toro entre dans l’arène !','EL TORO\nENTRE DANS L’ARÈNE !','rouge','toro'],
 ['tecnico','Il souffle ! Il gratte le sol ! Il cherche un volontaire !','Il cherche\nun volontaire.','tord','toro'],
 ['patron','Prenez le journaliste. Il est bien en chair et il fait du bruit.'],
 ['tecnico','Jamais ! Je suis la voix du peuple ! Prenez l’attaquant, il est déjà immobile !'],
 ['patron','En France, on disait que j’étais une statue. J’ai pris ça pour un hommage.'],
 ['debilo','Moi en Camargue j’ai caressé un taureau. En fait c’était un canapé. Mais un gros.'],
 ['debilo','Je l’ai revendu le soir même. Trois cents balles. Le mec, il attend encore qu’il fasse meuh.'],
 ['tecnico','Il regarde Yohann ! Yohann regarde ses chaussures !','Il regarde Yohann.\nYohann regarde ses pieds.','scan','toro'],
 ['patron','Yohann a un costume de flamenco. Le taureau hésite. Moi aussi, j’hésiterais.'],
 ['debilo','Et si Thomas il met son bandeau de tennis ? Le taureau, il croit que c’est Federer, il demande un autographe.'],
 ['tecnico','Tu imagines Federer face au taureau ? Un revers, une main, l’élégance !'],
 ['patron','Et toi, tu imagines te taire ? Une minute. Pour l’élégance.'],
 ['tecnico','Me taire ? Samedi tu as demandé le ballon, on te l’a donné, et tu l’as rendu à l’adversaire en disant merci !','','rouge'],
 ['patron','La politesse, c’est un poste.'],
 ['tecnico','À Buenos Aires, on t’aurait jeté des chaussures !'],
 ['debilo','Moi je les ramasse et je les revends. La paire, hein. Je suis un pro.'],
 ['tecnico','Le petit roi argentin, lui, il aurait caressé le taureau du pied gauche, et le taureau aurait dit merci !'],
 ['patron','Encore lui. Moi aussi, j’ai un pied gauche. Je le garde pour plus tard.'],
 ['tecnico','Et il charge ! Ah non ! Il vient réserver sa place au karting !','IL VEUT JUSTE\nFAIRE DU KARTING.','mire','toro'],
 ['debilo','Y a pas un casque avec des trous pour les cornes ?'],
 ['patron','Axel garde les clés. Et Thomas ne crie pas box, box, box avant le départ.'],
 ['tecnico','Il crie déjà, Patrón ! Il est dans son salon, et il crie déjà !']],
 rep:[['Olé !','Grave erreur. Il a pris ça pour une invitation.'],['Je suis déjà loin','Lui aussi. Il est juste derrière toi.']]},
{id:'roger',d:'2027-02-19T19:00',a:'APPEL TRÈS CHIC.\nTenez-vous droits.',b:'Ajuster son bandeau',pas:[
 ['patron','J’ai eu Señor Roger. Costume impeccable. Revers impeccable.','SEÑOR ROGER.\nImpeccable.','scan','roger'],
 ['debilo','C’est lequel, Roger ? Le tonton de Thomas ?'],
 ['tecnico','Le tonton ! Il a dit le tonton ! Coupez son micro ! Thomas a appelé son vélo Roger !'],
 ['patron','Je lui ai dit : Thomas se marie. Il a dit : qui ?','« Thomas se marie. »\n« Qui ? »','noir','roger'],
 ['tecnico','Aïe ! À bout portant ! Le cœur du petit ne s’en remettra pas !','','rouge'],
 ['debilo','T’as dit Thomas comment ? Parce que des Thomas, y en a au moins quatre.'],
 ['patron','J’ai dit : celui qui a votre poster au-dessus du lit. Il a dit : lequel ? Ils sont trois mille.'],
 ['patron','J’ai insisté. Il accepte de venir. Dans l’appli. Pas plus loin.','Il vient.\nDans l’appli.','mire','roger'],
 ['tecnico','Grâce à mon reportage ! Reconnais-le ! C’est moi qui ai trouvé son numéro !'],
 ['patron','Tu as trouvé le numéro d’une fromagerie.'],
 ['tecnico','Suisse ! Une fromagerie suisse ! J’étais tout près !','','tord'],
 ['debilo','Du coup, on a commandé quatre kilos de raclette. C’est au nom de Thomas.'],
 ['tecnico','Patrón, explique-moi une chose : tu es le roi du cartel, et tu négocies une remise sur une raclette ?'],
 ['patron','Un roi compte ses pièces. Un journaliste compte ses fautes.'],
 ['debilo','Eh Patrón, ta coupe aux grandes oreilles, j’en ai une au garage. Bon, c’est un lapin en chocolat, mais de loin, ça passe.'],
 ['patron','Combien ?'],
 ['tecnico','Il a dit combien ! Il négocie ! Il va la gagner au rayon confiserie !','','mire'],
 ['debilo','J’en revends la moitié avec un autographe de Roger. Bon, l’autographe, c’est moi. J’ai mis deux g, ça fait plus suisse.'],
 ['patron','Et Ambre, dans tout ça ?'],
 ['tecnico','Ambre mène au score ! Mais Roger revient, Roger pousse, Roger est à deux points du mariage !'],
 ['debilo','Moi à sa place, j’épouse la raclette.'],
 ['patron','Pas un mot à Thomas. Il serait capable d’annuler le mariage.','PAS UN MOT\nÀ THOMAS.','tord']],
 rep:[['Il signe des autographes ?','Il a signé l’addition. À ton nom.'],['Et Djokovic ?','On ne prononce pas ce nom. Jamais.']]},
{id:'tous',d:'2027-02-25T18:00',a:'TOUTES LES LIGNES SONNENT.\nEn même temps.',b:'Tout décrocher',pas:[
 ['patron','Señores. C’est l’heure.','SEÑORES.\nC’EST L’HEURE.','noir'],
 ['tecnico','Toute l’équipe est prête ! Les sacs sont faits ! Enfin, j’espère !','LES SACS SONT FAITS ?','rouge'],
 ['debilo','Moi j’ai pris douze brosses à dents ! Et zéro slip !','12 brosses à dents.\nZéro slip.','tord'],
 ['patron','Pourquoi douze ?'],
 ['debilo','Une par personne ! Je pense aux autres, moi. Par contre, celle de Thomas, je l’ai déjà utilisée.'],
 ['debilo','Les autres sont à vendre. Cinq euros. Six avec le capuchon.'],
 ['patron','La Policía ferme les yeux.','La Policía\nferme les yeux.','scan','policia'],
 ['patron','La Fumadora garde la porte.','La Fumadora\ngarde la porte.','noir','fumadora'],
 ['patron','El Toro s’échauffe. Señor Roger regarde de loin.','El Toro s’échauffe.\nSeñor Roger regarde de loin.','mire','toro'],
 ['tecnico','Et El Patrón ? Il s’échauffe, El Patrón ? Ou il se place ?'],
 ['patron','Demain, je marque. Et tu vas pleurer dans ton micro.'],
 ['patron','Pas content ? Triplé.','PAS CONTENT ?\nTRIPLÉ.','mire'],
 ['tecnico','Tu as déjà dit ça à Madrid ! La coupe t’attend encore ! Enfin non, elle ne t’attend plus, elle a refait sa vie !'],
 ['tecnico','Si tu marques, je paie ma tournée ! Notez la date ! Elle ne sera jamais payée !','','rouge'],
 ['patron','Je suis venu de France pour être roi. Demain, le roi, c’est Thomas. Juste un week-end. Après, il me rend la couronne.'],
 ['tecnico','Attendez. Je comprends ! Pour la première fois, je comprends El Patrón ! ¡Qué momento!'],
 ['patron','Tu as mal compris.','','noir'],
 ['debilo','Arrêtez de vous engueuler, y a Thomas qui se marie, quand même. Ça me fait un truc, là. Ou alors c’est le kebab.'],
 ['tecnico','Il a raison ! Le petit de Pollestres ! Le roi du karaoké éliminé au premier tour ! On l’aime, ce gamin !'],
 ['patron','Oui. Bon. On se calme.'],
 ['tecnico','Il a une larme ! El Patrón a une larme ! ¡Exclusivo!','EL PATRÓN\nA UNE LARME.','tord','patron'],
 ['patron','C’est le vent. Il est violent, à Saragosse.'],
 ['patron','Carte d’identité. Chargeur. Et pas un mot à Thomas.','CARTE D’IDENTITÉ.\nCHARGEUR.\nSILENCE.','scan','roger'],
 ['debilo','Et moi, je dors où ?'],
 ['debilo','Non laissez, j’ai acheté l’hôtel. Enfin, je crois. J’ai signé un truc.'],
 ['debilo','J’arrive sur une roue. Si vous voyez une lumière bizarre dans le ciel, c’est moi. L’ovni.'],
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
