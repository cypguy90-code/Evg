/* Teasers (V132 : quinze épisodes de cinéma burlesque, les sept personnages avec leur propre voix), programmés jusqu'à la veille de l'EVG.
   Jamais plein écran d'office : un bandeau « appel entrant », et la scène démarre au toucher (l'iPhone exige ce toucher pour la voix).
   Un seul bandeau, pour la plus récente non vue. Le profil Thomas ne voit rien. Rien n'est écrit dans Firebase. */
/* V151 : le Narrateur entre dans le feuilleton ; Paris et les caviars, « il court pas », El Policía ne voit qu'Antonella, silences plus longs (Cyprien, 24/12). */
(()=>{
const VUS='evg_teasers_vus',RELANCES='evg_teasers_relances',FIN=Date.parse('2027-02-26T00:00:00+01:00');
const P='assets/pj-',V='-bd-v126.webp';
const QUI={
 patron:{n:'El Patrón',c:'#f5b942',i:P+'patron-bd-v142.webp'},tecnico:{n:'El Técnico',c:'#16c172',i:P+'tecnico'+V,x:'50%'},debilo:{n:'El Débilo',c:'#c08bff',i:P+'debilo'+V},
 policia:{n:'El Policía',c:'#58a6ff',i:P+'policia-bd-v139.webp'},roger:{n:'Señor Roger',c:'#7be08a',i:P+'roger-bd-v142.webp'},fumadora:{n:'La Fumadora',c:'#ff5c9f',i:P+'fumadora-bd-v142.webp'},toro:{n:'El Toro',c:'#ff7a4d',i:P+'toro-bd-v144.webp'},
 narrateur:{n:'Le Narrateur',c:'#e8dcc0'}, /* voix off : jamais de visage, il parle sur l'image en cours ou sur le plan donné en 5e */
 thomas:{n:'Thomas',c:'#fff',i:'assets/thomas-cadre-v143.webp'},
 large:{n:'Toute la troupe',c:'#ffd166',i:'assets/cine-groupe-v144.webp'}
};
/* Tête d'affiche des épisodes qui ne portent pas le nom d'un personnage. */
const TETE={noel:'toro',reveillon:'roger',charles:'debilo',clement:'fumadora',biz:'patron',match:'policia',alerte:'tecnico',tous:'large'},tete=t=>QUI[TETE[t.id]||t.id];
/* pas : [voix, ce qu'elle dit, texte affiché s'il diffère (cris en capitales), traduction française (El Toro parle anglais, El Policía espagnol)] ou ['*', didascalie jamais prononcée, bruitage, plan, durée minimale en ms]. rep : [réponse, chute]. Dépôt public : ne rien écrire ici qui dévoile une surprise. */
const T=[
{id:'patron',d:'2026-12-22T18:00',titre:'Le transfert',lieu:'Salle de presse du cartel. Midi.',a:'CONFÉRENCE DE PRESSE.\nAucune question ne sera écoutée.',b:'Prendre un micro',f:'LE CONTRAT EST SIGNÉ.\nIl manque juste Thomas.',pas:[
 ['narrateur','Midi. Une salle de presse. Quarante micros, aucun journaliste… Il a tout installé lui-même. Je préfère le dire tout de suite.','','','patron'],
 ['patron','Écoute… Thomas quitte le célibat. Libre de tout contrat, mais pas de tout soupçon.'],
 ['patron','Dernier match : le vingt-six février, à Saragosse. Un match à élimination directe. Surtout pour le foie.'],
 ['tecnico','Une question ! Est-ce que la mariée vient pour jouer… Ou pour soulever la coupe ?!','Une question ! Est-ce que la mariée vient pour jouer… OU POUR SOULEVER LA COUPE ?!'],
 ['patron','Moi tu me parles pas de coupe. Même chez le coiffeur.'],
 ['*','Son œil droit tressaute. Le cigare aussi.','silence','patron'],
 ['debilo','Et elle a quel âge, la mariée ?'],
 ['patron','Moi, tu me parles pas d’âge.'],
 ['debilo','Moi j’ai une question : c’est qui, Sara Gosse ? C’est la mariée ?'],
 ['patron','La mariée s’appelle Ambre.'],
 ['debilo','Wesh ! Et Sara, elle le sait ?'],
 ['debilo','Attends… Thomas, il a des gosses avec Sara ?!'],
 ['patron','Thomas n’a pas de gosse. Saragosse, c’est une ville.'],
 ['debilo','Elle a fait toute une ville ?!'],
 ['toro','I have a statement. I also get married. Faster.','','J’ai une déclaration. Moi aussi, je me marie. Plus vite.'],
 ['roger','Toutes mes félicitations. Et l’heureuse élue… vous l’avez prévenue ?'],
 ['*','Des talons, au fond de la salle. Les quarante micros se redressent.','talon','fumadora'],
 ['fumadora','Continuez, cariño. J’adore les hommes qui parlent longtemps… avant de ne rien faire.'],
 ['patron','Nous… Le projet… est… dur. À expliquer.'],
 ['policia','Bueno… Yo venía por los canapés. En París se comía mejor. Se marcaba menos.','','Bon… Moi, je venais pour les petits-fours. À Paris, on mangeait mieux. On marquait moins.'],
 ['patron','Un seul mot à Thomas, et c’est le banc. Pas content ? Triplé de bancs.']],
 rep:[['Il est au courant ?','Le joueur l’apprendra par la presse. Le 26 février.'],['Bravo, Patrón','Merci. Question suivante.']]},
{id:'noel',d:'2026-12-24T18:00',titre:'La crèche',lieu:'Grange du cartel. 24 décembre.',a:'SPECTACLE VIVANT.\nVivant, c’est vite dit.',b:'Pousser la porte',f:'RIDEAU.\nLe bœuf refuse de saluer.',pas:[
 ['narrateur','La nuit de Noël. Une étable. Sept rôles… et trois volontaires pour jouer l’étoile. On n’est pas sortis de la paille.','','','large'],
 ['patron','Je serai Joseph. Il n’a rien demandé, il n’a rien fait, et on parle encore de lui. Quel service communication.'],
 ['toro','I am the star. Obviously.','','Je suis l’étoile. C’est évident.'],
 ['roger','L’étoile montre le chemin et se tait. Vous préférez peut-être l’âne ?'],
 ['debilo','Moi j’fais le bœuf ! J’ai appris mon texte : meuh. Et là, j’le rappe !'],
 ['*','Il pose un beat. Un vrai mouton s’en va.','beat','debilo'],
 ['debilo','Meuh meuh meuh, dans la paille y a des… œufs, j’suis un bœuf… malheureux, j’ai mangé… mes deux… pneus !'],
 ['tecnico','Le bœuf a craqué ! Il est parti tout seul ! Personne n’est allé le chercher !','LE BŒUF A CRAQUÉ ! IL EST PARTI TOUT SEUL ! PERSONNE N’EST ALLÉ LE CHERCHER !'],
 ['fumadora','Et moi, je fais la Vierge.'],
 ['*','Un très long silence. L’auréole prend feu.','silence','fumadora',4200],
 ['fumadora','Quoi ? C’est un rôle de composition.'],
 ['policia','Bueno… ¿Oro ? Tengo ocho pelotas así. Traban la puerta. Él todavía espera a los reyes magos.','','Bon… De l’or ? J’ai huit ballons comme ça. Ils calent la porte. Lui, il attend encore les rois mages.'],
 ['patron','Pas content ? Triplé de rois mages.'],
 ['roger','Et dans le berceau ? Qui avons-nous mis ?'],
 ['*','Dans le berceau : une photo de Thomas. Avec un petit bandeau.','notif','thomas'],
 ['debilo','Attends… C’est lui, le gosse à Sara ?!'],
 ['patron','C’est Thomas. Il n’a pas de gosse. Et Saragosse, c’est une ville.'],
 ['debilo','Bah alors, c’est qui la mère ?!'],
 ['narrateur','Non. Non. Non. … Bon. Continuez.','','',''],
 ['*','Tout le monde se penche sur le berceau. Quatre secondes. Personne ne trouve de blague.','silence','large',4600],
 ['debilo','Yo, yo ! Il est né, le divin… radin ! Sonnez hautbois, résonnez… tondeuse ! Joyeux Noël, frère !']],
 rep:[['Magnifique','El Técnico pleure encore. Dans la paille.'],['Qui a eu l’idée ?','Une réflexion globale. Personne n’assume.']]},
{id:'reveillon',d:'2026-12-31T18:00',titre:'Le gui',lieu:'Un salon. 23 h 58.',a:'MINUIT MOINS DEUX.\nQuelqu’un a accroché du gui.',b:'Ne pas lever la tête',f:'BONNE ANNÉE.\nLe gui est en garde à vue.',pas:[
 ['*','Une branche de gui. La Fumadora est dessous. Quatre hommes regardent ailleurs. Très mal. El Policía, lui, regarde l’heure.','guitare','fumadora'],
 ['fumadora','À minuit, je suis sous le gui, caballeros. Je n’ai pas froid aux yeux. Ni ailleurs.'],
 ['patron','Écoute… La bise a changé. Avant, c’était deux joues. Aujourd’hui, c’est une prise de risque.'],
 ['toro','I will be first. I am always first. One. Two. Three…','','Je serai le premier. Je suis toujours le premier. Un. Deux. Trois…'],
 ['fumadora','Vingt-cinq rebonds avant un baiser ? Mi amor… à vingt-cinq, moi, je dors.'],
 ['tecnico','Il s’avance… il se recoiffe… il transpire… C’est moi ! C’est moi qui transpire ! Remplacez-moi !','Il s’avance… il se recoiffe… il transpire… C’EST MOI ! C’EST MOI QUI TRANSPIRE ! REMPLACEZ-MOI !'],
 ['debilo','Moi j’embrasse tout le monde ! Yo, yo ! Bonne année, bonne santé, j’ai mis l’réveil dans l’… escabeau ! Viens là qu’j’te fasse un bisou… de… poulet !'],
 ['*','El Débilo embrasse El Patrón. Sur le cigare.','pschit','patron'],
 ['patron','On n’en parlera plus jamais. C’est dans le contrat.'],
 ['policia','Perdón, señora. Me tapa el teléfono. En Vice City todavía es de día. Me espera Antonella.','','Pardon, madame. Vous me cachez le téléphone. À Vice City, il fait encore jour. Antonella m’attend.'],
 ['roger','Pardonnez-moi, madame. Puis-je vous proposer… un manteau ?'],
 ['fumadora','Enfin un homme qui sait que ça commence par les épaules.'],
 ['*','Minuit. Tout le monde s’est avancé. Elle est déjà partie.','fusee','noir'],
 ['*','Sous le gui, il ne reste qu’El Toro. Les yeux fermés. La bouche en avant.','silence','toro',4200],
 ['toro','Twenty-four… Twenty-five… Hello ?','','Vingt-quatre… Vingt-cinq… Il y a quelqu’un ?'],
 ['narrateur','Il a attendu jusqu’à deux heures. … On lui a laissé la lumière.','','','']],
 rep:[['Et mon bisou ?','El Débilo arrive. Cours.'],['Bonne année','À toi aussi. Bois de l’eau.']]},
{id:'tecnico',d:'2027-01-08T18:00',titre:'Le direct',lieu:'Chambre de Thomas. 3 h 12.',a:'EN DIRECT.\nIl ne se passe strictement rien.',b:'Mettre le son',f:'FIN DU DIRECT.\nThomas n’a rien entendu.',pas:[
 ['narrateur','Trois heures douze. Un homme dort. Un autre le commente, dans une brosse à dents. … Je travaille avec ces gens-là.','','','thomas'],
 ['tecnico','Mesdames, messieurs… silence absolu… il est sur le côté gauche… son bon côté…'],
 ['patron','Écoute… Il dort. On rentre.'],
 ['tecnico','Attention… il bouge un orteil… Il se retourne ! Toute la couette ! Il a mis la couette dans le vent !','Attention… il bouge un orteil… IL SE RETOURNE ! TOUTE LA COUETTE ! IL A MIS LA COUETTE DANS LE VENT !'],
 ['patron','Moins fort. C’est une mission secrète, pas une finale.'],
 ['tecnico','Tu as dit finale, Patrón ? Tu as dit finale ?!','Tu as dit finale, Patrón ? TU AS DIT FINALE ?!'],
 ['patron','Bref. Parlons de la transition vers la boîte de nuit.'],
 ['toro','Eight hours of sleep ? I do it in three.','','Huit heures de sommeil ? Moi, je les dors en trois.'],
 ['fumadora','Chut… Il parle en dormant. Il dit un prénom.'],
 ['*','Tout le monde s’approche. Même la caméra.','boum','thomas'],
 ['tecnico','Il dit… Am… Am… Ambre ! Il marque en dormant ! Sortez les pyjamas ! Ah non, il l’a déjà !','Il dit… Am… Am… AMBRE ! IL MARQUE EN DORMANT ! SORTEZ LES PYJAMAS ! AH NON, IL L’A DÉJÀ !'],
 ['*','El Técnico baisse sa brosse à dents. Pour une fois, il regarde sans commenter.','silence','tecnico',4400],
 ['roger','Il a aussi dit Roger, il me semble. Deux fois. Je suis… très touché.','Il a aussi dit « Roger », il me semble. Deux fois. Je suis… très touché.'],
 ['debilo','Et moi ? Il a dit Débilo ?'],
 ['*','Thomas ronfle. Un seul coup. Très long.','moteur','debilo'],
 ['debilo','C’est mon blaze ! Il a fait mon scooter ! Yo, yo ! Il ronfle, il ronfle, comme un… artichaut ! J’pleure, frère !']],
 rep:[['Encore !','Demain, il se brosse les dents. Prolongations possibles.'],['C’est légal ?','El Policía a dit : « Bueno… »']]},
{id:'charles',d:'2027-01-14T19:00',titre:'La dégustation',lieu:'Cave du ministre Charles. 19 h.',a:'DÉGUSTATION À L’AVEUGLE.\nOn y voit déjà moins.',b:'Mettre le bandeau',f:'LE MINISTRE A TRANCHÉ.\nC’était du jus de pomme.',pas:[
 ['narrateur','Sept bandeaux. Sept verres. Charles sert. Il n’a rien dit depuis mardi. … C’est mon préféré.','','','noir'],
 ['patron','Je sens… du bois. De l’ambition. Et une légère fin de contrat.'],
 ['toro','I taste victory. With notes of me.','','Je goûte la victoire. Avec des notes de moi.'],
 ['tecnico','Il arrive en bouche… il élimine la langue… Il est seul face à la glotte… Au fond ! Le gosier n’a rien vu venir !','Il arrive en bouche… il élimine la langue… IL EST SEUL FACE À LA GLOTTE… AU FOND ! LE GOSIER N’A RIEN VU VENIR !'],
 ['debilo','Il a quel âge, l’vin ?'],
 ['patron','Moi, tu me parles pas d’âge.'],
 ['debilo','Moi j’sens rien. J’l’ai bu par la paille du policier.'],
 ['policia','Bueno… Con razón. Mi mate sabe a pies.','','Bon… Je comprends mieux. Mon maté a un goût de pieds.'],
 ['fumadora','Le mien est chaud, rond, il glisse… Oh, pardon. C’est la main d’El Patrón.'],
 ['*','El Patrón ne bouge plus. Il a cassé son verre.','verre','patron'],
 ['patron','C’est une… dégustation… intéressante.'],
 ['roger','Pour ma part, j’y trouve une grande honnêteté. Presque… une pomme.'],
 ['debilo','J’ai une rime pour l’alcool ! Yo, yo ! Quand j’picole, j’perds la… boussole, j’parle à une… casserole, elle s’appelle… Bernard !'],
 ['*','Charles pose la bouteille. Tout le monde lève son bandeau. Jus de pomme.','silence','large'],
 ['tecnico','Du jus de pomme ! Il nous a tous couchés avec un goûter d’anniversaire !','DU JUS DE POMME ! IL NOUS A TOUS COUCHÉS AVEC UN GOÛTER D’ANNIVERSAIRE !'],
 ['patron','Alors pourquoi je suis assis par terre ?'],
 ['policia','Charles… Usted es un genio. Entre dos chupitos, agua. Es la ley.','','Charles… Vous êtes un génie. Entre deux chupitos, de l’eau. C’est la loi.']],
 rep:[['Je le savais','Tu en as redemandé quatre fois.'],['Et l’eau ?','Un verre entre deux. Ordre du ministre.']]},
{id:'fumadora',d:'2027-01-18T19:00',titre:'La leçon de danse',lieu:'Un bar fermé. Une seule lampe.',a:'ELLE CHERCHE UN CAVALIER.\nIl fait déjà chaud.',b:'Entrer dans la danse',f:'LA MUSIQUE S’ARRÊTE.\nPas ton cœur.',pas:[
 ['narrateur','Un bar fermé. Une guitare. Une robe qui a l’air de savoir des choses… Bon. Quelqu’un pourrait ouvrir une fenêtre ?','','','fumadora'],
 ['fumadora','Thomas devra danser avec moi. Une fois. Alors j’essaie d’abord la marchandise.'],
 ['patron','Je me porte volontaire. Pour le collectif.'],
 ['fumadora','Ta main ici, Patrón. L’autre… Non. Ça, c’est ton cigare.'],
 ['*','Il l’a allumé à l’envers.','pschit','patron'],
 ['fumadora','Suivant. Toro, on dit que tu tiens cinq sets ?'],
 ['toro','I last five hours. No break. No water.','','Je tiens cinq heures. Sans pause. Sans boire.'],
 ['fumadora','Pobrecito… Et en face, elle dort depuis combien de temps ?'],
 ['tecnico','Oh, le tacle… il l’a pris… Les deux pieds décollés ! À hauteur d’orgueil !','Oh, le tacle… il l’a pris… LES DEUX PIEDS DÉCOLLÉS ! À HAUTEUR D’ORGUEIL !'],
 ['debilo','À moi ! Yo, yo ! Un pas à gauche, un pas à droite, j’ai mis mes… claquettes dans la… ratatouille !'],
 ['*','Un orteil a craqué. Personne ne sait à qui.','verre','debilo'],
 ['policia','Perdón, señora. Yo solo bailo con Antonella. En la cocina. Descalzos.','','Pardon, madame. Moi, je danse qu’avec Antonella. Dans la cuisine. Pieds nus.'],
 ['*','La Fumadora baisse sa cigarette. Elle est éteinte. Elle l’a toujours été.','silence','fumadora',4600],
 ['fumadora','Et toi, Roger ? Tu mènes, ou tu te laisses faire ?'],
 ['roger','Madame… Je préfère accompagner. On profite mieux de la vue.'],
 ['*','Personne n’avait jamais vu La Fumadora rougir.','piano','fumadora'],
 ['fumadora','Et Thomas… Il va danser en pensant à une autre. Ay… C’est la seule chose qui me donne vraiment chaud.']],
 rep:[['J’ai pas dansé','Je sais. Je t’ai regardé ne pas danser.'],['Il fait chaud, non ?','Non, cariño. C’est toi.']]},
{id:'clement',d:'2027-01-23T18:00',titre:'Le casting',lieu:'Studio de Clément. Lumière blanche.',a:'CASTING.\nOn cherche un Thomas.',b:'S’asseoir devant la caméra',f:'RÔLE ATTRIBUÉ.\nÀ un balai.',pas:[
 ['narrateur','Un studio. Une chaise vide. Une pancarte : qui jouera Thomas ? … J’avais proposé mon nom. On m’a dit qu’on ne me voyait pas dans le rôle.','','','large'],
 ['patron','Je suis Thomas. Je me marie. J’ai les mêmes statistiques, en mieux. Je cours un peu moins.'],
 ['*','Il a gardé le costume, le cigare et les gardes du corps.','silence','patron'],
 ['toro','I am Thomas. But I win at the end.','','Je suis Thomas. Mais à la fin, je gagne.'],
 ['roger','Pardonnez-moi… À la fin, il se marie.'],
 ['toro','With who ? Second place ?','','Avec qui ? La deuxième ?'],
 ['tecnico','Moi, je le joue de l’intérieur… Je suis Thomas… je vois Ambre… Mes genoux ont démissionné ! Coupez ! Non, ne coupez pas !','Moi, je le joue de l’intérieur… Je suis Thomas… je vois Ambre… MES GENOUX ONT DÉMISSIONNÉ ! COUPEZ ! NON, NE COUPEZ PAS !'],
 ['fumadora','Je peux faire Ambre ?'],
 ['*','Clément a fait tomber le téléphone. Puis lui-même.','verre','fumadora'],
 ['fumadora','Trop fort ? Je peux la faire… habillée en noir.'],
 ['debilo','Moi j’suis le meilleur Thomas ! J’dis : yo, yo, j’suis Thomas, j’aime le… chocolat, les… pyjamas, et ma tante… Monique !'],
 ['policia','Bueno… Cambié los nombres en los camarines. El Patrón hace de burro.','','Bon… J’ai changé les noms sur les loges. El Patrón joue l’âne.'],
 ['patron','Clément. Qui a le rôle ?'],
 ['*','Clément tourne l’écran. Il a choisi le balai. Avec un bandeau.','notif','noir'],
 ['roger','Il a une présence folle. Et il tient mieux debout que l’original après minuit.']],
 rep:[['Je veux le rôle','Sais-tu parler de BMX pendant quarante minutes ?'],['Pauvre Clément','Il a tout. Il a même les coulisses.']]},
{id:'debilo',d:'2027-01-28T19:00',titre:'Le tube',lieu:'Studio d’enregistrement. Un placard.',a:'MAQUETTE.\nTes oreilles ont été prévenues.',b:'Appuyer sur lecture',f:'DISQUE DE PLATINE.\nIl l’a peint lui-même.',pas:[
 ['*','Un placard à balais. Un micro. C’est une passoire.','clic','debilo'],
 ['debilo','Écoutez, la famille ! Le son du mariage ! J’l’ai écris en deux heures, et encore, y avait la sieste !'],
 ['*','Beat. Le placard tremble. Un balai tombe.','beat','debilo'],
 ['debilo','Thomas, t’es mon as, t’as la classe, comme une… tasse ! Tu t’maries, c’est joli, comme un… kebab… frites !'],
 ['*','Silence dans le placard. Même les balais se regardent.','silence','large',4200],
 ['patron','Le rap a changé. Avant, ça rimait.'],
 ['debilo','Merci, frère !'],
 ['tecnico','Comme une tasse ! Personne n’avait osé la tasse ! Il a ouvert son pied et le lave-vaisselle !','COMME UNE TASSE ! PERSONNE N’AVAIT OSÉ LA TASSE ! IL A OUVERT SON PIED ET LE LAVE-VAISSELLE !'],
 ['toro','I also sing. Number one in five countries. Nobody clapped. They were jealous.','','Moi aussi je chante. Numéro un dans cinq pays. Personne n’a applaudi. Ils étaient jaloux.'],
 ['roger','Peut-être attendaient-ils que ce soit fini. Par politesse.'],
 ['fumadora','Sur scène, mon petit, il te manque une danseuse. Une qui fait monter… le son.'],
 ['*','Tous les boutons de la console montent tout seuls.','guitare','fumadora'],
 ['policia','Bueno… Once tipos me marcaron. Ninguno me hizo tanto daño.','','Bon… Onze types m’ont marqué. Aucun m’a fait aussi mal.'],
 ['patron','Nous en presserons un seul exemplaire. Pour limiter les dégâts.'],
 ['debilo','Trop tard ! J’en ai vendu huit cents à la douane. Y m’en ont repris. Pour les interrogatoires.'],
 ['narrateur','Je tiens à préciser que je n’ai participé à cette chanson… d’aucune façon.','','','']],
 rep:[['C’est un tube','Oui. Bouché.'],['Plus jamais ça','Trop tard. Tu l’as dans la tête.']]},
{id:'biz',d:'2027-02-01T19:00',titre:'La bague',lieu:'Arrière-boutique du Débilo.',a:'ALLIANCES EN GROS.\nTrois pour le prix de quatre.',b:'Demander à voir',f:'ELLE EST COINCÉE.\nFélicitations.',pas:[
 ['narrateur','Une valise s’ouvre. Quatre cents alliances… et une sardine. Retenez bien la sardine. Elle ne sert à rien.','','','debilo'],
 ['debilo','Pour Thomas, y a l’or, y a l’argent, et y a le… métal. Celle-là, elle est tellement vraie qu’elle fait vert.'],
 ['policia','Bueno… ¿Esto es de oro ?','','Bon… C’est de l’or, ça ?'],
 ['debilo','C’est d’or-igine inconnue, monsieur.'],
 ['patron','Donne. Une alliance, ça se juge au doigt.'],
 ['*','Il la passe. Il la tourne. Il tire. Il tire encore.','silence','patron'],
 ['patron','Très intéressant. Elle a signé pour longtemps.'],
 ['tecnico','Elle ne sort plus ! La bague a fermé le jeu ! C’est un contrat à vie, mon ami !','ELLE NE SORT PLUS ! LA BAGUE A FERMÉ LE JEU ! C’EST UN CONTRAT À VIE, MON AMI !'],
 ['debilo','Attends… C’est moi qui te l’ai donnée. Du coup, on est mariés, frère ?'],
 ['*','El Patrón regarde El Débilo. El Débilo a déjà pris son nom.','boum','noir'],
 ['fumadora','Ay… Ils vont bien ensemble. L’un ne sait pas parler, l’autre ne sait pas se taire.'],
 ['toro','Congratulations. I give it two weeks.','','Félicitations. Je leur donne deux semaines.'],
 ['roger','J’ai un chocolat pour les grandes occasions. Il faudra le couper en deux.'],
 ['patron','Nous ne commenterons pas notre vie privée. Et la boîte de nuit, c’est toi qui conduis… chéri.'],
 ['*','El Patrón tire encore un peu sur la bague. Moins fort.','silence','patron',4400],
 ['debilo','Il a dit chéri ! C’est le J, c’est le S, j’ai trouvé ma… princesse !']],
 rep:[['Vive les mariés','El Débilo a pleuré. El Patrón aussi, mais autrement.'],['Du savon ?','Essayé. Maintenant il sent la lavande.']]},
{id:'policia',d:'2027-02-05T19:00',titre:'Le contrôle',lieu:'Une route d’Aragon. 14 h 30.',a:'POLICÍA.\nCoupez le moteur. Et la musique.',b:'Baisser la vitre',f:'VOUS POUVEZ CIRCULER.\nPas trop vite.',pas:[
 ['*','Une voiture. Un sifflet. Un homme très calme aspire son maté.','mate','policia'],
 ['policia','Bueno… Buenas tardes. ¿Van lejos ? Es para charlar un rato.','','Bon… Bonjour. Vous allez loin ? C’est pour causer un peu.'],
 ['patron','Nous sommes attendus.'],
 ['policia','Yo también te esperaba. En París. En el segundo palo.','','Moi aussi, je t’attendais. À Paris. Au deuxième poteau.'],
 ['patron','Je ne cours pas. Je me rends disponible.'],
 ['policia','Seis caviares te di. Tres adentro. Tres en la tribuna.','','Six caviars, je t’ai donnés. Trois au fond. Trois dans la tribune.'],
 ['patron','Ça fait deux triplés. Pas content ?'],
 ['debilo','Des triplés ?! … Avec Sara ?!'],
 ['policia','Abrí el maletero. Busco una copa. De orejas grandes.','','Ouvre le coffre. Je cherche une coupe. Avec de grandes oreilles.'],
 ['patron','Il y a de l’écho. Je n’entends plus que d’une oreille. La petite.'],
 ['debilo','Monsieur l’agent, le permis, Thomas y m’a permis ! Et l’assurance, bah regardez-moi : j’suis super sûr de moi !'],
 ['*','El Patrón se croit malin. Il fixe El Policía par-dessus ses lunettes.','silence','patron'],
 ['policia','Qué miras, bobo ? Tu regardes quoi, idiot ? Anda p’allá, passe ton chemin.'],
 ['*','Longue aspiration. Un vautour fait demi-tour.','mate','noir',4200],
 ['patron','Je… regardais le paysage. Il est derrière vous. Il est très bien coiffé.'],
 ['tecnico','Qué miras, bobo ! Le petit l’a laissé assis sur l’autoroute ! Avec le ticket de péage dans la bouche !','QUÉ MIRAS, BOBO ! LE PETIT L’A LAISSÉ ASSIS SUR L’AUTOROUTE ! AVEC LE TICKET DE PÉAGE DANS LA BOUCHE !'],
 ['patron','Stop. Toi tu me parles pas de la puce argentine.'],
 ['fumadora','Et moi, agent ? Vous ne me fouillez pas ? C’est dommage… Je n’ai rien à cacher. J’ai même un peu fait exprès.'],
 ['*','El Policía cherche d’où vient la voix. Il cherche poliment.','mate','policia',3600],
 ['policia','Perdón, señora. No la había visto. … Circulen. Y no me miren tanto. Me da vergüenza.','','Pardon, madame. Je vous avais pas vue. … Circulez. Et me regardez pas comme ça. Ça me gêne.'],
 ['narrateur','Il m’a regardé, moi aussi. … Je suis invisible. Il m’a regardé quand même.','','','']],
 rep:[['J’ai rien fait','C’est ce que disait le coffre.'],['Qué miras ?','Mauvaise idée. Il a posé son maté.']]},
{id:'match',d:'2027-02-08T19:00',titre:'La partie de Uno',lieu:'Table du cartel. Lumière basse.',a:'PARTIE CLANDESTINE.\nLa mise : la place à côté de Thomas.',b:'Tirer une carte',f:'UNO.\nPersonne ne l’a dit à temps.',pas:[
 ['narrateur','Sept joueurs. De la fumée. Une lampe qui grince… et un jeu autorisé à partir de sept ans. Ils n’ont pas l’âge.','','','large'],
 ['patron','Celui qui gagne monte à côté de Thomas. Celui qui perd monte à côté d’El Toro.'],
 ['*','Tout le monde joue soudain très sérieusement.','clic','toro'],
 ['toro','Do not worry. I never lose. The rules lose.','','Rassurez-vous. Je ne perds jamais. C’est le règlement qui perd.'],
 ['debilo','Plus quatre en Y ! Yo, yo ! Pioche, pioche, mon p’tit… mioche, y a un poisson dans ta… valise !'],
 ['patron','Pas content.'],
 ['tecnico','Aïe, aïe, aïe… il retrousse la manche… Il pose un ! Deux ! Trois plus quatre !','Aïe, aïe, aïe… il retrousse la manche… IL POSE UN ! DEUX ! TROIS PLUS QUATRE !'],
 ['patron','Triplé.'],
 ['policia','Bueno… Cambio de sentido.','','Bon… Changement de sens.'],
 ['*','Les douze cartes reviennent à El Patrón. Lentement. Une par une.','silence','patron'],
 ['tecnico','Il a retourné le sens du jeu avec le petit doigt ! Sur l’autre main, il tenait son maté !','IL A RETOURNÉ LE SENS DU JEU AVEC LE PETIT DOIGT ! SUR L’AUTRE MAIN, IL TENAIT SON MATÉ !'],
 ['fumadora','Moi, je n’ai plus rien, caballeros. Plus une carte. Et la partie commence à peine.'],
 ['toro','You… you have to say Uno !','','Il… il fallait dire Uno !'],
 ['fumadora','Uno… dos… tres… À combien tu t’évanouis, Toro ?'],
 ['*','El Toro est sous la table. Il compte encore.','verre','toro'],
 ['roger','Pardonnez-moi… Je crois que j’ai gagné. Il y a un petit moment. Je n’osais pas vous interrompre.']],
 rep:[['+4','Tu es quelqu’un de dangereux.'],['J’ai triché','El Policía le savait. Il regardait ton jeu.']]},
{id:'toro',d:'2027-02-12T19:00',titre:'La méditation',lieu:'Une salle blanche. 4 h 30 du matin.',a:'RESPIREZ.\nIl vous regarde respirer.',b:'Fermer les yeux',f:'SÉANCE TERMINÉE.\nIl a gagné à la relaxation.',pas:[
 ['narrateur','Quatre heures trente du matin. Sept tapis. Une bougie. Et lui, plus haut que les autres. … Je n’ai pas signé pour cet horaire.','','','toro'],
 ['toro','Close your eyes. Feel your weakness. Merci. Now look at mine : nothing.','','Fermez les yeux. Sentez votre faiblesse. Merci. Maintenant, regardez la mienne : rien.'],
 ['patron','Je visualise un objectif. Il est grand. Il brille. Il a deux… Bref. J’ai une crampe.'],
 ['toro','Today, we free Thomas from three poisons : the gluten, the fear… and Roger.','','Aujourd’hui, on libère Thomas de trois poisons : le gluten, la peur… et Roger.'],
 ['roger','Je peux attendre dehors, si cela aide.'],
 ['toro','No. Stay. I need someone to be better than.','','Non. Reste. J’ai besoin de quelqu’un à dépasser.'],
 ['debilo','Omm… Omm… Omm-elette ! Au fromage, dans l’garage, avec un… pélican… sauvage !'],
 ['tecnico','Le silence… le souffle… la bougie vacille… Elle s’éteint ! Elle ne supportait plus la pression !','Le silence… le souffle… la bougie vacille… ELLE S’ÉTEINT ! ELLE NE SUPPORTAIT PLUS LA PRESSION !'],
 ['fumadora','Inspire, Toro… Encore… Retiens… Voilà. Maintenant, imagine que je m’approche.'],
 ['*','El Toro devient rouge. Puis violet. Puis une couleur sans nom.','silence','toro'],
 ['toro','I am… very… calm.','','Je suis… très… calme.'],
 ['policia','Bueno… Yo medito antes del tiro libre. Dos segundos. Después, gol.','','Bon… Moi, je médite avant le coup franc. Deux secondes. Après, y a but.'],
 ['*','Il expire enfin. La bougie se rallume.','pschit','noir'],
 ['toro','New world record.','','Nouveau record du monde.'],
 ['roger','Félicitations. Thomas s’est endormi à la deuxième phrase. Il souriait.'],
 ['*','Ils sortent sur la pointe des pieds. El Toro reste. Il compte les tapis vides.','silence','toro',4800],
 ['toro','Six. … It is a good score.','','Six. … C’est un bon score.']],
 rep:[['Je suis zen','Il est plus zen que toi. Il l’a mesuré.'],['J’ai dormi','Tout le monde a dormi. C’était le meilleur moment.']]},
{id:'roger',d:'2027-02-19T19:00',titre:'La cravate',lieu:'Chez le tailleur. 11 h 00 min 00 s.',a:'LEÇON D’ÉLÉGANCE.\nPrière d’essuyer ses claquettes.',b:'Se tenir droit',f:'LA LEÇON EST FINIE.\nVotre nœud est très bien comme ça.',pas:[
 ['narrateur','Onze heures. Zéro minute. Zéro seconde. Señor Roger. … Pardon. Je baisse la voix.','','','roger'],
 ['roger','Une cravate, c’est comme un mariage. Si on serre trop fort, plus personne ne respire.'],
 ['patron','Moi, je les achète déjà nouées. Déjà photographiées. Déjà commentées.'],
 ['toro','My tie is tighter. Longer. And it won more.','','La mienne est plus serrée. Plus longue. Et elle a gagné plus.'],
 ['roger','Elle est dans votre soupe.'],
 ['*','Elle est dans sa soupe.','silence','toro'],
 ['tecnico','Oh la serviette blanche ! Le revers en soie sauvage ! Il l’a mouché avec sa propre cravate !','OH LA SERVIETTE BLANCHE ! LE REVERS EN SOIE SAUVAGE ! IL L’A MOUCHÉ AVEC SA PROPRE CRAVATE !'],
 ['debilo','Regarde Roger, j’ai fais un nœud ! J’l’ai fait autour de ma… queue… de… billard !'],
 ['roger','C’est un lacet. Et c’est votre pied. Mais l’intention est ravissante.'],
 ['fumadora','Moi, Roger, les cravates… je les préfère quand on les enlève.'],
 ['*','Le miroir s’est couvert de buée. Tout seul.','guitare','fumadora'],
 ['roger','Madame… Permettez que j’ouvre une fenêtre.'],
 ['policia','Bueno… ¿Y Thomas ? ¿Sabe hacerse el nudo ?','','Bon… Et Thomas ? Il sait faire son nœud ?'],
 ['roger','Pas du tout. Ambre le lui fera. Il baissera les yeux, elle sourira… et ce sera le plus beau moment de la journée.'],
 ['*','El Patrón regarde par la fenêtre. Il y a de la poussière. Dans les deux yeux.','silence','patron',4600],
 ['patron','C’est le tailleur. Il coupe des oignons.']],
 rep:[['Et le mien ?','Il a du caractère. Beaucoup.'],['Je mets des baskets','Volontiers. Mais propres.']]},
{id:'alerte',d:'2027-02-24T19:00',titre:'Le mauvais groupe',lieu:'Villa de Madrid. 19 h 02.',a:'MESSAGE ENVOYÉ.\nAu mauvais groupe.',b:'Regarder quand même',f:'THOMAS A LU.\nThomas a rien compris.',pas:[
 ['*','Un « ding ». Puis un silence de fin du monde.','notif','noir'],
 ['patron','Qui vient d’envoyer le plan complet… dans le groupe où il y a Thomas ?'],
 ['*','Tout le monde regarde El Débilo. El Débilo regarde El Débilo dans le miroir.','silence','debilo'],
 ['debilo','Bah… c’est pas moi, c’est mon pouce.'],
 ['tecnico','But contre son camp ! Du milieu du terrain ! Avec le pouce ! Il n’avait même pas d’élan !','BUT CONTRE SON CAMP ! DU MILIEU DU TERRAIN ! AVEC LE POUCE ! IL N’AVAIT MÊME PAS D’ÉLAN !'],
 ['patron','Personne ne panique. Nous allons racheter l’application.'],
 ['toro','Amateurs. I would have beaten the internet.','','Amateurs. Moi, j’aurais battu internet.'],
 ['fumadora','Je lui envoie une photo de moi. Il oubliera le plan. Et l’alphabet.'],
 ['roger','Ou bien… nous pourrions simplement écrire : Pardon, erreur.','Ou bien… nous pourrions simplement écrire : « Pardon, erreur ».'],
 ['*','Tout le monde trouve ça brutal.','silence','roger'],
 ['policia','Bueno… Está escribiendo.','','Bon… Il est en train d’écrire.'],
 ['narrateur','Trois petits points… Ils durent une saison entière. … Je n’aime pas ça. Je n’aime pas ça du tout.','','','thomas'],
 ['debilo','Il a répondu ! C’est quoi ce PowerPoint ? Encore l’anniversaire de Chantal ?','Il a répondu ! « C’est quoi ce PowerPoint ? Encore l’anniversaire de Chantal ? »'],
 ['patron','Qui est Chantal ?'],
 ['debilo','J’sais pas, mais j’ai mis : oui. Et j’ai mis : apporte des chips.'],
 ['patron','Le renseignement a changé. Il s’appelle Chantal.']],
 rep:[['Ouf','Ne dis plus jamais ouf. Ça porte malheur.'],['C’est qui, Chantal ?','Personne ne le sait. Même pas Chantal.']]},
{id:'tous',d:'2027-02-25T18:00',titre:'La veille',lieu:'Un parking. Deux voitures. Le soleil descend.',a:'DERNIÈRE SÉANCE.\nToute la troupe est là.',b:'Monter en voiture',f:'',pas:[
 ['narrateur','Deux voitures. Un soleil énorme. Sept ombres, au ralenti… Retenez bien cette image. Demain, ils seront ridicules.','','','large'],
 ['*','El Débilo aussi. Mais à côté. Il a perdu une claquette.','scooter','debilo'],
 ['patron','Écoute… Demain, c’est la finale. J’ai dit finale. Et je n’ai même pas tremblé.'],
 ['*','Sa main tremble. À son doigt, la bague est toujours coincée.','silence','patron'],
 ['debilo','T’inquiète, chéri. J’suis là.'],
 ['policia','Bueno… Mañana voy con ustedes. Dejé Vice City para arrestar al Patrón. Lo arresto el lunes.','','Bon… Demain, je viens avec vous. J’ai quitté Vice City pour arrêter El Patrón. Je l’arrêterai lundi.'],
 ['patron','Tu disais déjà ça à Paris.'],
 ['policia','En París te daba la pelota. Mañana te doy una mano.','','À Paris, je te donnais le ballon. Demain, je te donne un coup de main.'],
 ['*','El Patrón remet ses lunettes noires. Le soleil est déjà couché.','silence','patron',4400],
 ['tecnico','Le petit vient avec nous… Le petit vient avec nous ! Enterrez-moi ici ! Non, là, près du coffre !','Le petit vient avec nous… LE PETIT VIENT AVEC NOUS ! ENTERREZ-MOI ICI ! NON, LÀ, PRÈS DU COFFRE !'],
 ['toro','I will be the best guest. I will also be the best man. And the best car.','','Je serai le meilleur invité. Et le meilleur témoin. Et la meilleure voiture.'],
 ['fumadora','Thomas, ce soir, il dort contre elle. Demain, il danse avec moi. Et dimanche… il rentre en courant. C’est comme ça que je les aime.'],
 ['roger','J’ai repassé ma chemise. Il paraît qu’il attend de me rencontrer. Je n’ai pas dormi non plus.'],
 ['debilo','On la fait une dernière fois ? Tous ensemble ?'],
 ['*','Beat. Cette fois, personne ne l’arrête.','beat','large'],
 ['debilo','Thomas, t’es mon as, t’as la classe…'],
 ['patron','…comme une tasse.'],
 ['*','El Patrón a chanté. Il niera.','silence','patron'],
 ['patron','Carte d’identité. Chargeur. Et pas un mot à Thomas.'],
 ['debilo','Frère… Si ça commence demain… ça finit quand ?'],
 ['*','Sept ombres regardent leurs chaussures. Même El Toro ne compte plus.','silence','large',5600],
 ['patron','… On roulera doucement.'],
 ['*','Les phares s’allument. Un par un.','moteur','noir'],
 ['patron','Demain, Saragosse.']],
 rep:[['On est prêts','Non. Mais on y va.'],['J’ai pas fait mon sac','Il te reste une nuit. Cours.']]}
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
#tzAppel .av img{width:100%;height:100%;object-fit:cover;object-position:50% 8%;filter:grayscale(.6)}
#tzAppel .av canvas,#tzScene canvas,#tzListe canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none}
#tzAppel .av canvas{opacity:.45}
#tzAppel span{flex:1;min-width:0;font-size:14px;line-height:1.3}#tzAppel b{display:block;font-size:15px}
#tzAppel button{font:800 14px Inter,system-ui;min-height:44px;border:0;border-radius:12px;color:#140a20;background:var(--q);padding:0 14px}
#tzAppel button.x{background:none;color:#fff;min-width:44px;padding:0}
#tzScene,#tzListe{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;color:#fff;background:#050308;font-family:Inter,system-ui,sans-serif;box-sizing:border-box}
#tzScene{padding:0;overflow:hidden}#tzScene::backdrop,#tzListe::backdrop{background:#050308}
#tzScene .cad{position:absolute;left:0;right:0;top:0;bottom:calc(110px + env(safe-area-inset-bottom));overflow:hidden;background:#000}
#tzScene .im{position:absolute;inset:0;transform-origin:50% 12%;background:50% 3%/cover no-repeat;opacity:0;transition:opacity .12s}
#tzScene .im.on{opacity:1}#tzScene .did .im{filter:brightness(.55) saturate(.7)}
#tzScene .vo{position:absolute;inset:0;background:linear-gradient(#050308b3,#0000 14%,#0000 48%,#050308d9 78%,#050308)}
#tzScene canvas{-webkit-mask-image:linear-gradient(#000 60%,#0000 95%);mask-image:linear-gradient(#000 60%,#0000 95%);opacity:.07;mix-blend-mode:screen}#tzScene.fort canvas{opacity:.7;mix-blend-mode:normal}
#tzScene .ef{position:absolute;inset:0;pointer-events:none;opacity:0;background:#000}#tzScene.fort .ef{opacity:.6}
#tzScene .ti{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:8px;padding:0 24px;text-align:center;background:#05030899}
#tzScene .ti[hidden]{display:none}#tzScene .ti b{font:400 clamp(40px,12.5vw,72px)/.95 "Bebas Neue",Impact,sans-serif;letter-spacing:1px;text-wrap:balance}
#tzScene .ti span{font:700 15px/1.35 Inter,system-ui;color:var(--q)}#tzScene .ti small{font:500 16px/1.35 Inter,system-ui;color:#fff}
#tzScene .ti i{width:132px;height:132px;border:3px solid #fff;border-radius:50%;display:grid;place-items:center;font:400 88px/1 "Bebas Neue",Impact,sans-serif}
.pl-patron{animation:tzMonte 7s ease-out both}.pl-tecnico{animation:tzZoom 2.6s ease-in both}.pl-debilo{animation:tzFlotte 5s ease-in-out infinite alternate}.pl-policia{transform:scale(1)}
.pl-roger,.pl-thomas{animation:tzGlisse 9s ease-out both}.pl-fumadora{animation:tzLent 11s linear both}.pl-toro{animation:tzFace 6s linear both}.pl-large{animation:tzPano 9s ease-in-out both}
.pl-cri{animation:tzCri .16s linear 5,tzZoom 2.2s .8s ease-out both}
@keyframes tzMonte{from{transform:scale(1.14)}to{transform:scale(1.02)}}
@keyframes tzZoom{from{transform:scale(1.02)}to{transform:scale(1.2)}}
@keyframes tzFlotte{from{transform:scale(1.1) rotate(-1.6deg) translateX(-2%)}to{transform:scale(1.14) rotate(1.8deg) translateX(2%)}}
@keyframes tzGlisse{from{transform:scale(1.1) translateX(-3%)}to{transform:scale(1.1) translateX(3%)}}
@keyframes tzLent{from{transform:scale(1)}to{transform:scale(1.22)}}
@keyframes tzFace{from{transform:scale(1)}to{transform:scale(1.05)}}
@keyframes tzPano{from{transform:scale(1.25) translateX(8%)}to{transform:scale(1.25) translateX(-8%)}}
@keyframes tzCri{0%,100%{transform:scale(1.2) translate(0)}25%{transform:scale(1.22) translate(-6px,4px)}75%{transform:scale(1.22) translate(6px,-4px)}}
#tzScene .ht{position:absolute;top:calc(16px + env(safe-area-inset-top));left:18px;right:8px;display:flex;align-items:center;justify-content:space-between;font:800 14px ui-monospace,Menlo,monospace;color:var(--q);text-shadow:0 1px 4px #000}
#tzScene .ht button{min-width:48px;min-height:48px;border:0;background:none;color:#fff;font-size:20px}
#tzScene .bas{position:absolute;left:0;right:0;bottom:0;height:calc(272px + env(safe-area-inset-bottom));overflow:auto;box-sizing:border-box;padding:14px 20px calc(12px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:10px;text-align:center}
#tzScene .tx{margin:auto 0;max-width:460px;font:700 23px/1.3 Inter,system-ui;text-shadow:0 2px 3px #000,0 0 14px #000;white-space:pre-line;text-wrap:balance}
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
@media (max-height:700px){#tzScene .cad{bottom:calc(90px + env(safe-area-inset-bottom))}#tzScene .bas{height:calc(248px + env(safe-area-inset-bottom));padding-top:8px;gap:6px}#tzScene .tx{font-size:19px}#tzScene .tx.tp,#tzScene .tx.did{font-size:17px}#tzScene .bs{gap:6px}#tzScene .bs button{min-height:48px}}
@media (prefers-reduced-motion:reduce){#tzScene.fort canvas{opacity:.3}#tzScene.fort .ef{opacity:0!important}#tzScene .im{animation:none!important}#tzAppel{transition:none}}`;
{const s=el('style');s.id='tzCss';s.textContent=css;document.head.appendChild(s)}

/* Friture : une petite image de bruit, redessinée 10 fois par seconde seulement quand elle est à l'écran. */
function friture(c,vive){
  c.width=90;c.height=160;const x=c.getContext('2d'),im=x.createImageData(90,160),d=new Uint32Array(im.data.buffer);
  const f=()=>{for(let i=0;i<d.length;i++){const v=Math.random()*255|0;d[i]=0xff000000|v<<16|v<<8|v}x.putImageData(im,0,0)};
  f();if(!vive||CALME)return;const h=setInterval(()=>{if(!c.isConnected)return clearInterval(h);if(!document.hidden)f()},100);
}

/* ---- Voix : générée par le serveur, gardée sur le téléphone par le moteur des voix ---- */
/* Prise contrôlée : la voix générée prononce mal cette phrase une fois sur deux. */
const PRISE='/assets/voix/policia-que-miras-bobo-v114.mp3';
const sons={};
function son(v,t){
  const k=v+t;if(sons[k])return sons[k];
  return sons[k]=(v==='policia'&&/^Qu[eé] miras, bobo/.test(t)?fetch(PRISE):fetch('/api/fish-tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:t,voice:v})}))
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
  /* Boîte à rythmes à la bouche, un temps de travers. */
  beat(){[0,.42,.95,1.26,1.68,2.2].forEach(t=>note(t,130,.2,.9,'sine',45));[.21,.63,1.05,1.5,1.9,2.4].forEach((t,i)=>souffle(t,i%2?.14:.05,.7,i%2?1900:6000,.8));return 2700},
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
  const visage=(k,cri)=>{const p=QUI[k];im.className='im';im.style.backgroundImage=p?'url('+p.i+')':'';im.style.backgroundPositionX=p&&p.x||'';void im.offsetWidth;if(p)im.className='im on '+(cri?'pl-cri':'pl-'+k)};
  const carton=(...l)=>{ti.hidden=!l.length;ti.replaceChildren(...l)};
  const boutons=(...l)=>bs.replaceChildren(...l);
  const attendre=ms=>new Promise(r=>{h=setTimeout(r,ms)});
  /* Débit posé, sans changer le timbre : les voix brutes parlent trop vite. */
  const DEBIT={narrateur:.75,patron:.74,policia:.72,fumadora:.76,roger:.78,debilo:.79,tecnico:.81,toro:.81};
  function parler(url,v){return new Promise(r=>{au.preservesPitch=au.webkitPreservesPitch=true;au.defaultPlaybackRate=DEBIT[v]||1;au.onended=()=>r(true);au.onerror=()=>r(false);au.onpause=()=>{if(!au.ended)r(false)};au.src=url;au.playbackRate=au.defaultPlaybackRate;au.play().catch(()=>r(false))})}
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
        await attendre(Math.max(1900,p[1].length*52,bruit(p[2])+250,p[4]||0));if(n!==tour)return;continue;
      }
      const [v,dit]=p,ecrit=p[2]||dit,trad=p[3]||'';
      /* Une phrase pas prête en 4 s passe en texte seul : la scène ne se bloque jamais. */
      const url=voix?await Promise.race([son(v,dit),attendre(4000)]):null;if(n!==tour)return;
      const cri=/[A-ZÀ-Ý]{3,} [A-ZÀ-Ý ’,]{3,}/.test(ecrit);
      cad.classList.remove('did');nom.textContent='● '+QUI[v].n.toUpperCase();nom.style.color=QUI[v].c;dire(ecrit,cri?'cri':'');if(trad)tx.append(el('small',null,propre(trad)));if(v!=='narrateur')visage(v,cri);else if(p[4])visage(p[4]);
      const ok=url&&await parler(url,v);if(n!==tour)return;
      const apres=t.pas[i+1];await attendre(ok?(apres&&apres[0]==='*'?520:380):Math.max(1900,(ecrit.length+trad.length)*58));if(n!==tour)return;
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
  d.showModal();preparer(t);new Set([...t.pas.map(p=>p[0]==='*'?p[3]:p[0]==='narrateur'?p[4]:p[0]),'large']).forEach(k=>{const p=QUI[k];if(p)new Image().src=p.i});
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
