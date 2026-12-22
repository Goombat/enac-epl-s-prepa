// Compléments de cours et questions originales. Les anciens identifiants restent inchangés.
(function () {
  const rows = [
    ["mathematiques","logique_ensembles","math-logic","Quantificateurs et applications",
      "La négation de « pour tout x, il existe y tel que P(x,y) » est « il existe x tel que, pour tout y, non P(x,y) ». Pour prouver une égalité d’ensembles, établir les deux inclusions. Une application est bijective si chaque élément de l’ensemble d’arrivée possède exactement un antécédent.",
      "Sur R, pour tout x il existe y tel que y²=x². En revanche, il n’existe pas de y réel tel que y²=x² pour tout x. L’ordre des quantificateurs change l’énoncé.",
      "La négation de « pour tout x réel, il existe y réel tel que x+y=0 » est",
      ["Pour tout x et tout y, x+y ≠ 0","Il existe x tel que pour tout y, x+y ≠ 0","Il existe y tel que pour tout x, x+y=0","Pour tout x il existe y tel que x+y ≠ 0"],1,
      "On inverse chaque quantificateur dans l’ordre et on nie l’égalité."],
    ["mathematiques","complexes","math-complex","Racines complexes et arguments",
      "Pour z=r exp(iθ), r>0, les solutions de wⁿ=z sont r^(1/n) exp(i(θ+2kπ)/n), k=0,…,n−1. Le module d’un produit est le produit des modules et son argument s’additionne modulo 2π. Une division exige un dénominateur non nul.",
      "Les racines de −8 sont 2 exp(iπ/3), −2 et 2 exp(−iπ/3). Elles sont sur le cercle de rayon 2 et espacées de 2π/3.",
      "Pour z=(1+i)/(1−i), quelle valeur prend z⁶ ?",
      ["1","−1","i","−i"],1,"Le quotient vaut i, donc i⁶=−1."],
    ["mathematiques","calcul_trigo","math-algebra","Encadrements et transformations",
      "Multiplier une inégalité par une quantité négative inverse son sens. Pour une expression rationnelle, déterminer le signe du dénominateur avant de multiplier. L’inégalité triangulaire donne |x+y|≤|x|+|y|. Pour a,b≥0, 2√(ab)≤a+b.",
      "Résoudre (x−1)/(x+2)≥0 impose x≠−2. Le tableau de signes donne ]−∞,−2[ ∪ [1,+∞[.",
      "Quel ensemble résout (x−2)/(x+1) < 0 ?",
      ["]−∞,−1["," ]−1,2[","[−1,2]"," ]2,+∞["],1,"Les deux facteurs sont de signes opposés entre −1 et 2, bornes exclues."],
    ["mathematiques","equadiff","math-analysis-tools","Équations différentielles linéaires",
      "Pour y′+ay=b avec a,b constants et a≠0, y=b/a+C exp(−ax). Pour y″+ω₀²y=F(t), la solution générale est la somme d’une solution particulière et d’une solution homogène. Si F contient une fréquence propre, chercher une solution particulière multipliée par t.",
      "Pour y″+y=cos t, une solution particulière est (t/2)sin t. Les conditions initiales fixent ensuite les coefficients de cos t et sin t.",
      "Une solution particulière de y″+4y=sin(2t) est",
      ["−(t/4)cos(2t)","(1/4)sin(2t)","t sin(2t)","(1/2)cos(2t)"],0,
      "Pour y=t cos(2t), y″+4y=−4 sin(2t)."],
    ["mathematiques","suites","math-real-sequences","Convergence des suites récurrentes",
      "Une suite croissante majorée converge. Pour uₙ₊₁=f(uₙ), si la suite converge vers ℓ et si f est continue en ℓ, alors f(ℓ)=ℓ. Cette équation ne démontre pas à elle seule la convergence. Une contraction de rapport q<1 permet une majoration géométrique de l’erreur.",
      "Si u₀∈[0,1] et uₙ₊₁=(uₙ+2)/3, le point fixe est 1. On a uₙ−1=3^(−n)(u₀−1), ce qui donne directement la limite et la vitesse.",
      "Avec u₀=0 et uₙ₊₁=(uₙ+2)/3, combien vaut u₃ ?",
      ["26/27","8/9","2/3","19/27"],0,"uₙ=1−3^(−n), donc u₃=26/27."],
    ["mathematiques","fonctions","math-limits","Accroissements finis et convexité",
      "Si f est continue sur [a,b] et dérivable sur ]a,b[, il existe c∈]a,b[ tel que f(b)−f(a)=(b−a)f′(c). Une dérivée positive implique la croissance. Pour f deux fois dérivable sur un intervalle, f″≥0 caractérise la convexité. Les tangentes sont alors des minorants.",
      "Sur [0,1], la dérivée de ln(1+x) est comprise entre 1/2 et 1. Les accroissements finis donnent x/2≤ln(1+x)≤x pour x∈[0,1].",
      "Pour x∈[0,1], quelle inégalité est toujours vraie ?",
      ["ln(1+x)≥x","ln(1+x)≤x","ln(1+x)≥2x","ln(1+x)≤x/2"],1,
      "La concavité du logarithme donne ln(1+x)≤x, avec égalité en 0."],
    ["mathematiques","dl","math-asymptotic","Taylor–Young et inégalité de Taylor–Lagrange",
      "Si f est de classe Cⁿ au voisinage de a, f(a+h)=Σₖ₌₀ⁿ f^(k)(a)hᵏ/k! + o(hⁿ) lorsque h→0. Si f est de classe Cⁿ⁺¹ sur le segment entre a et x et |f^(n+1)|≤M, alors |f(x)−Σₖ₌₀ⁿ f^(k)(a)(x−a)ᵏ/k!|≤M|x−a|ⁿ⁺¹/(n+1)!. Le premier résultat est local, le second donne une borne explicite. Pour un quotient, rechercher le premier terme non nul avant de simplifier.",
      "Pour exp x au voisinage de 0 et |x|≤0,1, le polynôme d’ordre 2 est 1+x+x²/2. Le reste est majoré par exp(0,1)|x|³/6, soit moins de 1,85×10⁻⁴ sur cet intervalle.",
      "Pour |x|≤0,2, quelle borne de Taylor–Lagrange garantit l’erreur de 1+x+x²/2 pour exp x ?",
      ["exp(0,2)×0,2³/6","0,2³/6","exp(0,2)×0,2²/2","0,2⁴/24"],0,
      "La dérivée troisième est exp x, majorée par exp(0,2) sur le segment de 0 à x."],
    ["mathematiques","matrices","math-linear-systems","Compatibilité d’un système linéaire",
      "Les opérations élémentaires sur les lignes d’une matrice augmentée conservent les solutions. Une ligne 0=1 rend le système incompatible. Sinon le nombre de paramètres libres est le nombre d’inconnues moins le rang de la matrice des coefficients. Une matrice carrée est inversible si son rang est maximal.",
      "Le système x+y=1, 2x+2y=2 possède une infinité de solutions (t,1−t). Remplacer le second membre de la seconde équation par 3 rend le système impossible.",
      "Le système x+y=1, x+ay=2 admet une solution unique lorsque",
      ["a=1","a≠1","a=0 uniquement","tout a réel"],1,"La soustraction donne (a−1)y=1."],
    ["mathematiques","polynomes","math-polynomials","Multiplicité et restes",
      "Une racine a est de multiplicité au moins m si P est divisible par (X−a)ᵐ. En caractéristique nulle, cela équivaut à l’annulation de P(a),…,P^(m−1)(a). Le reste de la division par un polynôme de degré d est de degré strictement inférieur à d.",
      "Le reste de X⁴+X+1 modulo X²+1 est X+2, car X²≡−1 et X⁴≡1.",
      "Quel est le reste de X⁵+X²+1 modulo X²+1 ?",
      ["X","X+1","X+2","0"],0,"X²≡−1 et X⁵≡X, donc X⁵+X²+1≡X."],
    ["mathematiques","algebre_lineaire","math-vector-spaces","Noyau, image et rang",
      "Pour une application linéaire u:E→F avec E de dimension finie, dim E=dim ker u+rg u. L’image est engendrée par les images d’une base de E. Une famille est libre si la seule combinaison linéaire nulle a tous ses coefficients nuls.",
      "Pour u(x,y,z)=(x+y,y+z), le noyau est engendré par (−1,1,−1). Le rang vaut 2 et l’image est R².",
      "Une application linéaire de R⁵ vers R³ de rang 2 a un noyau de dimension",
      ["2","3","5","1"],1,"Le théorème du rang donne 5−2=3."],
    ["mathematiques","matrices","math-matrices-determinants","Déterminant et changement de base",
      "Le déterminant est multilinéaire et alterné en les colonnes. Une matrice carrée est inversible si et seulement si son déterminant est non nul. Si P contient les vecteurs de la nouvelle base exprimés dans l’ancienne, la matrice d’un endomorphisme devient P⁻¹AP.",
      "Pour A de lignes (1,2) et (3,4), det A=−2 et A⁻¹ a pour lignes (−2,1) et (3/2,−1/2).",
      "Si det A=−2 et det P=3, quel est det(P⁻¹AP) ?",
      ["−6","−2","2/3","−2/3"],1,"Par multiplicativité, det(P⁻¹AP)=(1/3)(−2)3=−2."],
    ["mathematiques","integration","math-integration","Intégration par parties et changements de variable",
      "Pour u,v de classe C¹ sur [a,b], ∫u v′=[uv]ₐᵇ−∫u′v. Pour φ de classe C¹ et f continue sur son image, ∫ₐᵇ f(φ(t))φ′(t)dt=∫φ(a)^φ(b) f(x)dx. Une fonction positive donne une intégrale positive.",
      "Pour I=∫₀¹ x exp(x)dx, prendre u=x et v=exp x. On obtient I=[(x−1)exp x]₀¹=1.",
      "Quelle est la valeur de ∫₀¹ x² exp(x) dx ?",
      ["e−2","e−1","2e−2","e+1"],0,"Deux intégrations par parties donnent [(x²−2x+2)exp x]₀¹=e−2."],
    ["mathematiques","series","math-series","Convergence des séries",
      "Une condition nécessaire de convergence de Σuₙ est uₙ→0. Pour des termes positifs, les sommes partielles sont croissantes et la série converge si elles sont majorées. Si uₙ~vₙ avec vₙ>0 et uₙ≥0 à partir d’un certain rang, les deux séries ont même nature. La série de Riemann Σ1/nᵖ converge exactement pour p>1.",
      "Pour n≥1, 1/(n(n+1))=1/n−1/(n+1). La somme partielle vaut 1−1/(N+1), donc la somme vaut 1.",
      "Quelle est la nature de Σₙ≥₁ n/(n³+1) ?",
      ["Convergente par équivalence à 1/n²","Divergente par équivalence à 1/n","Divergente car le terme tend vers 0","Géométrique"],0,
      "Le terme est équivalent à 1/n², dont la série converge."],
    ["mathematiques","geometrie_euclidienne","math-euclidean","Projection orthogonale",
      "Dans un espace euclidien, le projeté de x sur la droite engendrée par un vecteur non nul u est ⟨x,u⟩u/⟨u,u⟩. La distance à la droite vaut la norme du résidu orthogonal. Pour une base orthonormée d’un sous-espace, additionner les projections sur ses vecteurs.",
      "Pour x=(2,0) et u=(1,1), le projeté est (1,1), le résidu (1,−1) et la distance √2.",
      "La distance de (1,0) à la droite engendrée par (1,1) vaut",
      ["1/√2","√2","1","0"],0,"Le projeté est (1/2,1/2), le résidu (1/2,−1/2) a pour norme 1/√2."],
    ["mathematiques","probabilites","math-probability","Conditionnement et variance",
      "Si P(B)>0, P(A|B)=P(A∩B)/P(B). Pour une partition (Bᵢ), P(A)=ΣP(A|Bᵢ)P(Bᵢ) lorsque les conditionnements sont définis. V(X)=E(X²)−E(X)². Pour des variables indépendantes, V(X+Y)=V(X)+V(Y).",
      "Une machine produit 60 % des pièces avec 2 % de défauts, une autre 40 % avec 5 %. La probabilité d’un défaut vaut 0,032 et la probabilité qu’une pièce défectueuse provienne de la seconde vaut 0,02/0,032=0,625.",
      "Dans cet exemple, quelle est la probabilité qu’une pièce défectueuse provienne de la première machine ?",
      ["0,375","0,6","0,02","0,625"],0,"La probabilité conjointe vaut 0,6×0,02=0,012, puis 0,012/0,032=0,375."],
    ["mathematiques","fonctions_deux_variables","math-two-variables","Différentielle et composition",
      "Pour f de classe C¹ près de (a,b), df=∂ₓf dx+∂ᵧf dy. Sur une courbe (x(t),y(t)), la dérivée composée vaut ∂ₓf x′+∂ᵧf y′. Les seules dérivées partielles en un point ne suffisent pas à assurer la différentiabilité.",
      "Pour f(x,y)=xy et (x,y)=(t,t²), f=t³ et la dérivée vaut 3t², obtenue aussi par la règle de chaîne.",
      "Si f(x,y)=x²y et (x,y)=(t,1−t), la dérivée vaut",
      ["2t−3t²","2t−t²","3t²","2t(1−t)"],0,"La composée est t²−t³, de dérivée 2t−3t²."]
    ,["physique","mesures","phys-measures","Incertitudes et comparaison",
      "Pour N mesures indépendantes de même loi, l’incertitude-type de la moyenne est s/√N, avec s l’écart type expérimental corrigé. Une résolution de pas d, avec erreur uniforme sur [−d/2,d/2], donne d/√12. Pour des entrées indépendantes, u(f)²≈Σ(∂f/∂xᵢ)²u(xᵢ)² au premier ordre.",
      "Pour U et I indépendants, R=U/I donne u(R)/R≈√[(u(U)/U)²+(u(I)/I)²]. Les unités et les hypothèses d’indépendance doivent être vérifiées.",
      "Deux incertitudes-types indépendantes valent 3 et 4 unités. Leur somme a pour incertitude-type",
      ["7","5","12","1"],1,"La variance de la somme est la somme des variances : √(9+16)=5."],
    ["physique","optique","phys-imaging","Conjugaison et grandissement",
      "Dans l’approximation de Gauss, une lentille mince convergente de focale f′>0 vérifie 1/OA′−1/OA=1/f′ avec des distances algébriques orientées dans le sens de propagation. Le grandissement est γ=OA′/OA. Une image réelle peut être recueillie sur un écran.",
      "Pour f′=10 cm et OA=−30 cm, OA′=15 cm et γ=−1/2. L’image est réelle, renversée et deux fois plus petite.",
      "Une lentille convergente de focale 12 cm reçoit un objet réel à 18 cm. Son grandissement est",
      ["−2","−1/2","2","−3"],0,"1/OA′=1/12−1/18=1/36, donc γ=36/(−18)=−2."],
    ["physique","electrocinetique","phys-arqs","Lois de circuit et énergie",
      "En convention récepteur, p=ui et pour une résistance u=Ri. En régime continu établi, un condensateur idéal se comporte comme un circuit ouvert et une bobine idéale comme un fil. Les lois des nœuds et des mailles s’appliquent en ARQS.",
      "Deux résistances R et 2R en parallèle ont une résistance équivalente 2R/3. Pour une tension U, la puissance totale dissipée vaut 3U²/(2R).",
      "Deux résistances R et 2R en parallèle sous une tension U dissipent au total",
      ["3U²/(2R)","U²/(3R)","U²/(2R)","2U²/R"],0,"Les puissances sont U²/R et U²/(2R)."],
    ["physique","circuits_avances","phys-first-order","Réponse du premier ordre",
      "Une équation τx′+x=x∞ avec τ>0 et x∞ constant a pour solution x=x∞+(x₀−x∞)exp(−t/τ). La tension d’un condensateur et le courant d’une bobine idéaux restent continus en l’absence d’impulsions. Pour un RC série, τ=RC.",
      "Pour une charge de 0 à U, atteindre 90 % de U demande t=τ ln(10). À t=τ, la tension atteint environ 63 % de U.",
      "Un condensateur initialement déchargé atteint 75 % de sa tension finale après",
      ["τ ln(4)","τ ln(3)","3τ/4","4τ"],0,"1−exp(−t/τ)=0,75 donne t=τ ln(4)."],
    ["physique","circuits_avances","phys-oscillators","Oscillateur électrique amorti",
      "Pour un RLC série libre, q″+(R/L)q′+q/(LC)=0. Avec ω₀=1/√(LC) et Q=Lω₀/R, le régime est pseudo-périodique si Q>1/2. La pulsation amortie vaut ω₀√(1−1/(4Q²)). Une résonance dépend de la grandeur observée.",
      "Si Q=1, la pulsation libre amortie vaut √3 ω₀/2. En régime forcé, le maximum du courant dans un RLC série se situe à ω₀.",
      "Pour Q=1, le rapport de la pulsation libre amortie à ω₀ vaut",
      ["√3/2","1/2","1","√2"],0,"La pulsation amortie est ω₀√(1−1/4)=√3 ω₀/2."],
    ["physique","circuits_avances","phys-filtering","Diagrammes de Bode",
      "Pour un passe-bas RC de sortie aux bornes de C, H(jω)=1/(1+jωRC). Le gain en décibels est G=20 log₁₀|H|=−10 log₁₀(1+(ωRC)²) et la phase φ=−arctan(ωRC). À ωc=1/(RC), G≈−3,01 dB et φ=−π/4. À haute fréquence, la pente tend vers −20 dB par décade et φ vers −π/2.",
      "Si RC=10⁻³ s et ω=10⁴ rad/s, ωRC=10. Le gain vaut −10 log₁₀(101)≈−20,04 dB et la phase environ −84,3°.",
      "À ω=10ωc, un passe-bas RC idéal a pour gain et phase environ",
      ["−20,04 dB et −84,3°","−3,01 dB et −45°","−40 dB et −90°","20,04 dB et 84,3°"],0,
      "G=−10 log₁₀(101) et φ=−arctan(10)."],
    ["physique","ondes","phys-propagation","Retard et superposition",
      "Une onde progressive se propageant vers les x croissants s’écrit s(x,t)=f(t−x/c) pour c>0. Deux points séparés de d observent le même signal avec un retard d/c. Pour une onde sinusoïdale, λ=c/f et le déphasage spatial vaut −2πd/λ à temps fixé.",
      "Pour c=340 m/s et f=680 Hz, λ=0,50 m. Deux points séparés de 0,25 m sont en opposition de phase.",
      "Deux points d’une onde sinusoïdale se propageant vers les x croissants sont séparés de 3λ/4. La phase du point de plus grande abscisse moins celle de l’autre vaut modulo 2π",
      ["π/2","−π/2","π","0"],0,"Dans le sens positif de propagation, le déphasage vaut −3π/2≡π/2."],
    ["physique","cinematique","phys-kinematics","Cinématique en coordonnées polaires",
      "Dans le plan, avec la base polaire (eᵣ,eθ), v=r′eᵣ+rθ′eθ et a=(r″−rθ′²)eᵣ+(rθ″+2r′θ′)eθ. La base dépend du temps. En mouvement circulaire uniforme, a=−rω²eᵣ.",
      "Pour r constant et θ=ωt, la vitesse a pour norme r|ω| et l’accélération est centripète de norme rω².",
      "Pour r=at et θ=ωt, la composante orthoradiale de l’accélération vaut",
      ["2aω","−atω²","0","aωt"],0,"r′=a et θ′=ω, donc rθ″+2r′θ′=2aω."],
    ["physique","dynamique","phys-newton","Bilans de quantité de mouvement et d’énergie",
      "Dans un référentiel galiléen, pour une particule de masse constante, ΣF=m a. Le théorème de l’énergie cinétique donne ΔE꜀=ΣW(F). Pour une force conservative F=−grad Eₚ, la somme E꜀+Eₚ se conserve si les autres forces ne travaillent pas.",
      "Une masse m lâchée sans vitesse à hauteur h sous pesanteur uniforme atteint le sol à v=√(2gh) en négligeant les frottements.",
      "Une masse part du repos et descend de h avec une force de frottement constante f opposée au mouvement sur une distance d. Son énergie cinétique finale vaut",
      ["mgh−fd","mgh+fd","fd−mgh","mgh"],0,"Le travail du poids vaut mgh et celui du frottement −fd."],
    ["physique","charges_champs","phys-charged","Mouvement dans un champ uniforme",
      "La force de Lorentz est q(E+v×B). La puissance magnétique est nulle. Dans un champ B uniforme seul, la composante parallèle à B reste constante et le mouvement transverse est circulaire de rayon mv⊥/(|q|B) dans le régime non relativiste.",
      "Si v est perpendiculaire à B, doubler la vitesse double le rayon sans changer la pulsation cyclotron |q|B/m.",
      "Une particule non relativiste entre dans B uniforme avec v⊥=v∥≠0. Sa trajectoire est",
      ["Une hélice de rayon mv⊥/(|q|B)","Un cercle de rayon mv∥/(|q|B)","Une parabole","Une droite"],0,
      "La rotation transverse se superpose à une translation uniforme parallèle au champ."],
    ["physique","forces_centrales","phys-angular","Forces centrales et lois de conservation",
      "Pour une force F parallèle à OM, le moment cinétique L=OM×mv est constant. Le mouvement reste dans un plan si L≠0 et la vitesse aréolaire vaut |L|/(2m). Si F dérive d’une énergie potentielle indépendante du temps, l’énergie mécanique est conservée.",
      "Pour une orbite circulaire gravitationnelle de rayon r autour d’une masse M fixe, v²=GM/r et E=−GMm/(2r).",
      "Deux orbites circulaires de rayons r et 4r autour de la même masse ont des périodes dont le rapport T(4r)/T(r) vaut",
      ["8","4","2","16"],0,"T=2π√(r³/GM), donc le rapport vaut 4^(3/2)=8."],
    ["physique","solides","phys-solid","Rotation autour d’un axe fixe",
      "Pour un solide en rotation autour d’un axe fixe dans un référentiel galiléen, J dω/dt=ΣMaxe et E꜀=Jω²/2. Le moment d’une force est la projection sur l’axe de r×F. La puissance d’un couple vaut Mω.",
      "Un disque homogène de masse m et de rayon R a J=mR²/2 autour de son axe central. Sous un couple constant M, son accélération angulaire vaut M/J.",
      "À couple constant, si le moment d’inertie est doublé, l’accélération angulaire est",
      ["Divisée par deux","Doublée","Inchangée","Multipliée par quatre"],0,"La relation fondamentale est Jα=M."],
    ["physique","thermodynamique","phys-equilibrium","Gaz parfait et transformations",
      "Pour un gaz parfait à l’équilibre, PV=nRT avec T en kelvins. À quantité de matière constante, une transformation isotherme quasi statique vérifie PV=constante. Pour un gaz parfait, l’énergie interne dépend de T seulement.",
      "Un gaz parfait à température constante double son volume. Sa pression finale est divisée par deux et ΔU=0.",
      "Un gaz parfait passe de (P,V,T) à (2P,3V,T′) à quantité constante. T′ vaut",
      ["6T","3T/2","2T","5T"],0,"L’équation d’état donne T′/T=P′V′/(PV)=6."],
    ["physique","thermo_bilans","phys-energy","Premier principe et conventions",
      "Pour un système fermé au repos macroscopique, ΔU=Q+W si chaleur et travail reçus sont comptés positivement. Le travail de pression est W=−∫Pext dV. Pour une transformation isochore, ce travail est nul. Pour un gaz parfait à capacités constantes, ΔU=nCᵥ,ₘΔT.",
      "Une compression à pression extérieure constante de 2 bar de 3 L à 2 L apporte W=200 J au gaz. Si Q=−50 J, ΔU=150 J.",
      "Un gaz reçoit 300 J de chaleur et fournit 120 J de travail. Sa variation d’énergie interne vaut",
      ["180 J","420 J","−180 J","−420 J"],0,"Avec le travail reçu positif, W=−120 J et ΔU=300−120=180 J."],
    ["physique","entropie","phys-entropy","Entropie et rendement",
      "Pour un système fermé, ΔS=Séch+Scréée avec Scréée≥0. Un échange réversible de chaleur δQ à température T contribue δQ/T. Pour un moteur cyclique ditherme entre Tchaude>Tfroide, η≤1−Tfroide/Tchaude, températures en kelvins.",
      "Un moteur réversible entre 600 K et 300 K a un rendement de 1/2. Si le moteur reçoit 800 J de la source chaude, il fournit au plus 400 J.",
      "Un moteur ditherme entre 500 K et 300 K reçoit 1000 J de la source chaude. Le travail fourni maximal vaut",
      ["400 J","600 J","1000 J","200 J"],0,"ηmax=1−300/500=0,4, donc Wmax=400 J."],
    ["physique","induction","phys-induction","Flux et loi de Faraday",
      "Pour un circuit orienté, la force électromotrice induite est e=−dΦ/dt, où Φ est le flux magnétique total lié au circuit. Le signe traduit la loi de Lenz. Dans une bobine de N spires identiques traversées par le même flux, le flux lié vaut N fois le flux d’une spire.",
      "Une bobine de 100 spires voit le flux par spire passer de 0 à 2×10⁻⁴ Wb en 0,01 s. La valeur absolue de la f.é.m. moyenne vaut 2 V.",
      "Le flux par spire d’une bobine de 50 spires varie linéairement de 1 à 3 mWb en 0,1 s. La valeur absolue de la f.é.m. vaut",
      ["1 V","0,02 V","10 V","100 V"],0,"N|ΔΦ|/Δt=50×0,002/0,1=1 V."],
    ["physique","quantique","phys-quantum","Dualité et relation de Heisenberg",
      "Une particule de quantité de mouvement p est associée à la longueur d’onde de de Broglie λ=h/|p|. Pour un photon dans le vide, E=hν=hc/λ et |p|=h/λ. Les écarts types de position et de quantité de mouvement selon un axe vérifient ΔxΔpₓ≥ℏ/2, avec ℏ=h/(2π).",
      "Pour un électron non relativiste localisé avec Δx=10⁻¹⁰ m, Δvₓ≥ℏ/(2mₑΔx)≈5,8×10⁵ m/s. Cette borne porte sur les dispersions d’un état quantique.",
      "Si l’écart type de position est divisé par 3, la borne inférieure sur Δpₓ devient",
      ["Trois fois plus grande","Trois fois plus petite","Inchangée","Neuf fois plus grande"],0,
      "La borne est ℏ/(2Δx), inversement proportionnelle à Δx."]
    ,["mathematiques","probabilites","math-counting","Dénombrement de tirages",
      "Choisir k objets distincts parmi n sans tenir compte de l’ordre donne C(n,k)=n!/[k!(n−k)!]. Avec ordre et sans remise, il y a n!/(n−k)! arrangements. Avant de diviser, vérifier que les issues élémentaires sont équiprobables.",
      "Parmi 5 objets dont 2 rouges, choisir 2 objets donne 10 paires. Une seule paire est entièrement rouge, donc sa probabilité est 1/10 si les paires sont équiprobables.",
      "On choisit uniformément 3 objets parmi 6, dont 2 rouges. La probabilité de choisir les deux rouges est",
      ["1/5","1/3","2/5","1/2"],0,"Il y a C(4,1)=4 choix favorables sur C(6,3)=20."],
    ["mathematiques","fonctions","math-analysis-tools","Fonctions et réciproques",
      "La composée g∘f est définie si f(x) appartient au domaine de g. Une fonction strictement monotone sur un intervalle est injective. Si elle est continue, son image est un intervalle et sa réciproque est continue sur cette image. Si f′(a)≠0, la dérivée de f⁻¹ en f(a) vaut 1/f′(a).",
      "Pour f(x)=eˣ, f⁻¹=ln sur ]0,+∞[. La formule donne (ln)′(eˣ)=e^(−x).",
      "Si f(x)=x³+x, la dérivée de f⁻¹ en 2 vaut",
      ["1/4","4","1/3","1/2"],0,"f(1)=2 et f′(1)=4. La dérivée inverse vaut 1/4."],
    ["mathematiques","calcul_trigo","math-complex","Équations trigonométriques",
      "Les identités exp(iθ)=cos θ+i sin θ et cos²θ+sin²θ=1 permettent de transformer les produits et les angles multiples. Pour résoudre cos θ=c, vérifier |c|≤1 puis utiliser θ=±arccos(c)+2kπ.",
      "Pour cos(2x)=1/2, on obtient 2x=±π/3+2kπ, soit x=±π/6+kπ.",
      "Les solutions de sin(2x)=0 sur [0,π[ sont",
      ["0 et π/2","0 et π","π/4 et 3π/4","π/2 seulement"],0,"2x=kπ, donc x=kπ/2. Les valeurs admissibles sont 0 et π/2."],
    ["physique","mesures","phys-measures","Ajustement et validation",
      "Pour ajuster y=ax+b par moindres carrés non pondérés, minimiser Σ(yᵢ−axᵢ−b)². Si les xᵢ ne sont pas tous égaux, a=Σ(xᵢ−x̄)(yᵢ−ȳ)/Σ(xᵢ−x̄)² et b=ȳ−ax̄. Pour comparer une mesure x à une référence indépendante xref, l’écart normalisé est |x−xref|/√(u(x)²+u(xref)²).",
      "Pour les points (0,1), (1,3), (2,5), la droite ajustée est y=2x+1 et tous les résidus sont nuls. Des résidus structurés invitent à revoir le modèle.",
      "Une mesure vaut 10,0±0,2 et une référence indépendante 10,6±0,3, avec des incertitudes-types. L’écart normalisé vaut environ",
      ["1,66","2,40","0,60","3,00"],0,"On calcule 0,6/√(0,2²+0,3²)≈1,66."],
    ["physique","electrocinetique","phys-filtering","Passe-haut RC",
      "Pour un RC série avec sortie aux bornes de R, H(jω)=jωRC/(1+jωRC). Le module vaut ωRC/√(1+(ωRC)²) et la phase π/2−arctan(ωRC) pour ω>0. À basse fréquence, la pente du gain est +20 dB par décade.",
      "À ω=ωc=1/(RC), le gain vaut 1/√2 et la phase π/4. À haute fréquence, le gain tend vers 1 et la phase vers 0.",
      "Pour un passe-haut RC à ω=ωc, le déphasage de la sortie par rapport à l’entrée vaut",
      ["+π/4","−π/4","+π/2","0"],0,"Le numérateur a pour argument π/2 et le dénominateur π/4."],
    ["physique","dynamique","phys-newton","Oscillateur mécanique amorti",
      "Pour un ressort de raideur k, une masse m et un frottement visqueux −αv, mx″+αx′+kx=0 autour de l’équilibre. L’énergie E=mx′²/2+kx²/2 vérifie dE/dt=−αx′². Si α²<4mk, le régime est pseudo-périodique.",
      "La pulsation propre vaut √(k/m). Avec α=2√(mk), le régime est critique et le retour à l’équilibre est apériodique.",
      "Pour mx″+αx′+kx=0, la dérivée de l’énergie mécanique vaut",
      ["−αx′²","−αx²","αx′²","0"],0,"Multiplier l’équation par x′ donne la dérivée de l’énergie."],
    ["physique","thermo_bilans","phys-energy","Détente adiabatique réversible",
      "Pour un gaz parfait de capacité thermique molaire Cᵥ,ₘ constante, γ=Cₚ,ₘ/Cᵥ,ₘ. Une transformation adiabatique réversible vérifie PV^γ=constante et TV^(γ−1)=constante. Une transformation adiabatique irréversible ne vérifie pas nécessairement ces relations.",
      "Si γ=5/3 et que le volume double, la température finale vaut T₁×2^(−2/3). Le gaz se refroidit.",
      "Pour γ=3/2, lors d’une détente adiabatique réversible qui double V, T₂/T₁ vaut",
      ["1/√2","1/2","√2","1/4"],0,"T₂/T₁=(V₁/V₂)^(γ−1)=2^(−1/2)."],
    ["physique","ondes","phys-propagation","Interférences et diffraction",
      "Deux ondes cohérentes de même fréquence et polarisation interfèrent. Pour deux intensités I₁ et I₂, I=I₁+I₂+2√(I₁I₂)cos Δφ. Pour une fente de largeur a en diffraction l’angle du premier minimum vérifie sin θ=λ/a si λ≤a.",
      "Pour deux ondes d’intensité I₀ et de déphasage π, l’intensité résultante est nulle. À déphasage nul elle vaut 4I₀.",
      "Deux ondes cohérentes d’intensités I₀ et 4I₀ ont une intensité minimale de",
      ["I₀","0","3I₀","9I₀"],0,"Au minimum cos Δφ=−1, donc I=(√I₀−√(4I₀))²=I₀."],
    ["physique","quantique","phys-quantum","Énergie des photons et transitions",
      "Dans un modèle à niveaux discrets, une transition radiative vérifie hν=|Eᵢ−E𝒻|. Pour l’hydrogène dans le modèle de Bohr, Eₙ≈−13,6 eV/n². Une émission correspond à une baisse de l’énergie de l’atome.",
      "De n=2 à n=1, l’atome émet un photon de 10,2 eV. Avec hc≈1240 eV·nm, sa longueur d’onde vaut environ 122 nm.",
      "Pour une transition de n=3 vers n=2 dans l’hydrogène de Bohr, l’énergie émise est environ",
      ["1,89 eV","3,40 eV","12,09 eV","10,2 eV"],0,"13,6(1/4−1/9)≈1,89 eV."]
  ];
  const targets = new Map();
  function choices(options, correct, seed) {
    const shift = seed % 4;
    const rotated = options.slice(shift).concat(options.slice(0, shift));
    const answers = (Array.isArray(correct) ? correct : [correct]).map(i => (i - shift + 4) % 4);
    return {
      options:[...rotated,"Aucune de ces réponses"].map((s,j) => String.fromCharCode(65+j) + ") " + s),
      correct:answers.sort((a,b) => a-b)
    };
  }
  rows.forEach(([subject, chapterId, skill, title, theory, example, question, options, correct, explanation], index) => {
    const chapter = window.SCIENCE_DATA[subject].chapters.find(c => c.id === chapterId);
    if (!chapter) throw Error("Chapitre scientifique absent : " + chapterId);
    chapter.theory += '<section class="course-complement"><h3>' + title + '</h3><p>' + theory +
      '</p><p><strong>Application guidée</strong> — ' + example +
      '</p><p><strong>Compétence à travailler</strong> — Justifier les hypothèses, effectuer le calcul et contrôler le résultat.</p></section>';
    chapter.questions.push({
      id:"scientifique_pcsi_mpsi_" + index, question,
      ...choices(options, correct, index), explanation, skills:[skill], difficulty:2
    });
    targets.set(skill, chapter);
  });

  // Questions liées, conçues pour demander plusieurs étapes de calcul.
  const groups = [
    ["math-asymptotic","Pour x réel, on étudie f(x)=exp(x)−1−x près de 0.",[
      ["Quelle est la limite de f(x)/x² ?",["1/2","1","0","+∞"],0,"Le développement à l’ordre 2 donne f(x)=x²/2+o(x²)."],
      ["Pour |x|≤1, quelle borne garantit |f(x)−x²/2| ?",["e|x|³/6","|x|³/6","e|x|²/2","|x|⁴/24"],0,"Le reste de Taylor de exp à l’ordre 2 est borné par e|x|³/6 sur ce segment."],
      ["Quelle est la limite de [f(x)−x²/2]/x³ ?",["1/6","1/3","0","−1/6"],0,"Le développement à l’ordre 3 donne x³/6+o(x³) après soustraction."]
    ]],
    ["math-integration","Pour a>0, I(a)=∫₀¹ x/(1+ax) dx.",[
      ["Quelle expression vaut I(a) ?",["[a−ln(1+a)]/a²","ln(1+a)/a","1/(1+a)","[ln(1+a)−a]/a²"],0,"Décomposer x/(1+ax)=1/a−1/[a(1+ax)] puis intégrer."],
      ["Quelle est la limite de [I(a)−1/2]/a lorsque a→0⁺ ?",["−1/3","−1/2","1/3","0"],0,"Développer ln(1+a)=a−a²/2+a³/3+o(a³)."],
      ["Quelle borne est valable pour tout a>0 ?",["1/[2(1+a)] ≤ I(a) ≤ 1/2","I(a) ≥ 1/2","I(a) ≤ 0","I(a) ≥ 1"],0,"Sur [0,1], x/(1+a)≤x/(1+ax)≤x ; intégrer."]
    ]],
    ["math-linear-systems","Pour t réel, le système est x+y+z=1, x+ty+z=2, x+y+tz=3.",[
      ["Pour quelles valeurs de t le système a-t-il une solution unique ?",["t≠1","t=1","t≠0","Tout t"],0,"Soustraire la première ligne aux deux autres donne (t−1)y=1 et (t−1)z=2."],
      ["Pour t=2, quelle est la valeur de x ?",["−2","2","−1","0"],0,"On obtient y=1, z=2, puis x=1−1−2=−2."],
      ["Pour t=1, le système est",["Incompatible","De dimension 2","De dimension 1","À solution unique"],0,"Les trois membres gauches sont identiques, les seconds membres différents."]
    ]],
    ["math-probability","On choisit avec probabilités égales une urne où P(rouge)=1/4 ou une urne où P(rouge)=3/4. Deux tirages indépendants conditionnellement à l’urne sont effectués avec remise.",[
      ["La probabilité de deux rouges vaut",["5/16","1/4","3/8","9/16"],0,"La formule des probabilités totales donne (1/2)(1/16+9/16)=5/16."],
      ["Sachant que les deux tirages sont rouges, la probabilité d’avoir choisi la seconde urne vaut",["9/10","3/4","1/2","1/10"],0,"La probabilité conjointe vaut 9/32 ; diviser par 5/16."],
      ["Pour les indicatrices X,Y des rouges, Cov(X,Y) vaut",["1/16","0","1/4","5/16"],0,"E(X)=E(Y)=1/2 et E(XY)=5/16, donc Cov=1/16."]
    ]],
    ["math-series","Pour n≥1, on considère uₙ=1/[n(n+1)].",[
      ["La somme de uₙ de n=1 à N vaut",["1−1/(N+1)","1−1/N","N/(N+2)","1"],0,"La décomposition 1/n−1/(n+1) donne une somme télescopique."],
      ["La somme de n=N+1 à l’infini vaut",["1/(N+1)","1/N","1/(N+2)","0"],0,"La somme totale vaut 1, soustraire la somme partielle."],
      ["La série de n·uₙ est",["Divergente","Convergente de somme 1","Géométrique","De somme 0"],0,"n·uₙ=1/(n+1), série harmonique privée de son premier terme."]
    ]],
    ["phys-filtering","Un filtre RC série a R=2 kΩ et C=0,5 µF. La sortie est mesurée aux bornes du condensateur.",[
      ["La pulsation de coupure vaut",["1000 rad/s","1000 Hz","500 rad/s","2π×1000 rad/s"],0,"RC=10⁻³ s, donc ωc=1000 rad/s."],
      ["À ω=1000 rad/s, le gain en amplitude vaut",["1/√2","1/2","√2","1"],0,"H=1/(1+j), de module 1/√2."],
      ["À ω=10 000 rad/s, le gain en dB vaut environ",["−20,04","−3,01","−40","20,04"],0,"G=−10 log₁₀(1+10²)=−10 log₁₀(101)."]
    ]],
    ["phys-first-order","Deux condensateurs identiques C, aux tensions initiales U et 0, sont reliés par une résistance R dans un circuit isolé.",[
      ["La tension finale commune vaut",["U/2","U","0","2U"],0,"La charge totale CU est conservée et vaut finalement 2C·Uf."],
      ["La constante de temps de la différence de tension vaut",["RC/2","RC","2RC","R/C"],0,"La différence d vérifie d′=−2d/(RC)."],
      ["L’énergie dissipée dans R vaut",["CU²/4","CU²/2","CU²","0"],0,"L’énergie initiale vaut CU²/2 et la finale 2×C(U/2)²/2=CU²/4."]
    ]],
    ["phys-energy","Un gaz parfait de n moles subit une détente isotherme réversible de V à 2V à température T.",[
      ["Le travail reçu par le gaz vaut",["−nRT ln 2","+nRT ln 2","−2nRT","0"],0,"Intégrer −P dV avec P=nRT/V."],
      ["La variation d’énergie interne vaut",["0","nRT ln 2","−nRT ln 2","nRT"],0,"Pour un gaz parfait, U dépend uniquement de T."],
      ["La chaleur reçue vaut",["+nRT ln 2","−nRT ln 2","0","2nRT"],0,"Le premier principe donne Q=ΔU−W=nRT ln 2."]
    ]],
    ["phys-quantum","Un électron non relativiste est associé à une onde de de Broglie de longueur d’onde λ.",[
      ["Sa quantité de mouvement en norme vaut",["h/λ","hλ","ℏλ","λ/h"],0,"La relation de de Broglie donne p=h/λ."],
      ["Si λ est divisée par 2, l’énergie cinétique est",["Multipliée par 4","Multipliée par 2","Divisée par 4","Inchangée"],0,"E꜀=p²/(2m) et p double."],
      ["Si Δx est doublée, la borne ℏ/(2Δx) sur Δpₓ est",["Divisée par 2","Doublée","Inchangée","Divisée par 4"],0,"La relation de Heisenberg donne une borne inversement proportionnelle à Δx."]
    ]],
    ["phys-measures","On mesure indépendamment U=10,0 V et I=2,00 A avec u(U)=0,2 V et u(I)=0,04 A. On calcule R=U/I.",[
      ["La résistance vaut",["5 Ω","20 Ω","0,2 Ω","8 Ω"],0,"R=10/2=5 Ω."],
      ["L’incertitude relative composée vaut environ",["2,83 %","4 %","2 %","0,04 %"],0,"Les deux incertitudes relatives valent 2 %, donc leur somme quadratique vaut √2×2 %."],
      ["L’incertitude-type sur R vaut environ",["0,14 Ω","0,20 Ω","0,02 Ω","0,40 Ω"],0,"Multiplier 5 Ω par 0,0283 donne 0,1415 Ω."]
    ]],
    ["phys-angular","Un satellite de masse m décrit une orbite circulaire de rayon r autour d’une masse fixe M, sous la seule gravitation.",[
      ["Sa vitesse vaut",["√(GM/r)","GM/r²","√(2GM/r)","GM/r"],0,"L’accélération v²/r est égale à GM/r²."],
      ["Son énergie mécanique vaut",["−GMm/(2r)","−GMm/r","GMm/(2r)","0"],0,"E꜀=GMm/(2r), Eₚ=−GMm/r."],
      ["Si le rayon est multiplié par 9, la période est multipliée par",["27","9","3","81"],0,"La période est proportionnelle à r^(3/2)."]
    ]]
  ];
  groups.forEach(([skill, context, questions], groupIndex) => {
    const chapter = targets.get(skill);
    if (!chapter) throw Error("Compétence sans chapitre : " + skill);
    questions.forEach(([question, options, correct, explanation], index) => chapter.questions.push({
      id:"scientifique_serie_" + groupIndex + "_" + index, question:context + " " + question,
      ...choices(options, correct, groupIndex + index), explanation, skills:[skill], difficulty:2, synthesis:true, examGroup:"scientifique_" + groupIndex
    }));
  });

  const advanced = [
    ["math-asymptotic","Pour x∈]0,1], f(x)=ln(1+x)−x+x²/2.",[
      ["Quelle limite vaut f(x)/x³ quand x→0⁺ ?",["1/3","1/2","−1/3","0"],0,"Le développement de ln(1+x) à l’ordre 3 donne x−x²/2+x³/3+o(x³)."],
      ["Quelles affirmations sont vraies pour tout x∈]0,1] ?",["f(x)≥0","f(x)≤x³/3","f(x)≥x³/2","f(x)≤0"],[0,1],"f′(x)=x²/(1+x). Intégrer de 0 à x et majorer l’intégrande par t²."],
      ["Une borne inférieure de f(x) est",["x³/[3(1+x)]","x³/2","x²/3","x³/2"],0,"Pour 0≤t≤x, t²/(1+t)≥t²/(1+x). Intégrer."]
    ]],
    ["math-linear-systems","Pour t réel, A a pour lignes (1,t,0), (0,1,t), (t,0,1). On résout AX=(1,0,0).",[
      ["Quelles affirmations sont vraies ?",["det A=1+t³","A est inversible si t≠−1","A est inversible pour tout réel","det A=1−t³"],[0,1],"Le développement du déterminant donne 1+t³, qui s’annule uniquement pour t=−1."],
      ["Pour t=1, X vaut",["(1/2,1/2,−1/2)","(1,0,0)","(1/3,1/3,1/3)","(−1/2,1/2,1/2)"],0,"Les équations y+z=0 et x+z=0 donnent x=y=−z ; x+y=1 fixe x=1/2."],
      ["Pour t=−1, le système est",["Incompatible","À solution unique","À deux solutions","À une infinité de solutions"],0,"La somme des trois équations donne 0=1."]
    ]],
    ["math-probability","On choisit avec probabilités égales une urne dont la probabilité de rouge est 1/4 ou une urne où elle est 3/4. On effectue trois tirages indépendants conditionnellement à l’urne. X compte les rouges.",[
      ["P(X=2) vaut",["9/32","3/8","3/16","5/16"],0,"La formule totale donne (1/2)×3[(1/4)²(3/4)+(3/4)²(1/4)]=9/32."],
      ["Sachant X=2, la probabilité d’avoir choisi la seconde urne vaut",["3/4","1/2","9/10","1/4"],0,"Les vraisemblances sont 9/64 et 27/64 ; le rapport de la seconde à leur somme vaut 3/4."],
      ["La variance de X vaut",["9/8","3/4","9/16","3/2"],0,"La variance conditionnelle moyenne vaut 9/16. La variance de la moyenne conditionnelle vaut aussi 9/16."]
    ]],
    ["phys-filtering","Dans un RLC série, la sortie est la tension sur R. On pose r=ω/ω₀, ω₀=1/√(LC) et Q=Lω₀/R=2.",[
      ["La fonction de transfert vaut",["1/[1+jQ(r−1/r)]","1/[1+jr/Q]","jQr/(1+jr)","1/[1−Q(r−1/r)]"],0,"L’impédance totale est R+j(ωL−1/(ωC)). Diviser R par cette impédance."],
      ["À r=2, quelles affirmations sont vraies ?",["|H|=1/√10","arg H=−arctan(3)","|H|=1/2","arg H=+arctan(3)"],[0,1],"Q(r−1/r)=2×1,5=3 ; H=1/(1+3j)."],
      ["La largeur de bande à −3 dB vaut",["ω₀/2","2ω₀","ω₀/4","ω₀"],0,"Les limites vérifient |r−1/r|=1/Q. Leur différence vaut 1/Q, soit Δω=ω₀/Q."]
    ]],
    ["phys-imaging","Une lentille mince convergente de focale 20 cm forme l’image réelle d’un objet sur un écran distant de 90 cm de l’objet. On déplace la lentille entre les deux.",[
      ["Les positions de la lentille mesurées depuis l’objet sont",["30 cm et 60 cm","20 cm et 70 cm","40 cm et 50 cm","15 cm et 75 cm"],0,"Si x est la distance objet-lentille, x(90−x)=90×20, d’où x=30 ou 60."],
      ["Les valeurs absolues des grandissements sont",["2 et 1/2","3 et 1/3","1 et 1","2 et 2"],0,"Le rapport distance image sur distance objet vaut 60/30 ou 30/60."],
      ["Pour une distance objet-écran D fixée, deux positions distinctes existent si",["D>4f′","D≥4f′","D>2f′","D<4f′"],0,"Le discriminant D²−4Df′ doit être strictement positif avec D>0 et f′>0."]
    ]],
    ["phys-entropy","Un gaz parfait occupe une moitié d’un récipient isolé. On retire la séparation et le gaz se détend librement jusqu’à occuper le double du volume initial.",[
      ["Quelles affirmations sont vraies ?",["ΔU=0","Q=0","W=−nRT ln 2","ΔT<0"],[0,1],"Le récipient est isolé et rigide, donc Q=W=0. Pour un gaz parfait, U dépend de T seulement."],
      ["La variation d’entropie du gaz vaut",["nR ln 2","−nR ln 2","0","2nR ln 2"],0,"L’entropie est une fonction d’état. Un chemin isotherme réversible entre les mêmes états donne nR ln(V₂/V₁)."],
      ["L’entropie créée dans cette détente vaut",["nR ln 2","0","−nR ln 2","nR"],0,"Aucun transfert d’entropie ne traverse la paroi isolante, donc toute la variation est créée."]
    ]],
    ["phys-quantum","Dans le modèle de Bohr de l’hydrogène, Eₙ=−13,6/n² eV. Un photon de longueur d’onde 400 nm arrive sur l’atome. On prend hc≈1240 eV·nm.",[
      ["L’énergie du photon vaut environ",["3,10 eV","0,31 eV","5,44 eV","13,6 eV"],0,"E=hc/λ=1240/400 eV."],
      ["Quelles affirmations sont vraies ?",["Le photon ne peut pas ioniser l’état n=2","Le photon peut ioniser l’état n=3","Le photon peut ioniser l’état n=1","Le photon a une énergie de 13,6 eV"],[0,1],"Les seuils sont 3,40 eV pour n=2 et environ 1,51 eV pour n=3."],
      ["En négligeant le recul, l’énergie cinétique de l’électron éjecté de n=3 vaut environ",["1,59 eV","3,10 eV","4,61 eV","0,30 eV"],0,"La conservation de l’énergie donne 3,10−13,6/9≈1,59 eV."]
    ]]
  ];
  advanced.forEach(([skill, context, questions], groupIndex) => {
    const chapter = targets.get(skill);
    questions.forEach(([question, options, correct, explanation], index) => chapter.questions.push({
      id:"scientifique_concours_" + groupIndex + "_" + index, question:context + " " + question,
      ...choices(options, correct, groupIndex + index), explanation, skills:[skill],
      difficulty:3, synthesis:true, examGroup:"scientifique_concours_" + groupIndex
    }));
  });

  // Exercices supplémentaires pour les domaines qui disposaient de peu de questions ciblées.
  const practice = [
    ["math-logic","logique_ensembles",[
      ["Pour f:R→R, f(x)=x², quelles affirmations sont vraies ?",["f est surjective","f n’est pas injective","f est injective","f admet une réciproque sur R"],1,"f(1)=f(−1), et aucune valeur négative n’est atteinte."],
      ["La négation de « pour tout ε>0, il existe N tel que pour tout n≥N, |uₙ−ℓ|<ε » est",["Il existe ε>0 tel que pour tout N, il existe n≥N avec |uₙ−ℓ|≥ε","Pour tout ε>0, il existe N avec |uₙ−ℓ|≥ε","Il existe N tel que pour tout n≥N, uₙ≠ℓ","Pour tout ε>0 et tout n, |uₙ−ℓ|≥ε"],0,"On inverse les quantificateurs successifs et on nie l’inégalité stricte."],
      ["Si f:E→F est injective et g:F→G injective, alors g∘f est",["Injective","Toujours surjective","Toujours constante","Surjective si E est vide"],0,"De g(f(x))=g(f(y)), l’injectivité de g puis de f donne x=y."],
      ["Pour prouver A=B, il suffit de montrer",["A⊂B et B⊂A","A∩B=∅","A∪B=A","A⊂B uniquement"],0,"Les deux inclusions donnent exactement l’égalité."]
    ]],
    ["math-algebra","calcul_trigo",[
      ["Pour x>0, la valeur minimale de x+4/x est",["4","2","8","Il n’existe pas de minimum"],0,"x+4/x−4=(x−2)²/x≥0, avec égalité en 2."],
      ["Pour a,b>0, (a+b)²−4ab vaut",["(a−b)²","(a+b)²","−(a−b)²","2ab"],0,"Développer et regrouper donne a²−2ab+b²."],
      ["Si 0≤x≤1, quel encadrement est toujours vrai ?",["x²≤x","x²≥x","x²≥1","x²≤0"],0,"Multiplier x≤1 par x≥0 donne x²≤x."],
      ["Pour x réel, |x−2|≤3 équivaut à",["−1≤x≤5","−3≤x≤3","−5≤x≤1","2≤x≤3"],0,"On écrit −3≤x−2≤3 puis on ajoute 2."]
    ]],
    ["math-limits","fonctions",[
      ["Si f est continue sur [0,1], f(0)=−1 et f(1)=2, alors",["f s’annule au moins une fois sur ]0,1[","f s’annule exactement une fois","f est dérivable sur ]0,1[","f(1/2)=0"],0,"Le théorème des valeurs intermédiaires assure l’existence, sans unicité."],
      ["Si f est dérivable sur ]a,b[ et continue sur [a,b], et f′>0 sur ]a,b[, alors",["f est strictement croissante","f est constante","f est nécessairement positive","f′ est croissante"],0,"Le théorème des accroissements finis donne f(y)−f(x)>0 pour x<y."],
      ["La limite de (sin x−x)/x³ en 0 vaut",["−1/6","1/6","0","−1/2"],0,"Le développement de sin x à l’ordre 3 donne x−x³/6+o(x³)."],
      ["Pour f(x)=x² sur [−1,2], le minimum vaut",["0","1","−1","4"],0,"Le point 0 appartient à l’intervalle et f≥0."]
    ]],
    ["math-counting","probabilites",[
      ["Le nombre de couples ordonnés de deux éléments distincts parmi 5 est",["20","10","25","5"],0,"Il y a 5 choix puis 4 choix."],
      ["Le nombre de sous-ensembles à 3 éléments d’un ensemble à 7 éléments est",["35","210","21","343"],0,"C(7,3)=7×6×5/(3×2×1)=35."],
      ["On choisit 2 objets parmi 5 rouges et 3 bleus. Le nombre de paires contenant une rouge et une bleue est",["15","8","28","10"],0,"Chaque choix rouge peut être associé à chacun des trois choix bleus."],
      ["Le nombre de mots de longueur 4 sur un alphabet de 3 lettres est",["81","12","24","27"],0,"Chaque position offre 3 choix indépendants, soit 3⁴=81."]
    ]],
    ["math-vector-spaces","algebre_lineaire",[
      ["Dans R³, les solutions de x+y+z=0 forment un espace de dimension",["2","1","3","0"],0,"Le noyau de la forme linéaire non nulle a rang 1, donc dimension 2."],
      ["Les vecteurs (1,0,1) et (0,1,1) sont",["Libres","Liés","Une base de R³","Orthogonaux"],0,"Une combinaison nulle impose les deux coefficients nuls par les deux premières coordonnées."],
      ["Une famille libre de 4 vecteurs dans R³ est",["Impossible","Toujours une base","Possible si elle contient zéro","Possible si elle est orthogonale"],0,"Une famille libre contient au plus 3 vecteurs."],
      ["Pour u:R³→R², u(x,y,z)=(x+y,y+z), une base du noyau est",["{(−1,1,−1)}","{(1,1,1)}","{(1,0,0),(0,0,1)}","L’ensemble vide"],0,"Résoudre x=−y et z=−y donne t(−1,1,−1)."],
      ["Une application linéaire R³→R² de rang 2 est",["Surjective et non injective","Injective et non surjective","Bijective","Nulle"],0,"Son image est R² et son noyau est de dimension 1."]
    ]],
    ["math-matrices-determinants","matrices",[
      ["Pour A=[[1,2],[0,3]], det A vaut",["3","6","−3","4"],0,"Le déterminant triangulaire est le produit diagonal."],
      ["Si A et B sont inversibles, (AB)⁻¹ vaut",["B⁻¹A⁻¹","A⁻¹B⁻¹","AB","BA"],0,"AB B⁻¹A⁻¹=I."],
      ["Pour une matrice carrée A de taille 3, det(2A) vaut",["8 det A","2 det A","4 det A","−8 det A"],0,"Multiplier les trois colonnes par 2 multiplie le déterminant par 2³."],
      ["Échanger deux lignes d’une matrice change son déterminant en",["Son opposé","Le même nombre","Son carré","Zéro dans tous les cas"],0,"Le déterminant est alterné."]
    ]],
    ["phys-arqs","electrocinetique",[
      ["Deux résistances R et 2R sont en série sous U. Le courant vaut",["U/(3R)","3U/R","U/(2R)","U/R"],0,"La résistance équivalente est 3R."],
      ["Pour une résistance R parcourue par un courant i, la puissance reçue vaut",["Ri²","R/i²","−Ri²","i/R"],0,"En convention récepteur u=Ri et p=ui."],
      ["En régime continu établi, un condensateur idéal se comporte comme",["Un circuit ouvert","Un court-circuit","Une résistance R","Un générateur de courant"],0,"i=C du/dt est nul lorsque la tension est constante."],
      ["En régime continu établi, une bobine idéale a une tension",["Nulle","Égale à Li","Égale à L/i","Toujours infinie"],0,"u=L di/dt et le courant est constant."]
    ]],
    ["phys-oscillators","circuits_avances",[
      ["Dans un RLC série libre, ω₀ vaut",["1/√(LC)","R/L","√(LC)","1/(RC)"],0,"Le terme de rappel est q/(LC)."],
      ["Le régime libre est critique si",["Q=1/2","Q=1","Q=√2","Q=0"],0,"Le discriminant s’annule quand (R/L)²=4/(LC), soit Q=1/2."],
      ["Dans un RLC série, la puissance moyenne dissipée à courant efficace Ieff vaut",["R Ieff²","R Ieff","LIeff²","Ieff²/R"],0,"La puissance instantanée est Ri² ; sa moyenne vaut R Ieff²."],
      ["Pour une excitation sinusoïdale de tension d’amplitude constante, le courant d’un RLC série est maximal à",["ω₀","0","2ω₀","Toujours R/L"],0,"Le module de l’impédance est minimal lorsque les réactances se compensent."]
    ]],
    ["phys-charged","charges_champs",[
      ["Dans un champ électrique uniforme seul, une particule de charge q et de masse m a pour accélération",["qE/m","mE/q","qE","Toujours E/m"],0,"La force électrique qE donne ma=qE."],
      ["La puissance de la force magnétique q(v×B) est",["Nulle","qvB dans tous les cas","qv²B","Toujours positive"],0,"Le produit scalaire de v avec v×B est nul."],
      ["Pour v perpendiculaire à B, si la vitesse double à B constant, le rayon de courbure",["Double","Est divisé par deux","Reste constant","Est multiplié par quatre"],0,"Le rayon vaut mv/(|q|B)."],
      ["Dans un champ magnétique uniforme seul, la période cyclotron non relativiste vaut",["2πm/(|q|B)","2π|q|B/m","m/(|q|v)","2πr"],0,"La pulsation vaut |q|B/m, donc T=2πm/(|q|B)."],
      ["Si v est parallèle à B et E=0, la force de Lorentz est",["Nulle","Perpendiculaire et maximale","Égale à qvB","Opposée à v"],0,"Le produit vectoriel de vecteurs parallèles est nul."]
    ]],
    ["phys-equilibrium","thermodynamique",[
      ["Pour un gaz parfait, la température absolue s’exprime en",["Kelvins","Degrés Celsius dans PV=nRT","Joules","Pascals"],0,"L’équation d’état utilise la température absolue."],
      ["À quantité de matière et température constantes, si V double, P",["Est divisée par deux","Double","Est inchangée","Est divisée par quatre"],0,"PV=nRT reste constant."],
      ["À volume et quantité de matière constants, si T double en kelvins, P",["Double","Est divisée par deux","Quadruple","Reste constante"],0,"P/T=nR/V est constant."],
      ["Deux moles de gaz parfait à 300 K ont un produit PV proche de",["5,0 kJ","2,5 kJ","600 J","5,0 MJ"],0,"nRT≈2×8,31×300=4986 J." ]
    ]]
  ];
  practice.forEach(([skill, chapterId, questions], groupIndex) => {
    const chapter = Object.values(window.SCIENCE_DATA).flatMap(s => s.chapters).find(c => c.id === chapterId);
    questions.forEach(([question, options, correct, explanation], index) => chapter.questions.push({
      id:"scientifique_entrainement_" + groupIndex + "_" + index, question,
      ...choices(options, correct, groupIndex + index), explanation, skills:[skill], difficulty:2
    }));
  });

  const extensions = [
    ["mathematiques","dl","Équivalents et erreur contrôlée",
      "Si f~g et h~k, le produit fh est équivalent à gk. Pour un quotient, les dénominateurs doivent être non nuls au voisinage considéré. Une différence peut provoquer une compensation. Utiliser alors un développement à un ordre suffisant. Pour obtenir une précision absolue ε avec Taylor–Lagrange, choisir n tel que M|x−a|^(n+1)/(n+1)!≤ε.",
      "Pour 0≤x≤0,1, 0≤exp(x)−1−x≤exp(0,1)x²/2. En particulier, l’erreur de l’approximation 1+x est inférieure à 0,0053 sur cet intervalle."],
    ["mathematiques","suites","Suites définies par une fonction",
      "Pour une suite récurrente, chercher un intervalle stable, puis établir la monotonie ou une contraction. Si |f(x)−f(y)|≤q|x−y| avec 0≤q<1 sur un intervalle stable contenant un point fixe ℓ, alors |uₙ−ℓ|≤qⁿ|u₀−ℓ|.",
      "Pour uₙ₊₁=√(2+uₙ), u₀∈[1,2], l’intervalle est stable et f′(x)≤1/(2√3)<1. Le point fixe positif est 2 et l’erreur décroît au moins géométriquement."],
    ["mathematiques","integration","Estimer une intégrale par encadrement",
      "Pour une fonction continue positive, une comparaison point par point donne une comparaison des intégrales. Pour les intégrales à paramètre, ne pas intervertir dérivation et intégration sans vérifier la régularité. Si f et sa dérivée en paramètre sont continues sur un rectangle compact, cette interversion est justifiée.",
      "I(a)=∫₀¹ 1/(1+ax) dx pour a≥0. Pour a>0, I(a)=ln(1+a)/a et I′(a)=−∫₀¹ x/(1+ax)² dx<0. La continuité en a=0 donne I(0)=1."],
    ["mathematiques","algebre_lineaire","Résolution avec un paramètre",
      "Un système AX=B est compatible si B appartient à l’image de A. Quand il est compatible, ses solutions sont X₀+ker A pour une solution particulière X₀. Une réduction de Gauss doit séparer les valeurs du paramètre qui annulent un pivot.",
      "Pour x+y=1 et x+ty=2, si t≠1 alors y=1/(t−1) et x=(t−2)/(t−1). Pour t=1, les équations sont contradictoires."],
    ["mathematiques","probabilites","Dépendance et variables conditionnelles",
      "Deux variables sont indépendantes si leur loi conjointe se factorise. Une covariance nulle ne suffit pas en général. La formule de variance totale est V(X)=E[V(X|U)]+V[E(X|U)] pour des variables de carré intégrable sur un univers fini.",
      "Une pièce est choisie avec probabilité égale parmi deux pièces de probabilités de succès 1/4 et 3/4. Pour trois lancers conditionnellement indépendants, la variance du nombre de succès est 9/16+9/16=9/8."],
    ["physique","circuits_avances","Harmoniques et filtrage",
      "La valeur efficace d’un signal périodique u de période T est √[(1/T)∫₀ᵀu²dt]. Pour une somme de sinusoïdes harmoniques distinctes, les termes croisés s’annulent sur une période commune. En régime linéaire permanent, chaque harmonique est multipliée par H(jω) à sa propre pulsation. Un étage chargé peut modifier la réponse d’un filtre.",
      "Pour u(t)=2+4 cos(ωt)+2 cos(2ωt), la valeur efficace vaut √(4+8+2)=√14. Un passe-bas atténue davantage la deuxième harmonique."],
    ["physique","circuits_avances","Intégration et dérivation par filtrage",
      "Un passe-bas RC se comporte comme un intégrateur pour ωRC≫1, car H≈1/(jωRC). Le passe-haut RC se comporte comme un dérivateur pour ωRC≪1, car H≈jωRC. Ces approximations se vérifient sur toutes les fréquences utiles du signal.",
      "Pour un passe-bas à ωRC=10, |H|≈0,0995 et la phase vaut environ −84,3°. L’approximation intégratrice donne 0,1 et −90°."],
    ["physique","dynamique","Oscillations au voisinage d’un équilibre",
      "Si une force dérive d’un potentiel Eₚ(x) et si Eₚ′(x₀)=0, un minimum strict avec Eₚ″(x₀)>0 donne, pour de petites oscillations, mξ″+Eₚ″(x₀)ξ≈0 avec ξ=x−x₀. La pulsation est √[Eₚ″(x₀)/m].",
      "Pour Eₚ(x)=ax²/2+bx⁴/4 avec a>0 et b≥0, l’équilibre x₀=0 est stable. À faible amplitude, ω≈√(a/m)."],
    ["physique","induction","Induction et conservation de l’énergie",
      "Pour une barre conductrice de longueur ℓ glissant à vitesse v sur deux rails dans un champ uniforme B perpendiculaire au plan, la f.é.m. a pour module Bℓv. Si le circuit a une résistance R et si l’auto-induction est négligeable, I=Bℓv/R. La force magnétique s’oppose au mouvement.",
      "La force résistante vaut B²ℓ²v/R. À vitesse constante, la puissance mécanique fournie Fv égale RI²=B²ℓ²v²/R."],
    ["physique","mesures","Lire des résidus et comparer un modèle",
      "Un résidu est rᵢ=yᵢ−(axᵢ+b). Des résidus de signe alternant ou présentant une courbure peuvent révéler un modèle inadapté. Les incertitudes sur les abscisses et les corrélations peuvent rendre le modèle des moindres carrés ordinaires insuffisant.",
      "Si les mesures sont (0,1), (1,2), (2,5), la droite des moindres carrés est y=2x+2/3. Les résidus sont 1/3, −2/3 et 1/3 : leur somme est nulle."],
    ["physique","quantique","Interprétation de la dispersion",
      "Pour une observable A, ΔA=√(⟨A²⟩−⟨A⟩²) mesure la dispersion des résultats sur des systèmes préparés de manière identique. Pour la position et la quantité de mouvement d’une même direction, ΔxΔpₓ≥ℏ/2. Cette relation ne suppose pas un défaut de l’instrument.",
      "Si Δx=1 nm, la borne vaut Δpₓ≥ℏ/(2 nm)≈5,3×10⁻²⁶ kg·m/s. Pour un électron non relativiste, diviser cette borne par sa masse donne environ 5,8×10⁴ m/s."]
  ];
  extensions.forEach(([subject, chapterId, title, theory, example]) => {
    const chapter = window.SCIENCE_DATA[subject].chapters.find(c => c.id === chapterId);
    chapter.theory += '<section class="course-complement"><h3>' + title + '</h3><p>' + theory +
      '</p><p><strong>Application guidée</strong> — ' + example + '</p></section>';
  });

  // La chimie et la sécurité de laboratoire restent consultables en option.
  window.ENAC_OPTIONAL_PHYSICS_CHAPTERS = ["chimie_transformations","chimie_aqueuse","securite_mesures"];
  window.ENAC_OPTIONAL_PHYSICS_CHAPTERS.forEach(id => {
    const chapter = window.SCIENCE_DATA.physique.chapters.find(c => c.id === id);
    chapter.theory = '<p><strong>Option</strong> — Ce chapitre reste accessible en révision libre et ne compte pas dans le parcours physique EPL/S ciblé.</p>' + chapter.theory;
    chapter.questions.forEach(question => { question.enrichment = true; });
  });
  const physics = window.ENAC_SYLLABUS.subjects.find(s => s.key === "physique");
  physics.sections.filter(s => ["phys-matter","phys-risk"].includes(s.id)).forEach(s => { s.optional = true; });
  // Ces domaines disposent désormais de cours et de plusieurs questions ciblées.
  ["phys-measures","phys-first-order","phys-oscillators","phys-filtering","phys-charged","phys-entropy","phys-quantum"].forEach(id => {
    const section = physics.sections.find(s => s.id === id);
    if (section) section.gap = false;
  });
  window.ENAC_SYLLABUS.sources[3] = {
    label:"Programme officiel MPSI, annexe 2 (physique-chimie)",
    url:"https://cache.media.education.gouv.fr/file/SPE1-MEN-MESRI-4-2-2021/64/8/spe779_annexe_1373648.pdf"
  };
})();
