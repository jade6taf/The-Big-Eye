// ============================================================
//                    PROLOGUE + ÉPISODE 1 — TU DEVAIS ARRIVER
// ============================================================
Object.assign(scenes, {
  // === PROLOGUE ===
  prologue: {
    bg: 'lac',
    tag: 'Prologue · Nuit',
    blocks: [
      n(`Une jeune femme court entre les arbres. Sa robe verte accroche aux ronces, sa main droite serre un téléphone qui n'affiche plus rien. Le sol est humide, les feuilles étouffent ses pas. Elle s'arrête, dos contre un tronc. Elle écoute.`),
      n(`Une branche craque, à trente mètres derrière.`, true),
      d('Camille', 'S\'il vous plaît…'),
      n(`Elle repart. Elle ne finit pas sa phrase.`, true),
      n(`On ne la reverra pas ce soir.`)
    ],
    continue: 'ep1_scene1_intro'
  },

  // === SCÈNE 1 — ARRIVÉE ===
  ep1_scene1_intro: {
    bg: 'arrivee',
    tag: 'Scène 1 · Dimanche · 16h',
    blocks: [
      n(`La grille en fer forgé s'ouvre lentement devant ta voiture. Une plaque en pierre grise, patinée : <em>Campus de Montségur — Fondé en 1874</em>. L'allée est bordée de platanes qui perdent leurs feuilles par poignées. Tu roules au pas. Ta valise fait un bruit sourd dans le coffre à chaque cahot.`),
      n(`Un an que tu voulais ce transfert. Il t'a fallu six mois de dossiers, deux refus, une lettre de recommandation d'un prof que tu détestais. Tu es en L2. Milieu d'année. Personne ne t'attend, ou presque.`, true),
      n(`Ton téléphone vibre.`),
      d('Léa', `Tu es où ? Je suis devant la résidence Ouest avec un café pour toi. Fais vite, il pleut.`, 'sourire')
    ],
    continue: 'ep1_scene1_leah'
  },

  ep1_scene1_leah: {
    bg: 'arrivee',
    tag: 'Scène 1 · Résidence Ouest',
    blocks: [
      n(`Léa te fait signe de loin. Petite, débit rapide, capuche relevée, un gobelet dans chaque main. Elle est ta coloc pour au moins un semestre. Deuxième année de médecine. Tu ne l'as jamais vue en vrai : juste trois appels vidéo pour arranger la chambre.`),
      d('Léa', `Alors ! T'es en vie. On m'avait dit que tu prenais l'autoroute, j'imaginais déjà tes cendres sur la bande d'arrêt d'urgence.`, 'sourire'),
      d('Léa', `Tiens. Latte, deux sucres, tu m'as dit. J'ai bonne mémoire ou pas ?`, 'sourire'),
      b(`Elle sourit. Elle attend une vraie réponse.`)
    ],
    choices: [
      {
        label: `Excellente mémoire. Merci, beaucoup.`,
        next: 'ep1_scene1_couloir',
        effects: { stats: { charme: +2 }, flags: { leah_warm: true } }
      },
      {
        label: `Je suis intolérante au lactose...`,
        next: 'ep1_scene1_couloir',
        effects: { aff: { leah: -5 } }
      },
      {
        label: `Je ne prends rien le matin`,
        next: 'ep1_scene1_couloir',
        effects: { stats: { charme: +1 }, flags: { leah_teasing: true } }
      }
    ]
  },

  ep1_scene1_couloir: {
    bg: 'couloir',
    tag: 'Scène 2 · Résidence Ouest · 2ᵉ étage',
    // Le voisin de palier n'est pas le même selon le cursus de la joueuse
    anonLi: (s) => ({ ingenieur: 'ilyan', commerce: 'nathan', droit: 'adrien' })[s.cursus] || null,
    blocks: [
      n(`Le couloir sent la peinture fraîche et le bois humide.`),
      n(`Papier peint à motifs discrets, appliques dorées années soixante-dix, moquette qui étouffe les pas.`),
      n(`Deuxième étage, aile est. Ta porte, la 214. Léa en face, la 213. Un vieil ascenseur cliquette au bout du couloir.`),
      n(`Tu déposes ton premier carton. Tu redescends. Tu remontes.`, true),
      n(`Au troisième aller-retour, une porte s'ouvre en face de la tienne.`, true),
      { type: 'dynamic', fn: (s) => {
        if (s.cursus === 'ingenieur') {
          return { blocks: [
            n(`Un mec sort. Grand, sec, cheveux noirs mi-longs attachés bas.`),
            n(`Tee-shirt noir uni, jean noir, pieds nus. Il tient une clé USB dans la main.`),
            n(`Il ne t'avait pas vue — il te voit, s'arrête une seconde, hausse à peine un sourcil.`),
            d('Le mec', `Nouvelle ?`),
            b(`Il ne se présente pas. Il attend juste.`),
            d('Toi', `214. J'emménage aujourd'hui.`),
            d('Le mec', `Ilyan. 213 c'est Léa, ta coloc. Moi c'est 215.`),
            b(`Il regarde ta pile de cartons dans le couloir.`),
            d('Ilyan', `T'as besoin d'aide ?`),
            d('Toi', `Ça va aller.`),
            d('Ilyan', `Comme tu veux.`),
            b(`Il ne bouge pas pour autant. Il te regarde une seconde de plus qu'il ne faudrait.`),
            d('Ilyan', `Tu fais quoi comme cursus ?`),
            d('Toi', `ECSL. Ingénieur, cybersec.`),
            b(`Un truc passe dans ses yeux. Une seconde. Il le range. Son regard glisse sur tes {cheveux} avant qu'il ne s'en rende compte.`),
            d('Ilyan', `Ah. On va se croiser, alors.`)
          ], target: 'ilyan' };
        }
        if (s.cursus === 'commerce') {
          return { blocks: [
            n(`Un mec sort. 1m90, épaules qu'on ne rate pas, torse nu sous une serviette qu'il tient d'une main.`),
            n(`Tatouage géométrique sur tout l'avant-bras gauche. Cheveux mouillés — il revient du gymnase.`),
            n(`Il te voit. Sourire immédiat, sans effort.`),
            d('Le mec', `Ah, la nouvelle. Léa m'a dit que tu arrivais aujourd'hui.`, 'sourire'),
            d('Le mec', `Nathan.`, 'sourire'),
            b(`Il tend une main, s'arrête à mi-chemin, se rend compte qu'il est à moitié à poil, éclate de rire.`),
            d('Nathan', `Deux secondes, je m'habille et je t'aide à monter tes cartons. Tu bouges pas.`, 'sourire'),
            b(`Il rentre dans sa chambre. Tu l'entends fouiller à travers la porte.`),
            n(`Trente secondes plus tard, il ressort — tee-shirt blanc à peine sec, jean, pieds toujours nus.`),
            b(`Il te regarde vraiment cette fois — les {cheveux}, les {yeux}, l'allure {style}, le tout.`, ),
            d('Nathan', `Bon. Tu m'as pas dit ton prénom.`, 'sourire'),
            d('Toi', `{prenom}.`),
            b(`Il le répète pour lui-même, à voix basse, comme s'il voulait le retenir.`),
            d('Nathan', `Cursus ?`, 'sourire'),
            d('Toi', `SLBS. Commerce.`),
            d('Nathan', `Ah, la Business School. J'ai des potes là-bas. Ils m'invitent à leurs soirées, je vais jamais.`, 'sourire'),
            d('Toi', `Pourquoi ?`),
            d('Nathan', `J'suis pas leur style. Rugbyman du Sud-Ouest, tribal sur le bras, tatouages — ça leur va deux heures, après ils me demandent quand je vais bosser en banque.`, 'sourire'),
            b(`Il rit encore, sans amertume. C'est juste comme ça.`)
          ], target: 'nathan' };
        }
        return { blocks: [
          n(`Un mec sort. Grand, sec, un peu voûté par la fatigue.`),
          n(`Cheveux châtain foncé, barbe de trois jours, chemise sombre à moitié rentrée. Un sac de sport en toile à l'épaule.`),
          n(`Il te voit, s'arrête, te regarde vraiment.`),
          d('Le mec', `T'es nouvelle.`),
          b(`Ce n'est pas une question. Il pose son sac.`),
          d('Le mec', `Adrien.`),
          d('Toi', `{prenom}. J'emménage en 214.`),
          d('Adrien', `En face de la 213. Léa. Elle t'a bien accueillie ?`),
          d('Toi', `Oui, avec un café.`),
          b(`Il hoche la tête, à peine.`),
          d('Adrien', `C'est une bonne. Elle t'aidera si t'as besoin.`),
          n(`Il ramasse son sac, hésite. Il regarde ses propres mains une seconde.`, true),
          d('Adrien', `Médecine. Sixième année, interne en chirurgie au CHU en face. Je crèche ici entre deux gardes quand j'ai pas le temps de rentrer chez moi.`),
          d('Adrien', `T'entendras du bruit dans le couloir vers 3h du matin, c'est moi qui rentre. Désolé d'avance.`),
          d('Toi', `Ça va aller.`),
          b(`Il te regarde un instant de plus — pas un sourire, juste un regard qui accroche tes {yeux} avant un signe de tête minime.`),
          d('Adrien', `Bienvenue à Montségur.`)
        ], target: 'adrien' };
      }}
    ],
    choices: [
      {
        label: `À l'occasion, faisons plus amplement connaissance !`,
        next: 'ep1_scene1_couloir_reply',
        effects: { stats: { charme: +2 }, flags: { first_encounter_warm: true } }
      },
      {
        label: `Au plaisir.`,
        next: 'ep1_scene1_couloir_reply',
        effects: { stats: { sang_froid: +1 } }
      },
      {
        label: `... Au revoir`,
        next: 'ep1_scene1_couloir_reply',
        effects: { stats: { instinct: +2 }, flags: { first_encounter_cold: true } }
      }
    ]
  },

  ep1_scene1_couloir_reply: {
    bg: 'couloir',
    tag: 'Scène 2 · Résidence Ouest · 2ᵉ étage',
    blocks: [
      { type: 'dynamic', fn: (s) => {
        const target = s.cursus === 'ingenieur' ? 'ilyan' : s.cursus === 'commerce' ? 'nathan' : 'adrien';
        const warm = s.flags.first_encounter_warm;
        const cold = s.flags.first_encounter_cold;

        if (target === 'ilyan') {
          return { blocks: [
            n(`Il t'écoute jusqu'au bout sans bouger. Puis un demi-hochement de tête.`),
            d('Ilyan', `${warm ? 'D\'accord.' : cold ? 'Tu apprends vite à lire les gens. Utile ici.' : 'Bienvenue, alors.'} Si t'entends du bruit la nuit c'est moi. Je bosse tard. Frappe si ça te dérange.`),
            b(`Il referme sa porte sans attendre ta réponse.`)
          ], aff: { ilyan: warm ? +1 : cold ? +3 : +2 } };
        }
        if (target === 'nathan') {
          return { blocks: [
            n(`Il revient trente secondes plus tard, tee-shirt blanc à peine sec, sourire intact.`),
            d('Nathan', `Bon. Où sont ces cartons ?`, 'sourire'),
            b(`Il ne t'attend pas — il descend déjà l'escalier. Tu le rattrapes.`),
            n(`Il porte deux cartons en même temps sans effort visible. Il te parle en marchant : d'où il vient, de son équipe, du fait qu'il joue troisième ligne, du fait qu'il déteste la pluie mais que la pluie ne l'a jamais déserté. Tu ris deux fois.`, true)
          ], aff: { nathan: warm ? +4 : cold ? +1 : +3 } };
        }
        return { blocks: [
          n(`Il t'écoute. Il ne coupe pas. Quand tu as fini, il hoche la tête.`),
          d('Adrien', `${warm ? 'Bien.' : cold ? 'Tu regardes avant de parler. C\'est rare.' : 'D\'accord.'} Je repars en garde dans quarante minutes. Si tu as besoin d'un truc dans la résidence, Léa saura. C'est une bonne coloc.`),
          b(`Il ramasse son sac, te salue d'un signe de tête, s'engage dans l'escalier.`)
        ], aff: { adrien: warm ? +2 : cold ? +3 : +2 } };
      }},
      n(`Léa réapparaît, un carton sur l'épaule.`),
      d('Léa', `Tu as croisé qui ? … Ah. Ouais. Bienvenue au deuxième étage. Résidence Ouest, réputation solide.`, 'sourire'),
      b(`Elle te fait un clin d'œil.`),
      d('Léa', `Amphi à 18h. Réunion de rentrée pour tous les nouveaux, toutes écoles confondues. T'as deux heures avant — le temps de poser tes affaires et de repérer les lieux. On se retrouve là-bas.`, 'sourire')
    ],
    continue: 'ep1_libre_intro'
  },

  // ============ MOMENT LIBRE — Dimanche, entre l'arrivée et l'amphi ============
  ep1_libre_intro: {
    bg: 'chambre',
    tag: 'Dimanche · 16h05',
    episode: 'Épisode 1 · Meute',
    blocks: [
      { type: 'dynamic', fn: (s) => {
        s.energy = 3;
        s.energyMax = 3;
        return { blocks: [] };
      }},
      n(`Tu poses le dernier carton au pied du lit. Deux heures avant l'amphi — assez pour souffler, ou pour aller voir à quoi ressemble Montségur avant que la promo au complet ne s'y presse.`, true)
    ],
    continue: 'ep1_libre_chambre'
  },

  ep1_libre_chambre: {
    type: 'location',
    bg: 'chambre',
    tag: 'Dimanche · après-midi · Chambre 214',
    episode: 'Épisode 1 · Meute',
    name: 'Ta chambre — 214',
    description: `Les cartons ouverts, encore à moitié vides. Par la fenêtre, le campus dans la lumière basse de fin d'après-midi.`,
    onExhausted: 'ep1_scene2_amphi',
    exits: [
      { label: 'Couloir de l’étage', to: 'ep1_libre_couloir', cost: 1, x: 93, y: 52, icon: 'door' },
      { label: 'Dehors, sur le campus', to: 'ep1_libre_dehors', cost: 1, x: 44, y: 24, icon: 'window' }
    ],
    pool: {
      emptyWeight: 40,
      entries: [
        { scene: 'ep1_rnd_chambre_leah', li: 'leah', weight: 30, once: true }
      ]
    }
  },

  ep1_libre_couloir: {
    type: 'location',
    bg: 'couloir',
    tag: 'Dimanche · après-midi · Résidence Ouest',
    episode: 'Épisode 1 · Meute',
    name: 'Le couloir du 2ᵉ étage',
    description: `Portes entrouvertes, cartons empilés, la résidence encore en plein emménagement. Quelqu'un passe une tête, la retire aussitôt.`,
    onExhausted: 'ep1_scene2_amphi',
    exits: [
      { label: 'Ta chambre', to: 'ep1_libre_chambre', cost: 1, x: 19, y: 47, icon: 'door' },
      { label: 'Dehors, sur le campus', to: 'ep1_libre_dehors', cost: 1, x: 50, y: 47, icon: 'stairs' }
    ],
    pool: {
      emptyWeight: 30,
      entries: [
        { scene: 'ep1_rnd_couloir_ilyan', li: 'ilyan', weight: 25, once: true },
        { scene: 'ep1_rnd_couloir_adrien', li: 'adrien', weight: 25, once: true }
      ]
    }
  },

  ep1_libre_dehors: {
    type: 'location',
    bg: 'arrivee',
    tag: 'Dimanche · après-midi · Campus',
    episode: 'Épisode 1 · Meute',
    name: 'Le campus',
    description: `La grille, les pelouses, les bâtiments en pierre grise qui ne ressemblent à aucune fac que tu connais. Des groupes de nouveaux arrivants traînent encore leurs valises.`,
    onExhausted: 'ep1_scene2_amphi',
    exits: [
      { label: 'Ta chambre', to: 'ep1_libre_chambre', cost: 1, x: 53, y: 62, icon: 'path' },
      { label: 'Couloir de l’étage', to: 'ep1_libre_couloir', cost: 1, x: 25, y: 58, icon: 'path' }
    ],
    encounters: [
      { condition: (s) => !s.flags.encounter_seen_ep1_libre_dehors,
        scene: 'ep1_libre_nathan',
        hint: 'quelqu\'un que tu connais' }
    ],
    pool: {
      emptyWeight: 35,
      entries: [
        { scene: 'ep1_rnd_dehors_leah', li: 'leah', weight: 30, once: true }
      ]
    }
  },

  ep1_libre_nathan: {
    bg: 'arrivee',
    tag: 'Dimanche · après-midi · Campus',
    episode: 'Épisode 1 · Meute',
    blocks: [
      n(`Nathan, assis sur les marches devant le bâtiment principal, un ballon ovale entre les mains, le fait tourner sans vraiment le regarder.`),
      n(`Il te repère de loin, lève une main.`, true),
      d('Nathan', `Hé ! Tu t'es pas perdue ?`, 'sourire'),
      d('Toi', `Je repère les lieux avant l'amphi.`),
      d('Nathan', `Bonne idée. Après 18h tu vas plus avoir une minute à toi, ils vont te noyer sous les présentations.`, 'sourire'),
      b(`Il tape le ballon contre sa paume, regarde vers les bâtiments.`),
      d('Nathan', `Ça a l'air froid comme ça, cette baraque. Ça l'est. Mais bon — t'es pas obligée de le sentir toute seule.`, 'sourire'),
      n(`Il te fait un signe de tête, se relève, repart en direction du gymnase en faisant tourner le ballon sur un doigt.`)
    ],
    continue: 'ep1_libre_dehors'
  },

  // === RENCONTRES ALÉATOIRES — ÉPISODE 1 ===
  // Dimanche après-midi : la joueuse n'a encore croisé que Léa, Ilyan, Nathan et Adrien.

  ep1_rnd_chambre_leah: {
    bg: 'chambre',
    tag: 'Dimanche · après-midi · Chambre 214',
    episode: 'Épisode 1 · Meute',
    blocks: [
      n(`Deux coups secs contre la porte, et Léa passe la tête dans l'entrebâillement sans attendre de réponse.`),
      d('Léa', `Tu déballes ou tu contemples ?`, 'sourire'),
      d('Toi', `Je contemple. Ça avance moins vite.`),
      n(`Elle entre, s'assoit au bord du lit, considère la pile de cartons comme si elle évaluait un patient.`, true),
      d('Léa', `Conseil de deuxième année : garde une étagère vide. Toujours. Ici on te donne des choses que tu n'as pas demandées.`, 'neutre'),
      b(`Elle dit ça sans sourire. Puis elle se relève, tapote le montant de la porte en sortant.`),
      d('Léa', `Dix-huit heures, amphi. Sois pas en retard le premier jour.`, 'sourire'),
      { type: 'dynamic', fn: (s) => ({ aff: { leah: 2 } }) }
    ],
    continue: 'ep1_libre_chambre'
  },

  ep1_rnd_couloir_ilyan: {
    bg: 'couloir',
    tag: 'Dimanche · après-midi · Résidence Ouest',
    episode: 'Épisode 1 · Meute',
    blocks: [
      n(`Une porte entrouverte, trois rangées plus loin. Pas de carton, pas de valise : la chambre est installée depuis longtemps.`),
      n(`Deux écrans allumés dans la pénombre, du texte qui défile trop vite pour être lu. Ilyan est assis de trois quarts, casque autour du cou.`, true),
      d('Ilyan', `Le parquet grince au niveau de ta chambre. Deuxième latte en partant du mur.`, 'neutre'),
      d('Toi', `Tu comptes les lattes du couloir ?`),
      n(`Il fait pivoter sa chaise. Il ne sourit pas vraiment, mais quelque chose bouge dans son visage.`, true),
      d('Ilyan', `Je compte tout. C'est une maladie professionnelle.`, 'neutre'),
      d('Ilyan', `Et dans cette résidence, savoir qui passe à quelle heure, c'est pas du luxe.`, 'neutre'),
      b(`Il repousse la porte du bout du pied. Pas de claquement — juste assez pour clore la conversation.`),
      { type: 'dynamic', fn: (s) => ({ aff: { ilyan: 2 } }) }
    ],
    continue: 'ep1_libre_couloir'
  },

  ep1_rnd_couloir_adrien: {
    bg: 'couloir',
    tag: 'Dimanche · après-midi · Résidence Ouest',
    episode: 'Épisode 1 · Meute',
    blocks: [
      n(`Adrien remonte le couloir, blouse roulée sous le bras, cernes de quelqu'un qui a fini sa garde il y a une heure et n'a pas encore décidé de dormir.`),
      n(`Il te reconnaît, ralentit d'un demi-pas.`, true),
      d('Adrien', `Chambre 214. C'est celle où le radiateur claque la nuit.`, 'neutre'),
      d('Toi', `Merci de me prévenir.`),
      d('Adrien', `Je préviens pas, je constate. J'ai dormi trois nuits dedans en première année.`, 'sourire'),
      b(`Il s'appuie une seconde contre le mur, ferme les yeux, les rouvre.`),
      d('Adrien', `Va manger avant l'amphi. Les gens croient qu'ils tiennent au café. Ils tiennent pas.`, 'neutre'),
      n(`Il repart sans attendre, la clé déjà dans la main.`),
      { type: 'dynamic', fn: (s) => ({ aff: { adrien: 2 } }) }
    ],
    continue: 'ep1_libre_couloir'
  },

  ep1_rnd_dehors_leah: {
    bg: 'arrivee',
    tag: 'Dimanche · après-midi · Campus',
    episode: 'Épisode 1 · Meute',
    blocks: [
      n(`Léa est adossée à un des piliers de la grille, un gobelet de café à la main, à regarder les familles décharger les coffres.`),
      d('Léa', `Le grand jeu du dimanche : deviner qui tiendra jusqu'à Noël.`, 'sourire'),
      d('Toi', `Et tu me mets où, moi ?`),
      n(`Elle te détaille une seconde, la tête penchée, très sérieuse tout à coup.`, true),
      d('Léa', `Aucune idée. C'est bon signe. Ceux qu'on classe tout de suite, c'est ceux qui craquent.`, 'neutre'),
      b(`Elle boit une gorgée, grimace, jette le reste dans la poubelle du portail.`),
      d('Léa', `Allez. Fais le tour pendant que c'est calme. Ce campus est plus joli vide.`, 'sourire'),
      { type: 'dynamic', fn: (s) => ({ aff: { leah: 2 } }) }
    ],
    continue: 'ep1_libre_dehors'
  },

  // === SCÈNE 3 — L'AMPHI ===
  ep1_scene2_amphi: {
    bg: 'amphi',
    tag: 'Scène 3 · Amphithéâtre Descombes · 18h',
    blocks: [
      n(`L'amphi est en bois foncé, sculpté, plafond à caissons. Trois cents places, deux tiers remplies. Léa t'a fait signe de monter au fond — meilleure vue, moins de risques d'être interrogée.`),
      n(`Sur l'estrade, une femme d'une soixantaine d'années, tailleur gris anthracite, chignon serré, micro à la main. <em>Madame Vaugrenard, directrice du campus depuis 2014</em> — Léa te la souffle à l'oreille. Elle ne sourit pas. Elle ne sourira pas.`, true),
      d('Vaugrenard', `Bienvenue à Montségur. Vous êtes ici parce qu'on vous y attend. Vous êtes ici parce que ce campus a formé, en cent cinquante ans, six ministres, quatorze magistrats à la Cour de cassation, trois chirurgiens de renommée internationale, et un prix Nobel de physique.`),
      d('Vaugrenard', `Vous êtes ici parce qu'on vous croit capables de rejoindre cette liste. Je ne vous demanderai qu'une chose. La discrétion. Ce qui se passe à Montségur reste à Montségur. C'est une tradition, pas une menace.`),
      b(`Un silence, deux secondes trop long. Personne ne rit.`)
    ],
    continue: 'ep1_scene2_amphi_regard'
  },

  ep1_scene2_amphi_regard: {
    bg: 'amphi',
    tag: 'Scène 3 · Amphithéâtre Descombes',
    blocks: [
      n(`Deux rangs devant toi, un mec en costume marine prend des notes à la main. Stylo plume. Écriture serrée, penchée. Cheveux noirs coupés court, dégradé net. Peau mate, mâchoire fine. Il n'a pas levé la tête une seule fois.`),
      n(`À côté de lui, un autre. Cheveux blonds cendrés, mèche qui retombe, chemise blanche col ouvert, veste de costume négligemment posée sur le dossier. Lui n'écoute pas. Il tape sur son téléphone, un demi-sourire sur les lèvres, comme si le monde entier lui devait quelque chose et payait ses dettes en temps voulu.`, true),
      n(`Vaugrenard finit son discours. Applaudissements polis. Le blond se retourne. Il te voit.`, true),
      n(`Il te tient dans son regard une seconde de trop. Il lève un sourcil. Il attend.`)
    ],
    choices: [
      {
        label: `Je soutiens son regard. Je ne baisse pas les yeux.`,
        next: 'ep1_scene2_amphi_apres',
        effects: { stats: { sang_froid: +2, charme: +1 }, aff: { maxence: +3 }, flags: { maxence_hooked: true } }
      },
      {
        label: `Je détourne les yeux tranquillement, comme si de rien n'était.`,
        next: 'ep1_scene2_amphi_apres',
        effects: { stats: { instinct: +1 }, aff: { maxence: +1 } }
      },
      {
        label: `Je lui lève un sourcil en retour. Ça marche à deux, ce jeu.`,
        next: 'ep1_scene2_amphi_apres',
        effects: { stats: { charme: +3, sang_froid: +1 }, aff: { maxence: +2 }, flags: { maxence_curious: true } }
      },
      {
        label: `Je regarde plutôt le brun à côté. Il n'a pas levé la tête, lui.`,
        next: 'ep1_scene2_amphi_apres',
        effects: { stats: { instinct: +2 }, aff: { roshan: +3 }, flags: { roshan_noticed: true } }
      }
    ]
  },

  ep1_scene2_amphi_apres: {
    bg: 'amphi',
    tag: 'Scène 3 · Sortie',
    blocks: [
      { type: 'dynamic', fn: (s) => {
        if (s.flags.roshan_noticed) {
          return { blocks: [
            n(`Le brun ferme son carnet en cuir, très lentement. Il glisse son stylo dans sa poche intérieure. Il se lève, prend sa veste, se retourne. Il te voit — vraiment, cette fois. Il te tient une seconde, il incline la tête d'un centimètre, un salut minuscule. Il descend l'allée.`),
            n(`Le blond t'a vue le remarquer. Son sourire s'est étiré, comme si tu venais de faire un choix qu'il trouve intéressant.`, true),
            d('Léa', `Tu regardes Roshan Malhotra. Tout le monde regarde Roshan Malhotra. Le blond à côté c'est Maxence de Roquefort, président du BDE de la SLBS. Ils se détestent. Enfin — pas exactement. C'est plus compliqué.`)
          ] };
        }
        if (s.flags.maxence_hooked || s.flags.maxence_curious) {
          return { blocks: [
            n(`Le blond n'a pas cligné des yeux. Il finit par sourire vraiment — un sourire lent, satisfait. Il se lève, ramasse sa veste, murmure quelque chose au brun à côté de lui.`),
            n(`Le brun tourne enfin la tête. Il te regarde. Bref. Neutre. Puis il détourne les yeux.`, true),
            d('Léa', `Le blond c'est Maxence de Roquefort, président du BDE de la SLBS. Le brun à côté c'est Roshan Malhotra, top de la promo de droit. Ils se détestent. Enfin — pas exactement. C'est plus compliqué. Et tu viens de croiser Maxence en face. Bon courage.`)
          ] };
        }
        return { blocks: [
          n(`Le blond finit par se retourner vers l'estrade, l'air de s'ennuyer. Le brun ferme son carnet, se lève, descend l'allée sans un regard pour la salle.`),
          d('Léa', `Le blond c'est Maxence de Roquefort, président du BDE de la SLBS. Le brun c'est Roshan Malhotra, top de la promo de droit. Ils se détestent. Enfin — pas exactement. C'est plus compliqué.`)
        ] };
      }},
      d('Léa', `Ce soir : le Domaine. Bar central. Toute la promo y sera. Ta première vraie soirée à Montségur. Tu viens ?`, 'sourire')
    ],
    continue: 'ep1_scene3_bar'
  },

  // === SCÈNE 4 — LE BAR ===
  ep1_scene3_bar: {
    bg: 'bar',
    tag: 'Scène 4 · Le Domaine · 22h',
    blocks: [
      n(`Le Domaine occupe l'ancienne écurie du haras. Voûtes en brique, poutres apparentes, néons rouges et bleus au plafond, comptoir en zinc de dix mètres. Il y a du monde partout. Musique électronique, basses lourdes. Ça sent le vin chaud et l'après-rasage.`),
      n(`Léa te lâche dès l'entrée. Elle a repéré ses copines de médecine à une table. Tu prends un verre au bar. Blanc sec. Tu poses le dos contre le comptoir. Tu regardes.`, true),
      n(`Trois choses attirent ton attention en même temps.`)
    ],
    continue: 'ep1_scene3_bar_choix'
  },

  ep1_scene3_bar_choix: {
    bg: 'bar',
    tag: 'Scène 4 · Trois pistes',
    blocks: [
      n(`<strong>Au babyfoot</strong>, contre le mur ouest — Nathan et deux coéquipiers. Il te voit, il te fait signe de venir. Il rit fort, il ne cache rien.`),
      n(`<strong>À l'étage</strong>, au carré VIP séparé par une corde de velours — Maxence, entouré de six ou sept personnes qui rient à ses blagues. Il tapote le fauteuil vide à côté de lui. Il ne détourne pas les yeux.`),
      n(`<strong>Dehors</strong>, adossé au mur près de la sortie fumeurs, un mec seul. Grand, cheveux courts, veste de cuir noire, cigarette au coin de la bouche. Poings marqués. Il ne parle à personne. Il te regarde depuis dix secondes sans avoir l'air de te regarder.`)
    ],
    choices: [
      {
        label: `Je vais au babyfoot rejoindre Nathan.`,
        next: 'ep1_scene3_nathan',
        effects: { aff: { nathan: +5 }, stats: { charme: +1 }, flags: { path_nathan: true } }
      },
      {
        label: `Je monte au carré VIP.`,
        next: 'ep1_scene3_maxence',
        effects: { aff: { maxence: +5 }, stats: { charme: +2 }, flags: { path_maxence: true } }
      },
      {
        label: `Je sors prendre l'air. Voir ce mec.`,
        next: 'ep1_scene3_marek',
        effects: { aff: { marek: +5 }, stats: { instinct: +2 }, flags: { path_marek: true } }
      }
    ]
  },

  ep1_scene3_nathan: {
    bg: 'bar',
    tag: 'Scène 4 · Babyfoot',
    blocks: [
      n(`Nathan te fait de la place à côté de lui. Il te met une poignée sur le babyfoot sans te demander ton avis.`),
      n(`Ses deux coéquipiers rigolent.`),
      d('Coéquipier', `Elle va te mettre 5-0, Costa.`, 'sourire'),
      d('Nathan', `Tu joues ?`, 'sourire'),
      d('Toi', `On va voir.`),
      b(`Tu prends les poignées. Il te laisse le milieu de terrain.`),
      n(`Première balle. Tu marques direct.`, true),
      d('Nathan', `Attends —`, 'sourire'),
      b(`Deuxième balle. Tu marques encore.`),
      d('Coéquipier', `Costa, j'te jure —`, 'sourire'),
      d('Nathan', `Ta gueule Titouan, elle a de la chance.`, 'tension'),
      n(`Tu marques une troisième fois. Nathan pose les poignées deux secondes, respire fort.`, true),
      d('Nathan', `Bon. On a un problème là.`, 'sourire'),
      d('Toi', `Deux options. Tu perds avec le sourire, ou tu perds sans le sourire.`),
      b(`Il te regarde. Puis il éclate de rire — le vrai, fort, tête en arrière, épaules qui tremblent.`),
      d('Nathan', `T'es qui, sérieusement ?`, 'sourire'),
      d('Toi', `{prenom}.`),
      d('Nathan', `{prenom}. OK.`, 'sourire'),
      b(`Il le répète pour lui-même, à voix basse, une deuxième fois.`),
      d('Nathan', `Costa. Nathan. Troisième ligne, ASSL.`, 'sourire'),
      d('Nathan', `Toi tu me redis ton nom parce que Léa me l'a dit tout à l'heure et j'ai déjà oublié, c'est la honte.`, 'sourire'),
      n(`Ses coéquipiers te regardent maintenant vraiment. Le plus grand tend la main.`, true),
      d('Titouan', `Titouan. Deuxième ligne. Bienvenue au club des rugbymen humiliés au babyfoot.`, 'sourire'),
      b(`Nathan te reprend une poignée doucement, comme s'il voulait continuer à jouer.`),
      d('Nathan', `Une revanche ?`, 'sourire'),
      d('Toi', `Tu vas encore perdre.`),
      d('Nathan', `Je sais. J'y tiens.`, 'sourire')
    ],
    continue: 'ep1_scene4_camille'
  },

  ep1_scene3_maxence: {
    bg: 'bar_vip',
    tag: 'Scène 4 · Carré VIP',
    blocks: [
      n(`Tu montes les cinq marches. Le mec qui garde la corde te regarde de haut en bas, hésite.`),
      n(`Maxence lui fait un geste minime, deux doigts. La corde s'ouvre.`),
      n(`Il ne se lève pas quand tu arrives.`),
      n(`Il tapote le fauteuil à sa droite. Cuir capitonné bordeaux, dossier haut. Tu t'assieds.`, true),
      b(`Il te tend une coupe sans te demander si tu en veux. Champagne. Bon.`),
      d('Maxence', `Roquefort. Maxence.`),
      d('Maxence', `Tu ne dois pas me connaître. Tu viens d'arriver. Mais tu sauras vite.`),
      d('Toi', `Modeste, aussi.`),
      b(`Un demi-sourire. Il note.`),
      d('Maxence', `Non. Précis. C'est différent.`, 'sourire'),
      n(`Il boit une gorgée. Il te regarde par-dessus la coupe.`),
      d('Maxence', `Je te propose un jeu. Trois questions. Tu réponds, ou tu ne réponds pas. À toi de voir.`),
      d('Toi', `Et si je ne joue pas ?`),
      d('Maxence', `Tu finis ton champagne et tu redescends. Personne t'en voudra.`),
      b(`Il attend. Il ne relance pas.`),
      d('Toi', `Vos questions.`),
      d('Maxence', `Première. D'où tu viens.`),
      d('Maxence', `Deuxième. Pourquoi Montségur.`),
      d('Maxence', `Troisième — la vraie. Qu'est-ce que tu veux, vraiment.`),
      b(`Il pose sa coupe sur la table basse en marbre noir. Il croise les jambes.`),
      b(`Il te détaille lentement — les {yeux}, la posture, le {style} de la tenue. Il sourit à peine plus.`),
      d('Maxence', `Tu peux répondre à zéro, une, deux, trois. Tu peux mentir. Je verrai.`, 'sourire')
    ],
    choices: [
      {
        label: `Je réponds honnêtement aux trois.`,
        next: 'ep1_scene3_maxence_apres',
        effects: { stats: { charme: +1 }, aff: { maxence: +2 } }
      },
      {
        label: `Je réponds aux deux premières. La troisième, je la lui retourne.`,
        next: 'ep1_scene3_maxence_apres',
        effects: { stats: { sang_froid: +2, charme: +2 }, aff: { maxence: +4 }, flags: { maxence_intrigued: true } }
      },
      {
        label: `Je ne réponds à aucune. Je bois le champagne.`,
        next: 'ep1_scene3_maxence_apres',
        effects: { stats: { sang_froid: +3 }, aff: { maxence: +3 }, flags: { maxence_challenged: true } }
      }
    ]
  },

  ep1_scene3_maxence_apres: {
    bg: 'bar_vip',
    tag: 'Scène 4 · Carré VIP',
    blocks: [
      { type: 'dynamic', fn: (s) => {
        if (s.flags.maxence_intrigued) {
          return { blocks: [
            d('Maxence', `Ce que je veux vraiment. Bien joué.`, 'sourire'),
            n(`Il boit une gorgée, prend son temps.`, true),
            d('Maxence', `Ce que je veux vraiment, c'est qu'on arrête de me demander ce que je veux. Ça, ça me suffirait pour quinze ans.`, 'blessure'),
            b(`Il te regarde. Ce n'est plus le regard du début.`)
          ] };
        }
        if (s.flags.maxence_challenged) {
          return { blocks: [
            n(`Il te regarde longtemps. Il finit par sourire. Vraiment.`),
            d('Maxence', `Oh. D'accord. On va bien s'amuser, alors.`, 'desir'),
            b(`Il repose sa coupe. Il ne te lâche plus des yeux.`)
          ] };
        }
        return { blocks: [
          d('Maxence', `Bien. Tu es franche. C'est rare ici. Tiens ça pour toi : à Montségur, ne le sois plus. Franc, ça se paie.`, 'tension'),
          b(`Il boit. Il te regarde, moins joueur.`)
        ] };
      }},
      d('Maxence', `Il y a un dîner privé jeudi soir. Chez moi. Vingt personnes. Tu es invitée. Ne mets pas trop d'efforts, mais mets-en un peu. Je te fais tenir l'adresse.`),
      b(`Il ne demande pas si tu viens. Il considère que oui.`)
    ],
    continue: 'ep1_scene4_camille'
  },

  ep1_scene3_marek: {
    bg: 'bar',
    tag: 'Scène 4 · Sortie fumeurs',
    // « Le mec » de la sortie fumeurs, c'est Marek — il ne donne son nom qu'à la fin
    anonLi: () => 'marek',
    blocks: [
      n(`Tu sors. L'air est glacé, plus sec dehors. Il pleuvine à peine.`),
      n(`Le mec est toujours contre le mur, cigarette entre les lèvres, coude appuyé.`),
      n(`Il ne bouge pas quand tu t'approches. Il ne te regarde pas non plus, maintenant.`, true),
      n(`Tu te mets à trois mètres. Tu ne dis rien. Tu attends.`),
      b(`Il souffle sa fumée vers le haut. Long silence.`),
      b(`Une voiture passe au loin sur le boulevard. Les pneus sur le pavé mouillé.`),
      d('Le mec', `T'es pas de la SLBS.`),
      d('Toi', `Non.`),
      d('Le mec', `Ni médecine. Trop tôt pour être fatiguée comme eux.`),
      d('Toi', `Comment tu peux savoir ça ?`),
      b(`Il tire une bouffée. Il prend son temps pour répondre.`),
      d('Le mec', `Je regarde. C'est tout ce que je fais depuis trois ans, ici.`, 'tension'),
      n(`Il tourne enfin la tête vers toi. Yeux verts fatigués, cicatrice fine à travers l'arcade droite.`, true),
      d('Le mec', `Rentre pas trop tard ce soir.`, 'tension'),
      d('Toi', `Pourquoi ?`),
      d('Le mec', `Y'a des soirs à Montségur où c'est mieux d'être couché.`, 'tension'),
      d('Toi', `C'est une menace ?`),
      d('Le mec', `C'est un conseil. Y'a une différence.`, 'tension'),
      b(`Il jette sa cigarette. Il l'écrase du bout de la botte.`),
      d('Le mec', `Marek.`),
      d('Toi', `{prenom}.`),
      b(`Il hoche la tête, une seule fois.`),
      d('Marek', `Bonne rentrée, {prenom}.`),
      n(`Il rentre par la porte de service. Il ne te laisse pas répondre.`, true)
    ],
    choices: [
      {
        label: `Je le suis à l'intérieur.`,
        next: 'ep1_scene4_camille',
        effects: { stats: { instinct: +2, sang_froid: +1 }, aff: { marek: +2 } }
      },
      {
        label: `Je reste dehors. Je réfléchis à ce qu'il vient de dire.`,
        next: 'ep1_scene4_camille',
        effects: { stats: { instinct: +3 }, aff: { marek: +1 }, flags: { marek_warning_taken: true } }
      }
    ]
  },

  // === SCÈNE 5 — CAMILLE ===
  ep1_scene4_camille: {
    bg: 'toilettes',
    tag: 'Scène 5 · Toilettes du Domaine · 00h30',
    blocks: [
      n(`Tu reviens à l'intérieur. Tu as besoin des toilettes.`),
      n(`Elles sont au sous-sol. Escalier étroit, néons blancs qui grésillent. Ça pue le désinfectant industriel.`),
      n(`Tu descends. Chaque marche résonne. La musique du bar au-dessus devient sourde, lointaine.`, true),
      n(`Une fille est assise par terre, dos contre le radiateur.`),
      n(`Robe verte, longue, mouillée aux genoux. Cheveux noirs qui collent au front. Mascara qui coule.`),
      n(`Vingt-deux ans peut-être. Tu ne la connais pas.`, true),
      b(`Elle ne t'a pas entendue entrer. Elle regarde le sol.`),
      n(`Puis elle relève la tête. Elle te voit. Elle se fige.`),
      d('Camille', `Toi.`),
      b(`Elle te regarde vraiment. Elle prend le temps.`),
      d('Camille', `Tu es nouvelle.`),
      d('Toi', `Comment tu peux savoir ça ?`),
      d('Camille', `Parce que si tu étais d'ici, tu ne serais pas descendue.`),
      b(`Elle rit — un rire cassé, une fois, sans joie. Elle essuie son visage du dos de la main, étale son mascara.`),
      d('Camille', `Rentre chez toi tout de suite. Ne reste pas ce soir. Ne monte pas là-haut.`),
      d('Toi', `Il se passe quoi ?`),
      d('Camille', `Je peux pas te dire.`),
      d('Camille', `Si je te dis, tu ne me croiras pas. Et si tu me crois, tu es en danger toi aussi.`),
      b(`Elle serre son sac à main contre elle comme si tu allais le prendre.`)
    ],
    choices: [
      {
        label: `Je m'accroupis à côté d'elle. Je lui demande ce qui se passe.`,
        next: 'ep1_scene4_camille_parle',
        effects: { stats: { instinct: +3, charme: +1 }, flags: { camille_talk: true } }
      },
      {
        label: `Je lui propose de l'aider à sortir d'ici, maintenant.`,
        next: 'ep1_scene4_camille_aide',
        effects: { stats: { sang_froid: +2, instinct: +2 }, flags: { camille_help: true } }
      },
      {
        label: `Je note son visage, mentalement. Je fais ce que je suis venue faire.`,
        next: 'ep1_scene4_camille_neutre',
        effects: { stats: { sang_froid: +2 }, flags: { camille_ignored: true } }
      }
    ]
  },

  ep1_scene4_camille_parle: {
    bg: 'toilettes',
    tag: 'Scène 5 · Camille',
    blocks: [
      n(`Tu t'accroupis. Elle sent le parfum coûteux et l'alcool. Elle serre son sac contre elle comme si tu allais le prendre.`),
      d('Camille', `Je peux pas te dire. Si je te dis, tu ne me croiras pas. Et si tu me crois, tu es en danger toi aussi. C'est mieux que tu partes.`),
      d('Toi', `Comment tu t'appelles ?`),
      d('Camille', `Camille. Berthier. SLBS, troisième année. Retiens le nom. Si demain je suis pas là.`),
      n(`Elle se lève d'un coup, s'appuie au mur. Elle passe devant toi. Elle monte l'escalier. Elle ne se retourne pas.`, true),
      n(`Tu la suis du regard. Tu la vois traverser la salle. Tu la vois s'arrêter à la porte. Tu vois trois silhouettes venir la chercher. Deux mecs et une fille. Ils ne lui touchent pas le bras. Ils l'encadrent.`, true),
      n(`Ils sortent tous les quatre.`)
    ],
    continue: 'ep1_scene5_lac_choix'
  },

  ep1_scene4_camille_aide: {
    bg: 'toilettes',
    tag: 'Scène 5 · Camille',
    blocks: [
      d('Toi', `Je te sors d'ici. Tu me suis.`),
      n(`Elle secoue la tête vite, plusieurs fois.`, true),
      d('Camille', `Non. Non non non. Si je pars avec toi, ils vont te repérer. Toi tu peux passer inaperçue, moi non, pas ce soir.`),
      d('Camille', `Écoute-moi. Camille Berthier. SLBS. Troisième année. Retiens. Demain matin si je suis pas là, tu vas voir ma coloc, elle s'appelle Inès. Tu lui dis que tu m'as vue ici. Elle comprendra.`),
      n(`Elle se lève, se remet du rouge à lèvres devant le miroir d'une main tremblante, respire un grand coup. Elle sort.`, true),
      n(`Tu remontes derrière elle. Tu la vois traverser la salle. Tu vois trois silhouettes venir la chercher — deux mecs et une fille. Ils l'encadrent sans la toucher. Ils sortent tous les quatre.`, true)
    ],
    continue: 'ep1_scene5_lac_choix'
  },

  ep1_scene4_camille_neutre: {
    bg: 'toilettes',
    tag: 'Scène 5 · Camille',
    blocks: [
      n(`Tu la contournes. Tu utilises les toilettes. Tu te laves les mains. Quand tu ressors, elle est déjà debout, elle passe devant toi sans un regard. Elle remonte.`),
      n(`Tu remontes derrière elle sans le faire exprès. Tu la vois traverser la salle. Tu vois trois silhouettes venir la chercher — deux mecs et une fille. Ils l'encadrent sans la toucher. Ils sortent tous les quatre.`, true),
      n(`Tu n'as pas retenu son nom. Tu le regretteras.`, true)
    ],
    continue: 'ep1_scene5_lac_choix'
  },

  // === SCÈNE 6 — LE LAC ===
  ep1_scene5_lac_choix: {
    bg: 'bar',
    tag: 'Scène 6 · Le Domaine · 01h',
    blocks: [
      n(`La soirée continue. Tu as un choix à faire, maintenant.`),
      { type: 'dynamic', fn: (s) => {
        const hints = [];
        if (s.flags.camille_talk || s.flags.camille_help) {
          hints.push(n(`<em>Tu sais son nom : Camille Berthier. Tu l'as vue partir encadrée par trois inconnus.</em>`));
        }
        return { blocks: hints };
      }}
    ],
    choices: [
      {
        label: `Je sors, je vais au bord du lac. Je veux voir où ils l'emmènent.`,
        next: 'ep1_scene5_lac_suivi',
        requires: (s) => (s.flags.camille_talk || s.flags.camille_help),
        hint: 'Enquête',
        effects: { stats: { instinct: +3, sang_froid: +2 }, flags: { followed_camille: true }, route: 'enqueteuse' }
      },
      {
        label: `Je sors prendre l'air au bord du lac. Juste pour la tête.`,
        next: 'ep1_scene5_lac_ilyan',
        effects: { stats: { instinct: +1 } }
      },
      {
        label: `Je reste au bar. Je passe du temps avec ${(function(){
          const s = state;
          if (s.flags.path_nathan) return 'Nathan';
          if (s.flags.path_maxence) return 'Maxence';
          if (s.flags.path_marek) return 'Marek';
          return 'Léa';
        })()}.`,
        next: 'ep1_scene5_reste',
        effects: { stats: { charme: +2 }, flags: { stayed_bar: true } }
      }
    ]
  },

  ep1_scene5_lac_suivi: {
    bg: 'lac',
    tag: 'Scène 6 · Bois derrière le lac',
    blocks: [
      n(`Tu sors par la porte de service. Tu longes le mur ouest. Tu contournes la fontaine. Le lac est à deux cents mètres, la brume monte du sol jusqu'à mi-cuisse. La lune est claire.`),
      n(`Une voiture noire est garée sur le chemin des Chênes. Berline allemande, plaques discrètes, moteur tournant. Deux silhouettes attendent contre le capot, en manteau long. Ils fument.`, true),
      n(`Camille arrive, encadrée par trois personnes. Elle marche droit. Trop droit. Comme quelqu'un qui a compris qu'elle n'a plus le choix. Elle monte à l'arrière sans qu'on la pousse. La portière se ferme. La voiture démarre.`, true),
      n(`Tu es cachée derrière un platane. Tu as sorti ton téléphone. Tu as filmé les dix dernières secondes. Tu as la plaque.`, true),
      b(`Tu es la seule à savoir ça, ce soir.`)
    ],
    choices: [
      {
        label: `Je rentre à la résidence. Je ne dis rien à personne pour l'instant.`,
        next: 'ep1_scene6_chambre',
        effects: { stats: { sang_froid: +2, instinct: +1 }, flags: { has_video: true, silent_so_far: true } }
      },
      {
        label: `Je vais tout de suite à la sécurité du campus.`,
        next: 'ep1_scene6_securite',
        effects: { stats: { sang_froid: +1 }, flags: { has_video: true, alerted: true }, route: 'alerte' }
      }
    ]
  },

  ep1_scene6_securite: {
    bg: 'securite',
    tag: 'Scène 6 · Poste de sécurité · 01h30',
    blocks: [
      n(`Tu traverses le campus au pas de course. Le poste de sécurité est logé dans l'ancienne conciergerie, à l'entrée principale. Un rai de lumière jaune sous la porte. Tu frappes. Tu entres sans attendre.`),
      n(`Un homme d'une soixantaine d'années derrière un bureau — casquette, veste noire, un café froid, une télé qui diffuse les caméras du campus en mosaïque. Il te regarde comme on regarde un inconvénient.`, true),
      d('Agent', `Mademoiselle. Il est une heure et demie. Vous devriez être couchée.`),
      d('Toi', `Une étudiante vient d'être embarquée dans une voiture noire, chemin des Chênes. Elle avait peur. J'ai la plaque. J'ai filmé.`),
      b(`Il te regarde. Deux secondes. Trois. Il ne bouge pas.`),
      d('Agent', `Vous voulez dire "raccompagnée". Ça arrive tout le temps. Les parents envoient un chauffeur quand la soirée finit tard. C'est même très bien.`),
      d('Toi', `Elle a dit qu'elle avait peur.`),
      d('Agent', `Elle avait bu, mademoiselle. Vous aussi peut-être. Rentrez. Dormez. Si demain vous voulez déposer une main courante, le bureau ouvre à 9h.`),
      n(`Il tapote son bureau. Il attend que tu partes. Derrière lui, sur le tableau, tu remarques un post-it jaune : trois initiales et une plaque d'immatriculation. La même que celle que tu viens de filmer.`, true),
      b(`Il ne se retourne pas. Il sait ce qu'il y a sur ce tableau.`)
    ],
    choices: [
      {
        label: `Je fais celle qui n'a rien vu. Je rentre.`,
        next: 'ep1_scene6_chambre',
        effects: { stats: { sang_froid: +3, instinct: +2 }, flags: { security_compromised: true, saw_postit: true } }
      },
      {
        label: `Je pointe le post-it du doigt. "C'est la même plaque."`,
        next: 'ep1_scene6_securite_confront',
        effects: { stats: { sang_froid: +2, instinct: +1 }, flags: { confronted_agent: true } }
      }
    ]
  },

  ep1_scene6_securite_confront: {
    bg: 'securite',
    tag: 'Scène 6 · Poste de sécurité',
    blocks: [
      n(`L'agent ne se retourne pas. Il pose sa main à plat sur le bureau, très calme.`),
      d('Agent', `Vous n'avez rien vu. Vous n'avez rien filmé. Vous n'êtes jamais venue ici ce soir. C'est un conseil, mademoiselle. Le meilleur qu'on vous donnera de l'année.`),
      d('Agent', `Rentrez à votre chambre. Effacez votre vidéo. Ne parlez à personne. Demain matin, vous irez en cours comme si de rien n'était.`),
      b(`Il se retourne enfin. Il ne te menace pas. Il te regarde comme on regarde quelqu'un qu'on plaint.`),
      d('Agent', `Je vous parle pour votre bien. Croyez-moi ou non, c'est votre affaire.`),
      n(`Tu sors. Tu ne cours pas. Tu marches. Tu ne regardes pas en arrière.`, true),
      n(`Tu gardes la vidéo. Tu ne l'effaces pas.`, true)
    ],
    continue: 'ep1_scene6_chambre'
  },

  ep1_scene5_lac_ilyan: {
    bg: 'lac',
    tag: 'Scène 6 · Bord du lac',
    blocks: [
      n(`Tu marches jusqu'au lac. Le froid te fait du bien. Tu t'assieds sur un banc en pierre, les mains dans les manches. Tu écoutes le bruit de l'eau contre les cailloux.`),
      n(`Tu n'es pas seule. À vingt mètres, un banc plus loin, quelqu'un est assis, ordinateur ouvert malgré la nuit. L'écran éclaire son visage — Ilyan. Il referme le laptop dès qu'il te voit approcher. Il ne se lève pas.`, true),
      d('Ilyan', `Tu bosses ou tu te caches ?`),
      d('Toi', `Ni l'un ni l'autre. J'avais besoin d'air.`),
      b(`Il te regarde. Il te regarde vraiment, une seconde de trop.`),
      d('Ilyan', `Rentre. Il est tard, il fait froid, et il y a des soirs à Montségur où il vaut mieux être dans sa chambre.`),
      d('Toi', `C'est la deuxième fois qu'on me dit ça ce soir.`),
      b(`Silence. Il ne demande pas qui l'a dit avant lui. Il le sait, peut-être. Ou il ne veut pas savoir.`),
      d('Ilyan', `Alors écoute-nous.`),
      n(`Il se lève, referme sa sacoche, glisse la clé USB autour du cou. Il te fait un demi-signe de tête et remonte vers le campus, silencieux.`, true)
    ],
    choices: [
      {
        label: `Je rentre.`,
        next: 'ep1_scene6_chambre',
        effects: { stats: { instinct: +1 }, aff: { ilyan: +3 }, flags: { met_ilyan_lake: true } }
      },
      {
        label: `Je reste dix minutes de plus. J'observe.`,
        next: 'ep1_scene6_chambre',
        effects: { stats: { instinct: +3, sang_froid: +1 }, aff: { ilyan: +2 }, flags: { met_ilyan_lake: true, stayed_lake: true } }
      }
    ]
  },

  ep1_scene5_reste: {
    bg: 'bar',
    tag: 'Scène 6 · Le Domaine · 02h',
    blocks: [
      { type: 'dynamic', fn: (s) => {
        if (s.flags.path_nathan) {
          return { blocks: [
            n(`Nathan te ramène deux verres d'eau et un truc à grignoter. Il te fait rire pendant vingt minutes avec une histoire de bus d'équipe cassé en pleine tempête dans le Cantal. Il ne te touche pas. Il te regarde beaucoup.`),
            d('Nathan', `On se voit demain. Petit-déj à la caféteria, 9h. J'y serai. Toi t'y seras si t'as envie.`, 'sourire')
          ], aff: { nathan: +4 } };
        }
        if (s.flags.path_maxence) {
          return { blocks: [
            n(`Maxence te fait rester au carré VIP encore une heure. Il te présente à trois personnes qui comptent. Il te fait boire un cognac. Il te dit à demi-mot que tu es "prometteuse". Il te fait raccompagner par un chauffeur privé jusqu'à la résidence.`),
            d('Maxence', `Jeudi. N'oublie pas.`, 'desir')
          ], aff: { maxence: +4 } };
        }
        if (s.flags.path_marek) {
          return { blocks: [
            n(`Marek est revenu dans la salle sans te chercher. Tu le vois assis au fond, seul, une bière posée devant lui à laquelle il ne touche pas. Il regarde la porte. Il te voit rentrer, il te fait un signe minime, il retourne à la porte.`),
            n(`Vers 2h, il se lève et sort sans un mot. Tu ne le suis pas.`, true)
          ], aff: { marek: +2 } };
        }
        return { blocks: [
          n(`Léa te ramène à la résidence à pied. Elle parle beaucoup, elle raconte trois anecdotes sur trois profs différents. Tu ris. C'est agréable.`)
        ] };
      }}
    ],
    continue: 'ep1_scene6_chambre'
  },

  // === SCÈNE 7 — LE LENDEMAIN ===
  ep1_scene6_chambre: {
    bg: 'chambre',
    tag: 'Scène 7 · Résidence Ouest · 214 · 8h',
    blocks: [
      n(`Tu ne dors pas beaucoup. Cinq heures peut-être. Léa frappe à ta porte à 7h55. Elle ne rentre pas — elle frappe et elle parle à travers.`),
      d('Léa', `Réveillée ? Faut que tu descendes. Y'a un truc.`, 'tension'),
      n(`Tu ouvres. Elle est habillée, cheveux mal attachés, téléphone à la main. Elle te tend l'écran. Un mail de la direction — envoyé à toute la promo à 7h30 ce matin.`, true),
      b(`<em>"Chers étudiants, une inquiétude passagère a été signalée concernant l'une de vos camarades. La cellule d'écoute est activée. Les cours reprennent normalement. Toute rumeur sera sanctionnée. Signé, Vaugrenard."</em>`),
      d('Léa', `Camille Berthier. Troisième année SLBS. N'est pas rentrée cette nuit. Sa coloc a prévenu la sécurité à 6h. Personne sait rien. Sauf que le mail dit "inquiétude passagère" et ça, c'est jamais une inquiétude passagère.`, 'tension'),
      d('Léa', `Tu la connaissais ?`, 'tension')
    ],
    choices: [
      {
        label: `Je l'ai vue hier soir aux toilettes. Elle avait peur.`,
        next: 'ep1_scene6_foyer',
        effects: { stats: { sang_froid: +1 }, flags: { told_leah: true } },
        requires: (s) => (s.flags.camille_talk || s.flags.camille_help)
      },
      {
        label: `Non. Jamais vue.`,
        next: 'ep1_scene6_foyer',
        effects: { stats: { sang_froid: +2, instinct: +1 }, flags: { hid_from_leah: true } }
      },
      {
        label: `Je préfère pas en parler pour l'instant.`,
        next: 'ep1_scene6_foyer',
        effects: { stats: { instinct: +2 }, flags: { evaded_leah: true } }
      }
    ]
  },

  ep1_scene6_foyer: {
    bg: 'foyer',
    tag: 'Scène 7 · Foyer étudiant · 9h',
    blocks: [
      n(`Le foyer sent le café brûlé et la pluie. Grandes fenêtres embuées. Trente ou quarante personnes, tables carrées, chaises dépareillées. Toutes les conversations se tiennent à mi-voix. Personne ne rit ce matin.`),
      n(`Tu te prends un café au distributeur. Tu te retournes. Deux tables plus loin, Roshan et Maxence sont assis face à face. Roshan a un dossier posé devant lui. Maxence lui parle vite, à voix basse. Ils se taisent d'un coup en te voyant.`, true),
      // Roshan et Maxence sont nommés sans risque : Léa les présente tous deux dès la scène 3,
      // avant toute divergence de route. Marek et Adrien, eux, ne sont pas garantis rencontrés
      // (Marek seulement si path_marek ; Adrien seulement en droit ou via rencontre aléatoire) —
      // on adapte donc leur description à state.met plutôt que de présumer une familiarité.
      { type: 'dynamic', fn: (s) => {
        const blocks = [];
        blocks.push(s.met.marek
          ? n(`Au comptoir, Marek. Il n'a pas dormi non plus, on dirait. Il te voit. Il te fixe. Longtemps.`, true)
          : n(`Au comptoir, un type que tu ne connais pas te fixe un instant, sans un mot, avant de se détourner.`, true));
        blocks.push(s.met.adrien
          ? n(`Dehors, sur le parvis, tu aperçois Adrien qui traverse le foyer sans s'arrêter, blouse blanche sous son manteau, portable vissé à l'oreille. Il parle sec. Il disparaît.`, true)
          : n(`Dehors, sur le parvis, un grand type en blouse blanche sous son manteau traverse sans s'arrêter, portable vissé à l'oreille, parlant sec. Il disparaît avant que tu aies pu bien voir son visage.`, true));
        return { blocks };
      }}
    ],
    continue: 'ep1_scene6_choix_final'
  },

  ep1_scene6_choix_final: {
    bg: 'foyer',
    tag: 'Scène 7 · Choix',
    blocks: [
      n(`Tu tiens ton café. Il refroidit. Trois portes s'ouvrent devant toi — et tu sais qu'aucune ne se refermera comme avant.`),
      b(`Ce que tu vas décider maintenant définira comment ce campus va te lire pour tout le semestre.`)
    ],
    choices: [
      {
        label: `Je vais en cours comme prévu. Je n'ai rien vu, rien entendu.`,
        next: 'ep1_finale_spectatrice',
        effects: { stats: { discipline: +3, sang_froid: +2 }, route: 'spectatrice' }
      },
      {
        label: `Je vais voir Inès, la coloc de Camille. Discrètement. Je veux comprendre.`,
        next: 'ep1_finale_enqueteuse',
        effects: { stats: { instinct: +4, sang_froid: +1 }, route: 'enqueteuse' }
      },
      {
        label: `Je vais à la sécurité du campus. Je raconte tout ce que j'ai vu.`,
        next: 'ep1_finale_alerte',
        effects: { stats: { sang_froid: +3, discipline: +1 }, route: 'alerte' },
        requires: (s) => (s.flags.camille_talk || s.flags.camille_help || s.flags.followed_camille)
      }
    ]
  },

  // === FINALES ===
  ep1_finale_spectatrice: {
    bg: 'matin',
    tag: 'Fin d\'épisode · Route Spectatrice',
    blocks: [
      n(`Tu finis ton café. Tu prends ton sac. Tu vas en amphi.`),
      n(`Le cours commence à 9h30. Tu écoutes. Tu prends des notes. Tu ne penses à rien d'autre. C'est un choix. Personne ne peut te le reprocher.`, true),
      n(`Dans une semaine, le nom de Camille aura disparu des conversations. Dans un mois, tu auras oublié son visage. Peut-être.`, true),
      n(`À la sortie de l'amphi, quelqu'un a laissé un mot dans ton casier. Papier plié en quatre. Six mots, écrits au stylo bille noir :`),
      b(`<em>"Tu as bien fait. Continue."</em>`),
      n(`Tu ne reconnais pas l'écriture.`, true)
    ],
    continue: 'ep1_cliffhanger'
  },

  ep1_finale_enqueteuse: {
    bg: 'couloir',
    tag: 'Fin d\'épisode · Route Enquêteuse',
    blocks: [
      n(`Tu montes à la résidence Est, aile B, chambre 306. Tu frappes trois fois. Rien. Tu frappes encore. La porte s'ouvre sur une fille en survêtement, yeux gonflés, cheveux courts, vingt ans peut-être.`),
      d('Inès', `Qui t'envoie ?`),
      d('Toi', `Personne. J'ai vu Camille hier soir. Elle m'a dit ton nom.`),
      b(`Silence. Inès te regarde longtemps. Puis elle recule dans la chambre, sans refermer la porte.`),
      d('Inès', `Entre. Vite. Ferme derrière toi.`),
      n(`La chambre est en désordre. Un carnet ouvert sur le bureau. Une paire de chaussures qui n'appartient pas à Inès. Une bague sur la table de chevet — un chevalière argent, gravée. Tu t'approches. Sur le sceau, une tête de loup.`, true),
      d('Inès', `Elle l'a laissée ici jeudi. Elle a dit "si je disparais un jour, tu montres ça à personne, tu détruis ça." Je l'ai pas détruite.`),
      d('Inès', `Tu vas m'aider ? Ou tu vas faire semblant d'avoir rien vu comme les autres ?`)
    ],
    continue: 'ep1_cliffhanger'
  },

  ep1_finale_alerte: {
    bg: 'securite',
    tag: 'Fin d\'épisode · Route Alerte',
    blocks: [
      n(`Tu traverses le campus jusqu'au bâtiment administratif. Sécurité et médiation, deuxième porte à gauche. Salle d'attente vide. Une femme d'une cinquantaine d'années te reçoit, souriante, café en main.`),
      d('Agente', `Que puis-je pour vous ?`),
      d('Toi', `J'ai vu Camille Berthier hier soir vers minuit trente. Elle avait peur. Elle est partie encadrée par trois personnes. J'ai filmé la voiture qui l'a récupérée près du lac. J'ai la plaque.`),
      b(`Le sourire de l'agente ne bouge pas d'un millimètre.`),
      d('Agente', `Ah. D'accord. Vous allez me montrer cette vidéo, s'il vous plaît. Et vous allez me laisser votre téléphone quelques heures, on va faire des copies.`),
      d('Toi', `Non.`),
      b(`Le sourire tremble une seconde. Elle repose son café.`),
      d('Agente', `Bien. Restez ici. Je vais chercher ma supérieure.`),
      n(`Tu attends dix minutes. Personne ne vient. Tu te lèves. Tu sors. Tu croises Adrien dans le couloir — il t'a vue entrer, il t'a attendue.`, true),
      d('Adrien', `Tu ne remets plus jamais les pieds dans ce bureau. Tu m'entends ? Tu ne parles plus à personne du campus de ce que tu as vu. Tu me rejoins ce soir au CHU, entrée du personnel, 22h. Je t'expliquerai.`, 'tension'),
      b(`Il part sans attendre ta réponse.`)
    ],
    continue: 'ep1_cliffhanger'
  },

  // Stub de fin d'épisode utilisé par les scènes finales ep1_* (continue: 'ep1_cliffhanger')
  ep1_cliffhanger: { type: 'cliffhanger' },
});
