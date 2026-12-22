// Problèmes originaux de niveau concours, avec contexte commun et corrections.
(function () {
  function group(subject, chapter, skill, label, rows) {
    const target = window.SCIENCE_DATA[subject].chapters.find(c => c.id === chapter);
    if (!target) throw Error(chapter);
    rows.forEach(([question, options, correct, explanation], i) => target.questions.push({
      id:'concours_'+chapter+'_'+(i+1), question:label+' '+question,
      options:options.map((s,j) => String.fromCharCode(65+j)+') '+s),
      correct, explanation, difficulty:3, skills:[skill], synthesis:true, examGroup:chapter
    }));
  }
  group('mathematiques','matrices','math-matrices-determinants',
    'On pose A(t) = [[1,t],[t,1]] pour t réel.',[
    ['Quelles affirmations sont vraies ?', ['det A = 1−t²','A est inversible si t ≠ ±1','A est inversible pour tout t réel','det A = (1−t)²','Aucune de ces réponses'],[0,1],
      'Le déterminant vaut 1−t². Il s’annule exactement pour t=−1 et t=1.'],
    ['Pour t ∉ {−1,0,1}, la solution de A(t)X=(1,0) est', ['(1,t)/(1−t²)','(1,−t)/(1−t²)','(1,−t)/(1+t²)','(−1,t)/(1−t²)','Aucune de ces réponses'],[1],
      'L’inverse est [[1,−t],[−t,1]]/(1−t²).'],
    ['Pour t=1, on considère A(t)X=(1,1). Quelles affirmations sont vraies ?', ['Le système est incompatible','Les solutions sont (s,1−s), s réel','La solution est unique','Le noyau est de dimension 2','Aucune de ces réponses'],[1],
      'Les deux équations se réduisent à x+y=1. Le noyau est engendré par (1,−1).']
  ]);
  group('mathematiques','integration','math-integration',
    'Pour a>0, on définit I(a)=∫₀¹ 1/(1+ax) dx.',[
    ['Quelles expressions sont exactes ?', ['I(a)=ln(1+a)/a','I(a)=1/(1+a)','I′(a)=[a/(1+a)−ln(1+a)]/a²','I′(a)>0','Aucune de ces réponses'],[0,2],
      'Intégrer puis dériver le quotient donne A et C. Sous l’intégrale, I′(a)=−∫₀¹ x/(1+ax)² dx <0.'],
    ['Quelle est la limite de (I(a)−1+a/2)/a² lorsque a tend vers 0 par valeurs positives ?', ['−1/3','1/2','1/3','0','Aucune de ces réponses'],[2],
      'Le développement de ln(1+a) donne I(a)=1−a/2+a²/3+o(a²).'],
    ['Quelles bornes sont valables pour tout a>0 ?', ['I(a) ≤ 1','I(a) ≥ 1/(1+a)','I(a) ≥ 1','I(a) ≤ 1/(1+a)','Aucune de ces réponses'],[0,1],
      'Sur [0,1], 1/(1+a) ≤ 1/(1+ax) ≤ 1. Intégrer conserve les inégalités.']
  ]);
  group('mathematiques','probabilites','math-probability',
    'On choisit avec probabilités égales une urne U₁ ou U₂. Les probabilités de rouge sont respectivement 1/4 et 3/4. Deux tirages sont effectués avec remise dans l’urne choisie. X et Y indiquent respectivement un résultat rouge au premier et au second tirage.',[
    ['Quelles valeurs sont exactes ?', ['P(deux rouges)=5/16','P(deux rouges)=1/4','P(U₂ | deux rouges)=9/10','P(U₂ | deux rouges)=3/4','Aucune de ces réponses'],[0,2],
      'P(RR)=(1/2)(1/16+9/16)=5/16. Bayes donne (9/32)/(5/16)=9/10.'],
    ['Pour X et Y indicatrices de rouge aux deux tirages, quelle est Cov(X,Y) ?', ['0','1/16','1/4','5/16','Aucune de ces réponses'],[1],
      'E(X)=E(Y)=1/2, E(XY)=5/16, donc Cov=5/16−1/4=1/16.'],
    ['Quelles affirmations sont exactes ?', ['Les tirages sont indépendants conditionnellement à l’urne','Les tirages sont indépendants sans conditionnement','La variance de X+Y vaut 5/8','La variance de X+Y vaut 1/2','Aucune de ces réponses'],[0,2],
      'Conditionnellement à l’urne les tirages sont indépendants. V(X+Y)=1/4+1/4+2×1/16=5/8.']
  ]);
  group('mathematiques','suites','math-real-sequences',
    'Pour n≥1, on pose uₙ=(1+1/n)ⁿ.',[
    ['Quelles affirmations sont exactes ?', ['uₙ tend vers e','uₙ est croissante','uₙ est décroissante','uₙ tend vers 1','Aucune de ces réponses'],[0,1],
      'n ln(1+1/n) tend vers 1 et croît. Pour x>0, la dérivée de x ln(1+1/x) vaut ln(1+1/x)−1/(x+1)>0.'],
    ['Quelle est la limite de n(1−uₙ/e) ?', ['0','1/2','1','e/2','Aucune de ces réponses'],[1],
      'ln(uₙ/e)=−1/(2n)+O(1/n²). En exponentiant, uₙ/e=1−1/(2n)+O(1/n²).'],
    ['Quelle est la limite de n²[ln(uₙ/e)+1/(2n)] ?', ['−1/3','1/6','1/3','1/2','Aucune de ces réponses'],[2],
      'n ln(1+1/n)=1−1/(2n)+1/(3n²)+O(1/n³).']
  ]);
  group('mathematiques','equadiff','math-analysis-tools',
    'On résout y″+y=cos x sur R avec y(0)=0 et y′(0)=1.',[
    ['Quelle est la solution ?', ['sin x+(x/2)sin x','cos x+(x/2)sin x','sin x+(x/2)cos x','(1/2)cos x','Aucune de ces réponses'],[0],
      'Une solution particulière est (x/2)sin x. Les conditions imposent les coefficients 0 et 1 de cos x et sin x.'],
    ['Quelle est la valeur de y′(π) ?', ['−1−π/2','1+π/2','−π/2','0','Aucune de ces réponses'],[0],
      'y′=sin x/2+(1+x/2)cos x, donc y′(π)=−1−π/2.'],
    ['Quelle affirmation est exacte ?', ['La solution est bornée sur R','La solution est périodique','La solution est non bornée','La solution est identiquement nulle','Aucune de ces réponses'],[2],
      'Aux points x=π/2+2kπ, y=1+x/2, ce qui tend vers +∞.']
  ]);
  group('physique','thermo_bilans','phys-energy',
    'Un gaz parfait de n moles parcourt un cycle réversible. Il se détend isothermement de (P,V,T) à (P/2,2V,T), est comprimé à pression P/2 jusqu’au volume V, puis est chauffé à volume V jusqu’à son état initial. Les échanges reçus sont positifs.',[
    ['Quel est le travail reçu pendant la détente isotherme ?', ['nRT ln 2','−nRT ln 2','−nRT/2','0','Aucune de ces réponses'],[1],
      'W=−∫P dV=−nRT ln(2).'],
    ['Quelles affirmations sont exactes sur le cycle ?', ['Wtotal=nRT(1/2−ln 2)','ΔUtotal=0','Qtotal=0','Wtotal=nRT ln 2','Aucune de ces réponses'],[0,1],
      'La compression reçoit (P/2)V=nRT/2. Le dernier travail de pression est nul. U est une fonction d’état.'],
    ['Pour le cycle complet, quelle est la chaleur algébrique reçue ?', ['nRT(ln 2−1/2)','nRT(1/2−ln 2)','nRT ln 2','0','Aucune de ces réponses'],[0],
      'Le premier principe donne Qtotal=−Wtotal.']
  ]);
  group('physique','circuits_avances','phys-filtering',
    'Un filtre RC passe-bas de sortie sur le condensateur reçoit une sinusoïde de pulsation ω. On note τ=RC et x=ωτ.',[
    ['Quelles expressions sont exactes ?', ['H=1/(1+jx)','|H|=1/(1+x²)','|H|²=1/(1+x²)','arg H=+arctan x','Aucune de ces réponses'],[0,2],
      'Le diviseur d’impédances donne H=1/(1+jx). Son argument est −arctan x.'],
    ['On cascade deux étages identiques avec un suiveur idéal entre eux. À x=1, le gain en amplitude total vaut', ['1/√2','1/2','1/4','1','Aucune de ces réponses'],[1],
      'Le suiveur évite le chargement. Le transfert est H² et son module vaut (1/√2)²=1/2.'],
    ['Pour deux étages identiques en cascade séparés par un suiveur idéal, la pulsation de coupure à −3 dB par rapport au gain statique vaut', ['1/τ','√(√2−1)/τ','√2/τ','(√2−1)/τ','Aucune de ces réponses'],[1],
      'Le module total vaut 1/(1+x²). À la coupure il vaut 1/√2, donc x²=√2−1.']
  ]);
  group('physique','solides','phys-solid',
    'Un cylindre plein homogène de masse m et rayon R descend un plan incliné d’angle 0<α<π/2, sans glissement. Il part du repos. On néglige les résistances au roulement.',[
    ['Quelles expressions sont exactes ?', ['a=g sinα','a=(2/3)g sinα','f=(1/3)mg sinα pour la force de frottement en norme','f=mg sinα','Aucune de ces réponses'],[1,2],
      'Les équations ma=mg sinα−f et (mR²/2)(a/R)=fR donnent f=ma/2 puis a=(2/3)g sinα.'],
    ['Après une descente de hauteur h, la vitesse du centre vaut', ['√(2gh)','√(4gh/3)','√(gh)','√(4gh)','Aucune de ces réponses'],[1],
      'La conservation de l’énergie donne mgh=mv²/2+(mR²/2)(v/R)²/2=3mv²/4.'],
    ['Pour que le roulement soit possible, le coefficient de frottement statique μ doit vérifier', ['μ≥tanα','μ≥tanα/3','μ≤tanα/3','μ≥3tanα','Aucune de ces réponses'],[1],
      'Il faut f≤μmg cosα, soit μ≥tanα/3 pour 0≤α<π/2.']
  ]);
  // Conserve l’ordre des questions liées et privilégie les problèmes exigeants.
  window.buildScientificExam = function (questions, count = 36, random = Math.random, subject = '') {
    function shuffled(values) {
      const copy = values.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }
    const groups = new Map(), singles = [];
    for (const q of questions) {
      if (q.enrichment) continue;
      if (q.examGroup) {
        if (!groups.has(q.examGroup)) groups.set(q.examGroup, []);
        groups.get(q.examGroup).push(q);
      } else singles.push(q);
    }
    const blocks = [];
    let remaining = count;
    // Les annales de maths mêlent questions isolées et liées. En physique,
    // les situations communes occupent une part plus importante du sujet.
    const linkedTarget = Math.min(count, Math.round(count * (
      subject === 'mathematiques' ? 0.55 + 0.17 * random() : 0.83 + 0.17 * random()
    )));
    const orderedGroups = shuffled([...groups.values()]).sort((a,b) => b.length-a.length);
    for (const group of orderedGroups) {
      if (blocks.length >= 8 || group.length > remaining || count - remaining + group.length > linkedTarget) continue;
      blocks.push(group.slice().sort((a,b) => Number(a.id.split("_").at(-1))-Number(b.id.split("_").at(-1))));
      remaining -= group.length;
    }
    const hard = shuffled(singles.filter(q => q.difficulty === 3));
    const medium = shuffled(singles.filter(q => (q.difficulty || 2) === 2));
    const easy = shuffled(singles.filter(q => q.difficulty === 1));
    const selected = hard.slice(0, Math.ceil(remaining * 0.7));
    selected.push(...medium.slice(0, remaining - selected.length));
    const used = new Set(selected);
    for (const q of [...hard, ...medium, ...easy]) {
      if (selected.length >= remaining) break;
      if (!used.has(q)) { selected.push(q); used.add(q); }
    }
    return shuffled([...blocks, ...selected.map(q => [q])]).flat();
  };
})();
