Object.assign(scenes, {
  // ============================================================
  //                    ÉPISODE 4 — LA CHAPELLE
  // ============================================================

  ep4_intro: {
    bg: 'chambre',
    tag: 'Dimanche · 10h',
    episode: 'Épisode 4 · La chapelle',
    blocks: [
      n(`Tu as fini par t'endormir vers quatre heures, tout habillée, la lumière encore allumée.`),
      n(`La plaque tourne en boucle dans ta tête, même dans le sommeil : la même berline, la même nuit, deux fois maintenant.`, true),
      n(`On frappe à la porte. Trois coups, pas hésitants.`)
    ],
    continue: 'ep4_matin'
  },

  ep4_matin: {
    bg: 'chambre',
    tag: 'Dimanche · 10h05 · Chambre 214',
    episode: 'Épisode 4 · La chapelle',
    blocks: [
      { type: 'dynamic', fn: (s) => {
        if (s.flags.ilyan_alliance) {
          return { blocks: [
            n(`Tu ouvres. Ilyan, déjà habillé, un carnet sous le bras — comme s'il n'avait pas dormi non plus. C'est probablement le cas.`),
            d('Ilyan', `La plaque que t'as vue samedi. Je l'ai croisée avec mon fichier. C'est la même qui a pris Camille.`, 'tension'),
            d('Toi', `Tu en fais quoi ?`),
            d('Ilyan', `Rien pour l'instant. Je regarde où elle va, pas où elle a été. J'ai trouvé autre chose, par contre. Un lieu qui revient trois fois cette semaine dans mon suivi.`),
            d('Toi', `Lequel ?`),
            d('Ilyan', `La chapelle. Celle du campus, fermée depuis 98, officiellement pour travaux. Trois véhicules identifiés s'y sont arrêtés en dix jours, toujours après minuit.`, 'tension'),
            b(`Il referme son carnet.`),
            d('Ilyan', `Je voulais pas t'en parler par message. On en reparle ce soir, chambre 215. J'aurai peut-être plus.`),
            n(`Il repart aussi vite qu'il est arrivé.`, true)
          ] };
        }
        return { blocks: [
          n(`Léa, en pyjama, cheveux en bataille, un carnet de cours serré contre elle comme un bouclier.`),
          d('Léa', `J'ai un truc à te dire et tu vas pas aimer.`, 'tension'),
          d('Toi', `Vas-y.`),
          d('Léa', `Une pote de troisième année bosse au dispensaire du campus le week-end. Hier soir, minuit passé, elle a vu de la lumière à la chapelle. Celle qui est censée être fermée depuis des années.`, 'tension'),
          d('Léa', `Elle en a parlé à personne d'autre. Elle avait peur d'avoir l'air folle.`, 'tension'),
          d('Toi', `Tu la crois ?`),
          d('Léa', `Je la crois toujours. Elle invente pas ce genre de truc.`),
          b(`Elle serre son carnet plus fort.`),
          d('Léa', `{prenom}, je sais que je t'ai dit de rien faire. Mais la chapelle, ça sonne pas comme rien.`, 'tension')
        ] };
      }}
    ],
    choices: [
      {
        label: `On creuse ça aujourd'hui. Je veux voir cette chapelle de mes propres yeux.`,
        next: 'ep4_libre_intro',
        effects: { stats: { instinct: +2 }, flags: { chapelle_priority: true } }
      },
      {
        label: `Je préfère avancer prudemment. On observe encore un peu.`,
        next: 'ep4_libre_intro',
        effects: { stats: { sang_froid: +2 } }
      },
      {
        label: `Je vais en parler à quelqu'un d'autre avant d'agir.`,
        next: 'ep4_libre_intro',
        effects: { stats: { charme: +1 }, flags: { sought_help: true } }
      }
    ]
  },

  // ============ MOMENT LIBRE — Dimanche, avant la nuit ============
  ep4_libre_intro: {
    bg: 'chambre',
    tag: 'Dimanche · 11h',
    episode: 'Épisode 4 · La chapelle',
    blocks: [
      { type: 'dynamic', fn: (s) => {
        s.energy = 3;
        s.energyMax = 3;
        return { blocks: [] };
      }},
      n(`La journée s'étire devant toi. Le temps de prendre le pouls du campus avant que la nuit ne décide pour toi.`, true)
    ],
    continue: 'ep4_libre_chambre'
  },

  ep4_libre_chambre: {
    type: 'location',
    bg: 'chambre',
    tag: 'Dimanche · Chambre 214',
    episode: 'Épisode 4 · La chapelle',
    name: 'Ta chambre — 214',
    description: `Le carnet de Léa, ou le souvenir des mots d'Ilyan, encore frais. Par la fenêtre, un dimanche gris et tranquille en apparence.`,
    onExhausted: 'ep4_apres_libre',
    exits: [
      { label: 'Foyer étudiant', to: 'ep4_libre_foyer', cost: 1, x: 93, y: 52, icon: 'door' },
      { label: 'Cour du campus', to: 'ep4_libre_cour', cost: 1, x: 44, y: 24, icon: 'window' },
      { label: 'Amphithéâtre', to: 'ep4_libre_amphi', cost: 1, x: 52, y: 57, icon: 'path' }
    ]
  },

  ep4_libre_foyer: {
    type: 'location',
    bg: 'foyer',
    tag: 'Dimanche · Foyer étudiant',
    episode: 'Épisode 4 · La chapelle',
    name: 'Le foyer étudiant',
    description: `Presque vide un dimanche. Deux ou trois silhouettes penchées sur des révisions, une machine à café qui tousse.`,
    onExhausted: 'ep4_apres_libre',
    exits: [
      { label: 'Ta chambre', to: 'ep4_libre_chambre', cost: 1, x: 6, y: 60, icon: 'arrow-left' },
      { label: 'Cour du campus', to: 'ep4_libre_cour', cost: 1, x: 60, y: 47, icon: 'door' },
      { label: 'Amphithéâtre', to: 'ep4_libre_amphi', cost: 1, x: 95, y: 60, icon: 'arrow-right' }
    ]
  },

  ep4_libre_cour: {
    type: 'location',
    bg: 'campus_matin',
    tag: 'Dimanche · Cour du campus',
    episode: 'Épisode 4 · La chapelle',
    name: 'La cour du campus',
    description: `Le gris de novembre sur la pierre grise. Au loin, à travers les arbres nus, on devine le clocher de la chapelle.`,
    onExhausted: 'ep4_apres_libre',
    exits: [
      { label: 'Foyer étudiant', to: 'ep4_libre_foyer', cost: 1, x: 10, y: 50, icon: 'door' },
      { label: 'Ta chambre', to: 'ep4_libre_chambre', cost: 1, x: 14, y: 72, icon: 'path' },
      { label: 'Amphithéâtre', to: 'ep4_libre_amphi', cost: 1, x: 63, y: 56, icon: 'door' }
    ],
    encounters: [
      { condition: (s) => !s.flags.encounter_seen_ep4_libre_cour,
        scene: 'ep4_libre_roshan',
        hint: 'quelqu\'un t\'attend' }
    ]
  },

  ep4_libre_amphi: {
    type: 'location',
    bg: 'amphi',
    tag: 'Dimanche · Amphithéâtre Descombes',
    episode: 'Épisode 4 · La chapelle',
    name: 'Amphithéâtre Descombes',
    description: `Vide et silencieux. Tes pas résonnent entre les rangées de bois sombre.`,
    onExhausted: 'ep4_apres_libre',
    exits: [
      { label: 'Foyer étudiant', to: 'ep4_libre_foyer', cost: 1, x: 44, y: 47, icon: 'door' },
      { label: 'Cour du campus', to: 'ep4_libre_cour', cost: 1, x: 95, y: 58, icon: 'arrow-right' },
      { label: 'Ta chambre', to: 'ep4_libre_chambre', cost: 1, x: 5, y: 58, icon: 'arrow-left' }
    ]
  },

  ep4_libre_roshan: {
    bg: 'campus_matin',
    tag: 'Dimanche · Cour du campus',
    episode: 'Épisode 4 · La chapelle',
    blocks: [
      n(`Roshan. Assis seul sur un banc de pierre, dossier fermé sur les genoux — il n'ouvre pas de livre, ne regarde pas son téléphone. Il attend, simplement.`),
      n(`Il te voit approcher. Il ne bouge pas, mais quelque chose se détend dans ses épaules.`, true),
      d('Roshan', `Je me demandais si tu passerais par ici.`),
      d('Toi', `Tu m'attendais ?`),
      d('Roshan', `Je savais que quelqu'un finirait par passer. J'espérais que ce soit toi.`),
      b(`Il te fait une place sur le banc. Tu t'assieds.`),
      d('Roshan', `Mon père a fermé ce genre de dossier deux fois dans sa carrière. Toujours la même méthode : minimiser, épuiser, faire durer jusqu'à ce que plus personne n'en parle. Ça marche à chaque fois. Sauf si quelqu'un tient plus longtemps que prévu.`, 'tension'),
      d('Toi', `Tu me dis de tenir bon ?`),
      d('Roshan', `Je te dis que si tu creuses, creuse proprement. Note tout. Date tout. Garde une copie ailleurs que sur ton téléphone. C'est comme ça qu'on construit un dossier qui tient.`),
      b(`Il te regarde, {yeux} dans les siens une seconde de trop.`),
      d('Roshan', `Et fais attention à toi. Sincèrement.`),
      { type: 'dynamic', fn: (s) => ({ aff: { roshan: 4 } }) }
    ],
    continue: 'ep4_libre_cour'
  },

  ep4_apres_libre: {
    bg: 'foyer',
    tag: 'Dimanche · Fin de matinée · Foyer',
    episode: 'Épisode 4 · La chapelle',
    blocks: [
      n(`La matinée passe. Tu croises des visages familiers, tu écoutes plus que tu ne parles.`),
      n(`Personne ne prononce le mot "chapelle" à voix haute. Mais tu remarques, maintenant que tu sais où regarder, combien de regards s'y posent sans s'y attarder.`, true),
      n(`Au distributeur, une silhouette te double sans un mot.`, true)
    ],
    continue: 'ep4_rencontre_li'
  },

  ep4_rencontre_li: {
    bg: 'foyer',
    tag: 'Dimanche · Midi · Foyer',
    episode: 'Épisode 4 · La chapelle',
    blocks: [
      { type: 'dynamic', fn: (s) => {
        const affs = Object.entries(s.aff).sort((a,b) => b[1] - a[1]);
        const topLi = affs[0][0];
        const topAff = affs[0][1];

        if (topLi === 'nathan' && topAff > 5) {
          return { blocks: [
            n(`Nathan. Il s'assied en face de toi sans demander, pousse un croissant dans ta direction.`),
            d('Nathan', `Tu manges pas assez. Ça se voit sur ta tête.`, 'sourire'),
            d('Toi', `Merci, adorable comme remarque.`),
            d('Nathan', `Je dis ça avec amour.`, 'sourire'),
            b(`Il te regarde vraiment, un instant, le sourire qui s'efface un peu.`),
            d('Nathan', `T'as l'air crevée. Plus que d'habitude.`),
            d('Toi', `Mauvaise nuit.`),
            d('Nathan', `Tu veux que je vienne avec toi, ce soir, où que tu ailles ? Je pose pas de questions. Je viens, c'est tout.`, 'tension'),
            b(`Il le dit simplement, comme une évidence — pas un exploit, juste une offre.`)
          ] };
        }
        if (topLi === 'maxence' && topAff > 5) {
          return { blocks: [
            n(`Maxence. Il s'arrête à ta table, une seconde de trop pour un simple bonjour.`),
            d('Maxence', `Le dîner de jeudi. Tu n'es pas venue.`),
            d('Toi', `J'avais d'autres soucis.`),
            d('Maxence', `Je sais. Toute la promo en parle. Camille, la voiture, le silence de la direction.`, 'tension'),
            b(`Il s'assied sans y être invité, baisse la voix.`),
            d('Maxence', `Je vais te dire un truc que je répète à personne. Mon père siège au conseil d'administration de ce campus depuis douze ans. Il ne m'a jamais parlé de la chapelle. Ça, en soi, c'est une réponse.`, 'tension'),
            d('Toi', `Pourquoi tu me dis ça ?`),
            d('Maxence', `Parce que tu es la seule ici qui a l'air de vouloir vraiment savoir. Ça mérite au moins ça.`)
          ] };
        }
        if (topLi === 'adrien' && topAff > 5) {
          return { blocks: [
            n(`Adrien. Il traverse le foyer en direction du CHU, s'arrête net en te voyant, comme s'il changeait ses plans sur-le-champ.`),
            d('Adrien', `T'as des cernes que j'ai déjà vues sur des internes en garde de trente-six heures.`),
            d('Toi', `Je vais bien.`),
            d('Adrien', `Non.`),
            b(`Il ne discute pas plus loin. Il regarde autour de lui, baisse la voix.`),
            d('Adrien', `Écoute-moi. Si tu vas quelque part ce soir — et je sais que tu vas quelque part — préviens quelqu'un d'où. N'importe qui. Moi, si tu veux. J'ai vu ce que ça donne quand personne ne sait où chercher.`, 'tension'),
            d('Toi', `Tu parles de Camille.`),
            d('Adrien', `Je parle de toi.`)
          ] };
        }
        if (topLi === 'ilyan' && topAff > 5) {
          return { blocks: [
            n(`Ilyan. Il s'assied en face de toi, pousse son téléphone vers toi, écran éteint.`),
            d('Ilyan', `J'ai réfléchi depuis ce matin. Je veux venir avec toi ce soir, si t'y vas.`),
            d('Toi', `Tu m'as dit qu'on en reparlait ce soir.`),
            d('Ilyan', `J'ai pas envie d'attendre ce soir pour te le dire.`),
            b(`Il détourne les yeux une seconde, ce qui ne lui ressemble pas.`),
            d('Ilyan', `Trois ans que je fais ça seul. C'est la première fois que quelqu'un d'autre voit la même chose que moi. Je veux pas que ça s'arrête là.`, 'tension')
          ] };
        }
        if (topLi === 'marek' && topAff > 5) {
          return { blocks: [
            n(`Marek. Debout près de la sortie, il ne s'assied pas. Il attend que tu le rejoignes.`),
            d('Marek', `T'as entendu, pour la chapelle.`),
            d('Toi', `Comment tu sais que j'ai entendu ?`),
            d('Marek', `Parce que tout le monde qui a besoin de savoir, sait déjà.`, 'tension'),
            b(`Il te regarde longtemps, plus longtemps que d'habitude.`),
            d('Marek', `{prenom}. N'y va pas ce soir.`),
            d('Toi', `Pourquoi ?`),
            d('Marek', `Parce que je te le demande.`, 'tension'),
            n(`Il ne dit rien de plus. Il s'en va avant que tu puisses répondre.`, true)
          ] };
        }
        if (topLi === 'roshan' && topAff > 5) {
          return { blocks: [
            n(`Roshan t'a déjà tout dit ce matin. Il ne revient pas — mais tu remarques, en traversant le foyer, un post-it plié glissé dans ta poche de manteau, que tu ne te souviens pas d'avoir senti quelqu'un y déposer.`),
            b(`Une adresse. Un horaire. Une seule ligne : "Le gardien fait sa ronde à 23h15, pas avant, pas après."`)
          ] };
        }
        return { blocks: [
          n(`Personne ne t'aborde directement. Tu manges seule, tu écoutes les conversations autour de toi sans y participer.`),
          n(`Un mot revient, murmuré deux fois à des tables différentes : "chapelle". Personne n'en dit plus.`, true)
        ] };
      }}
    ],
    continue: 'ep4_piste_chapelle'
  },

  ep4_piste_chapelle: {
    bg: 'foyer',
    tag: 'Dimanche · Après-midi',
    episode: 'Épisode 4 · La chapelle',
    blocks: [
      { type: 'dynamic', fn: (s) => {
        if (s.route === 'enqueteuse') {
          return { blocks: [
            n(`Tu passes l'après-midi à la bibliothèque, section archives. Personne ne s'étonne de voir une étudiante fouiller les plans du campus — c'est un travail d'histoire locale comme un autre, en apparence.`),
            n(`Tu trouves les plans de 1974, année de fondation, et ceux de la rénovation avortée de 1998. La chapelle a une crypte, jamais mentionnée dans les visites officielles. Une porte latérale, côté nord, non condamnée sur les plans — jamais mise à jour depuis.`, true),
            b(`Tu photographies la page. Tu remets le classeur en place, exactement comme tu l'as trouvé.`)
          ] };
        }
        if (s.route === 'alerte') {
          return { blocks: [
            n(`Tu retournes rôder près du poste de sécurité, sans trop savoir ce que tu espères. L'agent de la dernière fois n'est pas là — une femme plus jeune est de garde, moins blindée, l'air fatigué d'un dimanche.`),
            d('Agente', `Vous cherchez quelque chose ?`),
            d('Toi', `La chapelle. Elle est fermée depuis quand, exactement ?`),
            b(`Elle hésite. Elle regarde derrière elle, personne.`),
            d('Agente', `Officiellement, 98. Officieusement, le gardien y fait encore sa ronde, tous les soirs, 23h15. Vous devriez pas traîner par là ce soir. Je vous ai rien dit.`),
            n(`Elle se replonge dans ses écrans avant que tu puisses insister.`, true)
          ] };
        }
        return { blocks: [
          n(`Tu n'as ni dossier ni contact particulier — juste des bribes ramassées ici et là. Un gardien qui fait sa ronde vers 23h. Une porte qui ferme mal côté nord. Des rumeurs qui se recoupent sans jamais se confirmer.`),
          n(`C'est mince. Ça devra suffire.`, true)
        ] };
      }},
      n(`Le jour baisse. Il te reste quelques heures avant que la nuit ne rende tout ça réel.`)
    ],
    continue: 'ep4_choix_nuit'
  },

  ep4_choix_nuit: {
    bg: 'foyer',
    tag: 'Dimanche · 22h · Avant de sortir',
    episode: 'Épisode 4 · La chapelle',
    blocks: [
      n(`22h. Le campus s'éteint doucement, fenêtre après fenêtre. Tu as ce qu'il te faut — ou presque. Reste à décider comment tu y vas.`)
    ],
    choices: [
      {
        label: `J'y vais seule, sans rien dire à personne. Plus discret.`,
        next: 'ep4_nuit_approche',
        effects: { stats: { instinct: +3, sang_froid: +1 }, flags: { went_alone: true } }
      },
      {
        label: `Je demande à Ilyan de venir avec moi.`,
        next: 'ep4_nuit_approche',
        requires: (s) => s.flags.ilyan_alliance,
        hint: 'Alliance',
        effects: { stats: { instinct: +2 }, aff: { ilyan: +3 }, flags: { ilyan_backup: true } }
      },
      {
        label: `Je préviens Léa de l'endroit où je vais, au cas où.`,
        next: 'ep4_nuit_approche',
        effects: { stats: { sang_froid: +2 }, flags: { leah_knows: true } }
      }
    ]
  },

  ep4_nuit_approche: {
    bg: 'lac',
    tag: 'Dimanche · 23h · Bois derrière la chapelle',
    episode: 'Épisode 4 · La chapelle',
    blocks: [
      { type: 'dynamic', fn: (s) => {
        if (s.flags.ilyan_backup) {
          return { blocks: [
            n(`Ilyan marche à un mètre de toi, silencieux, une lampe frontale éteinte autour du cou, prête si besoin. Il ne dit rien depuis dix minutes. C'est reposant, d'une certaine façon.`)
          ] };
        }
        if (s.flags.leah_knows) {
          return { blocks: [
            n(`Ton téléphone vibre une fois dans ta poche — un message de Léa : "Je dors pas tant que t'as pas répondu. Sois prudente." Tu le remets en silencieux et tu continues.`, true)
          ] };
        }
        return { blocks: [
          n(`Personne ne sait où tu es, à cette heure, dans ces bois. Tu essaies de ne pas y penser.`)
        ] };
      }},
      n(`Tu quittes le sentier balisé à la hauteur du vieux préau. La brume monte du sol, comme la nuit du lac, comme la nuit de Camille.`),
      n(`À travers les arbres nus, la silhouette de la chapelle se découpe, noire sur noir — sauf une chose. Un vitrail, côté nord, éclairé de l'intérieur. Une lumière basse, orangée. Des bougies, pas de l'électricité.`, true)
    ],
    continue: 'ep4_chapelle_dehors'
  },

  ep4_chapelle_dehors: {
    bg: 'chapelle',
    tag: 'Dimanche · 23h10 · Chapelle',
    episode: 'Épisode 4 · La chapelle',
    blocks: [
      n(`Tu longes le mur extérieur, dos contre la pierre froide. Le contour d'une porte latérale, côté nord — entrebâillée, un centimètre, pas plus.`),
      n(`De l'intérieur, des voix. Basses, régulières, presque chantées. Tu ne distingues pas les mots.`, true),
      n(`Une odeur de cire chaude passe par l'interstice de la porte.`)
    ],
    choices: [
      {
        label: `Je me glisse par la porte latérale, doucement.`,
        next: 'ep4_chapelle_interieur',
        effects: { stats: { instinct: +2 } }
      },
      {
        label: `Je fais d'abord le tour, chercher un meilleur angle — une fenêtre basse, à l'arrière.`,
        next: 'ep4_chapelle_interieur',
        effects: { stats: { sang_froid: +2 }, flags: { window_view: true } }
      }
    ]
  },

  ep4_chapelle_interieur: {
    bg: 'chapelle',
    tag: 'Dimanche · 23h15 · Intérieur de la chapelle',
    episode: 'Épisode 4 · La chapelle',
    blocks: [
      n(`Ce que tu vois te coupe le souffle, littéralement — tu retiens ta respiration sans l'avoir décidé.`),
      n(`Une douzaine de silhouettes, capes sombres, capuches relevées, disposées en cercle autour de l'autel. Des bougies partout, plantées à même la pierre. Sur le mur du fond, tendu comme une bannière, un tissu brodé d'or : une tête de loup, la même que sur la chevalière qu'Inès t'a montrée.`, true),
      n(`Sur l'autel, un registre ouvert, relié de cuir noir. Trop loin pour lire. Trop loin pour être sûre que ce que tu crois voir — des noms, des dates, des croix à côté de certains — est bien ce que c'est.`, true),
      b(`Personne ne t'a encore vue. Le cercle est tourné vers l'autel, pas vers la porte.`)
    ],
    continue: 'ep4_chapelle_marek'
  },

  ep4_chapelle_marek: {
    bg: 'chapelle',
    tag: 'Dimanche · 23h17 · Intérieur de la chapelle',
    episode: 'Épisode 4 · La chapelle',
    blocks: [
      n(`Une des silhouettes bouge — s'écarte légèrement du cercle, capuche toujours relevée. La carrure, la façon de porter les épaules, la démarche lente et lourde d'un boxeur qui économise chaque geste.`),
      // La reconnaissance certaine ne tient que si la joueuse a effectivement rencontré Marek
      // (path_marek en ep1, ou la rencontre scriptée ep2_libre_marek) — state.met.marek le garantit.
      { type: 'dynamic', fn: (s) => {
        if (s.met.marek) {
          return { blocks: [
            n(`Tu la reconnaîtrais entre mille. Tu l'as vue traverser une cour de la même façon, essuyer la sueur de sa nuque de la même façon, s'arrêter pile comme ça, une seconde de trop, avant de reprendre sa place.`, true),
            b(`Marek. Ou quelqu'un qui lui ressemble à s'y méprendre, dans cette lumière, à cette distance, dans cette peur.`)
          ] };
        }
        return { blocks: [
          n(`Quelque chose dans cette carrure te dit un vague souvenir — un visage croisé une fois, sans nom, dans un couloir ou une file d'attente.`, true),
          b(`Impossible d'en être sûre. Trop loin, trop peu de lumière, aucun nom à mettre dessus.`)
        ] };
      }},
      n(`Tu n'as pas le temps d'en être sûre. Il te faut décider, maintenant.`, true)
    ],
    choices: [
      {
        label: `Je m'approche encore. Il me faut une preuve, une photo, n'importe quoi.`,
        next: 'ep4_fuite',
        effects: { stats: { instinct: +3, sang_froid: +1 }, flags: { tried_proof: true } }
      },
      {
        label: `Je recule doucement. Je ne prends pas ce risque ce soir.`,
        next: 'ep4_fuite',
        effects: { stats: { sang_froid: +3 } }
      },
      {
        label: `J'appelle son nom, à voix basse. « Marek ? »`,
        next: 'ep4_fuite',
        effects: { stats: { instinct: +2 }, aff: { marek: +2 }, flags: { called_marek: true } },
        requires: (s) => s.met.marek,
        hint: 'Il faut le reconnaître pour ça'
      }
    ]
  },

  ep4_fuite: {
    bg: 'lac',
    tag: 'Dimanche · 23h20 · Fuite',
    episode: 'Épisode 4 · La chapelle',
    blocks: [
      { type: 'dynamic', fn: (s) => {
        if (s.flags.called_marek) {
          return { blocks: [
            n(`La silhouette se fige. La capuche pivote, lente, vers l'endroit exact où tu te tiens — comme si le nom l'avait touchée physiquement.`),
            n(`Tu ne restes pas pour voir la suite. Tu recules, tu trébuches sur une racine, tu te rattrapes, tu cours.`, true)
          ] };
        }
        if (s.flags.tried_proof) {
          return { blocks: [
            n(`Ton téléphone capture trois images tremblées avant qu'une bougie ne vacille trop fort, renversée par un courant d'air — la porte, ta porte, qui a bougé de quelques centimètres de plus que prévu.`),
            n(`Une tête se tourne. Tu ne restes pas pour savoir laquelle. Tu cours.`, true)
          ] };
        }
        return { blocks: [
          n(`Tu recules, un pas après l'autre, sans bruit. La porte se referme sous ta main, aussi doucement qu'elle s'était ouverte.`),
          n(`Personne ne t'a vue. Tu en es presque sûre. Presque.`, true)
        ] };
      }},
      n(`Tu ne t'arrêtes de courir qu'à la grille du campus, poumons en feu, mains qui tremblent trop pour composer un code sur ton téléphone.`),
      n(`Tu t'adosses au mur froid. Tu respires. Tu penses à la bannière brodée d'or, à la tête de loup, à la silhouette qui s'écartait du cercle.`, true),
      b(`Était-ce vraiment lui ? Tu ne sais pas. Tu ne sais plus si tu veux savoir.`),
      b(`Fin de l'épisode 4.`)
    ],
    continue: 'ep4_cliffhanger'
  },

  ep4_cliffhanger: { type: 'cliffhanger' },
});
