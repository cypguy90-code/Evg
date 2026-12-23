/* Teasers (V119 : quinze épisodes de cinéma burlesque, les sept personnages avec leur propre voix), programmés jusqu'à la veille de l'EVG.
   Jamais plein écran d'office : un bandeau « appel entrant », et la scène démarre au toucher (l'iPhone exige ce toucher pour la voix).
   Un seul bandeau, pour la plus récente non vue. Le profil Thomas ne voit rien. Rien n'est écrit dans Firebase. */
(()=>{
const VUS='evg_teasers_vus',RELANCES='evg_teasers_relances',FIN=Date.parse('2027-02-26T00:00:00+01:00');
const P='assets/pj-',V='-v118.webp';
const QUI={
 patron:{n:'El Patrón',c:'#f5b942',i:P+'patron-v109.webp'},tecnico:{n:'El Técnico',c:'#16c172',i:P+'tecnico-v108.webp',x:'68%'},debilo:{n:'El Débilo',c:'#c08bff',i:P+'debilo-v108.webp',i2:P+'debilo-miami-v108.webp'},
 policia:{n:'El Policía',c:'#58a6ff',i:P+'policia'+V},roger:{n:'Señor Roger',c:'#7be08a',i:P+'roger'+V},fumadora:{n:'La Fumadora',c:'#ff5c9f',i:P+'fumadora'+V},toro:{n:'El Toro',c:'#ff7a4d',i:P+'toro'+V},
 large:{n:'Toute la troupe',c:'#ffd166',i:'assets/cine-groupe-v118.webp'}
};
/* Tête d'affiche des épisodes qui ne portent pas le nom d'un personnage. */
const TETE={noel:'toro',reveillon:'roger',charles:'debilo',clement:'fumadora',biz:'patron',match:'policia',alerte:'tecnico',tous:'large'},tete=t=>QUI[TETE[t.id]||t.id];
/* pas : [voix, ce qu'elle dit, texte affiché s'il diffère (cris en capitales), traduction française (El Toro parle anglais, El Policía espagnol)] ou ['*', didascalie jamais prononcée, bruitage, plan]. rep : [réponse, chute]. Dépôt public : ne rien écrire ici qui dévoile une surprise. */
const T=[
{id:'patron',d:'2026-12-22T18:00',titre:'La réunion de crise',lieu:'Villa de Madrid. Nuit.',a:'TRANSMISSION INTERCEPTÉE.\nSept personnes. Une réunion.',b:'Entrer sans bruit',f:'RÉUNION TERMINÉE.\nPersonne n’a pris de notes.',pas:[
 ['*','Une table immense. Sept chaises. Un seul dossier : THOMAS.','boum','large'],
 ['patron','Écoutez… Ce que je vais vous dire ne sort pas de cette pièce.'],
 ['debilo','Elle est immense, la pièce ! Elle s’arrête où ?'],
 ['patron','Vendredi vingt-six février. Saragosse. Thomas quitte le centre de formation du célibat.'],
 ['*','L’écran s’allume. Diapositive 1 sur 140.','clic','patron'],
 ['tecnico','Cent quarante… Patrón… C’est un mariage, pas une fusion d’entreprises… Regarde les yeux des garçons !','Cent quarante… Patrón… C’est un mariage, pas une fusion d’entreprises… REGARDE LES YEUX DES GARÇONS !'],
 ['patron','Question suivante.'],
 ['debilo','Moi j’en ai une ! Sara, elle est au courant qu’on vient ?'],
 ['patron','Quelle Sara ?'],
 ['debilo','Bah, Sara ! Celle qu’a des gosses ! J’ai pris des bonbons !'],
 ['*','Un rebond, dans le couloir. Puis un autre.','poc','debilo'],
 ['toro','Twenty-four. Twenty-five. Voilà. Bonsoir. I opened this door better than all of you.','','Vingt-quatre. Vingt-cinq. Voilà. Bonsoir. J’ai ouvert cette porte mieux que vous tous.'],
 ['roger','Pardonnez-moi… Je cherchais simplement la machine à café.'],
 ['toro','Me too. I found it before you.','','Moi aussi. Je l’ai trouvée avant.'],
 ['*','Des talons. Tout ralentit. Le cigare d’El Patrón se retourne dans sa bouche.','talon','fumadora'],
 ['fumadora','Buenas noches, caballeros… Vous prépariez quelque chose d’important, ou vous parliez entre hommes ?'],
 ['patron','Nous… La stra… La straté… Diapositive suivante.'],
 ['*','Diapositive 2. Une pièce vide. Un socle éclairé. Une plaque : « PROCHAINEMENT ».','clic','patron'],
 ['tecnico','Oh… C’est là que tu veux mettre la grande…'],
 ['patron','Bref. Parlons de la transition vers la boîte de nuit.'],
 ['*','Une longue aspiration de maté. Derrière le rideau.','mate','noir'],
 ['policia','Bueno… Sigan, sigan. Yo no estoy aquí.','','Bon… Continuez. Je suis pas là.'],
 ['patron','Depuis quand est-il ici ?'],
 ['policia','Martes.','','Mardi.'],
 ['fumadora','Pobrecito… Mardi. Et personne ne lui a proposé une chaise ?'],
 ['patron','Un seul mot à Thomas, et personne ne monte dans la voiture. C’est un projet. Merci.'],
 ['debilo','D’accord. Mais les bonbons, j’les mets où ?']],
 rep:[['Compris, Patrón','Bien. Cette réunion n’a jamais existé. La diapositive non plus.'],['C’est qui, Sara ?','Tu ne vas pas t’y mettre aussi.']]},
{id:'noel',d:'2026-12-24T18:00',titre:'Le colis',lieu:'Salon du cartel. Réveillon.',a:'GROS SUSPENSE.\nPetit paquet.',b:'Approcher du sapin',f:'JOYEUX NOËL.\nLe chocolat est sous scellés.',pas:[
 ['*','Un sapin. Un seul paquet. Une étiquette : « Pour T. »','piano','large'],
 ['toro','T. For Toro. Facts are facts, mes amis.','','T. Comme Toro. Les faits sont les faits.'],
 ['tecnico','T comme Técnico, mon ami ! Regarde-le, ce paquet… il me sourit… Il m’appelle !','T comme Técnico, mon ami ! Regarde-le, ce paquet… il me sourit… IL M’APPELLE !'],
 ['patron','T comme triplé. Nous allons l’ouvrir au nom du club.'],
 ['debilo','T comme t’inquiète. J’l’ai déjà secoué, y a rien qui bouge plus.'],
 ['policia','Bueno… Que nadie lo toque. Los papeles del paquete, por favor.','','Bon… Personne touche. Les papiers du paquet.'],
 ['debilo','Y en a plein, du papier, frère ! Y a même un nœud !'],
 ['toro','I love Christmas. Beaucoup. I simply finished it before you. On the nineteenth.','','J’aime beaucoup Noël. Je l’ai simplement terminé avant vous. Le dix-neuf.'],
 ['fumadora','Ay… Six hommes devant un ruban. Et pas un qui sache tirer dessus.'],
 ['*','Elle tire sur le ruban. Le temps s’arrête. Une boule tombe du sapin, au ralenti.','guitare','fumadora'],
 ['tecnico','Le r… Le ru…'],
 ['*','El Técnico n’a plus de voix. C’est un miracle de Noël.','silence','tecnico'],
 ['roger','Pardonnez-moi… T, comme Thomas. C’est un chocolat. J’avais écrit le prénom en entier, mais il manque un morceau d’étiquette.'],
 ['debilo','Ah. C’était pas un biscuit.'],
 ['patron','On va pas se mentir… Un chocolat pour Thomas, humainement, c’est fort.'],
 ['policia','Yo lo guardo. Hasta el veintiséis de febrero. Está precintado. Sous scellés.','','Je le garde jusqu’au vingt-six février. Il est sous scellés.'],
 ['*','Il le range contre son cœur. À côté du maté.','papier','policia'],
 ['toro','And me ?','','Et moi ?'],
 ['roger','Je vous en prie. Gardez le ruban.'],
 ['toro','Merci. It is the longest part.','','Merci. C’est le plus long.']],
 rep:[['C’était pour moi ?','Tu t’appelles Thomas ? Voilà.'],['Joyeux Noël','El Policía a hoché la tête. C’est énorme.']]},
{id:'reveillon',d:'2026-12-31T18:00',titre:'Le compte à rebours',lieu:'Un toit. 23 h 59.',a:'DERNIER APPEL DE L’ANNÉE.\nIl reste dix secondes.',b:'Monter sur le toit',f:'BONNE ANNÉE.\nAvec sept minutes de retard.',pas:[
 ['*','Un toit. Sept coupes. Les dix dernières secondes de l’année.','boum','large'],
 ['patron','Dix. Neuf. On va pas se mentir, c’était une année de transition.'],
 ['*','Un rebond.','poc','noir'],
 ['toro','One. Two. Three.','','Un. Deux. Trois.'],
 ['tecnico','Mais… il compte dans l’autre sens… Il prend l’année à contre-pied !','Mais… il compte dans l’autre sens… IL PREND L’ANNÉE À CONTRE-PIED !'],
 ['toro','You go down. Me, I go up. It’s a question of mentality.','','Vous descendez. Moi, je monte. C’est une question de mentalité.'],
 ['roger','Pardonnez-moi… Il est minuit depuis quatre secondes.'],
 ['debilo','Bonne année, le sang ! Bonne année Sara ! Bonne année les gosses !'],
 ['fumadora','Alors, caballeros… Vos résolutions. Sans mentir. Je le verrai.'],
 ['patron','Rapporter la grande c… La grande co… Bref. Parlons de la transition vers la boîte de nuit.'],
 ['policia','Yo… Detenerlo.','','Moi… L’arrêter.'],
 ['tecnico','Deux mots… Toute une vie, dans deux mots… Qu’est-ce que vous voulez ajouter à ça ?!','Deux mots… Toute une vie, dans deux mots… QU’EST-CE QUE VOUS VOULEZ AJOUTER À ÇA ?!'],
 ['policia','Bueno… Deja de llorar en mi badge, que lo mojas.','','Bon… Arrête de pleurer sur mon badge, tu le mouilles.'],
 ['roger','Pour ma part, j’aimerais finir un café. Un seul.'],
 ['toro','And me, I will finish it before him.','','Et moi, le finir avant lui.'],
 ['debilo','Et Thomas, il a pris quoi, comme résolution ?'],
 ['patron','Thomas a deux mois pour devenir titulaire. L’alliance, ça se mérite.'],
 ['fumadora','Il a déjà choisi, Patrón. C’est vous tous qui répétez encore.'],
 ['*','Un silence. Une fusée, très loin. Personne ne trouve rien à redire.','fusee','large'],
 ['toro','Twenty-five ! Happy New Year ! Bonne année !','','Vingt-cinq ! Bonne année !'],
 ['*','Minuit sept. Tout le monde est rentré.','silence','toro'],
 ['debilo','T’inquiète, moi j’t’ai attendu, frère. Tiens, un bonbon.']],
 rep:[['Bonne année','El Débilo a répondu : « À toi aussi, Sara. »'],['J’arrête l’alcool','El Policía a noté. Au stylo rouge.']]},
{id:'tecnico',d:'2027-01-08T18:00',titre:'La tasse',lieu:'Une camionnette. Devant chez Thomas.',a:'OPÉRATION DISCRÉTION.\nQuelqu’un hurle déjà.',b:'Monter dans la camionnette',f:'OPÉRATION TERMINÉE.\nThomas a fini son café.',pas:[
 ['*','Une camionnette. Sept personnes. Une paire de jumelles. En face : Thomas.','boum','large'],
 ['patron','Consigne numéro un : la discrétion. Collectivement, on chuchote.'],
 ['tecnico','Il ouvre le volet… tout doucement… le poignet est souple…'],
 ['patron','Voilà. C’est sobre. C’est bien.'],
 ['tecnico','Il prend une tasse… il la regarde… elle le regarde… Il la pose sans faire de bruit ! Le toucher de velours ! La caresse !','Il prend une tasse… il la regarde… elle le regarde… IL LA POSE SANS FAIRE DE BRUIT ! LE TOUCHER DE VELOURS ! LA CARESSE !'],
 ['*','Toute la rue se retourne. Thomas aussi.','silence','noir'],
 ['patron','Baissez-vous.'],
 ['debilo','Coucou Thomas !'],
 ['patron','Baissez-le.'],
 ['roger','Pardonnez-moi… Je crois que je suis assis sur quelqu’un.'],
 ['toro','It’s me. I have been squatting for forty minutes. Nobody squats at this level. Personne.','','C’est moi. Je suis accroupi depuis quarante minutes. Personne ne s’accroupit à ce niveau.'],
 ['fumadora','Chut… Il revient à la fenêtre. Il regarde son téléphone. Et il sourit… C’est elle.'],
 ['tecnico','Ambre lui a écrit… Il répond… Avec les deux pouces ! Madre mía, quelle conduite de balle !','Ambre lui a écrit… Il répond… avec les DEUX POUCES ! MADRE MÍA, QUELLE CONDUITE DE BALLE !'],
 ['*','On frappe à la vitre. Doucement. Une paille aspire.','mate','policia'],
 ['policia','Bueno… Están aparcados sur un bateau.','','Bon… Vous êtes garés sur un bateau.'],
 ['debilo','Wesh, un bateau ? On est sur l’eau depuis quand ?'],
 ['patron','Nous attendons un ami.'],
 ['policia','Llevan tres días aquí.','','Ça fait trois jours.'],
 ['tecnico','C’est lui… Il a posé un doigt sur la vitre… Il a laissé sa carte de visite sur le pare-brise !','C’est lui… Il a posé un doigt sur la vitre… IL A LAISSÉ SA CARTE DE VISITE SUR LE PARE-BRISE !'],
 ['policia','No. Eso es la multa.','','Non. Ça, c’est l’amende.'],
 ['*','Une amende. Cinquante euros.','papier','large'],
 ['debilo','Tiens monsieur, j’ai pile un billet. Et mets-toi un pull, y fait froid.'],
 ['patron','Six mois de préparation. Repérés par une tasse.']],
 rep:[['Il nous a vus ?','Il a fait coucou. Il croit que c’est la fibre.'],['Baissez-le','Impossible. C’est le volume minimum.']]},
{id:'charles',d:'2027-01-14T19:00',titre:'Le ministre',lieu:'Ministère des Chupitos. Soir.',a:'AUDIENCE OFFICIELLE.\nLe ministre reçoit.',b:'Se tenir droit',f:'L’ARTICLE EST ADOPTÉ.\nLe ministre n’a pas dit un mot.',pas:[
 ['*','Un comptoir. Charles, debout. Il ne parle pas. Il n’en a jamais eu besoin.','piano','noir'],
 ['patron','Monsieur le ministre, nous souhaitons négocier une enveloppe globale pour le week-end de Thomas.'],
 ['*','Charles pose un verre.','verre','patron'],
 ['patron','C’est une base de travail.'],
 ['*','Charles en pose trois.','verre','patron'],
 ['tecnico','Il augmente l’offre… sans cligner des yeux… Cet homme ne négocie pas, il sert !','Il augmente l’offre… sans cligner des yeux… CET HOMME NE NÉGOCIE PAS, IL SERT !'],
 ['toro','The same for me. No alcohol. No sugar. And no glass, s’il vous plaît.','','La même chose. Sans alcool. Sans sucre. Et sans verre.'],
 ['*','Charles le regarde. Longtemps.','silence','toro'],
 ['toro','I accept this energy.','','J’accepte cette énergie.'],
 ['debilo','Moi j’ai pas capté. Il est ministre de quoi ? C’est lui qui fait les passeports ?'],
 ['fumadora','C’est le seul homme ici qui écoute. Prenez des notes, caballeros.'],
 ['roger','Pardonnez-moi, monsieur le ministre… Un verre d’eau entre deux, pour Thomas ? Lui n’y pensera pas.'],
 ['*','Charles s’incline. L’article est voté.','clic','roger'],
 ['policia','Bueno… Este me cae bien.','','Bon… Lui, je l’aime bien.'],
 ['patron','C’était prévu. Diapositive quatre-vingts.'],
 ['*','L’addition arrive. El Patrón découvre soudain le plafond.','silence','patron'],
 ['debilo','T’inquiète, j’ai payé avec un cinquante ! Le ministre y m’a rendu trente balles et une olive !'],
 ['tecnico','L’olive… elle roule… elle hésite… Elle va tomber !','L’olive… elle roule… elle hésite… ELLE VA TOMBER !'],
 ['*','Du bout de sa petite cuillère, Señor Roger la remet dans le bol.','piano','roger'],
 ['roger','Oh… Pardonnez-moi.'],
 ['tecnico','Je rentre chez moi. J’ai tout vu.']],
 rep:[['Vive le ministre','Charles te sert. Ça veut dire oui.'],['Et l’eau ?','Un verre entre deux. C’est la loi, maintenant.']]},
{id:'fumadora',d:'2027-01-18T19:00',titre:'Le briquet',lieu:'Une ruelle de Saragosse. Minuit.',a:'ELLE NE DONNE PAS SON NOM.\nElle demande du feu.',b:'Chercher un briquet',f:'ELLE EST PARTIE.\nEn scooter. À pied.',pas:[
 ['*','Des talons sur les pavés. Une cigarette éteinte. Tout ralentit.','talon','fumadora'],
 ['fumadora','Caballeros… Quelqu’un a du feu ?'],
 ['patron','Nous… avons… un service… du feu.'],
 ['tecnico','Elle est… La… Le…'],
 ['*','El Técnico ouvre la bouche. Rien. Il vérifie son micro. C’est une banane.','silence','tecnico'],
 ['debilo','Un feu ? Où ça ? Bougez pas madame, j’ai un extincteur !'],
 ['*','PSCHHHHHHHT.','pschit','noir'],
 ['*','De la mousse partout. Une seule personne est restée impeccable.','silence','fumadora'],
 ['fumadora','Merci, mon petit. C’était… très complet.'],
 ['toro','My heart rate is perfectly stable. One. Two. Four. Nine. Pardon. I start again.','','Mon rythme cardiaque est parfaitement stable. Un. Deux. Quatre. Neuf. Je recommence.'],
 ['policia','Bueno… Los papeles, señora.','','Bon… Les papiers, madame.'],
 ['fumadora','Dans mon sac, cariño. Mais d’abord, c’est moi qui interroge. Thomas… il l’aime comment, son Ambre ?'],
 ['roger','Il baisse un peu la voix quand il dit son prénom. En général, c’est bon signe.'],
 ['fumadora','Alors Saragosse n’a aucune chance. Je vais quand même essayer. Cinq minutes. Pour l’honneur.'],
 ['patron','C’est un test de résistance. C’était prévu.'],
 ['fumadora','Rien n’était prévu, Patrón. Tu as ton cigare à l’envers.'],
 ['*','Il est à l’envers.','silence','patron'],
 ['patron','Le cigare a changé.'],
 ['debilo','Madame, votre cigarette elle remarchera plus. Mais au moins, j’vous ai sauvée.'],
 ['fumadora','C’est la première fois qu’on me sauve… Donne-moi un casque. Tu me ramènes.'],
 ['*','Ils partent sur le scooter invisible. À pied. Très lentement. Elle se tient à lui.','scooter','large']],
 rep:[['J’ai un briquet','Trop tard, cariño. Garde-le pour les bougies.'],['J’ai rien vu','Tu as rougi. Elle, elle l’a vu.']]},
{id:'clement',d:'2027-01-23T18:00',titre:'Moteur !',lieu:'Plateau de tournage. Clément filme.',a:'ÇA TOURNE.\nTu es dans le champ.',b:'Entrer dans le champ',f:'COUPEZ.\nClément filme toujours.',pas:[
 ['*','Clément lève son téléphone. Sept personnes rentrent le ventre.','clic','large'],
 ['patron','Mon profil gauche est sous contrat. Filmez le droit.'],
 ['toro','I suggest a shot where I am in the center. And also on the left. À gauche.','','Je propose un plan où je suis au centre. Et aussi à gauche.'],
 ['roger','Faites comme si je n’étais pas là, je vous en prie.'],
 ['*','Clément ne filme plus que lui.','piano','roger'],
 ['toro','Very interesting. Now film my ankles.','','C’est intéressant. Filme mes chevilles.'],
 ['tecnico','Le silence… la lumière… et personne n’a dit le mot… Action ! Il fallait que quelqu’un le dise !','Le silence… la lumière… et personne n’a dit le mot… ACTION ! IL FALLAIT QUE QUELQU’UN LE DISE !'],
 ['debilo','Bonjour. Moi j’joue l’ami de Thomas. J’ai pas appris le texte, pasque c’est vrai.'],
 ['*','Un temps. Même la caméra a bougé.','silence','debilo'],
 ['fumadora','Coupez. C’était ça, le film.'],
 ['policia','Bueno… ¿Tienen permiso para rodar ?','','Bon… Vous avez une autorisation de tournage ?'],
 ['patron','Il s’agit d’un documentaire. Sur une association de tapas.'],
 ['policia','¿Y el señor que se va con las maletas, ahí detrás ?','','Et le monsieur qui part avec les valises, derrière ?'],
 ['patron','Un figurant.'],
 ['debilo','Mais non, c’est mon cousin ! Coucou cousin !'],
 ['*','Le cousin démarre.','scooter','noir'],
 ['patron','Supprimez cette vidéo.'],
 ['*','Vidéo envoyée. Destinataire : « Maman ».','notif','patron'],
 ['tecnico','Elle a vu… elle écrit… Un cœur ! La maman de Clément a mis un cœur !','Elle a vu… elle écrit… UN CŒUR ! LA MAMAN DE CLÉMENT A MIS UN CŒUR !']],
 rep:[['Je suis bien, là ?','De profil, oui. Reste de profil.'],['Coupe, Clément','Il a zoomé.']]},
{id:'debilo',d:'2027-01-28T19:00',titre:'La réservation',lieu:'Villa. Salle des opérations.',a:'BONNE NOUVELLE.\nEl Débilo s’en est occupé.',b:'Craindre le pire',f:'TABLE RÉSERVÉE.\nAu nom de Thomas-o.',pas:[
 ['*','Un scooter invisible entre dans la pièce. On lui tient la porte.','scooter','debilo'],
 ['debilo','Wesh, c’est bon la team ! J’ai réservé !'],
 ['patron','Qui lui a donné un téléphone ?'],
 ['debilo','J’ai parlé espagnol et tout ! J’ai dis : Thomas-o, vendredi-o, beaucoup-o !'],
 ['tecnico','Quelle langue magnifique… Elle n’existe pas… Mais quelle musique !','Quelle langue magnifique… Elle n’existe pas… MAIS QUELLE MUSIQUE !'],
 ['patron','Et vous avez réservé quoi, exactement ?'],
 ['debilo','Un goûter. Pour les gosses à Sara. Vingt-quatre places, un clown et une pêche aux canards.'],
 ['*','L’œil droit d’El Patrón tressaute. Il sourit. C’est très mauvais signe.','silence','patron'],
 ['toro','A duck fishing game. With a ranking ?','','Une pêche aux canards. Avec un classement ?'],
 ['fumadora','Thomas, avec une petite canne à pêche… Moi, je paie pour voir ça.'],
 ['roger','Je dois dire que ce programme est charmant. À quelle heure est le goûter ?'],
 ['policia','A las cuatro de la tarde. Lo he comprobado. Es legal.','','Seize heures. J’ai vérifié. C’est légal.'],
 ['patron','Vous avez vérifié ?'],
 ['policia','Es la primera vez que les pasa.','','C’est la première fois que ça vous arrive.'],
 ['patron','Bon. Je vais appeler cet établissement. Personnellement.'],
 ['*','Il appelle. Il écoute. Il raccroche, très lentement.','notif','patron'],
 ['patron','Ils sont complets. Pour nous, pour le club, pour tout le monde. Sauf pour Thomas-o.'],
 ['debilo','Bah oui. J’ai laissé un cinquante à la dame. Et j’lui ai demandé comment elle allait.'],
 ['patron','Le cartel a changé.'],
 ['tecnico','Six mois de powerpoint, éliminés par un bonjour madame !','SIX MOIS DE POWERPOINT, ÉLIMINÉS PAR UN BONJOUR MADAME !'],
 ['debilo','Par contre le clown, y demande si Thomas il est allergique. J’ai pas demandé à quoi.']],
 rep:[['On garde le clown','Il arrive avec les canards.'],['Qui lui a donné le téléphone ?','C’est le sien. Personne ne peut rien faire.']]},
{id:'biz',d:'2027-02-01T19:00',titre:'Les mallettes',lieu:'Un parking souterrain. Nuit.',a:'REMISE DE FONDS.\nVenez seul. Avec une mallette.',b:'Descendre au parking',f:'LE BUDGET SÈCHE.\nComptez une heure.',pas:[
 ['*','Deux mallettes identiques. Une seule contient le budget de l’EVG.','boum','noir'],
 ['patron','Très honnêtement, cette remise a été préparée au millimètre. Personne ne bouge.'],
 ['debilo','J’ai posé la mienne à côté, pour pas qu’elles s’ennuient.'],
 ['*','Trois mallettes identiques.','silence','patron'],
 ['patron','Écoute… Laquelle est la tienne ?'],
 ['debilo','Celle qu’est pareille.'],
 ['toro','I also brought one. Slightly bigger. Un petit peu.','','J’en ai apporté une aussi. Légèrement plus grande.'],
 ['tecnico','La mallette passe… elle repasse… il l’efface d’une feinte de poignée… Mais où est la mallette ?!','La mallette passe… elle repasse… il l’efface d’une feinte de poignée… MAIS OÙ EST LA MALLETTE ?!'],
 ['fumadora','Écartez-vous. J’ouvre.'],
 ['*','Clic. Quatre kilos de bonbons mous.','clic','debilo'],
 ['debilo','Y a des petits qu’ont pas encore les dents.'],
 ['*','Clic. Des graines. Un miroir.','clic','toro'],
 ['toro','Don’t look. Well, yes, look. But in silence.','','Ne regardez pas. Enfin, si. Mais en silence.'],
 ['*','Clic. Une petite plaque dorée : « PROCHAINEMENT ».','clic','patron'],
 ['policia','Bueno… La copa. ¿Todavía nada ?','','Bon… La coupe. Toujours pas ?'],
 ['patron','Bref. Parlons de la transition vers la boîte de nuit.'],
 ['roger','Il en reste une. Si vous permettez…'],
 ['*','Clic. Vide. Un petit mot : « J’ai tout pris pour laver. »','papier','roger'],
 ['patron','Pour… laver.'],
 ['debilo','Tu m’as dis qu’il fallait blanchir ! J’ai mis à quarante, avec les chaussettes de Thomas !'],
 ['*','Quelque part dans Saragosse, derrière un hublot, le budget de l’EVG tourne.','machine','noir'],
 ['patron','On va pas se mentir. Nous sommes le premier cartel parfaitement propre.']],
 rep:[['On a perdu l’argent ?','Non. Il est à l’essorage.'],['Je prends les bonbons','Repose ça. C’est pour les petits.']]},
{id:'policia',d:'2027-02-05T19:00',titre:'L’interrogatoire',lieu:'Commissariat de Saragosse. Nuit.',a:'POLICÍA.\nTout le monde s’assoit.',b:'S’asseoir',f:'TU ES LIBRE.\nPour l’instant.',pas:[
 ['*','Une lampe. Une table. Trois suspects. Un maté.','mate','policia'],
 ['policia','Bueno… ¿Quién organiza el fin de semana de Thomas ?','','Bon… Qui organise le week-end de Thomas ?'],
 ['patron','Je ne connais personne de ce nom. Ni personne en général.'],
 ['debilo','Mais si ! Thomas ! Le meilleur ! Et c’est lui, là, qu’a tout préparé, avec son ordinateur !'],
 ['patron','Je ne connais pas ce monsieur.'],
 ['debilo','Frère, j’dors chez toi.'],
 ['tecnico','Regardez ce stylo… quatre couleurs… il pourrait faire le malin… Il prend le bleu ! Quelle humilité, mon ami !','Regardez ce stylo… quatre couleurs… il pourrait faire le malin… IL PREND LE BLEU ! QUELLE HUMILITÉ, MON AMI !'],
 ['patron','C’est un stylo. Ne me parle pas du petit monsieur et de son stylo.'],
 ['*','El Patrón fixe El Policía. Une seconde. Deux secondes. Trois.','silence','patron'],
 ['policia','Qué miras, bobo ? Tu regardes quoi, idiot ? Anda p’allá, passe ton chemin.'],
 ['*','Longue aspiration métallique. Plus personne ne respire.','mate','policia'],
 ['patron','Le… Le commissariat a changé.'],
 ['tecnico','Qué miras, bobo ! Il l’a dit ! Encadrez cette phrase ! Réveillez ma mère !','QUÉ MIRAS, BOBO ! IL L’A DIT ! ENCADREZ CETTE PHRASE ! RÉVEILLEZ MA MÈRE !'],
 ['policia','Bueno… Levántate. Los papeles.','','Bon… Relève-toi. Les papiers.'],
 ['debilo','J’ai le ticket du kebab. Y a mon prénom dessus.'],
 ['policia','Es el único papel en regla de toda la noche.','','C’est le seul papier en règle de la soirée.'],
 ['*','La porte s’ouvre. Des talons. Le maté aspire dans le vide.','talon','fumadora'],
 ['fumadora','J’ai payé la caution, caballeros. Vingt euros. Les trois.'],
 ['patron','Vingt euros. Pour trois. J’en vaux combien, dans les vingt ?'],
 ['policia','Mira, no… No preguntes.','','Écoute, non… Demande pas.'],
 ['debilo','Moi j’ai un cinquante, si tu veux être plus cher !'],
 ['policia','Venga… Es por Thomas. Díganle felicidades. Félicitations.','','Allez… C’est pour Thomas. Dites-lui félicitations.'],
 ['tecnico','Il a souri… d’un seul côté… Il garde l’autre pour le mariage !','Il a souri… d’un seul côté… IL GARDE L’AUTRE POUR LE MARIAGE !']],
 rep:[['J’ai rien fait','C’est noté. En bleu.'],['Qué miras ?','Mauvaise idée. Il a posé son maté.']]},
{id:'match',d:'2027-02-08T19:00',titre:'Le baby-foot',lieu:'Un bar. La finale.',a:'LA FINALE DU SIÈCLE.\nSur un baby-foot.',b:'Prendre une barre',f:'SCORE FINAL.\nPersonne n’a compté pareil.',pas:[
 ['*','Un baby-foot. Une finale. L’enjeu : la place à côté de Thomas, dans la voiture.','stade','large'],
 ['patron','Il n’y a aucune pression. C’est un match comme un autre. J’ai fait venir un kiné.'],
 ['toro','Before I start, I do twenty-five bounces. Vingt-cinq.','','Avant d’engager, j’effectue vingt-cinq rebonds.'],
 ['*','Un. Deux. Trois. Le barman ferme. Vingt-trois. Vingt-quatre…','poc25','toro'],
 ['debilo','Oh ! J’ai trouvé une balle !'],
 ['*','Il la met dans sa poche. Elle n’existait pas.','silence','debilo'],
 ['toro','Give it back. I need it to win.','','Rends-la-moi. J’en ai besoin pour gagner.'],
 ['policia','Bueno… ¿A quién le toca ?','','Bon… C’est à qui ?'],
 ['tecnico','Le petit s’approche… une main sur la barre… l’autre sur le maté… il ne regarde même pas…'],
 ['*','But.','stade','policia'],
 ['tecnico','En buvant ! Il a marqué en buvant ! Sortez les pyjamas et allez vous coucher !','EN BUVANT ! IL A MARQUÉ EN BUVANT ! SORTEZ LES PYJAMAS ET ALLEZ VOUS COUCHER !'],
 ['patron','Nous étions en phase d’observation.'],
 ['roger','Pardonnez-moi… La barre m’a échappé.'],
 ['*','But.','piano','roger'],
 ['toro','With all due respect, I would have scored harder. Beaucoup harder.','','Avec tout le respect que je lui dois, j’aurais marqué plus fort.'],
 ['patron','Pas content.'],
 ['tecnico','Aïe, aïe, aïe… Il retrousse sa manche… Un ! Deux ! Trois !','Aïe, aïe, aïe… Il retrousse sa manche… UN ! DEUX ! TROIS !'],
 ['patron','Triplé.'],
 ['fumadora','Magnifique, corazón. C’était ton gardien.'],
 ['*','Son œil droit tressaute. Le gauche aussi.','silence','patron'],
 ['debilo','Du coup c’est qui, qui monte à côté de Thomas ?'],
 ['policia','Tú.','','Toi.'],
 ['debilo','Ah mercééé ! Thomas, j’te préviens, j’mange pas en voiture. Sauf quand j’ai faim.']],
 rep:[['C’était dedans','El Toro demande la vidéo. Depuis hier.'],['Je monte derrière','Avec les bonbons. Bon courage.']]},
{id:'toro',d:'2027-02-12T19:00',titre:'La photo',lieu:'Une place au soleil. Répétition.',a:'NE BOUGEZ PLUS.\nIl est derrière vous.',b:'Regarder l’objectif',f:'LA PHOTO EST BELLE.\nRegardez bien le reflet.',pas:[
 ['*','Un rebond. Puis un autre. Personne ne parle encore.','poc25','toro'],
 ['tecnico','Seize… dix-sept… c’est long… c’est très long… Mais quelle régularité !','Seize… dix-sept… c’est long… c’est très long… MAIS QUELLE RÉGULARITÉ !'],
 ['fumadora','Thomas déteste ça, non ?'],
 ['*','Vingt-quatre… El Toro ouvre un œil. Il l’a vue.','talon','fumadora'],
 ['toro','One.','','Un.'],
 ['patron','Nous répétons la photo du week-end. À gauche, Señor Roger. À droite, un carton : c’est Thomas. Souriez.'],
 ['roger','Volontiers. Je le trouve très ressemblant.'],
 ['*','Clic. Sur la photo : Roger, le carton. Et El Toro, au milieu.','photo','toro'],
 ['toro','What a coincidence.','','Quelle coïncidence.'],
 ['patron','On la refait. Sans lui.'],
 ['*','Clic. Il est dans la voiture, derrière. Il s’étire.','photo','toro'],
 ['policia','Bueno… Tú te quedas aquí, conmigo.','','Bon… Toi, tu restes à côté de moi.'],
 ['*','Clic. Il est dans le reflet de la petite cuillère.','photo','roger'],
 ['toro','I respect him a lot. Beaucoup. I am simply in his photos more often than he is.','','Je le respecte beaucoup, hein. Je suis simplement plus souvent que lui sur ses photos.'],
 ['debilo','Attends, j’ai une idée. Monsieur ! Eh, monsieur ! Thomas y t’adore !'],
 ['*','El Toro s’arrête. Il en oublie de respirer.','silence','toro'],
 ['toro','He… loves me ?','','Il… m’adore ?'],
 ['debilo','Ouais ! Enfin… C’est lequel, toi ?'],
 ['*','Clic. El Toro est parti s’asseoir. La photo est parfaite.','photo','large'],
 ['tecnico','Il l’a couché sans le toucher ! Avec une question !','IL L’A COUCHÉ SANS LE TOUCHER ! AVEC UNE QUESTION !'],
 ['roger','Le pauvre… Monsieur Toro ? Un chocolat ?'],
 ['toro','Is there gluten in it ?','','Il contient du gluten ?'],
 ['roger','Non.'],
 ['toro','Then, half of it. The bigger half, merci.','','Alors, la moitié. La plus grande.']],
 rep:[['On la refait','Il est déjà dedans.'],['Qui a compté ?','Vingt-quatre. Il recommence.']]},
{id:'roger',d:'2027-02-19T19:00',titre:'Le café',lieu:'Une terrasse. 11 h 00 min 00 s.',a:'SILENCE, S’IL VOUS PLAÎT.\nIl prend un café.',b:'Baisser d’un ton',f:'SEÑOR ROGER S’EST ÉCLIPSÉ.\nL’addition est réglée.',pas:[
 ['*','Un café. Un rayon de soleil. Enfin, le silence.','piano','roger'],
 ['roger','Voilà. J’avais prévu de ne rien faire ce matin.'],
 ['*','Un scooter invisible se gare. Contre la table.','scooter','debilo'],
 ['debilo','Wesh Roger ! Y t’ont arnaqué, ton café il est tout petit !'],
 ['roger','C’est un expresso. Asseyez-vous, je vous en prie.'],
 ['debilo','J’te fais la moitié de mon sandwich. J’sais plus à quoi il est. Mais il est bon.'],
 ['roger','Volontiers.'],
 ['tecnico','Il coupe la croûte… en diagonale… du revers du poignet… Arrêtez-vous, monsieur ! C’est trop beau, j’ai un cœur, moi !','Il coupe la croûte… en diagonale… du revers du poignet… ARRÊTEZ-VOUS, MONSIEUR ! C’EST TROP BEAU, J’AI UN CŒUR, MOI !'],
 ['patron','Señor Roger, une question. Comment devient-on une légende ? En trois points.'],
 ['roger','En prenant des vacances.'],
 ['patron','Ça fait un point.'],
 ['*','Un rebond. Au loin. La petite cuillère s’immobilise.','poc','roger'],
 ['toro','Twenty-five. Bonjour. I drank mine in four seconds.','','Vingt-cinq. Bonjour. J’ai bu le mien en quatre secondes.'],
 ['fumadora','Et tu l’as aimé ?'],
 ['*','El Toro cherche dans son carnet. Ce n’est noté nulle part.','silence','toro'],
 ['policia','Bueno… Roger. Thomas llega pronto. Te va a pedir una foto.','','Bon… Roger. Thomas arrive bientôt. Il va te demander une photo.'],
 ['roger','Je sais. J’ai repassé ma chemise. Entre nous… je suis un peu intimidé.'],
 ['*','Plus personne ne parle. Même El Técnico.','silence','tecnico'],
 ['roger','Croyez-vous qu’il aimera le chocolat ?'],
 ['policia','Sí. Lo he guardado.','','Sí. Je l’ai gardé.'],
 ['*','Le chocolat de Noël. Sous scellés. Intact.','papier','policia'],
 ['debilo','Ah, fallait pas le manger ? J’en ai remis un autre, hein. T’inquiète.']],
 rep:[['Et Thomas ?','Deux carrés de côté. Un pour lui, un pour Ambre.'],['Je prends sa chaise','El Toro est dessus.']]},
{id:'alerte',d:'2027-02-24T19:00',titre:'Le téléphone rouge',lieu:'Villa de Madrid. Alerte générale.',a:'ALERTE.\nTHOMAS A ÉCRIT.',b:'Lire le message',f:'FAUSSE ALERTE.\nIl faut un gâteau.',pas:[
 ['*','Le téléphone rouge sonne. Il n’avait jamais sonné.','telephone','noir'],
 ['patron','Personne ne panique.'],
 ['*','El Patrón sourit. De plus en plus large. C’est très grave.','silence','patron'],
 ['debilo','C’est Thomas ! Y m’a écrit : Je sais ce que vous préparez.','C’est Thomas ! Y m’a écrit : « Je sais ce que vous préparez. »'],
 ['tecnico','Noooon ! Pas maintenant ! Pas si près du but !','NOOOON ! PAS MAINTENANT ! PAS SI PRÈS DU BUT !'],
 ['toro','His problem is the gluten.','','Son problème, c’est le gluten.'],
 ['patron','Nous allons démentir. Tout. Le week-end, la ville, et Thomas lui-même.'],
 ['fumadora','Lis la suite, mon petit.'],
 ['debilo','Y a une suite ? Ah ouais. Je sais ce que vous préparez. Un gâteau.','Y a une suite ? Ah ouais. « Je sais ce que vous préparez. Un gâteau. »'],
 ['*','Un silence. Une mouche passe. Elle est soulagée.','silence','large'],
 ['roger','Un gâteau… C’est une excellente idée.'],
 ['policia','Bueno… ¿Hay un pastel ? Un gâteau ?','','Bon… Y a un gâteau ?'],
 ['patron','Bien sûr. Nous y travaillons depuis six mois.'],
 ['toro','Gluten free.','','Sans gluten.'],
 ['tecnico','Sans gluten ?! Mais tu veux enterrer qui, exactement ?!','SANS GLUTEN ?! MAIS TU VEUX ENTERRER QUI, EXACTEMENT ?!'],
 ['fumadora','Réponds-lui une chose simple. Et vraie.'],
 ['debilo','J’ai mis : T’inquiète, frère. Moi, tant que t’es content, j’suis content.','J’ai mis : « T’inquiète, frère. Moi, tant que t’es content, j’suis content. »'],
 ['*','Trois petits points. Il écrit… Il efface… Il écrit…','notif','debilo'],
 ['debilo','Y met un cœur !'],
 ['patron','Voilà. La communication, c’est un métier.'],
 ['debilo','Et j’ai rajouté : À vendredi.','Et j’ai rajouté : « À vendredi. »'],
 ['*','El Patrón ne sourit plus du tout.','boum','noir']],
 rep:[['Il se doute ?','Il pense au gâteau. Ne gâche rien.'],['Quel gâteau ?','Exactement. Personne n’a de gâteau.']]},
{id:'tous',d:'2027-02-25T18:00',titre:'La veille',lieu:'Deux voitures. Un coucher de soleil.',a:'DERNIER ÉPISODE.\nIls sont tous là.',b:'Monter en voiture',f:'',pas:[
 ['*','Deux voitures. Sept valises. Le soleil descend.','guitare','large'],
 ['patron','Écoutez… Ce que nous allons tenter demain, très peu de groupes l’ont réussi. Partir à l’heure.'],
 ['tecnico','Les moteurs dorment… les valises attendent… et tout au bout de la route… Zaragoza !','Les moteurs dorment… les valises attendent… et tout au bout de la route… ZARAGOZA !'],
 ['debilo','J’ai pris les bonbons, deux bouquets et un survêt noir. C’est bien demain, l’enterrement ?'],
 ['roger','De vie de garçon. Personne n’est mort, rassurez-vous.'],
 ['debilo','Ah. J’annule la couronne, alors.'],
 ['policia','Bueno… Patrón. Abre el maletero.','','Bon… Patrón. Ouvre le coffre.'],
 ['*','Le coffre s’ouvre. Il est vide. Beaucoup de place.','clic','patron'],
 ['policia','Está bien. Guarda el sitio. Para los recuerdos.','','C’est bien. Garde la place. Pour les souvenirs.'],
 ['patron','Merci. Question suivante.'],
 ['*','Un rebond.','poc','noir'],
 ['toro','Twenty-five. I will travel in the front.','','Vingt-cinq. Je voyagerai devant.'],
 ['fumadora','Derrière, guapo. Au milieu. Avec le scooter.'],
 ['*','El Toro s’assoit au milieu. Il attache sa ceinture plus vite que tout le monde.','clic','toro'],
 ['fumadora','Vous savez ce qu’il fait, Thomas, en ce moment ? Il écrit à Ambre. Il ne se doute de rien. Et il sourit.'],
 ['roger','Alors, tout est prêt.'],
 ['policia','Toma, Roger. El chocolate.','','Tiens, Roger. Le chocolat.'],
 ['patron','On va pas se mentir… Humainement, Thomas, c’est quelqu’un sur qui nous souhaitons construire dans la durée.'],
 ['tecnico','Il pleure… Il pleure ! De l’œil droit ! Quelle frappe !','Il pleure… IL PLEURE ! DE L’ŒIL DROIT ! QUELLE FRAPPE !'],
 ['patron','C’est le cigare.'],
 ['debilo','Moi j’ai toujours pas capté où on va. Mais j’y vais, frère.'],
 ['patron','Carte d’identité. Chargeur. Et pas un mot à Thomas.'],
 ['*','Les phares s’allument. Un par un.','moteur','large'],
 ['patron','Demain, Saragosse.']],
 rep:[['On est prêts','Personne n’est jamais prêt. C’est ça qui est beau.'],['J’ai pas fait mon sac','Il te reste une nuit. Cours.']]}
];
T.forEach(t=>t.t=Date.parse(t.d+':00+01:00'));T.sort((a,b)=>a.t-b.t);T.forEach((t,i)=>t.no=i+1);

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
#tzScene .cad{position:absolute;left:0;right:0;top:calc(68px + env(safe-area-inset-top));bottom:calc(272px + env(safe-area-inset-bottom));overflow:hidden;background:#000}
#tzScene .im{position:absolute;inset:-4%;background:50% 12%/cover no-repeat;opacity:0;transition:opacity .12s}
#tzScene .im.on{opacity:1}#tzScene .did .im{filter:brightness(.55) saturate(.7)}
#tzScene .vo{position:absolute;inset:0;background:radial-gradient(#0000 55%,#000b),linear-gradient(#0000 70%,#000a)}
#tzScene canvas{opacity:.07;mix-blend-mode:screen}#tzScene.fort canvas{opacity:.7;mix-blend-mode:normal}
#tzScene .ef{position:absolute;inset:0;pointer-events:none;opacity:0;background:#000}#tzScene.fort .ef{opacity:.6}
#tzScene .ti{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:8px;padding:0 24px;text-align:center;background:#05030899}
#tzScene .ti[hidden]{display:none}#tzScene .ti b{font:400 clamp(40px,12.5vw,72px)/.95 "Bebas Neue",Impact,sans-serif;letter-spacing:1px;text-wrap:balance}
#tzScene .ti span{font:700 15px/1.35 Inter,system-ui;color:var(--q)}#tzScene .ti small{font:500 16px/1.35 Inter,system-ui;color:#fff}
#tzScene .ti i{width:132px;height:132px;border:3px solid #fff;border-radius:50%;display:grid;place-items:center;font:400 88px/1 "Bebas Neue",Impact,sans-serif}
.pl-patron{animation:tzMonte 7s ease-out both}.pl-tecnico{animation:tzZoom 2.6s ease-in both}.pl-debilo{animation:tzFlotte 5s ease-in-out infinite alternate}.pl-policia{transform:scale(1)}
.pl-roger{animation:tzGlisse 9s ease-out both}.pl-fumadora{animation:tzLent 11s linear both}.pl-toro{animation:tzFace 6s linear both}.pl-large{animation:tzPano 9s ease-in-out both}
.pl-cri{animation:tzCri .16s linear 5,tzZoom 2.2s .8s ease-out both}
@keyframes tzMonte{from{transform:scale(1.04) translateY(3%)}to{transform:scale(1.16)}}
@keyframes tzZoom{from{transform:scale(1.02)}to{transform:scale(1.2)}}
@keyframes tzFlotte{from{transform:scale(1.1) rotate(-1.6deg) translateX(-2%)}to{transform:scale(1.14) rotate(1.8deg) translateX(2%)}}
@keyframes tzGlisse{from{transform:scale(1.1) translateX(-3%)}to{transform:scale(1.1) translateX(3%)}}
@keyframes tzLent{from{transform:scale(1)}to{transform:scale(1.22)}}
@keyframes tzFace{from{transform:scale(1.12)}to{transform:scale(1.28)}}
@keyframes tzPano{from{transform:scale(1.25) translateX(8%)}to{transform:scale(1.25) translateX(-8%)}}
@keyframes tzCri{0%,100%{transform:scale(1.2) translate(0)}25%{transform:scale(1.22) translate(-6px,4px)}75%{transform:scale(1.22) translate(6px,-4px)}}
#tzScene .ht{position:absolute;top:calc(16px + env(safe-area-inset-top));left:18px;right:8px;display:flex;align-items:center;justify-content:space-between;font:800 14px ui-monospace,Menlo,monospace;color:var(--q);text-shadow:0 1px 4px #000}
#tzScene .ht button{min-width:48px;min-height:48px;border:0;background:none;color:#fff;font-size:20px}
#tzScene .bas{position:absolute;left:0;right:0;bottom:0;height:calc(272px + env(safe-area-inset-bottom));overflow:auto;box-sizing:border-box;padding:14px 20px calc(12px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:10px;text-align:center}
#tzScene .tx{margin:auto 0;max-width:460px;font:600 22px/1.32 Inter,system-ui;white-space:pre-line;text-wrap:balance}
#tzScene .tx.tp{font-size:19px}#tzScene .tx.cri{font-weight:800}
#tzScene .tx small{display:block;margin-top:10px;font:500 17px/1.35 Inter,system-ui;color:#ffe08a}
#tzScene .tx.did{font:italic 400 20px/1.4 Georgia,"Times New Roman",serif;color:#f3e3bd}
#tzScene .bs{display:flex;flex-direction:column;gap:12px;width:100%;max-width:340px}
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
@media (max-height:700px){#tzScene .cad{bottom:calc(248px + env(safe-area-inset-bottom))}#tzScene .bas{height:calc(248px + env(safe-area-inset-bottom));padding-top:8px;gap:6px}#tzScene .tx{font-size:19px}#tzScene .tx.tp,#tzScene .tx.did{font-size:17px}#tzScene .bs{gap:6px}#tzScene .bs button{min-height:48px}}
@media (prefers-reduced-motion:reduce){#tzScene.fort canvas{opacity:.3}#tzScene.fort .ef{opacity:0!important}#tzScene .im{animation:none!important}#tzAppel{transition:none}}`;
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
async function preparer(t){if(muet())return;for(const p of t.pas.filter(p=>p[0]!=='*').slice(0,3))await son(p[0],p[1])}
/* ---- Bruitages : fabriqués par le téléphone, aucun fichier à charger ---- */
let ax=null,sortie=null;
function ouvrirBruits(){try{ax=ax||new(window.AudioContext||window.webkitAudioContext)();ax.resume();taire();sortie=ax.createGain();sortie.gain.value=.5;sortie.connect(ax.destination)}catch(e){ax=null}}
function taire(){try{if(sortie){sortie.disconnect();sortie=null}}catch(e){}}
function note(t,f,duree,vol,forme,f2){
  const o=ax.createOscillator(),g=ax.createGain(),a=ax.currentTime+t;o.type=forme||'sine';o.frequency.setValueAtTime(f,a);if(f2)o.frequency.exponentialRampToValueAtTime(f2,a+duree);
  g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(vol,a+.012);g.gain.exponentialRampToValueAtTime(.0001,a+duree);o.connect(g);g.connect(sortie);o.start(a);o.stop(a+duree+.05);
}
let grain=null;
function souffle(t,duree,vol,f,q,f2,type){
  if(!grain){grain=ax.createBuffer(1,ax.sampleRate*2,ax.sampleRate);const d=grain.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const s=ax.createBufferSource(),b=ax.createBiquadFilter(),g=ax.createGain(),a=ax.currentTime+t;s.buffer=grain;s.loop=true;b.type=type||'bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,a);if(f2)b.frequency.linearRampToValueAtTime(f2,a+duree);
  g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(vol,a+duree*.25);g.gain.linearRampToValueAtTime(.0001,a+duree);s.connect(b);b.connect(g);g.connect(sortie);s.start(a);s.stop(a+duree+.05);
}
const rebond=(t,v=.9)=>{note(t,230,.12,v,'sine',90);souffle(t,.04,v*.5,1400,1)};
/* Chaque bruitage rend sa durée en millisecondes. */
const BRUITS={
  silence:()=>1500,
  boum(){note(0,70,1.5,1,'sine',32);souffle(0,.5,.35,180,.7);return 1500},
  clic(){souffle(0,.03,.9,3200,2);note(0,1500,.04,.25,'square');return 100},
  poc(){[0,.62,1.24].forEach(t=>rebond(t));return 1900},
  /* Vingt-cinq rebonds, pas un de moins : ellipse par accélération. */
  poc25(){let t=0,pas=.42;for(let i=0;i<25;i++){rebond(t,.7);t+=pas;pas=i<18?Math.max(.085,pas*.88):pas*1.32}return t*1000+200},
  talon(){[0,.55,1.1,1.65].forEach(t=>{note(t,1900,.05,.5,'triangle',700);note(t+.1,900,.05,.25,'triangle',400)});BRUITS.guitare(1.5);return 3600},
  guitare(d=0){[164.8,174.6,207.7,220,207.7,174.6,164.8].forEach((f,i)=>{note(d+i*.24,f*2,.9,.32,'triangle');note(d+i*.24,f*4,.35,.08,'sawtooth')});return 2500},
  mate(){souffle(0,1.3,.8,700,5,2300);for(let i=0;i<9;i++)souffle(.75+i*.07,.05,.7,1300+i*110,4);return 1700},
  piano(){[523.3,659.3,784,1046.5].forEach((f,i)=>{note(i*.26,f,1.6,.35);note(i*.26,f*2,.8,.07)});return 2300},
  papier(){for(let i=0;i<11;i++)souffle(i*.09+Math.random()*.04,.06,.4+Math.random()*.4,4200+Math.random()*2500,1.2);return 1200},
  fusee(){note(0,500,.9,.18,'sine',1900);souffle(1,1.5,.8,500,.6,120);note(1,95,.7,.7,'sine',40);return 2500},
  verre(){[2100,3150,4400].forEach((f,i)=>note(i*.02,f,.6,.25));note(0,320,.07,.6,'triangle');return 700},
  pschit(){souffle(0,1.8,.9,5200,.5,2600,'highpass');return 1900},
  scooter(){[[0,75,190],[.7,120,240],[1.4,150,95]].forEach(([t,a,b])=>{note(t,a,.75,.3,'sawtooth',b);note(t,a*1.02,.75,.2,'square',b)});return 2200},
  notif(){note(0,880,.18,.5);note(.16,1318,.35,.5);return 700},
  machine(){for(let i=0;i<6;i++)souffle(i*.42,.4,.6,260+90*(i%2),1.4);note(0,55,2.5,.4,'triangle');return 2600},
  stade(){souffle(0,2.8,.9,900,.5,1500);souffle(.2,2.4,.6,500,.7,800);return 2600},
  photo(){souffle(0,.05,.9,3000,1);souffle(.11,.07,.7,1900,1);return 500},
  telephone(){for(const t of [0,1.5])for(let i=0;i<14;i++)note(t+i*.06,i%2?1250:1000,.07,.4,'square');return 2700},
  moteur(){note(0,42,1.1,.5,'sawtooth',95);note(1,95,1.6,.4,'sawtooth',62);souffle(0,2.4,.3,200,.8);return 2600}
};
function bruiter(x){if(!ax||!sortie)return 0;try{return BRUITS[x]()}catch(e){return 0}}
const VIDE='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

/* ---- La scène ---- */
let scene=null;
function jouer(t,apercu){
  if(scene)scene.fermer();
  try{window.EVG_VOIX&&EVG_VOIX.couper();window.stopAllBoardSounds&&stopAllBoardSounds()}catch(e){}
  oter();
  const q=tete(t),d=el('dialog');d.id='tzScene';d.style.setProperty('--q',q.c);d.setAttribute('aria-label','Épisode '+t.no+' : '+t.titre);
  const cad=el('div','cad'),im=el('div','im'),ef=el('div','ef'),ti=el('div','ti'),cv=el('canvas'),ht=el('div','ht'),bas=el('div','bas'),tx=el('p','tx'),bs=el('div','bs'),nom=el('span',null,'● LIGNE BROUILLÉE');
  ti.hidden=true;cad.append(im,el('div','vo'),ti,ef,cv);
  tx.setAttribute('aria-live','polite');
  const x=btn('','✕',()=>fermer());x.setAttribute('aria-label','Raccrocher');ht.append(nom,x);bas.append(tx,bs);d.append(cad,ht,bas);
  document.body.appendChild(d);friture(cv,true);
  const au=new Audio();au.__voix=1;let tour=0,h=0,flash=0,enCours=false;
  const fermer=()=>{tour++;clearTimeout(h);clearTimeout(flash);au.pause();taire();document.removeEventListener('visibilitychange',cache);scene=null;d.close();d.remove()};
  /* Téléphone verrouillé ou autre appli : la voix se tait et la scène passe directement à la fin. */
  const cache=()=>{if(document.hidden&&enCours){tour++;clearTimeout(h);au.pause();taire();chute()}};
  document.addEventListener('visibilitychange',cache);
  d.addEventListener('cancel',e=>{e.preventDefault();fermer()});
  scene={fermer};
  const brouille=()=>{d.classList.add('fort');clearTimeout(flash);flash=setTimeout(()=>d.classList.remove('fort'),220)};
  const propre=s=>s.replace(/ ([!?:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');
  const dire=(s,c)=>{tx.textContent=propre(s);tx.className='tx'+(c?' '+c:'')+(s.length>84?' tp':'')};
  /* Un plan : le personnage, avec le mouvement de caméra qui lui appartient. */
  const visage=(k,cri)=>{const p=QUI[k];im.className='im';im.style.backgroundImage=p?'url('+(p.i2&&t.no%2?p.i2:p.i)+')':'';im.style.backgroundPositionX=p&&p.x||'';void im.offsetWidth;if(p)im.className='im on '+(cri?'pl-cri':'pl-'+k)};
  const carton=(...l)=>{ti.hidden=!l.length;ti.replaceChildren(...l)};
  const boutons=(...l)=>bs.replaceChildren(...l);
  const attendre=ms=>new Promise(r=>{h=setTimeout(r,ms)});
  function parler(url){return new Promise(r=>{au.onended=()=>r(true);au.onerror=()=>r(false);au.onpause=()=>{if(!au.ended)r(false)};au.src=url;au.play().catch(()=>r(false))})}
  async function lancer(){
    const n=++tour;au.onended=au.onerror=au.onpause=null;voir(t.id);enCours=true;
    const voix=!muet();if(voix){au.src=VIDE;au.play().catch(()=>{});ouvrirBruits()}
    const bruit=x=>voix?bruiter(x):0,parlees=t.pas.filter(p=>p[0]!=='*');
    nom.textContent='● ÉPISODE '+t.no+' / '+T.length;nom.style.color='';boutons(btn('li2','Passer',()=>{tour++;clearTimeout(h);au.pause();taire();chute()}));
    /* Amorce de pellicule puis carton-titre : le temps de préparer les premières voix. */
    if(voix)preparer(t);dire('');visage();
    for(const c of CALME?[]:['3','2','1']){carton(el('i',null,c));brouille();bruit('clic');await attendre(620);if(n!==tour)return}
    visage('large');carton(el('span',null,'Épisode '+t.no),el('b',null,t.titre),el('small',null,t.lieu));bruit('boum');await attendre(2600);if(n!==tour)return;
    if(voix)await Promise.race([son(parlees[0][0],parlees[0][1]),attendre(8000)]);
    if(n!==tour)return;carton();
    for(const [i,p] of t.pas.entries()){
      const suite=t.pas.slice(i+1).filter(x=>x[0]!=='*').slice(0,3);if(voix)suite.forEach(x=>son(x[0],x[1]));
      if(p[0]==='*'){
        /* Gag muet : on lit, on regarde, personne ne parle. */
        cad.classList.add('did');nom.textContent='';dire(p[1],'did');visage(p[3]);
        await attendre(Math.max(1900,p[1].length*52,bruit(p[2])+250));if(n!==tour)return;continue;
      }
      const [v,dit]=p,ecrit=p[2]||dit,trad=p[3]||'';
      /* Une phrase pas prête en 4 s passe en texte seul : la scène ne se bloque jamais. */
      const url=voix?await Promise.race([son(v,dit),attendre(4000)]):null;if(n!==tour)return;
      const cri=/[A-ZÀ-Ý]{3,} [A-ZÀ-Ý ’,]{3,}/.test(ecrit);
      cad.classList.remove('did');nom.textContent='● '+QUI[v].n.toUpperCase();nom.style.color=QUI[v].c;dire(ecrit,cri?'cri':'');if(trad)tx.append(el('small',null,propre(trad)));visage(v,cri);
      const ok=url&&await parler(url);if(n!==tour)return;
      const apres=t.pas[i+1];await attendre(ok?(apres&&apres[0]==='*'?420:180):Math.max(1900,(ecrit.length+trad.length)*58));if(n!==tour)return;
    }
    if(n===tour)chute();
  }
  function chute(){
    enCours=false;cad.classList.remove('did');carton();nom.textContent='● ÉPISODE '+t.no+' / '+T.length;nom.style.color='';
    brouille();visage(TETE[t.id]||t.id);dire(t.id==='tous'?'DEMAIN,\nSARAGOSSE.':t.f);
    boutons(...t.rep.map(([r,s])=>btn('go',r,()=>{
      brouille();dire(s);
      const suiv=T[T.indexOf(t)+1],bout=[btn('go','Raccrocher',fermer),btn('li2','Réécouter',lancer)];
      if(suiv&&!apercu&&suiv.t>now())bout.push(el('small',null,'Prochain épisode le '+date(suiv)+'.'));
      if(t.id==='tous'){const e=el('div','eq');['cyprien','theo','clement','charles','axel','yohann','maxime','antoine','nicolas','romain','valentin'].forEach(k=>{const i=el('img');i.src='assets/mw-n-'+k+'.png';i.alt=k;e.append(i)});bout.unshift(e)}
      boutons(...bout)})));
  }
  brouille();dire(t.a);boutons(btn('go',t.b,lancer),btn('li2','Plus tard',fermer));
  d.showModal();preparer(t);new Set([...t.pas.map(p=>p[0]==='*'?p[3]:p[0]),'large']).forEach(k=>{const p=QUI[k];if(p)new Image().src=p.i2&&t.no%2?p.i2:p.i});
}

/* ---- Bandeau d'appel ---- */
let bandeau=null,minuterie=0;
function oter(){clearTimeout(minuterie);if(bandeau){const b=bandeau;bandeau=null;b.classList.add('off');setTimeout(()=>b.remove(),350)}}
function due(){if(!permis()||now()>=FIN)return null;const t=T.filter(x=>x.t<=now()).pop();return t&&!vus().includes(t.id)?t:null}
/* Trois lancements au plus par teaser : après, il attend dans le menu. */
function relances(){try{return JSON.parse(ls.g(RELANCES))||{}}catch(e){return {}}}
const libre=()=>window.__introDone===true&&!document.hidden&&!document.querySelector('dialog[open],#whoModal,#obModal,#evgTeaserVid,#alModal,#b57,#bb71,#t55.on,#sr61,#voixBulle.on')&&!document.body.matches('.teaser-active,.f-driving');
function appeler(t){
  const q=tete(t),b=el('div'),a=el('div','av'),c=el('canvas'),s=el('span');
  {const i=el('img');i.src=q.i;i.alt='';a.append(i)}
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
  const d=el('dialog');d.id='tzListe';d.setAttribute('aria-label','Le feuilleton');
  const chef=/^cyprien/i.test(moi()),en=el('div','en'),gr=el('div','gr'),fin=()=>{d.close();d.remove()};
  const x=btn('','✕',fin);x.setAttribute('aria-label','Fermer');en.append(el('h2',null,'Le feuilleton'),x);
  T.forEach(t=>{
    const q=tete(t),ouvert=t.t<=now(),b=btn(ouvert?'':'lk','',()=>jouer(t,!ouvert)),s=el('span');
    if(ouvert||chef){const i=el('img');i.src=q.i;i.alt='';if(q.x)i.style.objectPosition=q.x+' 10%';b.append(i)}
    if(!ouvert){const c=el('canvas');b.append(c);friture(c,false);b.disabled=!chef}
    s.append(el('b',null,ouvert||chef?t.no+'. '+t.titre:'Ligne brouillée'),ouvert?(vus().includes(t.id)?'Revoir':'Nouveau'):'Le '+date(t)+(chef?' · aperçu':''));
    b.append(s);gr.append(b)});
  d.append(en,el('p',null,chef?'Toi seul peux ouvrir les épisodes à venir. Les autres attendent la date.':'Un nouvel épisode arrive de temps en temps, jusqu’à la veille du départ. Pas un mot à Thomas.'),gr);
  d.addEventListener('close',()=>d.remove());document.body.appendChild(d);d.showModal();
}
window.evgTeasers={ouvrir,jouer:id=>{const t=T.find(x=>x.id===id);if(t&&permis())jouer(t)},liste:T};
document.documentElement.classList.toggle('tz-non',!permis());
document.addEventListener('click',()=>document.documentElement.classList.toggle('tz-non',!permis()),true);
guetter();
})();
