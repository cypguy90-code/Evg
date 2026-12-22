
(()=>{
/* ======================================================================================================
   Le téléphone de Thomas · V16
   Des conversations privées (Ambre, le patron, Violette) et des groupes (les témoins, la team de la mariée,
   le groupe de l'EVG, la cérémonie). Chaque étape est l'un de ces objets :
     ['a','texte']                       message (qui = code de SP)
     {sys:'texte'}                       ligne système (« Thomas a été ajouté au groupe »)
     {del:'a'}                           « Ambre a supprimé un message »
     {voice:'kylian-foot',who:'c',len:'0:04'}   message vocal (fichier de assets/)
     {photo:'assets/x.png',who:'c',cap:'…'}     photo
     {any:[[étapes…],[étapes…]]}         une variante tirée au hasard à chaque partie
     {q:[[réponse, confiance, [réactions], {r:'😂', rs:respect, f:'drapeau'}]], t:12, late:[confiance,[réactions]]}
       choix de Thomas ; t = secondes pour répondre (sinon « Vu » et réactions de « late »).
   La fin d'une conversation déclenche un verdict, un effet (Mission passed / Wasted, son) et peut débloquer
   une conversation cachée. Quand tout est lu : Ambre appelle.
   ====================================================================================================== */
const SP={
 a:['AMBRE','#ff86b4','assets/bride11.webp'], t:['THOMAS','#7dffe6','assets/thomas11.webp'], c:['CLÉMENT','#7dffe6','assets/clem12.webp'],
 d:['AÏOLI','#ffd166','🐶'], th:['THÉO','#ffd166','🎙️'], v:['VIOLETTE','#c9a6ff','🌸'], ch:['CHARLES','#ff9f5a','🥃'],
 mx:['MAXIME','#58fff2','🧢'], mg:['MARGO','#ff86b4','💅'], ma:['MAËLYS','#ffb3d1','👰'], j:['JADE','#a6ffcb','💐'],
 la:['LAURE','#ffd6a6','🥂'], le:['LÉA','#c6b3ff','💄'], lu:['LUC','#9fd8ff','🕶️'], p:['LE PATRON','#cfe3ff','🏨'],
 y:['YOHANN','#ffcf66','💃'], n:['NICOLAS','#9ff','🍺'], r:['ROMAIN','#f9a','🎤'], an:['ANTOINE','#bdf','📸'],
 ax:['AXEL','#fd9','🏎️'], cy:['CYPRIEN','#cfa','🗺️'], va:['VALENTIN','#fbd','🎧'],
 se:['SÉBASTIEN','#9fd8ff','🏖️'], go:['LA GOUVERNANTE','#ffd6a6','🧹'], vn:['LE VEILLEUR DE NUIT','#c6b3ff','🔦'], cf:['LE CHEF','#ffcf66','👨‍🍳'],
 mm:['MAMAN','#ffb3d1','🏡'], pp:['PAPA','#9fd8ff','🏉']
};
/* ---------------------------------------------- Les conversations ---------------------------------------------- */
const EP=[
{id:'depart',ico:'❤️',title:'Ambre',sub:'Départ de Sérignan',preview:'Tu es parti à quelle heure, exactement ?',status:'Ambre est en ligne',steps:[
 {any:[[['a','Coucou mon cœur. Tu es parti de Sérignan à quelle heure ?']],[['a','Bonjour futur mari. Petite question innocente : tu es parti à quelle heure ?']]]},
 {q:[
  ['6 h pile, frais comme un gardon 🐟',5,[['a','La caméra de la voisine dit 6 h 47. En pyjama de l’USAP.'],['a','Je t’aime quand même.']],{r:'😂'}],
  ['On est juste passés dire au revoir au Central, 5 minutes',-10,[['a','Le Central, c’est à Argelès. Ce n’est pas sur la route, Thomas.'],['a','Et il ouvre à 23 h. Donc tu es parti… hier soir.']],{r:'💀'}],
  ['Je n’ai pas dormi, j’ai révisé la route sur F1 toute la nuit',0,[['a','Tu as fini 14e à Monaco. La PlayStation était encore chaude.'],['a','Et après tu as revu Wimbledon 2019. Je t’ai entendu crier « POURQUOI ROGER » à 3 h.']],{r:'🙄'}]
 ],t:14,late:[-5,[['a','Vu à 06:52.'],['a','Tu dors au volant ou tu réfléchis à un mensonge ?']]]},
 ['a','Tu as pris le maillot du Barça ou celui de l’USAP ?'],
 {q:[
  ['Les deux, l’un sur l’autre. Je suis bilingue.',5,[['a','Tu vas transpirer en catalan.'],['a','Et le bandeau « RF » dans la boîte à gants, c’est pour quoi ?']]],
  ['Aucun. Chemise. Je suis un gentleman.',10,[{photo:'assets/thomas11.webp',who:'c',cap:'📸 Le gentleman. Les deux maillots sont SOUS la chemise.'},['a','Gentleman en couches. Comme un oignon.']],{r:'🧅'}],
  ['Celui du Barça, on est en Espagne, faut s’intégrer',-5,[['a','Saragosse, c’est l’Aragon. Tu vas te faire plein d’amis.']]]
 ]},
 ['d','Wouf.'],
 ['a','Aïoli demande si tu lui ramènes quelque chose.'],
 {q:[
  ['Un jambon entier. Il est caché dans le pick-up.',10,[['d','WOUF WOUF 🐶❤️'],['a','Tu viens de devenir son humain préféré. Je suis jalouse.'],['a','Pas autant que de Federer, mais presque.']],{r:'❤️'}],
  ['Une casquette de la Policía',5,[['a','Elle va la manger. Comme le reste.']]],
  ['Je lui ramène Clément',-5,[['d','Grrr.'],['a','Même la chienne sait que ce n’est pas un cadeau.']]]
 ]}
]},
{id:'temoins',ico:'🍻',title:'Les témoins du marié',sub:'Théo, Clément, Charles, Maxime, Margo',group:true,preview:'Charles : « ordre du jour : les chupitos »',status:'5 participants',steps:[
 {sys:'Charles a renommé le groupe « 🥃 Ministère des Chupitos »'},
 ['ch','Ordre du jour : les chupitos. Combien par personne ?'],
 ['mg','Je rappelle que je suis la seule témoin raisonnable de ce groupe.'],
 ['mx','Raisonnable, Margo ? Tu as fait le Central en talons.'],
 ['th','Je propose qu’on demande au futur marié. @Thomas ?'],
 {q:[
  ['Un par témoin. On est des gentlemen.',5,[['ch','Un par témoin… PAR BAR.'],['mg','Ça fait combien de bars, Charles ?'],['ch','Tous.']],{rs:5}],
  ['Zéro, je suis sous surveillance d’Ambre',10,[['c','Il a peur 😂'],['th','Il a raison d’avoir peur.'],['mx','Capture d’écran envoyée à Ambre. Pour son dossier.']],{rs:-5,r:'🫡'}],
  ['Je veux le niveau bleu-bite maximal',-10,[['mg','Le bleu-bite n’est PAS une couleur.'],['ch','C’est un mode de vie, Margo.'],{voice:'zemmour-benvoyons',who:'mx',len:'0:03'}],{rs:10,r:'🔵'}]
 ],t:12,late:[-3,[['ch','Il a lu et il n’a pas répondu.'],['ch','Je prends ça pour un « dix ».']]]},
 ['c','Petit point logistique : qui garde les alliances ?'],
 ['mx','Pas toi, Clément.'],['th','Pas toi, Clément.'],['mg','Surtout pas toi, Clément.'],
 {q:[
  ['Clément. J’ai confiance.',-5,[['c','MERCI. Enfin quelqu’un.'],['th','On va les retrouver dans un tabouret du Tubo.']],{rs:5}],
  ['Margo. Elle est la seule à avoir un sac.',10,[['mg','Enfin un homme intelligent.'],['ch','Il voulait les donner à Federer. On l’a raisonné.'],['c','Je suis vexé mais je comprends.']],{r:'💅'}],
  ['Aïoli. Personne ne fouille une chienne.',5,[['th','Génie.'],['ch','Elle va les avaler.'],['c','C’est un coffre-fort qui fait wouf.']],{rs:5}]
 ]},
 ['th','Dernier point : mon discours d’officiant fait 14 minutes. Trop long ?'],
 {q:[
  ['Parfait, comme une course de BMX : court et intense',10,[['th','14 minutes, c’est 7 courses de BMX, Thomas.'],['th','Je coupe la partie sur Djokovic.']]],
  ['Tant que tu parles de mon titre de champion de France jeune',5,[['th','C’est déjà le chapitre 2. Avec diapositives.']]],
  ['Fais 2 minutes et ouvre le bar',-5,[['mg','Violette va te tuer.'],['ch','Je vote pour le bar.']],{rs:10}]
 ]}
],end:(g)=>g.respect>=10?{fx:'passed',txt:'Les témoins te respectent. Charles prépare une tournée en ton honneur.',gag:'kyliancentral'}:{fx:'wasted',txt:'Les témoins ont créé un nouveau groupe sans toi : « Thomas ne doit pas savoir ».',gag:'zemunechose'}},
{id:'paradise',ico:'💳',title:'Ambre',sub:'La carte du Paradise',preview:'C’est quoi cette carte tamponnée 9 fois ? 😐',status:'Ambre est en ligne',steps:[
 ['a','J’ai rangé ton portefeuille. Question simple, réponse simple.'],
 {photo:'assets/gta-v-watch.png',who:'a',cap:'📸 Pièce à conviction n° 1'},
 ['a','C’est quoi cette carte de fidélité du Paradise ? Tamponnée 9 fois sur 10. 😐'],
 {q:[
  ['Veille concurrentielle pour l’hôtel de Béziers',0,[['a','L’hôtel fait de la veille à 3 h du matin ?'],['a','Avec des tampons en forme de cœur ?']]],
  ['C’est la carte de Clément, il me l’a confiée',5,[['c','Je confirme. Enfin… je confirme si je suis invité au mariage.'],['a','Tu es témoin, Clément.'],['c','Alors je ne confirme plus rien.']],{r:'🤨'}],
  ['La 10e est offerte. J’économisais pour notre mariage 💍',10,[['a','C’est… presque romantique.'],['a','Presque.']],{r:'🫠'}]
 ],t:10,late:[-10,[{del:'a'},['a','J’ai supprimé ce que j’allais dire. Pour ton bien.']]]},
 ['a','Et au Central, tu as une carte aussi ?'],
 {q:[
  ['Non. Au Central, je suis actionnaire.',-5,[['a','Ça explique beaucoup de choses sur notre budget.'],['a','Avec la ligne « acompte Federer : 0 €, refusé par son agent ».']]],
  ['Au Central, c’est eux qui ont une carte à mon nom',5,[['a','J’ai vu ta photo derrière le bar. Encadrée. Avec une bougie.']]],
  ['Je ne connais pas le Central',-10,[{voice:'kylian-central',who:'c',len:'0:04'},['a','Même Kylian dit que tu y as fini défoncé.']],{r:'💀'}]
 ]},
 ['a','Dernière question. Tu la gardes, cette carte ?'],
 {q:[
  ['Je te l’offre. La 10e, c’est pour toi 💍',15,[['a','Accepté. Et c’est moi qui choisis la consommation.']],{r:'❤️'}],
  ['Aïoli l’a mangée',5,[['d','Wouf. (je n’ai rien mangé)'],['a','Elle a l’air très sincère. Plus que toi.']]],
  ['Je vais la faire encadrer',-10,[['a','Dans notre salon ? À côté de la photo du mariage ?'],['a','Enfin, sous Federer. Tout est sous Federer, dans ce salon.'],['a','Courageux.']]]
 ]}
]},
{id:'mariee',ico:'👰',title:'Team mariée 💐',sub:'Maëlys, Jade, Laure, Léa, Luc… et toi ?!',group:true,preview:'Maëlys a ajouté Thomas au groupe (par erreur)',status:'6 participants',steps:[
 {sys:'Maëlys a ajouté Thomas au groupe'},
 ['ma','Bon. Pour l’EVJF, on part sur le thème « Ambre reine de Collioure » ou « Hawaï avant l’heure » ?'],
 ['j','Hawaï !! Colliers de fleurs et cocktails 🌺'],
 ['lu','Je viens en chemise à fleurs, c’est non négociable.'],
 ['le','Attendez… pourquoi il y a « Thomas » dans le groupe ?'],
 ['la','…'],
 ['ma','OH NON.'],
 {q:[
  ['Je n’ai rien vu. Je suis un fantôme. 👻',5,[['ma','Un fantôme qui écrit.'],['le','Il a TOUT vu.']],{r:'👻'}],
  ['Thème Hawaï, je valide, c’est notre lune de miel !',-5,[['ma','Il valide.'],['j','IL VALIDE NOTRE EVJF.'],['la','On change tout. Thème « Thomas ne doit pas savoir ».']]],
  ['Je reste. J’ai des infos sur l’EVG à échanger.',10,[['lu','Intéressant. Quelles infos ?'],['ma','On t’écoute, beau-frère.']],{r:'👀'}]
 ],t:10,late:[0,[['le','Il lit sans répondre…'],['ma','Comme un espion du Paradise.']]]},
 ['ma','Une chose, Thomas : est-ce que tu as gardé la surprise de Néffiès pour toi ?'],
 {q:[
  ['Oui. La demande pour ses 30 ans, c’était ma plus belle course.',15,[['ma','…Ok, je pleure.'],['j','Il est mignon en fait.'],['lu','Je retire la moitié de ce que j’ai dit sur lui.']],{r:'🥹'}],
  ['J’ai tout raconté au Central',-10,[['ma','À ARGELÈS ?'],['la','À des inconnus ?'],['ma','Je préviens ma sœur.']]],
  ['C’est Aïoli qui portait la bague',5,[['ma','Je confirme, elle avait un nœud papillon.'],['le','Aïoli est plus classe que la moitié des invités.']]]
 ]},
 ['ma','Bon. Je vais devoir te retirer du groupe.'],
 {q:[
  ['Attends ! Dites à Ambre que je l’aime',10,[['ma','On lui dira. Avec une capture d’écran.']]],
  ['Je pars, mais je garde le thème Hawaï en tête 😏',-5,[['j','Il nous menace.'],['ma','Thème changé. Ce sera « Djokovic ». Pour te punir.']]],
  ['Luc, tu me fais sortir proprement ?',5,[['lu','Je t’escorte. Chemise à fleurs.']]]
 ]},
 {sys:'Maëlys a retiré Thomas du groupe'}
],end:(g)=>g.score>=15?{fx:'passed',txt:'La team mariée t’a validé. Maëlys t’appelle « beau-frère » sans ironie.',unlock:'aioli'}:{fx:'wasted',txt:'Maëlys a tout raconté à Ambre. Le thème de l’EVJF est désormais : « Djokovic ».',gag:'zemaioli'}},
{id:'patron',ico:'🏨',title:'Le patron',sub:'Hôtel · Béziers',preview:'Tu peux faire le shift du soir samedi ?',status:'vu récemment',steps:[
 ['p','Thomas, petit souci : il me manque quelqu’un samedi pour le shift du soir.'],
 ['p','Je rappelle que je t’ai embauché après les Trois Mas à Collioure et le Dali. J’ai lu tes références. Même celle sur la Ferrari.'],
 {q:[
  ['Je suis à Saragosse, patron. EVG.',5,[['p','EVG ? Encore un séminaire ?'],['p','Prends des photos des chambres là-bas. Pour la veille concurrentielle.']]],
  ['Je peux faire le shift en visio',0,[['p','Tu veux accueillir les clients par écran ?'],['p','Le pire, c’est que c’est une bonne idée.']]],
  ['Je vous envoie Clément, il connaît les plateaux',-5,[['c','Je ne connais aucun plateau.'],['p','Il est embauché.']]]
 ],t:12,late:[-5,[['p','Vu à 01:12. Tu es où ?'],['p','Ne réponds pas. J’entends la musique d’ici.']]]},
 ['p','Autre chose : un client a laissé un avis. « Le réceptionniste m’a parlé de BMX pendant 40 minutes. »'],
 {q:[
  ['C’était un client passionné',5,[['p','Il était venu pour un mariage. Il est reparti avec un vélo.'],['p','Le suivant a eu Federer. Il a demandé à changer d’hôtel.']]],
  ['Champion de France jeune, je partage mon savoir',10,[['p','Je vais te faire une plaque à l’accueil. Ça évitera d’en parler.']]],
  ['Ce n’était pas moi, c’était un sosie plus grand',-5,[['p','Un sosie plus grand… et plus costaud ?'],['p','Ça ne ressemble à personne.']]]
 ]},
 ['p','Dernière question : on t’offre la suite nuptiale pour le 13 mars ?'],
 {q:[
  ['Oui ! Et une gamelle pour Aïoli',15,[['p','Gamelle en argent. Elle le mérite plus que toi.']],{r:'🐶'}],
  ['Seulement si le minibar est inclus',-5,[['p','Le minibar sera vide. Je connais tes témoins.']]],
  ['On sera à Hawaï, gardez-la pour Clément',5,[['c','Enfin une suite pour moi.'],['p','Non.']]]
 ]}
],end:(g)=>g.score>=15?{fx:'passed',txt:'Promotion : « Responsable de l’ambiance du hall ». Congé validé.'}:{fx:'wasted',txt:'Tu fais le shift de nuit samedi. En visio. Depuis le Tubo.',gag:'zembenvoyons'}},
{id:'evg',ico:'🎉',title:'EVG Vice Zaragoza',sub:'Les 11 + toi',group:true,preview:'Yohann : « j’ai trouvé un costume de flamenco »',status:'12 participants',steps:[
 ['y','Les gars. J’ai trouvé un costume de flamenco. Taille Thomas.'],
 ['an','📸 J’ai la photo. Pour l’album.'],
 ['ax','Qui conduit le pick-up ? Je rappelle que Thomas joue à F1 et se croit en qualif.'],
 ['cy','J’ai fait un itinéraire. Il passe par 14 bars.'],
 ['va','Je ramène l’enceinte. Playlist : USAP, Barça, et Kylian en boucle.'],
 {voice:'kylian-foot',who:'va',len:'0:03'},
 {q:[
  ['Je conduis. Freinage tardif, zéro regret.',-5,[['ax','NON.'],['n','Il a fait trois fois le tour du rond-point de Sérignan pour « chauffer les pneus ».'],['r','Je prends le volant. Thomas, tu es en passager. Avec un casque.']],{rs:5}],
  ['Axel conduit, moi je fais le copilote « box, box, box »',10,[['ax','Accepté. Mais pas plus de 3 « box » par rond-point.']],{r:'🏁'}],
  ['C’est Aïoli qui conduit',5,[['n','Elle conduit mieux que Clément.'],['c','C’est vrai, ça.']],{rs:5}]
 ],t:12,late:[-3,[['r','Il est déjà au Central, je pense.'],['y','À 9 h du matin ?']]]},
 ['r','Question sérieuse : on fait un karaoké ? Thomas chante quoi ?'],
 {q:[
  ['L’hymne de l’USAP, en catalan, debout sur une chaise',10,[['r','Debout sur une chaise. Pour être à la hauteur.'],['n','Il est petit mais costaud, on l’a dit.'],['y','L’an dernier il a chanté « Roger, reviens » sur du Céline Dion.']],{rs:10}],
  ['Un duo avec Kylian (la voix sur mon téléphone)',5,[{voice:'kylian-central',who:'r',len:'0:04'},['r','Le duo est validé.']]],
  ['Je ne chante pas, je suis le jury',-5,[['y','Le jury qui a été éliminé au premier tour à Galway.']]]
 ]},
 ['cy','Dernier vote : thème de la soirée de samedi ?'],
 {q:[
  ['Tous en bleu-bite',5,[['mg','(Message transféré) Ce n’est PAS une couleur.'],['cy','Margo est partout.'],['mx','Et Djokovic bientôt aussi. J’ai commandé 12 masques.']],{rs:5}],
  ['Soirée Djokovic : interdit de dire son nom',10,[['an','Celui qui le dit paie la tournée.'],['n','Djok… NON.'],['an','Nicolas paie.']],{rs:10,r:'🎾'}],
  ['Soirée costume marron, comme au mariage',0,[['y','Je viens en flamenco marron.']]]
 ]}
],end:(g)=>g.respect>=15?{fx:'passed',txt:'Le groupe vote : tu es officiellement le « Capitaine de soirée ». Charles te doit trois chupitos.',gag:'kylianfoot'}:{fx:'wasted',txt:'Le groupe a désigné Clément capitaine. Que Dieu vous garde.',gag:'zemunechose'}},
{id:'djoko',ico:'🎾',title:'Ambre',sub:'Alerte Djokovic',preview:'Je regarde le tennis avec ma mère…',status:'Ambre est en ligne',steps:[
 ['a','Je regarde le tennis avec ma mère. Djokovic vient de gagner.'],
 {q:[
  ['Éteins. Éteins tout. Je ne veux pas savoir.',5,[['a','Trop tard. Il fait des cœurs à la caméra.']]],
  ['Je fais une minute de silence',0,[['a','Ma mère dit qu’il a l’air gentil.'],['a','Tu respires ?'],['a','Il a dit « Federer, c’était un bon joueur ». ÉTAIT, Thomas.']]],
  ['S’il gagne encore, j’annule le mariage',-15,[['a','Pardon ?'],['a','Répète ça devant Théo. C’est lui qui officie le 13 mars.']],{r:'😡'}]
 ],t:10,late:[-5,[['a','Tu ne réponds plus. Tu es en PLS ?'],['d','Wouf (il est en PLS).']]]},
 ['a','Ma mère demande si on peut l’inviter au mariage. Elle l’adore.'],
 {q:[
  ['Si Djokovic vient, je pars en BMX',5,[['a','Tu as encore ton BMX ?'],['t','Champion de France jeune. Il est dans le garage. Il m’attend.']]],
  ['OK, mais il mange à la table d’Aïoli',10,[['d','Wouf. (j’accepte, il a de bonnes chaussures à mâcher)'],['a','Plan validé.'],['a','Et Federer, à quelle table ? Ah non. Il ne vient pas.']],{r:'😂'}],
  ['C’est ta mère ou moi',-10,[['a','Je choisis ma mère. Elle, au moins, aime le tennis.']]]
 ]},
 ['a','Joker : qui est le plus grand sportif de la famille ?'],
 {q:[
  ['Moi. Champion de France jeune de BMX race.',10,[['a','Tu avais 12 ans et un casque plus grand que toi.'],['a','Mais OK, champion.']]],
  ['Aïoli. Elle court après les pigeons depuis Nice.',5,[['a','Elle n’en a jamais attrapé un.'],['a','Comme toi avec les feux orange.']]],
  ['Djok… non. Je ne peux pas le dire.',0,[['a','Je suis fière de toi.'],['a','Tu allais dire Federer. Il n’est pas de la famille, Thomas.']]]
 ]}
]},
{id:'roger',ico:'🐐',title:'Ambre',sub:'L’invité mystère',preview:'C’est qui « Roger F. » sur le plan de table ?',status:'Ambre est en ligne',steps:[
 ['a','Je relis le plan de table. C’est qui, « Roger F. », entre ta mère et moi ?'],
 {q:[
  ['Un cousin suisse',-5,[['a','Tu n’as pas de cousin suisse.'],['mm','Il n’a pas de cousin suisse.']],{r:'🤨'}],
  ['Federer. On ne sait jamais.',5,[['a','Tu as invité Federer à notre mariage ?'],['a','Avant ou après ma grand-mère ?']]],
  ['J’ai annulé, il coûte trop cher',10,[['a','Tu as demandé le prix ?!'],['c','Il a demandé le prix. J’étais là. Il a pleuré.']],{r:'😂'}]
 ],t:12,late:[-5,[['a','Tu cherches son numéro, là ?']]]},
 ['a','Question simple. Tu te souviens de notre premier rendez-vous ?'],
 {q:[
  ['Bien sûr. Tu portais… une robe ?',-5,[['a','Et la finale de Wimbledon 2019 ?'],['t','14 juillet, 4 h 57, deux balles de match à 8-7 au cinquième.'],['a','…']],{r:'💀'}],
  ['Chaque seconde, mon amour',10,[['a','Bien. Alors c’était quel jour ?'],['d','Wouf. (il transpire)']]],
  ['C’était l’année du 8e Wimbledon ?',-10,[['a','Tu dates notre couple en Wimbledon.']]]
 ]},
 ['a','Dernière question. Federer sonne à la porte pendant la cérémonie. Tu fais quoi ?'],
 {q:[
  ['Je dis oui. À toi. D’abord.',15,[['a','« D’abord. »'],['a','Bon. Je prends.']],{r:'❤️'}],
  ['Je demande une pause entre deux jeux',0,[['th','90 secondes, pas une de plus. C’est le règlement.']]],
  ['Quelle porte ? Il est où ? IL EST LÀ ?',-15,[['a','Thomas.'],['ma','Annule tout, il est irrécupérable.']],{r:'🤦‍♀️'}]
 ],t:10,late:[-10,[['a','Il est déjà à la porte. Je le sais.']]]}
]},
{id:'ceremonie',ico:'🎙️',title:'Cérémonie 13.03',sub:'Théo, Violette, Ambre',group:true,preview:'Violette : « répétition du oui ce soir »',status:'4 participants',steps:[
 ['v','Bonsoir ! Répétition du « oui » à distance. Thomas, à toi.'],
 ['th','Rappel : cérémonie laïque, 15 h 30, Domaine du Petit Malherbes. Téléphones rangés.'],
 {q:[
  ['Oui.',10,[['v','Sobre. Efficace.'],['th','Il l’a dit plus vite que quand on lui parle de Roger. Je note.'],['a','J’ai frissonné.']],{r:'❤️'}],
  ['Oui, box box box !',0,[['th','On avait dit pas de F1 pendant la cérémonie.'],['v','Je note « oui » quand même.']]],
  ['Ouiiii SIUUUU',-5,[{voice:'kylian-foot',who:'th',len:'0:03'},['a','Kylian n’est pas invité.']],{r:'🤦‍♀️'}]
 ],t:8,late:[-10,[['v','Il n’a pas répondu au « oui ».'],['a','…'],['th','On recommence. Et cette fois, réponds.']]]},
 ['v','Les vœux : tu as écrit quelque chose ?'],
 {q:[
  ['Villeneuve-de-la-Raho, la veille des vendanges. Je t’ai vue, j’ai su.',15,[['a','…Je pleure dans mon bureau.'],['th','Je mets ça dans mon discours. Avec ta permission.']],{r:'🥹'}],
  ['Je vais improviser, comme au Central',-10,[['v','On ne fait pas des vœux comme au Central.'],['th','Ni comme un discours de Wimbledon. J’ai lu ton brouillon : « Merci au public ».'],['a','Surtout pas comme au Central.']]],
  ['Trois mots. Comme à Chypre.',10,[['a','Parc d’Akamas… 25 janvier.'],['v','Je ne comprends pas mais c’est beau.']],{r:'❤️'}]
 ]},
 ['th','Dernière question : tenue ?'],
 {q:[
  ['Costume marron, comme prévu',10,[['v','Parfait avec la terracotta et le bleu nuit des témoins.']]],
  ['Le maillot sang et or sous la chemise',0,[['th','S’il dépasse, tu recommences ton oui.'],['a','Pareil pour le bandeau « RF ».']]],
  ['Un costume bleu-bite',-10,[['a','Thomas.'],['v','Je ne sais pas ce que c’est et je ne veux pas savoir.']]]
 ]}
],end:(g)=>g.score>=20?{fx:'passed',txt:'Répétition réussie. Théo a raccourci son discours à 12 minutes.'}:{fx:'wasted',txt:'Violette exige une deuxième répétition. En présentiel. Avec Aïoli comme témoin.'}},
{id:'voyages',ico:'🌺',title:'Ambre',sub:'Cap sur Hawaï',preview:'La valise de la lune de miel, on en parle ?',status:'Ambre est en ligne',steps:[
 ['a','Lune de miel : Hawaï, c’est validé. Tu mets quoi dans la valise ?'],
 {q:[
  ['Le maillot de l’USAP, pour surfer',5,[['a','Il n’y a pas de mêlée sur les vagues, Thomas.'],['a','Et pas de Federer non plus. J’ai vu ton historique : « Roger vacances Hawaï ? »']]],
  ['Mon costume marron, au cas où on se remarie là-bas',10,[['a','Une fois le 13 mars, ça suffira.'],['a','Et non, on ne renouvellera pas nos vœux à Wimbledon.'],['a','Mais c’est mignon.']],{r:'🥰'}],
  ['Ma carte du Paradise, ils en ont peut-être un là-bas',-10,[['a','Thomas.'],['d','Grrr.']]]
 ]},
 ['a','Au Costa Rica, trois semaines, et tu avais juré de ne plus toucher un paresseux.'],
 {q:[
  ['C’est lui qui m’a choisi. On s’est compris.',5,[['a','Vous aviez le même rythme le matin.']]],
  ['C’est lui qui m’a touché',0,[['a','Il a mis 20 minutes à lever le bras, Thomas.']]],
  ['Je croyais que c’était Clément',10,[['c','J’étais même pas au Costa Rica.'],['a','Et pourtant, la ressemblance.']],{r:'😂'}]
 ]},
 ['a','Et en Irlande, tu te souviens du nom d’un seul pub ?'],
 {q:[
  ['Le Connemara !',0,[['a','C’est une région, Thomas.'],['a','Avec des moutons.']]],
  ['Ils s’appelaient tous « Guinness »',5,[['a','Galway, Dublin, Connemara… et zéro souvenir. Bravo.']]],
  ['Je me souviens surtout de Chypre',15,[['a','À Chypre, dans le parc d’Akamas… tes trois mots.'],['a','OK. Tu as gagné. Hawaï, on y va ensemble.'],['d','Wouf ❤️']],{r:'❤️'}]
 ]}
]},
{id:'collioure',ico:'🏖️',title:'Sébastien',sub:'Ex-patron · Les Trois Mas, Collioure',preview:'« Putain, salut Manche à Couille… on a un problème »',status:'vu il y a 3 ans',steps:[
 ['se','Putain… salut Manche à Couille. C’est Sébastien, des Trois Mas. On a un problème.'],
 ['se','Tu te souviens de ton dernier shift de voiturier ? La Ferrari rouge du client de la suite ?'],
 ['se','Elle est rayée. Sur toute la portière. Et le client vient de rappeler l’hôtel.'],
 {q:[
  ['Ah putain… c’était chaud, ce shift-là.',5,[['se','Chaud ? Tu l’as garée en marche arrière « à la BMX ». Entre deux palmiers.'],['se','Le palmier va bien. La Ferrari, moins.']],{r:'🌴'}],
  ['C’est pas moi, c’était Cyprien',0,[{sys:'Sébastien a ajouté Cyprien à la conversation'},['cy','Salut Seb. Pour info, ce soir-là j’étais au shift de nuit, à la réception.'],['cy','Et j’ai vu Thomas faire « vroum vroum » avec la bouche en sortant du parking.'],['se','Merci Cyprien.']],{r:'🫠'}],
  ['Le client avait mal fermé sa portière, c’est le vent de Collioure',-5,[['se','La tramontane qui raye une Ferrari en ligne droite ? Sur 1,20 m ?']]]
 ],t:12,late:[-5,[['se','Il fait le mort. Comme le soir où il a dormi dans la Ferrari pour « surveiller ».']]]},
 {photo:'assets/gta-v-watch.png',who:'se',cap:'📸 Main courante n° 66 · « Voiturier introuvable, Ferrari retrouvée entre deux palmiers »'},
 ['se','Et le meilleur : le client, c’est le frère de Djokovic.'],
 ['se','Et le cousin de Mbappé.'],
 {voice:'kylian-foot',who:'se',len:'0:03'},
 {q:[
  ['Le frère de Djokovic ? Alors je ne regrette RIEN.',10,[['se','J’ai dit la même chose au directeur. Il a ri. Puis il a pleuré.'],['cy','Le chef de La Balette lui a offert le menu dégustation pour s’excuser. Étoilé Michelin.'],['se','Le cousin de Mbappé a pris trois desserts.']],{r:'🎾'}],
  ['Mbappé, je m’en fous. Mais Djokovic… je m’excuse auprès de personne.',5,[['se','Il a laissé un avis : « Voiturier petit mais costaud. Très costaud. Trop costaud pour une Ferrari. »']],{r:'😂'}],
  ['Je paierai la retouche avec ma carte du Paradise',-10,[['se','Ils ne prennent pas les tampons, Thomas.'],['a','(capture d’écran reçue de Sébastien) …On en reparle.']],{r:'💀'}]
 ]},
 ['se','Bref. Les Trois Mas, La Balette, quatre étoiles, une étoile Michelin… et toi au voiturier. Quelle époque.'],
 ['se','Ensuite le Dali à Perpignan, maintenant Béziers. Tu as fait du chemin, petit. Je peux venir au mariage ?'],
 {q:[
  ['Oui, et Cyprien et toi, vous gérez le parking. Pas de Ferrari.',10,[['cy','Je prends le shift du matin.'],['se','Je prends le shift du soir. Toi, tu te maries.']],{r:'🫡'}],
  ['J’ai appris le métier chez toi, Sébastien. Merci, chef.',15,[['se','…Tu vas me faire pleurer devant les clients.'],['a','C’est mignon. Et la Ferrari ?'],['se','On n’en parle plus. Promis.']],{r:'🥹'}],
  ['Seulement si tu racontes la Ferrari au discours',-5,[['th','Je prends. Avec diapositives.'],['a','THOMAS.']]]
 ]}
],end:(g)=>g.score>=15?{fx:'passed',txt:'Sébastien efface la main courante n° 66. La Ferrari, elle, s’en souvient.'}:{fx:'wasted',txt:'Le frère de Djokovic porte plainte. Témoin principal : Cyprien.',gag:'zembenvoyons'}},
{id:'dali',ico:'🎨',title:'Les anciens du Dali',sub:'Dali Hôtel · Perpignan',group:true,preview:'La gouvernante : « on a retrouvé ton badge »',status:'4 participants',steps:[
 {sys:'Le chef a ajouté Thomas au groupe « Les anciens du Dali 🎨 »'},
 ['go','Thomas ! On a retrouvé ton badge du Dali Hôtel. Il était dans la chambre 66. Sous le lit.'],
 ['vn','Moi je me souviens de toi, en shift de nuit, à 3 h du matin, en train de jouer à F1 sur l’ordinateur des réservations.'],
 {q:[
  ['Je testais la connexion internet. Pour les clients.',5,[['vn','Tu as fait le meilleur tour à Monaco. La connexion était excellente.']]],
  ['C’était un client qui jouait, je surveillais',0,[['vn','Le client s’appelait « Thomas_Champion_BMX66 ».']],{r:'🎮'}],
  ['J’ai battu le record du veilleur de nuit, dis-le',10,[['vn','Oui. Il tient toujours. Personne n’a fait mieux.'],['cf','Le record du Dali, c’est pas rien.']],{rs:5}]
 ]},
 ['cf','Et le soir où l’USAP a gagné, tu as fait chanter les clients du restaurant en catalan.'],
 {q:[
  ['Ils étaient ravis. L’ambiance, c’est mon métier.',10,[['cf','Une table d’Allemands connaît encore l’hymne par cœur.']]],
  ['C’était le chef qui avait commencé',-5,[['cf','Moi ? Je suis de Marseille, je chante pour l’OM.'],['a','Enfin quelqu’un de bien dans ce groupe.']]],
  ['Et le Barça, j’avais mis le maillot sous la tenue',5,[['go','Je l’ai repassé, ton maillot. Deux fois.']]]
 ]},
 ['go','Bon, on t’envoie un cadeau pour le mariage. Tu veux quoi ?'],
 {q:[
  ['Un peignoir brodé « Le marié »',10,[['go','Comme à Collioure ? Sébastien nous a raconté la Ferrari.'],['go','On brode « Voiturier », ça t’ira mieux.']],{r:'😂'}],
  ['Le badge de la chambre 66, encadré',5,[['vn','Avec une plaque : « Ici dormit Thomas pendant son shift de nuit ».']]],
  ['Une nuit au Dali pour Ambre et moi',15,[['cf','Suite avec vue. Petit-déj servi par le veilleur.'],['a','Ça, c’est un cadeau.']],{r:'❤️'}]
 ]}
],end:(g)=>g.score>=15?{fx:'passed',txt:'Les anciens du Dali viennent au mariage. Le veilleur de nuit apporte F1 sur clé USB.',gag:'kylianfoot'}:{fx:'wasted',txt:'La gouvernante a retrouvé autre chose sous le lit de la 66. Elle hésite à le dire à Ambre.'}},
{id:'famille',ico:'🏡',title:'Famille',sub:'Pollestres',group:true,preview:'Maman : « tu as pris un pull ? »',status:'Maman et Papa',steps:[
 ['mm','Mon chéri, tu as pris un pull ? Il paraît qu’il fait froid à Saragosse en février.'],
 ['pp','Laisse-le, il est grand.'],
 ['mm','Il n’est pas grand. Il est costaud.'],
 {q:[
  ['J’ai pris le pull. Et le maillot de l’USAP par-dessus.',10,[['pp','Bon fils.'],['mm','Et la photo de Federer dans ton portefeuille, tu l’as remplacée par Ambre ?'],['mm','Et la crème solaire ?'],['pp','En février, chérie ?']],{r:'❤️'}],
  ['Maman, j’ai 30 ans passés',0,[['mm','Et alors ? Au bassin d’Arcachon, tu avais 30 ans passés aussi pour les huîtres ?']]],
  ['J’ai pris la tenue de soirée bleu-bite',-5,[['pp','C’est quoi le bleu-bite ?'],['mm','Ne demande pas.']]]
 ]},
 ['pp','Tu te souviens, petit, quand tu dévalais la dune du Pilat en BMX ?'],
 {q:[
  ['C’est là que je suis devenu champion de France jeune',15,[['pp','Je l’ai toujours dit à tout Pollestres.'],['mm','Il l’a dit au boulanger. Trois fois par semaine.'],['pp','Et toi, tu disais au boulanger que tu étais le neveu de Federer.']],{r:'🏆'}],
  ['Je me souviens surtout des huîtres au Cap Ferret',5,[['mm','Tu en avais mangé 24 et tu avais fini dans la pinasse de ton oncle.']]],
  ['Arcachon ? Je suis Catalan, Papa.',-5,[['pp','Né près du bassin, élevé aux huîtres. Catalan d’adoption.'],['mm','Catalan quand l’USAP gagne.']]]
 ]},
 ['mm','Et Ambre ? Elle t’a dit que sa famille de Marseille vient avec 40 bouteilles de son vin ?'],
 {q:[
  ['Son vin est le meilleur du monde. Je l’ai dit à tout Pollestres.',15,[['mm','Je l’ai dit au boulanger aussi.'],['a','(Ambre a été ajoutée au groupe) Merci, belle-maman ❤️']],{r:'🍷'}],
  ['40 bouteilles pour 12 témoins, ça fait juste',-5,[['pp','Il a raison.'],['mm','Ne l’encourage pas.']]],
  ['Marseille contre Pollestres, ça va être chaud au vin d’honneur',5,[['pp','On apporte la saucisse catalane, ils apportent la bouillabaisse.'],['mm','Et Aïoli sert l’aïoli.']]]
 ]}
],end:(g)=>g.score>=20?{fx:'passed',txt:'Maman a imprimé le casier de Thomas pour le montrer à tout Pollestres.'}:{fx:'wasted',txt:'Maman a envoyé les photos de la dune du Pilat à Ambre. Celles en maillot de bain.'}},
{id:'cuvee',ico:'🍷',title:'Ambre',sub:'La cuvée du mariage',preview:'Il faut un nom pour la cuvée…',status:'Ambre est en ligne',steps:[
 ['a','Bonne nouvelle : j’ai fini l’assemblage pour le mariage. Notre cuvée. 🍷'],
 ['a','Il lui faut un nom. Propose. (Réfléchis avant d’écrire.)'],
 {q:[
  ['« Veille des vendanges », comme notre rencontre',15,[['a','Villeneuve-de-la-Raho, 9 août… OK. Tu as gagné.'],['a','C’est le nom.']],{r:'🥹'}],
  ['« Cuvée Bleu-Bite »',-10,[['a','Non.'],['a','Le bleu-bite n’est pas une couleur et encore moins un vin.'],['a','Et « Château Roger », c’est non aussi. Je t’ai vu l’écrire.']],{r:'😐'}],
  ['« Manche à Couille Thom, grand cru »',-5,[['a','Ma famille de Marseille va adorer. Non.']]]
 ],t:12,late:[-5,[['a','Tu réfléchis ou tu joues à F1 ?']]]},
 ['a','Ma mère demande : vous servez quoi au vin d’honneur, côté Perpignan ?'],
 {q:[
  ['Du Banyuls et de la saucisse catalane, fierté de Pollestres',10,[['a','Marseille apporte le pastis. Ça va être un match.']]],
  ['Du vin d’Ambre et rien d’autre. C’est le meilleur.',15,[['a','Tu sais parler aux vigneronnes.'],['d','Wouf (moi aussi je bois du vin ?)'],['a','Non, Aïoli.']],{r:'❤️'}],
  ['Des huîtres d’Arcachon, mes racines',5,[['a','Des huîtres en mars… à Béziers… tu es sûr ?'],['a','Au moins tu n’as pas proposé des fraises à la crème comme à Wimbledon.']]]
 ]},
 ['a','Dernière question : tu m’aides aux vendanges en septembre ?'],
 {q:[
  ['Oui. Comme la première fois, la veille des vendanges.',15,[['a','Cette fois, tu cueilles le raisin. Tu ne le manges pas.']]],
  ['Je fais l’ambiance, comme au Dali',5,[['a','Comme au voiturier de Collioure ? Sébastien m’a tout raconté.']]],
  ['Je suis allergique aux vendanges',-10,[['a','Tu es allergique au travail, surtout.'],['d','Wouf.']]]
 ]}
],end:(g)=>g.score>=20?{fx:'passed',txt:'La cuvée « Veille des vendanges » sera servie le 13 mars. Thomas a le droit à une bouteille.'}:{fx:'wasted',txt:'La cuvée s’appellera « Dodo avec Aïoli ». Ambre a déjà fait les étiquettes.'}},
{id:'aioli',ico:'🐶',title:'Aïoli',sub:'A pris le téléphone d’Ambre',preview:'Wouf. wouf wouf. (urgent)',status:'Aïoli est en ligne',hidden:true,steps:[
 {sys:'Conversation débloquée : Aïoli a volé le téléphone d’Ambre'},
 ['d','Wouf.'],
 ['d','Wouf wouf. (Traduction : je suis restée seule avec tes chaussettes. Je les ai mangées.)'],
 {q:[
  ['Gentille fille. Papa ramène du jambon.',10,[['d','WOUF ❤️ (je t’aime plus qu’Ambre)'],{del:'d'},['d','(je n’ai rien dit)']],{r:'🐶'}],
  ['Aïoli, rends le téléphone à maman',5,[['d','Grrr. (non)']]],
  ['Tu es une chienne de Nice, tu n’as pas le droit de juger un Catalan',-5,[['d','Wouf. (je suis niçoise ET je juge)']]]
 ]},
 ['d','Wouf ? (C’est moi qui porte les alliances, le 13 ?)'],
 {q:[
  ['Évidemment. Nœud papillon bleu nuit.',15,[['d','WOUF WOUF WOUF'],['a','Pourquoi Aïoli tourne en rond en aboyant ?'],['a','Thomas, qu’est-ce que tu lui as promis ?']],{r:'🥹'}],
  ['Non, c’est Clément',-5,[['d','(regard déçu)'],['c','Je prends ça comme un compliment.']]],
  ['On partage : une alliance chacun',5,[['d','Wouf. (j’en avale une)']]]
 ]}
],end:()=>({fx:'passed',txt:'Aïoli te pardonne tout. Elle portera les alliances le 13 mars.',gag:'zemaioli'})},
{id:'jourj',ico:'💍',title:'Ambre',sub:'Le 13 mars',preview:'Théo a une question sur ton discours…',status:'Ambre est en ligne',steps:[
 ['c','Info : Théo répète déjà son discours d’officiant devant le miroir.'],
 ['a','Il demande ce que TU vas dire pendant la cérémonie laïque.'],
 {q:[
  ['Je raconte notre rencontre, la veille des vendanges',15,[['a','Villeneuve-de-la-Raho… OK, je fonds.'],['c','Je pleure déjà et on est en février.']],{r:'🥹'}],
  ['Je lis le classement de l’USAP',-10,[['a','Théo coupera le micro. Violette aussi.'],['a','Pareil si tu remercies Federer avant moi.']]],
  ['« Box, box, box »… et je dis oui',0,[['a','C’est court. C’est toi.'],['a','J’ai eu peur que tu dises « jeu, set et match ».']]]
 ]},
 ['a','Dernière règle : téléphones rangés pendant la cérémonie. Même toi.'],
 {q:[
  ['Même pas pour le score de l’USAP ?',-5,[['a','Surtout pas.'],['c','Je confisque. Je suis témoin, j’ai des pouvoirs.']]],
  ['Promis. Ce jour-là, je ne regarde que toi.',15,[['a','Tu m’as dit la même chose à Néffiès, pour mes 30 ans.'],['a','J’ai dit oui. Je redis oui. ❤️'],['a','Et si Federer appelle, c’est moi qui réponds. « Il est marié. »'],['d','Wouf ❤️']],{r:'❤️'}],
  ['C’est Aïoli qui gardera mon téléphone',5,[['d','Wouf. (je vais le manger)'],['a','Elle va le manger.']]]
 ],t:10,late:[-10,[['a','Tu as mis 10 secondes à promettre de ranger ton téléphone.'],['a','Je note.']]]},
 ['a','Bon. Je t’appelle ce soir.']
]}
];
const MAIN=EP.filter(e=>!e.hidden);
/* ---------------------------------------------- Moteur ---------------------------------------------- */
const $=id=>document.getElementById(id),dlg=$('tphone'),body=$('tpBody'),choices=$('tpChoices');
const KEY='vz-phone-v14';
let state={trust:50,done:{},unlock:{},respect:0,called:false,gallery:[],party:{on:false,players:[],i:0,score:{}}};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&typeof s.trust==='number'&&s.done)state=Object.assign(state,s)}catch{}
if(!Array.isArray(state.gallery))state.gallery=[];if(!state.party||!Array.isArray(state.party.players))state.party={on:false,players:[],i:0,score:{}};
let voice=false;try{voice=localStorage.getItem(KEY+':voice')==='1'}catch{}
let run=0,skip=null,ep=null,game=null,clipA=null;
function headAv(code,emo){
 const img=$('tphone').querySelector('.tpWho img');let sp=$('tphone').querySelector('.tpHeadEmo');
 if(!sp){sp=document.createElement('span');sp.className='tpHeadEmo';sp.setAttribute('aria-hidden','true');img.after(sp)}
 const src=code&&SP[code]&&/^assets\//.test(SP[code][2])?SP[code][2]:code===null&&!emo?'assets/thomas11.webp':null;
 if(src){img.hidden=false;img.src=src;sp.hidden=true}else{img.hidden=true;sp.hidden=false;sp.textContent=code&&SP[code]?SP[code][2]:emo||'📱'}
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}}
function clamp(v){return Math.max(0,Math.min(100,v))}
function trustText(v){return v<25?'Ambre a appelé un avocat':v<50?'Ambre soupire très fort':v<60?'Ambre se sait n°2, derrière Federer':v<75?'Ambre sourit (un peu)':'Ambre a déjà choisi la robe'}
function wall(){return state.trust>=75?['wLove','Fond d’écran : Ambre & cœurs (confiance au top)']:state.trust>=45?['','Fond d’écran : Vice Zaragoza']:state.trust>=25?['wCold','Fond d’écran : gris orage (Ambre boude)']:['wDjoko','Fond d’écran : DJOKOVIC. Punition d’Ambre.']}
function trustUI(){$('tpTrustBar').style.width=state.trust+'%';$('tpTrustLabel').textContent='Confiance d’Ambre : '+state.trust+' % · '+trustText(state.trust);body.classList.remove('wLove','wCold','wDjoko');const w=wall();if(w[0])body.classList.add(w[0])}
function visible(){return EP.filter(e=>!e.hidden||state.unlock[e.id])}
function unread(){return visible().filter(e=>!state.done[e.id]).length+(allDone()&&!state.called?1:0)}
function allDone(){return MAIN.every(e=>state.done[e.id])}
function badge(){const b=$('tphoneBadge');if(b)b.textContent=unread()?String(unread()):''}
function speak(who,text){
 if(!voice||!('speechSynthesis' in window))return;
 try{const u=new SpeechSynthesisUtterance(who==='d'?'Wouf ! Wouf !':text.replace(/\p{Extended_Pictographic}/gu,''));u.lang='fr-FR';
  u.pitch=who==='a'||who==='ma'||who==='mg'||who==='v'?1.35:who==='d'?2:.8;u.rate=1.08;speechSynthesis.speak(u)}catch{}
}
function avatar(who){
 const s=SP[who]||SP.a;
 if(/^assets\//.test(s[2])){const im=document.createElement('img');im.src=s[2];im.alt='';return im}
 const a=document.createElement('span');a.className='av';a.textContent=s[2];a.style.border='2px solid '+s[1];return a;
}
function row(who,cls){
 const r=document.createElement('div');r.className='tpMsg '+(who==='t'?'thomas':who==='a'?'ambre':who==='d'?'aioli':who==='c'?'clement':'other')+(cls?' '+cls:'');
 r.appendChild(avatar(who));const p=document.createElement('p');const nm=document.createElement('small');nm.textContent=(SP[who]||SP.a)[0];nm.style.color=(SP[who]||SP.a)[1];p.appendChild(nm);r.appendChild(p);
 body.appendChild(r);return p;
}
function scroll(){body.scrollTop=body.scrollHeight}
function bubble(who,text){const p=row(who);p.appendChild(document.createTextNode(text));scroll();speak(who,text)}
function sys(text){const d=document.createElement('div');d.className='tpSys';d.innerHTML='<span></span>';d.firstChild.textContent=text;body.appendChild(d);scroll()}
function voiceNote(who,file,len){
 const p=row(who);const v=document.createElement('span');v.className='tpVoiceB';v.innerHTML='<button type="button" aria-label="Écouter le message vocal">▶</button><i></i><em></em>';
 v.querySelector('em').textContent='Message vocal · '+(len||'0:05');p.appendChild(v);
 v.querySelector('button').onclick=e=>{e.stopPropagation();
  if(clipA){clipA.pause();document.querySelectorAll('.tpVoiceB.on').forEach(x=>{x.classList.remove('on');x.querySelector('button').textContent='▶'})}
  if(v.classList.contains('on')){clipA=null;return}
  try{if(typeof stopAllBoardSounds==='function')stopAllBoardSounds()}catch{}
  clipA=new Audio('assets/'+file+'.mp3');clipA.play().catch(()=>{});v.classList.add('on');v.querySelector('button').textContent='⏸';
  clipA.onended=()=>{v.classList.remove('on');v.querySelector('button').textContent='▶';clipA=null};
 };
 scroll();
 try{if(localStorage.getItem('vz-events')!=='off'&&!document.hidden)v.querySelector('button').click()}catch{}
}
function keep(src,cap,from){if(!state.gallery.some(x=>x.cap===cap)){state.gallery.unshift({src,cap,from,at:Date.now()});state.gallery=state.gallery.slice(0,40);save()}}
function photo(who,src,cap){keep(src,cap,(SP[who]||SP.a)[0]);const p=row(who,'tpPhoto');if(cap)p.appendChild(document.createTextNode(cap));const im=document.createElement('img');im.src=src;im.alt=cap||'Photo';im.onload=scroll;p.appendChild(im);scroll()}
function deleted(who){const p=row(who,'tpDel');p.appendChild(document.createTextNode('🚫 '+(SP[who]||SP.a)[0].charAt(0)+(SP[who]||SP.a)[0].slice(1).toLowerCase()+' a supprimé ce message'));scroll()}
function typing(who){
 const r=document.createElement('div');r.className='tpMsg tpTyping';r.appendChild(avatar(who));
 const p=document.createElement('p');p.innerHTML='<i></i><i></i><i></i>';r.appendChild(p);body.appendChild(r);scroll();return r
}
function wait(ms,id){return new Promise(res=>{const t=setTimeout(done,ms);function done(){clearTimeout(t);skip=null;res(id===run)}skip=done})}
function name(who){const n=(SP[who]||SP.a)[0];return n.charAt(0)+n.slice(1).toLowerCase()}
async function step(st,id){
 if(Array.isArray(st)){
  const [who,text]=st;
  if(who!=='t'){$('tpStatus').textContent=name(who)+' est en train d’écrire…';const r=typing(who);const ok=await wait(420+Math.min(1400,text.length*20),id);r.remove();if(!ok||!ep)return false;$('tpStatus').textContent=ep.status}
  bubble(who,text);return wait(240,id);
 }
 if(st.sys){sys(st.sys);return wait(500,id)}
 if(st.del){const r=typing(st.del);const ok=await wait(900,id);r.remove();if(!ok)return false;deleted(st.del);return wait(400,id)}
 if(st.voice){const r=typing(st.who);const ok=await wait(700,id);r.remove();if(!ok)return false;voiceNote(st.who,st.voice,st.len);return wait(st.wait||2600,id)}
 if(st.photo){const r=typing(st.who);const ok=await wait(700,id);r.remove();if(!ok)return false;photo(st.who,st.photo,st.cap);return wait(600,id)}
 if(st.any){const pick=st.any[Math.floor(Math.random()*st.any.length)];for(const s of pick){if(!await step(s,id))return false}return true}
 if(st.q)return choice(st,id);
 return true;
}
function delta(v,rs){
 const s=document.createElement('span');s.className='tpDelta'+(v<0?' minus':'');s.textContent=v>0?'Confiance +'+v+' ❤️':v<0?'Confiance '+v+' 💔':'Confiance = 😶';body.appendChild(s);
 if(rs){const r=document.createElement('span');r.className='tpRespect';r.textContent=(rs>0?'Respect des potes +'+rs:'Respect des potes '+rs)+' 🍻';body.appendChild(r)}
}
function react(e){const s=document.createElement('span');s.className='tpReact';s.textContent=e;s.setAttribute('aria-label','Réaction '+e);body.appendChild(s);scroll()}
function partyWho(){const P=state.party;return P.on&&P.players.length?P.players[P.i%P.players.length]:null}
function partyScore(v){const P=state.party,w=partyWho();if(!w)return;P.score[w]=(P.score[w]||0)+v;P.i++;save()}
function partyRank(box){
 const P=state.party;if(!P.on||!P.players.length)return;
 const r=P.players.map(n=>[n,P.score[n]||0]).sort((a,b)=>a[1]-b[1]);
 const d=document.createElement('div');d.className='tpRank';
 const worst=r[0],best=r[r.length-1];
 d.innerHTML='<b>👥 Mode soirée</b><br>💀 Le traître : <b></b> (<span></span>) → il boit 🍻<br>😇 Le sauveur : <b></b> (<span></span>) → il distribue 2 gorgées';
 const bs=d.querySelectorAll('b'),ss=d.querySelectorAll('span');bs[1].textContent=worst[0];ss[0].textContent=(worst[1]>0?'+':'')+worst[1];bs[2].textContent=best[0];ss[1].textContent=(best[1]>0?'+':'')+best[1];
 box.after(d);if(worst[1]<0&&window.vzGta)setTimeout(()=>vzGta.wasted(worst[0]+' boit : il a fait plonger la confiance d’Ambre'),3200);
}
function choice(st,id){
 return new Promise(res=>{
  choices.replaceChildren();
  const pw=partyWho();
  if(pw){const t=document.createElement('div');t.className='tpTurn';t.textContent='📲 Passe le téléphone à '+pw+' : c’est lui qui répond';body.appendChild(t);scroll()}
  let timer=0;
  if(st.t){
   const lbl=document.createElement('div');lbl.className='tpTimerLbl';
   lbl.textContent='⏱ '+(ep.group?'Le groupe':ep.id==='patron'?'Le patron':ep.id==='aioli'?'Aïoli':'Ambre')+' attend ta réponse…';
   const bar=document.createElement('div');bar.className='tpTimer';bar.innerHTML='<i></i>';bar.firstChild.style.animationDuration=st.t+'s';
   choices.append(lbl,bar);
   timer=setTimeout(async()=>{if(id!==run)return;choices.replaceChildren();sys('Vu ✓✓');partyScore(st.late[0]);apply(st.late[0],0);for(const r of st.late[1]){if(!await step(r,id))return res(false)}res(true)},st.t*1000);
  }
  const order=st.q.map((o,i)=>[Math.random(),i]).sort((x,y)=>x[0]-y[0]).map(x=>st.q[x[1]]);
  for(const o of order){const b=document.createElement('button');b.type='button';b.textContent=o[0];
   b.onclick=async()=>{clearTimeout(timer);choices.replaceChildren();if(id!==run)return res(false);
    bubble('t',o[0]);const x=o[3]||{};partyScore(o[1]);apply(o[1],x.rs||0);if(x.f)state.unlock[x.f]=true;
    if(x.r){await wait(500,id);react(x.r)}
    for(const r of o[2]){if(!await step(r,id))return res(false)}res(true)};
   choices.appendChild(b)}
  scroll();
 })
}
function apply(v,rs){game.score+=v;game.respect+=rs;state.trust=clamp(state.trust+v);state.respect=(state.respect||0)+rs;delta(v,rs);trustUI();save()}
async function play(e){
 const id=++run;ep=e;game={score:0,respect:0};body.replaceChildren();choices.replaceChildren();$('tpCall').hidden=true;
 $('tpTitle').textContent=e.ico+' '+e.title;$('tpStatus').textContent=e.status;$('tpBack').hidden=false;
 headAv(e.title==='Ambre'?'a':e.group?null:e.id==='patron'?'p':e.id==='aioli'?'d':e.id==='collioure'?'se':null,e.ico);
 if(e.sub)sys(e.sub);
 for(const st of e.steps){if(!await step(st,id))return}
 verdict(e,id);
}
function verdict(e,id){
 if(id!==run)return;
 const s=game.score;
 const [title,text,img,emo]=s>=20?['Mariage maintenu 💍','Ambre valide. Le pick-up peut repartir.','gta-v-ok','💍']:s>=5?['Sous surveillance 👀','Ambre a fait une capture d’écran. Pour plus tard.','gta-v-watch','👀']:['Dodo avec Aïoli 🐶','Ce soir, Aïoli prend ta place dans le lit. Toi, le panier.','gta-v-dog','🐶'];
 const extra=e.end?e.end(game):null;
 state.done[e.id]=title;
 if(s>=5&&window.evgPassed)evgPassed();
 if(window.vzExploit){vzExploit('phone1');if(allDone())vzExploit('phoneAll')}
 // Débloquages : Aïoli prend le téléphone quand la confiance s'effondre (ou que la team mariée t'adopte).
 let unlocked=null;
 if(extra&&extra.unlock&&!state.unlock[extra.unlock]){state.unlock[extra.unlock]=true;unlocked=extra.unlock}
 if(state.trust<35&&!state.unlock.aioli){state.unlock.aioli=true;unlocked='aioli'}
 save();badge();
 const box=document.createElement('div');box.className='tpVerdict';
 box.innerHTML='<small>VERDICT</small><img alt=""><em></em><span></span><span class="x"></span><small></small>';
 const im=box.querySelector('img');im.src='assets/'+img+'.png';im.alt=title;box.querySelector('em').textContent=emo;box.querySelector('span').textContent=text;
 box.querySelector('.x').textContent=extra?extra.txt:'';
 box.querySelectorAll('small')[1].textContent='Score : '+(s>0?'+':'')+s+(game.respect?' · Respect des potes '+(game.respect>0?'+':'')+game.respect:'')+' · Confiance totale '+state.trust+' %';
 body.appendChild(box);keep('assets/'+img+'.png','Verdict « '+e.title+(e.sub&&!e.group?' · '+e.sub:'')+' » : '+title,'VERDICT');partyRank(box);scroll();
 if(extra&&extra.fx&&window.vzGta)setTimeout(()=>{if(id===run)vzGta[extra.fx](extra.txt)},700);
 if(extra&&extra.gag)setTimeout(()=>window.vzGag&&vzGag(extra.gag),3400);
 else if(img==='gta-v-dog')window.vzGag&&vzGag('zemaioli');
 if(unlocked)setTimeout(()=>{if(id===run)sys('🔓 Nouvelle conversation : '+EP.find(x=>x.id===unlocked).title)},1200);
 choices.replaceChildren();
 const next=visible().find(x=>!state.done[x.id]);
 const go=document.createElement('button');go.type='button';go.className='tpMain';
 if(next){go.textContent='Conversation suivante : '+next.title+(next.sub&&!next.group?' · '+next.sub:'')+' →';go.onclick=()=>play(next)}
 else if(!state.called){go.textContent='📞 Ambre t’appelle…';go.onclick=call}
 else{go.textContent='📱 Toutes les conversations';go.onclick=inbox}
 const again=document.createElement('button');again.type='button';again.className='tpGhost';again.textContent='↻ Rejouer (les répliques changent)';again.onclick=()=>play(e);
 const share=document.createElement('button');share.type='button';share.className='tpGhost';share.textContent='📤 Partager le verdict au groupe';
 share.onclick=async()=>{const msg='📱 Le téléphone de Thomas · « '+e.title+(e.sub&&!e.group?' · '+e.sub:'')+' » : '+title+(extra?' — '+extra.txt:'')+' (confiance d’Ambre : '+state.trust+' %)';try{if(navigator.share)await navigator.share({text:msg});else{await navigator.clipboard.writeText(msg);share.textContent='✓ Copié, colle-le dans le groupe'}}catch{}};
 choices.append(go,again,share);
 if(!next&&!state.called)setTimeout(()=>{if(id===run)call()},4200);
 requestAnimationFrame(()=>box.scrollIntoView({block:'end',behavior:'smooth'}));
}
/* ---------------------------------------------- L'appel final ---------------------------------------------- */
let ringTimer=0;
function ring(on){
 clearInterval(ringTimer);if(!on)return;
 // Sonnerie selon la confiance : arpège amoureux, bip classique, sirène de Policía, ou « pok » de balle de tennis.
 const t=state.trust,notes=t>=75?[523,659,784,1047]:t>=45?[880,880]:t>=25?[700,520,700,520]:[160,160,160];
 const beep=()=>{try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=ring.ctx||(ring.ctx=new C());notes.forEach((f,k)=>{const o=c.createOscillator(),g=c.createGain();o.type=t<25?'square':'sine';o.frequency.value=f;g.gain.value=t<25?.03:.06;o.connect(g);g.connect(c.destination);const at=c.currentTime+k*.18;o.start(at);o.stop(at+(t<25?.06:.16))});if(navigator.vibrate)navigator.vibrate(t<25?[80,80,80,80,80]:[300,150,300])}catch{}};
 beep();ringTimer=setInterval(beep,1600);
}
function finalLines(){
 const t=state.trust,d=state.done,L=[];
 L.push('Allô ? C’est moi. J’ai tout lu, tu sais. Absolument tout.');
 if(d.paradise)L.push(/Mariage/.test(d.paradise)?'La carte du Paradise… la 10e est pour moi, c’est noté.':'Pour la carte du Paradise, on en reparlera. Longtemps.');
 if(d.mariee)L.push(/Mariage/.test(d.mariee)?'Ma sœur dit que tu es « mignon en fait ». Elle ne dit jamais ça.':'Maëlys m’a envoyé 47 captures d’écran. Quarante-sept.');
 if(d.temoins)L.push('Et Charles m’a écrit que les chupitos, c’était ton idée.');
 if(d.roger)L.push(/Mariage/.test(d.roger)?'J’ai retiré la chaise de Federer. Il coûtait trop cher, et il aurait fait de l’ombre à Clément.':'J’ai appelé l’agent de Federer. Il te demande d’arrêter. Moi aussi.');
 if(state.unlock.aioli)L.push('Aïoli m’a volé le téléphone pour te parler. Elle t’aime plus que moi, je crois.');
 L.push(t>=75?'Bref. Le 13 mars, 15 h 30, je serai là. Et toi aussi. Je t’aime, Manche à Couille Thom.':t>=45?'Bref. Le mariage est maintenu. Mais je garde les captures.':'Bref. Tu dors avec Aïoli jusqu’au 13 mars. Elle a déjà pris ta place.');
 return L;
}
function call(){
 run++;const id=run;choices.replaceChildren();
 const C=$('tpCall'),sub=$('tpCallSub'),btns=$('tpCallBtns'),st=$('tpCallState'),who=$('tpCallWho');
 C.hidden=false;C.classList.remove('live');sub.textContent='';st.textContent='Appel entrant…';who.textContent='Ambre ❤️';C.querySelector('img').src='assets/bride11.webp';
 btns.innerHTML='<button type="button" class="no" aria-label="Refuser">✕</button><button type="button" class="yes" aria-label="Décrocher">📞</button>';
 ring(true);
 btns.querySelector('.no').onclick=()=>{ring(false);st.textContent='Appel manqué';sub.textContent='Tu as raccroché au nez d’Ambre. Aïoli rappelle avec son téléphone…';state.trust=clamp(state.trust-5);trustUI();save();
  setTimeout(()=>{if(id!==run)return;who.textContent='Aïoli 🐶';C.querySelector('img').src='assets/gta-v-dog.png';st.textContent='Appel entrant…';sub.textContent='';ring(true);
   btns.innerHTML='<button type="button" class="yes" aria-label="Décrocher">📞</button>';btns.querySelector('.yes').onclick=()=>{ring(false);talk(id,['Wouf.','Wouf wouf. (Décroche quand maman appelle.)','(Elle te passe maman.)'].concat(finalLines()))}},1800)};
 btns.querySelector('.yes').onclick=()=>{ring(false);talk(id,finalLines())};
}
async function talk(id,lines){
 const C=$('tpCall'),sub=$('tpCallSub'),btns=$('tpCallBtns'),st=$('tpCallState');
 C.classList.add('live');let sec=0;const tick=setInterval(()=>{sec++;st.textContent='En ligne · 0:'+String(sec).padStart(2,'0')},1000);
 btns.innerHTML='<button type="button" class="end" aria-label="Raccrocher">✕</button>';
 let cut=false;btns.querySelector('.end').onclick=()=>{cut=true;if(skip)skip()};
 for(const l of lines){if(cut||id!==run)break;sub.textContent=l;speak('a',l);if(!await wait(900+l.length*38,id))break}
 clearInterval(tick);state.called=true;save();badge();
 const t=state.trust;
 st.textContent=cut?'Tu as raccroché… elle rappellera.':'Appel terminé';
 if(window.vzGta)t>=45?vzGta.passed(t>=75?'Le 13 mars est maintenu. Respect +':'Mariage maintenu (sous surveillance)'):vzGta.wasted('Dodo avec Aïoli jusqu’au 13 mars');
 if(t>=75&&window.dx&&dx.confetti)try{dx.confetti()}catch{}
 btns.innerHTML='<button type="button" class="yes" aria-label="Retour aux conversations">📱</button>';btns.querySelector('.yes').onclick=()=>{C.hidden=true;inbox()};
}
/* ---------------------------------------------- Casier judiciaire (GTA) ---------------------------------------------- */
const CASIER=[
 ['Identité',[
  ['Nom','Thomas, futur marié',null],
  ['Alias','« Manche à Couille Thom »','temoins'],
  ['Alias','« Box Box Box » (au volant)','evg'],
  ['Né et élevé','Près du bassin d’Arcachon. Dune du Pilat dévalée en BMX.','famille'],
  ['Parents','Pollestres (Pyrénées-Orientales). Ils y sont toujours.','famille'],
  ['Domicile','Sérignan, avec Ambre et Aïoli','depart'],
 ]],
 ['Parcours professionnel',[
  ['Collioure','Relais des Trois Mas & La Balette (4★, étoile Michelin) : voiturier, shifts de nuit. Patron : Sébastien. Collègue : Cyprien.','collioure'],
  ['Perpignan','Dali Hôtel. Record de F1 du veilleur de nuit, chambre 66.','dali'],
  ['Béziers','Hôtel actuel. 40 min de BMX racontées à un client en shift du soir.','patron'],
 ]],
 ['Faits reprochés',[
  ['Fait n° 1','Carte de fidélité du Paradise tamponnée 9 fois sur 10','paradise'],
  ['Fait n° 2','Ferrari rayée au voiturier des Trois Mas (propriétaire : frère de Djokovic, cousin de Mbappé)','collioure'],
  ['Fait n° 3','Ajouté par erreur au groupe de la team mariée','mariee'],
  ['Fait n° 4','Haine viscérale de Djokovic, avec menace d’annuler un mariage','djoko'],
  ['Fait n° 6','Tentative de corruption de l’agent de Federer (offre : 12 bouteilles et une paella)','roger'],
  ['Fait n° 5','Proposition de nommer une cuvée « Bleu-Bite »','cuvee'],
 ]],
 ['Signes particuliers',[
  ['Gabarit','Petit mais costaud','depart'],
  ['Couleur','Bleu-bite (ce n’est pas une couleur)','temoins'],
  ['Palmarès','Champion de France jeune de BMX race','djoko'],
  ['Clubs','USAP et Barça, le même jour, l’un sur l’autre','evg'],
  ['Religion','Federer. Pratiquant.','roger'],
 ]],
 ['Entourage',[
  ['Fiancée','Ambre, vigneronne, Marseillaise. Cuvée du mariage en cours.','cuvee'],
  ['Complice','Aïoli, chienne niçoise, porte les alliances','aioli'],
  ['Témoins','Théo (officiant), Clément, Charles, Maxime, Margo','temoins'],
  ['Officiante','Violette','ceremonie'],
 ]],
 ['Jugement',[
  ['Fuite prévue','Hawaï (lune de miel)','voyages'],
  ['Audience','13 mars 2027, 15 h 30, Domaine du Petit Malherbes','jourj'],
 ]]
];
let casSeen={};try{casSeen=JSON.parse(localStorage.getItem(KEY+':cas')||'{}')}catch{}
function casierStats(){let n=0,t=0;CASIER.forEach(s=>s[1].forEach(r=>{t++;if(!r[2]||state.done[r[2]])n++}));return [n,t]}
function casier(){
 run++;ep=null;choices.replaceChildren();$('tpBack').hidden=false;$('tpTitle').textContent='📁 Casier judiciaire';headAv('t',null);$('tpStatus').textContent='Police de Saragosse · confidentiel';
 const [n,t]=casierStats(),pct=Math.round(n/t*100),stars=Math.max(1,Math.min(6,Math.round((100-state.trust)/16)+1));
 const box=document.createElement('div');box.className='tpCasier';
 box.innerHTML='<div class="tpCasHead"><img src="assets/thomas11.webp" alt="Photo d’identité judiciaire de Thomas"><div><small>CASIER N° 66-1303 · SE BUSCA</small><b>Thomas</b><div class="st"></div><span>Niveau de recherche (selon la confiance d’Ambre)</span><div class="tpCasProg"><i></i></div><span class="pc"></span>'+(pct===100?'<div class="tpStamp">DOSSIER COMPLET</div>':'')+'</div></div>';
 box.querySelector('.st').innerHTML='★'.repeat(stars)+'<i>'+'★'.repeat(6-stars)+'</i>';
 box.querySelector('.tpCasProg i').style.width=pct+'%';box.querySelector('.pc').textContent='Dossier révélé à '+pct+' % ('+n+'/'+t+')';
 let fresh=false;
 CASIER.forEach(sec=>{
  const h=document.createElement('p');h.className='tpCasSec';h.textContent=sec[0];box.appendChild(h);
  sec[1].forEach(r=>{
   const open=!r[2]||state.done[r[2]],d=document.createElement('div'),k=sec[0]+r[0]+r[1];
   d.className='tpCasRow'+(open?'':' lock')+(open&&!casSeen[k]&&r[2]?' new':'');
   if(open&&!casSeen[k]){casSeen[k]=1;fresh=true}
   const l=document.createElement('span');l.textContent=r[0];const v=document.createElement('b');v.textContent=open?r[1]:'█'.repeat(Math.min(28,r[1].length));
   const w=document.createElement('div');w.style.flex='1';w.appendChild(v);
   if(!open){const e=EP.find(x=>x.id===r[2]);const sm=document.createElement('small');sm.textContent='🔒 Termine « '+(e?e.title+(e.sub&&!e.group?' · '+e.sub:''):'?')+' » pour révéler';w.appendChild(sm)}
   d.append(l,w);box.appendChild(d);
  });
 });
 try{localStorage.setItem(KEY+':cas',JSON.stringify(casSeen))}catch{}
 body.replaceChildren(box);body.scrollTop=0;
 if(pct===100&&fresh&&window.vzGta)vzGta.passed('Dossier complet · Respect +');
 const back=document.createElement('button');back.type='button';back.className='tpMain';back.textContent='💬 Retour aux messages';back.onclick=inbox;
 const share=document.createElement('button');share.type='button';share.className='tpGhost';share.textContent='📤 Partager le casier au groupe';
 share.onclick=async()=>{const msg='📁 Casier de Thomas révélé à '+pct+' % · niveau de recherche '+'★'.repeat(stars)+' · Le téléphone de Thomas';try{if(navigator.share)await navigator.share({text:msg});else{await navigator.clipboard.writeText(msg);share.textContent='✓ Copié'}}catch{}};
 choices.append(back,share);
}
/* ---------------------------------------------- Photos (les preuves) ---------------------------------------------- */
function gallery(){
 run++;ep=null;choices.replaceChildren();$('tpBack').hidden=false;$('tpTitle').textContent='🖼️ Photos';$('tpStatus').textContent=state.gallery.length+' preuve'+(state.gallery.length>1?'s':'');headAv(null,'🖼️');
 const wrap=document.createElement('div');
 if(!state.gallery.length){wrap.className='tpIntro';wrap.textContent='Aucune preuve pour l’instant. Les photos envoyées dans les conversations et les verdicts d’Ambre arrivent ici.'}
 else{wrap.className='tpGal';state.gallery.forEach(g=>{const b=document.createElement('button');b.type='button';b.innerHTML='<img alt=""><span></span>';b.querySelector('img').src=g.src;b.querySelector('img').alt=g.cap;b.querySelector('span').textContent=(g.from?g.from+' · ':'')+g.cap;
  b.onclick=()=>{const z=document.createElement('div');z.className='tpZoom';z.innerHTML='<img alt=""><p></p><button type="button" class="tpGhost" style="min-height:44px;padding:0 16px;border-radius:12px">Fermer</button>';z.querySelector('img').src=g.src;z.querySelector('p').textContent=g.cap;z.querySelector('button').onclick=()=>z.remove();dlg.appendChild(z)};wrap.appendChild(b)})}
 body.replaceChildren(wrap);body.scrollTop=0;
 const back=document.createElement('button');back.type='button';back.className='tpMain';back.textContent='💬 Retour aux messages';back.onclick=inbox;choices.append(back);
}
/* ---------------------------------------------- Mode soirée : passe le téléphone ---------------------------------------------- */
function partySetup(){
 run++;ep=null;choices.replaceChildren();$('tpBack').hidden=false;$('tpTitle').textContent='👥 Mode soirée';$('tpStatus').textContent='Passe le téléphone';headAv(null,'👥');
 const names=(()=>{try{return PARTICIPANTS.filter(n=>!/Thomas/.test(n))}catch{return ['Antoine','Axel','Charles','Clément','Cyprien','Maxime','Nicolas','Romain','Théo','Valentin','Yohann']}})();
 const P=state.party,sel=new Set(P.players.length?P.players:[]);
 const box=document.createElement('div');box.className='tpIntro';box.innerHTML='<strong>Passe le téléphone</strong>Chacun répond à son tour à la place de Thomas. À la fin de chaque conversation, le téléphone désigne celui qui a fait plonger la confiance d’Ambre : il boit.';
 const pick=document.createElement('div');pick.className='tpPick';
 names.forEach(n=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-pressed',String(sel.has(n)));b.onclick=()=>{sel.has(n)?sel.delete(n):sel.add(n);b.setAttribute('aria-pressed',String(sel.has(n)));go.disabled=sel.size<2};pick.appendChild(b)});
 body.replaceChildren(box,pick);
 const go=document.createElement('button');go.type='button';go.className='tpMain';go.textContent='🍻 Lancer le mode soirée (2 joueurs minimum)';go.disabled=sel.size<2;
 go.onclick=()=>{state.party={on:true,players:[...sel],i:0,score:{}};save();inbox()};
 const off=document.createElement('button');off.type='button';off.className='tpGhost';off.textContent=P.on?'Arrêter le mode soirée':'Annuler';off.onclick=()=>{state.party.on=false;save();inbox()};
 choices.append(go,off);
}
/* ---------------------------------------------- Boîte de réception ---------------------------------------------- */
function inbox(){
 run++;ep=null;ring(false);$('tpCall').hidden=true;if('speechSynthesis' in window)try{speechSynthesis.cancel()}catch{}
 if(clipA){clipA.pause();clipA=null}
 $('tpTitle').textContent='Le téléphone de Thomas';$('tpStatus').textContent=unread()+' non lus · '+visible().filter(e=>e.group).length+' groupes';$('tpBack').hidden=true;choices.replaceChildren();
 headAv(null,null);
 const intro=document.createElement('div');intro.className='tpIntro';
 intro.innerHTML='<img src="assets/gta-phone.png" alt="Le tél de Thomas">Thomas a laissé son téléphone sur la table du Tubo. Ambre écrit, Sébastien de Collioure ressort les dossiers, la famille de Pollestres s’inquiète… Réponds à sa place, révèle son casier et sauve le mariage.';
 const apps=document.createElement('div');apps.className='tpApps';
 const [cn,ct]=casierStats();
 [['💬','Messages','linear-gradient(135deg,#43ffbe,#0f8f6e)',()=>list.scrollIntoView({behavior:'smooth'}),String(unread()-(allDone()&&!state.called?1:0)||'')],
  ['📁','Casier','linear-gradient(135deg,#ffd166,#c27a00)',casier,cn<ct?'':'✓'],
  ['🖼️','Photos','linear-gradient(135deg,#c9a6ff,#5b2bb5)',gallery,state.gallery.length?String(state.gallery.length):''],
  ['📻','Radio','linear-gradient(135deg,#ff5aa5,#a1124f)',()=>{dlg.close();window.vzRadio&&vzRadio()},''],
  ['📞','Appels','linear-gradient(135deg,#58b6ff,#1d4fa8)',()=>{if(allDone())call();else{sys('📞 Ambre n’appellera qu’une fois toutes les conversations terminées.')}},allDone()&&!state.called?'1':'']
 ].forEach(a=>{const b=document.createElement('button');b.type='button';b.innerHTML='<i></i><span></span><em></em>';b.querySelector('i').textContent=a[0];b.querySelector('i').style.background=a[2];b.querySelector('span').textContent=a[1];b.querySelector('em').textContent=a[4];b.onclick=a[3];b.dataset.app=a[1];apps.appendChild(b)});
 const list=document.createElement('div');list.className='tpList';
 const sec=t=>{const p=document.createElement('p');p.className='tpSecTitle';p.textContent=t;list.appendChild(p)};
 const item=e=>{const b=document.createElement('button');b.type='button';b.dataset.ep=e.id;
  b.innerHTML='<span class="'+(e.group?'grp':'ico')+'"></span><span><b></b><span></span></span><em></em>';
  b.querySelector(e.group?'.grp':'.ico').textContent=e.ico;b.querySelector('b').textContent=e.title+(e.sub&&!e.group?' · '+e.sub:'');
  b.querySelector('span span').textContent=state.done[e.id]?'Verdict : '+state.done[e.id]:e.preview;
  const em=b.querySelector('em');if(state.done[e.id]){em.className='done';em.textContent='✓'}else em.textContent=e.group?'+9':'1';
  b.onclick=()=>play(e);list.appendChild(b)};
 sec('💬 Messages');visible().filter(e=>!e.group).forEach(item);
 sec('👥 Groupes');visible().filter(e=>e.group).forEach(item);
 if(!state.unlock.aioli){const b=document.createElement('button');b.type='button';b.className='lock';b.disabled=true;b.innerHTML='<span class="ico">🔒</span><span><b>???</b><span>Se débloque si la confiance d’Ambre s’effondre… ou si la team mariée t’adopte.</span></span><em>?</em>';list.appendChild(b)}
 if(allDone()){const b=document.createElement('button');b.type='button';b.innerHTML='<span class="ico">📞</span><span><b>'+(state.called?'Rappeler Ambre':'Ambre t’appelle')+'</b><span>'+(state.called?'Le dernier mot, encore une fois':'Toutes les conversations sont lues. Décroche.')+'</span></span><em>'+(state.called?'↻':'!')+'</em>';b.onclick=call;list.appendChild(b)}
 const reset=document.createElement('button');reset.type='button';reset.className='tpGhost';reset.textContent='Nouveau joueur : tout remettre à zéro';
 reset.onclick=()=>{state={trust:50,done:{},unlock:{},respect:0,called:false,gallery:[],party:{on:false,players:[],i:0,score:{}}};save();trustUI();badge();inbox()};
 const party=document.createElement('button');party.type='button';party.className='tpParty'+(state.party.on?' on':'');
 party.textContent=state.party.on?'👥 Mode soirée ON · '+state.party.players.length+' joueurs · prochain : '+partyWho():'👥 Mode soirée : passe le téléphone';party.onclick=partySetup;
 const wl=document.createElement('span');wl.className='tpWall';wl.textContent=wall()[1];
 body.replaceChildren(apps,wl,party,intro,list);choices.appendChild(reset);trustUI();
}
function voiceUI(){const b=$('tpVoice');b.textContent=voice?'🔊':'🔇';b.setAttribute('aria-pressed',String(voice));b.title=voice?'Voix activée':'Voix coupée'}
$('tpVoice').onclick=()=>{voice=!voice;try{localStorage.setItem(KEY+':voice',voice?'1':'0')}catch{};if(!voice&&'speechSynthesis' in window)speechSynthesis.cancel();voiceUI()};
$('tpBack').onclick=inbox;$('tpClose').onclick=()=>dlg.close();
body.addEventListener('click',e=>{if(e.target.closest('.tpVoiceB'))return;if(skip)skip()});
dlg.addEventListener('close',()=>{run++;ring(false);if(clipA){clipA.pause();clipA=null}if('speechSynthesis' in window)try{speechSynthesis.cancel()}catch{}});
function clock(){const d=new Date();$('tpClock').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
window.openPhone=function(id){
 clock();voiceUI();trustUI();
 try{if(typeof stopAllBoardSounds==='function')stopAllBoardSounds()}catch{}
 if(typeof panel==='function')panel('tphone');else dlg.showModal();
 const e=id&&visible().find(x=>x.id===id);if(e)play(e);else inbox();
};
window.vzPhone={episodes:()=>visible().map(e=>e.id),state:()=>state,casier:()=>casierStats()};
badge();
})();
