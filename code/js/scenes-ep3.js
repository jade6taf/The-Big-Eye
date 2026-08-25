Object.assign(scenes, {
  // ============================================================
  //              ÉPISODE 3 — CE QUE LES VIVANTS SAVENT
  // ============================================================

  ep3_intro: {
    bg: 'residence_couloir',
    tag: 'Mardi · 7h30',
    episode: 'Épisode 3 · Ce que les vivants savent',
    // Même convention que ep1_scene3_marek : "Le mec" est neutre dans SPEAKER_TO_LI,
    // anonLi révèle le portrait d'Ilyan dès sa première ligne, avant même qu'il donne son nom.
    anonLi: () => 'ilyan',
    blocks: [
      n(`Tu ouvres ta porte à 7h30. Tu as dormi trois heures.`),
      // Ilyan n'est établi comme voisin d'en face (215) que sur la route ingénieur
      // (ep1_scene1_couloir) — sur les autres cursus, ce rôle est tenu par Nathan ou
      // Adrien, et state.met.ilyan n'est même pas garanti. On adapte donc la scène
      // plutôt que de présumer une relation qui n'existe pas forcément.
      { type: 'dynamic', fn: (s) => {
        if (s.cursus === 'ingenieur') {
          return { blocks: [
            n(`En face de toi, la 215. Ilyan est déjà là, adossé au chambranle de sa propre porte, bras croisés. Il ne dort pas non plus.`),
            d('Ilyan', `Café ?`),
            d('Toi', `Où ?`),
            d('Ilyan', `Chez moi. C'est plus sûr.`),
            b(`Il pousse sa porte du dos, te laisse passer.`)
          ] };
        }
        if (s.met.ilyan) {
          return { blocks: [
            n(`Dans le couloir, quelqu'un t'attend — Ilyan, adossé au mur, bras croisés. Il ne dort pas non plus.`),
            d('Ilyan', `Café ? J'habite pas loin. C'est plus sûr d'en parler chez moi.`),
            b(`Il se met en marche sans attendre ta réponse. Tu le suis.`)
          ] };
        }
        return { blocks: [
          n(`Un type t'attend dans le couloir, à quelques portes de la tienne. Cheveux noirs mi-longs attachés bas, clé USB autour du cou. Tu ne l'as jamais vraiment rencontré — un visage croisé une ou deux fois, jusqu'ici.`, true),
          d('Le mec', `Le mot sous ta porte. Le message à 23h47.`),
          b(`Tu te fige.`),
          d('Toi', `Comment tu sais ça ?`),
          d('Le mec', `Parce que c'est moi qui l'ai envoyé. Ilyan. On s'est jamais vraiment parlé, mais je te regarde depuis un moment — pas comme tu crois. Café ? C'est plus sûr d'en parler chez moi.`, 'tension'),
          b(`Tu hésites une seconde. Puis tu le suis.`)
        ] };
      }}
    ],
    continue: 'ep3_chez_ilyan'
  },

  ep3_chez_ilyan: {
    bg: 'chambre',
    tag: 'Mardi · 7h40 · Chez Ilyan',
    episode: 'Épisode 3 · Ce que les vivants savent',
    blocks: [
      n(`Sa chambre est minuscule.`),
      n(`Le lit fait au carré. Un bureau qui prend tout un mur, deux écrans allumés, un troisième portable, un serveur qui ronronne sous la table.`),
      n(`Rien aux murs. Aucune photo, aucun poster, aucune plante. Sur l'étagère : trois livres et une pile de cahiers noirs.`, true),
      d('Ilyan', `Assieds-toi où tu peux.`),
      n(`Tu prends la seule chaise, en cuir noir. Il te tend un café dans une tasse blanche sans logo.`, true),
      d('Ilyan', `Le mot d'hier. Tu l'as encore ?`),
      { type: 'dynamic', fn: (s) => {
        if (s.flags.kept_note) {
          return { blocks: [
            d('Toi', `Oui.`),
            n(`Tu le sors. Tu lui tends.`),
            b(`Il ne le touche pas. Il le regarde longuement.`),
            d('Ilyan', `Écriture d'homme. Adulte. Droitier. Encre standard, papier standard — impossible à tracer.`, 'tension'),
            d('Ilyan', `Mais le message est standard aussi. Ils l'utilisent depuis vingt ans. Six mots exactement. « Arrête de poser des questions. » Toujours cette formulation.`, 'tension')
          ] };
        }
        return { blocks: [
          d('Toi', `Non. Je l'ai détruit.`),
          b(`Il te regarde. Un demi-hochement de tête.`),
          d('Ilyan', `Bien. C'est ce que j'aurais fait.`, 'sourire'),
          d('Ilyan', `Le message est standard. Ils l'utilisent depuis vingt ans. Six mots exactement. « Arrête de poser des questions. » Toujours la même formulation.`, 'tension')
        ] };
      }},
      d('Toi', `Qui, "ils" ?`),
      b(`Ilyan pivote sa chaise, se lève, va à l'étagère. Prend un des cahiers noirs. Revient. Pose le cahier ouvert devant toi.`),
      n(`Des dizaines de noms. Des dates. Des flèches entre eux. Des surlignages.`, true),
      n(`Trois noms sont entourés en rouge. Un des trois est barré : "décédé 2021".`, true),
      d('Ilyan', `Ils s'appellent La Meute. Ils existent depuis 1974, l'année où le campus a été fondé. Ils recrutent dans les trois écoles d'élite — Commerce, Droit, Médecine. Un membre par promo, parfois deux.`, 'tension'),
      d('Ilyan', `Ils font passer une épreuve d'initiation. Certaines années c'est bénin. D'autres années, non.`),
      d('Ilyan', `Camille était sortie avec un des trois entourés en rouge il y a six mois. Elle a rompu. Il a mal pris.`),
      b(`Il te laisse le temps de regarder le cahier.`),
      d('Ilyan', `Je fais ça depuis trois ans. Depuis qu'un de mes amis est mort dans des circonstances qu'on m'a présentées comme un suicide et que je n'ai jamais crues.`),
      d('Toi', `Pourquoi tu me montres tout ça ?`),
      d('Ilyan', `Parce que t'as pas dormi cette nuit et que t'aurais dû. Parce que t'as un mot sous ta porte et que ça veut dire qu'ils te regardent déjà.`, 'tension'),
      d('Ilyan', `Et parce que je peux pas continuer tout seul.`)
    ],
    choices: [
      {
        label: `« D'accord. On travaille ensemble. Dis-moi ce qu'il te faut. »`,
        next: 'ep3_cliffhanger',
        effects: { stats: { instinct: +3, sang_froid: +2 }, aff: { ilyan: +6 }, flags: { ilyan_alliance: true }, route: 'enqueteuse' }
      },
      {
        label: `« Pourquoi tu ne vas pas à la police ? »`,
        next: 'ep3_ilyan_police',
        effects: { stats: { sang_froid: +2 } }
      },
      {
        label: `« Je ne peux pas. C'est trop pour moi. »`,
        next: 'ep3_ilyan_refus',
        effects: { stats: { sang_froid: +3 }, flags: { refused_ilyan: true } }
      }
    ]
  },

  ep3_ilyan_police: {
    bg: 'chambre',
    tag: 'Mardi · Chambre 215',
    episode: 'Épisode 3 · Ce que les vivants savent',
    blocks: [
      d('Ilyan', `Deux des trois entourés en rouge sont fils de haut fonctionnaire de l'Intérieur.`),
      d('Ilyan', `Le troisième — celui qui est mort — est le fils d'un procureur général qui a fait carrière à Paris depuis.`),
      d('Ilyan', `Il est mort d'une "chute accidentelle" au moment où il commençait à parler. L'enquête a été classée en huit jours.`, 'tension'),
      d('Ilyan', `La police, c'est pas la solution. La police, c'est le problème.`),
      b(`Il te laisse trois secondes pour intégrer.`),
      d('Ilyan', `Alors ?`)
    ],
    choices: [
      {
        label: `« OK. On travaille ensemble. »`,
        next: 'ep3_cliffhanger',
        effects: { stats: { instinct: +3, sang_froid: +2 }, aff: { ilyan: +6 }, flags: { ilyan_alliance: true }, route: 'enqueteuse' }
      },
      {
        label: `« Je réfléchis. Laisse-moi la journée. »`,
        next: 'ep3_cliffhanger',
        effects: { stats: { sang_froid: +2, instinct: +1 }, aff: { ilyan: +2 }, flags: { ilyan_thinking: true } }
      }
    ]
  },

  ep3_ilyan_refus: {
    bg: 'chambre',
    tag: 'Mardi · Chambre 215',
    episode: 'Épisode 3 · Ce que les vivants savent',
    blocks: [
      b(`Il te regarde longtemps. Il ne s'énerve pas.`),
      d('Ilyan', `Je comprends.`),
      d('Ilyan', `Mais tu vas quand même être en danger, que tu m'aides ou pas. Ils ont laissé le mot sous ta porte, pas la mienne.`, 'tension'),
      d('Ilyan', `Si tu changes d'avis, tu sais où j'habite.`),
      n(`Il te raccompagne à la porte. Il ferme derrière toi doucement.`, true)
    ],
    continue: 'ep3_cliffhanger'
  },

  ep3_cliffhanger: {
    bg: 'campus_grille',
    tag: 'Mardi · Nuit',
    episode: 'Épisode 3 · Ce que les vivants savent',
    blocks: [
      n(`Cette semaine passe.`),
      n(`Tu vas en cours. Tu manges avec Léa. Tu croises les LI selon tes routes.`),
      n(`Le silence de la direction reste total. Camille n'existe plus dans les conversations officielles.`, true),
      n(`Le samedi soir, tu marches seule sur le parvis, tard, vers minuit. Le campus est presque vide.`),
      n(`Une voiture noire passe lentement à ton niveau, ralentit. La vitre arrière descend d'un centimètre.`, true),
      n(`Personne ne parle. La vitre remonte. La voiture continue.`, true),
      // "Tu la connaissais déjà" ne tient que si la joueuse a vu/filmé la plaque au lac en
      // épisode 1 (flags.has_video) — sinon on garde le malaise sans fausse certitude.
      { type: 'dynamic', fn: (s) => {
        if (s.flags.has_video) {
          return { blocks: [
            n(`Tu retiens la plaque, cette fois. Tu la connaissais déjà.`, true),
            b(`C'est la même que la nuit où Camille est partie.`)
          ] };
        }
        return { blocks: [
          n(`Tu retiens la plaque, cette fois, sans savoir pourquoi ce détail te glace autant.`, true),
          b(`Quelque chose en toi est certain de l'avoir déjà vue. Tu ne saurais pas dire où.`)
        ] };
      }},
      b(`Fin de l'épisode 3.`),
      n(`À suivre — Épisode 4 · La chapelle`, true)
    ],
    continue: 'ep3_end'
  },

  ep3_end: { type: 'cliffhanger' },
});
