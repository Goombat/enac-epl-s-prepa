const click = selector => ({ type: "click", selector });
const clickText = (selector, text, options = {}) => ({ type: "clickText", selector, text, ...options });

export const reviewFlows = [
  {
    id: "daily-revision",
    title: "Du tableau de bord à une réponse",
    description: "Parcours courant : ouvrir le plan, choisir un chapitre commun et répondre à un QCM.",
    steps: [
      {
        id: "dashboard",
        title: "Tableau de bord",
        description: "État initial avec un profil de démonstration vierge.",
        stateKey: "dashboard",
        checks: { baseline: "#page-dashboard.active", candidate: "#page-dashboard.active" }
      },
      {
        id: "daily-plan",
        title: "Plan du jour",
        description: "Vérifier l’accès au plan depuis la navigation.",
        stateKey: "daily-plan",
        actions: {
          baseline: [click('#sidebarNav [data-page="plan"]')],
          candidate: [click('#sidebarNav [data-page="plan"]')]
        },
        checks: { baseline: "#page-plan.active", candidate: "#page-plan.active" }
      },
      {
        id: "thermodynamics",
        title: "Ouvrir un chapitre commun",
        description: "Comparer Thermodynamique, présente dans les deux versions.",
        stateKey: "chapter:thermodynamics",
        actions: {
          baseline: [
            click('#sidebarNav [data-subject="physique"]'),
            clickText('#sidebarNav .sub-nav-item[data-subject="physique"]', "Thermodynamique")
          ],
          candidate: [
            click('#sidebarNav [data-subject="physique"]'),
            clickText('#sidebarNav .sub-nav-item[data-subject="physique"]', "Thermodynamique")
          ]
        },
        checks: { baseline: "#page-chapter.active h1", candidate: "#page-chapter.active h1" },
        checkText: { baseline: "Thermodynamique", candidate: "Thermodynamique" }
      },
      {
        id: "first-question",
        title: "Afficher un QCM",
        description: "Ouvrir l’onglet QCM et vérifier qu’une question est disponible.",
        stateKey: "chapter:qcm",
        actions: {
          baseline: [clickText(".chapter-tab", "QCM")],
          candidate: [clickText(".chapter-tab", "QCM")]
        },
        checks: { baseline: "#chapterContent .question-card", candidate: "#chapterContent .question-card" }
      },
      {
        id: "answer-question",
        title: "Valider une réponse de démonstration",
        description: "Sélectionner la première option et vérifier l’apparition de la correction. Le profil est isolé et fictif.",
        stateKey: "chapter:answer-feedback",
        actions: {
          baseline: [
            { type: "click", selector: "#chapterContent .answer-option", first: true },
            click("#chapterContent #validateBtn")
          ],
          candidate: [
            { type: "click", selector: "#chapterContent .answer-option", first: true },
            click("#chapterContent #validateBtn")
          ]
        },
        checks: { baseline: "#chapterContent .explanation-box", candidate: "#chapterContent .explanation-box" }
      }
    ]
  },
  {
    id: "new-chemistry",
    title: "Trouver un chapitre de chimie ajouté",
    description: "Le candidat ajoute des chapitres absents de la version de référence. Une absence vérifiée côté référence est un ajout, pas un échec du test.",
    steps: [
      {
        id: "physics-menu",
        title: "Ouvrir la matière Physique",
        description: "Déplier la liste des chapitres dans les deux versions.",
        stateKey: "physics-menu",
        actions: {
          baseline: [click('#sidebarNav [data-subject="physique"]')],
          candidate: [click('#sidebarNav [data-subject="physique"]')]
        },
        checks: {
          baseline: '#sidebarNav [data-subject="physique"].expanded',
          candidate: '#sidebarNav [data-subject="physique"].expanded'
        }
      },
      {
        id: "chemistry-chapter",
        title: "Transformations chimiques et cinétique",
        description: "Ce chapitre doit être absent de la référence et ouvrable dans le candidat.",
        actions: {
          baseline: [],
          candidate: [
            clickText('#sidebarNav .sub-nav-item[data-subject="physique"]', "Transformations chimiques et cinétique")
          ]
        },
        expectedAbsent: {
          baseline: {
            selector: '#sidebarNav .sub-nav-item[data-subject="physique"]',
            text: "Transformations chimiques et cinétique"
          }
        },
        checks: { candidate: "#page-chapter.active h1" },
        checkText: { candidate: "Transformations chimiques et cinétique" }
      },
      {
        id: "chemistry-qcm",
        title: "Vérifier les exercices du nouveau chapitre",
        description: "Confirmer que le nouveau chapitre contient une question exploitable.",
        actions: {
          candidate: [clickText(".chapter-tab", "QCM")]
        },
        expectedAbsent: {
          baseline: {
            selector: '#sidebarNav .sub-nav-item[data-subject="physique"]',
            text: "Transformations chimiques et cinétique"
          }
        },
        checks: { candidate: "#chapterContent .question-card" }
      }
    ]
  },
  {
    id: "mock-exam",
    title: "Préparer un examen blanc",
    description: "Ouvrir la configuration d’examen et sélectionner Physique sans démarrer le chronomètre.",
    steps: [
      {
        id: "exam-page",
        title: "Ouvrir les examens blancs",
        description: "Vérifier que l’écran de configuration s’affiche.",
        stateKey: "exam-setup",
        actions: {
          baseline: [click('#sidebarNav [data-page="exam"]')],
          candidate: [click('#sidebarNav [data-page="exam"]')]
        },
        checks: { baseline: "#page-exam.active .exam-setup", candidate: "#page-exam.active .exam-setup" }
      },
      {
        id: "select-physics",
        title: "Choisir Physique",
        description: "La sélection doit activer le bouton de démarrage ; le test ne lance pas l’examen.",
        stateKey: "exam:physics-selected",
        actions: {
          baseline: [clickText(".exam-subject-card", "Physique")],
          candidate: [clickText(".exam-subject-card", "Physique")]
        },
        checks: {
          baseline: "#page-exam.active #startExamBtn:not(:disabled)",
          candidate: "#page-exam.active #startExamBtn:not(:disabled)"
        }
      }
    ]
  }
];
