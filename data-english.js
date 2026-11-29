// ============================================================
//  ENAC EPL/S – Anglais (English) Question Bank
//  200+ QCM questions · 5 options (A-E) · 1 correct answer
//  Questions in English · Explanations in French
// ============================================================

window.ENGLISH_DATA = {
  english: {
    name: "Anglais",
    program: "Anglais général et aéronautique",
    chapters: [
      // =====================================================
      //  CHAPTER 1 – Grammar: Tenses
      // =====================================================
      {
        id: "grammar_tenses",
        name: "Grammar - Tenses",
        icon: "📝",
        theory: `<h2>Les temps en anglais – Résumé complet</h2>

<h3>1. Present Simple vs Present Continuous</h3>
<p>Le <strong>present simple</strong> exprime des habitudes, des vérités générales et des faits permanents. Il se forme avec la base verbale (+ <em>-s</em> à la 3e personne du singulier) : <em>She works every day.</em></p>
<p>Le <strong>present continuous</strong> (be + V-ing) décrit une action en cours au moment où l'on parle, ou une situation temporaire : <em>She is working right now.</em> On l'utilise aussi pour des projets futurs déjà organisés : <em>I am flying to Paris tomorrow.</em></p>
<p><strong>Attention :</strong> Certains verbes dits « stative verbs » ne se mettent normalement pas au continuous : <em>know, believe, want, need, belong, seem, mean</em>.</p>

<h3>2. Past Simple vs Past Continuous</h3>
<p>Le <strong>past simple</strong> décrit des actions terminées dans le passé à un moment précis : <em>The plane landed at 14:00.</em> Les verbes réguliers prennent <em>-ed</em>, les irréguliers ont une forme propre (<em>went, flew, took</em>).</p>
<p>Le <strong>past continuous</strong> (was/were + V-ing) exprime une action en cours dans le passé, souvent interrompue par une autre action au past simple : <em>I was reading when the phone rang.</em></p>

<h3>3. Present Perfect vs Past Simple</h3>
<p>Le <strong>present perfect</strong> (have/has + past participle) relie le passé au présent. On l'utilise pour :</p>
<ul>
  <li>Une expérience de vie : <em>I have visited 20 countries.</em></li>
  <li>Un résultat présent d'une action passée : <em>She has lost her passport.</em> (elle ne l'a toujours pas)</li>
  <li>Avec <em>since</em> (point de départ) et <em>for</em> (durée) : <em>I have lived here since 2010 / for 14 years.</em></li>
</ul>
<p>Le <strong>past simple</strong> s'utilise quand le moment passé est précisé ou terminé : <em>I visited Japan last year.</em></p>
<p><strong>Piège fréquent :</strong> En français, le passé composé ressemble au present perfect, mais en anglais <em>yesterday, last week, in 2019</em> imposent le past simple.</p>

<h3>4. Past Perfect</h3>
<p>Le <strong>past perfect</strong> (had + past participle) exprime l'antériorité dans le passé : une action qui s'est produite AVANT une autre action passée. <em>When I arrived, the meeting had already started.</em></p>

<h3>5. Future Tenses</h3>
<ul>
  <li><strong>Will + BV :</strong> décision spontanée, prédiction, promesse. <em>I'll help you.</em></li>
  <li><strong>Be going to + BV :</strong> intention préalable, prédiction basée sur des indices. <em>Look at those clouds – it's going to rain.</em></li>
  <li><strong>Present continuous :</strong> arrangement futur déjà organisé. <em>We are meeting at 9 tomorrow.</em></li>
</ul>

<h3>6. Conditionnels (voir aussi chapitre dédié)</h3>
<p>Les conditionnels utilisent différents temps pour exprimer des degrés de probabilité :</p>
<ul>
  <li><strong>1st conditional :</strong> If + present simple, will + BV (situation réelle/probable)</li>
  <li><strong>2nd conditional :</strong> If + past simple, would + BV (situation irréelle au présent)</li>
  <li><strong>3rd conditional :</strong> If + past perfect, would have + PP (situation irréelle au passé)</li>
</ul>

<h3>Erreurs fréquentes à l'ENAC</h3>
<p>Les QCM de l'ENAC testent souvent la différence entre present perfect et past simple, l'utilisation du past perfect pour l'antériorité, et les nuances entre will et going to. Faites attention aux marqueurs temporels (<em>since, for, ago, already, yet, just</em>) qui vous guident vers le bon temps.</p>`,
        courseQuestions: [
          { id: "present_perfect", front: "Quand employer le present perfect plutôt que le past simple ?", back: "Le present perfect relie une action passée au présent (bilan, résultat, expérience ou durée non achevée). Le past simple s’emploie avec un moment passé terminé et daté, comme yesterday ou last year." },
          { id: "future_forms", front: "Comment distinguer will, be going to et le present continuous pour parler du futur ?", back: "Will exprime souvent une décision spontanée, une promesse ou une prédiction ; be going to une intention déjà formée ou une prédiction fondée sur des indices ; le present continuous un arrangement déjà organisé. Le contexte peut autoriser plusieurs formes." }
        ],
        questions: [
          {
            id: "eng_tenses_1",
            question: "Choose the correct answer: 'She _____ in London for five years before moving to Paris.'",
            options: ["A) lives", "B) has lived", "C) had lived", "D) has been living", "E) will live"],
            correct: [2],
            explanation: "On utilise le past perfect ('had lived') car l'action de vivre à Londres s'est terminée AVANT une autre action passée (le déménagement à Paris). Le past perfect exprime l'antériorité dans le passé.",
            difficulty: 2,
            tags: ["past perfect", "tenses"]
          },
          {
            id: "eng_tenses_2",
            question: "Which sentence is correct?",
            options: [
              "A) I am knowing the answer.",
              "B) I know the answer.",
              "C) I am know the answer.",
              "D) I do knowing the answer.",
              "E) I have know the answer."
            ],
            correct: [1],
            explanation: "'Know' est un verbe d'état (stative verb) qui ne se met pas au present continuous. On dit 'I know', jamais 'I am knowing'. D'autres verbes d'état : believe, want, need, belong, seem.",
            difficulty: 1,
            tags: ["present simple", "stative verbs"]
          },
          {
            id: "eng_tenses_3",
            question: "'Look at those dark clouds! It _____ rain.'",
            options: ["A) will", "B) is going to", "C) shall", "D) is about", "E) would"],
            correct: [1],
            explanation: "On utilise 'be going to' pour une prédiction basée sur des indices visibles (ici, les nuages noirs). 'Will' s'utilise pour des prédictions générales sans indice concret. C'est un piège classique de l'ENAC.",
            difficulty: 2,
            tags: ["future", "going to vs will"]
          },
          {
            id: "eng_tenses_4",
            question: "'I _____ my homework yet. I'll finish it tonight.'",
            options: [
              "A) didn't finish",
              "B) don't finish",
              "C) haven't finished",
              "D) hadn't finished",
              "E) won't finish"
            ],
            correct: [2],
            explanation: "On utilise le present perfect avec 'yet' (pas encore) car l'action est liée au présent : le devoir n'est toujours pas terminé. 'Yet' est un marqueur du present perfect dans les phrases négatives et interrogatives.",
            difficulty: 1,
            tags: ["present perfect", "yet"]
          },
          {
            id: "eng_tenses_5",
            question: "'When I arrived at the airport, the plane _____ already _____.'",
            options: [
              "A) has ... departed",
              "B) had ... departed",
              "C) was ... departing",
              "D) did ... depart",
              "E) would ... depart"
            ],
            correct: [1],
            explanation: "Le past perfect ('had departed') est nécessaire ici car le départ de l'avion a eu lieu AVANT l'arrivée à l'aéroport (deux actions passées, l'une antérieure à l'autre). 'Already' renforce l'idée d'antériorité.",
            difficulty: 2,
            tags: ["past perfect", "already"]
          },
          {
            id: "eng_tenses_6",
            question: "'She _____ tennis every Saturday morning.'",
            options: ["A) plays", "B) is playing", "C) has played", "D) played", "E) will play"],
            correct: [0],
            explanation: "'Every Saturday morning' indique une habitude régulière → present simple. Le present continuous décrirait une action en cours, pas une routine.",
            difficulty: 1,
            tags: ["present simple", "habits"]
          },
          {
            id: "eng_tenses_7",
            question: "'I _____ this book since last month and I'm only halfway through.'",
            options: [
              "A) read",
              "B) am reading",
              "C) have been reading",
              "D) was reading",
              "E) had read"
            ],
            correct: [2],
            explanation: "Le present perfect continuous ('have been reading') exprime une action qui a commencé dans le passé ('since last month') et qui continue encore au moment présent. 'Since' est un marqueur clé ici.",
            difficulty: 2,
            tags: ["present perfect continuous", "since"]
          },
          {
            id: "eng_tenses_8",
            question: "'By the time we get to the cinema, the film _____.'",
            options: [
              "A) will start",
              "B) will have started",
              "C) starts",
              "D) is starting",
              "E) has started"
            ],
            correct: [1],
            explanation: "Le future perfect ('will have started') exprime une action qui sera terminée AVANT un moment futur. 'By the time we get there' fixe ce point futur. Le film aura déjà commencé quand nous arriverons.",
            difficulty: 3,
            tags: ["future perfect", "by the time"]
          },
          {
            id: "eng_tenses_9",
            question: "'While the pilot _____ the aircraft, a warning light came on.'",
            options: [
              "A) taxied",
              "B) was taxiing",
              "C) has taxied",
              "D) taxes",
              "E) had taxied"
            ],
            correct: [1],
            explanation: "Le past continuous ('was taxiing') décrit l'action en cours (le roulage) qui a été interrompue par un événement ponctuel au past simple ('came on'). Structure classique : while + past continuous, past simple.",
            difficulty: 2,
            tags: ["past continuous", "while"]
          },
          {
            id: "eng_tenses_10",
            question: "'We _____ in this city since 2015.'",
            options: [
              "A) live",
              "B) lived",
              "C) are living",
              "D) have lived",
              "E) had lived"
            ],
            correct: [3],
            explanation: "'Since 2015' indique un point de départ dans le passé avec un lien au présent → present perfect ('have lived'). La personne vit toujours dans cette ville. On NE peut PAS utiliser le past simple avec 'since' dans ce contexte.",
            difficulty: 1,
            tags: ["present perfect", "since"]
          },
          {
            id: "eng_tenses_11",
            question: "'I promise I _____ you as soon as I land.'",
            options: [
              "A) call",
              "B) am calling",
              "C) will call",
              "D) am going to call",
              "E) called"
            ],
            correct: [2],
            explanation: "'Will' s'utilise pour les promesses spontanées. 'I promise I will call' est la structure correcte. Notez aussi : après 'as soon as' (conjonction de temps), on utilise le présent, pas le futur.",
            difficulty: 1,
            tags: ["will", "promises"]
          },
          {
            id: "eng_tenses_12",
            question: "'The aircraft _____ 35,000 feet when the turbulence began.'",
            options: [
              "A) has reached",
              "B) reaches",
              "C) had reached",
              "D) was reaching",
              "E) will reach"
            ],
            correct: [2],
            explanation: "Le past perfect ('had reached') montre que l'avion avait DÉJÀ atteint 35 000 pieds AVANT que la turbulence ne commence. L'antériorité dans le passé exige le past perfect.",
            difficulty: 2,
            tags: ["past perfect", "aviation"]
          },
          {
            id: "eng_tenses_13",
            question: "'_____ you ever _____ to the United States?'",
            options: [
              "A) Did ... go",
              "B) Have ... been",
              "C) Were ... going",
              "D) Had ... been",
              "E) Are ... going"
            ],
            correct: [1],
            explanation: "Pour demander si quelqu'un a eu l'expérience de visiter un lieu dans sa vie, on utilise le present perfect avec 'ever' : 'Have you ever been to...?' C'est une question sur l'expérience de vie sans moment passé précisé.",
            difficulty: 1,
            tags: ["present perfect", "ever", "experience"]
          },
          {
            id: "eng_tenses_14",
            question: "'At this time tomorrow, the crew _____ the pre-flight checks.'",
            options: [
              "A) will do",
              "B) will be doing",
              "C) will have done",
              "D) are doing",
              "E) do"
            ],
            correct: [1],
            explanation: "Le future continuous ('will be doing') décrit une action qui sera en cours à un moment précis du futur ('at this time tomorrow'). On imagine l'équipage en train de faire les vérifications demain à cette heure.",
            difficulty: 2,
            tags: ["future continuous"]
          },
          {
            id: "eng_tenses_15",
            question: "'She _____ three cups of coffee so far today.'",
            options: [
              "A) drank",
              "B) drinks",
              "C) has drunk",
              "D) was drinking",
              "E) had drunk"
            ],
            correct: [2],
            explanation: "'So far today' relie le passé au moment présent → present perfect ('has drunk'). La journée n'est pas finie, l'action a un lien avec le présent. 'Drunk' est le participe passé irrégulier de 'drink'.",
            difficulty: 2,
            tags: ["present perfect", "so far"]
          },
          {
            id: "eng_tenses_16",
            question: "'If the weather _____ good tomorrow, we'll go for a walk.'",
            options: [
              "A) will be",
              "B) is",
              "C) would be",
              "D) was",
              "E) has been"
            ],
            correct: [1],
            explanation: "Dans le premier conditionnel (1st conditional), la subordonnée en 'if' prend le present simple, PAS le futur. 'If the weather is good' (et non 'will be'). C'est une erreur très fréquente chez les francophones.",
            difficulty: 1,
            tags: ["first conditional", "if clause"]
          },
          {
            id: "eng_tenses_17",
            question: "'He _____ for two hours when his phone suddenly died.'",
            options: [
              "A) drove",
              "B) was driving",
              "C) had been driving",
              "D) has been driving",
              "E) drives"
            ],
            correct: [2],
            explanation: "Le past perfect continuous ('had been driving') exprime une action en cours depuis un certain temps AVANT un événement passé. 'For two hours' indique la durée, et 'suddenly died' est l'événement interrupteur au passé.",
            difficulty: 3,
            tags: ["past perfect continuous"]
          },
          {
            id: "eng_tenses_18",
            question: "'The control tower _____ the pilot that the runway was clear.'",
            options: [
              "A) tells",
              "B) told",
              "C) has told",
              "D) is telling",
              "E) will tell"
            ],
            correct: [1],
            explanation: "Le contexte est entièrement au passé ('was clear'), donc on utilise le past simple 'told'. Le past simple est le temps narratif de base pour raconter des événements passés terminés.",
            difficulty: 1,
            tags: ["past simple", "aviation"]
          }
        ]
      },

      // =====================================================
      //  CHAPTER 2 – Grammar: Modal Verbs
      // =====================================================
      {
        id: "grammar_modals",
        name: "Grammar - Modal Verbs",
        icon: "🔧",
        theory: `<h2>Les verbes modaux en anglais – Cours complet</h2>

<h3>Introduction</h3>
<p>Les verbes modaux (modal verbs) sont des auxiliaires qui modifient le sens du verbe principal. Ils expriment la capacité, la permission, l'obligation, la probabilité, le conseil, etc. Ils sont toujours suivis d'un <strong>infinitif sans « to »</strong> (sauf « ought to » et « have to »).</p>

<h3>1. Can / Could / Be able to (Capacité et permission)</h3>
<p><strong>Can</strong> exprime la capacité au présent ou la permission informelle : <em>I can swim. Can I sit here?</em></p>
<p><strong>Could</strong> exprime la capacité au passé ou une suggestion polie : <em>She could speak French when she was young. Could you help me?</em></p>
<p><strong>Be able to</strong> remplace « can » quand on a besoin d'un infinitif, d'un gérondif, ou d'un present perfect : <em>I have been able to fix it.</em> (On ne peut pas dire *I have could fix it.)</p>
<p><strong>Attention :</strong> « could » au passé signifie la capacité générale, mais pour une réussite ponctuelle, on utilise « managed to » ou « was able to » : <em>The fire was bad, but we managed to escape.</em></p>

<h3>2. Must / Have to / Need to (Obligation)</h3>
<p><strong>Must</strong> exprime une obligation personnelle, interne (l'énonciateur impose) : <em>I must study harder.</em> Il exprime aussi la forte probabilité : <em>She's not answering – she must be asleep.</em></p>
<p><strong>Have to</strong> exprime une obligation externe (règle, loi) : <em>Pilots have to pass medical exams every year.</em></p>
<p><strong>Must not (mustn't)</strong> = interdiction. <strong>Don't have to</strong> = absence d'obligation (pas obligé). Cette distinction est un piège classique !</p>
<p><strong>Need to</strong> s'utilise comme « have to » pour la nécessité. « Needn't » (sans to) = pas nécessaire : <em>You needn't worry.</em></p>

<h3>3. Should / Ought to (Conseil)</h3>
<p><strong>Should</strong> donne un conseil ou exprime ce qui est souhaitable : <em>You should wear a seatbelt.</em></p>
<p><strong>Ought to</strong> est plus formel, avec le même sens : <em>She ought to apologise.</em></p>
<p><strong>Should have + PP</strong> exprime un regret (quelque chose qu'on aurait dû faire) : <em>I should have checked the fuel before takeoff.</em></p>

<h3>4. May / Might (Possibilité et permission)</h3>
<p><strong>May</strong> exprime la possibilité (environ 50 %) ou la permission formelle : <em>It may rain. May I leave?</em></p>
<p><strong>Might</strong> exprime une possibilité plus faible (environ 30 %) : <em>He might come, but I doubt it.</em></p>
<p>Au passé, pour exprimer une possibilité non réalisée : <strong>might have + PP</strong> : <em>She might have missed the flight.</em></p>

<h3>5. Would / Used to (Habitudes passées et hypothèses)</h3>
<p><strong>Would</strong> exprime des habitudes passées répétées : <em>When I was young, I would play outside every day.</em></p>
<p><strong>Used to</strong> exprime des habitudes OU des états passés qui ne sont plus vrais : <em>I used to live in Lyon.</em></p>
<p><strong>Différence :</strong> « Would » ne s'utilise PAS pour les états passés. On ne dit pas *I would live in Lyon. On dit « I used to live in Lyon. »</p>

<h3>Erreurs fréquentes à l'ENAC</h3>
<p>L'examen teste souvent : must vs have to, mustn't vs don't have to, could vs was able to, et les modaux au passé (should have, might have, must have). Vérifiez toujours le sens exact du modal dans le contexte donné.</p>`,
        courseQuestions: [
          { id: "must_not", front: "Quelle différence entre mustn’t et don’t have to ?", back: "Mustn’t exprime une interdiction. Don’t have to exprime l’absence d’obligation : on peut le faire, mais ce n’est pas nécessaire." },
          { id: "past_advice", front: "Comment exprimer un reproche ou un regret sur une action passée avec should ?", back: "Should have + participe passé exprime qu’une action aurait dû être faite ; shouldn’t have + participe passé qu’elle n’aurait pas dû l’être." }
        ],
        questions: [
          {
            id: "eng_modals_1",
            question: "Choose the correct answer: 'You _____ drive without a licence. It's against the law.'",
            options: ["A) don't have to", "B) mustn't", "C) needn't", "D) shouldn't", "E) might not"],
            correct: [1],
            explanation: "'Mustn't' exprime une interdiction. Conduire sans permis est interdit par la loi. 'Don't have to' signifierait qu'il n'est pas nécessaire de conduire sans permis (absence d'obligation), ce qui est un contresens ici.",
            difficulty: 1,
            tags: ["must", "prohibition"]
          },
          {
            id: "eng_modals_2",
            question: "'He _____ be at home – his car is in the driveway.'",
            options: ["A) can", "B) should", "C) must", "D) would", "E) may"],
            correct: [2],
            explanation: "'Must' exprime ici la quasi-certitude basée sur un indice (la voiture dans l'allée). Ce n'est pas une obligation mais une déduction logique forte. 'May' exprimerait seulement une possibilité (~50 %), trop faible ici.",
            difficulty: 2,
            tags: ["must", "deduction"]
          },
          {
            id: "eng_modals_3",
            question: "'When she was a child, she _____ climb trees very well.'",
            options: ["A) can", "B) could", "C) was able", "D) might", "E) must"],
            correct: [1],
            explanation: "'Could' exprime la capacité générale dans le passé. Quand elle était enfant, elle SAVAIT grimper aux arbres (capacité habituelle). Pour une réussite ponctuelle spécifique, on utiliserait 'was able to' ou 'managed to'.",
            difficulty: 1,
            tags: ["could", "past ability"]
          },
          {
            id: "eng_modals_4",
            question: "'You _____ bring lunch – the company will provide it.'",
            options: ["A) mustn't", "B) can't", "C) don't have to", "D) shouldn't", "E) won't"],
            correct: [2],
            explanation: "'Don't have to' exprime l'absence d'obligation : ce n'est pas nécessaire d'apporter un déjeuner car l'entreprise le fournit. 'Mustn't' signifierait une interdiction, ce qui est incorrect ici.",
            difficulty: 1,
            tags: ["don't have to", "no obligation"]
          },
          {
            id: "eng_modals_5",
            question: "'You _____ have checked the weather forecast before the flight. It was irresponsible not to.'",
            options: ["A) must", "B) would", "C) should", "D) could", "E) might"],
            correct: [2],
            explanation: "'Should have + PP' exprime un reproche ou un regret : vous auriez dû vérifier la météo. L'action n'a pas été faite et c'était une erreur. C'est une forme très testée à l'ENAC.",
            difficulty: 2,
            tags: ["should have", "regret"]
          },
          {
            id: "eng_modals_6",
            question: "'He _____ to work overtime last weekend because of a tight deadline.'",
            options: ["A) must", "B) had", "C) should", "D) ought", "E) could"],
            correct: [1],
            explanation: "'Must' n'a pas de forme passée. Pour exprimer l'obligation au passé, on utilise 'had to'. 'He had to work overtime' = il a été obligé de travailler. C'est un piège classique car on ne peut pas dire *He musted.",
            difficulty: 2,
            tags: ["had to", "past obligation"]
          },
          {
            id: "eng_modals_7",
            question: "'_____ I use your phone, please?'",
            options: ["A) Will", "B) Should", "C) May", "D) Must", "E) Shall"],
            correct: [2],
            explanation: "'May I...?' est la forme polie et formelle pour demander la permission. 'Can I...?' est acceptable mais plus informel. 'Must I' exprimerait une obligation, 'Should I' un conseil, et 'Will I' ne s'utilise pas pour la permission.",
            difficulty: 1,
            tags: ["may", "permission"]
          },
          {
            id: "eng_modals_8",
            question: "Which modal expresses a possible, but not certain, outcome? 'The accident _____ have been avoided if the pilot had followed the standard procedure.'",
            options: ["A) must", "B) should", "C) could", "D) would", "E) can"],
            correct: [2],
            explanation: "'Could have been avoided' exprime une possibilité passée non réalisée : l'accident aurait pu être évité, sans affirmer que cela se serait produit avec certitude. 'Would' exprimerait plutôt le résultat attendu de la condition ; 'must' une déduction et 'should' un jugement de convenance.",
            difficulty: 3,
            tags: ["could have", "past possibility"]
          },
          {
            id: "eng_modals_9",
            question: "'She _____ be French – she speaks with a perfect Parisian accent.'",
            options: ["A) can't", "B) mustn't", "C) must", "D) needn't", "E) shouldn't"],
            correct: [2],
            explanation: "'Must be' exprime une déduction quasi certaine : son accent parfait est un indice fort qu'elle est française. 'Can't be' exprimerait l'impossibilité, 'mustn't' l'interdiction – ce n'est pas le sens ici.",
            difficulty: 1,
            tags: ["must", "deduction"]
          },
          {
            id: "eng_modals_10",
            question: "'When I was young, I _____ go fishing with my grandfather every Sunday.'",
            options: ["A) would", "B) used", "C) could", "D) should", "E) might"],
            correct: [0],
            explanation: "'Would + infinitif' exprime des habitudes passées répétées. 'I would go fishing every Sunday' décrit une routine régulière du passé. 'Used to' serait aussi correct mais nécessiterait 'used to go' (avec 'to').",
            difficulty: 2,
            tags: ["would", "past habits"]
          },
          {
            id: "eng_modals_11",
            question: "'She _____ speak Italian, but she can speak Spanish and Portuguese.'",
            options: ["A) mustn't", "B) shouldn't", "C) can't", "D) needn't", "E) won't"],
            correct: [2],
            explanation: "'Can't' exprime l'incapacité. Elle ne SAIT PAS parler italien (mais elle sait parler espagnol et portugais). 'Mustn't' signifierait l'interdiction, 'shouldn't' un conseil contre, ce qui ne correspond pas au sens.",
            difficulty: 1,
            tags: ["can't", "inability"]
          },
          {
            id: "eng_modals_12",
            question: "'Passengers _____ remain seated until the seatbelt sign is turned off.'",
            options: ["A) would", "B) might", "C) must", "D) could", "E) used to"],
            correct: [2],
            explanation: "'Must' exprime ici une obligation/règle stricte. Les passagers sont TENUS de rester assis. Dans le contexte aéronautique, les consignes de sécurité sont des obligations absolues.",
            difficulty: 1,
            tags: ["must", "obligation", "aviation"]
          },
          {
            id: "eng_modals_13",
            question: "'You _____ to tell him. He already knows.'",
            options: ["A) mustn't", "B) needn't", "C) can't", "D) shouldn't", "E) don't have"],
            correct: [4],
            explanation: "'Don't have to' (absence d'obligation) est correct ici avec le 'to' explicite dans la phrase : 'You don't have to tell him'. Ce n'est pas nécessaire car il sait déjà. 'Needn't' (sans 'to') serait aussi possible.",
            difficulty: 2,
            tags: ["don't have to"]
          },
          {
            id: "eng_modals_14",
            question: "'He _____ have left already. His desk is empty and his coat is gone.'",
            options: ["A) should", "B) might", "C) can", "D) must", "E) would"],
            correct: [3],
            explanation: "'Must have + PP' exprime une déduction quasi certaine au passé. Les indices (bureau vide, manteau parti) rendent cette conclusion presque sûre. 'Might have' serait possible mais exprimerait moins de certitude.",
            difficulty: 2,
            tags: ["must have", "past deduction"]
          },
          {
            id: "eng_modals_15",
            question: "'The co-pilot _____ to land the aircraft after the captain became ill.'",
            options: ["A) could", "B) must", "C) had", "D) should", "E) would"],
            correct: [2],
            explanation: "'Had to' exprime l'obligation au passé. Le copilote a été contraint d'atterrir car le commandant est tombé malade. Rappel : 'must' n'a pas de forme passée, on utilise 'had to' pour l'obligation passée.",
            difficulty: 2,
            tags: ["had to", "past obligation", "aviation"]
          },
          {
            id: "eng_modals_16",
            question: "'You _____ smoke in the aircraft lavatory under any circumstances.'",
            options: ["A) don't have to", "B) needn't", "C) may not", "D) must not", "E) shouldn't"],
            correct: [3],
            explanation: "'Must not' (mustn't) exprime une interdiction absolue. Fumer dans les toilettes de l'avion est strictement interdit. 'Under any circumstances' renforce l'interdiction. 'May not' serait trop faible dans ce contexte de sécurité.",
            difficulty: 1,
            tags: ["must not", "prohibition", "aviation"]
          },
          {
            id: "eng_modals_17",
            question: "'I _____ swim when I was three, but I can now.'",
            options: ["A) can't", "B) couldn't", "C) mustn't", "D) shouldn't", "E) wouldn't"],
            correct: [1],
            explanation: "'Couldn't' est la forme négative passée de 'can' pour l'incapacité. Je ne savais pas nager à trois ans (incapacité générale dans le passé), mais je sais nager maintenant.",
            difficulty: 1,
            tags: ["couldn't", "past inability"]
          }
        ]
      },

      // =====================================================
      //  CHAPTER 3 – Grammar: Articles & Determiners
      // =====================================================
      {
        id: "grammar_articles",
        name: "Grammar - Articles & Determiners",
        icon: "📐",
        theory: `<h2>Articles et déterminants en anglais – Cours complet</h2>

<h3>1. Les articles : A / An / The / Article zéro (Ø)</h3>

<h4>A / An (article indéfini)</h4>
<p>On utilise <strong>a</strong> devant une consonne (ou un son consonne) et <strong>an</strong> devant une voyelle (ou un son voyelle) :</p>
<ul>
  <li><em>a car, a university</em> (« university » commence par le son /j/, une consonne)</li>
  <li><em>an apple, an hour</em> (« hour » : le « h » est muet, le son est /aʊ/)</li>
</ul>
<p>On utilise a/an pour mentionner quelque chose pour la première fois, ou pour parler d'un élément non spécifique : <em>I saw a dog in the street.</em></p>

<h4>The (article défini)</h4>
<p><strong>The</strong> s'utilise quand l'interlocuteur sait de quoi on parle :</p>
<ul>
  <li>Déjà mentionné : <em>I saw a dog. The dog was friendly.</em></li>
  <li>Unique en son genre : <em>the sun, the Earth, the sky</em></li>
  <li>Avec un complément qui précise : <em>the book on the table</em></li>
  <li>Superlatifs et ordinaux : <em>the best, the first</em></li>
</ul>

<h4>Article zéro (Ø)</h4>
<p>Pas d'article devant :</p>
<ul>
  <li>Les noms indénombrables ou pluriels utilisés de manière générale : <em>Ø Music is beautiful. Ø Dogs are loyal.</em></li>
  <li>Les repas, sports, matières : <em>I had Ø breakfast. She plays Ø tennis.</em></li>
  <li>Les noms de pays (sauf exceptions) : <em>Ø France, Ø Germany</em> mais <em>the United States, the United Kingdom</em></li>
</ul>

<h3>2. Some / Any / No</h3>
<p><strong>Some</strong> : phrases affirmatives, offres et demandes polies (<em>Would you like some coffee?</em>)</p>
<p><strong>Any</strong> : phrases négatives et interrogatives (<em>Is there any milk? I don't have any money.</em>)</p>
<p><strong>No</strong> : avec un verbe affirmatif pour exprimer la négation (<em>There is no milk</em> = <em>There isn't any milk</em>)</p>

<h3>3. Much / Many / A lot of / Few / Little</h3>
<p><strong>Much</strong> + indénombrables (surtout négatif/interrogatif) : <em>I don't have much time.</em></p>
<p><strong>Many</strong> + dénombrables pluriels : <em>How many passengers?</em></p>
<p><strong>A lot of</strong> : les deux, surtout affirmatif : <em>There are a lot of planes.</em></p>
<p><strong>Few</strong> (peu de, négatif) vs <strong>a few</strong> (quelques, positif) + dénombrables</p>
<p><strong>Little</strong> (peu de, négatif) vs <strong>a little</strong> (un peu de, positif) + indénombrables</p>
<p>Exemple piège : <em>Few people came</em> (presque personne) vs <em>A few people came</em> (quelques personnes, c'est positif)</p>

<h3>4. Each / Every / All / Both / Neither / Either</h3>
<p><strong>Each</strong> + singulier : chaque élément vu individuellement. <em>Each student received a certificate.</em></p>
<p><strong>Every</strong> + singulier : chaque élément vu comme partie d'un tout. <em>Every student passed the exam.</em></p>
<p><strong>All</strong> + pluriel/indénombrables : la totalité. <em>All the passengers were safe.</em></p>
<p><strong>Both</strong> (les deux) : <em>Both pilots were experienced.</em></p>
<p><strong>Neither</strong> (ni l'un ni l'autre) + singulier : <em>Neither option is acceptable.</em></p>
<p><strong>Either</strong> (l'un ou l'autre) + singulier : <em>Either route is fine.</em></p>

<h3>Pièges fréquents ENAC</h3>
<p>Confusion entre <em>a</em> et <em>an</em> basée sur le SON (pas la lettre), oubli de l'article zéro, confusion <em>few</em> / <em>a few</em>, et l'utilisation correcte de <em>the</em> avec les noms géographiques.</p>`,
        courseQuestions: [
          { id: "uncountable", front: "Comment employer un nom indénombrable comme information ou advice ?", back: "Ces noms ne prennent normalement pas a/an et pas de pluriel : some information, useful advice. Pour compter : a piece of advice / two pieces of information." },
          { id: "a_an", front: "Le choix entre a et an dépend-il de la première lettre du mot ?", back: "Non. Il dépend du premier son : an honest pilot (h muet), mais a university (son /j/)." }
        ],
        questions: [
          {
            id: "eng_articles_1",
            question: "'She is _____ honest person.'",
            options: ["A) a", "B) an", "C) the", "D) one", "E) no article needed"],
            correct: [1],
            explanation: "On utilise 'an' devant un son voyelle. Bien que 'honest' commence par la lettre 'h', le 'h' est muet, donc le mot commence par le son /ɒ/ (voyelle). C'est le SON qui détermine le choix, pas la lettre.",
            difficulty: 1,
            tags: ["articles", "a vs an"]
          },
          {
            id: "eng_articles_2",
            question: "'_____ information you gave me was very useful.'",
            options: ["A) A", "B) An", "C) The", "D) Several", "E) Many"],
            correct: [2],
            explanation: "'The' est nécessaire car on parle d'une information spécifique et connue des deux interlocuteurs ('you gave me' précise de quelle information il s'agit). De plus, 'information' est indénombrable, donc on ne peut pas utiliser 'a/an'.",
            difficulty: 1,
            tags: ["the", "specific reference"]
          },
          {
            id: "eng_articles_3",
            question: "'There isn't _____ fuel left in the tank.'",
            options: ["A) some", "B) many", "C) no", "D) much", "E) few"],
            correct: [3],
            explanation: "'Much' s'utilise avec les noms indénombrables dans les phrases négatives et interrogatives. 'Fuel' (carburant) est indénombrable. 'Many' serait pour les dénombrables, 'some' pour les affirmatives, 'few' pour les dénombrables.",
            difficulty: 2,
            tags: ["much", "uncountable"]
          },
          {
            id: "eng_articles_4",
            question: "'_____ student in the class passed the exam.'",
            options: ["A) All", "B) Every", "C) Several", "D) Both", "E) Any"],
            correct: [1],
            explanation: "'Every' + nom singulier considère chaque étudiant comme partie du groupe entier. 'All' nécessiterait un pluriel ('All students') ou un article ('All the students'). 'Every student' est la forme correcte quand on veut dire 'tous sans exception'.",
            difficulty: 2,
            tags: ["every", "determiners"]
          },
          {
            id: "eng_articles_5",
            question: "'I had _____ breakfast at 7 a.m. this morning.'",
            options: ["A) a", "B) an", "C) the", "D) many", "E) no article needed"],
            correct: [4],
            explanation: "Les noms de repas ne prennent généralement pas d'article en anglais : 'have breakfast', 'have lunch', 'have dinner'. On n'utilise 'the' ou 'a' que si le repas est modifié ou spécifié : 'a quick breakfast', 'the breakfast we had yesterday'.",
            difficulty: 1,
            tags: ["zero article", "meals"]
          },
          {
            id: "eng_articles_6",
            question: "'_____ of the two engines failed during the flight.'",
            options: ["A) All", "B) Neither", "C) Either", "D) Every", "E) None"],
            correct: [1],
            explanation: "'Neither of the two' signifie 'ni l'un ni l'autre des deux'. C'est la forme correcte pour exprimer qu'aucun des deux moteurs n'est tombé en panne (sens négatif). 'Either' signifierait 'l'un ou l'autre', 'none' s'utilise pour plus de deux.",
            difficulty: 2,
            tags: ["neither", "determiners"]
          },
          {
            id: "eng_articles_7",
            question: "'Would you like _____ tea?'",
            options: ["A) any", "B) a", "C) some", "D) the", "E) many"],
            correct: [2],
            explanation: "On utilise 'some' (et non 'any') dans les offres et les demandes polies, même si c'est une question. 'Would you like some tea?' est une offre. La règle 'any' pour les questions ne s'applique pas aux offres et invitations.",
            difficulty: 1,
            tags: ["some", "offers"]
          },
          {
            id: "eng_articles_8",
            question: "'He goes to _____ university in Manchester.'",
            options: ["A) an", "B) a", "C) the", "D) one", "E) no article needed"],
            correct: [1],
            explanation: "On utilise 'a' car 'university' commence par le son /juː/ (semi-consonne), pas par un son voyelle. C'est le SON qui compte, pas la lettre. Même chose pour 'a European' (/jʊ/) ou 'a uniform' (/juː/).",
            difficulty: 2,
            tags: ["a vs an", "sound"]
          },
          {
            id: "eng_articles_9",
            question: "'Too _____ people came to the meeting, so it was cancelled.'",
            options: ["A) A few", "B) Few", "C) Little", "D) A little", "E) Many"],
            correct: [1],
            explanation: "'Few' (sans 'a') signifie 'très peu, presque pas' (sens négatif). La réunion a été annulée car TROP PEU de personnes sont venues. 'A few' signifierait 'quelques-uns' (sens positif), ce qui contredirait l'annulation.",
            difficulty: 2,
            tags: ["few vs a few"]
          },
          {
            id: "eng_articles_10",
            question: "'_____ Nile is the longest river in Africa.'",
            options: ["A) A", "B) An", "C) The", "D) no article needed", "E) This"],
            correct: [2],
            explanation: "On utilise 'the' devant les noms de rivières, océans, mers, chaînes de montagnes et déserts : the Nile, the Thames, the Atlantic, the Alps, the Sahara. Mais PAS devant les lacs (Lake Victoria) ni les monts isolés (Mount Everest).",
            difficulty: 1,
            tags: ["the", "geographical names"]
          },
          {
            id: "eng_articles_11",
            question: "'I have _____ experience in flying. I've been a pilot for 20 years.'",
            options: ["A) many", "B) a lot of", "C) a few", "D) few", "E) a number of"],
            correct: [1],
            explanation: "'A lot of' s'utilise avec les noms indénombrables ET dénombrables dans les phrases affirmatives. 'Experience' est indénombrable ici, donc 'many', 'a few' et 'a number of' (pour les dénombrables) sont incorrects. 'Much' ne s'utilise normalement pas dans les affirmatives.",
            difficulty: 2,
            tags: ["a lot of", "uncountable"]
          },
          {
            id: "eng_articles_12",
            question: "'_____ answer is correct. You can choose A or B.'",
            options: ["A) Neither", "B) Both", "C) Either", "D) Every", "E) Each"],
            correct: [2],
            explanation: "'Either' signifie 'l'un ou l'autre' et s'utilise quand on a deux options et que les deux sont possibles. 'Either answer is correct' = les deux réponses conviennent, vous pouvez choisir. 'Both' nécessiterait le pluriel 'answers'.",
            difficulty: 2,
            tags: ["either", "determiners"]
          },
          {
            id: "eng_articles_13",
            question: "'There are _____ flights to London from this airport.'",
            options: ["A) not much", "B) no", "C) not some", "D) any", "E) none"],
            correct: [1],
            explanation: "'No' + nom (affirmatif) est équivalent à 'not any'. 'There are no flights' = 'There aren't any flights'. 'Not much' s'utilise avec les indénombrables. 'Not some' est incorrect en anglais. 'None' ne serait pas suivi d'un nom ici.",
            difficulty: 1,
            tags: ["no", "negation"]
          },
          {
            id: "eng_articles_14",
            question: "'She plays _____ piano beautifully.'",
            options: ["A) a", "B) an", "C) the", "D) one", "E) no article needed"],
            correct: [2],
            explanation: "On utilise 'the' devant les instruments de musique quand on parle de la pratique : 'play the piano', 'play the guitar'. C'est une règle spécifique aux instruments de musique en anglais.",
            difficulty: 1,
            tags: ["the", "musical instruments"]
          },
          {
            id: "eng_articles_15",
            question: "'We have _____ time before the departure. Let's have a coffee.'",
            options: ["A) few", "B) a few", "C) a little", "D) little", "E) many"],
            correct: [2],
            explanation: "'A little' + indénombrable a un sens positif : 'un peu de temps'. Le locuteur propose de prendre un café, donc il y a suffisamment de temps. 'Little' (sans 'a') signifierait 'très peu' et serait contradictoire avec la suggestion.",
            difficulty: 2,
            tags: ["a little vs little"]
          },
          {
            id: "eng_articles_16",
            question: "'_____ United Kingdom is made up of four countries.'",
            options: ["A) A", "B) An", "C) The", "D) no article needed", "E) This"],
            correct: [2],
            explanation: "On utilise 'the' devant les noms de pays qui contiennent un nom commun (United Kingdom, United States, Czech Republic, Netherlands). C'est une règle importante pour les noms géographiques.",
            difficulty: 1,
            tags: ["the", "countries"]
          }
        ]
      },

      // =====================================================
      //  CHAPTER 4 – Grammar: Relative Clauses & Pronouns
      // =====================================================
      {
        id: "grammar_relatives",
        name: "Grammar - Relative Clauses & Pronouns",
        icon: "🔗",
        theory: `<h2>Propositions relatives et pronoms – Cours complet</h2>

<h3>1. Les pronoms relatifs</h3>
<table>
  <tr><th>Pronom</th><th>Usage</th><th>Exemple</th></tr>
  <tr><td><strong>who</strong></td><td>personnes (sujet)</td><td><em>The pilot who landed the plane...</em></td></tr>
  <tr><td><strong>whom</strong></td><td>personnes (complément, formel)</td><td><em>The person whom I called...</em></td></tr>
  <tr><td><strong>which</strong></td><td>choses / animaux</td><td><em>The book which I read...</em></td></tr>
  <tr><td><strong>that</strong></td><td>personnes et choses (clauses définissantes)</td><td><em>The plane that crashed...</em></td></tr>
  <tr><td><strong>whose</strong></td><td>possession (personnes et choses)</td><td><em>The student whose bag was stolen...</em></td></tr>
  <tr><td><strong>where</strong></td><td>lieu</td><td><em>The airport where we landed...</em></td></tr>
  <tr><td><strong>when</strong></td><td>temps</td><td><em>The day when it happened...</em></td></tr>
</table>

<h3>2. Propositions relatives définissantes (defining relative clauses)</h3>
<p>Elles sont <strong>essentielles</strong> au sens de la phrase. Sans elles, on ne sait pas de qui/quoi on parle :</p>
<p><em>The man <strong>who stole the car</strong> was arrested.</em> (Quel homme ? Celui qui a volé la voiture.)</p>
<p><strong>Règles :</strong></p>
<ul>
  <li>PAS de virgules</li>
  <li>On peut utiliser <strong>that</strong> à la place de who/which</li>
  <li>On peut omettre le pronom relatif s'il est COMPLÉMENT : <em>The book (that/which) I read</em></li>
</ul>

<h3>3. Propositions relatives non définissantes (non-defining relative clauses)</h3>
<p>Elles ajoutent une information supplémentaire, non essentielle :</p>
<p><em>Paris, <strong>which is the capital of France</strong>, is a beautiful city.</em></p>
<p><strong>Règles :</strong></p>
<ul>
  <li>TOUJOURS entre virgules</li>
  <li>On NE peut PAS utiliser <strong>that</strong> (uniquement who/which)</li>
  <li>On NE peut PAS omettre le pronom relatif</li>
</ul>

<h3>4. Pronoms réfléchis</h3>
<p>myself, yourself, himself, herself, itself, ourselves, yourselves, themselves</p>
<p>Usage : quand le sujet et le complément sont la même personne : <em>She hurt herself.</em></p>
<p>Usage emphatique : <em>I did it myself.</em> (= moi-même, sans aide)</p>

<h3>5. Pronoms démonstratifs</h3>
<p><strong>This/These</strong> (proche) vs <strong>That/Those</strong> (éloigné) :</p>
<ul>
  <li><em>This book</em> (celui-ci, proche) vs <em>That book</em> (celui-là, éloigné)</li>
  <li><em>These shoes</em> (celles-ci) vs <em>Those shoes</em> (celles-là)</li>
</ul>

<h3>Pièges ENAC</h3>
<p>L'examen teste souvent : le choix entre who/which/whose, la différence defining/non-defining (utilisation de 'that'), et les cas où le pronom relatif peut être omis.</p>`,
        courseQuestions: [
          { id: "relative_omission", front: "Quand peut-on omettre un pronom relatif en anglais ?", back: "Dans une relative déterminative, on peut omettre who/which/that quand il est complément : the book (that) I bought. On ne l’omet pas quand il est sujet : the book that fell." },
          { id: "whose", front: "À quoi sert whose dans une proposition relative ?", back: "Whose exprime la possession et peut s’employer pour des personnes ou des choses : the company whose headquarters are in Paris." }
        ],
        questions: [
          {
            id: "eng_relatives_1",
            question: "'The pilot _____ saved the passengers received an award.'",
            options: ["A) which", "B) whom", "C) whose", "D) who", "E) where"],
            correct: [3],
            explanation: "'Who' est le pronom relatif pour les personnes en fonction SUJET. Le pilote est le sujet de 'saved'. 'Which' est pour les choses, 'whom' pour le complément, 'whose' pour la possession.",
            difficulty: 1,
            tags: ["who", "relative pronouns"]
          },
          {
            id: "eng_relatives_2",
            question: "'The aircraft _____ engine failed managed to land safely.'",
            options: ["A) who", "B) which", "C) whose", "D) that", "E) whom"],
            correct: [2],
            explanation: "'Whose' exprime la possession. Le moteur DONT l'avion (appartenance). 'Whose' peut référer à des personnes ET des choses. 'The aircraft whose engine failed' = l'avion dont le moteur est tombé en panne.",
            difficulty: 2,
            tags: ["whose", "possession"]
          },
          {
            id: "eng_relatives_3",
            question: "'London, _____ is the capital of the UK, has many airports.'",
            options: ["A) that", "B) which", "C) where", "D) who", "E) whom"],
            correct: [1],
            explanation: "C'est une proposition relative NON définissante (entre virgules). Dans ce cas, on NE peut PAS utiliser 'that'. On utilise 'which' pour les choses/lieux comme sujet. C'est un piège classique : 'that' est interdit après une virgule.",
            difficulty: 2,
            tags: ["which", "non-defining"]
          },
          {
            id: "eng_relatives_4",
            question: "'The airport _____ we landed was very modern.'",
            options: ["A) which", "B) who", "C) where", "D) whose", "E) whom"],
            correct: [2],
            explanation: "'Where' est le pronom relatif de lieu. 'The airport where we landed' = l'aéroport OÙ nous avons atterri. On pourrait aussi dire 'at which' en style formel, mais 'where' est plus naturel.",
            difficulty: 1,
            tags: ["where", "relative clauses"]
          },
          {
            id: "eng_relatives_5",
            question: "'The engineer _____ I spoke to was very helpful.'",
            options: ["A) what", "B) whose", "C) whom", "D) which", "E) where"],
            correct: [2],
            explanation: "'Whom' est utilisé pour les personnes en fonction complément (objet d'une préposition). 'I spoke to WHOM' – l'ingénieur est le complément de 'spoke to'. En anglais courant, 'who' est aussi accepté, mais 'whom' est grammaticalement correct et préféré à l'examen.",
            difficulty: 2,
            tags: ["whom", "formal"]
          },
          {
            id: "eng_relatives_6",
            question: "'Is this the book _____ you were talking about?'",
            options: ["A) who", "B) whose", "C) whom", "D) where", "E) that"],
            correct: [4],
            explanation: "'That' peut remplacer 'which' dans les propositions relatives définissantes (sans virgules). 'That' est même souvent préféré après 'this is' et les superlatifs. Ici, 'which' serait aussi correct, mais 'that' est le choix standard.",
            difficulty: 1,
            tags: ["that", "defining"]
          },
          {
            id: "eng_relatives_7",
            question: "'She cut _____ while cooking dinner.'",
            options: ["A) her", "B) herself", "C) hers", "D) she", "E) oneself"],
            correct: [1],
            explanation: "Le pronom réfléchi 'herself' est nécessaire car le sujet (she) et le complément (la personne coupée) sont la même personne. 'She cut herself' = elle s'est coupée. Sans 'herself', la phrase serait incomplète.",
            difficulty: 1,
            tags: ["reflexive pronouns"]
          },
          {
            id: "eng_relatives_8",
            question: "'The day _____ we first flew a plane was unforgettable.'",
            options: ["A) which", "B) who", "C) where", "D) when", "E) whose"],
            correct: [3],
            explanation: "'When' est le pronom relatif de temps. 'The day when we first flew' = le jour OÙ nous avons volé pour la première fois. On pourrait aussi dire 'on which' en style formel.",
            difficulty: 1,
            tags: ["when", "relative clauses"]
          },
          {
            id: "eng_relatives_9",
            question: "'_____ books are yours – these or those on the shelf?'",
            options: ["A) What", "B) Which", "C) Whose", "D) Who", "E) That"],
            correct: [1],
            explanation: "'Which' s'utilise pour demander un choix entre des options limitées et connues. 'Which books are yours?' implique qu'on choisit parmi des livres visibles. 'What' serait pour une question ouverte sans choix limité.",
            difficulty: 1,
            tags: ["which vs what", "question words"]
          },
          {
            id: "eng_relatives_10",
            question: "'The passengers, _____ had been waiting for hours, were finally allowed to board.'",
            options: ["A) that", "B) which", "C) who", "D) whom", "E) whose"],
            correct: [2],
            explanation: "C'est une proposition relative NON définissante (entre virgules). 'Who' est correct pour les personnes en fonction sujet. Rappel : 'that' est interdit dans les propositions non définissantes.",
            difficulty: 2,
            tags: ["who", "non-defining"]
          },
          {
            id: "eng_relatives_11",
            question: "'The children enjoyed _____ at the park.'",
            options: ["A) them", "B) their", "C) theirs", "D) themselves", "E) they"],
            correct: [3],
            explanation: "'Themselves' est le pronom réfléchi pluriel. Les enfants se sont amusés eux-mêmes. 'Enjoyed themselves' = se sont amusés. C'est un usage idiomatique en anglais : 'enjoy oneself' = s'amuser.",
            difficulty: 1,
            tags: ["reflexive pronouns", "enjoy oneself"]
          },
          {
            id: "eng_relatives_12",
            question: "In which sentence can the relative pronoun be omitted?",
            options: [
              "A) The man who lives next door is a pilot.",
              "B) The book that I bought yesterday is excellent.",
              "C) The woman who called you is my sister.",
              "D) The dog that bit me was brown.",
              "E) The teacher who teaches English is very strict."
            ],
            correct: [1],
            explanation: "Le pronom relatif peut être omis quand il est COMPLÉMENT (objet). Dans B, 'that' est complément de 'bought' (I bought the book). Dans les autres, le pronom est SUJET (who lives, who called, that bit, who teaches) et ne peut pas être omis.",
            difficulty: 3,
            tags: ["omitting relative pronoun"]
          },
          {
            id: "eng_relatives_13",
            question: "'_____ of these restaurants is the best in town?' 'The Italian one on Main Street.'",
            options: ["A) What", "B) Which", "C) Who", "D) Where", "E) How"],
            correct: [1],
            explanation: "'Which' appelle un choix parmi les options explicitement montrées par 'these restaurants'. 'What' conviendrait à une question ouverte, sans choix délimité.",
            difficulty: 2,
            tags: ["which vs what"]
          },
          {
            id: "eng_relatives_14",
            question: "'The company, _____ headquarters are in Paris, employs 5,000 people.'",
            options: ["A) that", "B) which", "C) whose", "D) who", "E) whom"],
            correct: [2],
            explanation: "'Whose' exprime la possession, même pour les choses (pas seulement les personnes). 'The company whose headquarters' = l'entreprise DONT le siège. De plus, c'est une clause non définissante (virgules), donc 'that' est interdit.",
            difficulty: 2,
            tags: ["whose", "non-defining"]
          },
          {
            id: "eng_relatives_15",
            question: "'I'll do the presentation _____. I don't need any help.'",
            options: ["A) me", "B) mine", "C) myself", "D) my own", "E) I"],
            correct: [2],
            explanation: "'Myself' est utilisé ici pour l'emphase : je le ferai MOI-MÊME, sans aide. C'est l'usage emphatique du pronom réfléchi. 'By myself' signifierait 'seul(e)'. Les deux seraient corrects, mais 'myself' seul convient ici.",
            difficulty: 1,
            tags: ["reflexive pronouns", "emphasis"]
          },
          {
            id: "eng_relatives_16",
            question: "'Marie Curie, _____ discovered radium, was born in Poland.'",
            options: ["A) that", "B) which", "C) who", "D) whom", "E) whose"],
            correct: [2],
            explanation: "Proposition relative NON définissante (entre virgules) + personne en fonction sujet = 'who'. 'That' est TOUJOURS interdit dans les non-defining relative clauses. Marie Curie est identifiable sans la clause.",
            difficulty: 1,
            tags: ["who", "non-defining"]
          }
        ]
      },

      // =====================================================
      //  CHAPTER 5 – Grammar: Prepositions & Phrasal Verbs
      // =====================================================
      {
        id: "grammar_prepositions",
        name: "Grammar - Prepositions & Phrasal Verbs",
        icon: "🔀",
        theory: `<h2>Prépositions et phrasal verbs – Cours complet</h2>

<h3>1. Prépositions de temps</h3>
<ul>
  <li><strong>At</strong> : heure précise, fêtes, moments → <em>at 3 o'clock, at night, at Christmas, at the weekend</em></li>
  <li><strong>On</strong> : jour, date → <em>on Monday, on 25th December, on my birthday</em></li>
  <li><strong>In</strong> : mois, année, saison, période → <em>in January, in 2024, in summer, in the morning</em></li>
  <li><strong>Attention :</strong> <em>at night</em> MAIS <em>in the morning/afternoon/evening</em></li>
</ul>

<h3>2. Prépositions de lieu</h3>
<ul>
  <li><strong>At</strong> : point précis, adresse → <em>at the airport, at home, at 10 Downing Street</em></li>
  <li><strong>On</strong> : surface → <em>on the table, on the wall, on the runway</em></li>
  <li><strong>In</strong> : espace fermé, volume → <em>in the room, in the cockpit, in Paris</em></li>
</ul>

<h3>3. Prépositions de mouvement</h3>
<ul>
  <li><strong>To</strong> : direction, destination → <em>go to the airport</em></li>
  <li><strong>Into</strong> : entrer dans → <em>walk into the room</em></li>
  <li><strong>Out of</strong> : sortir de → <em>get out of the car</em></li>
  <li><strong>Through</strong> : à travers → <em>fly through clouds</em></li>
  <li><strong>Along</strong> : le long de → <em>taxi along the runway</em></li>
  <li><strong>Across</strong> : d'un côté à l'autre → <em>fly across the Atlantic</em></li>
</ul>

<h3>4. Prépositions dépendantes (dependent prepositions)</h3>
<p>Certains adjectifs, verbes et noms exigent une préposition spécifique :</p>
<ul>
  <li><strong>interested in</strong>, <strong>good at</strong>, <strong>afraid of</strong>, <strong>keen on</strong>, <strong>responsible for</strong></li>
  <li><strong>depend on</strong>, <strong>believe in</strong>, <strong>succeed in</strong>, <strong>insist on</strong>, <strong>apologise for</strong></li>
  <li><strong>difference between</strong>, <strong>reason for</strong>, <strong>solution to</strong></li>
</ul>
<p>Ces combinaisons doivent être apprises par cœur car il n'y a pas de règle logique.</p>

<h3>5. Phrasal verbs (verbes à particule)</h3>
<p>Un <strong>phrasal verb</strong> est un verbe + particule(s) qui change(nt) le sens du verbe :</p>
<ul>
  <li><strong>take off</strong> = décoller (avion) / enlever (vêtement)</li>
  <li><strong>look up</strong> = chercher (dans un dictionnaire)</li>
  <li><strong>turn off</strong> = éteindre</li>
  <li><strong>get on</strong> = monter (dans un véhicule) / s'entendre avec</li>
  <li><strong>put off</strong> = reporter / décourager</li>
  <li><strong>break down</strong> = tomber en panne</li>
  <li><strong>give up</strong> = abandonner</li>
  <li><strong>carry out</strong> = effectuer, réaliser</li>
  <li><strong>set up</strong> = installer, créer</li>
  <li><strong>run out of</strong> = manquer de, épuiser</li>
</ul>

<h3>Pièges ENAC</h3>
<p>Les prépositions dépendantes sont très testées. Apprenez les combinaisons verbe/adjectif + préposition. Les phrasal verbs de contexte aéronautique (take off, touch down, go around) sont fréquents.</p>`,
        courseQuestions: [
          { id: "time_prepositions", front: "Quelles prépositions utilise-t-on généralement avec les heures, les jours et les mois ?", back: "At + heure (at 7:30), on + jour/date (on Monday, on 15 March), in + mois/année/période (in July, in 2026, in winter). Il existe des expressions particulières, comme at night." },
          { id: "phrasal_separable", front: "Comment vérifier si un phrasal verb séparable autorise un pronom au milieu ?", back: "Avec un objet pronominal, un phrasal verb séparable place le pronom entre le verbe et la particule : turn it off. Un phrasal verb inséparable garde ses éléments ensemble : look after it." }
        ],
        questions: [
          {
            id: "eng_prep_1",
            question: "'The flight departs _____ 7:30 a.m.'",
            options: ["A) in", "B) on", "C) at", "D) by", "E) to"],
            correct: [2],
            explanation: "'At' s'utilise devant une heure précise : at 7:30, at noon, at midnight. 'In' serait pour une période (in the morning), 'on' pour un jour (on Monday).",
            difficulty: 1,
            tags: ["at", "time prepositions"]
          },
          {
            id: "eng_prep_2",
            question: "'She is very good _____ mathematics.'",
            options: ["A) in", "B) at", "C) for", "D) on", "E) with"],
            correct: [1],
            explanation: "'Good at' est une collocation fixe : être doué EN quelque chose = be good AT something. C'est une préposition dépendante à apprendre par cœur. Attention : 'good for' signifie 'bon pour' (la santé, par exemple).",
            difficulty: 1,
            tags: ["dependent prepositions", "good at"]
          },
          {
            id: "eng_prep_3",
            question: "'The aircraft took _____ despite the bad weather.'",
            options: ["A) up", "B) on", "C) off", "D) out", "E) in"],
            correct: [2],
            explanation: "'Take off' = décoller. C'est un phrasal verb essentiel en contexte aéronautique. 'Take up' = commencer une activité, 'take on' = embaucher/accepter, 'take out' = sortir/emporter.",
            difficulty: 1,
            tags: ["take off", "phrasal verbs", "aviation"]
          },
          {
            id: "eng_prep_4",
            question: "'I'm not interested _____ buying a new car.'",
            options: ["A) on", "B) about", "C) for", "D) in", "E) to"],
            correct: [3],
            explanation: "'Interested in' est une collocation fixe. On dit 'interested IN something/doing something'. C'est l'une des prépositions dépendantes les plus courantes. Notez que 'interested' est suivi de V-ing (buying).",
            difficulty: 1,
            tags: ["interested in", "dependent prepositions"]
          },
          {
            id: "eng_prep_5",
            question: "'We need to look _____ this issue before making a decision.'",
            options: ["A) at", "B) into", "C) for", "D) up", "E) after"],
            correct: [1],
            explanation: "'Look into' = examiner, enquêter sur. 'Look at' = regarder, 'look for' = chercher, 'look up' = chercher dans un référence, 'look after' = s'occuper de. Le sens d'investigation correspond à 'look into'.",
            difficulty: 2,
            tags: ["look into", "phrasal verbs"]
          },
          {
            id: "eng_prep_6",
            question: "'The meeting was put _____ until next week.'",
            options: ["A) up", "B) on", "C) off", "D) out", "E) away"],
            correct: [2],
            explanation: "'Put off' = reporter, remettre à plus tard. La réunion a été reportée à la semaine prochaine. 'Put up' = héberger/afficher, 'put on' = mettre (vêtement), 'put out' = éteindre (feu).",
            difficulty: 2,
            tags: ["put off", "phrasal verbs"]
          },
          {
            id: "eng_prep_7",
            question: "'The mechanic carried _____ a thorough inspection of the engine.'",
            options: ["A) on", "B) off", "C) out", "D) up", "E) away"],
            correct: [2],
            explanation: "'Carry out' = effectuer, réaliser (une tâche, une inspection, un plan). C'est un phrasal verb très utilisé dans les contextes technique et aéronautique. 'Carry on' = continuer.",
            difficulty: 1,
            tags: ["carry out", "phrasal verbs", "aviation"]
          },
          {
            id: "eng_prep_8",
            question: "'She arrived _____ the airport two hours before her flight.'",
            options: ["A) in", "B) to", "C) at", "D) on", "E) into"],
            correct: [2],
            explanation: "'Arrive at' s'utilise pour un lieu spécifique (aéroport, gare, bureau). 'Arrive in' s'utilise pour une ville ou un pays (arrive in Paris). On ne dit JAMAIS 'arrive to' – c'est une erreur fréquente.",
            difficulty: 2,
            tags: ["arrive at", "prepositions"]
          },
          {
            id: "eng_prep_9",
            question: "'The success of the project depends _____ teamwork.'",
            options: ["A) in", "B) at", "C) on", "D) for", "E) from"],
            correct: [2],
            explanation: "'Depend on' est une collocation fixe : dépendre DE = depend ON. C'est une préposition dépendante essentielle. Ne pas confondre avec le français 'dépendre de'.",
            difficulty: 1,
            tags: ["depend on", "dependent prepositions"]
          },
          {
            id: "eng_prep_10",
            question: "'We ran _____ fuel over the ocean, so we had to divert.'",
            options: ["A) off of", "B) away from", "C) into", "D) out of", "E) down on"],
            correct: [3],
            explanation: "'Run out of' = manquer de, épuiser les réserves. 'We ran out of fuel' = nous avons manqué de carburant. C'est un phrasal verb à trois éléments très important en contexte aéronautique.",
            difficulty: 2,
            tags: ["run out of", "phrasal verbs", "aviation"]
          },
          {
            id: "eng_prep_11",
            question: "'The hotel is famous _____ its excellent service.'",
            options: ["A) about", "B) with", "C) for", "D) of", "E) in"],
            correct: [2],
            explanation: "'Famous for' est une collocation fixe : célèbre POUR = famous FOR. C'est une préposition dépendante à mémoriser. De même : 'known for', 'responsible for'.",
            difficulty: 1,
            tags: ["famous for", "dependent prepositions"]
          },
          {
            id: "eng_prep_12",
            question: "'The pilot had to go _____ because the runway was not clear.'",
            options: ["A) up", "B) around", "C) back", "D) off", "E) over"],
            correct: [1],
            explanation: "'Go around' est un terme aéronautique essentiel qui signifie remettre les gaz / faire une remise de gaz quand l'atterrissage est interrompu. Le pilote reprend de l'altitude pour retenter l'approche.",
            difficulty: 2,
            tags: ["go around", "aviation", "phrasal verbs"]
          },
          {
            id: "eng_prep_13",
            question: "'I was born _____ 15th March 1998.'",
            options: ["A) in", "B) at", "C) on", "D) by", "E) during"],
            correct: [2],
            explanation: "'On' s'utilise devant une date précise : on 15th March, on Christmas Day, on my birthday. 'In' serait pour le mois seul (in March) ou l'année (in 1998). 'At' pour une heure.",
            difficulty: 1,
            tags: ["on", "date prepositions"]
          },
          {
            id: "eng_prep_14",
            question: "'She apologised _____ being late.'",
            options: ["A) about", "B) of", "C) to", "D) for", "E) on"],
            correct: [3],
            explanation: "'Apologise for' + V-ing/nom est la structure correcte : s'excuser DE/POUR = apologise FOR. 'Apologise to someone' (s'excuser auprès de quelqu'un) est aussi correct mais nécessite une personne, pas une action.",
            difficulty: 2,
            tags: ["apologise for", "dependent prepositions"]
          },
          {
            id: "eng_prep_15",
            question: "'The plane flew _____ the mountains on its way to the destination.'",
            options: ["A) on", "B) under", "C) over", "D) up", "E) in"],
            correct: [2],
            explanation: "'Over' indique le passage au-dessus de quelque chose (mouvement). 'Above' indiquerait plutôt une position statique au-dessus. 'The plane flew over the mountains' = l'avion a survolé les montagnes.",
            difficulty: 2,
            tags: ["over vs above", "movement prepositions"]
          },
          {
            id: "eng_prep_16",
            question: "'The difference _____ these two models is minimal.'",
            options: ["A) among", "B) from", "C) between", "D) with", "E) of"],
            correct: [2],
            explanation: "'Difference between' est la collocation correcte pour comparer deux éléments. 'Between' s'utilise pour deux éléments, 'among' pour trois ou plus. 'The difference between A and B'.",
            difficulty: 1,
            tags: ["between", "dependent prepositions"]
          }
        ]
      },

      // =====================================================
      //  CHAPTER 6 – Grammar: Conditionals & Wish
      // =====================================================
      {
        id: "grammar_conditionals",
        name: "Grammar - Conditionals & Wish",
        icon: "🔮",
        theory: `<h2>Les conditionnels et les structures en « wish » – Cours complet</h2>

<h3>1. Zero Conditional (conditionnel zéro)</h3>
<p>Vérité générale, fait scientifique, résultat automatique.</p>
<p><strong>Structure :</strong> If + present simple, present simple</p>
<p><em>If you heat water to 100°C, it boils.</em></p>
<p><em>If the altimeter reading drops, the aircraft is descending.</em></p>

<h3>2. First Conditional (1er conditionnel)</h3>
<p>Situation réelle et probable dans le futur.</p>
<p><strong>Structure :</strong> If + present simple, will + BV</p>
<p><em>If it rains tomorrow, we will cancel the flight.</em></p>
<p><strong>Piège ENAC :</strong> Après 'if', on utilise le present simple, PAS 'will'. On ne dit JAMAIS *If it will rain. C'est l'erreur la plus fréquente des francophones.</p>

<h3>3. Second Conditional (2e conditionnel)</h3>
<p>Situation irréelle ou hypothétique au présent/futur.</p>
<p><strong>Structure :</strong> If + past simple, would + BV</p>
<p><em>If I were a pilot, I would fly around the world.</em></p>
<p><strong>Note :</strong> 'If I were' (et non 'if I was') est la forme correcte dans le style formel (subjonctif).</p>

<h3>4. Third Conditional (3e conditionnel)</h3>
<p>Situation irréelle dans le passé (regret, résultat hypothétique passé).</p>
<p><strong>Structure :</strong> If + past perfect, would have + PP</p>
<p><em>If the pilot had checked the fuel, the emergency would not have happened.</em></p>
<p>C'est un temps très important en analyse d'incidents aéronautiques.</p>

<h3>5. Mixed Conditionals (conditionnels mixtes)</h3>
<p><strong>Type 1 :</strong> Condition passée → résultat présent</p>
<p>If + past perfect, would + BV</p>
<p><em>If I had studied harder, I would be a pilot now.</em> (Je n'ai pas assez étudié dans le passé, donc je ne suis pas pilote maintenant.)</p>

<p><strong>Type 2 :</strong> Condition présente → résultat passé</p>
<p>If + past simple, would have + PP</p>
<p><em>If she spoke Chinese, she would have got the job.</em> (Elle ne parle pas chinois maintenant, donc elle n'a pas eu le poste.)</p>

<h3>6. Unless / Provided that / As long as</h3>
<ul>
  <li><strong>Unless</strong> = if not : <em>Unless you study, you will fail.</em> = <em>If you don't study...</em></li>
  <li><strong>Provided (that) / Providing (that)</strong> = à condition que : <em>You can fly provided that the weather is good.</em></li>
  <li><strong>As long as</strong> = du moment que : <em>As long as you follow the procedures, everything will be fine.</em></li>
</ul>

<h3>7. Wish / If only</h3>
<ul>
  <li><strong>Wish + past simple</strong> : regret au présent → <em>I wish I spoke better English.</em> (mais je ne le parle pas bien)</li>
  <li><strong>Wish + past perfect</strong> : regret au passé → <em>I wish I had studied more.</em> (mais je n'ai pas assez étudié)</li>
  <li><strong>Wish + would</strong> : souhait de changement, plainte → <em>I wish it would stop raining.</em></li>
  <li><strong>If only</strong> fonctionne comme « wish » mais est plus emphatique : <em>If only I had known!</em></li>
</ul>

<h3>Pièges fréquents ENAC</h3>
<p>Ne mettez JAMAIS 'will' dans la subordonnée en 'if'. Vérifiez la correspondance des temps. Les mixed conditionals et 'wish + past perfect' sont particulièrement piégeants.</p>`,
        courseQuestions: [
          { id: "conditionals_map", front: "Quelles sont les structures de base des conditionnels 1, 2 et 3 ?", back: "1 : if + present, will + base verbale (possibilité réelle). 2 : if + past, would + base verbale (hypothèse présente/future). 3 : if + past perfect, would have + participe passé (hypothèse passée)." },
          { id: "wish_past", front: "Quelle structure suit wish pour exprimer un regret sur le passé ?", back: "Wish + past perfect : I wish I had studied more. Pour une situation présente irréelle, on emploie wish + past simple ; pour souhaiter qu’un comportement change, wish + would peut convenir." }
        ],
        questions: [
          {
            id: "eng_cond_1",
            question: "'If I _____ you, I would apply for the pilot training programme.'",
            options: ["A) am", "B) was", "C) were", "D) would be", "E) had been"],
            correct: [2],
            explanation: "Dans le 2e conditionnel, on utilise le past simple dans la clause 'if'. Pour le verbe 'be', la forme correcte (formelle) est 'were' pour TOUTES les personnes : 'If I were you'. C'est un subjonctif, pas un vrai passé.",
            difficulty: 1,
            tags: ["second conditional", "if I were"]
          },
          {
            id: "eng_cond_2",
            question: "'If the weather had been better, we _____ the flight.'",
            options: [
              "A) won't cancel",
              "B) wouldn't cancel",
              "C) wouldn't have cancelled",
              "D) didn't cancel",
              "E) hadn't cancelled"
            ],
            correct: [2],
            explanation: "3e conditionnel : If + past perfect → would have + PP. La condition est irréelle dans le passé (la météo n'a PAS été meilleure), donc le résultat est aussi irréel (nous avons annulé le vol). Structure : would not have cancelled.",
            difficulty: 2,
            tags: ["third conditional"]
          },
          {
            id: "eng_cond_3",
            question: "'_____ you heat ice, it melts.'",
            options: ["A) When", "B) If", "C) Unless", "D) Both A and B", "E) Should"],
            correct: [3],
            explanation: "Le conditionnel zéro exprime des vérités générales/scientifiques. 'If' ET 'When' sont possibles et interchangeables dans ce cas car le résultat est toujours le même. La glace fond toujours quand on la chauffe.",
            difficulty: 1,
            tags: ["zero conditional"]
          },
          {
            id: "eng_cond_4",
            question: "'I wish I _____ harder for the ENAC exam last year.'",
            options: [
              "A) study",
              "B) studied",
              "C) had studied",
              "D) would study",
              "E) have studied"
            ],
            correct: [2],
            explanation: "'Wish + past perfect' exprime un regret au PASSÉ : je regrette de ne pas avoir étudié plus l'année dernière. 'Last year' confirme que c'est un regret passé. 'Wish + past simple' serait un regret au présent.",
            difficulty: 2,
            tags: ["wish", "past regret"]
          },
          {
            id: "eng_cond_5",
            question: "'_____ you leave now, you'll miss the bus.'",
            options: ["A) If", "B) Unless", "C) Provided", "D) When", "E) As long as"],
            correct: [1],
            explanation: "'Unless' = 'if not'. 'Unless you leave now, you'll miss the bus' = 'If you don't leave now, you'll miss the bus'. Le sens est : à moins que tu partes maintenant, tu rateras le bus.",
            difficulty: 2,
            tags: ["unless", "first conditional"]
          },
          {
            id: "eng_cond_6",
            question: "'If she _____ the safety checks, the incident would not have occurred.'",
            options: [
              "A) follows",
              "B) followed",
              "C) had followed",
              "D) would follow",
              "E) has followed"
            ],
            correct: [2],
            explanation: "3e conditionnel (situation irréelle au passé). La clause 'if' prend le past perfect : 'If she had followed'. Elle n'a PAS suivi les vérifications de sécurité, et l'incident s'est produit.",
            difficulty: 2,
            tags: ["third conditional", "aviation"]
          },
          {
            id: "eng_cond_7",
            question: "'I wish it _____ stop raining. I want to go outside.'",
            options: ["A) will", "B) would", "C) could", "D) can", "E) might"],
            correct: [1],
            explanation: "'Wish + would' exprime un souhait de changement ou une plainte à propos d'une situation qui agace le locuteur. 'I wish it would stop raining' = j'aimerais bien que la pluie s'arrête (irritation).",
            difficulty: 2,
            tags: ["wish + would"]
          },
          {
            id: "eng_cond_8",
            question: "'You can borrow my car _____ you drive carefully.'",
            options: ["A) unless", "B) if not", "C) as long as", "D) even if", "E) in case"],
            correct: [2],
            explanation: "'As long as' = à condition que, du moment que. Tu peux emprunter ma voiture du moment que tu conduis prudemment. C'est une condition qui doit être remplie. 'Provided that' serait aussi correct.",
            difficulty: 2,
            tags: ["as long as", "conditionals"]
          },
          {
            id: "eng_cond_9",
            question: "'If I _____ enough money, I would buy a private plane.'",
            options: ["A) have", "B) had", "C) would have", "D) had had", "E) will have"],
            correct: [1],
            explanation: "2e conditionnel : If + past simple → would + BV. 'If I had enough money' utilise le past simple pour exprimer une situation irréelle au présent (je n'ai PAS assez d'argent en réalité).",
            difficulty: 1,
            tags: ["second conditional"]
          },
          {
            id: "eng_cond_10",
            question: "'If I had taken the earlier flight, I _____ in London by now.' (Mixed conditional)",
            options: [
              "A) will be",
              "B) would be",
              "C) would have been",
              "D) am",
              "E) had been"
            ],
            correct: [1],
            explanation: "Conditionnel mixte : condition passée (If + past perfect) → résultat présent (would + BV). Si j'avais pris le vol plus tôt (passé irréel), je serais à Londres maintenant (résultat présent). 'By now' confirme le présent.",
            difficulty: 3,
            tags: ["mixed conditional"]
          },
          {
            id: "eng_cond_11",
            question: "'I wish I _____ taller.'",
            options: ["A) am", "B) was / were", "C) had been", "D) would be", "E) will be"],
            correct: [1],
            explanation: "'Wish + past simple' exprime un regret ou souhait au PRÉSENT : je regrette de ne pas être plus grand (situation actuelle). Pour le verbe 'be' après 'wish', 'were' est préféré formellement, mais 'was' est accepté.",
            difficulty: 1,
            tags: ["wish", "present regret"]
          },
          {
            id: "eng_cond_12",
            question: "'If the pilot _____ the warning, the crash could have been avoided.'",
            options: [
              "A) heeded",
              "B) heeds",
              "C) had heeded",
              "D) would heed",
              "E) has heeded"
            ],
            correct: [2],
            explanation: "3e conditionnel avec 'could have been avoided' (possibilité passée non réalisée). La clause 'if' nécessite le past perfect : 'If the pilot had heeded the warning'. Heed = tenir compte de.",
            difficulty: 3,
            tags: ["third conditional", "aviation"]
          },
          {
            id: "eng_cond_13",
            question: "'_____ I known about the delay, I would have left later.'",
            options: ["A) If", "B) Had", "C) Should", "D) Were", "E) Would"],
            correct: [1],
            explanation: "L'inversion est possible dans le 3e conditionnel : 'Had I known' = 'If I had known'. C'est un style formel. L'auxiliaire 'had' se place en tête de phrase, sans 'if'. Structure très testée à l'ENAC.",
            difficulty: 3,
            tags: ["conditional inversion"]
          },
          {
            id: "eng_cond_14",
            question: "'If you see her, _____ her I said hello.'",
            options: ["A) you tell", "B) tell", "C) told", "D) telling", "E) will tell"],
            correct: [1],
            explanation: "1er conditionnel avec un impératif au lieu de 'will'. Structure : If + present simple, impératif. 'If you see her, tell her...' C'est une instruction conditionnelle. L'impératif remplace 'you will tell her'.",
            difficulty: 2,
            tags: ["first conditional", "imperative"]
          },
          {
            id: "eng_cond_15",
            question: "'The plane will take off _____ the fog clears.'",
            options: [
              "A) provided that",
              "B) in case",
              "C) even though",
              "D) so that",
              "E) because"
            ],
            correct: [0],
            explanation: "'Provided that' = à condition que. L'avion décollera À CONDITION QUE le brouillard se dissipe. C'est un connecteur conditionnel formel. 'In case' = au cas où, 'even though' = bien que, sens différent.",
            difficulty: 2,
            tags: ["provided that", "conditional connectors"]
          },
          {
            id: "eng_cond_16",
            question: "'If only I _____ that job offer when I had the chance.'",
            options: [
              "A) accept",
              "B) accepted",
              "C) had accepted",
              "D) would accept",
              "E) have accepted"
            ],
            correct: [2],
            explanation: "'If only + past perfect' exprime un regret fort au passé. 'If only I had accepted' = si seulement j'avais accepté. 'When I had the chance' confirme le contexte passé. 'If only' est plus emphatique que 'wish'.",
            difficulty: 2,
            tags: ["if only", "past regret"]
          }
        ]
      },

      // =====================================================
      //  CHAPTER 7 – Grammar: Passive Voice & Reported Speech
      // =====================================================
      {
        id: "grammar_passive",
        name: "Grammar - Passive Voice & Reported Speech",
        icon: "🔄",
        theory: `<h2>Voix passive et discours indirect – Cours complet</h2>

<h3>1. La voix passive</h3>
<p>La voix passive met l'accent sur l'<strong>action</strong> ou le <strong>résultat</strong> plutôt que sur l'agent (celui qui fait l'action).</p>

<p><strong>Formation :</strong> sujet + BE (conjugué) + participe passé (+ by agent)</p>
<ul>
  <li>Active : <em>The mechanic repairs the engine.</em></li>
  <li>Passive : <em>The engine <strong>is repaired</strong> (by the mechanic).</em></li>
</ul>

<h4>Tableau des temps au passif :</h4>
<table>
  <tr><th>Temps</th><th>Passif</th><th>Exemple</th></tr>
  <tr><td>Present simple</td><td>am/is/are + PP</td><td><em>The plane is inspected daily.</em></td></tr>
  <tr><td>Past simple</td><td>was/were + PP</td><td><em>The report was written yesterday.</em></td></tr>
  <tr><td>Present perfect</td><td>has/have been + PP</td><td><em>The runway has been repaired.</em></td></tr>
  <tr><td>Past perfect</td><td>had been + PP</td><td><em>The issue had been resolved.</em></td></tr>
  <tr><td>Future (will)</td><td>will be + PP</td><td><em>The flight will be delayed.</em></td></tr>
  <tr><td>Modal</td><td>modal + be + PP</td><td><em>The problem must be fixed.</em></td></tr>
</table>

<h3>2. Passif avec les modaux</h3>
<p>Modal + be + participe passé :</p>
<ul>
  <li><em>The aircraft <strong>must be</strong> inspected.</em></li>
  <li><em>The error <strong>should have been</strong> detected earlier.</em> (passé)</li>
  <li><em>Passengers <strong>may be</strong> asked to leave.</em></li>
</ul>

<h3>3. Le discours indirect (reported speech)</h3>
<p>Quand on rapporte les paroles de quelqu'un, on recule d'un temps :</p>
<table>
  <tr><th>Direct</th><th>Indirect</th></tr>
  <tr><td>Present simple → Past simple</td><td><em>"I work here" → He said he worked there</em></td></tr>
  <tr><td>Present continuous → Past continuous</td><td><em>"I am working" → He said he was working</em></td></tr>
  <tr><td>Past simple → Past perfect</td><td><em>"I worked" → He said he had worked</em></td></tr>
  <tr><td>Present perfect → Past perfect</td><td><em>"I have worked" → He said he had worked</em></td></tr>
  <tr><td>Will → Would</td><td><em>"I will go" → He said he would go</em></td></tr>
  <tr><td>Can → Could</td><td><em>"I can help" → He said he could help</em></td></tr>
</table>

<p>Les expressions de temps et lieu changent aussi : today → that day, here → there, this → that, now → then, tomorrow → the next day, yesterday → the day before.</p>

<h3>4. Verbes introducteurs (reporting verbs)</h3>
<ul>
  <li><strong>suggest</strong> + V-ing ou that + subjonctif : <em>He suggested going / that we go.</em></li>
  <li><strong>recommend</strong> + V-ing ou that + subjonctif : <em>She recommended that he take a break.</em></li>
  <li><strong>insist</strong> + on + V-ing ou that + subjonctif : <em>He insisted on paying / that he pay.</em></li>
  <li><strong>warn</strong> + not to : <em>She warned me not to touch the wire.</em></li>
  <li><strong>advise</strong> + to : <em>The doctor advised me to rest.</em></li>
  <li><strong>promise</strong> + to : <em>He promised to help.</em></li>
</ul>

<h3>Pièges ENAC</h3>
<p>L'examen teste souvent la transformation active/passive, le choix du bon temps au passif, et les verbes introducteurs (suggest, recommend ne prennent PAS 'to' + infinitif).</p>`,
        courseQuestions: [
          { id: "passive_build", front: "Comment former une phrase passive en anglais ?", back: "Be au temps requis + participe passé. L’objet de la phrase active devient sujet ; le complément en by n’est ajouté que si l’agent est utile : The crew inspected the aircraft → The aircraft was inspected (by the crew)." },
          { id: "reported_speech", front: "Que devient généralement will au discours indirect après un verbe introducteur au passé ?", back: "Will devient généralement would et les repères temporels peuvent changer selon le point de vue : “I will call tomorrow” → He said he would call the next day. Le recul des temps dépend toutefois du contexte." }
        ],
        questions: [
          {
            id: "eng_passive_1",
            question: "'The aircraft _____ by the maintenance crew every morning.'",
            options: [
              "A) inspects",
              "B) is inspected",
              "C) has inspected",
              "D) inspecting",
              "E) was inspecting"
            ],
            correct: [1],
            explanation: "Passif au present simple : 'is inspected'. L'avion SUBIT l'inspection (il ne l'effectue pas). 'Every morning' indique une routine → present simple. Formation : is + participe passé.",
            difficulty: 1,
            tags: ["passive voice", "present simple"]
          },
          {
            id: "eng_passive_2",
            question: "Transform to passive: 'Someone stole my laptop yesterday.'",
            options: [
              "A) My laptop was stolen yesterday.",
              "B) My laptop is stolen yesterday.",
              "C) My laptop has been stolen yesterday.",
              "D) My laptop had been stolen yesterday.",
              "E) My laptop was being stolen yesterday."
            ],
            correct: [0],
            explanation: "Past simple actif → past simple passif : was/were + PP. 'Was stolen' est correct. 'Yesterday' impose le past simple. On ne mentionne pas l'agent ('someone') car il est inconnu ou non pertinent.",
            difficulty: 1,
            tags: ["passive voice", "past simple"]
          },
          {
            id: "eng_passive_3",
            question: "'She said she _____ the report the day before.'",
            options: [
              "A) has finished",
              "B) finished",
              "C) had finished",
              "D) finishes",
              "E) would finish"
            ],
            correct: [2],
            explanation: "Discours indirect : le past simple 'finished' recule au past perfect 'had finished'. 'The day before' remplace 'yesterday'. Le recul d'un temps est la règle de base du reported speech.",
            difficulty: 2,
            tags: ["reported speech", "backshift"]
          },
          {
            id: "eng_passive_4",
            question: "'The problem must _____ before the next flight.'",
            options: [
              "A) fix",
              "B) be fixed",
              "C) be fixing",
              "D) have fixed",
              "E) to be fixed"
            ],
            correct: [1],
            explanation: "Passif avec modal : modal + be + PP. 'Must be fixed' = doit être réparé. Le problème ne se répare pas lui-même, il est réparé par quelqu'un. Après un modal, PAS de 'to'.",
            difficulty: 1,
            tags: ["passive with modals"]
          },
          {
            id: "eng_passive_5",
            question: "He said: 'I will call you tomorrow.' → He said he _____ call me _____.",
            options: [
              "A) will ... tomorrow",
              "B) would ... the next day",
              "C) would ... tomorrow",
              "D) will ... the next day",
              "E) would have ... the day before"
            ],
            correct: [1],
            explanation: "Reported speech : 'will' → 'would' et 'tomorrow' → 'the next day'. Les deux changements sont nécessaires. C'est le recul d'un temps + le changement des marqueurs temporels.",
            difficulty: 2,
            tags: ["reported speech", "time markers"]
          },
          {
            id: "eng_passive_6",
            question: "'The runway _____ for a week, and it is still closed.'",
            options: [
              "A) has been repaired",
              "B) is being repaired",
              "C) has been under repair",
              "D) was repaired",
              "E) is repaired"
            ],
            correct: [2],
            explanation: "Avec une durée qui a commencé dans le passé et continue maintenant, on emploie ici 'has been under repair for a week'. 'Is being repaired' décrirait les travaux en cours, mais ne s'emploie pas avec 'for a week' pour exprimer cette durée.",
            difficulty: 3,
            tags: ["passive voice", "continuous"]
          },
          {
            id: "eng_passive_7",
            question: "'The doctor suggested that he _____ more rest.'",
            options: [
              "A) takes",
              "B) took",
              "C) take",
              "D) to take",
              "E) taking"
            ],
            correct: [2],
            explanation: "Après 'suggest that', on utilise le subjonctif (base verbale sans 's') : 'that he take' (et non 'takes' ni 'took'). C'est une règle spéciale des reporting verbs comme suggest, recommend, insist, demand.",
            difficulty: 3,
            tags: ["reporting verbs", "subjunctive"]
          },
          {
            id: "eng_passive_8",
            question: "'The teacher warned us _____ late.'",
            options: [
              "A) don't be",
              "B) not be",
              "C) not to be",
              "D) not being",
              "E) that not be"
            ],
            correct: [2],
            explanation: "Avec 'warn', on utilise la structure 'warn someone NOT TO do'. L'ordre de la négation est important : NOT se place AVANT 'to'. 'The teacher warned us not to be late.'",
            difficulty: 2,
            tags: ["reporting verbs", "warn"]
          },
          {
            id: "eng_passive_9",
            question: "'Two new terminals _____ at the airport next year.'",
            options: [
              "A) will build",
              "B) will be built",
              "C) are building",
              "D) have been built",
              "E) are built"
            ],
            correct: [1],
            explanation: "Passif au futur : will + be + PP. Les terminaux SERONT construits (par quelqu'un). 'Next year' indique le futur. Les terminaux ne se construisent pas eux-mêmes, donc le passif est nécessaire.",
            difficulty: 1,
            tags: ["passive voice", "future"]
          },
          {
            id: "eng_passive_10",
            question: "'He asked me where I _____.'",
            options: ["A) live", "B) lived", "C) do live", "D) am living", "E) have lived"],
            correct: [1],
            explanation: "Question indirecte au reported speech : 'Where do you live?' → 'He asked me where I lived.' Le present simple recule au past simple. Notez l'ordre sujet-verbe normal (pas d'inversion) dans la question indirecte.",
            difficulty: 2,
            tags: ["reported speech", "indirect questions"]
          },
          {
            id: "eng_passive_11",
            question: "'The error should _____ detected during the routine check.'",
            options: [
              "A) been",
              "B) have been",
              "C) be",
              "D) have",
              "E) being"
            ],
            correct: [1],
            explanation: "'Should have been detected' = aurait dû être détectée. C'est un passif modal au passé : should + have been + PP. Cela exprime un reproche – l'erreur n'a PAS été détectée mais elle aurait dû l'être.",
            difficulty: 2,
            tags: ["passive with modals", "past"]
          },
          {
            id: "eng_passive_12",
            question: "'She told me that she _____ never _____ to London before.'",
            options: [
              "A) has ... been",
              "B) had ... been",
              "C) was ... being",
              "D) would ... be",
              "E) is ... being"
            ],
            correct: [1],
            explanation: "Reported speech : le present perfect ('has been') recule au past perfect ('had been'). 'She has never been to London' → 'She said she had never been to London.' Le recul d'un temps est systématique.",
            difficulty: 2,
            tags: ["reported speech", "present perfect to past perfect"]
          },
          {
            id: "eng_passive_13",
            question: "'The flight _____ due to heavy fog. All passengers were rebooked.'",
            options: [
              "A) cancelled",
              "B) has cancelled",
              "C) was cancelled",
              "D) is cancelling",
              "E) had cancelling"
            ],
            correct: [2],
            explanation: "Passif au past simple : 'was cancelled'. Le vol a été annulé (action subie). Le contexte passé ('were rebooked') confirme le past simple. L'agent (la compagnie) est implicite.",
            difficulty: 1,
            tags: ["passive voice", "past simple", "aviation"]
          },
          {
            id: "eng_passive_14",
            question: "'He insisted _____ paying for dinner.'",
            options: ["A) to", "B) on", "C) in", "D) for", "E) about"],
            correct: [1],
            explanation: "'Insist on + V-ing' est la structure correcte. Il a insisté pour payer. 'Insist' ne prend PAS l'infinitif (*insist to pay est incorrect). Avec un verbe, c'est toujours 'insist on doing'.",
            difficulty: 2,
            tags: ["reporting verbs", "insist on"]
          },
          {
            id: "eng_passive_15",
            question: "'The passengers were told _____ their seatbelts.'",
            options: [
              "A) fasten",
              "B) fastening",
              "C) to fasten",
              "D) that fasten",
              "E) for fastening"
            ],
            correct: [2],
            explanation: "'Be told to do something' est la structure passive de 'tell someone to do something'. Les passagers ont reçu l'instruction d'attacher leurs ceintures. L'infinitif avec 'to' est obligatoire ici.",
            difficulty: 1,
            tags: ["passive", "tell + infinitive", "aviation"]
          },
          {
            id: "eng_passive_16",
            question: "'She recommended that the company _____ its safety procedures.' (Use the mandative subjunctive.)",
            options: [
              "A) reviews",
              "B) review",
              "C) reviewed",
              "D) to review",
              "E) reviewing"
            ],
            correct: [1],
            explanation: "Après 'recommend that', on utilise le subjonctif (base verbale) : 'that the company review' (sans 's'). Comme pour 'suggest', 'demand', 'insist', 'propose', le subjonctif est requis dans la clause 'that'.",
            difficulty: 3,
            tags: ["reporting verbs", "subjunctive"]
          }
        ]
      },

      // =====================================================
      //  CHAPTER 8 – Grammar: Comparatives, Word Order, Conjunctions
      // =====================================================
      {
        id: "grammar_advanced",
        name: "Grammar - Comparatives, Word Order & Conjunctions",
        icon: "⚖️",
        theory: `<h2>Comparatifs, ordre des mots et connecteurs – Cours complet</h2>

<h3>1. Comparatifs et superlatifs</h3>

<h4>Adjectifs courts (1 syllabe, ou 2 syllabes en -y) :</h4>
<ul>
  <li>Comparatif : + <em>-er</em> : <em>faster, easier, bigger</em></li>
  <li>Superlatif : + <em>-est</em> : <em>the fastest, the easiest, the biggest</em></li>
</ul>

<h4>Adjectifs longs (généralement 3 syllabes ou plus, et certains adjectifs de 2 syllabes) :</h4>
<ul>
  <li>Comparatif : <em>more</em> + adj : <em>more expensive, more comfortable</em></li>
  <li>Superlatif : <em>the most</em> + adj : <em>the most expensive</em></li>
</ul>

<h4>Irréguliers :</h4>
<ul>
  <li>good → better → the best</li>
  <li>bad → worse → the worst</li>
  <li>far → further/farther → the furthest/farthest</li>
  <li>little → less → the least</li>
  <li>much/many → more → the most</li>
</ul>

<h3>2. Constructions comparatives</h3>
<ul>
  <li><strong>As ... as</strong> (aussi ... que) : <em>She is as tall as her brother.</em></li>
  <li><strong>Not as/so ... as</strong> (pas aussi ... que) : <em>It's not as cold as yesterday.</em></li>
  <li><strong>The more ... the more</strong> (plus ... plus) : <em>The higher you fly, the colder it gets.</em></li>
  <li><strong>Less ... than</strong> : <em>This route is less dangerous than the other one.</em></li>
</ul>

<h3>3. Connecteurs logiques (sentence connectors)</h3>
<table>
  <tr><th>Fonction</th><th>Connecteurs</th></tr>
  <tr><td>Addition</td><td>moreover, furthermore, in addition, besides, also</td></tr>
  <tr><td>Contraste</td><td>however, nevertheless, nonetheless, on the other hand, whereas, although, despite</td></tr>
  <tr><td>Cause</td><td>because, since, as, due to, owing to</td></tr>
  <tr><td>Conséquence</td><td>therefore, consequently, as a result, thus, hence</td></tr>
  <tr><td>Concession</td><td>although, even though, despite, in spite of</td></tr>
</table>

<p><strong>Attention à la construction :</strong></p>
<ul>
  <li><em>Although</em> + clause : <em>Although it rained, we went out.</em></li>
  <li><em>Despite / In spite of</em> + nom/V-ing : <em>Despite the rain, we went out.</em></li>
  <li><em>However</em> est un adverbe de liaison, pas une conjonction. Il relie deux phrases séparées : <em>It rained. However, we went out.</em></li>
</ul>

<h3>4. Ordre des mots</h3>
<p><strong>Place de l'adverbe :</strong></p>
<ul>
  <li>Adverbes de fréquence : généralement AVANT le verbe principal et APRÈS 'be' : <em>She always arrives early. She is always punctual.</em> Certains adverbes peuvent être déplacés pour l'emphase.</li>
  <li>Adverbes de manière : généralement APRÈS le verbe : <em>She speaks fluently.</em></li>
  <li>Ordre des adjectifs multiples : opinion → taille → âge → forme → couleur → origine → matière → but : <em>a beautiful small old round red French wooden cooking pot</em></li>
</ul>

<h3>Pièges ENAC</h3>
<p>Confusion entre 'although' et 'despite' (clause vs nom), erreurs sur les comparatifs irréguliers, mauvaise position des adverbes de fréquence, et double comparatif (*more better).</p>`,
        courseQuestions: [
          { id: "card_1", front: "Comment former le comparatif d’un adjectif long ?", back: "Utiliser more + adjectif : more reliable, more expensive." },
          { id: "card_2", front: "Quelle construction compare deux propriétés à égalité ?", back: "As + adjectif ou adverbe + as : The route is as safe as the alternative." },
          { id: "card_3", front: "Comment exprimer « de plus en plus » avec un adjectif ?", back: "Avec the + comparatif répété : The weather is getting colder and colder. Pour un adjectif long : more and more difficult." }
        ],
        questions: [
          {
            id: "eng_adv_1",
            question: "'This aircraft is _____ than the previous model.'",
            options: ["A) more efficient", "B) efficienter", "C) most efficient", "D) more efficienter", "E) the most efficient"],
            correct: [0],
            explanation: "'Efficient' est un adjectif long (3 syllabes) → comparatif avec 'more'. 'More efficient than' est correct. On ne dit JAMAIS *efficienter ni *more efficienter (double comparatif interdit).",
            difficulty: 1,
            tags: ["comparative", "long adjectives"]
          },
          {
            id: "eng_adv_2",
            question: "'_____ the bad weather, the flight departed on time.'",
            options: ["A) Although", "B) Despite", "C) However", "D) Because of", "E) Even"],
            correct: [1],
            explanation: "'Despite' + nom (pas de clause). 'Despite the bad weather' est correct. 'Although' nécessiterait une clause complète : 'Although the weather was bad'. C'est un piège fréquent à l'ENAC.",
            difficulty: 2,
            tags: ["despite", "connectors"]
          },
          {
            id: "eng_adv_3",
            question: "'She speaks English _____ than her colleagues.'",
            options: ["A) more fluently", "B) most fluently", "C) fluentlier", "D) more fluent", "E) the most fluently"],
            correct: [0],
            explanation: "'Fluently' est un adverbe long → comparatif avec 'more'. 'More fluently than' est correct. Attention : on compare l'adverbe (fluently), pas l'adjectif (fluent). *Fluentlier n'existe pas.",
            difficulty: 2,
            tags: ["comparative adverbs"]
          },
          {
            id: "eng_adv_4",
            question: "'The situation was bad, but it got even _____.'",
            options: ["A) worse", "B) worst", "C) more bad", "D) badder", "E) more worse"],
            correct: [0],
            explanation: "'Bad' est irrégulier : bad → worse → worst. 'Even worse' = encore pire. 'More bad' et 'badder' sont incorrects. 'Worst' est le superlatif, pas le comparatif.",
            difficulty: 1,
            tags: ["irregular comparative"]
          },
          {
            id: "eng_adv_5",
            question: "'The new engine is not _____ the old one.'",
            options: [
              "A) as reliable as",
              "B) reliable as",
              "C) so reliable that",
              "D) more reliable",
              "E) most reliable as"
            ],
            correct: [0],
            explanation: "'Not as ... as' est la construction de comparaison d'égalité négative. 'Not as reliable as the old one' = pas aussi fiable que l'ancien. La structure est : not + as + adjectif + as.",
            difficulty: 1,
            tags: ["as...as", "comparison"]
          },
          {
            id: "eng_adv_6",
            question: "'The higher the altitude, _____ the air.'",
            options: [
              "A) the more thin",
              "B) the thinner",
              "C) thinner",
              "D) more thinner",
              "E) the most thin"
            ],
            correct: [1],
            explanation: "Structure 'The more... the more...' (plus... plus...). 'Thin' est court (1 syllabe) → 'the thinner'. Pas de 'more' car l'adjectif est court. 'The higher, the thinner' = plus on monte, plus l'air est fin.",
            difficulty: 2,
            tags: ["the more the more", "comparative"]
          },
          {
            id: "eng_adv_7",
            question: "'_____ it was raining heavily, the match continued.'",
            options: ["A) Despite", "B) However", "C) Although", "D) In spite of", "E) But"],
            correct: [2],
            explanation: "'Although' + clause (sujet + verbe). 'Although it was raining' est correct car c'est suivi d'une clause complète. 'Despite' et 'In spite of' nécessiteraient un nom ou V-ing : 'Despite the heavy rain'.",
            difficulty: 2,
            tags: ["although", "connectors"]
          },
          {
            id: "eng_adv_8",
            question: "'She _____ arrives late for meetings.'",
            options: ["A) always never", "B) never", "C) doesn't never", "D) not ever", "E) don't never"],
            correct: [1],
            explanation: "'Never' est un adverbe de fréquence négatif qui se place AVANT le verbe principal. 'She never arrives late.' Pas de double négation en anglais standard : *doesn't never est incorrect.",
            difficulty: 1,
            tags: ["adverb placement", "frequency"]
          },
          {
            id: "eng_adv_9",
            question: "'The flight was delayed. _____, the passengers remained calm.'",
            options: ["A) Although", "B) Despite", "C) However", "D) Because", "E) Moreover"],
            correct: [2],
            explanation: "'However' est un adverbe de liaison (pas une conjonction) qui relie DEUX PHRASES séparées par un point ou point-virgule. Il exprime le contraste : le vol était en retard, cependant les passagers sont restés calmes.",
            difficulty: 2,
            tags: ["however", "sentence connectors"]
          },
          {
            id: "eng_adv_10",
            question: "'This is _____ book I've ever read.'",
            options: [
              "A) the most interesting",
              "B) the more interesting",
              "C) most interesting",
              "D) more interesting",
              "E) the interestingest"
            ],
            correct: [0],
            explanation: "Superlatif avec 'ever' : 'the most interesting book I've ever read'. 'Interesting' est long (4 syllabes) → 'the most'. L'article 'the' est obligatoire avec le superlatif.",
            difficulty: 1,
            tags: ["superlative"]
          },
          {
            id: "eng_adv_11",
            question: "'_____ the pilot's experience, the landing was smooth despite difficult conditions.'",
            options: ["A) Because", "B) Due to", "C) Although", "D) However", "E) In spite"],
            correct: [1],
            explanation: "'Due to' + nom exprime la cause : grâce à l'expérience du pilote. 'Because of' serait aussi correct (+ nom), mais 'because' nécessiterait une clause. 'Due to' est plus formel.",
            difficulty: 2,
            tags: ["due to", "cause connectors"]
          },
          {
            id: "eng_adv_12",
            question: "'He is _____ student in the class.'",
            options: [
              "A) the more talented",
              "B) the most talented",
              "C) the talentedest",
              "D) more talented",
              "E) most talented"
            ],
            correct: [1],
            explanation: "Superlatif de 'talented' (3 syllabes) : 'the most talented'. L'article 'the' est obligatoire. 'In the class' indique un groupe, ce qui appelle le superlatif (et non le comparatif).",
            difficulty: 1,
            tags: ["superlative"]
          },
          {
            id: "eng_adv_13",
            question: "'_____ in spite of the difficulties, the project was completed on time.'",
            options: [
              "A) Even",
              "B) Moreover",
              "C) Therefore",
              "D) Furthermore",
              "E) Consequently"
            ],
            correct: [0],
            explanation: "'Even in spite of' renforce la concession : MÊME malgré les difficultés. 'Moreover', 'furthermore' et 'consequently' expriment l'addition ou la conséquence, pas la concession.",
            difficulty: 2,
            tags: ["even", "concession"]
          },
          {
            id: "eng_adv_14",
            question: "'She always drives _____.'",
            options: ["A) careful", "B) carefully", "C) with careful", "D) in careful", "E) most careful"],
            correct: [1],
            explanation: "Après un verbe, on utilise un ADVERBE (carefully), pas un adjectif (careful). 'Drives carefully' = conduit prudemment. L'adverbe modifie le verbe. L'adjectif modifierait un nom.",
            difficulty: 1,
            tags: ["adverb vs adjective"]
          },
          {
            id: "eng_adv_15",
            question: "'The Airbus A380 is _____ commercial aircraft ever built.'",
            options: [
              "A) the larger",
              "B) the most large",
              "C) the largest",
              "D) larger than any",
              "E) the more large"
            ],
            correct: [2],
            explanation: "'Large' est un adjectif court (1 syllabe) → superlatif en '-est' : 'the largest'. 'Ever built' appelle le superlatif. 'The most large' est incorrect car 'large' est court.",
            difficulty: 1,
            tags: ["superlative", "aviation"]
          },
          {
            id: "eng_adv_16",
            question: "'We rarely _____ late for work.'",
            options: ["A) are", "B) is", "C) be", "D) been", "E) being"],
            correct: [0],
            explanation: "'Are' est la seule forme de 'be' qui s'accorde avec 'we'. L'ordre neutre place l'adverbe après 'be' ('We are rarely late'), même si l'ordre donné ('We rarely are late') peut se rencontrer pour une mise en relief.",
            difficulty: 1,
            tags: ["adverb placement", "be"]
          }
        ]
      },

      // =====================================================
      //  CHAPTER 9 – Vocabulary: General & Idiomatic
      // =====================================================
      {
        id: "vocab_general",
        name: "Vocabulary - General & Idiomatic",
        icon: "📚",
        theory: `<h2>Vocabulaire général et expressions idiomatiques – Cours complet</h2>

<h3>1. Collocations courantes : MAKE vs DO</h3>
<p>Ces deux verbes se traduisent souvent par « faire » en français, mais ne sont PAS interchangeables :</p>
<table>
  <tr><th>MAKE</th><th>DO</th></tr>
  <tr><td>make a decision</td><td>do homework</td></tr>
  <tr><td>make a mistake</td><td>do exercise</td></tr>
  <tr><td>make progress</td><td>do research</td></tr>
  <tr><td>make an effort</td><td>do business</td></tr>
  <tr><td>make money</td><td>do someone a favour</td></tr>
  <tr><td>make a phone call</td><td>do damage</td></tr>
  <tr><td>make an appointment</td><td>do your best</td></tr>
</table>
<p><strong>Règle générale :</strong> MAKE = créer, produire quelque chose. DO = effectuer une tâche ou activité.</p>

<h3>2. Collocations : TAKE vs HAVE</h3>
<ul>
  <li><strong>Take</strong> : take a photo, take a break, take a decision (UK), take a look, take a risk, take off, take part in, take place</li>
  <li><strong>Have</strong> : have a shower, have a meal, have a rest, have a good time, have a conversation, have difficulty</li>
</ul>

<h3>3. Expressions idiomatiques courantes</h3>
<ul>
  <li><strong>break the ice</strong> = briser la glace (commencer une conversation)</li>
  <li><strong>hit the nail on the head</strong> = mettre le doigt dessus, toucher juste</li>
  <li><strong>once in a blue moon</strong> = très rarement</li>
  <li><strong>under the weather</strong> = pas en forme, malade</li>
  <li><strong>piece of cake</strong> = très facile</li>
  <li><strong>cost an arm and a leg</strong> = coûter les yeux de la tête</li>
  <li><strong>the ball is in your court</strong> = c'est à toi de jouer</li>
  <li><strong>let the cat out of the bag</strong> = révéler un secret</li>
  <li><strong>kill two birds with one stone</strong> = faire d'une pierre deux coups</li>
  <li><strong>better late than never</strong> = mieux vaut tard que jamais</li>
</ul>

<h3>4. Mots souvent confondus (confusing words)</h3>
<ul>
  <li><strong>affect</strong> (verbe) vs <strong>effect</strong> (nom) : <em>The weather affects flights. The effect was immediate.</em></li>
  <li><strong>lay</strong> (transitif : poser) vs <strong>lie</strong> (intransitif : s'allonger) : <em>Lay the book on the table. Lie down.</em></li>
  <li><strong>borrow</strong> (emprunter) vs <strong>lend</strong> (prêter) : <em>Can I borrow your pen? Can you lend me your pen?</em></li>
  <li><strong>raise</strong> (transitif : lever) vs <strong>rise</strong> (intransitif : s'élever) : <em>Raise your hand. The sun rises.</em></li>
  <li><strong>advice</strong> (nom) vs <strong>advise</strong> (verbe) : <em>She gave me advice. I advise you to study.</em></li>
  <li><strong>lose</strong> (perdre) vs <strong>loose</strong> (lâche, desserré)</li>
  <li><strong>principal</strong> (adj : principal) vs <strong>principle</strong> (nom : principe)</li>
</ul>

<h3>5. Formation des mots (word formation)</h3>
<p><strong>Préfixes :</strong> un- (unhappy), dis- (disagree), re- (rewrite), mis- (misunderstand), over- (overload), pre- (pre-flight)</p>
<p><strong>Suffixes :</strong> -tion (information), -ness (happiness), -ment (improvement), -ful (careful), -less (careless), -able (comfortable), -ly (quickly)</p>

<h3>Pièges ENAC</h3>
<p>Les collocations make/do, les confusing words (affect/effect, raise/rise, lay/lie), et les expressions idiomatiques sont très fréquents au concours.</p>`,
        courseQuestions: [
          { id: "card_1", front: "Quelle différence retenir entre make et do ?", back: "Make s’emploie souvent pour produire ou créer (make a decision, make a mistake) ; do pour une tâche ou activité (do homework, do research). Les collocations restent à apprendre." },
          { id: "card_2", front: "Comment employer used to pour parler d’une habitude passée ?", back: "Used to + base verbale décrit une habitude ou situation passée qui n’est généralement plus vraie : I used to live near the airport." },
          { id: "card_3", front: "Quelle nuance y a-t-il entre say et tell ?", back: "Say met l’accent sur les paroles (say something) ; tell s’emploie normalement avec un destinataire (tell someone something)." }
        ],
        questions: [
          {
            id: "eng_vocab_1",
            question: "'You should _____ an effort to arrive on time.'",
            options: ["A) do", "B) take", "C) make", "D) have", "E) give"],
            correct: [2],
            explanation: "'Make an effort' est la collocation correcte. On ne dit pas *do an effort. 'Make' s'utilise pour la création ou la production : make a decision, make a mistake, make progress, make an effort.",
            difficulty: 1,
            tags: ["collocations", "make vs do"]
          },
          {
            id: "eng_vocab_2",
            question: "'The bad weather _____ all flights to the north.'",
            options: ["A) effected", "B) affected", "C) affectioned", "D) effection", "E) infect"],
            correct: [1],
            explanation: "'Affect' est un VERBE signifiant 'avoir un impact sur'. 'Effect' est généralement un NOM signifiant 'résultat'. La mauvaise météo a AFFECTÉ tous les vols. Piège classique : affect = verbe, effect = nom.",
            difficulty: 2,
            tags: ["confusing words", "affect vs effect"]
          },
          {
            id: "eng_vocab_3",
            question: "What does the idiom 'once in a blue moon' mean?",
            options: [
              "A) Very often",
              "B) Very rarely",
              "C) At night",
              "D) When sad",
              "E) By accident"
            ],
            correct: [1],
            explanation: "'Once in a blue moon' signifie 'très rarement', presque jamais. L'expression vient du fait qu'une 'blue moon' (deuxième pleine lune dans un même mois) est un événement rare.",
            difficulty: 1,
            tags: ["idioms"]
          },
          {
            id: "eng_vocab_4",
            question: "'Can you _____ me your pen, please? I'll give it back.'",
            options: ["A) borrow", "B) lend", "C) rent", "D) give", "E) bring"],
            correct: [1],
            explanation: "'Lend' = prêter (donner temporairement). 'Borrow' = emprunter (recevoir temporairement). Le locuteur DEMANDE à l'autre de lui prêter son stylo. 'Can you lend me' = peux-tu me prêter.",
            difficulty: 2,
            tags: ["confusing words", "lend vs borrow"]
          },
          {
            id: "eng_vocab_5",
            question: "'I need to _____ some research before writing the report.'",
            options: ["A) make", "B) take", "C) have", "D) do", "E) give"],
            correct: [3],
            explanation: "'Do research' est la collocation correcte. On fait de la recherche = do research. 'Make' ne s'utilise pas avec 'research'. Autres collocations avec 'do' : do homework, do business, do your best.",
            difficulty: 1,
            tags: ["collocations", "make vs do"]
          },
          {
            id: "eng_vocab_6",
            question: "'The sun _____ in the east and sets in the west.'",
            options: ["A) raises", "B) rises", "C) rose", "D) raised", "E) arises"],
            correct: [1],
            explanation: "'Rise' (intransitif) = s'élever, se lever. Le soleil SE lève. 'Raise' (transitif) nécessite un complément : raise your hand (lever votre main). 'The sun rises' = le soleil se lève (pas d'objet).",
            difficulty: 2,
            tags: ["confusing words", "raise vs rise"]
          },
          {
            id: "eng_vocab_7",
            question: "'The exam was a _____! I finished in 30 minutes.'",
            options: [
              "A) piece of cake",
              "B) hot potato",
              "C) cold turkey",
              "D) tough cookie",
              "E) hard nut"
            ],
            correct: [0],
            explanation: "'A piece of cake' = quelque chose de très facile (du gâteau). L'examen était facile, fini en 30 minutes. 'A hot potato' = un sujet controversé, 'a tough cookie' = une personne tenace.",
            difficulty: 1,
            tags: ["idioms"]
          },
          {
            id: "eng_vocab_8",
            question: "'Please _____ down on the bed and rest.'",
            options: ["A) lay", "B) lie", "C) laid", "D) lied", "E) lain"],
            correct: [1],
            explanation: "'Lie' (intransitif) = s'allonger. 'Lie down on the bed' = allongez-vous sur le lit. 'Lay' (transitif) = poser quelque chose : 'Lay the book on the table'. C'est un des pièges les plus courants en anglais.",
            difficulty: 2,
            tags: ["confusing words", "lay vs lie"]
          },
          {
            id: "eng_vocab_9",
            question: "'Her _____ was very helpful. She told me to study grammar first.'",
            options: ["A) advise", "B) advices", "C) advice", "D) advising", "E) advisor"],
            correct: [2],
            explanation: "'Advice' est un nom INDÉNOMBRABLE (pas de pluriel, pas de 'a'). 'Her advice' = son conseil. 'Advise' est le VERBE. On ne dit JAMAIS *advices. Pour le pluriel : 'pieces of advice'.",
            difficulty: 2,
            tags: ["confusing words", "advice vs advise"]
          },
          {
            id: "eng_vocab_10",
            question: "'He _____ a serious mistake during the landing procedure.'",
            options: ["A) did", "B) made", "C) took", "D) had", "E) got"],
            correct: [1],
            explanation: "'Make a mistake' est la collocation correcte. On ne dit pas *do a mistake. 'Make' s'utilise pour les erreurs, décisions, progrès, efforts : make a mistake, make a decision.",
            difficulty: 1,
            tags: ["collocations", "make a mistake"]
          },
          {
            id: "eng_vocab_11",
            question: "What does 'to let the cat out of the bag' mean?",
            options: [
              "A) To release an animal",
              "B) To reveal a secret",
              "C) To make a mistake",
              "D) To start a fight",
              "E) To solve a problem"
            ],
            correct: [1],
            explanation: "'Let the cat out of the bag' = révéler un secret involontairement. C'est une expression idiomatique qui n'a rien à voir avec un vrai chat ! En français : vendre la mèche.",
            difficulty: 1,
            tags: ["idioms"]
          },
          {
            id: "eng_vocab_12",
            question: "'The company decided to _____ the old equipment.'",
            options: ["A) replace", "B) reply", "C) replay", "D) repay", "E) repeal"],
            correct: [0],
            explanation: "'Replace' = remplacer. L'entreprise a décidé de remplacer l'ancien équipement. 'Reply' = répondre, 'replay' = rejouer, 'repay' = rembourser, 'repeal' = abroger (une loi).",
            difficulty: 1,
            tags: ["vocabulary", "word formation"]
          },
          {
            id: "eng_vocab_13",
            question: "'The flight was _____ due to a technical problem.' (Choose the word meaning 'postponed')",
            options: ["A) cancelled", "B) delayed", "C) diverted", "D) departed", "E) declined"],
            correct: [1],
            explanation: "'Delayed' = retardé, reporté. Le vol a été retardé à cause d'un problème technique. 'Cancelled' = annulé (plus fort), 'diverted' = dérouté, 'departed' = parti, 'declined' = refusé.",
            difficulty: 1,
            tags: ["vocabulary", "aviation"]
          },
          {
            id: "eng_vocab_14",
            question: "'I couldn't _____ the meeting because I was ill.'",
            options: ["A) assist", "B) attend", "C) present", "D) assist to", "E) join to"],
            correct: [1],
            explanation: "'Attend' = assister à (être présent à). 'Assist' = aider (faux ami !). En français, 'assister à' = être présent → en anglais, 'attend'. C'est un faux ami classique pour les francophones.",
            difficulty: 2,
            tags: ["false friends", "attend vs assist"]
          },
          {
            id: "eng_vocab_15",
            question: "'She's feeling a bit _____ today. I think she might be getting a cold.'",
            options: [
              "A) over the moon",
              "B) on cloud nine",
              "C) under the weather",
              "D) in hot water",
              "E) on thin ice"
            ],
            correct: [2],
            explanation: "'Under the weather' = pas en forme, un peu malade. L'indice 'getting a cold' (attraper un rhume) confirme ce sens. 'Over the moon' et 'on cloud nine' = très heureux. 'In hot water' = en difficulté.",
            difficulty: 2,
            tags: ["idioms"]
          },
          {
            id: "eng_vocab_16",
            question: "'The _____ reason for the accident was pilot error.'",
            options: ["A) principle", "B) principal", "C) princely", "D) principled", "E) prior"],
            correct: [1],
            explanation: "'Principal' (adjectif) = principal, le plus important. 'Principle' (nom) = un principe, une règle morale. La raison PRINCIPALE de l'accident. Ces deux mots sont souvent confondus.",
            difficulty: 2,
            tags: ["confusing words", "principal vs principle"]
          },
          {
            id: "eng_vocab_17",
            question: "'He killed two birds with one _____.'",
            options: ["A) arrow", "B) stone", "C) shot", "D) hit", "E) throw"],
            correct: [1],
            explanation: "'Kill two birds with one stone' = faire d'une pierre deux coups. C'est une expression idiomatique figée. On ne peut pas changer 'stone' par un autre mot, même si le sens serait logique.",
            difficulty: 1,
            tags: ["idioms"]
          }
        ]
      },

      // =====================================================
      //  CHAPTER 10 – Vocabulary: Aviation & Technical
      // =====================================================
      {
        id: "vocab_aviation",
        name: "Vocabulary - Aviation & Technical",
        icon: "✈️",
        theory: `<h2>Vocabulaire aéronautique en anglais – Cours complet</h2>

<h3>1. Parties de l'avion (Aircraft parts)</h3>
<ul>
  <li><strong>Fuselage</strong> : corps principal de l'avion</li>
  <li><strong>Wings</strong> : ailes (left/right wing)</li>
  <li><strong>Cockpit / Flight deck</strong> : poste de pilotage</li>
  <li><strong>Tail</strong> : queue de l'avion (vertical stabiliser = dérive, horizontal stabiliser = plan fixe horizontal)</li>
  <li><strong>Rudder</strong> : gouverne de direction (axe de lacet / yaw)</li>
  <li><strong>Elevator</strong> : gouverne de profondeur (axe de tangage / pitch)</li>
  <li><strong>Ailerons</strong> : sur les ailes, contrôlent le roulis (roll)</li>
  <li><strong>Flaps</strong> : volets, augmentent la portance (lift) à basse vitesse</li>
  <li><strong>Landing gear</strong> : train d'atterrissage (retractable = escamotable)</li>
  <li><strong>Engine / Powerplant</strong> : moteur (jet engine = réacteur, propeller = hélice)</li>
  <li><strong>Propeller</strong> : hélice</li>
  <li><strong>Nose</strong> : nez de l'avion</li>
</ul>

<h3>2. Phases de vol (Flight phases)</h3>
<ul>
  <li><strong>Pre-flight check / Walk-around</strong> : inspection pré-vol</li>
  <li><strong>Taxi / Taxiing</strong> : roulage au sol</li>
  <li><strong>Takeoff / Take-off</strong> : décollage (V1 = decision speed, VR = rotation speed)</li>
  <li><strong>Climb</strong> : montée (initial climb, cruise climb)</li>
  <li><strong>Cruise</strong> : croisière (cruise altitude, cruise speed)</li>
  <li><strong>Descent</strong> : descente</li>
  <li><strong>Approach</strong> : approche (ILS approach = approche aux instruments)</li>
  <li><strong>Landing</strong> : atterrissage (touchdown = toucher des roues)</li>
  <li><strong>Go-around</strong> : remise de gaz (missed approach)</li>
</ul>

<h3>3. Phraséologie ATC de base</h3>
<ul>
  <li><strong>Roger</strong> : message reçu et compris</li>
  <li><strong>Wilco</strong> : will comply (je m'exécute)</li>
  <li><strong>Affirm</strong> : oui (pas "yes")</li>
  <li><strong>Negative</strong> : non</li>
  <li><strong>Say again</strong> : répétez (pas "repeat" qui signifie refaire une action)</li>
  <li><strong>Cleared</strong> : autorisé (cleared for takeoff = autorisé au décollage)</li>
  <li><strong>Hold short</strong> : restez avant (la piste)</li>
  <li><strong>Squawk</strong> : transpondre un code</li>
  <li><strong>Mayday</strong> : détresse (3 fois). <strong>Pan-pan</strong> : urgence (3 fois)</li>
</ul>

<h3>4. Météo aéronautique</h3>
<ul>
  <li><strong>METAR</strong> : rapport météo d'observation</li>
  <li><strong>TAF</strong> : prévision météo d'aérodrome</li>
  <li><strong>CAVOK</strong> : Ceiling And Visibility OK</li>
  <li><strong>Ceiling</strong> : plafond nuageux</li>
  <li><strong>Visibility</strong> : visibilité</li>
  <li><strong>Turbulence</strong> : turbulences (clear air turbulence = CAT)</li>
  <li><strong>Crosswind</strong> : vent traversier. <strong>Headwind</strong> : vent de face. <strong>Tailwind</strong> : vent arrière</li>
  <li><strong>Icing</strong> : givrage</li>
  <li><strong>Thunderstorm (CB)</strong> : orage (cumulonimbus)</li>
</ul>

<h3>5. Navigation et instruments</h3>
<ul>
  <li><strong>Altimeter</strong> : altimètre. <strong>Airspeed indicator</strong> : badin (indicateur de vitesse)</li>
  <li><strong>Heading</strong> : cap. <strong>Bearing</strong> : relèvement. <strong>Course</strong> : route</li>
  <li><strong>VOR</strong> : VHF Omnidirectional Range. <strong>NDB</strong> : Non-Directional Beacon</li>
  <li><strong>ILS</strong> : Instrument Landing System. <strong>GPS</strong> : Global Positioning System</li>
  <li><strong>Flight level (FL)</strong> : niveau de vol (FL350 = 35 000 feet)</li>
  <li><strong>Waypoint</strong> : point de passage. <strong>Fix</strong> : point de navigation</li>
</ul>

<h3>6. Alphabet OACI (ICAO phonetic alphabet)</h3>
<p>Alpha, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliet, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.</p>`,
        courseQuestions: [
          { id: "roger_wilco", front: "Que signifient Roger et Wilco en radiotéléphonie ?", back: "Roger signifie que la dernière transmission a été reçue. Wilco signifie que le message a été reçu, compris et que l’instruction sera exécutée." },
          { id: "flight_controls", front: "Quelles commandes agissent principalement sur le roulis, le tangage et le lacet ?", back: "Les ailerons commandent le roulis, la gouverne de profondeur le tangage et la gouverne de direction le lacet." }
        ],
        questions: [
          {
            id: "eng_avi_1",
            question: "'The _____ controls the yaw axis of the aircraft.'",
            options: ["A) elevator", "B) aileron", "C) flap", "D) rudder", "E) spoiler"],
            correct: [3],
            explanation: "Le 'rudder' (gouverne de direction) contrôle l'axe de lacet (yaw). L'elevator contrôle le tangage (pitch), les ailerons contrôlent le roulis (roll), les flaps augmentent la portance.",
            difficulty: 2,
            tags: ["aircraft parts", "flight controls"]
          },
          {
            id: "eng_avi_2",
            question: "In ATC phraseology, what does 'Roger' mean?",
            options: [
              "A) Yes, I agree",
              "B) Message received",
              "C) I will comply with your instruction",
              "D) Please repeat",
              "E) Negative"
            ],
            correct: [1],
            explanation: "'Roger' signifie que la dernière transmission a été reçue ; ce mot ne confirme pas à lui seul la compréhension ni l'exécution d'une instruction. 'Wilco' signifie que le message a été reçu, compris et que l'instruction sera exécutée.",
            difficulty: 1,
            tags: ["ATC phraseology"]
          },
          {
            id: "eng_avi_3",
            question: "'The aircraft is in the _____ phase, maintaining FL350 at constant speed.'",
            options: ["A) climb", "B) approach", "C) cruise", "D) descent", "E) taxi"],
            correct: [2],
            explanation: "'Cruise' = croisière. L'avion maintient un niveau de vol (FL350 = 35 000 pieds) et une vitesse constante. C'est la phase la plus longue du vol, entre la montée et la descente.",
            difficulty: 1,
            tags: ["flight phases"]
          },
          {
            id: "eng_avi_4",
            question: "'The _____ are extended during landing to increase lift at low speed.'",
            options: ["A) ailerons", "B) rudders", "C) flaps", "D) engines", "E) spoilers"],
            correct: [2],
            explanation: "Les 'flaps' (volets) sont déployés pendant l'atterrissage pour augmenter la portance (lift) à basse vitesse. Ils modifient le profil de l'aile. Les spoilers réduisent la portance, les ailerons contrôlent le roulis.",
            difficulty: 1,
            tags: ["aircraft parts", "flaps"]
          },
          {
            id: "eng_avi_5",
            question: "'A strong _____ from the left forced the pilot to correct the alignment on final approach.'",
            options: ["A) headwind", "B) tailwind", "C) crosswind", "D) updraft", "E) downdraft"],
            correct: [2],
            explanation: "Un 'crosswind' (vent traversier) vient du côté, forçant le pilote à corriger l'alignement. 'Headwind' = vent de face, 'tailwind' = vent arrière, 'updraft' = courant ascendant, 'downdraft' = courant descendant.",
            difficulty: 2,
            tags: ["aviation weather"]
          },
          {
            id: "eng_avi_6",
            question: "What does the ATC instruction 'Squawk 7700' indicate?",
            options: [
              "A) Normal flight",
              "B) Radio failure",
              "C) Emergency / distress",
              "D) Hijacking",
              "E) VFR conditions"
            ],
            correct: [2],
            explanation: "Le code transpondeur 7700 indique une situation d'urgence/détresse. C'est un code universel. 7600 = panne radio, 7500 = détournement/piraterie. Ces codes sont essentiels à connaître.",
            difficulty: 2,
            tags: ["ATC phraseology", "squawk codes"]
          },
          {
            id: "eng_avi_7",
            question: "'CAVOK' stands for:",
            options: [
              "A) Calm Air, Visibility OK",
              "B) Ceiling And Visibility OK",
              "C) Clear Air, Variable OK",
              "D) Cloud Amount Very OK",
              "E) Ceiling And Visibility Over Kilometres"
            ],
            correct: [1],
            explanation: "CAVOK = Ceiling And Visibility OK. Cela signifie : visibilité ≥ 10 km, pas de nuages significatifs en dessous de 5000 ft (ou de l'altitude sectorielle la plus haute), et pas de phénomène météo significatif.",
            difficulty: 2,
            tags: ["aviation weather", "METAR"]
          },
          {
            id: "eng_avi_8",
            question: "'The pilot declared a _____ because one engine had completely failed.'",
            options: ["A) roger", "B) wilco", "C) pan-pan", "D) mayday", "E) squawk"],
            correct: [3],
            explanation: "'Mayday' est l'appel de détresse pour une situation mettant la vie en danger (panne moteur complète). 'Pan-pan' est pour une urgence moins grave. 'Mayday' se dit trois fois : 'Mayday, mayday, mayday.'",
            difficulty: 1,
            tags: ["ATC phraseology", "emergency"]
          },
          {
            id: "eng_avi_9",
            question: "In the ICAO phonetic alphabet, the letter 'G' is represented by:",
            options: ["A) George", "B) Germany", "C) Golf", "D) Gamma", "E) Gold"],
            correct: [2],
            explanation: "Dans l'alphabet phonétique OACI, G = Golf. C'est l'alphabet standardisé internationalement pour éviter les confusions radio. Chaque lettre a un mot associé unique.",
            difficulty: 1,
            tags: ["ICAO alphabet"]
          },
          {
            id: "eng_avi_10",
            question: "'The _____ shows the aircraft's speed relative to the surrounding air.'",
            options: [
              "A) altimeter",
              "B) attitude indicator",
              "C) airspeed indicator",
              "D) heading indicator",
              "E) vertical speed indicator"
            ],
            correct: [2],
            explanation: "L'ASI (airspeed indicator / badin) indique la vitesse par rapport à l'air environnant (IAS = Indicated Airspeed). L'altimètre mesure l'altitude, l'indicateur d'attitude montre l'assiette.",
            difficulty: 1,
            tags: ["instruments"]
          },
          {
            id: "eng_avi_11",
            question: "'The _____ is retracted after takeoff to reduce drag.'",
            options: ["A) flaps", "B) landing gear", "C) rudder", "D) elevator", "E) wings"],
            correct: [1],
            explanation: "Le 'landing gear' (train d'atterrissage) est rentré (retracted) après le décollage pour réduire la traînée aérodynamique (drag). Un train escamotable (retractable) améliore les performances en vol.",
            difficulty: 1,
            tags: ["aircraft parts", "landing gear"]
          },
          {
            id: "eng_avi_12",
            question: "'The ILS provides both _____ and vertical guidance during approach.'",
            options: ["A) speed", "B) lateral", "C) altitude", "D) heading", "E) attitude"],
            correct: [1],
            explanation: "L'ILS (Instrument Landing System) fournit un guidage LATÉRAL (localizer) et vertical (glide slope) pour l'approche de précision. 'Lateral guidance' = guidage en azimut sur l'axe de piste.",
            difficulty: 2,
            tags: ["navigation", "ILS"]
          },
          {
            id: "eng_avi_13",
            question: "In ATC communications, 'Say again' is used instead of:",
            options: ["A) Roger", "B) Repeat", "C) Copy", "D) Confirm", "E) Affirm"],
            correct: [1],
            explanation: "'Say again' = répétez le message. En phraséologie ATC, on n'utilise PAS 'repeat' car ce mot est réservé à l'artillerie militaire (signifiant 'refaire un tir'). C'est un point important de phraséologie.",
            difficulty: 2,
            tags: ["ATC phraseology"]
          },
          {
            id: "eng_avi_14",
            question: "'The pilot performed a _____ because the runway was obstructed.'",
            options: ["A) touchdown", "B) go-around", "C) flare", "D) taxi", "E) hold short"],
            correct: [1],
            explanation: "Un 'go-around' (remise de gaz) est effectué quand l'atterrissage est interrompu. La piste était obstruée, donc le pilote remet les gaz pour reprendre de l'altitude et retenter l'approche.",
            difficulty: 1,
            tags: ["flight phases", "go-around"]
          },
          {
            id: "eng_avi_15",
            question: "'V1 is the speed beyond which the takeoff _____.'",
            options: [
              "A) must be continued",
              "B) can be stopped",
              "C) is optional",
              "D) begins",
              "E) is cancelled"
            ],
            correct: [0],
            explanation: "V1 est la 'decision speed' : au-delà de V1, le décollage DOIT être poursuivi car la distance restante est insuffisante pour s'arrêter en toute sécurité. En dessous de V1, le décollage peut être interrompu (rejected takeoff).",
            difficulty: 2,
            tags: ["flight phases", "takeoff speeds"]
          },
          {
            id: "eng_avi_16",
            question: "'CAT stands for _____ and can affect aircraft at high altitude.'",
            options: [
              "A) Calm Air Temperature",
              "B) Clear Air Turbulence",
              "C) Cloud Altitude Temperature",
              "D) Controlled Air Traffic",
              "E) Central Aviation Terminal"
            ],
            correct: [1],
            explanation: "CAT = Clear Air Turbulence (turbulence en air clair). C'est une turbulence qui se produit sans nuages visibles, souvent à haute altitude près du jet stream. Elle est difficile à prévoir et détecter.",
            difficulty: 2,
            tags: ["aviation weather", "turbulence"]
          },
          {
            id: "eng_avi_17",
            question: "'The _____ is the main body structure of an aircraft to which the wings and tail are attached.'",
            options: ["A) cockpit", "B) nacelle", "C) fuselage", "D) pylon", "E) fairing"],
            correct: [2],
            explanation: "Le 'fuselage' est le corps principal de l'avion. Les ailes, la queue, le train d'atterrissage et les moteurs y sont fixés. 'Cockpit' = poste de pilotage, 'nacelle' = carénage moteur.",
            difficulty: 1,
            tags: ["aircraft parts", "fuselage"]
          }
        ]
      },

      // =====================================================
      //  CHAPTER 11 – Reading Comprehension
      // =====================================================
      {
        id: "reading_comprehension",
        name: "Reading Comprehension",
        icon: "📖",
        theory: `<h2>Compréhension écrite – Stratégies et conseils</h2>

<h3>1. Types de questions</h3>
<p>L'épreuve de compréhension écrite de l'ENAC propose des textes courts (aviation, actualité, science) suivis de questions portant sur :</p>
<ul>
  <li><strong>L'idée principale</strong> (main idea) : De quoi parle le texte ?</li>
  <li><strong>Les détails spécifiques</strong> (specific details) : Que dit exactement le texte ?</li>
  <li><strong>L'inférence</strong> (inference) : Que peut-on déduire du texte ?</li>
  <li><strong>Le vocabulaire en contexte</strong> (vocabulary in context) : Que signifie ce mot dans CE contexte ?</li>
  <li><strong>L'attitude de l'auteur</strong> (author's tone/attitude) : Quel est le point de vue de l'auteur ?</li>
</ul>

<h3>2. Stratégie de lecture</h3>
<ol>
  <li><strong>Lisez d'abord les questions</strong> (pas les options) pour savoir quoi chercher.</li>
  <li><strong>Lisez le texte une fois rapidement</strong> (skimming) pour comprendre l'idée générale.</li>
  <li><strong>Relisez attentivement</strong> les passages pertinents pour chaque question (scanning).</li>
  <li><strong>Méfiez-vous des distracteurs</strong> : les mauvaises réponses contiennent souvent des mots du texte utilisés dans un contexte différent.</li>
  <li><strong>Ne faites pas d'hypothèses</strong> basées sur vos connaissances personnelles – répondez uniquement avec ce que dit le texte.</li>
</ol>

<h3>3. Questions d'inférence</h3>
<p>L'inférence demande de tirer une conclusion logique à partir d'informations implicites. Le texte ne dit pas directement la réponse, mais les indices permettent de la déduire.</p>
<p><strong>Indices dans les questions :</strong> « It can be inferred that... », « The author implies... », « What is suggested by... »</p>

<h3>4. Vocabulaire en contexte</h3>
<p>Ne vous fiez pas au premier sens du mot. Relisez la phrase et les phrases autour pour comprendre le sens dans CE contexte précis.</p>
<p>Exemple : « The company decided to <em>ground</em> all its aircraft. » → « ground » ici ne signifie pas « sol » mais « interdire de voler ».</p>

<h3>5. Pièges courants</h3>
<ul>
  <li>Choisir une réponse qui est vraie en général mais n'est pas dans le texte</li>
  <li>Confondre ce que l'auteur RAPPORTE et ce qu'il CROIT</li>
  <li>Se laisser piéger par des mots identiques entre le texte et une mauvaise réponse</li>
  <li>Répondre trop vite sans relire le passage concerné</li>
</ul>

<h3>Conseil final</h3>
<p>L'ENAC teste la compréhension précise, pas les connaissances générales. La réponse est TOUJOURS dans le texte ou déductible du texte. Entraînez-vous à lire des articles en anglais sur l'aviation, la technologie et l'actualité.</p>`,
        courseQuestions: [
          { id: "card_1", front: "Que signifie skimming lors d’une compréhension écrite ?", back: "Lire rapidement pour saisir le thème et l’idée générale, sans chercher chaque détail." },
          { id: "card_2", front: "Que signifie scanning ?", back: "Parcourir le texte pour repérer une information précise, comme un nom, un chiffre ou une date." },
          { id: "card_3", front: "Comment répondre à une question d’inférence ?", back: "Combiner des indices explicites du texte sans ajouter une information qui n’y est pas étayée." }
        ],
        questions: [
          {
            id: "eng_read_1",
            question: "Read the passage and answer the question.",
            passage: "The Boeing 737 MAX was grounded worldwide in March 2019 following two fatal crashes within five months. Investigations revealed that a flawed automated system called MCAS (Manoeuvring Characteristics Augmentation System) repeatedly pushed the nose of the aircraft down based on data from a single angle-of-attack sensor. The pilots in both crashes struggled to override the system. Boeing was later criticised for not adequately informing airlines and pilots about MCAS and its potential risks. The aircraft was eventually cleared to fly again in late 2020 after significant software modifications and enhanced pilot training requirements.",
            options: [
              "A) The 737 MAX was grounded because of engine failures.",
              "B) MCAS used data from multiple sensors to function correctly.",
              "C) A faulty automated system was identified as a key factor in the crashes.",
              "D) Boeing immediately informed all pilots about MCAS risks.",
              "E) The aircraft has never been allowed to fly again."
            ],
            correct: [2],
            explanation: "Le texte dit clairement que le système MCAS était défaillant ('flawed automated system') et qu'il a joué un rôle clé dans les crashes. Les autres réponses contredisent le texte : MCAS utilisait UN SEUL capteur, pas plusieurs ; Boeing a été CRITIQUÉ pour ne PAS avoir informé les pilotes ; l'avion a finalement été autorisé à voler.",
            difficulty: 2,
            tags: ["reading comprehension", "aviation"]
          },
          {
            id: "eng_read_2",
            question: "Based on the passage, what can be inferred about MCAS?",
            passage: "The Boeing 737 MAX was grounded worldwide in March 2019 following two fatal crashes within five months. Investigations revealed that a flawed automated system called MCAS (Manoeuvring Characteristics Augmentation System) repeatedly pushed the nose of the aircraft down based on data from a single angle-of-attack sensor. The pilots in both crashes struggled to override the system. Boeing was later criticised for not adequately informing airlines and pilots about MCAS and its potential risks. The aircraft was eventually cleared to fly again in late 2020 after significant software modifications and enhanced pilot training requirements.",
            options: [
              "A) It was a well-tested system before deployment.",
              "B) It had a design flaw related to redundancy in its sensor input.",
              "C) It was developed by Airbus.",
              "D) It only affected flights in the United States.",
              "E) Pilots were thoroughly trained on it before the crashes."
            ],
            correct: [1],
            explanation: "On peut INFÉRER un défaut de conception lié à la redondance : le système n'utilisait qu'UN SEUL capteur d'angle d'attaque (manque de redondance). Un système de sécurité bien conçu aurait utilisé des données de capteurs multiples pour vérification croisée.",
            difficulty: 3,
            tags: ["reading comprehension", "inference"]
          },
          {
            id: "eng_read_3",
            question: "Read the passage and answer: What is the main purpose of this text?",
            passage: "Sustainable Aviation Fuel (SAF) is considered one of the most promising solutions to reduce the aviation industry's carbon footprint. Made from renewable resources such as used cooking oil, agricultural waste, and even captured carbon dioxide, SAF can reduce lifecycle carbon emissions by up to 80% compared to conventional jet fuel. However, SAF currently accounts for less than 1% of global jet fuel consumption, primarily due to its high production cost – typically two to five times more expensive than fossil-based kerosene. Airlines and governments are investing heavily in scaling up production, with the European Union mandating that 2% of aviation fuel must be SAF by 2025, rising to 70% by 2050.",
            options: [
              "A) To criticise airlines for not using SAF",
              "B) To explain what SAF is and discuss its potential and current limitations",
              "C) To argue that SAF should replace all fossil fuels immediately",
              "D) To describe how cooking oil is recycled",
              "E) To promote a specific airline's environmental programme"
            ],
            correct: [1],
            explanation: "L'objectif principal du texte est d'EXPLIQUER ce qu'est le SAF et de DISCUTER son potentiel (réduction des émissions de 80 %) ET ses limites actuelles (coût élevé, moins de 1 % de la consommation). Le texte est informatif et équilibré, pas critique ni promotionnel.",
            difficulty: 2,
            tags: ["reading comprehension", "main idea"]
          },
          {
            id: "eng_read_4",
            question: "Based on the passage, what does 'lifecycle carbon emissions' most likely refer to?",
            passage: "Sustainable Aviation Fuel (SAF) is considered one of the most promising solutions to reduce the aviation industry's carbon footprint. Made from renewable resources such as used cooking oil, agricultural waste, and even captured carbon dioxide, SAF can reduce lifecycle carbon emissions by up to 80% compared to conventional jet fuel. However, SAF currently accounts for less than 1% of global jet fuel consumption, primarily due to its high production cost – typically two to five times more expensive than fossil-based kerosene.",
            options: [
              "A) Emissions produced only during the flight",
              "B) Emissions from manufacturing the aircraft",
              "C) Total emissions from production, transport, and burning of the fuel",
              "D) Carbon dioxide in the atmosphere",
              "E) The amount of fuel consumed per flight"
            ],
            correct: [2],
            explanation: "'Lifecycle' (cycle de vie) emissions = les émissions TOTALES à chaque étape : production, transport et combustion du carburant. Le mot 'lifecycle' implique l'ensemble du processus, pas seulement l'utilisation finale.",
            difficulty: 2,
            tags: ["reading comprehension", "vocabulary in context"]
          },
          {
            id: "eng_read_5",
            question: "Read the passage and answer: According to the text, what is the main reason air traffic controllers use standard phraseology?",
            passage: "Air traffic controllers around the world use a standardised set of phrases and terminology known as ICAO phraseology. This common language ensures that instructions are understood clearly and without ambiguity, regardless of the nationality of the pilot or controller. Miscommunication has been identified as a contributing factor in several major aviation accidents, most notably the 1977 Tenerife disaster, where a misunderstanding between the control tower and a KLM crew led to the deadliest accident in aviation history. Since then, the International Civil Aviation Organisation has continually refined and reinforced the importance of standardised radio communication procedures.",
            options: [
              "A) To make communication faster",
              "B) To ensure clear and unambiguous communication between all nationalities",
              "C) To reduce the workload of controllers",
              "D) To comply with European regulations",
              "E) To replace national languages entirely"
            ],
            correct: [1],
            explanation: "Le texte dit explicitement que la phraséologie standardisée 'ensures that instructions are understood clearly and without ambiguity, regardless of the nationality'. La raison principale est la clarté et la suppression de l'ambiguïté dans la communication internationale.",
            difficulty: 1,
            tags: ["reading comprehension", "specific details"]
          },
          {
            id: "eng_read_6",
            question: "What can be inferred about the 1977 Tenerife disaster from the passage?",
            passage: "Air traffic controllers around the world use a standardised set of phrases and terminology known as ICAO phraseology. This common language ensures that instructions are understood clearly and without ambiguity, regardless of the nationality of the pilot or controller. Miscommunication has been identified as a contributing factor in several major aviation accidents, most notably the 1977 Tenerife disaster, where a misunderstanding between the control tower and a KLM crew led to the deadliest accident in aviation history. Since then, the International Civil Aviation Organisation has continually refined and reinforced the importance of standardised radio communication procedures.",
            options: [
              "A) It was caused solely by bad weather.",
              "B) It led to improvements in communication standards.",
              "C) It happened because pilots didn't speak English.",
              "D) It was a minor incident.",
              "E) It occurred because of a mechanical failure."
            ],
            correct: [1],
            explanation: "On peut INFÉRER que la catastrophe de Tenerife a conduit à des améliorations des normes de communication car le texte dit 'Since then, ICAO has continually refined... standardised radio communication procedures'. Le mot 'since then' relie directement l'accident aux améliorations.",
            difficulty: 2,
            tags: ["reading comprehension", "inference"]
          },
          {
            id: "eng_read_7",
            question: "Read the passage and answer: What is the author's tone in this passage?",
            passage: "Electric aircraft represent an exciting frontier in aviation technology. Companies such as Heart Aerospace and Eviation are developing all-electric regional aircraft that could carry up to 30 passengers on short routes by 2028. While battery technology has improved dramatically, the energy density of current batteries remains far below that of jet fuel, limiting electric aircraft to routes under 500 kilometres. Nevertheless, for short regional flights, which account for a significant portion of domestic air travel, electric propulsion could dramatically reduce both emissions and operating costs.",
            options: [
              "A) Pessimistic and critical",
              "B) Neutral and unbiased",
              "C) Cautiously optimistic",
              "D) Strongly negative",
              "E) Indifferent"
            ],
            correct: [2],
            explanation: "Le ton est PRUDEMMENT OPTIMISTE : l'auteur présente les avions électriques positivement ('exciting frontier', 'could dramatically reduce') tout en reconnaissant les limites ('energy density remains far below', 'limiting to routes under 500 km'). C'est un optimisme nuancé.",
            difficulty: 3,
            tags: ["reading comprehension", "author's tone"]
          },
          {
            id: "eng_read_8",
            question: "According to the passage, what is the main limitation of electric aircraft?",
            passage: "Electric aircraft represent an exciting frontier in aviation technology. Companies such as Heart Aerospace and Eviation are developing all-electric regional aircraft that could carry up to 30 passengers on short routes by 2028. While battery technology has improved dramatically, the energy density of current batteries remains far below that of jet fuel, limiting electric aircraft to routes under 500 kilometres. Nevertheless, for short regional flights, which account for a significant portion of domestic air travel, electric propulsion could dramatically reduce both emissions and operating costs.",
            options: [
              "A) Their cost is too high",
              "B) No companies are developing them",
              "C) Battery energy density is insufficient for long routes",
              "D) Pilots refuse to fly them",
              "E) They are too noisy"
            ],
            correct: [2],
            explanation: "Le texte identifie clairement la limite principale : 'the energy density of current batteries remains far below that of jet fuel, limiting electric aircraft to routes under 500 kilometres'. La densité énergétique des batteries est insuffisante pour les longs trajets.",
            difficulty: 1,
            tags: ["reading comprehension", "specific details"]
          },
          {
            id: "eng_read_9",
            question: "Read the passage. What does the word 'grounded' mean in this context?",
            passage: "Following the discovery of micro-cracks in the wing structures of several Airbus A380 aircraft in 2012, regulators ordered inspections of the entire fleet. Some airlines had aircraft grounded for several weeks while repairs were carried out. Airbus acknowledged the issue and developed a long-term repair programme. The company stated that the cracks, while concerning, did not pose an immediate safety risk to passengers.",
            options: [
              "A) Crashed",
              "B) Flying at low altitude",
              "C) Prevented from flying / kept on the ground",
              "D) Painted on the ground",
              "E) Sent back to the factory"
            ],
            correct: [2],
            explanation: "'Grounded' dans le contexte aéronautique signifie 'interdit de vol, maintenu au sol'. Les avions ont été cloués au sol pendant les réparations. Ce n'est PAS le même sens que 'grounded' (mis à la terre en électricité) ou 'grounded' (puni chez les enfants).",
            difficulty: 1,
            tags: ["reading comprehension", "vocabulary in context"]
          },
          {
            id: "eng_read_10",
            question: "Read the passage and answer: What does the passage suggest about the future of air traffic management?",
            passage: "With global air traffic expected to double by 2040, current air traffic management systems will need significant upgrades to handle the increased volume safely and efficiently. The Single European Sky ATM Research (SESAR) programme and the American NextGen initiative are developing next-generation systems that use satellite-based navigation, digital communications, and artificial intelligence to optimise flight paths and reduce delays. These systems promise to cut fuel consumption by up to 10% through more direct routing and continuous descent approaches. However, implementation has been slow due to the enormous cost and the need for international coordination across dozens of countries and airlines.",
            options: [
              "A) Current systems are sufficient for future traffic",
              "B) Modernisation is needed but faces cost and coordination challenges",
              "C) AI will completely replace human controllers by 2040",
              "D) Satellite navigation is too unreliable for aviation",
              "E) Only Europe is working on ATM modernisation"
            ],
            correct: [1],
            explanation: "Le texte présente la nécessité de moderniser les systèmes ATM (trafic doublé d'ici 2040, besoins d'améliorations) tout en soulignant les défis (coût énorme, coordination internationale lente). Ni optimiste total ni pessimiste : modernisation nécessaire mais difficile.",
            difficulty: 2,
            tags: ["reading comprehension", "inference"]
          },
          {
            id: "eng_read_11",
            question: "According to the passage, by approximately how much could new ATM systems reduce fuel consumption?",
            passage: "With global air traffic expected to double by 2040, current air traffic management systems will need significant upgrades to handle the increased volume safely and efficiently. The Single European Sky ATM Research (SESAR) programme and the American NextGen initiative are developing next-generation systems that use satellite-based navigation, digital communications, and artificial intelligence to optimise flight paths and reduce delays. These systems promise to cut fuel consumption by up to 10% through more direct routing and continuous descent approaches. However, implementation has been slow due to the enormous cost and the need for international coordination across dozens of countries and airlines.",
            options: [
              "A) Up to 2%",
              "B) Up to 5%",
              "C) Up to 10%",
              "D) Up to 25%",
              "E) Up to 50%"
            ],
            correct: [2],
            explanation: "Le texte dit 'promise to cut fuel consumption by up to 10%'. C'est un détail spécifique directement dans le texte. La question teste la lecture attentive des chiffres.",
            difficulty: 1,
            tags: ["reading comprehension", "specific details"]
          },
          {
            id: "eng_read_12",
            question: "Read the passage and choose the best title.",
            passage: "In 2021, Rolls-Royce successfully tested an all-electric aircraft called the Spirit of Innovation, which set a new speed record for electric planes at over 555 km/h. The aircraft was powered by a 400kW electric powertrain and a battery system providing 750 volts. While this achievement is primarily a technology demonstrator, it proves that electric propulsion can deliver high performance. Rolls-Royce stated that the technology developed for this project would be adapted for use in urban air mobility vehicles and hybrid-electric regional aircraft in the coming decade.",
            options: [
              "A) Why Electric Cars Are the Future",
              "B) Rolls-Royce Sets Electric Aircraft Speed Record",
              "C) The Problems with Battery Technology",
              "D) How to Build an Electric Motor",
              "E) Urban Transportation in 2030"
            ],
            correct: [1],
            explanation: "Le sujet principal est le record de vitesse établi par l'avion électrique de Rolls-Royce. Le titre doit résumer l'idée principale. Les autres titres ne correspondent pas au contenu du passage.",
            difficulty: 1,
            tags: ["reading comprehension", "main idea"]
          },
          {
            id: "eng_read_13",
            question: "Based on the passage, what can be inferred about urban air mobility?",
            passage: "In 2021, Rolls-Royce successfully tested an all-electric aircraft called the Spirit of Innovation, which set a new speed record for electric planes at over 555 km/h. The aircraft was powered by a 400kW electric powertrain and a battery system providing 750 volts. While this achievement is primarily a technology demonstrator, it proves that electric propulsion can deliver high performance. Rolls-Royce stated that the technology developed for this project would be adapted for use in urban air mobility vehicles and hybrid-electric regional aircraft in the coming decade.",
            options: [
              "A) It is already widely available.",
              "B) Rolls-Royce sees it as a future application of electric flight technology.",
              "C) It will only use fossil fuels.",
              "D) It is not related to electric propulsion.",
              "E) The technology is too slow for urban use."
            ],
            correct: [1],
            explanation: "On peut INFÉRER que Rolls-Royce voit la mobilité aérienne urbaine comme une application future car le texte dit 'the technology would be adapted for use in urban air mobility vehicles'. L'entreprise prévoit d'appliquer cette technologie dans la prochaine décennie.",
            difficulty: 2,
            tags: ["reading comprehension", "inference"]
          },
          {
            id: "eng_read_14",
            question: "Read the passage. What does 'demonstrator' most likely mean here?",
            passage: "While this achievement is primarily a technology demonstrator, it proves that electric propulsion can deliver high performance. Rolls-Royce stated that the technology developed for this project would be adapted for use in urban air mobility vehicles and hybrid-electric regional aircraft in the coming decade.",
            options: [
              "A) A person who demonstrates products",
              "B) A protest march",
              "C) A proof of concept or test platform for new technology",
              "D) A training aircraft for pilots",
              "E) A marketing campaign"
            ],
            correct: [2],
            explanation: "Dans ce contexte technologique, 'demonstrator' signifie un 'démonstrateur technologique' : une plateforme de test qui prouve qu'un concept fonctionne (proof of concept). Ce n'est pas un produit commercial, mais une démonstration de faisabilité.",
            difficulty: 2,
            tags: ["reading comprehension", "vocabulary in context"]
          },
          {
            id: "eng_read_15",
            question: "Read the passage and answer the question.",
            passage: "Drones, or unmanned aerial vehicles (UAVs), are increasingly being used in aviation beyond recreational purposes. Cargo drones are being tested for delivering medical supplies to remote areas in Africa and Southeast Asia. In Europe, drone deliveries of commercial packages are being trialled in several cities. Meanwhile, air traffic authorities are developing new frameworks to integrate drones safely into controlled airspace alongside manned aircraft. The challenge is significant: a small drone striking a commercial aircraft engine could have catastrophic consequences, yet banning drones from airspace would prevent society from benefiting from their enormous potential.",
            options: [
              "A) Drones should be completely banned from airspace.",
              "B) Drones are only used for recreation.",
              "C) Integrating drones into airspace is both a challenge and an opportunity.",
              "D) Drones pose no risk to commercial aviation.",
              "E) Only Africa uses cargo drones."
            ],
            correct: [2],
            explanation: "Le texte présente un double aspect : le défi (risque de collision, conséquences catastrophiques) ET l'opportunité (livraisons médicales, colis commerciaux, 'enormous potential'). L'intégration des drones est à la fois un défi et une opportunité.",
            difficulty: 2,
            tags: ["reading comprehension", "main idea"]
          }
        ]
      },

      // =====================================================
      //  CHAPTER 12 – Error Detection & Sentence Completion
      // =====================================================
      {
        id: "error_detection",
        name: "Error Detection & Sentence Completion",
        icon: "🔍",
        theory: `<h2>Détection d'erreurs et complétion de phrases – Cours complet</h2>

<h3>1. Types d'erreurs courantes</h3>

<h4>Erreurs de grammaire</h4>
<ul>
  <li><strong>Accord sujet-verbe :</strong> <em>*The team are ready</em> → <em>The team is ready</em> (en anglais britannique, les deux sont acceptés, mais en américain, « team » est singulier)</li>
  <li><strong>Temps incorrects :</strong> <em>*I have seen him yesterday</em> → <em>I saw him yesterday</em></li>
  <li><strong>Double négation :</strong> <em>*I don't know nothing</em> → <em>I don't know anything</em></li>
  <li><strong>Mauvais pronom :</strong> <em>*Me and him went</em> → <em>He and I went</em></li>
</ul>

<h4>Erreurs de vocabulaire</h4>
<ul>
  <li><strong>Faux amis :</strong> <em>*I assist the meeting</em> → <em>I attend the meeting</em></li>
  <li><strong>Collocations :</strong> <em>*Do a mistake</em> → <em>Make a mistake</em></li>
  <li><strong>Confusions :</strong> <em>*The affect was immediate</em> → <em>The effect was immediate</em></li>
</ul>

<h4>Erreurs de structure</h4>
<ul>
  <li><strong>Ordre des mots :</strong> <em>*She speaks very well English</em> → <em>She speaks English very well</em></li>
  <li><strong>Prépositions :</strong> <em>*I'm interested for music</em> → <em>I'm interested in music</em></li>
  <li><strong>Articles :</strong> <em>*She plays piano</em> → <em>She plays the piano</em></li>
</ul>

<h3>2. Stratégie pour détecter les erreurs</h3>
<ol>
  <li><strong>Vérifiez l'accord sujet-verbe</strong> : le sujet et le verbe doivent s'accorder en nombre.</li>
  <li><strong>Vérifiez les temps</strong> : les marqueurs temporels (yesterday, since, tomorrow) doivent correspondre au temps du verbe.</li>
  <li><strong>Vérifiez les prépositions</strong> : les combinaisons verbe/adjectif + préposition sont souvent la source d'erreurs.</li>
  <li><strong>Vérifiez les articles</strong> : a/an/the/Ø – le choix dépend du contexte.</li>
  <li><strong>Vérifiez les pronoms</strong> : qui remplace quoi ? Sujet vs complément ?</li>
  <li><strong>Cherchez les faux amis</strong> : les mots qui ressemblent au français mais ont un sens différent.</li>
</ol>

<h3>3. Complétion de phrases</h3>
<p>Pour les exercices de complétion (fill in the blank), considérez :</p>
<ul>
  <li>Le <strong>type de mot</strong> requis (verbe, nom, adjectif, adverbe, préposition)</li>
  <li>Le <strong>temps</strong> du verbe (marqueurs temporels)</li>
  <li>La <strong>collocation</strong> (combinaison habituelle de mots)</li>
  <li>Le <strong>registre</strong> (formel vs informel)</li>
  <li>Le <strong>sens global</strong> de la phrase</li>
</ul>

<h3>Pièges ENAC</h3>
<p>L'ENAC présente souvent des phrases qui SEMBLENT correctes à l'oreille d'un francophone mais qui contiennent une erreur grammaticale subtile. Lisez chaque option attentivement et appliquez les règles mécaniquement.</p>`,
        courseQuestions: [
          { id: "card_1", front: "Quel temps choisir avec un repère passé terminé comme yesterday ?", back: "Le past simple : I saw him yesterday, pas le present perfect." },
          { id: "card_2", front: "Quel pronom sujet employer dans « Marie and ___ went » ?", back: "I : « Marie and I went ». Le pronom sujet s’emploie avant le verbe." },
          { id: "card_3", front: "Quelle collocation signifie « faire une erreur » ?", back: "Make a mistake, et non do a mistake." }
        ],
        questions: [
          {
            id: "eng_error_1",
            question: "Which sentence is grammatically CORRECT?",
            options: [
              "A) She don't like coffee.",
              "B) She doesn't likes coffee.",
              "C) She doesn't like coffee.",
              "D) She not like coffee.",
              "E) She no like coffee."
            ],
            correct: [2],
            explanation: "La forme négative au present simple à la 3e personne : does not (doesn't) + base verbale (sans -s). 'She doesn't like' est correct. 'Doesn't likes' est un double marquage. 'Don't' est pour I/you/we/they.",
            difficulty: 1,
            tags: ["error detection", "negation"]
          },
          {
            id: "eng_error_2",
            question: "Find the error: 'Each of the passengers were asked to show their passport.'",
            options: [
              "A) Each",
              "B) of the passengers",
              "C) were asked",
              "D) to show",
              "E) their passport"
            ],
            correct: [2],
            explanation: "'Each' est toujours singulier. 'Each of the passengers WAS asked' (et non 'were asked'). C'est un piège classique : le nom pluriel 'passengers' trompe, mais c'est 'each' qui détermine l'accord.",
            difficulty: 2,
            tags: ["error detection", "subject-verb agreement"]
          },
          {
            id: "eng_error_3",
            question: "Choose the correct sentence:",
            options: [
              "A) I have been to London last year.",
              "B) I went to London last year.",
              "C) I have gone to London last year.",
              "D) I did went to London last year.",
              "E) I was going to London last year."
            ],
            correct: [1],
            explanation: "'Last year' est un marqueur de temps passé défini → past simple obligatoire. 'I went to London last year.' Le present perfect ('have been', 'have gone') ne s'utilise PAS avec un marqueur passé précis.",
            difficulty: 1,
            tags: ["error detection", "present perfect vs past simple"]
          },
          {
            id: "eng_error_4",
            question: "Find the error: 'The pilot, together with his co-pilot, were ready for takeoff.'",
            options: [
              "A) The pilot",
              "B) together with",
              "C) his co-pilot",
              "D) were ready",
              "E) for takeoff"
            ],
            correct: [3],
            explanation: "'Together with' (ainsi que) n'ajoute PAS au sujet grammatical. Le sujet est 'The pilot' (singulier), donc le verbe doit être 'WAS ready'. Seul 'and' crée un sujet composé pluriel.",
            difficulty: 3,
            tags: ["error detection", "subject-verb agreement"]
          },
          {
            id: "eng_error_5",
            question: "Which sentence is INCORRECT?",
            options: [
              "A) She speaks English fluently.",
              "B) He gave me a good advice.",
              "C) The weather is getting worse.",
              "D) They have been waiting for hours.",
              "E) I need more information."
            ],
            correct: [1],
            explanation: "'Advice' est INDÉNOMBRABLE en anglais. On ne peut pas dire 'a good advice'. On dit 'a good piece of advice' ou simplement 'good advice'. C'est une erreur classique des francophones (en français, 'un conseil' est dénombrable).",
            difficulty: 2,
            tags: ["error detection", "uncountable nouns"]
          },
          {
            id: "eng_error_6",
            question: "Complete: 'Not only _____ the exam, but she also got the highest score.'",
            options: [
              "A) she passed",
              "B) did she pass",
              "C) she did pass",
              "D) she has passed",
              "E) passed she"
            ],
            correct: [1],
            explanation: "Après 'Not only' en début de phrase, on fait une INVERSION sujet-auxiliaire : 'Not only did she pass...' C'est une inversion emphatique. Sans inversion, ce serait : 'She not only passed the exam but also...'",
            difficulty: 3,
            tags: ["sentence completion", "inversion"]
          },
          {
            id: "eng_error_7",
            question: "Which sentence contains NO error?",
            options: [
              "A) Me and my friend went to the cinema.",
              "B) My friend and me went to the cinema.",
              "C) My friend and I went to the cinema.",
              "D) I and my friend goes to the cinema.",
              "E) My friend and myself went to the cinema."
            ],
            correct: [2],
            explanation: "En position SUJET, on utilise 'I' (pas 'me' ni 'myself'). Par politesse, on met l'autre personne en premier : 'My friend and I'. Test : si vous enlevez 'my friend', diriez-vous 'I went' ou 'Me went' ? → 'I went' est correct.",
            difficulty: 1,
            tags: ["error detection", "pronouns"]
          },
          {
            id: "eng_error_8",
            question: "Find the error: 'Despite of the bad weather, the plane took off on time.'",
            options: [
              "A) Despite of",
              "B) the bad",
              "C) weather",
              "D) took off",
              "E) on time"
            ],
            correct: [0],
            explanation: "'Despite' ne prend PAS 'of'. C'est 'Despite the bad weather' OU 'In spite of the bad weather'. Mélanger les deux donne *'Despite of', qui est incorrect. C'est un piège très fréquent.",
            difficulty: 2,
            tags: ["error detection", "despite vs in spite of"]
          },
          {
            id: "eng_error_9",
            question: "Complete: 'It's high time we _____ about this problem.'",
            options: [
              "A) talk",
              "B) talked",
              "C) will talk",
              "D) are talking",
              "E) have talked"
            ],
            correct: [1],
            explanation: "Après 'it's (high) time', on utilise le PAST SIMPLE (irréel), même si le sens est présent/futur. 'It's time we talked' = il est temps que nous parlions. C'est un subjonctif passé, comme après 'wish'.",
            difficulty: 3,
            tags: ["sentence completion", "it's time"]
          },
          {
            id: "eng_error_10",
            question: "Which sentence is INCORRECT?",
            options: [
              "A) She enjoys swimming in the sea.",
              "B) He suggested to go to the cinema.",
              "C) They avoided making the same mistake.",
              "D) I don't mind waiting for a few minutes.",
              "E) She finished writing the report."
            ],
            correct: [1],
            explanation: "'Suggest' est suivi de V-ing ou 'that' + subjonctif, JAMAIS de 'to' + infinitif. 'He suggested going to the cinema' est correct. *'Suggested to go' est une erreur fréquente. 'Enjoy', 'avoid', 'mind', 'finish' prennent aussi V-ing.",
            difficulty: 2,
            tags: ["error detection", "verb patterns"]
          },
          {
            id: "eng_error_11",
            question: "Complete: 'Hardly _____ the runway when the engine warning light came on.'",
            options: [
              "A) the plane left",
              "B) had the plane left",
              "C) the plane had left",
              "D) did the plane leave",
              "E) has the plane left"
            ],
            correct: [1],
            explanation: "Après 'Hardly' en début de phrase, on fait une inversion avec le past perfect : 'Hardly had the plane left...' Structure : Hardly + had + sujet + PP. 'Hardly... when' = à peine... que.",
            difficulty: 3,
            tags: ["sentence completion", "inversion"]
          },
          {
            id: "eng_error_12",
            question: "Which sentence contains an error?",
            options: [
              "A) The number of passengers has increased.",
              "B) A number of passengers have complained.",
              "C) The number of passengers have increased.",
              "D) Several passengers have asked for a refund.",
              "E) Many passengers were affected by the delay."
            ],
            correct: [2],
            explanation: "'The number of' (le nombre de) est singulier → 'has increased'. 'A number of' (un certain nombre de) est pluriel → 'have complained'. C est incorrect car 'The number of passengers HAVE' mélange le singulier 'the number' avec le pluriel 'have'.",
            difficulty: 3,
            tags: ["error detection", "subject-verb agreement"]
          },
          {
            id: "eng_error_13",
            question: "Complete: 'She speaks English well, _____?'",
            options: [
              "A) isn't she",
              "B) does she",
              "C) doesn't she",
              "D) don't she",
              "E) hasn't she"
            ],
            correct: [2],
            explanation: "Le question tag reprend l'auxiliaire de la phrase. 'She speaks' est au present simple → auxiliaire 'does'. Phrase affirmative → tag négatif : 'doesn't she?' Les tags suivent la règle : affirmatif → négatif, négatif → affirmatif.",
            difficulty: 1,
            tags: ["question tags"]
          },
          {
            id: "eng_error_14",
            question: "Find the error: 'He has worked here since five years.'",
            options: [
              "A) He",
              "B) has worked",
              "C) here",
              "D) since",
              "E) five years"
            ],
            correct: [3],
            explanation: "'Since' s'utilise avec un POINT de départ (since 2019, since Monday). Pour une DURÉE, on utilise 'for' : 'for five years'. 'He has worked here FOR five years' est correct. Since five years = erreur très fréquente chez les francophones.",
            difficulty: 1,
            tags: ["error detection", "since vs for"]
          },
          {
            id: "eng_error_15",
            question: "Which sentence is grammatically CORRECT?",
            options: [
              "A) If I would have known, I would have helped.",
              "B) If I had known, I would have helped.",
              "C) If I had knew, I would have helped.",
              "D) If I would know, I would have helped.",
              "E) If I known, I would have helped."
            ],
            correct: [1],
            explanation: "3e conditionnel correct : If + had + PP, would have + PP. 'If I had known, I would have helped.' On ne met JAMAIS 'would' dans la clause 'if'. *'If I would have known' est une erreur très courante.",
            difficulty: 2,
            tags: ["error detection", "third conditional"]
          },
          {
            id: "eng_error_16",
            question: "Complete: 'The report _____ by the time the meeting starts.'",
            options: [
              "A) will finish",
              "B) will have finish",
              "C) will have been finished",
              "D) finishes",
              "E) is finished"
            ],
            correct: [2],
            explanation: "Future perfect passif : 'will have been finished'. Le rapport sera terminé (action passive : quelqu'un le termine) AVANT que la réunion ne commence ('by the time'). Structure : will + have been + PP.",
            difficulty: 3,
            tags: ["sentence completion", "future perfect passive"]
          },
          {
            id: "eng_error_17",
            question: "Which sentence is INCORRECT?",
            options: [
              "A) I look forward to hearing from you.",
              "B) I am used to working long hours.",
              "C) I look forward to hear from you.",
              "D) She objected to being treated unfairly.",
              "E) He is committed to improving safety."
            ],
            correct: [2],
            explanation: "'Look forward to' est suivi de V-ing, pas de l'infinitif. 'I look forward to hearing' est correct. Le 'to' ici est une préposition (pas un marqueur d'infinitif), donc il est suivi du gérondif. Même chose pour 'used to + V-ing', 'object to + V-ing'.",
            difficulty: 2,
            tags: ["error detection", "gerund vs infinitive"]
          }
        ]
      },
      // =====================================================
      //  CHAPTER 13 – Vocabulary: Press, Society & Environment
      // =====================================================
      {
        id: "vocab_press_society",
        name: "Vocabulary - Press, Society & Environment",
        icon: "📰",
        theory: `<h2>Vocabulaire de la presse, de la société et de l'environnement</h2>

<h3>1. Pourquoi ce thème à l'ENAC ?</h3>
<p>L'épreuve écrite d'anglais de l'ENAC puise largement dans la presse anglophone généraliste et économique (<em>The Economist</em>, <em>BBC</em>, <em>Financial Times</em>, <em>The Guardian</em>). La maîtrise du vocabulaire de l'actualité, du travail, de l'économie et de la transition écologique est indispensable pour réussir aussi bien les phrases à trous que la compréhension écrite.</p>

<h3>2. Économie, Travail et Politique</h3>
<ul>
  <li><strong>A downturn / a recession :</strong> un ralentissement économique / une récession.</li>
  <li><strong>To curb inflation :</strong> juguler l'inflation.</li>
  <li><strong>Unprecedented :</strong> sans précédent. <strong>Widespread :</strong> répandu, généralisé.</li>
  <li><strong>A setback :</strong> un revers, un contretemps. <strong>A breakthrough :</strong> une percée, une avancée majeure.</li>
  <li><strong>To lay off / redundancies :</strong> licencier (pour motif économique) / des licenciements.</li>
  <li><strong>Incentive :</strong> incitation. <strong>Subsidy :</strong> subvention.</li>
  <li><strong>Accountability :</strong> responsabilité, obligation de rendre des comptes.</li>
</ul>

<h3>3. Environnement et Transition énergétique</h3>
<ul>
  <li><strong>Carbon footprint :</strong> empreinte carbone. <strong>Greenhouse gas emissions :</strong> émissions de gaz à effet de serre.</li>
  <li><strong>Sustainable :</strong> durable. <strong>Renewable energy :</strong> énergie renouvelable.</li>
  <li><strong>To phase out :</strong> éliminer progressivement (ex: <em>phase out fossil fuels</em>).</li>
  <li><strong>Depletion :</strong> épuisement (des ressources). <strong>Mitigation :</strong> atténuation.</li>
  <li><strong>Strict regulations :</strong> réglementations strictes. <strong>To comply with :</strong> se conformer à.</li>
</ul>

<h3>4. Nuances et pièges classiques</h3>
<p>Attention aux verbes à particule utilisés dans la presse : <em>stem from</em> (provenir de), <em>bring about</em> (provoquer, entraîner), <em>crack down on</em> (sévir contre), <em>step up</em> (intensifier), <em>loom</em> (menacer, se profiler).</p>`,
        courseQuestions: [
          { id: "card_1", front: "Que signifie to curb inflation ?", back: "Freiner ou juguler l’inflation." },
          { id: "card_2", front: "Quelle différence entre a setback et a breakthrough ?", back: "A setback est un revers ou contretemps ; a breakthrough est une avancée majeure ou une percée." },
          { id: "card_3", front: "Que signifie net zero dans le contexte climatique ?", back: "Un équilibre entre les émissions résiduelles et les absorptions de gaz à effet de serre, visant des émissions nettes nulles." }
        ],
        questions: [
          {
            id: "eng_press_1",
            question: "The government announced new measures to _____ inflation before the end of the year.",
            options: ["A) curb", "B) curve", "C) shrink", "D) collapse", "E) abolish"],
            correct: [0],
            explanation: "'To curb inflation' est l'expression idiomatique journalistique signifiant « juguler / freiner l'inflation ». 'Curve' signifie courber.",
            difficulty: 2,
            tags: ["economy", "press"]
          },
          {
            id: "eng_press_2",
            question: "Several airlines have pledged to _____ older, less fuel-efficient aircraft by 2030.",
            options: ["A) phase out", "B) put out", "C) make out", "D) carry out", "E) turn out"],
            correct: [0],
            explanation: "'To phase out' signifie « éliminer / retirer progressivement ». 'Carry out' = mener à bien, 'turn out' = s'avérer.",
            difficulty: 2,
            tags: ["environment", "phrasal verbs"]
          },
          {
            id: "eng_press_3",
            question: "The recent supply-chain disruptions _____ a shortage of raw materials.",
            options: ["A) stemmed from", "B) caused by", "C) led into", "D) derived to", "E) brought up"],
            correct: [0],
            explanation: "'To stem from' signifie « résulter de / provenir de ». 'Caused by' nécessiterait l'auxiliaire 'were' ('were caused by').",
            difficulty: 2,
            tags: ["press", "collocations"]
          },
          {
            id: "eng_press_4",
            question: "After months of negotiations, the union and management finally reached a _____.",
            options: ["A) breakthrough", "B) breakdown", "C) outbreak", "D) setback", "E) handout"],
            correct: [0],
            explanation: "'A breakthrough' signifie une percée / avancée décisive. 'Breakdown' = panne/rupture, 'outbreak' = épidémie/éclatement, 'setback' = revers.",
            difficulty: 1,
            tags: ["work", "vocabulary"]
          },
          {
            id: "eng_press_5",
            question: "All European carriers must _____ strict safety and environmental regulations.",
            options: ["A) comply with", "B) rely with", "C) agree on", "D) obey to", "E) submit with"],
            correct: [0],
            explanation: "'To comply with' signifie « se conformer à / respecter (une règle) ». Attention : 'obey' est transitif direct (sans 'to').",
            difficulty: 1,
            tags: ["regulations", "prepositions"]
          },
          {
            id: "eng_press_6",
            question: "Because of the economic _____, the company had to lay off 200 employees.",
            options: ["A) downturn", "B) downfall", "C) upkeep", "D) outcome", "E) output"],
            correct: [0],
            explanation: "'Economic downturn' désigne un ralentissement / une récession économique. 'Downfall' = chute/ruine, 'output' = production.",
            difficulty: 2,
            tags: ["economy"]
          },
          {
            id: "eng_press_7",
            question: "The new sustainable aviation fuel could significantly reduce the industry's carbon _____.",
            options: ["A) footprint", "B) step", "C) track", "D) print", "E) mark"],
            correct: [0],
            explanation: "'Carbon footprint' est la collocation consacrée pour « empreinte carbone ».",
            difficulty: 1,
            tags: ["environment"]
          },
          {
            id: "eng_press_8",
            question: "Financial _____ were offered to companies investing in green technologies.",
            options: ["A) incentives", "B) intentions", "C) incidents", "D) insights", "E) inquiries"],
            correct: [0],
            explanation: "'Financial incentives' signifie « incitations financières ».",
            difficulty: 1,
            tags: ["economy"]
          },
          {
            id: "eng_press_9",
            question: "Experts warn that the rapid _____ of natural resources threatens future generations.",
            options: ["A) depletion", "B) completion", "C) deletion", "D) depression", "E) depiction"],
            correct: [0],
            explanation: "'Depletion' signifie « épuisement » (des ressources, de la couche d'ozone, etc.).",
            difficulty: 2,
            tags: ["environment"]
          },
          {
            id: "eng_press_10",
            question: "The report highlights _____ support for the new public transport initiative.",
            options: ["A) widespread", "B) wide-open", "C) far-fetched", "D) long-standing", "E) short-sighted"],
            correct: [0],
            explanation: "'Widespread' signifie « large / généralisé / répandu ».",
            difficulty: 1,
            tags: ["press"]
          },
          {
            id: "eng_press_11",
            question: "With a strike _____, thousands of passengers are worried about their weekend flights.",
            options: ["A) looming", "B) leaning", "C) lending", "D) leaking", "E) lasting"],
            correct: [0],
            explanation: "'To loom' signifie « menacer / se profiler de façon inquiétante » (a strike looming = une grève qui menace).",
            difficulty: 3,
            tags: ["press", "verbs"]
          },
          {
            id: "eng_press_12",
            question: "The authorities decided to _____ illegal drone flights near major airports.",
            options: ["A) crack down on", "B) look up to", "C) put up with", "D) get away with", "E) fall back on"],
            correct: [0],
            explanation: "'To crack down on' signifie « sévir contre / réprimer sévèrement ».",
            difficulty: 2,
            tags: ["phrasal verbs", "press"]
          },
          {
            id: "eng_press_13",
            question: "Despite an initial _____, the research team eventually achieved its target.",
            options: ["A) setback", "B) feedback", "C) breakthrough", "D) backup", "E) comeback"],
            correct: [0],
            explanation: "'Setback' désigne un revers ou un contretemps imprévu, ce qui correspond à une difficulté initiale malgré laquelle l'équipe atteint son objectif. 'Breakthrough' signifie une avancée importante, pas un obstacle qui retarde le projet.",
            difficulty: 2,
            tags: ["press"]
          },
          {
            id: "eng_press_14",
            question: "Public _____ is essential if citizens are to trust regulatory agencies.",
            options: ["A) accountability", "B) availability", "C) affordability", "D) adaptability", "E) admissibility"],
            correct: [0],
            explanation: "'Accountability' signifie « responsabilité / obligation de rendre des comptes ».",
            difficulty: 2,
            tags: ["society"]
          },
          {
            id: "eng_press_15",
            question: "The committee's findings were described as _____, having never been observed before.",
            options: ["A) unprecedented", "B) unpredicted", "C) unprovoked", "D) undisputed", "E) unwarranted"],
            correct: [0],
            explanation: "'Unprecedented' signifie « sans précédent ».",
            difficulty: 1,
            tags: ["press"]
          },
          {
            id: "eng_press_16",
            question: "Rising energy prices have _____ a fierce debate over nuclear power.",
            options: ["A) sparked", "B) spared", "C) spilled", "D) split", "E) spun"],
            correct: [0],
            explanation: "'To spark a debate' est la collocation standard pour « déclencher / susciter un vif débat ».",
            difficulty: 2,
            tags: ["press", "collocations"]
          }
        ]
      },
      // =====================================================
      //  CHAPTER 14 – Collocations, False Friends & Register
      // =====================================================
      {
        id: "vocab_collocations",
        name: "Collocations, False Friends & Register",
        icon: "🎭",
        theory: `<h2>Collocations, faux amis et registres de langue</h2>

<h3>1. Les faux amis franco-anglais classiques</h3>
<p>Les QCM de l'ENAC exploitent très souvent les pièges de traduction littérale depuis le français :</p>
<ul>
  <li><strong>Actually</strong> = en fait (≠ <em>currently</em> = actuellement).</li>
  <li><strong>Eventually</strong> = finalement, à la longue (≠ <em>possibly / potentially</em> = éventuellement).</li>
  <li><strong>To attend</strong> = assister à (≠ <em>to wait for</em> = attendre).</li>
  <li><strong>To resume</strong> = reprendre (≠ <em>to summarize</em> = résumer).</li>
  <li><strong>Comprehensive</strong> = complet, exhaustif (≠ <em>understanding</em> = compréhensif).</li>
  <li><strong>Sensitive</strong> = sensible (≠ <em>sensible</em> = sensé, raisonnable).</li>
  <li><strong>Library</strong> = bibliothèque (≠ <em>bookshop</em> = librairie).</li>
  <li><strong>To support</strong> = soutenir (≠ <em>to bear / put up with</em> = supporter).</li>
  <li><strong>Prejudice</strong> = préjugé (≠ <em>harm / damage</em> = préjudice).</li>
</ul>

<h3>2. Collocations incontournables</h3>
<ul>
  <li><strong>Make :</strong> <em>make a decision, make progress, make an effort, make sense, make a mistake</em>.</li>
  <li><strong>Do :</strong> <em>do research, do one's best, do damage, do business, do a favour</em>.</li>
  <li><strong>Take :</strong> <em>take measures, take into account, take part in, take advantage of</em>.</li>
  <li><strong>Raise vs Rise :</strong> <em>raise</em> est transitif (<em>raise awareness, raise a question</em>) ; <em>rise</em> est intransitif (<em>prices rise</em>).</li>
</ul>`,
        courseQuestions: [
          { id: "make_do", front: "Donne trois collocations courantes avec make et trois avec do.", back: "Make a decision, make progress, make an effort. Do research, do your best, do someone a favour. Ce sont des collocations : les apprendre par groupes aide à éviter les traductions littérales." },
          { id: "false_friends", front: "Quelle est la différence entre actually, currently et eventually ?", back: "Actually signifie « en fait » ; currently signifie « actuellement » ; eventually signifie « finalement / à la longue », après un délai." }
        ],
        questions: [
          {
            id: "eng_coll_1",
            question: "The new safety manual provides a _____ overview of all emergency procedures.",
            options: ["A) comprehensive", "B) comprehensible", "C) understanding", "D) sympathetic", "E) sensible"],
            correct: [0],
            explanation: "'Comprehensive' est un faux ami qui signifie « complet / exhaustif », et non compréhensif.",
            difficulty: 1,
            tags: ["false friends"]
          },
          {
            id: "eng_coll_2",
            question: "Although the flight was delayed by fog, we _____ reached our destination.",
            options: ["A) eventually", "B) currently", "C) actually", "D) possibly", "E) presently"],
            correct: [0],
            explanation: "'Eventually' signifie « finalement / au bout du compte » (faux ami avec éventuellement).",
            difficulty: 1,
            tags: ["false friends"]
          },
          {
            id: "eng_coll_3",
            question: "After a brief pause for maintenance, air traffic _____ at 15:00 UTC.",
            options: ["A) resumed", "B) summarized", "C) assumed", "D) consumed", "E) presumed"],
            correct: [0],
            explanation: "'To resume' signifie « reprendre » (faux ami avec résumer = 'summarize').",
            difficulty: 1,
            tags: ["false friends"]
          },
          {
            id: "eng_coll_4",
            question: "It would be more _____ to postpone the departure until the storm passes.",
            options: ["A) sensible", "B) sensitive", "C) sensational", "D) sensual", "E) senseless"],
            correct: [0],
            explanation: "'Sensible' signifie « sensé / raisonnable ». 'Sensitive' signifie « sensible ».",
            difficulty: 1,
            tags: ["false friends"]
          },
          {
            id: "eng_coll_5",
            question: "The researchers are _____ extensive research into noise reduction.",
            options: ["A) doing", "B) making", "C) taking", "D) putting", "E) giving"],
            correct: [0],
            explanation: "La collocation correcte est 'to do research' (ou 'conduct/carry out research'), jamais 'make research'.",
            difficulty: 1,
            tags: ["collocations", "do vs make"]
          },
          {
            id: "eng_coll_6",
            question: "The campaign aims to _____ public awareness of aviation safety.",
            options: ["A) raise", "B) rise", "C) arise", "D) arouse", "E) lift"],
            correct: [0],
            explanation: "'To raise awareness' (sensibiliser) utilise le verbe transitif 'raise' (suivi d'un COD). 'Rise' est intransitif.",
            difficulty: 2,
            tags: ["collocations", "raise vs rise"]
          },
          {
            id: "eng_coll_7",
            question: "All crew members are required to _____ the annual safety briefing.",
            options: ["A) attend", "B) assist", "C) wait", "D) expect", "E) look"],
            correct: [0],
            explanation: "'To attend' signifie « assister à / participer à » (sans préposition). 'Assist' signifie aider.",
            difficulty: 1,
            tags: ["false friends"]
          },
          {
            id: "eng_coll_8",
            question: "_____, the company is headquartered in Toulouse, though it used to be in Paris.",
            options: ["A) Currently", "B) Actually", "C) Eventually", "D) Effectively", "E) Definitely"],
            correct: [0],
            explanation: "'Currently' signifie « actuellement ». 'Actually' signifie « en fait / à vrai dire ».",
            difficulty: 1,
            tags: ["false friends"]
          },
          {
            id: "eng_coll_9",
            question: "We must _____ all weather factors into account before filing the flight plan.",
            options: ["A) take", "B) make", "C) do", "D) get", "E) bring"],
            correct: [0],
            explanation: "L'expression consacrée est 'to take something into account' (prendre en compte).",
            difficulty: 1,
            tags: ["collocations"]
          },
          {
            id: "eng_coll_10",
            question: "His explanation didn't _____ sense to anyone in the briefing room.",
            options: ["A) make", "B) do", "C) have", "D) give", "E) take"],
            correct: [0],
            explanation: "On dit 'make sense' (avoir du sens / être logique), jamais 'have sense' ou 'do sense'.",
            difficulty: 1,
            tags: ["collocations", "do vs make"]
          },
          {
            id: "eng_coll_11",
            question: "I can't _____ the constant noise from the construction site any longer.",
            options: ["A) put up with", "B) support", "C) sustain", "D) supply", "E) undergo"],
            correct: [0],
            explanation: "'Support' signifie soutenir ou subvenir aux besoins. Pour « supporter / tolérer », on utilise 'put up with', 'stand' ou 'bear'.",
            difficulty: 2,
            tags: ["false friends", "phrasal verbs"]
          },
          {
            id: "eng_coll_12",
            question: "The hailstorm _____ severe damage to the aircraft's nose cone.",
            options: ["A) caused", "B) made", "C) created", "D) performed", "E) fabricated"],
            correct: [0],
            explanation: "On dit 'do damage' ou 'cause damage', jamais 'make damage'.",
            difficulty: 1,
            tags: ["collocations"]
          },
          {
            id: "eng_coll_13",
            question: "The CEO's remarks were criticized as _____ and out of touch with reality.",
            options: ["A) short-sighted", "B) near-sighted", "C) close-minded", "D) half-hearted", "E) light-headed"],
            correct: [0],
            explanation: "'Short-sighted' signifie « à courte vue / manquant de vision » au sens figuré.",
            difficulty: 2,
            tags: ["idioms"]
          },
          {
            id: "eng_coll_14",
            question: "Before buying the ticket, check the _____ of the cancellation policy.",
            options: ["A) terms and conditions", "B) laws and orders", "C) rules and plays", "D) facts and figures", "E) pros and cons"],
            correct: [0],
            explanation: "'Terms and conditions' désigne les conditions générales d'un contrat ou billet.",
            difficulty: 1,
            tags: ["collocations"]
          },
          {
            id: "eng_coll_15",
            question: "Please _____ me a favour and double-check the fuel calculations.",
            options: ["A) do", "B) make", "C) give", "D) render", "E) pass"],
            correct: [0],
            explanation: "La collocation est 'do someone a favour' (rendre service à quelqu'un).",
            difficulty: 1,
            tags: ["collocations", "do vs make"]
          },
          {
            id: "eng_coll_16",
            question: "The witness gave a _____ account of what happened during the incident.",
            options: ["A) vivid", "B) living", "C) lively", "D) alive", "E) live"],
            correct: [0],
            explanation: "'A vivid account / description' est la collocation exacte pour « un récit frappant / détaillé / saisissant ».",
            difficulty: 2,
            tags: ["collocations"]
          }
        ]
      }
    ]
  }
};
