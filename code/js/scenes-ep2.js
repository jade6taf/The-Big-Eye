Object.assign(scenes, {
  // ============================================================
  //                    ÉPISODE 2 — SILENCE RADIO
  // ============================================================

  ep2_intro: {
    bg: 'chambre',
    tag: 'Lundi · 7h15',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      n(`Tu n'as pas dormi cette nuit non plus.`),
      n(`Cinq heures d'un sommeil qui n'en était pas un. Des rêves de bois, de voiture noire, de mains gantées.`),
      n(`Ton téléphone vibre sur la table de chevet. Il est 7h15. Notification.`, true),
      b(`« Direction du campus — Communication officielle »`),
      n(`Tu ouvres. Deux paragraphes. Signé Vaugrenard.`, true),
      d('Vaugrenard', `« Suite aux préoccupations exprimées par la communauté étudiante concernant l'absence de Mademoiselle Camille Berthier, la direction du campus tient à vous informer que l'étudiante a été retrouvée en bonne santé. »`),
      d('Vaugrenard', `« Mademoiselle Berthier a fait le choix personnel d'un retrait temporaire de ses études pour raisons familiales. Nous respectons sa décision et son droit à la vie privée. »`),
      d('Vaugrenard', `« Toute rumeur ou spéculation à ce sujet fera l'objet d'un rappel à l'ordre disciplinaire. Bonne semaine. »`),
      b(`Tu relis le mail deux fois.`),
      n(`Il est 7h15. Camille a été portée disparue à 6h le lendemain de sa disparition, il y a moins de 30 heures. Elle n'a été "retrouvée" nulle part.`, true),
      n(`Léa frappe à ta porte. Sec.`)
    ],
    continue: 'ep2_leah_matin'
  },

  ep2_leah_matin: {
    bg: 'chambre',
    tag: 'Lundi · 7h20',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      d('Léa', `T'as lu ?`, 'tension'),
      d('Toi', `Je viens de lire.`),
      d('Léa', `Ils se foutent de nous.`, 'tension'),
      n(`Elle entre sans que tu l'invites. Elle a des cernes plus lourdes qu'hier. Elle s'assied au bord de ton lit.`, true),
      d('Léa', `Sa coloc — Inès — je la connais un peu. On a eu un cours en commun l'année dernière.`, 'tension'),
      d('Léa', `Ce matin à 6h30 elle m'a envoyé un message. Elle a essayé d'appeler Camille toute la nuit. Boîte vocale directe.`, 'tension'),
      d('Léa', `Puis à 7h la direction lui a dit de "ne pas s'inquiéter" et de "ne parler de rien à personne". Textuel.`, 'tension'),
      d('Toi', `Et les parents ?`),
      d('Léa', `Ils sont arrivés cette nuit. Personne les a vus.`, 'tension'),
      b(`Elle se frotte les yeux avec les paumes.`),
      d('Léa', `{prenom}, je fais quoi ?`, 'tension'),
      d('Léa', `Je suis en médecine, je peux pas me faire virer. Si je fais du bruit, si je pose des questions, j'ai vu comment ça finit ici. Y'a une deuxième année l'an dernier qui a "démissionné volontairement" après avoir critiqué un prof sur les réseaux.`, 'tension'),
      d('Léa', `Mais je peux pas non plus faire comme si. Camille c'est une fille bien. Elle m'a aidée en anat l'an dernier.`),
      b(`Elle te regarde. Elle attend quelque chose de toi que tu n'es pas sûre de pouvoir lui donner.`)
    ],
    choices: [
      {
        label: `« On fait rien pour l'instant. On regarde. On écoute. On note. »`,
        next: 'ep2_libre_intro',
        effects: { stats: { instinct: +2, sang_froid: +2 }, flags: { leah_alliance: true } }
      },
      {
        label: `« Toi tu fais rien. Tu restes en dehors. Je m'en occupe. »`,
        next: 'ep2_libre_intro',
        effects: { stats: { sang_froid: +3 }, aff: { adrien: +1 }, flags: { leah_protected: true } }
      },
      {
        label: `« Tu as raison de te protéger. Ne prends aucun risque. »`,
        next: 'ep2_libre_intro',
        effects: { stats: { discipline: +2 }, flags: { leah_disappointed: true } }
      }
    ]
  },

  // ============ MOMENT LIBRE — déplacement type Amour Sucré ============
  // Prototype : entre le mail de Léa et l'amphi de 9h, 3 déplacements max.

  ep2_libre_intro: {
    bg: 'chambre',
    tag: 'Lundi · 7h35',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      { type: 'dynamic', fn: (s) => {
        s.energy = 3;
        s.energyMax = 3;
        return { blocks: [] };
      }},
      n(`Léa referme la porte derrière elle. Le silence retombe dans la chambre.`),
      n(`Il te reste un peu de temps avant l'amphi de 9h. De quoi traîner, écouter ce qui se dit, ou rester ici à réfléchir.`, true)
    ],
    continue: 'ep2_libre_chambre'
  },

  ep2_libre_chambre: {
    type: 'location',
    bg: 'chambre',
    tag: 'Lundi · matin · Résidence Ouest',
    episode: 'Épisode 2 · Silence radio',
    name: 'Ta chambre — Résidence Ouest',
    description: `Le lit défait, le mail de la direction encore ouvert sur ton téléphone. Par la fenêtre, le campus se réveille doucement.`,
    onExhausted: 'ep2_amphi_matin',
    exits: [
      { label: 'Foyer étudiant', to: 'ep2_libre_foyer', cost: 1, x: 93, y: 52, icon: 'door' },
      { label: 'Cour du campus', to: 'ep2_libre_cour', cost: 1, x: 44, y: 24, icon: 'window' },
      { label: 'Amphithéâtre', to: 'ep2_libre_amphi', cost: 1, x: 52, y: 57, icon: 'path' },
      { label: 'Relire le communiqué, chercher la faille', to: 'ep2_puzzle_communique', cost: 1, x: 18, y: 78, icon: 'search' }
    ],
    pool: {
      emptyWeight: 40,
      entries: [
        { scene: 'ep2_rnd_chambre_leah', li: 'leah', weight: 30, once: true }
      ]
    }
  },

  ep2_libre_foyer: {
    type: 'location',
    bg: 'foyer',
    tag: 'Lundi · matin · Foyer',
    episode: 'Épisode 2 · Silence radio',
    name: 'Le foyer étudiant',
    description: `Grandes fenêtres embuées, tables mismatchées. Il y a du monde qui va et vient, des conversations à mi-voix.`,
    onExhausted: 'ep2_amphi_matin',
    exits: [
      { label: 'Résidence Ouest', to: 'ep2_libre_chambre', cost: 1, x: 6, y: 60, icon: 'arrow-left' },
      { label: 'Cour du campus', to: 'ep2_libre_cour', cost: 1, x: 60, y: 47, icon: 'door' },
      { label: 'Amphithéâtre', to: 'ep2_libre_amphi', cost: 1, x: 95, y: 60, icon: 'arrow-right' },
      { label: 'Le casier des objets trouvés', to: 'ep2_puzzle_casier', cost: 1, x: 35, y: 80, icon: 'search' }
    ],
    pool: {
      emptyWeight: 25,
      entries: [
        { scene: 'ep2_rnd_foyer_maxence', li: 'maxence', weight: 25, once: true },
        { scene: 'ep2_rnd_foyer_nathan', li: 'nathan', weight: 25, once: true }
      ]
    }
  },

  ep2_libre_cour: {
    type: 'location',
    bg: 'campus_matin',
    tag: 'Lundi · matin · Cour du campus',
    episode: 'Épisode 2 · Silence radio',
    name: 'La cour du campus',
    description: `L'air est froid. Quelques silhouettes traversent en hâte, sacs sur l'épaule, personne ne s'attarde.`,
    onExhausted: 'ep2_amphi_matin',
    exits: [
      { label: 'Foyer étudiant', to: 'ep2_libre_foyer', cost: 1, x: 10, y: 50, icon: 'door' },
      { label: 'Résidence Ouest', to: 'ep2_libre_chambre', cost: 1, x: 14, y: 72, icon: 'path' },
      { label: 'Amphithéâtre', to: 'ep2_libre_amphi', cost: 1, x: 63, y: 56, icon: 'door' }
    ],
    encounters: [
      { condition: (s) => !s.flags.encounter_seen_ep2_libre_cour,
        scene: 'ep2_libre_marek',
        hint: 'quelqu\'un s\'entraîne' }
    ],
    pool: {
      emptyWeight: 35,
      entries: [
        { scene: 'ep2_rnd_cour_adrien', li: 'adrien', weight: 30, once: true }
      ]
    }
  },

  ep2_libre_amphi: {
    type: 'location',
    bg: 'amphi',
    tag: 'Lundi · matin · Amphithéâtre',
    episode: 'Épisode 2 · Silence radio',
    name: 'Amphithéâtre Descombes',
    description: `Encore vide à cette heure. Quelques étudiants révisent en silence, penchés sur leurs notes.`,
    onExhausted: 'ep2_amphi_matin',
    exits: [
      { label: 'Foyer étudiant', to: 'ep2_libre_foyer', cost: 1, x: 44, y: 47, icon: 'door' },
      { label: 'Cour du campus', to: 'ep2_libre_cour', cost: 1, x: 95, y: 58, icon: 'arrow-right' },
      { label: 'Résidence Ouest', to: 'ep2_libre_chambre', cost: 1, x: 5, y: 58, icon: 'arrow-left' }
    ],
    pool: {
      emptyWeight: 30,
      entries: [
        { scene: 'ep2_rnd_amphi_ilyan', li: 'ilyan', weight: 25, once: true },
        { scene: 'ep2_rnd_amphi_adrien', li: 'adrien', weight: 25, once: true }
      ]
    }
  },

  ep2_libre_marek: {
    bg: 'campus_matin',
    tag: 'Lundi · matin · Cour du campus',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      n(`Marek. Sweat ouvert sur un torse encore chaud, il termine ses tours de cour au pas de course.`),
      n(`Il te voit, ralentit, s'arrête à ta hauteur sans reprendre son souffle plus que nécessaire.`, true),
      d('Marek', `Toi aussi t'as lu le mail.`, 'tension'),
      d('Toi', `Comme tout le monde.`),
      d('Marek', `Personne n'y croit. Mais personne dit rien non plus.`, 'tension'),
      b(`Il essuie la sueur sur sa nuque, te regarde une seconde de trop.`),
      d('Marek', `Fais gaffe à qui tu poses tes questions, {prenom}.`, 'tension'),
      n(`Il repart en courant sans attendre de réponse.`),
      { type: 'dynamic', fn: (s) => ({ aff: { marek: 3 } }) }
    ],
    continue: 'ep2_libre_cour'
  },

  // === RENCONTRES ALÉATOIRES — ÉPISODE 2 ===
  // Lundi matin, après le mail de la direction : tout le monde a lu, personne ne dit rien.

  ep2_rnd_chambre_leah: {
    bg: 'chambre',
    tag: 'Lundi · matin · Résidence Ouest',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      n(`Léa revient sur ses pas, s'arrête dans l'encadrement, son téléphone à la main.`),
      d('Léa', `Inès vient de me renvoyer un truc. Regarde.`, 'tension'),
      n(`Elle te tend l'écran. Une capture du mail de la direction — mais l'horodatage indique 6h48.`, true),
      d('Léa', `Le communiqué est parti avant que les parents de Camille aient été reçus.`, 'tension'),
      d('Toi', `Ils avaient la réponse avant d'avoir la question.`),
      b(`Léa reprend son téléphone, verrouille l'écran, le glisse dans sa poche comme si ça brûlait.`),
      d('Léa', `Dis rien de ça au foyer. Nulle part. Je te l'ai montré, c'est tout.`, 'tension'),
      { type: 'dynamic', fn: (s) => ({ aff: { leah: 3 } }) }
    ],
    continue: 'ep2_libre_chambre'
  },

  ep2_rnd_foyer_maxence: {
    bg: 'foyer',
    tag: 'Lundi · matin · Foyer',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      n(`Table du fond, celle que le BDE occupe comme si elle lui appartenait. Maxence y est seul, veste sur le dossier, deux téléphones posés à côté de son café.`),
      n(`Il te voit traverser la salle et repousse une chaise du pied. L'invitation est claire et ne se discute pas.`, true),
      d('Maxence', `Assieds-toi deux minutes. Tu fais une tête de gens qui ont lu leurs mails.`, 'sourire'),
      d('Toi', `Comme tout le campus.`),
      d('Maxence', `Comme tout le campus, oui. Et regarde : personne n'en parle.`, 'neutre'),
      b(`Il fait tourner sa tasse sur la table, sans la boire.`),
      d('Maxence', `Ici les gens ne se taisent pas parce qu'ils ont peur. Ils se taisent parce qu'ils ont des choses à perdre. Nuance. C'est bien plus solide.`, 'neutre'),
      d('Maxence', `Toi, t'as encore rien à perdre. Profite. Ça dure pas.`, 'sourire'),
      n(`Un de ses téléphones vibre. Il le retourne face contre table sans le regarder.`),
      { type: 'dynamic', fn: (s) => ({ aff: { maxence: 3 } }) }
    ],
    continue: 'ep2_libre_foyer'
  },

  ep2_rnd_foyer_nathan: {
    bg: 'foyer',
    tag: 'Lundi · matin · Foyer',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      n(`Nathan est planté devant le distributeur, à fixer le panneau lumineux comme s'il contenait une réponse.`),
      d('Nathan', `Il rend jamais la monnaie. Jamais. Et tout le monde continue de mettre des pièces.`, 'neutre'),
      n(`Il t'aperçoit, et sa mâchoire se desserre d'un cran.`, true),
      d('Toi', `T'as dormi ?`),
      d('Nathan', `Pas trop. Le mail, ça m'a fait bizarre.`, 'tension'),
      b(`Il récupère son gobelet, souffle dessus sans le boire.`),
      d('Nathan', `Camille, je la connaissais de vue, elle venait aux matchs. « Raisons familiales », tu parles.`, 'tension'),
      d('Nathan', `Mais bon. Le coach dit qu'on est là pour jouer, pas pour réfléchir.`),
      n(`Il te tend le gobelet, décide finalement que non, et le garde.`, true),
      d('Nathan', `Si t'as besoin de quelqu'un pour marcher à côté de toi, tu demandes. C'est tout ce que je sais faire.`, 'sourire'),
      { type: 'dynamic', fn: (s) => ({ aff: { nathan: 3 } }) }
    ],
    continue: 'ep2_libre_foyer'
  },

  ep2_rnd_cour_adrien: {
    bg: 'campus_matin',
    tag: 'Lundi · matin · Cour du campus',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      n(`Adrien traverse la cour dans le sens inverse de tout le monde : lui rentre. Manteau ouvert sur la tenue de bloc, badge du CHU encore au col.`),
      n(`Il s'arrête près de la fontaine, les mains autour d'un gobelet, et attend que tu arrives à sa hauteur.`, true),
      d('Adrien', `Garde de nuit. Douze heures. On m'a demandé trois fois si j'avais des nouvelles de Camille.`, 'neutre'),
      d('Toi', `Et tu as répondu quoi ?`),
      d('Adrien', `Que je n'en avais pas. C'était vrai à minuit.`, 'tension'),
      b(`Il regarde l'eau grise de la fontaine, un long moment.`),
      d('Adrien', `Aux urgences, quand un dossier disparaît, ce n'est jamais un hasard. Quelqu'un l'a pris. La question c'est qui, et pour cacher quoi.`, 'tension'),
      d('Adrien', `Ne répète pas ça. Je suis fatigué, je parle mal.`, 'neutre'),
      n(`Il finit son café d'un trait et repart vers la résidence sans se retourner.`),
      { type: 'dynamic', fn: (s) => ({ aff: { adrien: 3 } }) }
    ],
    continue: 'ep2_libre_cour'
  },

  ep2_rnd_amphi_ilyan: {
    bg: 'amphi',
    tag: 'Lundi · matin · Amphithéâtre',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      n(`Dernier rang, côté couloir. Ilyan, laptop ouvert, l'écran incliné vers le mur pour que personne ne voie.`),
      n(`Tu montes les marches. Il ne lève pas les yeux, mais il parle avant que tu sois arrivée.`, true),
      d('Ilyan', `Le mail de 7h15. Tu l'as encore ?`, 'neutre'),
      d('Toi', `Évidemment.`),
      d('Ilyan', `Garde-le. Ne le transfère pas, ne le capture pas, ne le mets nulle part. Garde-le où il est.`, 'neutre'),
      b(`Il rabat l'écran de trois centimètres, juste assez.`),
      d('Ilyan', `Le serveur du campus efface les communications de la direction au bout de sept jours. Officiellement, c'est le RGPD.`, 'neutre'),
      d('Toi', `Et officieusement ?`),
      d('Ilyan', `Officieusement, dans six jours, ce mail n'aura jamais existé.`, 'neutre'),
      n(`Il remet son casque. La conversation est finie.`),
      { type: 'dynamic', fn: (s) => ({ aff: { ilyan: 3 } }) }
    ],
    continue: 'ep2_libre_amphi'
  },

  ep2_rnd_amphi_adrien: {
    bg: 'amphi',
    tag: 'Lundi · matin · Amphithéâtre',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      n(`Troisième rang, deux classeurs ouverts, un surligneur entre les dents. Adrien révise dans l'amphi vide plutôt que dans sa chambre.`),
      d('Adrien', `Assieds-toi si tu veux. Je ne parle pas quand je révise.`, 'neutre'),
      n(`Tu t'assois. Il tourne trois pages. Il parle.`, true),
      d('Adrien', `Je n'arrive pas à me concentrer.`, 'tension'),
      d('Toi', `À cause du mail.`),
      d('Adrien', `À cause du mot « retrouvée ». On dit ça d'une personne, ou d'un objet ?`, 'tension'),
      b(`Il repose le surligneur, se frotte les yeux.`),
      d('Adrien', `Voilà. C'est exactement pour ça que je révise ici. Chez moi, je tourne en rond.`, 'neutre'),
      { type: 'dynamic', fn: (s) => ({ aff: { adrien: 2 } }) }
    ],
    continue: 'ep2_libre_amphi'
  },

  ep2_amphi_matin: {
    bg: 'amphi',
    tag: 'Lundi · 9h00 · Amphi Descombes',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      n(`Neuf heures. L'amphi est plein. Rangée par rangée, les conversations meurent quand la prof entre.`),
      n(`Madame Serrault, droit constitutionnel. Cheveux gris coupés au carré, tailleur noir. Réputation de rendre les copies avec plus de rouge que d'encre bleue.`, true),
      d('Serrault', `Sortez une feuille. Nom prénom en haut à droite. Vous avez trente minutes.`),
      b(`Un murmure de panique parcourt l'amphi. Un mec derrière toi lâche un « putain » à voix basse.`),
      d('Serrault', `Question unique. Article 16 de la Constitution : dans quelles conditions un président de la République peut-il activer les pouvoirs exceptionnels, et quels sont les garde-fous jurisprudentiels ? Vous avez trente minutes. Commencez.`),
      n(`Autour de toi, les gens se figent, cherchent leurs stylos, chuchotent des jurons.`, true),
      { type: 'dynamic', fn: (s) => {
        if (s.cursus === 'droit') {
          return { blocks: [
            n(`Tu connais la réponse. Tu l'as révisée cet été.`),
            n(`Article 16 : circonstances graves + interruption des institutions. Garde-fous : consultation du CC, du PM, des présidents des chambres. Depuis 2008, Conseil constitutionnel peut être saisi après 30 jours d'application.`, true),
            n(`Tu rédiges. Bien. Structuré. Précis.`, true)
          ] };
        }
        return { blocks: [
          n(`Tu n'es pas en droit. Tu es là parce que c'est un cours transversal obligatoire pour tous les cursus ce semestre.`),
          n(`Tu écris ce que tu sais. Ce n'est pas grand-chose.`, true)
        ] };
      }}
    ],
    choices: [
      {
        label: `Je réponds au mieux et je rends. On verra la note.`,
        next: 'ep2_apres_amphi',
        effects: { stats: { discipline: +3 } }
      },
      {
        label: `Je regarde autour. Je vois qui triche, qui panique. Utile à savoir.`,
        next: 'ep2_apres_amphi',
        effects: { stats: { instinct: +3 }, flags: { observed_class: true } }
      },
      {
        label: `Je réponds vite et je passe le reste du temps à observer Roshan et Maxence.`,
        next: 'ep2_apres_amphi',
        effects: { stats: { instinct: +2 }, aff: { roshan: +1, maxence: +1 }, flags: { watched_them: true } }
      }
    ]
  },

  ep2_apres_amphi: {
    bg: 'foyer',
    tag: 'Lundi · 10h30 · Foyer',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      n(`À la sortie de l'amphi, tu traverses le foyer pour un café.`),
      { type: 'dynamic', fn: (s) => {
        if (s.flags.observed_class) {
          return { blocks: [
            n(`Tu as pris des notes mentales pendant les trente minutes. Qui a triché ouvertement. Qui a paniqué. Qui a fini en dix minutes.`),
            n(`Roshan a fini en douze minutes, sans lever la tête. Maxence n'a pas écrit une ligne — il a signé la feuille et rendu blanc, ostensiblement, avec un sourire.`, true)
          ] };
        }
        if (s.flags.watched_them) {
          return { blocks: [
            n(`Roshan a écrit sans relever la tête, écriture serrée, penchée. Il a fini en douze minutes.`),
            n(`Maxence n'a pas écrit une ligne. Il a signé sa feuille et l'a rendue blanche, avec un demi-sourire, comme s'il faisait une blague qu'il était seul à comprendre.`, true)
          ] };
        }
        return { blocks: [
          n(`Tu as rendu ta copie au dernier moment. Comme tout le monde.`)
        ] };
      }},
      n(`Au distributeur, une silhouette te double sans un mot.`, true)
    ],
    continue: 'ep2_rencontre_li'
  },

  ep2_rencontre_li: {
    bg: 'foyer',
    tag: 'Lundi · 10h35 · Foyer',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      { type: 'dynamic', fn: (s) => {
        // Détermine le LI dominant selon les affinités
        const affs = Object.entries(s.aff).sort((a,b) => b[1] - a[1]);
        const topLi = affs[0][0];
        const topAff = affs[0][1];

        if (topLi === 'nathan' && topAff > 5) {
          return { blocks: [
            n(`Nathan. Il te tend un café qu'il a commandé pour toi sans te demander.`),
            d('Nathan', `Latte, deux sucres. Léa m'a briefé.`, 'sourire'),
            d('Toi', `Elle t'a briefé ?`),
            d('Nathan', `On s'est croisés dans l'ascenseur ce matin. Elle t'aime bien.`, 'sourire'),
            b(`Il t'observe boire une gorgée.`),
            d('Nathan', `T'as vu le mail ?`),
            d('Toi', `Comme tout le monde.`),
            d('Nathan', `T'y crois toi ?`),
            d('Toi', `Non.`),
            d('Nathan', `Moi non plus.`, 'tension'),
            b(`Il te fixe une seconde. Il pose sa main sur ton bras, brièvement.`),
            b(`Il écarte doucement une mèche de tes {cheveux_court} du bord de ton café.`),
            d('Nathan', `Fais gaffe. Sérieux.`, 'tension')
          ] };
        }
        if (topLi === 'maxence' && topAff > 5) {
          return { blocks: [
            n(`Maxence. Costume gris fumée aujourd'hui, cravate défaite. Il te sourit sans surprise, comme s'il savait que tu serais là à cette heure.`),
            d('Maxence', `Alors ? Serrault a été gentille ?`, 'sourire'),
            d('Toi', `Tu n'as même pas écrit une ligne.`),
            d('Maxence', `Tu me surveillais. Charmant.`, 'desir'),
            d('Toi', `Pourquoi tu n'as pas écrit ?`),
            d('Maxence', `Parce que ma note est déjà décidée depuis longtemps. Comme la tienne le sera un jour, si tu joues bien.`),
            b(`Il boit son café. Puis :`),
            d('Maxence', `Jeudi. Le dîner. Tu viens ?`),
            d('Toi', `On verra.`),
            d('Maxence', `Non, on ne verra pas. Tu viens ou tu ne viens pas. C'est plus élégant.`, 'tension')
          ] };
        }
        if (topLi === 'adrien' && topAff > 5) {
          return { blocks: [
            n(`Adrien. Blouse blanche sur épaule, il traverse le foyer pour rejoindre le CHU. Il s'arrête en te voyant.`),
            d('Adrien', `{prenom}.`),
            d('Toi', `T'es de garde ?`),
            d('Adrien', `Depuis 6h. J'ai vingt minutes.`),
            b(`Il regarde sa montre. Puis il te regarde vraiment.`),
            d('Adrien', `Tu vas bien ?`),
            d('Toi', `Ça va.`),
            d('Adrien', `Non. Tu vas pas bien. T'as pas dormi et t'as lu le mail comme moi.`, 'tension'),
            b(`Il baisse la voix.`),
            d('Adrien', `Ne fais rien. Pas cette semaine. Attends que je vienne te voir. J'ai des trucs à te dire, mais pas ici, pas maintenant.`, 'tension'),
            d('Adrien', `Compris ?`),
            d('Toi', `Compris.`),
            d('Adrien', `Bien.`),
            n(`Il part sans un mot de plus.`, true)
          ] };
        }
        if (topLi === 'ilyan' && topAff > 5) {
          return { blocks: [
            n(`Ilyan. Il apparaît à côté de toi sans que tu l'aies vu approcher.`),
            d('Ilyan', `Ton téléphone. Éteins-le.`),
            d('Toi', `Quoi ?`),
            d('Ilyan', `Maintenant.`),
            b(`Tu l'éteins. Il attend qu'il soit noir avant de continuer.`),
            d('Ilyan', `Le mail de ce matin est faux. Camille n'a pas été "retrouvée". Personne ne l'a vue.`),
            d('Ilyan', `Sa dernière connexion Instagram remonte à 23h47 samedi. Sa dernière borne téléphonique aussi. Depuis, rien.`),
            d('Toi', `Comment tu sais ça ?`),
            d('Ilyan', `Je sais.`),
            b(`Il te regarde une seconde de trop.`),
            d('Ilyan', `Reste loin de tout ça. C'est un conseil.`, 'tension')
          ] };
        }
        if (topLi === 'marek' && topAff > 5) {
          return { blocks: [
            n(`Marek. Il est assis seul à une table du fond, un café refroidi devant lui. Il te voit. Il ne fait pas signe.`),
            n(`Tu viens quand même.`, true),
            b(`Il lève les yeux vers toi. Ses {yeux}, ses {cheveux} — il te note en trois secondes.`),
            d('Marek', `Assieds-toi.`),
            n(`Tu t'assieds. Il ne dit rien pendant quinze secondes.`, true),
            d('Marek', `T'as lu le mail.`),
            d('Toi', `Oui.`),
            d('Marek', `Y'a un an, une fille de deuxième année de commerce a "démissionné volontairement". Y'a trois ans, un mec de droit "a fait le choix personnel d'un semestre à l'étranger". Y'a cinq ans, une fille de médecine "s'est réorientée vers un autre projet professionnel".`, 'tension'),
            d('Marek', `Ils sont tous vivants. Ils sont tous partis. Camille aussi va partir.`),
            d('Toi', `Tu veux dire quoi ?`),
            d('Marek', `Rien. Je te dis ce qui va se passer.`, 'tension'),
            b(`Il boit une gorgée de son café froid.`)
          ] };
        }
        if (topLi === 'roshan' && topAff > 5) {
          return { blocks: [
            n(`Roshan. Il attend au coin du foyer, adossé à un pilier, dossier sous le bras. Il t'a vue venir depuis le début.`),
            b(`Il te regarde s'approcher, {cheveux} un peu défaits par le vent du couloir.`),
            d('Roshan', `Tu as le temps ?`),
            d('Toi', `Pour quoi ?`),
            d('Roshan', `Un café. Ailleurs.`),
            b(`Il ne te laisse pas répondre. Il commence à marcher. Tu le suis.`),
            n(`Vous sortez du foyer, traversez la cour, vous asseyez sur un banc du parc botanique. Personne autour.`, true),
            d('Roshan', `Le mail est un mensonge. Tu le sais.`),
            d('Toi', `Comment tu es si sûr ?`),
            d('Roshan', `Parce que mon père était l'avocat de deux personnes impliquées dans un cas similaire il y a vingt ans. Je sais comment ces mails-là sont rédigés. Je sais qui les rédige.`, 'tension'),
            b(`Il te regarde. Ses yeux noirs sont fatigués.`),
            d('Roshan', `Je ne veux pas te demander de faire quoi que ce soit. Je veux juste que tu saches que tu n'es pas seule à voir ce que tu vois.`)
          ] };
        }
        // Cas par défaut : personne
        return { blocks: [
          n(`Personne ne t'aborde. Tu bois ton café seule.`),
          n(`Tu regardes autour de toi. Les gens continuent leur journée. Personne ne parle du mail. Personne ne parle de Camille.`, true)
        ] };
      }}
    ],
    continue: 'ep2_transition_soir'
  },

  ep2_transition_soir: {
    bg: 'matin',
    tag: 'Lundi · Fin de journée',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      n(`Ta journée continue. Trois cours. Deux TDs. Un déjeuner rapide au self.`),
      n(`Personne ne parle de Camille à voix haute. Mais tout le monde y pense.`, true),
      n(`En rentrant à la résidence vers 19h, tu montes les escaliers. Deuxième étage. Tu tournes dans le couloir.`),
      n(`Un papier plié en quatre, glissé sous ta porte.`, true)
    ],
    continue: 'ep2_le_mot'
  },

  ep2_le_mot: {
    bg: 'chambre',
    tag: 'Lundi · 19h10 · Chambre 214',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      n(`Tu ramasses le papier. Tu entres. Tu fermes la porte à clé — un geste que tu n'avais jamais fait à Montségur avant.`),
      n(`Tu déplies le papier.`, true),
      b(`Écrit au stylo bille noir. Une seule phrase. Six mots.`),
      b(`« Arrête de poser des questions. »`),
      n(`Pas de signature. Pas de nom.`, true),
      n(`Papier standard, arraché d'un cahier à petits carreaux — le même qu'on distribue à tous les étudiants à la rentrée.`, true),
      n(`Tu regardes autour de toi. Les fenêtres. La porte. Ton lit. Tout est comme tu l'as laissé ce matin.`),
      b(`Sauf que maintenant quelqu'un sait où tu habites.`)
    ],
    choices: [
      {
        label: `Je photographie le mot. Je le garde. Je le montrerai à quelqu'un.`,
        next: 'ep2_cliffhanger',
        effects: { stats: { instinct: +2, sang_froid: +2 }, flags: { kept_note: true } }
      },
      {
        label: `Je brûle le mot au-dessus de l'évier. Je fais comme si de rien n'était.`,
        next: 'ep2_cliffhanger',
        effects: { stats: { sang_froid: +3 }, flags: { burned_note: true } }
      },
      {
        label: `Je sors dans le couloir, je frappe à la porte de tous mes voisins pour comprendre qui l'a glissé.`,
        next: 'ep2_cliffhanger',
        effects: { stats: { charme: +1 }, flags: { asked_neighbors: true } }
      }
    ]
  },

  ep2_cliffhanger: {
    bg: 'chambre',
    tag: 'Lundi · Nuit',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      // Ilyan n'est établi comme voisin d'en face (215) que sur la route ingénieur
      // (ep1_scene1_couloir). Sur les autres cursus, state.met.ilyan n'est même pas
      // garanti — on ne peut donc pas présumer que la joueuse sait déjà qui a répondu.
      { type: 'dynamic', fn: (s) => {
        const knowsIlyan = s.cursus === 'ingenieur' || s.met.ilyan;
        if (s.flags.asked_neighbors) {
          if (knowsIlyan) {
            return { blocks: [
              n(`Tu as frappé à sept portes. Personne n'a vu personne.`),
              n(`Ilyan a mis quinze secondes avant de répondre. Il a regardé le mot dans ta main. Il a dit « ferme ta porte à clé cette nuit ». Il a refermé la sienne.`, true)
            ] };
          }
          return { blocks: [
            n(`Tu as frappé à sept portes. Personne n'a vu personne.`),
            n(`Une seule porte s'est ouverte plus de quelques secondes — un type que tu ne connais pas, cheveux noirs mi-longs, qui a regardé le mot dans ta main sans un mot, avant de dire « ferme ta porte à clé cette nuit » et de refermer la sienne.`, true)
          ] };
        }
        return { blocks: [
          n(`Tu passes la nuit à ne pas dormir.`),
          n(`Assise contre le mur, dos à la tête de lit, tu écoutes chaque bruit dans le couloir.`, true)
        ] };
      }},
      n(`Ton téléphone vibre à 23h47. Numéro inconnu. Un seul message.`),
      b(`« On se voit demain. — I. »`),
      { type: 'dynamic', fn: (s) => {
        const knowsIlyan = s.cursus === 'ingenieur' || s.met.ilyan;
        if (knowsIlyan) {
          return { blocks: [ n(`Tu ne connais qu'un seul I.`, true) ] };
        }
        if (s.flags.asked_neighbors) {
          return { blocks: [ n(`Tu ne connais personne dont le prénom commence par "I." Tu repenses malgré toi au type silencieux qui a répondu à ta porte tout à l'heure — mais tu n'as même pas eu son nom.`, true) ] };
        }
        return { blocks: [ n(`Tu ne connais personne dont le prénom commence par "I."`, true) ] };
      }},
      b(`Fin de l'épisode 2.`)
    ],
    continue: 'ep3_intro'
  },

  // ============================================================
  //         MINI-JEUX D'ENQUÊTE — DÉBUT ÉPISODE 2
  // Basés uniquement sur des faits acquis par TOUTE joueuse quel que
  // soit son parcours en épisode 1 (communiqué + récit de Léa côté ep2 ;
  // plaque "Fondé en 1874" vue dès ep1_scene1_intro). Les détails propres
  // à une route (ex: has_video) n'apparaissent qu'en bonus via un bloc
  // dynamic, jamais comme condition de résolution.
  // ============================================================

  ep2_puzzle_communique: {
    bg: 'chambre',
    tag: 'Lundi · matin · Ta chambre',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      b(`🔍 ÉNIGME — Le communiqué de la direction`),
      n(`Tu rouvres le mail de Vaugrenard sur ton téléphone. Tu le relis, phrase par phrase, en pensant à ce que Léa vient de te raconter.`),
      { type: 'dynamic', fn: (s) => {
        if (s.flags.has_video) {
          return { blocks: [
            n(`<em>Tu repenses à la voiture noire, à la plaque que tu as filmée samedi soir. Rien de ce que tu as vu ne colle avec ce mail.</em>`, true)
          ] };
        }
        return { blocks: [] };
      }},
      b(`<div class="puzzle-box">
        <div class="puzzle-clue"><strong>Le communiqué dit :</strong> « Camille a fait le choix personnel d'un retrait temporaire de ses études, pour raisons familiales. »</div>
        <div class="puzzle-clue"><strong>Léa t'a dit :</strong> Inès a appelé Camille toute la nuit, boîte vocale directe. Les parents de Camille sont arrivés en pleine nuit, sans que personne ne les voie arriver. La direction a demandé à Inès de « ne parler de rien à personne ».</div>
      </div>`),
      n(`Une phrase du mail ne tient pas debout face à ce que vous savez déjà, toutes les deux.`)
    ],
    choices: [
      {
        label: `Si elle était vraiment partie de son plein gré, pourquoi imposer le silence autour de son départ ?`,
        next: 'ep2_puzzle_communique_ok',
        effects: { stats: { instinct: +3 }, flags: { solved_puzzle_communique: true } }
      },
      {
        label: `Ses parents ne sont arrivés qu'après coup — ça prouve que rien n'était prévu.`,
        next: 'ep2_puzzle_communique_wrong'
      },
      {
        label: `Un vrai retrait temporaire n'expliquerait pas un silence aussi total.`,
        next: 'ep2_puzzle_communique_wrong'
      }
    ]
  },

  ep2_puzzle_communique_wrong: {
    bg: 'chambre',
    tag: 'Lundi · matin · Ta chambre',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      { type: 'dynamic', fn: (s) => {
        s.flags.puzzle_communique_fails = (s.flags.puzzle_communique_fails || 0) + 1;
        const blocks = [ n(`Tu relis. Ce n'est pas encore ça — quelque chose sonne faux, mais pas exactement là.`) ];
        if (s.flags.puzzle_communique_fails >= 2) {
          blocks.push(n(`<em>Indice : si elle était vraiment partie de son plein gré, pourquoi quelqu'un aurait-il besoin d'imposer le silence autour de son départ ?</em>`, true));
        }
        return { blocks };
      }}
    ],
    continue: 'ep2_puzzle_communique'
  },

  ep2_puzzle_communique_ok: {
    bg: 'chambre',
    tag: 'Lundi · matin · Ta chambre',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      n(`Voilà. C'est exactement ça. Si Camille était vraiment partie de son plein gré, personne n'aurait besoin d'imposer le silence autour de son départ. On ne bâillonne pas un choix libre.`),
      b(`Tu notes la phrase dans un coin de ta tête. Ta première vraie prise sur cette histoire.`)
    ],
    continue: 'ep2_libre_chambre'
  },

  ep2_puzzle_casier: {
    bg: 'foyer',
    tag: 'Lundi · matin · Foyer étudiant',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      b(`🔍 ÉNIGME — Le casier des objets trouvés`),
      n(`Dans un coin du foyer, un vieux casier métallique sert d'« objets trouvés » depuis des années. Un cadenas à code y pend, une étiquette jaunie scotchée dessus.`),
      b(`<div class="puzzle-box">
        <div class="puzzle-clue">« Code = les deux derniers chiffres de l'année où tout a commencé. »</div>
      </div>`),
      n(`Tu repenses à la plaque de pierre, à l'entrée du campus, le jour de ton arrivée.`, true)
    ],
    choices: [
      { label: `18`, next: 'ep2_puzzle_casier_wrong' },
      { label: `74`, next: 'ep2_puzzle_casier_ok', effects: { stats: { instinct: +2 }, flags: { found_casier: true } } },
      { label: `99`, next: 'ep2_puzzle_casier_wrong' }
    ]
  },

  ep2_puzzle_casier_wrong: {
    bg: 'foyer',
    tag: 'Lundi · matin · Foyer étudiant',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      n(`Le cadenas ne cède pas. Ce n'est pas le bon code.`),
      n(`<em>Indice : la plaque de pierre à l'entrée du campus, le jour de ton arrivée — « Campus de Montségur, fondé en 1874 ».</em>`, true)
    ],
    continue: 'ep2_puzzle_casier'
  },

  ep2_puzzle_casier_ok: {
    bg: 'foyer',
    tag: 'Lundi · matin · Foyer étudiant',
    episode: 'Épisode 2 · Silence radio',
    blocks: [
      n(`Le cadenas cède. À l'intérieur : des écouteurs cassés, un parapluie, un carnet de cours abandonné — et, glissé entre deux pages, un ticket de la cafétéria daté de la nuit de la disparition de Camille, à 23h58.`),
      b(`Elle était encore sur le campus quelques minutes avant minuit. Ce n'était pas dans le communiqué.`)
    ],
    continue: 'ep2_libre_foyer'
  },

});
