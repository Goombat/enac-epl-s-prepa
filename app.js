/* ================================================================
   ENAC EPL/S – Prépa Concours  —  Complete Application
   ================================================================ */
const App = (() => {
  "use strict";
  const APP_VERSION = '1.3.1';
  const REVIEW_MODE = new URLSearchParams(location.search).get('review') === '1';

  // ── Storage keys ──
  const SK = {
    progress: 'enac_progress',
    settings: 'enac_settings',
    exams:    'enac_exams',
    streak:   'enac_streak',
    flash:    'enac_flashcards',
    activity: 'enac_activity',
    session:  'enac_session_start',
    dailyPlan:'enac_daily_plan',
    generalReviews:'enac_general_reviews',
    cloud:    'enac_cloud_config'
  };
  const SYNCED_KEYS = [SK.progress, SK.settings, SK.exams, SK.streak, SK.flash, SK.activity, SK.dailyPlan, SK.generalReviews];

  // ── Helpers ──
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[char]);
  const localDateKey = (date = new Date()) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };
  const dateKeyOffset = (days, from = new Date()) => {
    const date = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    date.setDate(date.getDate() + days);
    return localDateKey(date);
  };
  const addDaysToDateKey = (dateKey, days) => {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey || '');
    if (!match) return localDateKey();
    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    date.setDate(date.getDate() + days);
    return localDateKey(date);
  };
  const daysUntil = dateKey => {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey || '');
    if (!match) return 0;
    const target = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.max(0, Math.ceil((target - today) / 86400000));
  };
  const ls = {
    get(k, d=null){ try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch{return d} },
    set(k, v){
      try {
        localStorage.setItem(k, JSON.stringify(v));
        if (!state.restoringCloud && Object.values(SYNCED_KEYS).includes(k)) {
          markLocalModified();
          scheduleCloudSync();
        }
      }
      catch(e) {
        state.storageWarning = "Le stockage local du navigateur est indisponible ou saturé : votre progression risque de ne pas être enregistrée.";
      }
    }
  };

  // ── State ──
  let state = {
    currentPage: 'dashboard',
    programSubject: 'all',
    programGapsOnly: false,
    programUnmasteredOnly: false,
    currentSubject: null,
    currentChapter: null,
    currentQuestionIdx: 0,
    currentTab: 'cours',
    difficultyFilter: 'all',
    questionFilter: 'all',
    examSubject: null,
    examQuestions: [],
    examAnswers: {},
    examSelectedQs: new Set(),
    examCurrentIdx: 0,
    examQuestionStart: 0,
    examDurations: {},
    examTimer: null,
    examTimeLeft: 0,
    examActive: false,
    flashcardIdx: 0,
    flashcardFlipped: false,
    flashcardSubject: 'all',
    flashcardOrder: null,
    flashcardMode: 'all',
    flashcardDueLimit: 0,
    flashcardDeferred: new Set(),
    flashcardDetailId: null,
    flashcardDetailRevealed: false,
    flashcardDetailEditing: false,
    flashcardDetailReturnPage: 'flash-history',
    flashcardSingleReview: false,
    flashcardEditError: '',
    plannedChapter: null,
    guidedSession: false,
    quickQuiz: false,
    sessionFinished: false,
    plannedCardsComplete: false,
    questionTiming: null,
    storageWarning: null,
    restoringCloud: false,
    cloudDirty: false,
    cloudTimer: null
  };

  // ── Aviation Quotes ──
  const QUOTES = [
    {text:"L'aviation est la preuve que, si on a la volonté, on a le moyen.", author:"Eddie Rickenbacker"},
    {text:"Le seul oiseau qui ose becqueter un aigle est le corbeau. Il s'assoit sur son dos et lui mord le cou. Mais l'aigle ne réplique pas. Il ouvre simplement ses ailes et vole plus haut.", author:"Anonyme"},
    {text:"Plus haut vous volez, plus le sol est beau.", author:"Antoine de Saint-Exupéry"},
    {text:"L'avion nous a dévoilé le vrai visage de la terre.", author:"Antoine de Saint-Exupéry"},
    {text:"La perfection est atteinte non quand il n'y a plus rien à ajouter, mais quand il n'y a plus rien à retirer.", author:"Antoine de Saint-Exupéry"},
    {text:"Voler, c'est tomber sans toucher le sol.", author:"Buzz Aldrin"},
    {text:"Le courage n'est pas l'absence de peur, mais la capacité de vaincre ce qui fait peur.", author:"Nelson Mandela"},
    {text:"Ce qui compte, ce n'est pas le nombre d'heures de vol, mais l'intensité de la passion.", author:"Anonyme"},
    {text:"L'important n'est pas de voler haut, mais de voler longtemps.", author:"Proverbe aéronautique"},
    {text:"Chaque décollage est facultatif, chaque atterrissage est obligatoire.", author:"Sagesse de pilote"},
  ];

  // ── Data helpers ──
  function getAllSubjects() {
    const subjects = [];
    if (window.SCIENCE_DATA) {
      if (SCIENCE_DATA.mathematiques) subjects.push({ key:'mathematiques', label:'Mathématiques', icon:'fa-square-root-variable', color:'blue', data: SCIENCE_DATA.mathematiques });
      if (SCIENCE_DATA.physique) subjects.push({ key:'physique', label:'Physique', icon:'fa-bolt', color:'orange', data: SCIENCE_DATA.physique });
    }
    if (window.ENGLISH_DATA) {
      subjects.push({ key:'anglais', label:'Anglais', icon:'fa-language', color:'red', data: ENGLISH_DATA });
    }
    return subjects;
  }

  function getSubject(key) {
    return getAllSubjects().find(s => s.key === key);
  }

  function getChapters(subjectKey) {
    const sub = getSubject(subjectKey);
    if (!sub) return [];
    const d = sub.data;
    if (d.chapters) return d.chapters;
    if (d.english && d.english.chapters) return d.english.chapters;
    if (d.sections) {
      // Flatten sections into chapters for English
      const chs = [];
      d.sections.forEach(sec => {
        if (sec.chapters) sec.chapters.forEach(ch => chs.push({...ch, sectionName: sec.name}));
        else chs.push(sec);
      });
      return chs;
    }
    return [];
  }

  function getQuestions(subjectKey, chapterId) {
    const chapters = getChapters(subjectKey);
    const ch = chapters.find(c => c.id === chapterId);
    return ch ? (ch.questions || []) : [];
  }

  function getCurrentTrainingQuestions() {
    const questions = getQuestions(state.currentSubject, state.currentChapter);
    if (!state.guidedSession && !state.quickQuiz) return questions;
    const chapter = getChapters(state.currentSubject).find(ch => ch.id === state.currentChapter);
    return chapter ? questions.filter(q => isProgramQuestion(state.currentSubject, chapter, q)) : [];
  }

  function isProgramChapter(subject, chapterId) {
    if (subject === 'physique' && window.ENAC_OPTIONAL_PHYSICS_CHAPTERS?.includes(chapterId)) return false;
    return (window.ENAC_SYLLABUS?.subjects || []).find(s => s.key === subject)?.sections
      .some(section => !section.optional && section.chapters.includes(chapterId)) || false;
  }

  function getTheory(subjectKey, chapterId) {
    const chapters = getChapters(subjectKey);
    const ch = chapters.find(c => c.id === chapterId);
    return ch ? (ch.theory || ch.cours || ch.content || '') : '';
  }

  function getChapterTitle(subjectKey, chapterId) {
    const chapters = getChapters(subjectKey);
    const ch = chapters.find(c => c.id === chapterId);
    return ch ? (ch.title || ch.name || chapterId) : chapterId;
  }

  function isEnglish(subjectKey) { return subjectKey === 'anglais'; }

  // ── Progress helpers ──
  function getProgress() { return ls.get(SK.progress, {}); }
  function setProgress(p) { ls.set(SK.progress, p); }
  function getSettings() { return ls.get(SK.settings, { name:'Élève', examDate:'', dailyMinutes:30, theme:'dark' }); }
  function setSettings(s) { ls.set(SK.settings, s); }
  function getExams() { return ls.get(SK.exams, []); }
  function setExams(e) { ls.set(SK.exams, e); }
  function getStreak() { return ls.get(SK.streak, { lastDate:'', count:0 }); }
  function setStreak(s) { ls.set(SK.streak, s); }
  function resolveFlashcardAlias(id, aliases) {
    const map = aliases || (typeof window !== 'undefined' ? window.ENAC_FLASHCARD_ID_ALIASES : null);
    if (!map) return id;
    let current = id;
    const seen = new Set();
    while (map[current] && !seen.has(current)) {
      seen.add(current);
      current = map[current];
    }
    return current;
  }

  function mergeFlashcardRecords(existing, incoming) {
    if (!existing) return { ...incoming };
    if (!incoming) return { ...existing };
    const existingEdit = existing.customCard;
    const incomingEdit = incoming.customCard;
    const editedItem = Date.parse(incomingEdit?.updatedAt || 0) > Date.parse(existingEdit?.updatedAt || 0)
      ? incomingEdit : existingEdit || incomingEdit;
    const histMap = new Map();
    const toHist = item => Array.isArray(item.reviewHistory)
      ? item.reviewHistory
      : (/^\d{4}-\d{2}-\d{2}$/.test(item.lastReviewedDate || '')
        ? [{ date: item.lastReviewedDate, rating: item.rating, dueDate: item.dueDate || '' }]
        : []);
    [...toHist(existing), ...toHist(incoming)].forEach(entry => {
      if (!entry || !entry.date) return;
      const key = `${entry.date}|${entry.rating ?? ''}|${entry.dueDate || ''}`;
      if (!histMap.has(key)) histMap.set(key, entry);
    });
    const reviewHistory = [...histMap.values()].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    const existingDate = existing.lastReviewedDate || '';
    const incomingDate = incoming.lastReviewedDate || '';
    let base;
    if (incomingDate > existingDate) {
      base = { ...incoming };
    } else if (incomingDate === existingDate) {
      base = {
        ...existing,
        repetitions: Math.max(Number(existing.repetitions) || 0, Number(incoming.repetitions) || 0),
        intervalDays: Math.max(Number(existing.intervalDays) || 0, Number(incoming.intervalDays) || 0),
        learned: Boolean(existing.learned || incoming.learned)
      };
    } else {
      base = { ...existing };
    }
    if (editedItem) base.customCard = editedItem;
    if (reviewHistory.length) base.reviewHistory = reviewHistory;
    return base;
  }

  function migrateFlashProgressAliases(raw, aliases) {
    const source = raw && typeof raw === 'object' ? raw : {};
    const map = aliases || (typeof window !== 'undefined' ? window.ENAC_FLASHCARD_ID_ALIASES : null);
    if (!map) return { data: source, changed: false };
    let changed = false;
    const out = {};
    Object.entries(source).forEach(([id, item]) => {
      const targetId = resolveFlashcardAlias(id, map);
      if (targetId !== id) changed = true;
      out[targetId] = out[targetId] ? mergeFlashcardRecords(out[targetId], item) : item;
    });
    return { data: out, changed };
  }

  function getFlashProgress() {
    const raw = ls.get(SK.flash, {});
    const migrated = migrateFlashProgressAliases(raw);
    if (migrated.changed) ls.set(SK.flash, migrated.data);
    return migrated.data;
  }
  function setFlashProgress(f) { ls.set(SK.flash, f); }
  function getActivity() { return ls.get(SK.activity, []); }
  function getGeneralReviews() { return ls.get(SK.generalReviews, []); }
  function setGeneralReviews(items) { ls.set(SK.generalReviews, items); }
  function addActivity(item) {
    const act = getActivity();
    act.unshift({ ...item, time: new Date().toISOString() });
    if (act.length > 50) act.length = 50;
    ls.set(SK.activity, act);
  }

  function updateStreak() {
    const streak = getStreak();
    const today = localDateKey();
    if (streak.lastDate === today) return;
    const yesterday = dateKeyOffset(-1);
    if (streak.lastDate === yesterday) {
      streak.count++;
    } else if (streak.lastDate !== today) {
      streak.count = 1;
    }
    streak.lastDate = today;
    setStreak(streak);
  }

  function getSubjectStats(subjectKey) {
    const progress = getProgress();
    const chapters = getChapters(subjectKey);
    let total = 0, answered = 0, correct = 0;
    chapters.forEach(ch => {
      const qs = ch.questions || [];
      qs.forEach(q => {
        total++;
        const qid = `${subjectKey}_${ch.id}_${q.id}`;
        if (progress[qid]?.answered) {
          answered++;
          if (progress[qid].correct) correct++;
        }
      });
    });
    const coveragePct = total ? Math.round(answered / total * 100) : 0;
    const accuracyPct = answered ? Math.round(correct / answered * 100) : 0;
    const masteredChapters = chapters.filter(chapter => getChapterStats(subjectKey, chapter.id).mastered).length;
    return {
      total, answered, correct,
      pct: total ? Math.round(correct / total * 100) : 0,
      coveragePct, accuracyPct, masteredChapters, totalChapters: chapters.length,
      masteryPct: chapters.length ? Math.round(masteredChapters / chapters.length * 100) : 0
    };
  }

  function getChapterStats(subjectKey, chapterId) {
    const progress = getProgress();
    const qs = getQuestions(subjectKey, chapterId);
    let total = qs.length, answered = 0, correct = 0;
    qs.forEach(q => {
      const qid = `${subjectKey}_${chapterId}_${q.id}`;
      if (progress[qid]?.answered) { answered++; if (progress[qid].correct) correct++; }
    });
    const coveragePct = total ? Math.round(answered / total * 100) : 0;
    const accuracyPct = answered ? Math.round(correct / answered * 100) : 0;
    const minAnswers = Math.min(5, total);
    return {
      total, answered, correct,
      pct: total ? Math.round(correct / total * 100) : 0,
      coveragePct, accuracyPct,
      mastered: total > 0 && answered >= minAnswers && coveragePct >= 80 && accuracyPct >= 80
    };
  }

  function isProgramQuestion(subject, chapter, question) {
    if (subject !== 'physique') return true;
    if (window.ENAC_OPTIONAL_PHYSICS_CHAPTERS?.includes(chapter.id) || question.enrichment) return false;
    const optionalSkills = new Set((window.ENAC_SYLLABUS?.subjects || [])
      .find(s => s.key === subject)?.sections.filter(s => s.optional).map(s => s.id) || []);
    return !question.skills?.length || !question.skills.every(id => optionalSkills.has(id));
  }

  function getSkillEvidence(section, subject) {
    const progress = getProgress();
    const evidence = [];
    section.chapters.forEach(chapter => (chapter.questions || []).forEach(question => {
      if (!isProgramQuestion(subject, chapter, question) || !question.skills?.includes(section.id)) return;
      const item = progress[`${subject}_${chapter.id}_${question.id}`];
      if (!item?.answered || item.excludedFromProgram) return;
      const attempts = item.attempts?.length ? item.attempts : [{correct:item.correct, lastAttempt:item.lastAttempt}];
      const valid = attempts.filter(a => a.lastAttempt && !Number.isNaN(Date.parse(a.lastAttempt)));
      // Une question répétée ne compte qu'une fois pour la couverture.
      evidence.push({id:question.id, correct:item.correct, dates:valid.map(a => localDateKey(new Date(a.lastAttempt)))});
    }));
    const dates = new Set(evidence.map(item => item.dates[0]).filter(Boolean));
    const correct = evidence.filter(item => item.correct).length;
    return {count:evidence.length, correct, days:dates.size,
      mastered:!section.gap && evidence.length >= 5 && correct / evidence.length >= .8 && dates.size >= 2};
  }

  function getProgramItems() {
    const syllabus = window.ENAC_SYLLABUS;
    if (!syllabus) return [];
    const progress = getProgress();
    return syllabus.subjects.flatMap(subject => subject.sections.filter(section => !section.optional).map(section => {
      const chapters = section.chapters.filter(id => !(subject.key === 'physique' && window.ENAC_OPTIONAL_PHYSICS_CHAPTERS?.includes(id))).map(id => getChapters(subject.key).find(ch => ch.id === id)).filter(Boolean);
      const questions = chapters.flatMap(ch => (ch.questions || []).map(q => ({chapter:ch, question:q})))
        .filter(({chapter, question}) => isProgramQuestion(subject.key, chapter, question))
        .filter(({chapter, question}) => !progress[`${subject.key}_${chapter.id}_${question.id}`]?.excludedFromProgram);
      const attempted = questions.map(({chapter, question}) => progress[`${subject.key}_${chapter.id}_${question.id}`]).filter(item => item?.answered);
      const correct = attempted.filter(item => item.correct).length;
      const dates = [...new Set(attempted.map(item => localDateKey(new Date(item.lastAttempt || item.firstAttempt || Date.now()))))].sort();
      // Report what is actually present even when the official section is only
      // partially covered. The separate `gap` flag prevents partial material
      // from counting as validated mastery.
      const coverage = chapters.length > 0 && chapters.some(ch => !!getTheory(subject.key, ch.id).trim());
      const qcmCoverage = questions.length > 0;
      const accuracy = attempted.length ? Math.round(correct / attempted.length * 100) : 0;
      const skillEvidence = getSkillEvidence({...section, chapters}, subject.key);
      const mastery = skillEvidence.mastered;
      return {...section, subject:subject.key, subjectLabel:subject.label, chaptersFound:chapters.length,
        chapters, questionCount:questions.length, attempted:attempted.length, correct, accuracy,
        courseCovered:coverage, qcmCovered:qcmCoverage, mastered:mastery, dates, skillEvidence};
    }));
  }

  function getProgramSummary() {
    const items = getProgramItems();
    const covered = items.filter(item => item.courseCovered).length;
    const practiced = items.filter(item => item.qcmCovered).length;
    const mastered = items.filter(item => item.mastered).length;
    return {items, total:items.length, covered, practiced, mastered,
      coveragePct:items.length ? Math.round(covered / items.length * 100) : 0,
      practicePct:items.length ? Math.round(practiced / items.length * 100) : 0,
      masteryPct:items.length ? Math.round(mastered / items.length * 100) : 0};
  }

  function getMandatoryQuestionStats() {
    const progress = getProgress();
    const chapters = new Map();
    getProgramItems().forEach(item => item.chapters.forEach(chapter => chapters.set(`${item.subject}_${chapter.id}`, {subject:item.subject, chapter})));
    let total = 0, answered = 0, correct = 0;
    chapters.forEach(({subject, chapter}) => (chapter.questions || []).filter(question => isProgramQuestion(subject, chapter, question)).forEach(question => {
      total++;
      const state = progress[`${subject}_${chapter.id}_${question.id}`];
      if (state?.answered) { answered++; if (state.correct) correct++; }
    }));
    return {total, answered, correct, pct:total ? Math.round(correct / total * 100) : 0};
  }

  function getOverallStats() {
    const subjects = getAllSubjects();
    let total = 0, answered = 0, correct = 0, masteredChapters = 0, totalChapters = 0;
    subjects.forEach(s => {
      const st = getSubjectStats(s.key);
      total += st.total;
      answered += st.answered;
      correct += st.correct;
      masteredChapters += st.masteredChapters;
      totalChapters += st.totalChapters;
    });
    const coveragePct = total ? Math.round(answered / total * 100) : 0;
    const accuracyPct = answered ? Math.round(correct / answered * 100) : 0;
    return {
      total, answered, correct,
      pct: total ? Math.round(correct / total * 100) : 0,
      coveragePct, accuracyPct, masteredChapters, totalChapters,
      masteryPct: totalChapters ? Math.round(masteredChapters / totalChapters * 100) : 0
    };
  }

  function getProgressForecast(examDate) {
    const overall = getMandatoryQuestionStats();
    const today = localDateKey();
    const startDate = dateKeyOffset(-13);
    const firstAnsweredByDate = new Map();
    const progress = getProgress();

    Object.values(progress).forEach(item => {
      if (!item || typeof item !== 'object') return;
      const dates = (Array.isArray(item.attempts) ? item.attempts : [])
        .map(attempt => attempt?.lastAttempt)
        .concat(item.firstAttempt || [], item.lastAttempt || [])
        .filter(value => typeof value === 'string' && !Number.isNaN(Date.parse(value)))
        .sort((a, b) => Date.parse(a) - Date.parse(b));
      if (!dates.length) return;
      const firstDate = localDateKey(new Date(dates[0]));
      if (firstDate < startDate || firstDate > today) return;
      firstAnsweredByDate.set(firstDate, (firstAnsweredByDate.get(firstDate) || 0) + 1);
    });

    const observedDates = [...firstAnsweredByDate.keys()].sort();
    const observedSpan = observedDates.length
      ? Math.round((new Date(`${today}T12:00:00`) - new Date(`${observedDates[0]}T12:00:00`)) / 86400000) + 1
      : 0;
    const observedDays = observedDates.length ? Math.min(14, Math.max(1, observedSpan)) : 0;
    const newQuestions = [...firstAnsweredByDate.values()].reduce((sum, count) => sum + count, 0);
    const pace = observedDays ? newQuestions / observedDays : 0;
    const hasTargetDate = /^\d{4}-\d{2}-\d{2}$/.test(examDate || '');
    const deadlinePassed = hasTargetDate && examDate < today;
    const daysLeft = hasTargetDate ? (deadlinePassed ? 0 : Math.max(1, daysUntil(examDate))) : null;
    const remaining = Math.max(0, overall.total - overall.answered);
    // Round up: the daily target is a minimum whole number of new questions.
    const requiredPace = daysLeft > 0 ? Math.ceil(remaining / daysLeft) : remaining ? null : 0;
    const projectedAnswered = daysLeft === null ? overall.answered : Math.min(overall.total, overall.answered + pace * daysLeft);
    const projectedPct = overall.total ? Math.round(projectedAnswered / overall.total * 100) : 0;

    let status = 'no-date';
    if (!overall.total) status = 'empty';
    else if (overall.answered >= overall.total) status = 'complete';
    else if (deadlinePassed) status = 'deadline';
    else if (daysLeft !== null && observedDates.length > 0 && observedDates.length < 3) status = 'short-data';
    else if (observedDays > 0 && daysLeft !== null) status = pace >= requiredPace ? 'on-track' : 'off-track';
    else if (daysLeft !== null) status = 'no-data';

    return {
      total: overall.total,
      answered: overall.answered,
      correct: overall.correct,
      accuracy: overall.answered ? Math.round(overall.correct / overall.answered * 100) : 0,
      coveragePct: overall.total ? Math.round(overall.answered / overall.total * 100) : 0,
      projectedPct,
      daysLeft,
      deadlineToday: hasTargetDate && examDate === today,
      remaining,
      pace,
      requiredPace,
      activeDays: observedDates.length,
      status
    };
  }

  function renderGoalForecast(forecast) {
    const statusLabels = {
      'on-track': 'Dans le rythme',
      'off-track': 'À accélérer',
      'no-date': 'Date à définir',
      'no-data': 'Rythme à mesurer',
      'short-data': 'Tendance courte',
      'deadline': 'Date cible atteinte',
      'complete': 'Banque parcourue',
      'empty': 'Aucune question'
    };
    let note = '';
    if (forecast.status === 'on-track') {
      note = `Objectif minimum : ${forecast.requiredPace} nouvelle(s) question(s) par jour pour parcourir les QCM associés au programme avant le concours.`;
    } else if (forecast.status === 'off-track') {
      note = `Pour parcourir les QCM associés au programme avant la date cible, vise au minimum ${forecast.requiredPace} nouvelles questions par jour, contre ${forecast.pace.toFixed(1)} actuellement.`;
    } else if (forecast.status === 'short-data') {
      note = `Projection provisoire : elle repose sur ${forecast.activeDays} journée(s) active(s). Révise encore quelques jours pour confirmer la tendance.`;
    } else if (forecast.status === 'no-date') {
      note = 'Ajoute la date du concours dans Paramètres pour comparer ton rythme au temps restant.';
    } else if (forecast.status === 'no-data') {
      note = 'Réponds à des questions sur plusieurs jours pour établir une tendance fiable.';
    } else if (forecast.status === 'deadline') {
      note = 'La date cible est passée. Cette vue indique les questions de la banque qui restent à traiter.';
    } else if (forecast.status === 'complete') {
      note = 'Tous les QCM actuellement associés au programme ont été traités. Continue à revoir les erreurs et à consolider tes acquis.';
    } else {
      note = 'La banque ne contient actuellement aucune question à projeter.';
    }
    const className = forecast.status === 'on-track' ? 'on-track' : forecast.status === 'off-track' ? 'off-track' : 'no-data';
    const projectedWidth = Math.max(forecast.coveragePct, forecast.projectedPct);
    const paceLabel = forecast.activeDays ? `${forecast.pace.toFixed(1)} / jour` : 'En attente';
    const neededLabel = forecast.requiredPace === null ? '—' : `${forecast.requiredPace} / jour`;
    const deadlineLabel = forecast.daysLeft === null ? 'Date non définie' : forecast.deadlineToday ? 'Aujourd’hui' : forecast.daysLeft === 0 ? 'Date passée' : `${forecast.daysLeft} j`;
    return `<section class="glass-card goal-forecast no-hover" aria-label="Projection de progression">
      <div class="goal-forecast-head">
        <div><h3 class="goal-forecast-title"><i class="fas fa-bullseye" style="color:var(--accent);margin-right:7px"></i>Objectif avant le concours</h3>
        <p class="goal-forecast-subtitle">QCM des chapitres rattachés au programme · ${forecast.remaining} restante(s)</p></div>
        <span class="goal-status ${className}">${statusLabels[forecast.status]}</span>
      </div>
      <div class="goal-forecast-track" role="img" aria-label="Couverture actuelle ${forecast.coveragePct} %, projection ${forecast.projectedPct} %">
        <div class="goal-forecast-projected" style="width:${projectedWidth}%"></div>
        <div class="goal-forecast-current" style="width:${forecast.coveragePct}%"></div>
      </div>
      <div class="goal-forecast-labels"><span>Maintenant · ${forecast.coveragePct}% parcouru</span><span>Projection · ${forecast.projectedPct}%</span></div>
      <div class="goal-forecast-stats">
        <div class="goal-forecast-stat"><strong>${paceLabel}</strong><span>Nouvelles questions par jour · fenêtre récente</span></div>
        <div class="goal-forecast-stat"><strong>${neededLabel}</strong><span>Minimum quotidien pour atteindre 100 %</span></div>
        <div class="goal-forecast-stat"><strong>${deadlineLabel}</strong><span>Avant la date cible</span></div>
        <div class="goal-forecast-stat"><strong>${forecast.accuracy}%</strong><span>Réussite sur les questions déjà traitées</span></div>
      </div>
      <p class="goal-forecast-note">${note} Projection indicative fondée sur le rythme de premières réponses des 14 derniers jours ; elle ne prédit pas la réussite au concours et ne mesure pas à elle seule la maîtrise.</p>
    </section>`;
  }

  function openProgram(subject = 'all', gapsOnly = false, unmasteredOnly = false) {
    if (state.examActive) {
      confirmLeaveExam(() => openProgram(subject, gapsOnly, unmasteredOnly));
      return;
    }
    navigateTo('program');
    if (state.currentPage !== 'program') return;
    state.programSubject = subject;
    state.programGapsOnly = gapsOnly;
    state.programUnmasteredOnly = unmasteredOnly;
    renderProgram();
  }

  function renderProgram() {
    const page = $('#page-program');
    const summary = getProgramSummary();
    const sources = window.ENAC_SYLLABUS?.sources || [];
    const sourceLinks = sources.map(source => `<a href="${escapeHTML(source.url)}" target="_blank" rel="noopener">${escapeHTML(source.label)} ↗</a>`).join(' · ');
    const subjects = window.ENAC_SYLLABUS?.subjects || [];
    const subjectSections = subjects.filter(subject => state.programSubject === 'all' || subject.key === state.programSubject).map(subject => {
      const items = summary.items.filter(item => item.subject === subject.key);
      const mastered = items.filter(item => item.mastered).length;
      return `<section class="glass-card no-hover" style="padding:20px;margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center">
          <h2 style="font-size:19px">${escapeHTML(subject.label)}</h2>
      <span style="color:var(--text-muted);font-size:13px">Maîtrise validée ${mastered}/${items.length}</span>
        </div>
        ${items.filter(item => (!state.programGapsOnly || !item.courseCovered || item.gap) && (!state.programUnmasteredOnly || !item.mastered)).map(item => {
          const status = item.mastered ? ['Maîtrise validée','var(--success)'] : item.attempted ? [`En entraînement · ${item.accuracy}% de réussite`,'var(--warning)'] : ['À travailler','var(--text-muted)'];
          const actions = item.chapters.map(ch => `<button class="qcm-filter-btn" onclick="App.openChapter('${subject.key}','${ch.id}')">Ouvrir ${escapeHTML(ch.name || ch.title || ch.id)}</button>`).join(' ');
          return `<article style="padding:14px 0;border-top:1px solid var(--border-light)">
            <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><strong>${escapeHTML(item.title)}</strong><span style="color:${status[1]};font-size:13px;font-weight:600">${status[0]}</span></div>
            <ul style="margin:8px 0 8px 20px;color:var(--text-muted);font-size:13px">${item.items.map(text => `<li>${escapeHTML(text)}</li>`).join('')}</ul>
            <p style="font-size:12px;color:var(--text-dim);margin-bottom:9px">${item.skillEvidence.count} questions traitées · ${item.skillEvidence.days} jour(s) de travail. Validation à partir de 5 questions distinctes, 80 % de réussite et 2 jours.</p>
            ${actions}
          </article>`;
        }).join('') || '<p class="search-empty">Aucun domaine ne correspond à ce filtre.</p>'}
      </section>`;
    }).join('');
    page.innerHTML = `<div class="dashboard-header"><h1><i class="fas fa-list-check" style="color:var(--accent)"></i> Programme EPL/S</h1><p>Le périmètre officiel sert de référence. Une notion parcourue ou une bonne réponse isolée ne vaut pas maîtrise.</p></div>
      <div class="dashboard-grid" style="margin-bottom:16px">
        <div class="glass-card stat-card"><div class="stat-icon green"><i class="fas fa-award"></i></div><div class="stat-info"><h3>${summary.masteryPct}%</h3><p>Maîtrise validée</p></div></div>
      </div>
      <div class="glass-card no-hover" style="padding:18px;margin-bottom:18px"><strong>Références officielles</strong><p style="margin-top:8px;line-height:1.9">${sourceLinks}</p></div>
      <div class="program-filters" aria-label="Filtres du programme">
        <button class="qcm-filter-btn ${state.programSubject === 'all' && !state.programGapsOnly && !state.programUnmasteredOnly ? 'active' : ''}" onclick="App.openProgram()">Tout le programme</button>
        ${subjects.map(sub => `<button class="qcm-filter-btn ${state.programSubject === sub.key && !state.programGapsOnly && !state.programUnmasteredOnly ? 'active' : ''}" onclick="App.openProgram('${sub.key}')">${escapeHTML(sub.label)}</button>`).join('')}
        <button class="qcm-filter-btn ${state.programUnmasteredOnly ? 'active' : ''}" onclick="App.openProgram('all',false,true)">À consolider</button>
      </div>
      ${subjectSections}`;
  }

  function getDailyPlan() {
    const settings = getSettings();
    const automatic = settings.planningMode !== 'manual';
    const minutes = Math.max(5, Math.min(480, Number(settings.dailyMinutes) || 30));
    const today = localDateKey();
    let plan = ls.get(SK.dailyPlan, {});
    const examRevision = getExams().map(exam => exam.date || '').join('|');
    const savedFocuses = plan?.focuses || (plan?.focus ? [plan.focus] : []);
    const invalidFocus = savedFocuses.some(focus => !isProgramChapter(focus.subject, focus.id));
    if (!plan || plan.date !== today || plan.dailyMinutes !== minutes || plan.examDate !== settings.examDate || plan.examRevision !== examRevision || plan.programRevision !== 'workload-110-v1' || plan.automatic !== automatic || invalidFocus) {
      const byChapter = new Map();
      const progress = getProgress();
      const recentExams = getExams().slice(-5);
      const flashcards = getAllFlashcards();
      const flashProgress = getFlashProgress();
      getProgramItems().forEach(item => item.chapters.forEach(chapter => {
        const key = `${item.subject}_${chapter.id}`;
        if (byChapter.has(key)) return;
        const qs = (chapter.questions || []).filter(q => isProgramQuestion(item.subject, chapter, q));
        const answered = qs.filter(q => progress[`${item.subject}_${chapter.id}_${q.id}`]?.answered);
        const correct = answered.filter(q => progress[`${item.subject}_${chapter.id}_${q.id}`]?.correct).length;
        const stats = { total: qs.length, answered: answered.length, correct, pct: qs.length ? Math.round(correct / qs.length * 100) : 0 };
        const recurrentErrors = qs.filter(q => {
          const attempts = progress[`${item.subject}_${chapter.id}_${q.id}`]?.attempts || [];
          return attempts.slice(-3).filter(attempt => !attempt.correct).length >= 2;
        }).length;
        const chapterDueCount = flashcards.filter(card => card.subject === item.subject && card.id.includes(`_${chapter.id}_`) && flashProgress[card.id]?.dueDate && flashProgress[card.id].dueDate <= today && flashProgress[card.id].lastReviewedDate !== today).length;
        const examResults = recentExams.filter(exam => exam.subjectKey === item.subject)
          .flatMap(exam => exam.chapterResults || []).filter(result => result.chapterId === chapter.id && result.graded > 0);
        const examGraded = examResults.reduce((sum, result) => sum + result.graded, 0);
        const examCorrect = examResults.reduce((sum, result) => sum + result.correct, 0);
        const examWeakness = examGraded ? 1 - examCorrect / examGraded : 0;
        const coverage = stats.total ? stats.answered / stats.total : 0;
        const accuracy = stats.answered ? stats.correct / stats.answered : 0;
        const reasons = [];
        if (recurrentErrors) reasons.push(`${recurrentErrors} erreur(s) récurrente(s)`);
        if (chapterDueCount) reasons.push(`${chapterDueCount} flash card(s) à revoir`);
        if (examGraded && examWeakness > .2) reasons.push(`Examen blanc : ${Math.round(100 * examCorrect / examGraded)} % de réussite`);
        if (!stats.answered) reasons.push('notion encore peu explorée');
        else if (accuracy < .8) reasons.push(`réussite actuelle de ${stats.pct}%`);
        byChapter.set(key, {subject:item.subject, subjectLabel:item.subjectLabel, id:chapter.id,
          title:chapter.name || chapter.title || chapter.id, total:stats.total, answered:stats.answered,
          pct:stats.pct, priority:(1-coverage)*.30+(1-accuracy)*.35+Math.min(.25,recurrentErrors*.08)+Math.min(.12,chapterDueCount*.025)+examWeakness*.25, reasons});
      }));
      const candidates = [...byChapter.values()];
      candidates.sort((a, b) => b.priority - a.priority || a.title.localeCompare(b.title, 'fr'));
      const keepToday = !invalidFocus && plan?.date === today && plan?.examDate === settings.examDate && plan.programRevision === 'workload-110-v1' && plan.automatic === automatic;
      const remainingChapters = candidates.filter(item => item.answered < Math.min(5, item.total) || item.pct < 80).length;
      const daysLeft = settings.examDate ? Math.max(1, daysUntil(settings.examDate)) : Infinity;
      const chaptersPerDay = settings.examDate ? Math.max(1, Math.ceil(remainingChapters / daysLeft)) : 1;
      const focusCount = Math.min(minutes >= 60 ? 3 : minutes >= 30 ? 2 : 1, chaptersPerDay, Math.max(1, candidates.length));
      let selectedFocuses = keepToday && plan.examRevision === examRevision && Array.isArray(plan.focuses)
        ? plan.focuses
        : keepToday && plan.examRevision === examRevision && plan.focus
          ? [plan.focus]
          : candidates.slice(0, focusCount).map(item => ({
              subject: item.subject, id: item.id,
              attempts: keepToday ? (plan.focuses || []).find(focus => focus.subject === item.subject && focus.id === item.id)?.attempts || 0 : 0,
              reason: item.reasons.join(' · ') || 'Réactivation planifiée du programme'
            }));
      const goalDate = settings.examDate || (!plan?.examDate && plan?.goalDate) || addDaysToDateKey(today, 90);
      let workload = null;
      if (automatic) {
        const chapters = candidates.map(item => {
          const chapter = getChapters(item.subject).find(ch => ch.id === item.id);
          const questions = (chapter?.questions || []).filter(q => isProgramQuestion(item.subject, chapter, q))
            .map(q => progress[`${item.subject}_${item.id}_${q.id}`])
            .filter(p => !p?.excludedFromProgram);
          return { ...item, questions:questions.map(p => ({
            answered:Boolean(p?.answered || p?.attempts?.length),
            attempts:Math.max(p?.answered ? 1 : 0, p?.attempts?.length || 0)
          })) };
        });
        workload = StudyWorkload.allocate(chapters, Math.max(1, daysUntil(goalDate) + 1));
        if (!keepToday || !Array.isArray(plan.focuses)) selectedFocuses = workload.focuses;
      }
      plan = {
        date: today,
        dailyMinutes: minutes,
        examDate: settings.examDate || '',
        examRevision,
        programRevision:'workload-110-v1',
        automatic, goalDate, workload,
        focuses: selectedFocuses,
        focus: selectedFocuses[0] || null,
        focusAttempts: keepToday ? (Number(plan.focusAttempts) || 0) : 0,
        remainingChapters,
        chaptersPerDay,
        reviewIds: []
      };

      const cards = getAllFlashcards();
      const mandatoryChapterKeys = new Set(getProgramItems().flatMap(item => item.chapters.map(chapter => `${item.subject}_${chapter.id}`)));
      const standaloneProgramCardIds = new Set((window.ENAC_SYLLABUS?.subjects || []).flatMap(subject =>
        (subject.sections || []).filter(section => !section.optional).flatMap(section => [
          ...(section.reviewCards || []).map(card => `flash_${subject.key}_${section.id}_${card.id}`),
          ...(window.ENAC_EXTRA_GAP_CARDS?.[section.id] || []).map(card => `flash_${subject.key}_${section.id}_extra_${card.id}`)
        ])));
      const allDueCards = cards.filter(card => {
        const item = flashProgress[card.id];
        return item && (standaloneProgramCardIds.has(card.id) || [...mandatoryChapterKeys].some(key => card.id.startsWith(`flash_${key}_`))) && isFlashcardDue(item, today);
      }).sort((a, b) => flashcardDueDate(flashProgress[a.id]).localeCompare(flashcardDueDate(flashProgress[b.id])));
      const reviewLimit = automatic ? allDueCards.length : Math.max(3, Math.floor(minutes / 3));
      const selectedReviews = allDueCards.slice(0, reviewLimit);
      const selectedDueCount = selectedReviews.length;
      const newCardLimit = automatic
        ? Math.ceil((workload?.target || 0) / 2)
        : Math.max(0, Math.min(5, Math.floor(minutes / 4) - selectedReviews.length));
      if (newCardLimit && plan.focus) {
        const focusNewCards = cards.filter(card => card.subject === plan.focus.subject && card.id.includes(`_${plan.focus.id}_`) && !flashProgress[card.id]);
        selectedReviews.push(...focusNewCards.slice(0, newCardLimit));
      }
      if (newCardLimit && selectedReviews.length < selectedDueCount + newCardLimit) {
        const plannedIds = new Set(selectedReviews.map(card => card.id));
        const supplementalNewCards = cards.filter(card => standaloneProgramCardIds.has(card.id) && !flashProgress[card.id] && !plannedIds.has(card.id));
        selectedReviews.push(...supplementalNewCards.slice(0, selectedDueCount + newCardLimit - selectedReviews.length));
      }
      plan.reviewIds = selectedReviews.map(card => card.id);
      ls.set(SK.dailyPlan, plan);
    }

    const cardById = new Map(getAllFlashcards().map(card => [card.id, card]));
    const flashProgress = getFlashProgress();
    const reviewQueue = (plan.reviewIds || []).map(id => cardById.get(id))
      .filter(card => card && (!flashProgress[card.id] || isFlashcardDue(flashProgress[card.id], today)));
    const focusCount = Math.max(1, (plan.focuses || []).length);
    const questionBudget = Math.max(focusCount, Math.floor((minutes - Math.min((plan.reviewIds || []).length, Math.floor(minutes / 3))) / 2));
    const focusTarget = Math.max(1, Math.min(5, Math.floor(questionBudget / focusCount)));
    const focuses = (plan.focuses || (plan.focus ? [plan.focus] : [])).map(item => {
      const chapter = getChapters(item.subject).find(candidate => candidate.id === item.id);
      if (!chapter) return null;
      const total = (chapter.questions || []).filter(q => isProgramQuestion(item.subject, chapter, q)).length;
      return {
        ...item,
        title: chapter.title || chapter.name || chapter.id,
        subjectLabel: getSubject(item.subject)?.label || item.subject,
        reason: item.reason || 'Réactivation planifiée du programme',
        total,
        target: automatic ? Number(item.target) || 0 : Math.min(focusTarget, total),
        done: Math.min(automatic ? Number(item.target) || 0 : focusTarget, Number(item.attempts) || (item === plan.focus ? Number(plan.focusAttempts) || 0 : 0))
      };
    }).filter(Boolean);
    const focus = focuses[0] || null;

    return {
      ...plan,
      dailyMinutes: automatic ? reviewQueue.length + focuses.reduce((sum, f) => sum + 12 + 3 * f.target, 0) : minutes,
      reviewQueue,
      focuses,
      focus,
      focusTarget: focus?.target || 0,
      focusDone: focus?.done || 0,
      remainingChapters: Number(plan.remainingChapters) || 0,
      chaptersPerDay: Number(plan.chaptersPerDay) || 1
    };
  }

  function recordPlanAnswer(subject, chapterId) {
    const today = localDateKey();
    const plan = ls.get(SK.dailyPlan, {});
    if (plan.date !== today) return;
    const focus = (plan.focuses || []).find(item => item.subject === subject && item.id === chapterId);
    if (!focus) return;
    focus.attempts = (Number(focus.attempts) || 0) + 1;
    plan.focus = plan.focuses[0] || null;
    plan.focusAttempts = Number(plan.focus?.attempts) || 0;
    ls.set(SK.dailyPlan, plan);
  }

  // ── Render Math ──
  function renderMath(el) {
    if (typeof renderMathInElement === 'function') {
      try {
        renderMathInElement(el || document.body, {
          delimiters: [
            {left: '\\(', right: '\\)', display: false},
            {left: '\\[', right: '\\]', display: true},
            {left: '$$', right: '$$', display: true}
          ],
          throwOnError: false
        });
      } catch(e) { /* silently fail */ }
    }
  }

  // ── Sidebar ──
  function buildSidebar() {
    const nav = $('#sidebarNav');
    const openGroups = new Set([...nav.querySelectorAll('.nav-group[open]')].map(group => group.dataset.navGroup));
    const openSubjects = new Set([...nav.querySelectorAll('.nav-item.expanded')].map(button => button.dataset.subject));
    const search = $('#chapterSearch')?.value || '';
    const subjects = getAllSubjects();
    const links = (page, icon, label) => `<button class="nav-item" data-page="${page}" onclick="App.navigateTo('${page}')"><i class="fas ${icon}" aria-hidden="true"></i> ${label}</button>`;
    const group = (key, title, body) => `<details class="nav-group" data-nav-group="${key}"><summary>${title}</summary><div class="nav-section">${body}</div></details>`;
    const chapterLists = subjects.map(sub => `<div class="nav-subject">
      <button class="nav-item" data-subject="${sub.key}" aria-expanded="false" onclick="App.toggleSubject('${sub.key}')"><i class="fas ${sub.icon}" aria-hidden="true"></i> ${escapeHTML(sub.label)} <i class="fas fa-chevron-right chevron" aria-hidden="true"></i></button>
      <div class="sub-nav" id="subnav-${sub.key}">${getChapters(sub.key).map(ch => {
        const st = getChapterStats(sub.key, ch.id);
        const cls = st.mastered ? 'done' : st.answered ? 'started' : '';
        return `<button class="sub-nav-item" data-chapter="${ch.id}" data-subject="${sub.key}" onclick="App.openChapter('${sub.key}','${ch.id}')"><span class="ch-progress ${cls}"></span>${escapeHTML(ch.title || ch.name || ch.id)}</button>`;
      }).join('')}</div></div>`).join('');
    nav.innerHTML = `
      <div class="nav-section">${links('dashboard', 'fa-house', 'Accueil')}</div>
      <div class="chapter-search"><label for="chapterSearch">Rechercher dans les cours</label><input id="chapterSearch" type="search" placeholder="Titre ou notion…" oninput="App.filterChapters(this.value)" autocomplete="off"><div id="chapterSearchResults" aria-live="polite"></div></div>
      ${group('training', 'Entraînement', links('plan', 'fa-calendar-check', 'Plan du jour') + links('flashcards', 'fa-layer-group', 'Flash cards') + links('exam', 'fa-clipboard-list', 'Examens blancs') + links('general-reviews', 'fa-book-open', 'Révision générale'))}
      ${group('program', 'Programme', links('program', 'fa-list-check', 'Programme officiel') + chapterLists)}
      ${group('follow', 'Suivi', links('tree', 'fa-sitemap', 'Arbre de progression') + links('stats', 'fa-chart-bar', 'Statistiques') + links('flash-history', 'fa-clock-rotate-left', 'Suivi des flashcards'))}
      <div class="nav-section">${links('settings', 'fa-cog', 'Paramètres')}</div>`;
    nav.querySelectorAll('.nav-group').forEach(group => { group.open = openGroups.has(group.dataset.navGroup); });
    openSubjects.forEach(key => toggleSubject(key));
    if (search && $('#chapterSearch')) {
      $('#chapterSearch').value = search;
      filterChapters(search);
    }
    setActiveNav(state.currentPage, state.currentSubject, state.currentChapter);
  }

  let chapterSearchIndex;
  const normalizeChapterSearch = text => String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  function getChapterSearchIndex() {
    if (!chapterSearchIndex) {
      const parser = document.createElement('template');
      chapterSearchIndex = getAllSubjects().flatMap(sub => getChapters(sub.key).map(ch => {
        const html = ch.theory || ch.cours || ch.content || '';
        // Separate adjacent elements before extracting text for search and excerpts.
        parser.innerHTML = html.replace(/<[^>]*>/g, ' ');
        const content = parser.content.textContent.replace(/\s+/g, ' ').trim();
        const title = ch.title || ch.name || ch.id;
        return {sub, ch, title, content, titleText:normalizeChapterSearch(title + ' ' + sub.label), contentText:normalizeChapterSearch(content)};
      }));
    }
    return chapterSearchIndex;
  }

  function filterChapters(value) {
    const results = $('#chapterSearchResults');
    if (!results) return;
    const query = normalizeChapterSearch(value).trim();
    if (!query) { results.innerHTML = ''; return; }
    const terms = query.split(/\s+/);
    const matches = getChapterSearchIndex()
      .filter(item => terms.every(term => item.titleText.includes(term) || item.contentText.includes(term)))
      .sort((a, b) => terms.filter(term => b.titleText.includes(term)).length - terms.filter(term => a.titleText.includes(term)).length);
    results.innerHTML = matches.length ? matches.map(({sub, ch, title, content, contentText}) => {
      const positions = terms.map(term => contentText.indexOf(term)).filter(pos => pos >= 0);
      const start = positions.length ? Math.max(0, Math.min(...positions) - 40) : 0;
      const excerpt = positions.length ? `${start ? '…' : ''}${content.slice(start, start + 140)}${start + 140 < content.length ? '…' : ''}` : '';
      return `<button class="search-result" onclick="App.openChapter('${sub.key}','${ch.id}')">${escapeHTML(title)} <small>${escapeHTML(sub.label)}</small>${excerpt ? `<small class="search-excerpt">${escapeHTML(excerpt)}</small>` : ''}</button>`;
    }).join('') : '<p class="search-empty">Aucun chapitre trouvé.</p>';
  }

  function openNavGroup(key) {
    const group = $(`.nav-group[data-nav-group="${key}"]`);
    if (!group) return;
    group.open = true;
    if (window.innerWidth <= 768) {
      $('#sidebar').classList.add('open');
      $('#sidebarOverlay').classList.add('show');
    }
    group.querySelector('summary').focus();
    group.scrollIntoView({block:'nearest'});
  }


  function toggleSubject(key) {
    const btn = $(`[data-subject="${key}"]`);
    const sub = $(`#subnav-${key}`);
    if (!btn || !sub) return;
    btn.classList.toggle('expanded');
    sub.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(sub.classList.contains('open')));
  }

  function setActiveNav(page, subject, chapter) {
    $$('.nav-item').forEach(n => n.classList.remove('active'));
    $$('.sub-nav-item').forEach(n => n.classList.remove('active'));
    $('.mobile-settings-shortcut')?.classList.toggle('active', page === 'settings');
    $$('.mobile-bottom-nav button[data-mobile-nav]').forEach(n => {
      n.classList.remove('active');
      n.removeAttribute('aria-current');
    });
    const mobilePage = page === 'chapter' ? (state.guidedSession ? 'plan' : 'program')
      : page === 'flash-history' || page === 'flash-card-detail' ? 'flashcards' : page;
    const mobileNav = $(`.mobile-bottom-nav button[data-mobile-nav="${mobilePage}"]`);
    if (mobileNav) {
      mobileNav.classList.add('active');
      mobileNav.setAttribute('aria-current', 'page');
    }
    $('.mobile-bottom-nav .menu-button')?.classList.toggle('active', !mobileNav);
    if (page === 'chapter' && subject && chapter) {
      const subBtn = $(`.nav-item[data-subject="${subject}"]`);
      if (subBtn && !subBtn.classList.contains('expanded')) toggleSubject(subject);
      const chBtn = $(`.sub-nav-item[data-chapter="${chapter}"][data-subject="${subject}"]`);
      if (chBtn) chBtn.classList.add('active');
      if (subBtn) subBtn.closest('details').open = true;
    } else {
      const navBtn = $(`.nav-item[data-page="${page}"]`);
      if (navBtn) {
        navBtn.classList.add('active');
        const group = navBtn.closest('details');
        if (group) group.open = true;
      }
    }
  }

  function toggleSidebar() {
    const sb = $('#sidebar');
    const ov = $('#sidebarOverlay');
    sb.classList.toggle('open');
    ov.classList.toggle('show');
  }

  // ── Navigation ──
  function confirmLeaveExam(onConfirm) {
    if (!state.examActive) { onConfirm(); return; }
    showConfirm(
      'Quitter l’examen en cours ?',
      'Un examen blanc est actuellement en cours. Si vous changez de page maintenant, la minuterie sera arrêtée et vos réponses en cours seront abandonnées.',
      () => {
        if (state.examTimer) clearInterval(state.examTimer);
        state.examTimer = null;
        state.examActive = false;
        $('#examTimerBar').style.display = 'none';
        onConfirm();
      }
    );
  }

  function navigateTo(page) {
    if (state.examActive && page !== 'exam-active' && page !== 'exam-results') {
      confirmLeaveExam(() => navigateTo(page));
      return;
    }
    if (page !== 'flashcards') state.flashcardSingleReview = false;
    state.guidedSession = false;
    state.quickQuiz = false;
    state.sessionFinished = false;
    state.plannedCardsComplete = false;
    state.questionTiming = null;
    $$('.page').forEach(p => p.classList.remove('active'));
    const el = $(`#page-${page === 'flash-card-detail' ? 'flash-history' : page}`);
    if (el) el.classList.add('active');
    state.currentPage = page;
    setActiveNav(page);

    if (page === 'dashboard') renderDashboard();
    else if (page === 'tree') renderTree();
    else if (page === 'plan') renderStudyPlan();
    else if (page === 'general-reviews') renderGeneralReviews();
    else if (page === 'program') {
      state.programSubject = 'all';
      state.programGapsOnly = false;
      state.programUnmasteredOnly = false;
      renderProgram();
    }
    else if (page === 'stats') renderStats();
    else if (page === 'flash-history') renderFlashcardHistory();
    else if (page === 'flash-card-detail') renderFlashcardDetail();
    else if (page === 'exam') renderExamSetup();
    else if (page === 'flashcards') renderFlashcards();
    else if (page === 'settings') renderSettings();

    // Close mobile sidebar
    if (window.innerWidth <= 768) {
      $('#sidebar').classList.remove('open');
      $('#sidebarOverlay').classList.remove('show');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openChapter(subject, chapterId) {
    if (state.examActive) {
      confirmLeaveExam(() => openChapter(subject, chapterId));
      return;
    }
    state.guidedSession = false;
    state.quickQuiz = false;
    state.sessionFinished = false;
    state.currentSubject = subject;
    state.questionTiming = null;
    state.currentChapter = chapterId;
    state.plannedChapter = null;
    state.currentQuestionIdx = 0;
    state.currentTab = 'cours';
    state.difficultyFilter = 'all';
    state.questionFilter = 'all';

    $$('.page').forEach(p => p.classList.remove('active'));
    $('#page-chapter').classList.add('active');
    state.currentPage = 'chapter';
    setActiveNav('chapter', subject, chapterId);
    renderChapterView();

    if (window.innerWidth <= 768) {
      $('#sidebar').classList.remove('open');
      $('#sidebarOverlay').classList.remove('show');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ── Dashboard ──
  function renderDashboard() {
    const settings = getSettings();
    const plan = getDailyPlan();
    const program = getProgramSummary();
    const forecast = getProgressForecast(settings.examDate);
    const overall = getOverallStats();
    const subjects = getAllSubjects();
    // Prefer the existing daily-plan priorities, then demonstrated errors and unvalidated domains.
    const rank = item => {
      const focusIndex = plan.focuses.findIndex(f => f.subject === item.subject && item.chapters.some(ch => ch.id === f.id));
      return [focusIndex < 0 ? 99 : focusIndex, item.skillEvidence.count ? 0 : 1,
        item.skillEvidence.count ? item.skillEvidence.correct / item.skillEvidence.count : 1];
    };
    const priorities = program.items.filter(item => !item.mastered && item.chapters.length).sort((a,b) => {
      const x = rank(a), y = rank(b);
      for (let i=0; i<x.length; i++) if (x[i] !== y[i]) return x[i]-y[i];
      return a.title.localeCompare(b.title, 'fr');
    });
    const priorityReason = item => {
      const e = item.skillEvidence;
      if (!e.count) return 'Aucune réponse attribuée à ce domaine';
      if (e.correct / e.count < .8) return `Réussite à consolider · ${e.correct}/${e.count}`;
      return `Validation à compléter · ${e.count} question(s), ${e.days} jour(s)`;
    };
    const priorityAction = item => {
      const chapter = item.chapters.find(ch => (ch.questions || []).some(q => q.skills?.includes(item.id))) || item.chapters[0];
      if (!chapter) return `<button class="ux-secondary" onclick="App.openProgram('${item.subject}')">Voir le programme</button>`;
      return `<button class="ux-secondary" onclick="App.openChapter('${item.subject}','${chapter.id}')">Réviser</button>`;
    };
    const subjectCards = subjects.map(sub => {
      const items = program.items.filter(item => item.subject === sub.key);
      const mastered = items.filter(item => item.mastered).length;
      const percent = items.length ? Math.round(mastered / items.length * 100) : 0;
      const next = priorities.find(item => item.subject === sub.key);
      return `<button class="subject-mastery glass-card" onclick="App.openProgram('${sub.key}')">
        <span class="subject-mastery-title"><i class="fas ${sub.icon}" aria-hidden="true"></i> ${escapeHTML(sub.label)} <i class="fas fa-chevron-right subject-arrow" aria-hidden="true"></i></span>
        <span class="subject-mastery-count"><strong>${mastered}/${items.length}</strong> domaines validés</span>
        <span class="mastery-track" role="progressbar" aria-label="Maîtrise en ${escapeHTML(sub.label)}" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><span style="width:${percent}%"></span></span>
        <span class="subject-next">${next ? `À consolider · ${escapeHTML(next.title)}` : 'Tous les domaines validés'}</span>
      </button>`;
    }).join('');
    const dateLabel = forecast.daysLeft === null ? 'Date à définir' : forecast.deadlineToday ? 'Aujourd’hui' : forecast.daysLeft === 0 ? 'Date passée' : `${forecast.daysLeft} jours restants`;
    const pace = forecast.requiredPace === null ? '—' : `${forecast.requiredPace} nouvelles questions/jour`;
    const trend = ['on-track','off-track'].includes(forecast.status)
      ? `${forecast.pace.toFixed(1)} / jour observées · ${forecast.status === 'on-track' ? 'rythme suffisant pour parcourir les QCM' : 'rythme à augmenter'}`
      : forecast.status === 'complete' ? 'Banque parcourue'
      : forecast.status === 'no-date' ? 'Ajoute une date pour comparer ton rythme à l’échéance'
      : forecast.status === 'deadline' ? 'Date cible atteinte'
      : forecast.status === 'empty' ? 'Aucun QCM associé au programme'
      : 'Historique insuffisant pour une tendance';
    const page = $('#page-dashboard');
    page.innerHTML = `
      ${!window.SCIENCE_DATA || !window.ENGLISH_DATA ? '<div class="alert-banner" role="alert">Une partie des données pédagogiques est indisponible.</div>' : ''}
      ${state.storageWarning ? `<div class="alert-banner" role="alert">${escapeHTML(state.storageWarning)}</div>` : ''}
      <div class="dashboard-header ux-header"><h1>Bonjour, ${escapeHTML(settings.name)} 👋</h1><p>Votre préparation au concours EPL/S</p></div>
      <section class="session-hero glass-card no-hover">
        <div><p class="ux-eyebrow"><i class="fas fa-calendar-check" aria-hidden="true"></i> Séance du jour</p>
        <h2>${plan.focus ? escapeHTML(plan.focus.title) : 'Votre séance de révision'}</h2>
        <p class="session-meta">${plan.dailyMinutes} min · ${plan.reviewQueue.length} flash card(s) à réviser${plan.focus ? ` · ${escapeHTML(plan.focus.subjectLabel)}` : ''}</p>
        ${plan.focus ? `<p class="session-reason">Pourquoi ce chapitre ? ${escapeHTML(plan.focus.reason)}</p>` : ''}</div>
        <button class="ux-primary" onclick="App.startDailySession()">Commencer ma séance <i class="fas fa-arrow-right" aria-hidden="true"></i></button>
      </section>
      <section class="ux-section"><div class="ux-section-heading"><div><h2>Progression vers le concours</h2><p>Domaines du programme officiel validés</p></div>
      <button class="ux-secondary" onclick="App.openProgram()">Voir le programme</button></div>
      <div class="mastery-grid">${subjectCards}</div></section>
      <section class="ux-section deadline-panel glass-card no-hover">
        <div class="ux-section-heading"><div><h2>Échéance du concours</h2><p>${dateLabel}</p></div>
        ${forecast.daysLeft === null ? '<button class="ux-secondary" onclick="App.navigateTo(\'settings\')">Ajouter une date</button>' : ''}</div>
        <p><strong>${pace}</strong> <span class="ux-muted">pour parcourir les QCM liés au programme</span></p>
        <p class="ux-muted">${trend}</p>
        <details class="ux-details"><summary>Comprendre la projection</summary>${renderGoalForecast(forecast)}</details>
      </section>
      <section class="ux-section"><div class="ux-section-heading"><div><h2>Priorités à consolider</h2><p>Domaines encore à valider</p></div>
        <button class="ux-secondary" onclick="App.openProgram('all',false,true)">Toutes les priorités</button></div>
        ${priorities.length ? `<div class="priority-list">${priorities.slice(0,3).map(item => `<article class="priority-row glass-card no-hover"><div><span class="ux-muted">${escapeHTML(item.subjectLabel)}</span><h3>${escapeHTML(item.title)}</h3><p class="ux-muted">${escapeHTML(priorityReason(item))}</p></div>${priorityAction(item)}</article>`).join('')}</div>` : '<p class="ux-muted">Tous les domaines sont validés.</p>'}
      </section>
      <details class="ux-details dashboard-more"><summary>Autres indicateurs et outils</summary>
        <p class="ux-muted">QCM parcourus · ${overall.answered}/${overall.total} · Réussite · ${overall.answered ? overall.accuracyPct+'%' : 'à mesurer'} · Examens blancs · ${getExams().length}</p>
        <p class="ux-muted">Série actuelle · ${Math.max(0, Number(getStreak()?.count) || 0)} jour(s)</p>
        <h3>Activité récente</h3>
        ${getActivity().slice(0,8).map(a => `<p class="ux-muted">${escapeHTML(a.text)} · ${timeAgo(a.time)}</p>`).join('') || '<p class="ux-muted">Aucune activité pour le moment.</p>'}
        <div class="quick-actions">${subjects.map(sub => `<button class="ux-secondary" onclick="App.startQuickQuiz('${sub.key}')">Quiz rapide · ${escapeHTML(sub.label)}</button>`).join('')}</div>
        <button class="ux-secondary" onclick="App.navigateTo('stats')">Voir les statistiques</button>
        <button class="ux-secondary" onclick="App.navigateTo('tree')">Arbre de progression</button>
      </details>`;
    renderMath(page);
  }


  function getGeneralPlan(minutes, enacMinutes) {
    const today = localDateKey();
    const available = Math.max(0, minutes - enacMinutes);
    const due = getGeneralReviews().filter(item => !item.nextReview || item.nextReview <= today)
      .sort((a, b) => (a.nextReview || '').localeCompare(b.nextReview || '') || (a.title || '').localeCompare(b.title || '', 'fr'));
    const selected = [];
    let remaining = available;
    for (const item of due) {
      const estimate = Math.max(5, Number(item.minutes) || 15);
      if (estimate > remaining) continue;
      const reason = item.nextReview ? `Échéance de révision : ${new Date(`${item.nextReview}T12:00:00`).toLocaleDateString('fr-FR')}` : 'Première révision à planifier';
      selected.push({...item, allocatedMinutes:estimate, reason});
      remaining -= estimate;
    }
    return {available, remaining, items:selected};
  }

  function renderGeneralReviews() {
    const page = $('#page-general-reviews');
    const items = getGeneralReviews();
    const today = localDateKey();
    const rows = items.map(item => {
      const due = !item.nextReview || item.nextReview <= today;
      const knowledge = (item.knowledge || []).map((point, index) => `<label style="display:flex;gap:8px;align-items:flex-start;padding:5px 0;color:var(--text-muted)"><input type="checkbox" ${point.learned?'checked':''} onchange="App.toggleGeneralKnowledge('${item.id}',${index},this.checked)"><span>${escapeHTML(point.text)}</span></label>`).join('');
      return `<article class="glass-card no-hover" style="padding:18px;margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
          <div><h2 style="font-size:18px;margin-bottom:4px">${escapeHTML(item.title)}</h2><p style="color:var(--text-muted);font-size:13px">${escapeHTML(item.subject || 'Autre')} · ${Number(item.minutes)||15} min · ${due?'À revoir':`Prochaine révision : ${escapeHTML(item.nextReview)}`}</p></div>
          <div style="display:flex;gap:8px"><button class="quick-btn math-btn" onclick="App.completeGeneralReview('${item.id}')">Révision faite</button><button class="qcm-filter-btn" onclick="App.deleteGeneralReview('${item.id}')" aria-label="Supprimer ${escapeHTML(item.title)}">Supprimer</button></div>
        </div>
        ${knowledge ? `<div style="margin-top:12px"><strong>Théorèmes et notions à savoir par cœur</strong>${knowledge}</div>` : '<p style="margin-top:10px;color:var(--text-dim);font-size:13px">Aucune notion ajoutée.</p>'}
      </article>`;
    }).join('');
    page.innerHTML = `<div class="dashboard-header"><h1><i class="fas fa-book-open" style="color:var(--accent)"></i> Révision générale</h1><p>Ajoute les chapitres de prépa hors programme ENAC EPL/S, puis suis les révisions et les notions à mémoriser.</p></div>
      <section class="glass-card no-hover" style="padding:20px;margin-bottom:20px"><h2 style="font-size:18px;margin-bottom:14px">Ajouter un chapitre</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px">
          <label>Matière<input id="generalSubject" class="qcm-filter" placeholder="Ex. Mathématiques" style="display:block;width:100%;margin-top:5px"></label>
          <label>Chapitre<input id="generalTitle" class="qcm-filter" placeholder="Ex. Séries entières" style="display:block;width:100%;margin-top:5px"></label>
          <label>Temps de révision (min)<input id="generalMinutes" class="qcm-filter" type="number" min="5" max="240" value="20" style="display:block;width:100%;margin-top:5px"></label>
          <label>Prochaine révision<input id="generalNextReview" class="qcm-filter" type="date" value="${today}" style="display:block;width:100%;margin-top:5px"></label>
        </div>
        <label style="display:block;margin-top:12px">Théorèmes, définitions ou éléments à apprendre (une ligne par élément)<textarea id="generalKnowledge" class="qcm-filter" rows="3" placeholder="Ex. Théorème de ... : hypothèses et conclusion" style="display:block;width:100%;margin-top:5px;resize:vertical"></textarea></label>
        <button class="quick-btn math-btn" style="margin-top:12px" onclick="App.addGeneralReview()">Ajouter à mes révisions</button>
      </section>
      ${rows || '<div class="glass-card no-hover" style="padding:20px;color:var(--text-muted)">Aucun chapitre pour le moment. Ajoute ici les chapitres de prépa que tu veux suivre en dehors de l’objectif ENAC.</div>'}`;
  }

  function addGeneralReview() {
    const title = ($('#generalTitle')?.value || '').trim();
    if (!title) return;
    const items = getGeneralReviews();
    items.push({id:`general_${Date.now()}_${Math.random().toString(36).slice(2,7)}`, subject:($('#generalSubject').value || '').trim() || 'Autre', title,
      minutes:Math.max(5,Math.min(240,Number($('#generalMinutes').value)||20)), nextReview:$('#generalNextReview').value || localDateKey(),
      knowledge:($('#generalKnowledge').value || '').split('\n').map(text=>text.trim()).filter(Boolean).map(text=>({text,learned:false}))});
    setGeneralReviews(items);
    renderGeneralReviews();
  }

  function toggleGeneralKnowledge(id, index, learned) {
    const items=getGeneralReviews(), item=items.find(entry=>entry.id===id);
    if (!item || !item.knowledge[index]) return;
    item.knowledge[index].learned=learned; setGeneralReviews(items);
  }

  function completeGeneralReview(id) {
    const items=getGeneralReviews(), item=items.find(entry=>entry.id===id);
    if (!item) return;
    item.lastReviewed=localDateKey(); item.nextReview=addDaysToDateKey(item.lastReviewed,7);
    setGeneralReviews(items); renderGeneralReviews();
  }

  function deleteGeneralReview(id) {
    setGeneralReviews(getGeneralReviews().filter(item=>item.id!==id)); renderGeneralReviews();
  }

  function renderStudyPlan() {
    const page = $('#page-plan');
    const plan = getDailyPlan();
    const enacRequestedMinutes = plan.reviewQueue.length + plan.focuses.reduce((sum, focus) => sum + 12 + focus.target * 3, 0);
    const enacMinutes = Math.min(plan.dailyMinutes, enacRequestedMinutes);
    const generalPlan = getGeneralPlan(plan.dailyMinutes, enacMinutes);
    const settings = getSettings();
    const dateLabel = new Date().toLocaleDateString('fr-FR', { weekday:'long', day:'numeric', month:'long' });
    const deadline = settings.examDate
      ? `<span>${daysUntil(settings.examDate)} jours avant le concours</span>`
      : `<button class="qcm-filter-btn" onclick="App.navigateTo('settings')">Ajouter la date du concours</button>`;
    const reviewsDone = (plan.reviewIds || []).length - plan.reviewQueue.length;
    const hasFocus = plan.focuses.length > 0;
    const focusTasksHTML = plan.focuses.map((focus, index) => `
      <div style="padding-top:16px;margin-top:16px;border-top:1px solid var(--border-light)">
        <p style="font-size:16px;font-weight:600;margin-bottom:4px">${escapeHTML(focus.subjectLabel)} · ${escapeHTML(focus.title)}</p>
        <p style="color:var(--text-muted);margin-bottom:6px">Lire le cours, puis répondre à ${focus.target} questions · ${focus.done}/${focus.target} faites</p>
        <p style="color:var(--text-dim);font-size:12px;margin-bottom:12px">Pourquoi : ${escapeHTML(focus.reason)}</p>
        <button class="quick-btn phys-btn" onclick="App.startPlanChapter(${index})">${focus.done >= focus.target ? 'Continuer à réviser' : 'Ouvrir le chapitre'} <i class="fas fa-arrow-right"></i></button>
      </div>`).join('');

    page.innerHTML = `
      <div class="dashboard-header">
        <h1><i class="fas fa-calendar-check" style="color:var(--accent)"></i> Plan du jour</h1>
        <p>${dateLabel} · ${deadline}</p>
      </div>
      ${state.sessionFinished ? '<div class="session-next" role="status"><strong>Étapes ENAC prévues terminées.</strong><p>Tu peux consulter les autres révisions ci-dessous ou revenir à l’accueil.</p><button class="ux-secondary" onclick="App.navigateTo(\'dashboard\')">Retour à l’accueil</button></div>' : ''}
      <div class="glass-card no-hover" style="padding:22px;margin-bottom:22px">
        <label for="dailyMinutes" style="font-weight:600">Charge de la séance</label>
        <div style="display:flex;gap:12px;align-items:center;margin-top:10px;flex-wrap:wrap">
          ${plan.automatic ? `<strong>${plan.dailyMinutes} min estimées</strong>` : `<input id="dailyMinutes" class="qcm-filter" type="number" min="5" max="480" step="5" value="${plan.dailyMinutes}" onchange="App.updateDailyMinutes(this.value)" aria-label="Temps disponible aujourd’hui en minutes">`}
          <button class="qcm-filter-btn" onclick="App.updateDailyMinutes('auto')">${plan.automatic ? 'Mode automatique actif' : 'Activer le mode automatique'}</button>
          <span style="color:var(--text-muted);font-size:13px">${plan.automatic ? 'Durée estimée · objectif 100 % + 10 % de répétitions.' : 'Durée choisie manuellement.'}</span>
        </div>
        ${plan.automatic ? `<p style="margin-top:12px;color:var(--text-muted)">Objectif au ${escapeHTML(plan.goalDate)} · ${plan.workload.target} question(s) prévues aujourd’hui · ${plan.workload.remaining} passage(s) restant(s). Sans date de concours, l’horizon initial est de 90 jours.</p>` : ''}
        <p style="margin-top:12px;color:var(--text-muted)"><strong>Répartition :</strong> ${enacMinutes} min pour l’objectif ENAC · ${generalPlan.available} min disponibles pour les autres chapitres.</p>
      </div>
      <div class="study-plan-list">
        <section class="glass-card no-hover" style="padding:24px">
          <div class="question-header"><h2 style="font-size:18px">1. Rappeler avant d’oublier</h2><span class="question-number">${reviewsDone}/${(plan.reviewIds||[]).length} flash cards terminées</span></div>
          <p style="color:var(--text-muted);margin-bottom:16px">${plan.reviewQueue.length ? `${plan.reviewQueue.length} flash cards prévues, à revoir ou nouvelles dans vos chapitres du jour.` : 'Aucune flash card en attente.'}</p>
          <button class="quick-btn math-btn" onclick="App.startPlannedReviews()" ${plan.reviewQueue.length?'':'disabled'}>${plan.reviewQueue.length ? 'Commencer les flash cards' : 'Révisions terminées'} <i class="fas fa-arrow-right"></i></button>
        </section>
        <section class="glass-card no-hover" style="padding:24px">
          <div class="question-header"><h2 style="font-size:18px">2. Apprendre et s’entraîner</h2><span class="question-number">${hasFocus ? `${plan.focuses.length} chapitre${plan.focuses.length>1?'s':''}` : 'Aucun chapitre'}</span></div>
          <p style="color:var(--text-muted)">${plan.remainingChapters} chapitres à consolider${settings.examDate ? ` · cadence cible : ${plan.chaptersPerDay}/jour` : ' · ajoutez une date cible pour calculer la cadence'}</p>
          ${!plan.automatic && settings.examDate && plan.chaptersPerDay > plan.focuses.length ? `<p style="color:var(--warning);margin-top:8px">La date cible demande environ ${plan.chaptersPerDay} chapitres par jour ; le plan propose ${plan.focuses.length} priorité(s) aujourd’hui.</p>` : ''}
          ${hasFocus ? focusTasksHTML : '<p style="margin-top:14px">Les données ne contiennent pas de chapitre avec des questions pour construire une séance.</p>'}
        </section>
        <section class="glass-card no-hover" style="padding:24px">
          <div class="question-header"><h2 style="font-size:18px">3. Autres chapitres</h2><span class="question-number">${generalPlan.available} min disponibles</span></div>
          ${generalPlan.items.length ? `<p style="color:var(--text-muted);margin-bottom:12px">Le temps restant est attribué aux révisions générales arrivées à échéance, selon leur durée estimée.</p>${generalPlan.items.map(item=>`<div style="padding:10px 0;border-top:1px solid var(--border-light);display:flex;justify-content:space-between;gap:12px;align-items:center"><span><strong>${escapeHTML(item.subject)} · ${escapeHTML(item.title)}</strong><small style="display:block;color:var(--text-dim)">${item.allocatedMinutes} min · ${escapeHTML(item.reason)} · notions à mémoriser : ${(item.knowledge||[]).filter(point=>!point.learned).length}</small></span><button class="qcm-filter-btn" onclick="App.completeGeneralReview('${item.id}');App.navigateTo('plan')">Révision faite</button></div>`).join('')}` : `<p style="color:var(--text-muted);margin-bottom:12px">${generalPlan.available ? 'Aucune révision générale échue ne tient dans le temps restant.' : 'Le temps disponible est consacré à l’objectif ENAC.'}</p>`}
          <button class="quick-btn phys-btn" style="margin-top:8px" onclick="App.navigateTo('general-reviews')">Gérer les chapitres hors ENAC <i class="fas fa-arrow-right"></i></button>
        </section>
      </div>
      <p style="margin-top:18px;color:var(--text-dim);font-size:12px">Le temps ENAC est estimé à 1 min par flash card, 12 min de reprise de cours et 3 min par question. Le reste est attribué aux chapitres généraux échus. Une séance ENAC manquée ne crée pas de tâche de rattrapage : le plan du lendemain est recalculé à partir de la progression. Les flash cards ENAC reviennent selon vos réponses.</p>
    `;
  }

  function updateDailyMinutes(value) {
    const settings = getSettings();
    settings.planningMode = value === 'auto' ? 'auto' : 'manual';
    if (value !== 'auto') settings.dailyMinutes = Math.max(5, Math.min(480, Number(value) || 30));
    setSettings(settings);
    const currentPlan = ls.get(SK.dailyPlan, {});
    currentPlan.dailyMinutes = -1;
    ls.set(SK.dailyPlan, currentPlan);
    if (state.currentPage === 'settings') renderSettings();
    else renderStudyPlan();
  }

  function startPlannedReviews() {
    const plan = getDailyPlan();
    if (!plan.reviewQueue.length) { continueDailySession(); return; }
    state.flashcardMode = 'due';
    state.flashcardDeferred = new Set();
    state.flashcardSubject = 'all';
    state.flashcardIdx = 0;
    state.flashcardFlipped = false;
    state.flashcardOrder = plan.reviewQueue.map(card => card.id);
    navigateTo('flashcards');
    state.guidedSession = true;
  }

  function startDailySession() {
    const plan = getDailyPlan();
    if (plan.reviewQueue.length) startPlannedReviews();
    else continueDailySession();
  }

  function continueDailySession(afterIndex = -1) {
    const plan = getDailyPlan();
    const index = plan.focuses.findIndex((focus, i) => i > afterIndex && focus.done < focus.target);
    if (index >= 0) { startPlanChapter(index); return; }
    navigateTo('plan');
    state.sessionFinished = true;
    renderStudyPlan();
  }

  function startPlanQuestions() {
    state.questionFilter = 'all';
    state.difficultyFilter = 'all';
    switchTab('qcm');
    selectPlannedQuestion();
  }

  function selectPlannedQuestion() {
    const questions = getCurrentTrainingQuestions();
    const progress = getProgress();
    const key = q => `${state.currentSubject}_${state.currentChapter}_${q.id}`;
    const chapter = getChapters(state.currentSubject).find(ch => ch.id === state.currentChapter);
    const ranked = questions.map((q, index) => ({q, index, p:progress[key(q)]}))
      .filter(({q, p}) => !p?.excludedFromProgram && isProgramQuestion(state.currentSubject, chapter, q))
      .sort((a, b) => {
        const rank = p => !(p?.answered || p?.attempts?.length) ? 0 : (p.attempts?.length || 1) < 2 ? 1 : 2;
        return rank(a.p) - rank(b.p) || Number(Boolean(a.p?.correct)) - Number(Boolean(b.p?.correct));
      });
    const chosen = ranked[0];
    if (!chosen) return;
    state.currentQuestionIdx = chosen.index;
    selectedOptions.clear();
    if (chosen.p?.answered) retryQuestion();
    else renderQCM();
    $('#chapterContent')?.scrollIntoView({block:'start', behavior:'smooth'});
  }

  function nextPlannedQuestion() { selectPlannedQuestion(); }

  function startPlanChapter(index = 0) {
    const plan = getDailyPlan();
    const focus = plan.focuses[index];
    if (!focus) return;
    openChapter(focus.subject, focus.id);
    state.guidedSession = true;
    state.sessionFinished = false;
    state.plannedChapter = { subject: focus.subject, id: focus.id, index };
    setActiveNav('chapter', focus.subject, focus.id);
    renderChapterView();
  }

  function timeAgo(iso) {
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "à l'instant";
    if (mins < 60) return `il y a ${mins}min`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `il y a ${hrs}h`;
    const days = Math.floor(hrs / 24);
    return `il y a ${days}j`;
  }

  function startQuickQuiz(subjectKey) {
    const programIds = new Set(getProgramItems().filter(item => item.subject === subjectKey)
      .flatMap(item => item.chapters.map(chapter => chapter.id)));
    const chapters = getChapters(subjectKey).filter(chapter => programIds.has(chapter.id));
    if (!chapters.length) return;
    // Pick a random chapter that has questions
    const withQs = chapters.filter(c => (c.questions || []).some(q => isProgramQuestion(subjectKey, c, q)));
    if (!withQs.length) return;
    const ch = withQs[Math.floor(Math.random() * withQs.length)];
    openChapter(subjectKey, ch.id);
    state.quickQuiz = true;
    // Switch to QCM tab
    setTimeout(() => switchTab('qcm'), 100);
  }

  // ── Chapter View ──
  function renderChapterView() {
    const sub = getSubject(state.currentSubject);
    if (!sub) return;
    const title = getChapterTitle(state.currentSubject, state.currentChapter);
    const optionalPhysics = state.currentSubject === 'physique' &&
      window.ENAC_OPTIONAL_PHYSICS_CHAPTERS?.includes(state.currentChapter);
    const page = $('#page-chapter');

    page.innerHTML = `
      <div class="chapter-header">
        <div class="breadcrumb">
          <span onclick="App.navigateTo('dashboard')">Accueil</span> /
          <button class="breadcrumb-link" onclick="App.openProgram('${state.currentSubject}')">${escapeHTML(sub.label)}</button> /
          <span>${title}</span>
        </div>
        <h1><i class="fas ${sub.icon}"></i> ${title}</h1>
      </div>
      <div class="chapter-tabs">
        <button class="chapter-tab ${state.currentTab==='cours'?'active':''}" onclick="App.switchTab('cours')">📖 Cours</button>
        <button class="chapter-tab ${state.currentTab==='qcm'?'active':''}" onclick="App.switchTab('qcm')">✏️ ${optionalPhysics ? 'QCM optionnels' : 'QCM'}</button>
      </div>
      <div id="chapterContent"></div>
    `;

    if (state.currentTab === 'cours') renderTheory();
    else renderQCM();
  }

  function switchTab(tab) {
    if (tab !== 'qcm') state.questionTiming = null;
    state.currentTab = tab;
    $$('.chapter-tab').forEach(t => t.classList.remove('active'));
    $$(`.chapter-tab`).forEach(t => { if(t.textContent.includes(tab==='cours'?'Cours':'QCM')) t.classList.add('active'); });
    if (tab === 'cours') renderTheory();
    else renderQCM();
  }

  function renderTheory() {
    const content = $('#chapterContent');
    const theory = getTheory(state.currentSubject, state.currentChapter);
    const isEnglish = state.currentSubject === 'anglais';
    const isMath = state.currentSubject === 'mathematiques';
    const guide = isEnglish
      ? { title: 'Le réflexe en trois temps', intro: 'Lis la phrase entière : le sens et le contexte départagent souvent deux réponses grammaticalement possibles.', steps: [['Repérer', 'le sujet, le marqueur et le contexte'], ['Choisir', 'la structure qui exprime ce sens'], ['Relire', 'la phrase complète à voix haute']], icon: 'fa-language' }
      : isMath
        ? { title: 'La démarche de résolution', intro: 'Une propriété s’applique seulement si ses hypothèses sont vérifiées.', steps: [['Identifier', 'ce que l’énoncé donne et demande'], ['Choisir', 'la définition ou le théorème adapté'], ['Conclure', 'en vérifiant domaine et cohérence']], icon: 'fa-route' }
        : { title: 'La démarche de résolution', intro: 'Le schéma du système et le choix du modèle précèdent le calcul.', steps: [['Modéliser', 'système, repère et grandeurs utiles'], ['Appliquer', 'la loi avec ses hypothèses'], ['Vérifier', 'signe, unité et ordre de grandeur']], icon: 'fa-compass-drafting' };
    const guideHtml = `<details class="study-guide compact-guide">
      <summary><i class="fas ${guide.icon}" aria-hidden="true"></i> ${guide.title}</summary>
      <p>${guide.intro}</p>
      <div class="study-flow">${guide.steps.map(([label, text]) => `<div class="study-step"><strong>${label}</strong><span>${text}</span></div>`).join('')}</div>
    </details>
    `;
    const next = state.guidedSession && state.plannedChapter
      ? `<div class="session-next"><strong>Étape suivante · Entraînement</strong><p>Vérifie les notions du cours avec les QCM prévus.</p><button class="ux-primary" onclick="App.startPlanQuestions()">Passer aux QCM <i class="fas fa-arrow-right" aria-hidden="true"></i></button></div>` : '';
    content.innerHTML = `${guideHtml}<div class="glass-card theory-content no-hover">${theory || '<p style="color:var(--text-muted)">Aucun cours disponible pour ce chapitre.</p>'}</div>${next}`;
    if (state.currentSubject === 'physique' && window.ENAC_OPTIONAL_PHYSICS_CHAPTERS?.includes(state.currentChapter)) {
      const sections = (window.ENAC_SYLLABUS?.subjects || []).find(s => s.key === 'physique')?.sections || [];
      const cards = getAllFlashcards(true).filter(card => card.subject === 'physique' &&
        (card.chapterId === state.currentChapter || sections.some(section =>
          section.optional && section.id === card.chapterId && section.chapters.includes(state.currentChapter))));
      if (cards.length) {
        const reference = document.createElement('details');
        reference.className = 'study-guide';
        reference.innerHTML = '<summary>Cartes de référence du cours optionnel</summary>' +
          cards.map(card => '<details><summary>' + escapeHTML(card.front) + '</summary><p>' + escapeHTML(card.back) + '</p></details>').join('');
        content.querySelector('.theory-content').after(reference);
      }
    }
    if (window.formatMathNotation) window.formatMathNotation(content.querySelector('.theory-content'));
    renderMath(content);
  }

  function renderQCM() {
    const content = $('#chapterContent');
    const dailyPlan = getDailyPlan();
    const isPlanChapter = state.plannedChapter?.subject === state.currentSubject && state.plannedChapter?.id === state.currentChapter;
    const planFocus = dailyPlan.focuses.find(item => item.subject === state.currentSubject && item.id === state.currentChapter);
    const planNotice = isPlanChapter
      ? `<div class="glass-card" style="padding:14px 18px;margin-bottom:16px;color:var(--text-muted)"><i class="fas fa-calendar-check" style="color:var(--accent)"></i> Séance du jour : ${planFocus?.done || 0}/${planFocus?.target || 0} questions</div>`
      : '';
    let questions = getCurrentTrainingQuestions();
    const progress = getProgress();

    // Apply filters
    if (state.difficultyFilter !== 'all') {
      const dMap = { 'facile':1, 'moyen':2, 'difficile':3 };
      const dVal = dMap[state.difficultyFilter];
      questions = questions.filter(q => (q.difficulty || 2) === dVal);
    }
    if (state.questionFilter === 'unanswered') {
      questions = questions.filter(q => {
        const qid = `${state.currentSubject}_${state.currentChapter}_${q.id}`;
        return !progress[qid]?.answered;
      });
    } else if (state.questionFilter === 'synthesis') {
      questions = questions.filter(q => q.synthesis);
    } else if (state.questionFilter === 'incorrect') {
      questions = questions.filter(q => {
        const qid = `${state.currentSubject}_${state.currentChapter}_${q.id}`;
        return progress[qid]?.answered && !progress[qid].correct;
      });
    }

    if (!questions.length) {
      content.innerHTML = `<div class="glass-card" style="padding:32px;text-align:center;color:var(--text-muted)">
        <i class="fas fa-check-circle" style="font-size:48px;color:var(--success);margin-bottom:16px;display:block"></i>
        Aucune question ne correspond à vos filtres.
        <div style="display:flex;justify-content:center;gap:10px;margin-top:16px;flex-wrap:wrap">
          <button class="qcm-filter-btn" onclick="App.setQuestionFilter('all')">Voir toutes les questions</button>
          <button class="qcm-filter-btn" onclick="App.setQuestionFilter('incorrect')">Revoir les erreurs</button>
        </div>
      </div>`;
      return;
    }

    if (state.currentQuestionIdx >= questions.length) state.currentQuestionIdx = 0;
    const q = questions[state.currentQuestionIdx];
    if (state.questionTiming?.id !== q.id) state.questionTiming = {id:q.id, start:Date.now()};
    const qid = `${state.currentSubject}_${state.currentChapter}_${q.id}`;
    const eng = isEnglish(state.currentSubject);
    const answered = progress[qid]?.answered ? progress[qid] : null;

    // Difficulty stars
    const diff = q.difficulty || 2;
    const stars = [1,2,3].map(i => `<span class="star ${i<=diff?'filled':''}">★</span>`).join('');

    let optionsHTML = '';
    (q.options || q.answers || []).forEach((opt, i) => {
      const letter = String.fromCharCode(65 + i);
      const correctAnswers = Array.isArray(q.correct) ? q.correct : [q.correct];
      const isCorrect = correctAnswers.includes(i) || correctAnswers.includes(letter) || correctAnswers.includes(opt);
      let cls = 'answer-option';
      let mark = '';
      let inputHTML;

      const cleanOpt = String(opt).replace(/^[A-E]\)\s*/, '');
      if (answered) {
        const userAnswers = answered.selected || [];
        const userSelected = userAnswers.includes(i);
        if (isCorrect) { cls += ' show-correct'; mark = '<span class="answer-mark">✓</span>'; }
        if (userSelected && !isCorrect) { cls += ' wrong-answer'; mark = '<span class="answer-mark">✗</span>'; }
        if (userSelected && isCorrect) { cls += ' correct-answer'; }
        inputHTML = eng
          ? `<input type="radio" disabled ${userSelected?'checked':''} aria-label="Option ${letter}">`
          : `<input type="checkbox" disabled ${userSelected?'checked':''} aria-label="Option ${letter}">`;
      } else {
        inputHTML = eng
          ? `<input type="radio" name="q-${q.id}" value="${i}" id="opt-${q.id}-${i}" aria-label="Option ${letter}" onchange="App.selectOption(this.closest('label'),${i})">`
          : `<input type="checkbox" name="q-${q.id}" value="${i}" id="opt-${q.id}-${i}" aria-label="Option ${letter}" onchange="App.selectOption(this.closest('label'),${i})">`;
      }

      optionsHTML += `<label class="${cls}" for="opt-${q.id}-${i}">
        ${inputHTML}
        <span><strong>${letter})</strong> ${cleanOpt}</span>
        ${mark}
      </label>`;
    });

    let explanationHTML = '';
    if (answered) {
      const cls = answered.correct ? '' : ' wrong';
      const icon = answered.correct ? '✅ Bonne réponse !' : '❌ Mauvaise réponse';
      explanationHTML = `<div class="explanation-box${cls}" role="status" aria-live="polite">
        <h4>${icon}</h4>
        <p>${q.explanation || 'Pas d\'explication disponible.'}</p>
        <button class="qcm-filter-btn" style="margin-top:12px" onclick="App.retryQuestion()"><i class="fas fa-rotate-right"></i> Refaire cette question</button>
      </div>`;
    }
    const followingFocus = isPlanChapter ? dailyPlan.focuses.find((focus, i) => i > state.plannedChapter.index && focus.done < focus.target) : null;
    const sessionNext = state.guidedSession && isPlanChapter && answered && planFocus
      ? `<div class="session-next" role="status"><strong>${planFocus.done >= planFocus.target ? 'Objectif de ce chapitre atteint' : 'Poursuivre la séance'}</strong>
        <p>${planFocus.done}/${planFocus.target} questions prévues traitées.</p>
        ${planFocus.done >= planFocus.target ? `<p>Étape suivante · ${followingFocus ? escapeHTML(followingFocus.subjectLabel + ' · ' + followingFocus.title) : 'Bilan de séance'}</p>` : ''}
        <button class="ux-primary" onclick="${planFocus.done >= planFocus.target ? `App.continueDailySession(${state.plannedChapter.index})` : 'App.nextPlannedQuestion()'}">${planFocus.done >= planFocus.target ? 'Passer à la suite' : 'Question suivante'} <i class="fas fa-arrow-right" aria-hidden="true"></i></button></div>` : '';

    content.innerHTML = `
      ${planNotice}
      <div class="qcm-controls">
        <select class="qcm-filter" onchange="App.setDifficultyFilter(this.value)" aria-label="Filtrer par difficulté">
          <option value="all" ${state.difficultyFilter==='all'?'selected':''}>Toutes difficultés</option>
          <option value="facile" ${state.difficultyFilter==='facile'?'selected':''}>⭐ Facile</option>
          <option value="moyen" ${state.difficultyFilter==='moyen'?'selected':''}>⭐⭐ Moyen</option>
          <option value="difficile" ${state.difficultyFilter==='difficile'?'selected':''}>⭐⭐⭐ Difficile</option>
        </select>
        <button class="qcm-filter-btn ${state.questionFilter==='all'?'active':''}" onclick="App.setQuestionFilter('all')">Toutes</button>
        <button class="qcm-filter-btn ${state.questionFilter==='unanswered'?'active':''}" onclick="App.setQuestionFilter('unanswered')">Non répondues</button>
        <button class="qcm-filter-btn ${state.questionFilter==='incorrect'?'active':''}" onclick="App.setQuestionFilter('incorrect')">Incorrectes</button>
        <button class="qcm-filter-btn ${state.questionFilter==='synthesis'?'active':''}" onclick="App.setQuestionFilter('synthesis')">Synthèse</button>
      </div>

      <div class="glass-card question-card no-hover">
        <div class="question-header">
          <span class="question-number">Question ${state.currentQuestionIdx+1}/${questions.length}</span>
          <div class="question-difficulty" aria-label="Difficulté ${diff} sur 3"><span aria-hidden="true">${stars}</span> <span class="difficulty-label">${['','Facile','Moyen','Difficile'][diff] || 'Moyen'}</span></div>
        </div>
        ${q.passage ? `<div class="passage-box"><strong>Texte de référence</strong>${escapeHTML(q.passage)}${q.source && /^https:\/\//.test(q.source) ? `<p><a href="${escapeHTML(q.source)}" target="_blank" rel="noopener noreferrer">Source ↗</a></p>` : ''}</div>` : ''}
          ${q.enrichment ? '<p class="text-muted">Approfondissement hors du socle officiel ciblé</p>' : ''}
          <div class="question-text">${q.question || q.text || ''}</div>
        ${q.synthesis ? '<p style="color:var(--accent);font-size:13px">Exercice de synthèse · correction après validation</p>' : ''}
        ${optionsHTML}
        ${!answered ? `<button class="validate-btn" id="validateBtn" onclick="App.validateAnswer()" disabled>Valider</button>` : ''}
        ${explanationHTML}
        ${sessionNext}
      </div>

      <div class="question-nav">
        <button class="nav-btn" onclick="App.prevQuestion()" ${state.currentQuestionIdx===0?'disabled':''}>
          <i class="fas fa-chevron-left"></i> Précédent
        </button>
        <div class="question-progress">
          ${state.currentQuestionIdx+1}/${questions.length}
          <div class="question-progress-bar">
            <div class="question-progress-fill" style="width:${((state.currentQuestionIdx+1)/questions.length)*100}%"></div>
          </div>
        </div>
        <button class="nav-btn" onclick="App.nextQuestion()" ${state.currentQuestionIdx>=questions.length-1?'disabled':''}>
          Suivant <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    `;
    renderMath(content);
  }

  // Track selections in non-exam QCM
  let selectedOptions = new Set();

  function scienceSelection(current, idx, options) {
    const selected = new Set(current);
    if (selected.has(idx)) selected.delete(idx);
    else {
      const none = (options || []).findIndex(opt =>
        String(opt).trim().replace(/^[A-E][)] */, '').replace(/[.!]$/, '').toLowerCase() === 'aucune de ces réponses');
      if (idx === none) { selected.clear(); selected.add(idx); }
      else {
        if (none >= 0) selected.delete(none);
        if (selected.size < 2) selected.add(idx);
      }
    }
    return [...selected];
  }

  function selectOption(el, idx) {
    const eng = isEnglish(state.currentSubject);
    if (eng) {
      $$('.answer-option').forEach(o => o.classList.remove('selected'));
      selectedOptions.clear();
      selectedOptions.add(idx);
      el.classList.add('selected');
      const radio = el.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
    } else {
      const q = getFilteredQuestions()[state.currentQuestionIdx];
      const updated = scienceSelection(selectedOptions, idx, q?.options || q?.answers);
      selectedOptions.clear();
      updated.forEach(i => selectedOptions.add(i));
      $$('.answer-option').forEach((option, i) => {
        const checked = selectedOptions.has(i);
        option.classList.toggle('selected', checked);
        const input = option.querySelector('input[type="checkbox"]');
        if (input) input.checked = checked;
      });
    }
    const btn = $('#validateBtn');
    if (btn) btn.disabled = selectedOptions.size === 0;
  }

  function validateAnswer() {
    const questions = getFilteredQuestions();
    const q = questions[state.currentQuestionIdx];
    if (!q) return;

    const correctAnswers = Array.isArray(q.correct) ? q.correct : [q.correct];
    // Normalize correct answers to indices
    const correctIndices = new Set();
    correctAnswers.forEach(a => {
      if (typeof a === 'number') correctIndices.add(a);
      else if (typeof a === 'string' && a.length === 1 && a >= 'A' && a <= 'E') correctIndices.add(a.charCodeAt(0) - 65);
      else {
        const opts = q.options || q.answers || [];
        const idx = opts.indexOf(a);
        if (idx >= 0) correctIndices.add(idx);
      }
    });

    const userSelected = [...selectedOptions];
    const isCorrect = userSelected.length === correctIndices.size && userSelected.every(i => correctIndices.has(i));

    // Save progress
    const qid = `${state.currentSubject}_${state.currentChapter}_${q.id}`;
    const progress = getProgress();
    const previous = progress[qid] || {};
    const attempts = Array.isArray(previous.attempts) ? previous.attempts.slice() : [];
    if (!attempts.length && previous.lastAttempt && typeof previous.correct === 'boolean') {
      attempts.push({ correct: previous.correct, selected: previous.selected || [], lastAttempt: previous.lastAttempt });
    }
    const lastAttempt = new Date().toISOString();
    const firstAttempt = previous.firstAttempt || attempts[0]?.lastAttempt || lastAttempt;
    const elapsedMs = state.questionTiming?.id === q.id ? Math.max(0, Date.now() - state.questionTiming.start) : null;
    attempts.push({ correct: isCorrect, selected: userSelected, lastAttempt, elapsedMs });
    progress[qid] = { ...previous, answered: true, correct: isCorrect, selected: userSelected, firstAttempt, lastAttempt, updatedAt: lastAttempt, attempts: attempts.slice(-30) };
    setProgress(progress);
    state.questionTiming = null;
    recordPlanAnswer(state.currentSubject, state.currentChapter);

    // Update streak
    updateStreak();

    // Activity
    const chTitle = getChapterTitle(state.currentSubject, state.currentChapter);
    addActivity({ type:'question', text: `${chTitle} – Q${q.id}`, correct: isCorrect });

    // Re-render
    selectedOptions.clear();
    renderQCM();

    // Update sidebar progress dot
    buildSidebar();
    setActiveNav('chapter', state.currentSubject, state.currentChapter);
  }

  function retryQuestion() {
    const q = getFilteredQuestions()[state.currentQuestionIdx];
    if (!q) return;
    const qid = `${state.currentSubject}_${state.currentChapter}_${q.id}`;
    const progress = getProgress();
    const previous = progress[qid];
    if (!previous?.answered) return;
    const attempts = Array.isArray(previous.attempts) ? previous.attempts.slice() : [];
    if (!attempts.length) attempts.push({ correct: previous.correct, selected: previous.selected || [], lastAttempt: previous.lastAttempt });
    progress[qid] = { ...previous, answered: false, correct: null, selected: [], updatedAt: new Date().toISOString(), attempts };
    setProgress(progress);
    state.questionFilter = 'all';
    state.difficultyFilter = 'all';
    state.currentQuestionIdx = getCurrentTrainingQuestions().findIndex(item => item.id === q.id);
    selectedOptions.clear();
    renderQCM();
    buildSidebar();
  }

  function getFilteredQuestions() {
    let questions = getCurrentTrainingQuestions();
    const progress = getProgress();
    if (state.difficultyFilter !== 'all') {
      const dMap = { 'facile':1, 'moyen':2, 'difficile':3 };
      questions = questions.filter(q => (q.difficulty || 2) === dMap[state.difficultyFilter]);
    }
    if (state.questionFilter === 'unanswered') {
      questions = questions.filter(q => !progress[`${state.currentSubject}_${state.currentChapter}_${q.id}`]?.answered);
    } else if (state.questionFilter === 'synthesis') {
      questions = questions.filter(q => q.synthesis);
    } else if (state.questionFilter === 'incorrect') {
      questions = questions.filter(q => {
        const p = progress[`${state.currentSubject}_${state.currentChapter}_${q.id}`];
        return p?.answered && !p.correct;
      });
    }
    return questions;
  }

  function prevQuestion() {
    if (state.currentQuestionIdx > 0) { state.currentQuestionIdx--; selectedOptions.clear(); renderQCM(); }
  }
  function nextQuestion() {
    const qs = getFilteredQuestions();
    if (state.currentQuestionIdx < qs.length - 1) { state.currentQuestionIdx++; selectedOptions.clear(); renderQCM(); }
  }

  function setDifficultyFilter(val) {
    state.difficultyFilter = val;
    state.currentQuestionIdx = 0;
    selectedOptions.clear();
    renderQCM();
  }
  function setQuestionFilter(val) {
    state.questionFilter = val;
    state.currentQuestionIdx = 0;
    selectedOptions.clear();
    renderQCM();
  }

  // ── Exam Mode ──
  function renderExamSetup() {
    const page = $('#page-exam');
    const exams = getExams();

    let historyHTML = '';
    if (exams.length) {
      historyHTML = `<div class="exam-history"><h3><i class="fas fa-history"></i> Historique des examens</h3>`;
      exams.slice().reverse().forEach(e => {
        const d = new Date(e.date).toLocaleDateString('fr-FR', { day:'numeric', month:'long', year:'numeric', hour:'2-digit', minute:'2-digit' });
        const color = e.score >= 14 ? 'var(--success)' : e.score >= 10 ? 'var(--warning)' : 'var(--error)';
        const chapterResults = Array.isArray(e.chapterResults) ? e.chapterResults : [];
        const chapterDetails = chapterResults.length ? `<details style="margin-top:8px;font-size:12px;color:var(--text-muted)"><summary>Résultats par chapitre</summary><ul style="margin:8px 0 0 18px">${chapterResults.map(item => `<li>${escapeHTML(item.title)} · ${item.correct}/${item.graded} bonnes réponses (${item.accuracyPct}%)</li>`).join('')}</ul></details>` : '';
        historyHTML += `<div class="glass-card exam-history-item">
          <div><strong>${escapeHTML(e.subject)}</strong><div style="font-size:12px;color:var(--text-muted)">${d}</div>${chapterDetails}</div>
          <div class="exam-hist-score" style="color:${color}">${e.score}/20</div>
        </div>`;
      });
      historyHTML += `</div>`;
    }

    page.innerHTML = `
      <div class="exam-setup">
        <h1><i class="fas fa-clipboard-list"></i> Examen blanc</h1>
        <p>Entraînement chronométré EPL/S. En sciences, les questions liées et difficiles sont privilégiées.</p>

        <div class="exam-subject-cards">
          <div class="glass-card exam-subject-card" onclick="App.selectExamSubject('mathematiques', this)">
            <i class="fas fa-square-root-variable" style="color:var(--accent)"></i>
            <h3>Mathématiques</h3>
            <p>36 questions, 24 au choix • 2h</p>
          </div>
          <div class="glass-card exam-subject-card" onclick="App.selectExamSubject('physique', this)">
            <i class="fas fa-bolt" style="color:var(--warning)"></i>
            <h3>Physique</h3>
            <p>36 questions, 24 au choix • 2h</p>
          </div>
          <div class="glass-card exam-subject-card" onclick="App.selectExamSubject('anglais', this)">
            <i class="fas fa-language" style="color:var(--error)"></i>
            <h3>Anglais</h3>
            <p>80 questions • 2h</p>
          </div>
        </div>
        <button class="start-exam-btn" id="startExamBtn" onclick="App.startExam()" disabled>
          Commencer l'examen <i class="fas fa-arrow-right"></i>
        </button>
      </div>
      ${historyHTML}
    `;
  }

  function selectExamSubject(key, el) {
    state.examSubject = key;
    $$('.exam-subject-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    $('#startExamBtn').disabled = false;
  }

  function startExam() {
    if (!state.examSubject) return;

    // Keep mock exams inside the official curriculum crosswalk.
    const mandatoryIds = new Set(getProgramItems().filter(item => item.subject === state.examSubject).flatMap(item => item.chapters.map(chapter => chapter.id)));
    const chapters = getChapters(state.examSubject).filter(chapter => mandatoryIds.has(chapter.id));
    let allQs = [];
    chapters.forEach(ch => {
      (ch.questions || []).filter(q => isProgramQuestion(state.examSubject, ch, q)).forEach(q => {
        allQs.push({ ...q, chapterId: ch.id, chapterTitle: ch.title || ch.name });
      });
    });

    // Fisher–Yates shuffle gives each question the same chance of appearing.
    for (let i = allQs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allQs[i], allQs[j]] = [allQs[j], allQs[i]];
    }

    const eng = isEnglish(state.examSubject);
    const totalNeeded = eng ? 80 : 36;
    state.examQuestions = !eng && typeof window.buildScientificExam === 'function'
      ? window.buildScientificExam(allQs, totalNeeded, Math.random, state.examSubject)
      : allQs.slice(0, Math.min(totalNeeded, allQs.length));
    state.examAnswers = {};
    state.examSelectedQs = new Set();
    state.examCurrentIdx = 0;
    state.examQuestionStart = Date.now();
    state.examDurations = {};
    state.examActive = true;
    state.examTimeLeft = 2 * 60 * 60; // 2 hours in seconds

    // Show exam page
    $$('.page').forEach(p => p.classList.remove('active'));
    $('#page-exam-active').classList.add('active');

    // Show timer bar
    $('#examTimerBar').style.display = 'flex';
    $('#examTimerDisplay').textContent = '2:00:00';
    $('#examTimerDisplay').style.color = '';
    const neededToAnswer = eng ? state.examQuestions.length : Math.min(24, state.examQuestions.length);
    $('#examTotalCount').textContent = neededToAnswer;

    // Start timer
    state.examTimer = setInterval(() => {
      state.examTimeLeft--;
      if (state.examTimeLeft <= 0) {
        endExam();
        return;
      }
      const h = Math.floor(state.examTimeLeft / 3600);
      const m = Math.floor((state.examTimeLeft % 3600) / 60);
      const s = state.examTimeLeft % 60;
      $('#examTimerDisplay').textContent = `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;

      // Warning color when < 10 min
      if (state.examTimeLeft < 600) {
        $('#examTimerDisplay').style.color = 'var(--error)';
      }
    }, 1000);

    renderExamQuestion();
  }

  function renderExamQuestion() {
    const page = $('#page-exam-active');
    const q = state.examQuestions[state.examCurrentIdx];
    const eng = isEnglish(state.examSubject);
    const totalQs = state.examQuestions.length;
    const neededToAnswer = eng ? totalQs : Math.min(24, totalQs);
    const answered = Object.keys(state.examAnswers).length;
    $('#examAnsweredCount').textContent = answered;

    // Question grid
    let gridHTML = '<div class="exam-question-grid" style="margin-top:72px">';
    for (let i = 0; i < totalQs; i++) {
      let cls = 'exam-q-num';
      if (state.examAnswers[i] !== undefined) cls += ' answered';
      if (i === state.examCurrentIdx) cls += ' current';
      if (!eng && state.examSelectedQs.has(i) && state.examAnswers[i] === undefined) cls += ' selected-to-answer';
      gridHTML += `<button class="${cls}" onclick="App.goToExamQuestion(${i})">${i+1}</button>`;
    }
    gridHTML += '</div>';

    // For science exams: show select button
    let selectBtnHTML = '';
    if (!eng) {
      const isSelected = state.examSelectedQs.has(state.examCurrentIdx);
      const isAnswered = state.examAnswers[state.examCurrentIdx] !== undefined;
      if (!isAnswered) {
        selectBtnHTML = `<button class="qcm-filter-btn ${isSelected?'active':''}" onclick="App.toggleExamQSelect(${state.examCurrentIdx})" style="margin-bottom:16px">
          ${isSelected ? '✓ Sélectionnée' : 'Sélectionner cette question'} (${state.examSelectedQs.size}/${neededToAnswer})
        </button>`;
      }
    }

    // Options
    const userAnswer = state.examAnswers[state.examCurrentIdx];
    let optionsHTML = '';
    (q.options || q.answers || []).forEach((opt, i) => {
      const letter = String.fromCharCode(65 + i);
      const cleanOpt = String(opt).replace(/^[A-E]\)\s*/, '');
      const isSelected = userAnswer !== undefined && (Array.isArray(userAnswer) ? userAnswer.includes(i) : userAnswer === i);
      const cls = `answer-option ${isSelected ? 'selected' : ''}`;
      const inputType = eng ? 'radio' : 'checkbox';
      const checked = isSelected ? 'checked' : '';
      optionsHTML += `<label class="${cls}">
        <input type="${inputType}" ${checked} aria-label="Option ${letter}" onchange="App.selectExamOption(${state.examCurrentIdx},${i})">
        <span><strong>${letter})</strong> ${cleanOpt}</span>
      </label>`;
    });

    const diff = q.difficulty || 2;
    const stars = [1,2,3].map(i => `<span class="star ${i<=diff?'filled':''}">★</span>`).join('');

    page.innerHTML = `
      ${gridHTML}
      <div class="glass-card question-card no-hover">
        ${selectBtnHTML}
        <div class="question-header">
          <span class="question-number">Question ${state.examCurrentIdx+1}/${totalQs}</span>
          <div class="question-difficulty" aria-label="Difficulté ${diff} sur 3"><span aria-hidden="true">${stars}</span> <span class="difficulty-label">${['','Facile','Moyen','Difficile'][diff] || 'Moyen'}</span></div>
        </div>
        ${q.passage ? `<div class="passage-box"><strong>Texte de référence</strong>${escapeHTML(q.passage)}${q.source && /^https:\/\//.test(q.source) ? `<p><a href="${escapeHTML(q.source)}" target="_blank" rel="noopener noreferrer">Source ↗</a></p>` : ''}</div>` : ''}
        <div class="question-text">${q.question || q.text || ''}</div>
        ${optionsHTML}
      </div>
      <div class="question-nav">
        <button class="nav-btn" onclick="App.goToExamQuestion(${state.examCurrentIdx-1})" ${state.examCurrentIdx===0?'disabled':''}>
          <i class="fas fa-chevron-left"></i> Précédent
        </button>
        <div class="question-progress">${answered}/${neededToAnswer} répondues</div>
        <button class="nav-btn" onclick="App.goToExamQuestion(${state.examCurrentIdx+1})" ${state.examCurrentIdx>=totalQs-1?'disabled':''}>
          Suivant <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    `;
    renderMath(page);
  }

  function goToExamQuestion(idx) {
    if (idx < 0 || idx >= state.examQuestions.length) return;
    saveExamQuestionTime();
    state.examCurrentIdx = idx;
    state.examQuestionStart = Date.now();
    renderExamQuestion();
  }

  function saveExamQuestionTime() {
    if (!state.examQuestionStart) return;
    const idx = state.examCurrentIdx;
    state.examDurations[idx] = (state.examDurations[idx] || 0) + Math.max(0, Date.now() - state.examQuestionStart);
    state.examQuestionStart = 0;
  }

  function toggleExamQSelect(idx) {
    const eng = isEnglish(state.examSubject);
    const neededToAnswer = Math.min(24, state.examQuestions.length);
    if (state.examSelectedQs.has(idx)) {
      state.examSelectedQs.delete(idx);
    } else if (state.examSelectedQs.size < neededToAnswer) {
      state.examSelectedQs.add(idx);
    }
    renderExamQuestion();
  }

  function selectExamOption(qIdx, optIdx) {
    const eng = isEnglish(state.examSubject);
    if (eng) {
      state.examAnswers[qIdx] = optIdx;
    } else {
      const neededToAnswer = Math.min(24, state.examQuestions.length);
      if (!state.examSelectedQs.has(qIdx) && state.examSelectedQs.size >= neededToAnswer) return;
      // For science: must have selected the question (or auto-select)
      if (!state.examSelectedQs.has(qIdx)) {
        state.examSelectedQs.add(qIdx);
      }
      let current = state.examAnswers[qIdx];
      if (!Array.isArray(current)) current = [];
      current = scienceSelection(current, optIdx, state.examQuestions[qIdx]?.options);
      state.examAnswers[qIdx] = current.length ? current : undefined;
      if (state.examAnswers[qIdx] === undefined) delete state.examAnswers[qIdx];
    }
    renderExamQuestion();
  }

  function endExam() {
    saveExamQuestionTime();
    if (state.examTimer) { clearInterval(state.examTimer); state.examTimer = null; }
    state.examActive = false;
    $('#examTimerBar').style.display = 'none';

    const eng = isEnglish(state.examSubject);
    const totalQs = state.examQuestions.length;
    let correctCount = 0;
    let incorrectCount = 0;
    let totalGraded = 0;
    const examChapterMap = new Map();
    state.examQuestions.forEach(q => {
      const key = q.chapterId || 'unknown';
      const item = examChapterMap.get(key) || { chapterId: key, title: q.chapterTitle || key, total: 0, graded: 0, correct: 0 };
      item.total++;
      examChapterMap.set(key, item);
    });

    state.examQuestions.forEach((q, idx) => {
      const userAns = state.examAnswers[idx];
      if (userAns === undefined) return;
      if (!eng && !state.examSelectedQs.has(idx) && state.examSelectedQs.size > 0) return;

      totalGraded++;
      const correctAnswers = Array.isArray(q.correct) ? q.correct : [q.correct];
      const correctIndices = new Set();
      correctAnswers.forEach(a => {
        if (typeof a === 'number') correctIndices.add(a);
        else if (typeof a === 'string' && a.length === 1 && a >= 'A' && a <= 'E') correctIndices.add(a.charCodeAt(0) - 65);
        else {
          const opts = q.options || q.answers || [];
          const idx2 = opts.indexOf(a);
          if (idx2 >= 0) correctIndices.add(idx2);
        }
      });

      const userArr = Array.isArray(userAns) ? userAns : [userAns];
      const isCorrect = userArr.length === correctIndices.size && userArr.every(i => correctIndices.has(i));
      const chapterResult = examChapterMap.get(q.chapterId || 'unknown');
      if (chapterResult) {
        chapterResult.graded++;
        chapterResult.elapsedMs = (chapterResult.elapsedMs || 0) + (state.examDurations[idx] || 0);
        if (isCorrect) chapterResult.correct++;
      }
      if (isCorrect) correctCount++;
      else incorrectCount++;
    });

    const neededToAnswer = eng ? totalQs : Math.min(24, totalQs);
    // Les sujets scientifiques 2023 et 2024 indiquent une absence de pénalité.
    // Le barème anglais reste celui de l’entraînement existant.
    const wrongPenalty = eng ? 0.5 : 0;
    const rawPoints = correctCount - incorrectCount * wrongPenalty;
    const score = neededToAnswer > 0 ? Math.round(Math.max(0, rawPoints / neededToAnswer * 20) * 10) / 10 : 0;

    // Save exam
    const sub = getSubject(state.examSubject);
    const examRecord = {
      date: new Date().toISOString(),
      subject: sub ? sub.label : state.examSubject,
      subjectKey: state.examSubject,
      score: score,
      correct: correctCount,
      incorrect: incorrectCount,
      total: neededToAnswer,
      graded: totalGraded,
      chapterResults: [...examChapterMap.values()].filter(item => item.graded > 0).map(item => ({
        ...item,
        accuracyPct: Math.round(item.correct / item.graded * 100)
      }))
    };
    const exams = getExams();
    exams.push(examRecord);
    setExams(exams);

    addActivity({ type:'exam', text:`Examen ${sub?.label || state.examSubject} : ${score}/20`, correct: score >= 10 });
    updateStreak();

    // Show results
    $$('.page').forEach(p => p.classList.remove('active'));
    $('#page-exam-results').classList.add('active');

    const color = score >= 14 ? 'var(--success)' : score >= 10 ? 'var(--warning)' : 'var(--error)';
    const emoji = score >= 14 ? '🎉' : score >= 10 ? '👍' : '💪';

    $('#page-exam-results').innerHTML = `
      <div class="exam-results">
        <h1>${emoji} Résultats de l'examen</h1>
        <p style="color:var(--text-muted)">${sub?.label || ''}</p>
        <div class="exam-score" style="color:${color}">
          ${score}<span class="out-of">/20</span>
        </div>
        <div class="glass-card no-hover" style="padding:24px;text-align:left;margin-top:24px">
          <div class="exam-detail-row"><span>Questions correctes</span><strong>${correctCount}/${neededToAnswer}</strong></div>
          <div class="exam-detail-row"><span>Réponses incorrectes ${eng ? '(−0,5 pt)' : '(sans pénalité)'}</span><strong>${incorrectCount}</strong></div>
          <div class="exam-detail-row"><span>Questions répondues</span><strong>${totalGraded}/${neededToAnswer}</strong></div>
          <div class="exam-detail-row"><span>Taux de réussite</span><strong>${neededToAnswer?Math.round((correctCount/neededToAnswer)*100):0}%</strong></div>
          <div class="exam-detail-row"><span>Temps utilisé</span><strong>${formatTimeUsed(7200 - state.examTimeLeft)}</strong></div>
        </div>
        ${examRecord.chapterResults.length ? `<details class="glass-card no-hover" style="padding:20px;text-align:left;margin-top:12px"><summary style="font-weight:600;cursor:pointer">Résultats par chapitre du programme</summary><div style="margin-top:12px">${examRecord.chapterResults.map(item => `<div class="exam-detail-row"><span>${escapeHTML(item.title)} · ${item.graded}/${item.total} traitées</span><strong>${item.accuracyPct}%</strong></div>`).join('')}</div></details>` : ''}
        <button class="start-exam-btn" onclick="App.navigateTo('exam')" style="margin-top:24px">
          <i class="fas fa-arrow-left"></i> Retour aux examens
        </button>
        <button class="start-exam-btn" onclick="App.navigateTo('dashboard')" style="margin-top:12px;background:var(--bg-secondary);color:var(--text);border:1px solid var(--border)">
          <i class="fas fa-home"></i> Tableau de bord
        </button>
      </div>
    `;
  }

  function formatTimeUsed(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h}h ${String(m).padStart(2,'0')}min`;
    return `${m}min ${String(s).padStart(2,'0')}s`;
  }

  // ── Statistics ──
  function renderStats() {
    const page = $('#page-stats');
    const subjects = getAllSubjects();
    const overall = getOverallStats();

    // Per-chapter data for each subject
    let chapterBarsHTML = '';
    subjects.forEach(sub => {
      const chapters = getChapters(sub.key);
      const colorMap = { mathematiques:'blue', physique:'orange', anglais:'red' };
      let bars = '';
      chapters.forEach(ch => {
        const st = getChapterStats(sub.key, ch.id);
        bars += `<div class="bar-row">
          <div class="bar-label" title="${ch.title||ch.name}">${ch.title||ch.name}</div>
          <div class="bar-track">
            <div class="bar-fill ${st.mastered ? 'green' : colorMap[sub.key]||'blue'}" style="width:${Math.max(st.coveragePct,2)}%">${st.coveragePct > 10 ? `${st.coveragePct}% parcouru` : ''}</div>
          </div>
          <div style="font-size:11px;color:var(--text-muted);margin-top:3px">Réussite ${st.answered ? `${st.accuracyPct}%` : 'à mesurer'} · ${st.mastered ? 'Chapitre validé' : 'À consolider'}</div>
        </div>`;
      });
      chapterBarsHTML += `<div class="glass-card chart-card no-hover">
        <h3><i class="fas ${sub.icon}"></i> ${sub.label} – par chapitre</h3>
        <div class="bar-chart">${bars || '<div style="color:var(--text-muted);font-size:13px">Aucune donnée</div>'}</div>
      </div>`;
    });

    // Difficulty breakdown
    const progress = getProgress();
    let diffStats = { 1:{total:0,correct:0}, 2:{total:0,correct:0}, 3:{total:0,correct:0} };
    subjects.forEach(sub => {
      getChapters(sub.key).forEach(ch => {
        (ch.questions||[]).forEach(q => {
          const d = q.difficulty || 2;
          const qid = `${sub.key}_${ch.id}_${q.id}`;
          if (progress[qid]?.answered) {
            diffStats[d].total++;
            if (progress[qid].correct) diffStats[d].correct++;
          }
        });
      });
    });
    const diffLabels = {1:'Facile',2:'Moyen',3:'Difficile'};
    const diffColors = {1:'green',2:'orange',3:'red'};

    // Exam scores
    const exams = getExams();
    let examBarsHTML = '';
    if (exams.length) {
      exams.slice(-10).forEach((e,i) => {
        const color = e.score >= 14 ? 'green' : e.score >= 10 ? 'orange' : 'red';
        const pct = (e.score / 20) * 100;
        examBarsHTML += `<div class="bar-row">
          <div class="bar-label">${e.subject} #${i+1}</div>
          <div class="bar-track">
            <div class="bar-fill ${color}" style="width:${pct}%">${e.score}/20</div>
          </div>
        </div>`;
      });
    }

    const examChapterPerformance = new Map();
    exams.forEach(exam => (Array.isArray(exam.chapterResults) ? exam.chapterResults : []).forEach(item => {
      const key = `${exam.subjectKey || exam.subject}_${item.chapterId || item.title}`;
      const result = examChapterPerformance.get(key) || { title: item.title, graded: 0, correct: 0 };
      result.graded += Number(item.graded) || 0;
      result.correct += Number(item.correct) || 0;
      examChapterPerformance.set(key, result);
    }));
    const examChapterRows = [...examChapterPerformance.values()].sort((a,b) =>
      (a.graded ? a.correct / a.graded : 0) - (b.graded ? b.correct / b.graded : 0)
    );
    const timedAttempts = Object.values(progress).flatMap(item =>
      (item.attempts || []).filter(attempt => Number(attempt.elapsedMs) > 0));
    const timedExamResults = exams.flatMap(exam => exam.chapterResults || [])
      .filter(result => result.elapsedMs > 0 && result.graded > 0);
    const totalTimedMs = timedAttempts.reduce((sum, attempt) => sum + attempt.elapsedMs, 0)
      + timedExamResults.reduce((sum, result) => sum + result.elapsedMs, 0);
    const timedCount = timedAttempts.length + timedExamResults.reduce((sum, result) => sum + result.graded, 0);
    const subjectTimes = subjects.map(subject => {
      const attempts = Object.entries(progress)
        .filter(([key]) => key.startsWith(subject.key + '_'))
        .flatMap(([, item]) => (item.attempts || []).filter(a => Number(a.elapsedMs) > 0));
      const results = exams.filter(e => e.subjectKey === subject.key)
        .flatMap(e => e.chapterResults || []).filter(r => r.elapsedMs > 0 && r.graded > 0);
      const count = attempts.length + results.reduce((sum, r) => sum + r.graded, 0);
      const ms = attempts.reduce((sum, a) => sum + Number(a.elapsedMs), 0)
        + results.reduce((sum, r) => sum + Number(r.elapsedMs), 0);
      return {label:subject.label, count, seconds:count ? Math.round(ms / count / 1000) : null};
    });

    // Strongest / Weakest
    let chapterRankings = [];
    subjects.forEach(sub => {
      getChapters(sub.key).forEach(ch => {
        const st = getChapterStats(sub.key, ch.id);
        if (st.answered > 0) {
          chapterRankings.push({ title: `${sub.label} – ${ch.title||ch.name}`, pct: st.pct, coveragePct: st.coveragePct, accuracyPct: st.accuracyPct, mastered: st.mastered });
        }
      });
    });
    chapterRankings.sort((a,b) => b.pct - a.pct);
    const strongest = chapterRankings.slice(0,3);
    const weakest = chapterRankings.slice(-3).reverse();

    page.innerHTML = `
      <h1 style="font-size:28px;font-weight:700;margin-bottom:24px"><i class="fas fa-chart-bar"></i> Statistiques</h1>
      <p style="color:var(--text-muted);margin:-12px 0 22px">Un chapitre est validé quand au moins 80 % de ses questions sont parcourues avec 80 % de réussite ; les chapitres courts doivent être entièrement traités.</p>
      <div class="glass-card stat-big no-hover" style="margin-bottom:20px">
        <div class="number" style="color:var(--accent)">${timedCount ? Math.round(totalTimedMs / timedCount / 1000) + ' s' : '—'}</div>
        <div class="label">Temps moyen par réponse mesurée · ${timedCount} réponses</div>
      </div>
      <div class="dashboard-grid" style="margin-bottom:24px">
        <div class="glass-card stat-big no-hover">
          <div class="number" style="color:var(--accent)">${overall.coveragePct}%</div>
          <div class="label">Couverture · ${overall.answered}/${overall.total} questions</div>
        </div>
        <div class="glass-card stat-big no-hover">
          <div class="number" style="color:var(--success)">${overall.answered ? `${overall.accuracyPct}%` : '—'}</div>
          <div class="label">Réussite · ${overall.correct}/${overall.answered} réponses</div>
        </div>
        <div class="glass-card stat-big no-hover">
          <div class="number" style="color:var(--warning)">${overall.masteredChapters}/${overall.totalChapters}</div>
          <div class="label">Chapitres maîtrisés</div>
        </div>
        <div class="glass-card stat-big no-hover">
          <div class="number" style="color:var(--warning)">${exams.length}</div>
          <div class="label">Examens passés</div>
        </div>
      </div>

      <div class="stats-grid">
        ${chapterBarsHTML}

        <div class="glass-card chart-card no-hover">
          <h3>Temps par matière</h3>
          <p style="font-size:12px;color:var(--text-muted);margin-bottom:12px">Moyenne des réponses chronométrées en QCM et en examen.</p>
          ${subjectTimes.map(s => `<div class="bar-row"><strong>${escapeHTML(s.label)}</strong><small> · ${s.count ? s.seconds + ' s sur ' + s.count + ' réponses' : 'à mesurer'}</small></div>`).join('')}
        </div>

        <div class="glass-card chart-card no-hover">
          <h3><i class="fas fa-layer-group"></i> Par difficulté</h3>
          <div class="bar-chart">
            ${[1,2,3].map(d => {
              const pct = diffStats[d].total ? Math.round((diffStats[d].correct/diffStats[d].total)*100) : 0;
              return `<div class="bar-row">
                <div class="bar-label">${diffLabels[d]}</div>
                <div class="bar-track">
                  <div class="bar-fill ${diffColors[d]}" style="width:${Math.max(pct,2)}%">${pct}% (${diffStats[d].correct}/${diffStats[d].total})</div>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>

        ${examBarsHTML ? `<div class="glass-card chart-card no-hover">
          <h3><i class="fas fa-clipboard-check"></i> Scores examens blancs</h3>
          <div class="bar-chart">${examBarsHTML}</div>
        </div>` : ''}

        ${examChapterRows.length ? `<div class="glass-card chart-card no-hover">
          <h3><i class="fas fa-book-open"></i> Compétences observées en examen</h3>
          <p style="font-size:12px;color:var(--text-muted);margin-bottom:12px">Réussite cumulée par chapitre sur les examens blancs enregistrés.</p>
          <div class="bar-chart">${examChapterRows.map(item => {
            const pct = Math.round(item.correct / item.graded * 100);
            return `<div class="bar-row"><div class="bar-label">${escapeHTML(item.title)}</div><div class="bar-track"><div class="bar-fill ${pct >= 80 ? 'green' : pct >= 50 ? 'orange' : 'red'}" style="width:${Math.max(pct,2)}%">${pct}%</div></div><small>${item.correct}/${item.graded} réponses justes</small></div>`;
          }).join('')}</div>
        </div>` : ''}

        ${strongest.length ? `<div class="glass-card chart-card no-hover">
          <h3><i class="fas fa-trophy" style="color:var(--success)"></i> Points forts</h3>
          <div class="bar-chart">
            ${strongest.map(c => `<div class="bar-row">
              <div class="bar-label">${c.title}</div>
              <div class="bar-track"><div class="bar-fill ${c.mastered ? 'green' : 'blue'}" style="width:${c.coveragePct}%">${c.coveragePct}% parcouru</div></div>
              <small>Réussite ${c.accuracyPct}%</small>
            </div>`).join('')}
          </div>
        </div>` : ''}

        ${weakest.length ? `<div class="glass-card chart-card no-hover">
          <h3><i class="fas fa-exclamation-triangle" style="color:var(--error)"></i> Points faibles</h3>
          <div class="bar-chart">
            ${weakest.map(c => `<div class="bar-row">
              <div class="bar-label">${c.title}</div>
              <div class="bar-track"><div class="bar-fill red" style="width:${Math.max(c.coveragePct,2)}%">${c.coveragePct}% parcouru</div></div>
              <small>Réussite ${c.accuracyPct}%</small>
            </div>`).join('')}
          </div>
        </div>` : ''}
      </div>
    `;
  }

  // ── Flashcards ──
  function isProgramFlashcard(card) {
    if (card.subject !== 'physique') return true;
    const sections = (window.ENAC_SYLLABUS?.subjects || []).find(s => s.key === 'physique')?.sections || [];
    const id = card.chapterId;
    if (window.ENAC_OPTIONAL_PHYSICS_CHAPTERS?.includes(id)) return false;
    return sections.some(section => !section.optional && (section.id === id || section.chapters.includes(id)));
  }

  function getAllFlashcards(includeOptional = false) {
    const cards = [];
    const subjects = getAllSubjects();
    subjects.forEach(sub => {
      getChapters(sub.key).forEach(ch => {
        // Only explicit course question/answer pairs belong in spaced repetition; MCQ items stay in QCM practice.
        const courseCards = ch.courseQuestions || ch.flashcards || [];
        if (courseCards.length) {
          courseCards.forEach((fc, i) => {
            const front = fc.front || fc.question || fc.prompt || '';
            const back = fc.back || fc.answer || fc.response || '';
            if (!front.trim?.() || !back.trim?.()) return;
            cards.push({
              id: `flash_${sub.key}_${ch.id}_${fc.id || `fc${i}`}`,
              subject: sub.key,
              subjectLabel: sub.label,
              chapterId: ch.id,
              chapter: ch.title || ch.name,
              front,
              back
            });
          });
        }
        (window.ENAC_EXTRA_REVIEW_CARDS?.[sub.key]?.[ch.id] || []).forEach(fc => {
          if (!fc.front?.trim() || !fc.back?.trim()) return;
          cards.push({
            id:`flash_${sub.key}_${ch.id}_extra_${fc.id}`,
            subject:sub.key,
            subjectLabel:sub.label,
            chapterId:ch.id,
            chapter:ch.title || ch.name,
            front:fc.front,
            back:fc.back
          });
        });
      });
    });
    // Add recall cards for syllabus areas that do not yet have a full chapter/QCM set.
    (window.ENAC_SYLLABUS?.subjects || []).forEach(subject => {
      (subject.sections || []).forEach(section => {
        (section.reviewCards || []).forEach(card => {
          if (!card.front?.trim() || !card.back?.trim()) return;
          cards.push({
            id:`flash_${subject.key}_${section.id}_${card.id}`,
            subject:subject.key,
            subjectLabel:subject.label,
            chapterId:section.id,
            chapter:section.title,
            front:card.front,
            back:card.back
          });
        });
        (window.ENAC_EXTRA_GAP_CARDS?.[section.id] || []).forEach(card => {
          if (!card.front?.trim() || !card.back?.trim()) return;
          cards.push({
            id:`flash_${subject.key}_${section.id}_extra_${card.id}`,
            subject:subject.key,
            subjectLabel:subject.label,
            chapterId:section.id,
            chapter:section.title,
            front:card.front,
            back:card.back
          });
        });
      });
    });
    const selectableCards = includeOptional ? cards : cards.filter(isProgramFlashcard);
    const seenIds = new Set();
    const uniqueCards = selectableCards.filter(card => {
      if (seenIds.has(card.id)) return false;
      seenIds.add(card.id);
      return true;
    });
    const progress = getFlashProgress();
    return uniqueCards.map(card => {
      const edit = progress[card.id]?.customCard;
      return edit && !edit.reset ? {...card, front:edit.front, back:edit.back, isCustomized:true} : card;
    });
  }

  function flashcardDueDate(item) {
    if (!item) return '';
    const minimum = item.rating === undefined && Number(item.repetitions) > 0 && /^\d{4}-\d{2}-\d{2}$/.test(item.lastReviewedDate || '')
      ? addDaysToDateKey(item.lastReviewedDate, 7) : '';
    return [item.dueDate || '', minimum].sort().pop();
  }

  function isFlashcardDue(item, today) {
    const due = flashcardDueDate(item);
    return Boolean(item && (item.lastReviewedDate !== today || item.rating === 0) && (!due || due <= today));
  }

  function flashcardRatings() {
    return ['À reprendre', 'Difficile', 'Hésitant', 'Bien compris', 'Maîtrisé'];
  }

  function flashcardReviewHistory(item) {
    if (!item) return [];
    if (Array.isArray(item.reviewHistory)) return item.reviewHistory;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(item.lastReviewedDate || '')) return [];
    return [{date:item.lastReviewedDate, rating:item.rating, dueDate:flashcardDueDate(item)}];
  }

  function flashcardSessionsUntil(due, today) {
    const parse = key => /^\d{4}-\d{2}-\d{2}$/.test(key || '') ? Date.parse(key + 'T00:00:00Z') : NaN;
    const difference = (parse(due) - parse(today)) / 86400000;
    return Number.isFinite(difference) ? Math.max(0, Math.round(difference)) : null;
  }

  function renderFlashcardHistory() {
    const page = $('#page-flash-history');
    const today = localDateKey();
    const progress = getFlashProgress();
    const cards = new Map(getAllFlashcards().map(card => [card.id, card]));
    const entries = Object.entries(progress).flatMap(([id, item]) =>
      cards.has(id) ? flashcardReviewHistory(item).map(review => ({id, ...review})) : []);
    entries.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const upcoming = Object.entries(progress).filter(([id, item]) => cards.has(id) && flashcardDueDate(item))
      .map(([id, item]) => ({id, due:flashcardDueDate(item)}))
      .sort((a, b) => a.due.localeCompare(b.due));
    const formatDate = key => /^\d{4}-\d{2}-\d{2}$/.test(key || '') ? key.split('-').reverse().join('/') : '—';
    const timing = due => {
      const n = flashcardSessionsUntil(due, today);
      return n === null ? 'À définir' : n === 0 ? 'Cette séance' : `${n} séance${n > 1 ? 's' : ''}`;
    };
    const label = id => escapeHTML(String(cards.get(id)?.front || id).replace(/<[^>]*>/g, ' ').trim());
    const next = upcoming[0];
    const upcomingRows = items => items.map(item => `<li><button class="flash-history-row flash-history-open" type="button" data-flashcard-id="${escapeHTML(item.id)}" aria-label="Ouvrir cette flashcard">
      <div><span class="flash-history-subject">${escapeHTML(cards.get(item.id)?.subjectLabel || 'Flashcard')}</span>
      <span class="flash-history-question">${label(item.id)}</span></div>
      <div class="flash-history-meta"><strong class="flash-history-badge">${timing(item.due)}</strong>
      <small>${formatDate(item.due)}</small></div><i class="fas fa-chevron-right flash-history-row-chevron" aria-hidden="true"></i></button></li>`).join('');
    const historyRows = items => items.map(item => `<li><button class="flash-history-row flash-history-open" type="button" data-flashcard-id="${escapeHTML(item.id)}" aria-label="Ouvrir cette flashcard">
      <div><span class="flash-history-subject">${escapeHTML(cards.get(item.id)?.subjectLabel || 'Flashcard')}</span>
      <span class="flash-history-question">${label(item.id)}</span></div>
      <div class="flash-history-meta"><strong>${escapeHTML(flashcardRatings()[item.rating] || 'Évaluation antérieure')}</strong>
      <small>${formatDate(item.date)}</small></div><i class="fas fa-chevron-right flash-history-row-chevron" aria-hidden="true"></i></button></li>`).join('');
    page.innerHTML = `<header class="flash-history-page-header">
      <div>
        <p class="flash-history-subject">Suivi</p>
        <h1>Suivi des flashcards</h1>
        <p>Consultez les prochaines échéances et vos revues effectuées.</p>
      </div>
      <button class="nav-btn" onclick="App.navigateTo('flashcards')"><i class="fas fa-layer-group" aria-hidden="true"></i> Réviser les flashcards</button>
    </header>
    <section class="glass-card no-hover flash-history">
      <div class="flash-history-summary">
        <span class="flash-history-icon"><i class="fas fa-layer-group" aria-hidden="true"></i></span>
        <span class="flash-history-heading"><strong>Planning des revues</strong><small>${entries.length} revue(s) effectuée(s)</small></span>
      </div>
      <div class="flash-history-body">
        <div class="flash-history-overview">
          <div><small>Prochaine revue</small><strong>${next ? timing(next.due) : 'Aucune'}</strong></div>
          <div><small>Date prévue</small><strong>${next ? formatDate(next.due) : '—'}</strong></div>
          <div><small>Cartes planifiées</small><strong>${upcoming.length}</strong></div>
        </div>
        <h4>À revoir</h4>
        ${upcoming.length ? `<ul>${upcomingRows(upcoming.slice(0, 3))}</ul>
          ${upcoming.length > 3 ? `<details class="flash-history-more"><summary>${upcoming.length === 4 ? 'Voir 1 autre carte' : 'Voir les ' + (upcoming.length - 3) + ' autres cartes'}</summary><ul>${upcomingRows(upcoming.slice(3))}</ul></details>` : ''}` : '<p>Aucune carte planifiée pour le moment.</p>'}
        <h4 class="flash-history-section-title">Historique des revues · ${entries.length}</h4>
          ${entries.length ? `<ul>${historyRows(entries.slice(0, 10))}</ul>
            ${entries.length > 10 ? `<details class="flash-history-more"><summary>Voir les ${entries.length - 10} revues précédentes</summary><ul>${historyRows(entries.slice(10))}</ul></details>` : ''}` : '<p>Aucune revue enregistrée.</p>'}
        <p class="flash-history-note">Délais estimés à raison d’une séance par jour.</p>
      </div>
    </section>`;
    page.querySelectorAll('[data-flashcard-id]').forEach(button =>
      button.addEventListener('click', () => openFlashcardDetail(button.dataset.flashcardId)));
    if (window.formatMathNotation) page.querySelectorAll('.flash-history-question').forEach(window.formatMathNotation);
    renderMath(page);
  }

  function openFlashcardDetail(id) {
    if (!getAllFlashcards().some(card => card.id === id)) return;
    state.flashcardDetailId = id;
    state.flashcardDetailRevealed = false;
    state.flashcardDetailEditing = false;
    state.flashcardEditError = '';
    state.flashcardDetailReturnPage = 'flash-history';
    navigateTo('flash-card-detail');
  }

  function returnFromFlashcardDetail() {
    state.flashcardDetailEditing = false;
    navigateTo(state.flashcardDetailReturnPage || 'flash-history');
  }

  function reviewFlashcardFromDetail() {
    if (!state.flashcardDetailId) return;
    state.flashcardMode = 'due';
    state.flashcardSubject = 'all';
    state.flashcardOrder = [state.flashcardDetailId];
    state.flashcardDeferred = new Set();
    state.flashcardIdx = 0;
    state.flashcardFlipped = false;
    state.guidedSession = false;
    state.flashcardSingleReview = true;
    navigateTo('flashcards');
  }

  function renderFlashcardDetail() {
    const page = $('#page-flash-history');
    const card = getAllFlashcards().find(item => item.id === state.flashcardDetailId);
    if (!card) {
      page.innerHTML = '<section class="glass-card"><p>Cette flashcard est introuvable.</p><button class="nav-btn" onclick="App.returnFromFlashcardDetail()">Retour au suivi</button></section>';
      return;
    }
    const saved = getFlashProgress()[card.id] || {};
    const due = flashcardDueDate(saved);
    const formatContent = value => escapeHTML(value).replace(/\r?\n/g, '<br>');
    const textArea = (id, value, label) => `<label class="flash-edit-field">${label}<textarea id="${id}" rows="5" maxlength="12000" oninput="App.previewFlashcardEdit()">${escapeHTML(value)}</textarea></label>`;
    page.innerHTML = `<header class="flash-history-page-header">
      <div><p class="flash-history-subject">${escapeHTML(card.subjectLabel)} · ${escapeHTML(card.chapter || '')}</p>
        <h1>Flashcard</h1><p>${card.isCustomized ? 'Version personnalisée' : 'Carte du programme'}</p></div>
      <button class="nav-btn" onclick="App.returnFromFlashcardDetail()"><i class="fas fa-arrow-left" aria-hidden="true"></i> Retour au suivi</button>
    </header>
    <section class="glass-card no-hover flash-detail-card">
      <div class="flash-detail-toolbar">
        <span>${due ? `Prochaine revue · ${escapeHTML(due.split('-').reverse().join('/'))}` : 'Aucune revue planifiée'}</span>
        <div>
          <button class="nav-btn" onclick="App.toggleFlashcardEditor()"><i class="fas fa-pen" aria-hidden="true"></i> ${state.flashcardDetailEditing ? 'Annuler' : 'Modifier'}</button>
          ${card.isCustomized ? '<button class="nav-btn flash-restore-button" onclick="App.restoreFlashcardOriginal()">Rétablir l’original</button>' : ''}
        </div>
      </div>
      ${state.flashcardDetailEditing ? `<div class="flash-edit-form">
        ${textArea('flashEditFront', card.front, 'Question')}
        ${textArea('flashEditBack', card.back, 'Réponse')}
        <p id="flashEditError" class="flash-edit-error" role="alert">${escapeHTML(state.flashcardEditError)}</p>
        <section class="flash-edit-preview"><h2>Aperçu</h2><h3 id="flashEditPreviewFront">${formatContent(card.front)}</h3><div id="flashEditPreviewBack">${formatContent(card.back)}</div></section>
        <div class="flash-edit-actions"><button class="nav-btn" onclick="App.toggleFlashcardEditor()">Annuler</button><button class="nav-btn flash-edit-save" onclick="App.saveFlashcardEdit()">Enregistrer</button></div>
      </div>` : `<div class="flash-detail-content">
        <h2>${formatContent(card.front)}</h2>
        ${state.flashcardDetailRevealed ? `<div class="flash-detail-answer"><h3>Réponse</h3>${formatContent(card.back)}</div>` : '<button class="nav-btn flash-reveal-button" onclick="App.toggleFlashcardAnswer()">Afficher la réponse</button>'}
      </div>
      <button class="nav-btn flash-review-button" onclick="App.reviewFlashcardFromDetail()"><i class="fas fa-layer-group" aria-hidden="true"></i> Réviser cette carte</button>`}
    </section>`;
    if (window.formatMathNotation) page.querySelectorAll('.flash-detail-content, .flash-edit-preview').forEach(window.formatMathNotation);
    renderMath(page);
  }

  function toggleFlashcardAnswer() {
    state.flashcardDetailRevealed = !state.flashcardDetailRevealed;
    renderFlashcardDetail();
  }

  function toggleFlashcardEditor() {
    state.flashcardDetailEditing = !state.flashcardDetailEditing;
    state.flashcardEditError = '';
    renderFlashcardDetail();
  }

  function previewFlashcardEdit() {
    const front = $('#flashEditFront')?.value || '';
    const back = $('#flashEditBack')?.value || '';
    const frontPreview = $('#flashEditPreviewFront');
    const backPreview = $('#flashEditPreviewBack');
    if (!frontPreview || !backPreview) return;
    const format = value => escapeHTML(value).replace(/\r?\n/g, '<br>');
    frontPreview.innerHTML = format(front);
    backPreview.innerHTML = format(back);
    if (window.formatMathNotation) {
      window.formatMathNotation(frontPreview);
      window.formatMathNotation(backPreview);
    }
    renderMath(frontPreview);
    renderMath(backPreview);
  }

  function saveFlashcardEdit() {
    const front = $('#flashEditFront')?.value.trim();
    const back = $('#flashEditBack')?.value.trim();
    if (!front || !back) {
      state.flashcardEditError = 'La question et la réponse doivent être renseignées.';
      $('#flashEditError').textContent = state.flashcardEditError;
      return;
    }
    const progress = getFlashProgress();
    const item = progress[state.flashcardDetailId] || {};
    progress[state.flashcardDetailId] = {...item, customCard:{front, back, reset:false, updatedAt:new Date().toISOString()}};
    setFlashProgress(progress);
    state.flashcardDetailEditing = false;
    state.flashcardEditError = '';
    renderFlashcardDetail();
  }

  function restoreFlashcardOriginal() {
    const progress = getFlashProgress();
    const item = progress[state.flashcardDetailId] || {};
    progress[state.flashcardDetailId] = {...item, customCard:{reset:true, updatedAt:new Date().toISOString()}};
    setFlashProgress(progress);
    state.flashcardDetailEditing = false;
    state.flashcardEditError = '';
    renderFlashcardDetail();
  }

  function scheduleFlashcard(previous, rating, today) {
    const quality = [0, 2, 3, 4, 5][rating];
    const previousEase = Math.max(1.3, Math.min(3, Number(previous.easeFactor) || 2.5));
    const easeFactor = Math.round(Math.max(1.3, Math.min(3,
      previousEase + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))) * 100) / 100;
    const previousRepetitions = Math.max(0, Number(previous.repetitions) || 0);
    const repetitions = rating >= 2 ? previousRepetitions + 1 : 0;
    const baseDays = [0, 1, 3, 7, 14][rating];
    const previousDays = Math.max(0, Number(previous.intervalDays) || 0);
    const multiplier = rating === 2 ? 0.8 : rating === 4 ? 1.15 : 1;
    const intervalDays = rating < 2 || !previousRepetitions ? baseDays
      : Math.min(365, Math.max(baseDays, Math.round(previousDays * easeFactor * multiplier)));
    return {
      repetitions, intervalDays, easeFactor, rating,
      lapses: (Number(previous.lapses) || 0) + (rating < 2 ? 1 : 0),
      dueDate:addDaysToDateKey(today, intervalDays),
      lastReviewedDate:today,
      learned:rating >= 3
    };
  }

  function flashcardPriority(card, progress, today) {
    const item = progress[card.id];
    if (!item) return {rank:1, date:''}; // New cards follow due reviews.
    if (isFlashcardDue(item, today)) return {rank:0, date:flashcardDueDate(item)};
    if (item.learned || Number(item.repetitions) > 0) return {rank:3, date:flashcardDueDate(item)};
    return {rank:2, date:flashcardDueDate(item)};
  }

  function getCurrentFlashcards() {
    let cards = getAllFlashcards();
    if (state.flashcardSubject !== 'all') {
      cards = cards.filter(c => c.subject === state.flashcardSubject);
    }
    if (state.flashcardMode === 'due') {
      const fp = getFlashProgress();
      const today = localDateKey();
      const queuedIds = new Set(state.flashcardOrder || []);
      cards = cards.filter(card => queuedIds.has(card.id) && !state.flashcardDeferred.has(card.id) &&
        (!fp[card.id] || isFlashcardDue(fp[card.id], today) || state.flashcardSingleReview));
    }
    if (!Array.isArray(state.flashcardOrder)) {
      const progress = getFlashProgress();
      const today = localDateKey();
      return cards.sort((a, b) => {
        const pa = flashcardPriority(a, progress, today), pb = flashcardPriority(b, progress, today);
        return pa.rank - pb.rank || pa.date.localeCompare(pb.date) || a.chapter.localeCompare(b.chapter, 'fr');
      });
    }

    const cardsById = new Map(cards.map(card => [card.id, card]));
    const ordered = state.flashcardOrder.map(id => cardsById.get(id)).filter(Boolean);
    const orderedIds = new Set(state.flashcardOrder);
    const result = ordered.concat(cards.filter(card => !orderedIds.has(card.id)));
    if (state.flashcardMode !== 'due') return result;
    const progress = getFlashProgress();
    const today = localDateKey();
    const priority = card => progress[card.id]?.lastReviewedDate === today && progress[card.id]?.rating === 0 ? 2
      : progress[card.id] && isFlashcardDue(progress[card.id], today) ? 0 : 1;
    return result.sort((a, b) => priority(a) - priority(b));
  }

  function renderFlashcards() {
    const page = $('#page-flashcards');
    if (state.guidedSession && state.plannedCardsComplete) {
      const next = getDailyPlan().focuses.find(focus => focus.done < focus.target);
      page.innerHTML = `
        <h1 class="ux-header">Flash cards</h1>
        <button class="nav-btn" onclick="App.navigateTo('flash-history')">Suivi et historique</button>
        <section class="session-next" role="status">
          <strong>${state.flashcardDeferred.size ? 'Séance mise en pause pour les fiches difficiles' : 'Flash cards terminées'}</strong>
          ${state.flashcardDeferred.size ? `<p>${state.flashcardDeferred.size} fiche(s) restent à reprendre aujourd’hui. Vous pouvez les retrouver dans « À réviser ».</p>` : ''}
          <p>${next ? `Étape suivante · Cours de ${escapeHTML(next.subjectLabel)} · ${escapeHTML(next.title)}` : 'Les étapes prévues sont terminées.'}</p>
          <button class="ux-primary" onclick="App.continueDailySession()">${next ? 'Apprendre le cours suivant' : 'Voir le bilan de séance'} <i class="fas fa-arrow-right" aria-hidden="true"></i></button>
        </section>`;
      return;
    }
    const cards = getCurrentFlashcards();
    const fp = getFlashProgress();

    // Filter out learned if desired
    const totalCards = cards.length;
    const learnedCount = cards.filter(c => fp[c.id]?.learned).length;
    const today = localDateKey();
    const dueCount = getAllFlashcards().filter(c => isFlashcardDue(fp[c.id], today) && (state.flashcardSubject === 'all' || c.subject === state.flashcardSubject)).length;
    const newCount = cards.filter(c => !fp[c.id]).length;

    if (!cards.length) {
      page.innerHTML = `
        <h1 style="font-size:28px;font-weight:700;margin-bottom:24px"><i class="fas fa-book-open"></i> Flash cards</h1>
        <button class="nav-btn flash-history-link" onclick="App.navigateTo('flash-history')">Suivi et historique</button>
        <div class="glass-card" style="padding:48px;text-align:center;color:var(--text-muted)">
          <i class="fas fa-inbox" style="font-size:48px;margin-bottom:16px;display:block"></i>
          ${state.flashcardMode === 'due' ? 'Bravo, les flash cards prévues pour aujourd’hui sont terminées.' : 'Aucune flash card n’est encore renseignée.'}
          <button class="qcm-filter-btn" style="display:block;margin:18px auto 0" onclick="App.showAllFlashcards()">Voir toutes les flash cards</button>
        </div>`;
      return;
    }

    if (state.flashcardIdx >= cards.length) state.flashcardIdx = 0;
    const card = cards[state.flashcardIdx];
    const isLearned = fp[card.id]?.learned;

    const subjects = getAllSubjects();

    page.innerHTML = `
      <div class="flashcards-page-header"><h1 style="font-size:28px;font-weight:700"><i class="fas fa-book-open"></i> Flash cards</h1>
        <button class="nav-btn" onclick="App.navigateTo('flash-history')"><i class="fas fa-clock-rotate-left" aria-hidden="true"></i> Suivi et historique</button></div>
      <div class="flashcard-controls">
        <select class="qcm-filter" onchange="App.setFlashcardSubject(this.value)" aria-label="Filtrer par matière">
          <option value="all" ${state.flashcardSubject==='all'?'selected':''}>Toutes matières</option>
          ${subjects.map(s => `<option value="${s.key}" ${state.flashcardSubject===s.key?'selected':''}>${s.label}</option>`).join('')}
        </select>
        <span style="font-size:13px;color:var(--text-muted)">${learnedCount}/${totalCards} apprises</span>
        <button class="qcm-filter-btn ${state.flashcardMode==='due'?'active':''}" onclick="App.showDueFlashcards()">À réviser aujourd’hui · ${dueCount}</button>
        <button class="qcm-filter-btn ${state.flashcardMode==='all'?'active':''}" onclick="App.showAllFlashcards()">Toutes · ${totalCards} <span style="color:var(--text-dim)">(${newCount} nouvelles)</span></button>
      </div>
      <p style="font-size:13px;color:var(--text-muted);text-align:center;margin:-10px 0 18px">Retournez la fiche, puis évaluez votre maîtrise. La prochaine révision est calculée automatiquement.</p>
      <div class="flashcard-container">
        <div class="flashcard ${state.flashcardFlipped?'flipped':''}" onclick="App.flipFlashcard()" role="button" aria-pressed="${state.flashcardFlipped}" tabindex="0">
          <div class="glass-card flashcard-face flashcard-front" aria-hidden="${state.flashcardFlipped}">
            <div style="font-size:11px;color:var(--text-dim);margin-bottom:12px">${card.subjectLabel} – ${card.chapter}</div>
            <div style="font-size:11px;color:var(--accent);margin-bottom:10px">${!fp[card.id] ? 'Nouvelle flash card' : (isFlashcardDue(fp[card.id], today) ? (flashcardDueDate(fp[card.id]) && flashcardDueDate(fp[card.id]) < today ? 'En retard' : 'À réviser aujourd’hui') : `Prochaine révision : ${escapeHTML(flashcardDueDate(fp[card.id]) || 'à déterminer')}`)}</div>
            <div class="flashcard-content">${escapeHTML(card.front).replace(/\r?\n/g, '<br>')}</div>
            <div class="flashcard-hint">Touchez pour voir la réponse</div>
          </div>
          <div class="flashcard-face flashcard-back" aria-hidden="${!state.flashcardFlipped}">
            <h3>Réponse</h3>
            <div class="flashcard-content">${escapeHTML(card.back).replace(/\r?\n/g, '<br>')}</div>
          </div>
        </div>
      </div>
      <div class="flashcard-rating" role="group" aria-label="Niveau de maîtrise">
        ${flashcardRatings().map((label, index) => `<button class="flashcard-rating-btn rating-${index}" onclick="App.markFlashcard(${index})">
          <strong>${label}</strong>
        </button>`).join('')}
      </div>
      ${state.flashcardMode === 'due' ? '<button class="flashcard-defer" onclick="App.deferFlashcard()">Passer pour l’instant</button>' : ''}
      <div class="flashcard-counter">${state.flashcardIdx+1} / ${cards.length}</div>
      <div class="question-nav" style="margin-top:16px">
        <button class="nav-btn" onclick="App.prevFlashcard()" ${state.flashcardIdx===0?'disabled':''}>
          <i class="fas fa-chevron-left"></i> Précédente
        </button>
        <button class="nav-btn" onclick="App.shuffleFlashcards()">
          <i class="fas fa-random"></i> Mélanger
        </button>
        <button class="nav-btn" onclick="App.nextFlashcard()" ${state.flashcardIdx>=cards.length-1?'disabled':''}>
          Suivante <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    `;
    if (window.formatMathNotation) page.querySelectorAll('.flashcard-face').forEach(window.formatMathNotation);
    renderMath(page);
    requestAnimationFrame(fitMobileFlashcardMath);
  }

  function fitMobileFlashcardMath() {
    const face = document.querySelector('#page-flashcards .flashcard-face[aria-hidden="false"]');
    if (!face) return;
    face.querySelectorAll('.katex').forEach(math => {
      math.style.zoom = '';
      if (window.innerWidth > 768 || !math.getClientRects().length) return;
      const available = face.clientWidth - parseFloat(getComputedStyle(face).paddingLeft) - parseFloat(getComputedStyle(face).paddingRight);
      const width = math.getBoundingClientRect().width;
      if (width > available && available > 0) math.style.zoom = String(Math.max(.55, available / width));
    });
  }
  window.addEventListener('resize', fitMobileFlashcardMath);

  function flipFlashcard() {
    state.flashcardFlipped = !state.flashcardFlipped;
    const fc = document.querySelector('.flashcard');
    if (fc) {
      fc.classList.toggle('flipped', state.flashcardFlipped);
      fc.setAttribute('aria-pressed', String(state.flashcardFlipped));
      fc.querySelector('.flashcard-front')?.setAttribute('aria-hidden', String(state.flashcardFlipped));
      fc.querySelector('.flashcard-back')?.setAttribute('aria-hidden', String(!state.flashcardFlipped));
      requestAnimationFrame(fitMobileFlashcardMath);
    }
  }

  function markFlashcard(rating) {
    if (!Number.isInteger(rating) || rating < 0 || rating > 4) return;
    const cards = getCurrentFlashcards();
    if (!cards.length) return;
    if (state.flashcardMode !== 'due' && !Array.isArray(state.flashcardOrder)) state.flashcardOrder = cards.map(item => item.id);
    const card = cards[state.flashcardIdx];
    const fp = getFlashProgress();
    const previous = fp[card.id] || {};
    if (previous.lastReviewedDate === localDateKey() && previous.rating !== 0) {
      if (state.flashcardMode !== 'due') nextFlashcard();
      return;
    }
    const today = localDateKey();
    const scheduled = scheduleFlashcard(previous, rating, today);
    if (previous.customCard) scheduled.customCard = previous.customCard;
    scheduled.reviewHistory = [...flashcardReviewHistory(previous), {date:today, rating, dueDate:scheduled.dueDate}];
    fp[card.id] = scheduled;
    setFlashProgress(fp);
    if (state.flashcardMode === 'due') {
      if (state.flashcardSingleReview && rating > 0) {
        state.flashcardSingleReview = false;
        navigateTo('flash-history');
        return;
      }
      if (rating === 0) {
        state.flashcardOrder = (state.flashcardOrder || []).filter(id => id !== card.id).concat(card.id);
      }
      state.flashcardIdx = 0;
      state.flashcardFlipped = false;
      if (state.guidedSession && !getCurrentFlashcards().length) {
        state.plannedCardsComplete = true;
        renderFlashcards();
        return;
      }
      renderFlashcards();
    } else {
      if (state.flashcardIdx < cards.length - 1) nextFlashcard();
      else {
        state.flashcardFlipped = false;
        renderFlashcards();
      }
    }
  }

  function deferFlashcard() {
    const card = getCurrentFlashcards()[state.flashcardIdx];
    if (!card || state.flashcardMode !== 'due') return;
    state.flashcardDeferred.add(card.id);
    state.flashcardIdx = 0;
    state.flashcardFlipped = false;
    if (state.guidedSession && !getCurrentFlashcards().length) state.plannedCardsComplete = true;
    renderFlashcards();
  }

  function nextFlashcard() {
    const cards = getCurrentFlashcards();
    if (state.flashcardIdx < cards.length - 1) {
      state.flashcardIdx++;
      state.flashcardFlipped = false;
      renderFlashcards();
    }
  }
  function prevFlashcard() {
    const cards = getCurrentFlashcards();
    if (state.flashcardIdx > 0 && cards.length) {
      state.flashcardIdx--;
      state.flashcardFlipped = false;
      renderFlashcards();
    }
  }
  function shuffleFlashcards() {
    const cards = getAllFlashcards().filter(card => state.flashcardSubject === 'all' || card.subject === state.flashcardSubject);
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    state.flashcardOrder = cards.map(card => card.id);
    state.flashcardMode = 'all';
    state.flashcardIdx = 0;
    state.flashcardFlipped = false;
    renderFlashcards();
  }
  function setFlashcardSubject(val) {
    state.flashcardSubject = val;
    state.flashcardOrder = null;
    state.flashcardMode = 'all';
    state.flashcardIdx = 0;
    state.flashcardFlipped = false;
    renderFlashcards();
  }

  function showAllFlashcards() {
    state.flashcardMode = 'all';
    state.flashcardOrder = null;
    state.flashcardIdx = 0;
    state.flashcardFlipped = false;
    renderFlashcards();
  }

  function showDueFlashcards() {
    state.flashcardDeferred = new Set();
    const today = localDateKey();
    const progress = getFlashProgress();
    const cards = getAllFlashcards().filter(card =>
      (state.flashcardSubject === 'all' || card.subject === state.flashcardSubject) &&
      isFlashcardDue(progress[card.id], today)
    ).sort((a, b) => flashcardDueDate(progress[a.id]).localeCompare(flashcardDueDate(progress[b.id])));
    state.flashcardMode = 'due';
    state.flashcardOrder = cards.map(card => card.id);
    state.flashcardIdx = 0;
    state.flashcardFlipped = false;
    renderFlashcards();
  }

  // ── Settings ──
  function renderSettings() {
    const page = $('#page-settings');
    const settings = getSettings();
    const cloudConfig = getCloudConfig();

    page.innerHTML = `
      <h1 style="font-size:28px;font-weight:700;margin-bottom:24px"><i class="fas fa-cog"></i> Paramètres</h1>
      <button class="mobile-navigation-shortcut qcm-filter-btn" onclick="App.toggleSidebar()">Ouvrir la navigation complète</button>
      <div class="settings-section">
        <div class="glass-card settings-group no-hover">
          <h3>Profil</h3>
          <div class="setting-row">
            <div class="setting-label">Nom / Prénom<span>Affiché sur le tableau de bord</span></div>
            <div class="setting-input">
        <input type="text" id="settingName" value="${escapeHTML(settings.name||'')}" onchange="App.updateSetting('name', this.value)" aria-label="Nom">
            </div>
          </div>
          <div class="setting-row">
            <div class="setting-label">Date du concours<span>Utilisée pour calculer la charge automatique</span></div>
            <div class="setting-input">
              <input type="date" id="settingDate" value="${escapeHTML(settings.examDate||'')}" onchange="App.updateSetting('examDate', this.value)" aria-label="Date du concours">
            </div>
          </div>
          <div class="setting-row">
            <div class="setting-label">Charge quotidienne<span>Le mode automatique vise la couverture du programme et 10 % de répétitions supplémentaires</span></div>
            <div class="setting-input">
              <select id="settingDailyMinutes" onchange="App.updateDailyMinutes(this.value)" aria-label="Temps de révision quotidien">
                <option value="auto" ${settings.planningMode !== 'manual' ? 'selected' : ''}>Automatique · objectif 110 %</option>
                ${[15,30,45,60,90,120].map(value => `<option value="${value}" ${settings.planningMode === 'manual' && (Number(settings.dailyMinutes)||30)===value?'selected':''}>${value < 60 ? `${value} minutes` : `${value/60} h`}</option>`).join('')}
              </select>
            </div>
          </div>
        </div>

        <div class="glass-card settings-group no-hover">
          <h3>Apparence</h3>
          <div class="setting-row">
            <div class="setting-label">Mode sombre<span>Thème sombre par défaut</span></div>
            <div class="toggle-switch ${settings.theme==='dark'?'active':''}" id="themeToggle" onclick="App.toggleTheme()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();App.toggleTheme();}" role="switch" aria-checked="${settings.theme==='dark'}" aria-label="Basculer le thème" tabindex="0"></div>
          </div>
        </div>

        <div class="glass-card settings-group no-hover" id="cloudSettings">
          <h3><i class="fas fa-cloud"></i> Compte et sauvegarde</h3>
          <p>${cloudSessionReady ? 'Ajoutez GitHub ou Google à votre profil pour pouvoir vous connecter avec l’un ou l’autre.' : 'Connectez-vous avec GitHub ou Google. Votre progression sera synchronisée sur vos appareils.'}</p>
          <div class="setting-row">
            <div class="setting-label">Synchronisation automatique<span>Envoyer les changements après leur enregistrement local</span></div>
            <div class="toggle-switch ${cloudConfig.autoSync?'active':''}" id="cloudAutoToggle" onclick="App.toggleAutoSync()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();App.toggleAutoSync();}" role="switch" aria-checked="${cloudConfig.autoSync}" aria-label="Synchronisation automatique" tabindex="0"></div>
          </div>
          <div class="data-actions" style="margin-top:12px;flex-wrap:wrap">
<button class="data-btn" onclick="App.loginCloud()"><i class="fab fa-github"></i> ${cloudSessionReady ? 'Lier GitHub au profil' : 'Se connecter avec GitHub'}</button><button class="data-btn" onclick="App.loginCloud('google')"><i class="fab fa-google"></i> ${cloudSessionReady ? 'Lier Google au profil' : 'Se connecter avec Google'}</button>
            <button class="data-btn" onclick="App.syncFromCloud(true)"><i class="fas fa-cloud-arrow-down"></i> Restaurer la sauvegarde</button>
          </div>
          <p class="data-status" id="cloudStatusText" role="status" aria-live="polite"></p>
          <div class="account-exit-row">
            <div class="setting-label">Quitter le compte<span>Revenir à l’utilisation sur cet appareil.</span></div>
            <button class="account-exit-btn" onclick="App.logoutCloud()"><i class="fas fa-right-from-bracket" aria-hidden="true"></i> Se déconnecter</button>
          </div>
          <p class="cloud-details">La progression reste disponible hors ligne sur cet appareil. Connectez-vous avec GitHub ou Google pour la synchroniser entre appareils ; la configuration Appwrite est décrite dans README.md.</p>
        </div>

        <div class="glass-card settings-group no-hover">
          <h3>Données</h3>
          <div class="setting-row">
            <div class="setting-label">Sauvegarder la progression<span>Exporter ou restaurer vos données depuis un fichier JSON</span></div>
            <div class="data-actions">
              <button class="data-btn" onclick="App.exportProgress()"><i class="fas fa-download"></i> Exporter</button>
              <button class="data-btn" id="progressImportButton" onclick="document.getElementById('progressImportFile').click()"><i class="fas fa-upload"></i> Importer</button>
              <input type="file" id="progressImportFile" accept=".json,application/json" onchange="App.importProgress(this)" hidden>
            </div>
          </div>
          ${REVIEW_MODE ? '<p class="review-mode-note" role="note">Aperçu local avec données de démonstration.</p>' : ''}
          <p class="data-status" id="dataStatus" role="status" aria-live="polite"></p>
          <div class="setting-row">
            <div class="setting-label">Réinitialiser la progression<span>Effacer toutes les réponses et les scores</span></div>
            <button class="danger-btn" onclick="App.confirmReset()">
              <i class="fas fa-trash"></i> Réinitialiser
            </button>
          </div>
        </div>

        <div class="glass-card about-exam no-hover">
          <h3><i class="fas fa-info-circle"></i> À propos du concours ENAC EPL/S</h3>
          <p>Le concours EPL/S (Élève Pilote de Ligne sélection Science) de l'ENAC est un concours d'entrée pour la formation de pilotes de ligne.</p>
          <ul>
            <li><strong>Mathématiques :</strong> 36 questions, 24 au choix – 2h – coefficient 4</li>
            <li><strong>Physique :</strong> 36 questions, 24 au choix – 2h – coefficient 4</li>
            <li><strong>Anglais :</strong> 80 questions – 2h – coefficient 3</li>
          </ul>
          <p style="margin-top:12px">En mathématiques et physique, chaque question peut avoir 1 ou 2 bonnes réponses parmi 5 propositions. En anglais, une seule bonne réponse par question.</p>
          <p><strong>Barème :</strong> Bonne réponse = +1 point | Mauvaise réponse = -0.5 point | Pas de réponse = 0</p>
        </div>
      </div>
    `;
  }

  // ── Progress backup ──
  const BACKUP_FORMAT = 'enac-epl-s-progress';
  const BACKUP_VERSION = 2;
  const BACKUP_KEYS = ['progress', 'settings', 'exams', 'streak', 'flash', 'activity', 'dailyPlan', 'generalReviews'];

  function setDataStatus(message, kind = '') {
    const status = $('#dataStatus');
    if (!status) return;
    status.textContent = message;
    status.dataset.kind = kind;
  }

  function exportProgress() {
    try {
      const data = {};
      BACKUP_KEYS.forEach(name => {
        const raw = localStorage.getItem(SK[name]);
        data[name] = raw === null ? null : JSON.parse(raw);
      });
      const backup = {
        format: BACKUP_FORMAT,
        version: BACKUP_VERSION,
        exportedAt: new Date().toISOString(),
        localUpdatedAt: getCloudConfig().localUpdatedAt || new Date().toISOString(),
        data
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `progression-enac-${localDateKey()}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setDataStatus('Sauvegarde téléchargée. Conservez ce fichier pour restaurer votre progression.', 'success');
    } catch (error) {
      setDataStatus('La sauvegarde n’a pas pu être créée. Vérifiez que le stockage du navigateur est disponible.', 'error');
    }
  }

  function validateBackup(backup) {
    if (!backup || typeof backup !== 'object' || Array.isArray(backup) ||
        backup.format !== BACKUP_FORMAT || ![1, BACKUP_VERSION].includes(backup.version)) {
      throw new Error('incompatible');
    }
    const data = backup.data;
    if (!data || typeof data !== 'object' || Array.isArray(data) ||
        BACKUP_KEYS.filter(key => !(backup.version === 1 && key === 'generalReviews')).some(key => !Object.prototype.hasOwnProperty.call(data, key))) {
      throw new Error('incompatible');
    }
    if (backup.version === 1 && !Object.prototype.hasOwnProperty.call(data, 'generalReviews')) data.generalReviews = null;
    const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
    if (!(data.progress === null || isRecord(data.progress)) ||
        !(data.settings === null || isRecord(data.settings)) ||
        !(data.exams === null || Array.isArray(data.exams)) ||
        !(data.streak === null || isRecord(data.streak)) ||
        !(data.flash === null || isRecord(data.flash)) ||
        !(data.activity === null || Array.isArray(data.activity)) ||
        !(data.dailyPlan === null || isRecord(data.dailyPlan)) ||
        !(data.generalReviews === null || Array.isArray(data.generalReviews))) {
      throw new Error('incompatible');
    }
    return data;
  }

  async function importProgress(input) {
    if (REVIEW_MODE) {
      input.value = '';
      setDataStatus('Importation désactivée dans l’aperçu local.', 'error');
      return;
    }
    const file = input.files && input.files[0];
    if (!file) return;
    try {
      let parsed;
      try {
        parsed = JSON.parse(await file.text());
      } catch {
        throw new Error('invalid');
      }
      let data;
      try {
        data = validateBackup(parsed);
      } catch {
        throw new Error('incompatible');
      }

      const previous = {};
      BACKUP_KEYS.forEach(name => { previous[name] = localStorage.getItem(SK[name]); });
      try {
        BACKUP_KEYS.forEach(name => {
          if (data[name] === null) localStorage.removeItem(SK[name]);
          else localStorage.setItem(SK[name], JSON.stringify(data[name]));
        });
      } catch (error) {
        let restored = true;
        BACKUP_KEYS.forEach(name => {
          try {
            if (previous[name] === null) localStorage.removeItem(SK[name]);
            else localStorage.setItem(SK[name], previous[name]);
          } catch { restored = false; }
        });
        throw new Error(restored ? 'storage' : 'rollback');
      }

      markLocalModified();
      scheduleCloudSync();

      const settings = getSettings();
      document.documentElement.setAttribute('data-theme', settings.theme || 'dark');
      buildSidebar();
      renderSettings();
      if (state.currentPage === 'dashboard') renderDashboard();
      else if (state.currentPage === 'tree') renderTree();
      else if (state.currentPage === 'stats') renderStats();
      else if (state.currentPage === 'plan') renderStudyPlan();
      else if (state.currentPage === 'general-reviews') renderGeneralReviews();
      setDataStatus('Progression restaurée avec succès.', 'success');
    } catch (error) {
      if (error.message === 'incompatible') {
        setDataStatus('Import impossible : ce fichier est incompatible ou incomplet. Aucune donnée n’a été modifiée.', 'error');
      } else if (error.message === 'storage') {
        setDataStatus('Import impossible : le navigateur n’a pas pu enregistrer les données. Vos données précédentes ont été conservées.', 'error');
      } else if (error.message === 'rollback') {
        setDataStatus('Import impossible : le stockage du navigateur est saturé et la restauration automatique a échoué. Vérifiez vos données avant de continuer.', 'error');
      } else {
        setDataStatus('Import impossible : le fichier est illisible ou ne contient pas un JSON valide. Aucune donnée n’a été modifiée.', 'error');
      }
    } finally {
      input.value = '';
    }
  }

  // ── Cloud Sync (Appwrite) ──
  function getCloudConfig() {
    try {
      const raw = localStorage.getItem(SK.cloud);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        token: parsed.token || '',
        gistId: parsed.gistId || '',
        autoSync: parsed.autoSync !== false,
        autoSyncAccountId: parsed.autoSyncAccountId || null,
        lastSyncAt: parsed.lastSyncAt || null,
        lastRemoteRevision: parsed.lastRemoteRevision || null,
        localUpdatedAt: parsed.localUpdatedAt || null,
        accountId: parsed.accountId || null
      };
    } catch {
      return { token: '', gistId: '', autoSync: true, lastSyncAt: null, localUpdatedAt: null, accountId: null };
    }
  }

  function setCloudConfig(cfg) {
    try { localStorage.setItem(SK.cloud, JSON.stringify(cfg)); } catch {}
  }

  function markLocalModified() {
    const cfg = getCloudConfig();
    cfg.localUpdatedAt = new Date().toISOString();
    setCloudConfig(cfg);
    state.cloudDirty = true;
  }

  function updateCloudBadge(status, label) {
    const badge = $('#cloudStatusBadge');
    if (badge) {
      badge.className = 'cloud-badge' + (status ? ' ' + status : '');
      const icon = status === 'syncing' ? 'fa-sync fa-spin' : status === 'error' ? 'fa-exclamation-triangle' : status === 'synced' ? 'fa-cloud-check' : 'fa-cloud';
      badge.innerHTML = `<i class="fas ${icon === 'fa-cloud-check' ? 'fa-cloud' : icon}"></i> <span>${escapeHTML(label)}</span>`;
    }
    const textEl = $('#cloudStatusText');
    if (textEl && label) {
      textEl.textContent = label;
      textEl.dataset.kind = status === 'error' ? 'error' : status === 'synced' ? 'success' : '';
    }
  }

  function buildBackupPayload() {
    const data = {};
    BACKUP_KEYS.forEach(name => {
      const raw = localStorage.getItem(SK[name]);
      data[name] = raw === null ? null : JSON.parse(raw);
    });
    return {
      format: BACKUP_FORMAT,
      version: BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      localUpdatedAt: getCloudConfig().localUpdatedAt || new Date().toISOString(),
      data
    };
  }

  function applyCloudBackup(parsed, { markSynced = true, accountId = cloudUser?.$id || null } = {}) {
    const data = validateBackup(parsed);
    state.restoringCloud = true;
    try {
      BACKUP_KEYS.forEach(name => {
        if (data[name] === null) localStorage.removeItem(SK[name]);
        else localStorage.setItem(SK[name], JSON.stringify(data[name]));
      });
      const cfg = getCloudConfig();
      cfg.localUpdatedAt = parsed.localUpdatedAt || parsed.exportedAt || new Date().toISOString();
      cfg.lastSyncAt = markSynced ? new Date().toISOString() : null;
      cfg.lastRemoteRevision = markSynced ? (parsed.exportedAt || null) : null;
      cfg.accountId = accountId;
      setCloudConfig(cfg);
      if (!markSynced) state.cloudDirty = true;
      const settings = getSettings();
      document.documentElement.setAttribute('data-theme', settings.theme || 'dark');
      buildSidebar();
      if (state.currentPage === 'dashboard') renderDashboard();
      else if (state.currentPage === 'tree') renderTree();
      else if (state.currentPage === 'stats') renderStats();
      else if (state.currentPage === 'plan') renderStudyPlan();
      else if (state.currentPage === 'general-reviews') renderGeneralReviews();
      else if (state.currentPage === 'program') renderProgram();
      else if (state.currentPage === 'settings') renderSettings();
    } finally {
      state.restoringCloud = false;
    }
  }

  let cloudUser = null;
  let cloudSessionReady = false;
  let initialCloudSyncPending = false;
  let initialCloudHasLocalData = false;
  const APPWRITE = window.APPWRITE_CONFIG || {};
  const appwriteReady = () => !REVIEW_MODE && APPWRITE.endpoint && !APPWRITE.endpoint.includes('<') && APPWRITE.projectId && !APPWRITE.projectId.includes('<') && APPWRITE.databaseId && !APPWRITE.databaseId.includes('<') && APPWRITE.tableId && !APPWRITE.tableId.includes('<');
  const appwriteHeaders = () => ({ 'X-Appwrite-Project': APPWRITE.projectId, 'Content-Type': 'application/json' });
  const appwriteUrl = path => `${APPWRITE.endpoint.replace(/\/$/, '')}${path}`;
  const fallbackKey = () => 'enac_appwrite_session_' + APPWRITE.projectId;
  const oauthStateKey = () => 'enac_oauth_state_' + APPWRITE.projectId;

  async function appwriteFetch(path, options = {}) {
    let fallback = '';
    try { fallback = localStorage.getItem(fallbackKey()) || ''; } catch {}
    const response = await fetch(appwriteUrl(path), {
      credentials: 'include', ...options,
      headers: { ...appwriteHeaders(), ...(fallback ? {'X-Fallback-Cookies':fallback} : {}), ...(options.headers || {}) }
    });
    const nextFallback = response.headers.get('X-Fallback-Cookies');
    if (response.ok && nextFallback) {
      try { localStorage.setItem(fallbackKey(), nextFallback); } catch {}
    }
    return response;
  }

  async function appwriteRequest(path, options = {}) {
    const response = await appwriteFetch(path, options);
    if (!response.ok) {
      let detail = '';
      try { detail = (await response.json()).message || ''; } catch {}
      throw new Error(detail || `Appwrite (${response.status})`);
    }
    return response.status === 204 ? null : response.json();
  }

  async function getCloudUser() {
    if (!appwriteReady()) throw new Error('Configurez les identifiants Appwrite dans appwrite-config.js.');
    cloudUser = await appwriteRequest('/account');
    cloudSessionReady = true;
    const cfg = getCloudConfig();
    // Older versions stored the preference globally on the device.
    if (cfg.autoSyncAccountId !== cloudUser.$id) {
      cfg.autoSync = true;
      cfg.autoSyncAccountId = cloudUser.$id;
      setCloudConfig(cfg);
    }
    return cloudUser;
  }

  function loginCloud(provider = 'github') {
    if (REVIEW_MODE) {
      updateCloudBadge('offline', 'Connexion désactivée dans l’aperçu local.');
      return;
    }
    if (!appwriteReady()) {
      updateCloudBadge('error', 'Configuration Appwrite nécessaire — consultez README.md.');
      return;
    }
    if (!['github', 'google'].includes(provider)) throw new Error('Fournisseur de connexion non pris en charge.');
    const nonce = Array.from(crypto.getRandomValues(new Uint8Array(24)), n => n.toString(16).padStart(2, '0')).join('');
    try { sessionStorage.setItem(oauthStateKey(), nonce); }
    catch { updateCloudBadge('error', 'Connexion impossible sans stockage de session dans ce navigateur.'); return; }
    const base = `${location.origin}${location.pathname}`;
    if (cloudSessionReady) {
      const callback = new URL(base);
      callback.searchParams.set('oauth', 'linked');
      callback.searchParams.set('provider', provider);
      callback.searchParams.set('state', nonce);
      const failure = new URL(base);
      failure.searchParams.set('oauth', 'failed');
      failure.searchParams.set('provider', provider);
      failure.searchParams.set('state', nonce);
      const url = new URL(appwriteUrl(`/account/sessions/oauth2/${provider}`));
      url.searchParams.set('project', APPWRITE.projectId);
      url.searchParams.set('success', callback.toString());
      url.searchParams.set('failure', failure.toString());
      location.assign(url.toString());
      return;
    }
    const url = new URL(appwriteUrl(`/account/tokens/oauth2/${provider}`));
    url.searchParams.set('project', APPWRITE.projectId);
    url.searchParams.set('success', base);
    url.searchParams.set('failure', base + '?oauth=failed');
    url.searchParams.set('state', nonce);
    location.assign(url.toString());
  }

  async function completeOAuth() {
    const url = new URL(location.href);
    const params = url.searchParams;
    const userId = params.get('userId') || params.get('tokenId');
    const secret = params.get('secret');
    const oauthResult = params.get('oauth');
    const linkedProvider = oauthResult === 'linked' && ['github', 'google'].includes(params.get('provider'))
      ? params.get('provider')
      : '';
    const failed = oauthResult === 'failed';
    if (!userId && !secret && !failed && oauthResult !== 'linked') return '';
    const returnedState = params.get('state');
    let expected = '';
    try {
      expected = sessionStorage.getItem(oauthStateKey()) || '';
      sessionStorage.removeItem(oauthStateKey());
    } catch {}
    ['tokenId','userId','secret','state','oauth','provider'].forEach(key => params.delete(key));
    history.replaceState(null, '', url.pathname + url.search + url.hash);
    if (oauthResult === 'linked') {
      if (!linkedProvider || !expected || returnedState !== expected) {
        return 'Retour de liaison invalide. Réessayez depuis les paramètres.';
      }
      return `linked:${linkedProvider}`;
    }
    if (failed || !userId || !secret || !expected || returnedState !== expected) {
      return 'Connexion annulée ou retour invalide. Réessayez depuis les paramètres.';
    }
    try {
      await appwriteRequest('/account/sessions/token', {method:'POST', body:JSON.stringify({userId, secret})});
      return '';
    } catch {
      return 'Impossible de terminer la connexion. Réessayez avec votre fournisseur.';
    }
  }

  async function saveCloudDocument(payload) {
    const user = cloudUser || await getCloudUser();
    const path = `/tablesdb/${encodeURIComponent(APPWRITE.databaseId)}/tables/${encodeURIComponent(APPWRITE.tableId)}/rows`;
    const permissions = [`read("user:${user.$id}")`, `update("user:${user.$id}")`, `delete("user:${user.$id}")`];
    const data = { data: { backup: JSON.stringify(payload) }, permissions };
    const rowPath = `${path}/${encodeURIComponent(user.$id)}`;
    const existing = await appwriteFetch(rowPath);
    if (existing.ok) {
      await appwriteRequest(rowPath, { method: 'PATCH', body: JSON.stringify(data) });
    } else if (existing.status === 404) {
      await appwriteRequest(path, { method: 'POST', body: JSON.stringify({ rowId: user.$id, ...data }) });
    } else {
      let detail = '';
      try { detail = (await existing.json()).message || ''; } catch {}
      throw new Error(detail || `Appwrite (${existing.status})`);
    }
  }

  async function readCloudDocument() {
    const user = cloudUser || await getCloudUser();
    const path = `/tablesdb/${encodeURIComponent(APPWRITE.databaseId)}/tables/${encodeURIComponent(APPWRITE.tableId)}/rows/${encodeURIComponent(user.$id)}`;
    const response = await appwriteFetch(path);
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Impossible de lire la sauvegarde Appwrite (${response.status}).`);
    const document = await response.json();
    const backupText = document.backup ?? document.data?.backup;
    if (typeof backupText !== 'string') throw new Error('La sauvegarde Appwrite est vide ou illisible.');
    return JSON.parse(backupText);
  }

  const LOCAL_ACCOUNT_CACHE_PREFIX = 'enac_local_account_';

  function hasStudyData(data = {}) {
    const progress = data.progress && typeof data.progress === 'object' ? data.progress : {};
    return Object.values(progress).some(item => item && (item.answered || item.lastAttempt || item.attempts?.length)) ||
      (Array.isArray(data.exams) && data.exams.length > 0) ||
      Object.keys(data.flash && typeof data.flash === 'object' ? data.flash : {}).length > 0 ||
      (Array.isArray(data.activity) && data.activity.length > 0) ||
      Number(data.streak?.count || 0) > 0;
  }

  function hasMeaningfulSettings(settings) {
    if (!settings || typeof settings !== 'object') return false;
    return Boolean((settings.name && settings.name !== 'Élève') || settings.examDate ||
      (Number(settings.dailyMinutes) && Number(settings.dailyMinutes) !== 30) || settings.theme === 'light');
  }

  function sameSavedProfile(localSettings, cloudSettings) {
    if (!localSettings || !cloudSettings) return false;
    const localName = String(localSettings.name || '').trim().toLocaleLowerCase('fr');
    const cloudName = String(cloudSettings.name || '').trim().toLocaleLowerCase('fr');
    const localDate = localSettings.examDate || '';
    const cloudDate = cloudSettings.examDate || '';
    return (localName && localName !== 'élève' || localDate) && localName === cloudName && localDate === cloudDate;
  }

  function mergeCloudBackups(cloudBackup, localBackup, preferLocalSettings = false) {
    const cloud = validateBackup(cloudBackup);
    const local = validateBackup(localBackup);
    const progress = { ...(cloud.progress || {}) };
    Object.entries(local.progress || {}).forEach(([id, localItem]) => {
      const cloudItem = progress[id];
      if (!cloudItem) {
        progress[id] = localItem;
        return;
      }
      const attempts = new Map();
      [cloudItem, localItem].forEach(item => (Array.isArray(item.attempts) ? item.attempts : []).forEach(attempt => {
        const key = attempt?.lastAttempt || JSON.stringify(attempt);
        attempts.set(key, attempt);
      }));
      const itemTime = item => Date.parse(item?.updatedAt || item?.lastAttempt || item?.attempts?.at(-1)?.lastAttempt || 0) || 0;
      const latest = itemTime(localItem) > itemTime(cloudItem) ? localItem : cloudItem;
      progress[id] = { ...latest, attempts: [...attempts.values()].sort((a, b) => Date.parse(a?.lastAttempt || 0) - Date.parse(b?.lastAttempt || 0)).slice(-30) };
    });

    const exams = new Map();
    [...(cloud.exams || []), ...(local.exams || [])].forEach(exam => {
      const key = `${exam.date || ''}|${exam.subjectKey || exam.subject || ''}|${exam.score ?? ''}`;
      if (!exams.has(key)) exams.set(key, exam);
    });

    const aliases = (typeof window !== 'undefined' && window.ENAC_FLASHCARD_ID_ALIASES) || {};
    const resolveId = id => {
      let cur = id;
      const seen = new Set();
      while (aliases[cur] && !seen.has(cur)) { seen.add(cur); cur = aliases[cur]; }
      return cur;
    };
    const mergeHistory = (a, b) => {
      const list = item => Array.isArray(item?.reviewHistory)
        ? item.reviewHistory
        : (/^\d{4}-\d{2}-\d{2}$/.test(item?.lastReviewedDate || '')
          ? [{date:item.lastReviewedDate, rating:item.rating, dueDate:item.dueDate || ''}] : []);
      const map = new Map();
      [...list(a), ...list(b)].forEach(e => {
        if (!e || !e.date) return;
        const k = `${e.date}|${e.rating ?? ''}|${e.dueDate || ''}`;
        if (!map.has(k)) map.set(k, e);
      });
      return [...map.values()].sort((x, y) => (x.date || '').localeCompare(y.date || ''));
    };
    const flash = {};
    const applyFlash = (rawId, item) => {
      if (!item) return;
      const id = resolveId(rawId);
      const existing = flash[id];
      const existingEdit = existing?.customCard;
      const incomingEdit = item.customCard;
      const editedItem = Date.parse(incomingEdit?.updatedAt || 0) > Date.parse(existingEdit?.updatedAt || 0)
        ? incomingEdit : existingEdit || incomingEdit;
      const reviewHistory = mergeHistory(existing, item);
      let merged;
      if (!existing || (item.lastReviewedDate || '') > (existing.lastReviewedDate || '')) {
        merged = {...item};
      } else if (item.lastReviewedDate === existing.lastReviewedDate) {
        merged = {
          ...existing,
          repetitions: Math.max(Number(existing.repetitions) || 0, Number(item.repetitions) || 0),
          intervalDays: Math.max(Number(existing.intervalDays) || 0, Number(item.intervalDays) || 0),
          learned: Boolean(existing.learned || item.learned)
        };
      } else {
        merged = {...existing};
      }
      if (editedItem) merged.customCard = editedItem;
      if (reviewHistory.length) merged.reviewHistory = reviewHistory;
      flash[id] = merged;
    };
    Object.entries(cloud.flash || {}).forEach(([id, item]) => applyFlash(id, item));
    Object.entries(local.flash || {}).forEach(([id, item]) => applyFlash(id, item));

    const activity = new Map();
    [...(cloud.activity || []), ...(local.activity || [])].forEach(item => {
      const key = `${item.time || ''}|${item.type || ''}|${item.text || ''}|${item.correct ?? ''}`;
      if (!activity.has(key)) activity.set(key, item);
    });
    const cloudStreak = cloud.streak || {};
    const localStreak = local.streak || {};
    const streak = (localStreak.lastDate || '') > (cloudStreak.lastDate || '')
      ? localStreak
      : (localStreak.lastDate || '') === (cloudStreak.lastDate || '')
        ? { ...cloudStreak, count: Math.max(Number(cloudStreak.count) || 0, Number(localStreak.count) || 0) }
        : cloudStreak;

    const now = new Date().toISOString();
    return {
      format: BACKUP_FORMAT,
      version: BACKUP_VERSION,
      exportedAt: now,
      localUpdatedAt: now,
      data: {
        progress,
        settings: (preferLocalSettings ? local.settings : cloud.settings) || cloud.settings || local.settings || null,
        exams: [...exams.values()].sort((a, b) => Date.parse(a.date || 0) - Date.parse(b.date || 0)),
        streak,
        flash,
        activity: [...activity.values()].sort((a, b) => Date.parse(b.time || 0) - Date.parse(a.time || 0)).slice(0, 50),
        generalReviews: [...new Map([...(cloud.generalReviews || []), ...(local.generalReviews || [])]
          .map(item => [item.id, item])).values()],
        dailyPlan: cloud.dailyPlan || local.dailyPlan || null
      }
    };
  }

  function accountCacheKey(accountId) {
    return `${LOCAL_ACCOUNT_CACHE_PREFIX}${encodeURIComponent(accountId || 'guest')}`;
  }

  function cacheLocalAccount(accountId) {
    if (!SYNCED_KEYS.some(key => localStorage.getItem(key) !== null)) return true;
    try {
      localStorage.setItem(accountCacheKey(accountId), JSON.stringify(buildBackupPayload()));
      return true;
    } catch { return false; }
  }

  function getCachedAccountBackup(accountId) {
    try {
      const raw = localStorage.getItem(accountCacheKey(accountId));
      if (!raw) return null;
      const backup = JSON.parse(raw);
      validateBackup(backup);
      return backup;
    } catch { return null; }
  }

  function clearSyncedLocalData() {
    const wasRestoring = state.restoringCloud;
    state.restoringCloud = true;
    try {
      SYNCED_KEYS.forEach(key => localStorage.removeItem(key));
      document.documentElement.setAttribute('data-theme', getSettings().theme || 'dark');
      buildSidebar();
      if (state.currentPage === 'dashboard') renderDashboard();
      else if (state.currentPage === 'tree') renderTree();
      else if (state.currentPage === 'stats') renderStats();
      else if (state.currentPage === 'plan') renderStudyPlan();
      else if (state.currentPage === 'general-reviews') renderGeneralReviews();
      else if (state.currentPage === 'program') renderProgram();
      else if (state.currentPage === 'settings') renderSettings();
    } finally {
      state.restoringCloud = wasRestoring;
    }
  }

  function scheduleCloudSync() {
    const cfg = getCloudConfig();
    if (!cloudSessionReady || !cfg.autoSync || cfg.accountId !== cloudUser?.$id) return;
    if (state.cloudTimer) clearTimeout(state.cloudTimer);
    state.cloudTimer = setTimeout(() => { syncToCloud(false); }, 2500);
  }

  let cloudUploadInFlight = false;
  async function syncToCloud(manual = false) {
    if (!cloudSessionReady) {
      if (manual) updateCloudBadge('error', 'Connectez-vous avec GitHub ou Google pour synchroniser.');
      return false;
    }
    const activeConfig = getCloudConfig();
    const accountId = cloudUser.$id;
    if (activeConfig.accountId !== cloudUser?.$id) {
      if (manual) updateCloudBadge('error', 'La progression locale doit d’abord être associée au compte actif.');
      return false;
    }
    if (!manual && !activeConfig.autoSync) return false;
    if (cloudUploadInFlight) return false;
    cloudUploadInFlight = true;
    updateCloudBadge('syncing', 'Synchronisation…');
    try {
      // Rechercher une sauvegarde plus récente avant de remplacer la ligne distante.
      const remote = await readCloudDocument();
      if (cloudUser?.$id !== accountId || getCloudConfig().accountId !== accountId) return false;
      if (remote && (!activeConfig.lastRemoteRevision || remote.exportedAt !== activeConfig.lastRemoteRevision)) {
        const merged = mergeCloudBackups(remote, buildBackupPayload(), true);
        applyCloudBackup(merged, { markSynced: false, accountId: cloudUser.$id });
      }
      const payload = buildBackupPayload();
      await saveCloudDocument(payload);
      if (cloudUser?.$id !== accountId || getCloudConfig().accountId !== accountId) return false;
      const cfg = getCloudConfig();
      cfg.lastSyncAt = new Date().toISOString();
      cfg.lastRemoteRevision = payload.exportedAt;
      if (!cfg.localUpdatedAt) cfg.localUpdatedAt = payload.localUpdatedAt;
      cfg.accountId = cloudUser.$id;
      setCloudConfig(cfg);
      state.cloudDirty = cfg.localUpdatedAt !== payload.localUpdatedAt;
      if (!state.cloudDirty) {
        try { localStorage.removeItem(accountCacheKey(cloudUser.$id)); } catch {}
        updateCloudBadge('synced', 'Progression synchronisée');
      } else {
        updateCloudBadge('syncing', 'Nouvelles modifications en attente');
        scheduleCloudSync();
      }
      return true;
    } catch (error) {
      updateCloudBadge('error', `Erreur sync : ${error.message}`);
      return false;
    } finally {
      cloudUploadInFlight = false;
    }
  }

  async function syncFromCloud(manual = false) {
    try {
      if (!cloudSessionReady) await getCloudUser();
      const backup = await readCloudDocument();
      const cfg = getCloudConfig();
      const accountId = cloudUser.$id;
      const hasLocalData = initialCloudSyncPending
        ? initialCloudHasLocalData
        : SYNCED_KEYS.some(key => localStorage.getItem(key) !== null);
      const localBackup = buildBackupPayload();
      const cloudData = backup ? validateBackup(backup) : null;
      const legacyAccountMatch = Boolean(!cfg.accountId && cfg.lastSyncAt && cloudData &&
        sameSavedProfile(localBackup.data.settings, cloudData.settings));
      if (legacyAccountMatch) {
        cfg.accountId = accountId;
        setCloudConfig(cfg);
      }
      const legacyAccountUnclear = Boolean(!cfg.accountId && cfg.lastSyncAt && !legacyAccountMatch);
      const hasKnownOtherAccount = Boolean((cfg.accountId && cfg.accountId !== accountId) || legacyAccountUnclear);

      if (hasKnownOtherAccount) {
        if (!cacheLocalAccount(cfg.accountId || 'legacy')) {
          updateCloudBadge('error', 'Changement de compte suspendu : impossible de protéger la progression locale. Libérez de l’espace ou exportez la sauvegarde avant de réessayer.');
          return false;
        }
        if (manual && backup) {
          applyCloudBackup(backup, { accountId });
          updateCloudBadge('synced', 'Progression restaurée');
          return true;
        }
        const cachedForAccount = getCachedAccountBackup(accountId);
        if (backup) {
          if (cachedForAccount && hasStudyData(validateBackup(cachedForAccount))) {
            const merged = mergeCloudBackups(backup, cachedForAccount, false);
            applyCloudBackup(merged, { markSynced: false, accountId });
            if (getCloudConfig().autoSync) await syncToCloud(false);
            else updateCloudBadge('', 'Progression fusionnée sur cet appareil ; synchronisation automatique désactivée.');
          } else {
            applyCloudBackup(backup, { accountId });
            updateCloudBadge('synced', 'Progression restaurée pour ce compte');
          }
          return true;
        }
        if (cachedForAccount) {
          applyCloudBackup(cachedForAccount, { markSynced: false, accountId });
          if (getCloudConfig().autoSync) await syncToCloud(false);
          else updateCloudBadge('', 'Progression locale restaurée ; synchronisation automatique désactivée.');
          return true;
        }
        clearSyncedLocalData();
        const nextConfig = getCloudConfig();
        nextConfig.accountId = accountId;
        nextConfig.lastSyncAt = null;
        nextConfig.lastRemoteRevision = null;
        nextConfig.localUpdatedAt = null;
        nextConfig.autoSync = true;
        setCloudConfig(nextConfig);
        if (nextConfig.autoSync) await syncToCloud(false);
        if (manual || legacyAccountUnclear) updateCloudBadge('', 'Aucune sauvegarde Cloud pour ce compte ; les données locales précédentes ont été conservées sur cet appareil.');
        return false;
      }

      if (!backup) {
        const cachedForAccount = getCachedAccountBackup(accountId);
        if (cachedForAccount) {
          applyCloudBackup(cachedForAccount, { markSynced: false, accountId });
          if (getCloudConfig().autoSync) await syncToCloud(false);
          else updateCloudBadge('', 'Progression locale restaurée ; synchronisation automatique désactivée.');
          return true;
        }
        const nextConfig = getCloudConfig();
        nextConfig.accountId = accountId;
        nextConfig.lastRemoteRevision = null;
        // A newly linked account starts with automatic synchronization enabled.
        if (cfg.accountId !== accountId) nextConfig.autoSync = true;
        setCloudConfig(nextConfig);
        if (nextConfig.autoSync || manual) return await syncToCloud(manual);
        updateCloudBadge('', 'Aucune sauvegarde Cloud pour ce compte.');
        return true;
      }

      if (manual) {
        applyCloudBackup(backup, { accountId });
        updateCloudBadge('synced', 'Progression restaurée');
        return true;
      }

      const cloudTime = Date.parse(backup.localUpdatedAt || backup.exportedAt || 0) || 0;
      const localTime = Date.parse(cfg.localUpdatedAt || 0) || 0;
      const sameAccount = cfg.accountId === accountId;
      if (!sameAccount) {
        const localHasWork = hasStudyData(localBackup.data);
        const localHasSettings = hasMeaningfulSettings(localBackup.data.settings);
        if (localHasWork || localHasSettings) {
          const merged = mergeCloudBackups(backup, localBackup, localHasSettings && localTime > cloudTime);
          applyCloudBackup(merged, { markSynced: false, accountId });
          if (getCloudConfig().autoSync) await syncToCloud(false);
          else updateCloudBadge('', 'Progression hors ligne fusionnée sur cet appareil ; synchronisation automatique désactivée.');
        } else {
          applyCloudBackup(backup, { accountId });
          updateCloudBadge('synced', 'Progression restaurée');
        }
        return true;
      }

      const lastSyncTime = Date.parse(cfg.lastSyncAt || 0) || 0;
      const localChanged = hasLocalData && localTime > lastSyncTime;
      const cloudChanged = cfg.lastRemoteRevision
        ? backup.exportedAt !== cfg.lastRemoteRevision
        : cloudTime > lastSyncTime;
      if (localChanged && cloudChanged) {
        const merged = mergeCloudBackups(backup, localBackup, localTime > cloudTime);
        applyCloudBackup(merged, { markSynced: false, accountId });
        if (getCloudConfig().autoSync) await syncToCloud(false);
        else updateCloudBadge('', 'Progression fusionnée sur cet appareil ; synchronisation automatique désactivée.');
      } else if (localChanged && !cloudChanged) {
        await syncToCloud(false);
      } else {
        applyCloudBackup(backup, { accountId });
        updateCloudBadge('synced', 'Progression restaurée');
      }
      return true;
    } catch (error) {
      updateCloudBadge('error', `Erreur Cloud : ${error.message}`);
      return false;
    }
  }

  async function logoutCloud() {
    try { if (cloudSessionReady) await appwriteRequest('/account/sessions/current', { method: 'DELETE' }); } catch {}
    try { localStorage.removeItem(fallbackKey()); } catch {}
    cloudUser = null;
    cloudSessionReady = false;
    updateCloudBadge('offline', 'Déconnecté — progression conservée sur cet appareil');
  }

  function toggleAutoSync() {
    const cfg = getCloudConfig();
    cfg.autoSync = !cfg.autoSync;
    cfg.autoSyncAccountId = cloudUser?.$id || null;
    setCloudConfig(cfg);
    const el = $('#cloudAutoToggle');
    if (el) { el.classList.toggle('active', cfg.autoSync); el.setAttribute('aria-checked', cfg.autoSync); }
    if (cfg.autoSync && cloudSessionReady && state.cloudDirty) scheduleCloudSync();
  }

  function showAuthGate(message) {
    let gate = document.getElementById('authGate');
    if (!gate) {
      gate = document.createElement('div');
      gate.id = 'authGate';
      gate.style.cssText = 'position:fixed;inset:0;z-index:10000;display:grid;place-items:center;padding:24px;background:var(--bg-primary);';
      gate.innerHTML = '<section class="glass-card" style="max-width:440px;width:100%;padding:28px;text-align:center"><h1 style="margin-bottom:12px">Votre espace de révision</h1><p style="color:var(--text-muted);margin-bottom:18px">Révise les mathématiques, la physique et l’anglais pour le concours ENAC EPL/S, suis ta progression et retrouve tes données en ligne ou hors ligne.</p><p id="authGateMessage" style="color:var(--text-muted);margin-bottom:20px"></p><div class="data-actions" style="justify-content:center"><button class="data-btn" onclick="App.loginCloud()"><i class="fab fa-github"></i> Se connecter avec GitHub</button><button class="data-btn" onclick="App.loginCloud(\'google\')"><i class="fab fa-google"></i> Se connecter avec Google</button><button class="data-btn" onclick="App.continueOffline()"><i class="fas fa-plane"></i> Continuer hors ligne</button></div><p style="margin:18px 0 0;font-size:12px"><a href="privacy.html" style="color:var(--text-muted)">Politique de confidentialité</a></p></section>';
      document.body.appendChild(gate);
    }
    document.getElementById('authGateMessage').textContent = message;
    gate.style.display = 'grid';
  }

  function continueOffline() {
    const gate = document.getElementById('authGate');
    if (gate) gate.remove();
    updateCloudBadge('offline', 'Mode hors ligne — progression enregistrée sur cet appareil');
  }

  function showFirstTimeSetupIfNeeded() {
    if (!localStorage.getItem(SK.settings)) {
      $('#setupModal').classList.remove('hidden');
    }
  }

  function registerOfflineApp() {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    navigator.serviceWorker.register(new URL('sw.js', location.href)).catch(() => {});
  }

  async function initCloudSync() {
    const oldConfig = getCloudConfig();
    if (oldConfig.token || oldConfig.gistId) {
      delete oldConfig.token;
      delete oldConfig.gistId;
      setCloudConfig(oldConfig);
    }
    if (!appwriteReady()) {
      updateCloudBadge('error', 'Configuration Appwrite nécessaire');
      initialCloudSyncPending = false;
      showFirstTimeSetupIfNeeded();
      return;
    }
    let oauthMessage = '';
    let linkedProvider = '';
    try {
      oauthMessage = await completeOAuth();
      if (oauthMessage.startsWith('linked:')) linkedProvider = oauthMessage.slice('linked:'.length);
      else if (oauthMessage) updateCloudBadge('error', oauthMessage);
      await getCloudUser();
      const syncSucceeded = await syncFromCloud(false);
      if (linkedProvider) {
        const providerName = linkedProvider === 'google' ? 'Google' : 'GitHub';
        updateCloudBadge(syncSucceeded ? 'synced' : 'error', syncSucceeded
          ? `${providerName} lié au profil.`
          : `${providerName} lié au profil, mais la synchronisation n’a pas abouti.`);
      } else if (oauthMessage) {
        updateCloudBadge('error', oauthMessage);
      } else if (syncSucceeded) {
        updateCloudBadge('synced', `Connecté : ${cloudUser.name || cloudUser.email || cloudUser.$id}`);
      }
    } catch {
      cloudSessionReady = false;
      const errorMessage = oauthMessage && !linkedProvider
        ? oauthMessage
        : navigator.onLine ? 'Non connecté — progression locale' : 'Hors ligne — progression locale';
      updateCloudBadge(oauthMessage && !linkedProvider ? 'error' : navigator.onLine ? '' : 'offline', errorMessage);
    } finally {
      // Restore account settings before asking for first-time setup on a new device.
      initialCloudSyncPending = false;
      showFirstTimeSetupIfNeeded();
    }
    window.addEventListener('online', () => {
      if (appwriteReady()) syncFromCloud(false);
      else updateCloudBadge('error', 'Configuration Appwrite nécessaire');
    });
    window.addEventListener('offline', () => updateCloudBadge('offline', 'Hors ligne — progression enregistrée sur cet appareil'));
    window.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && state.cloudDirty) syncToCloud(false);
    });
  }
  function updateSetting(key, value) {
    const settings = getSettings();
    settings[key] = value;
    setSettings(settings);
    if (key === 'examDate') {
      const plan = ls.get(SK.dailyPlan, {});
      plan.dailyMinutes = -1;
      plan.focuses = null;
      plan.focus = null;
      plan.focusAttempts = 0;
      ls.set(SK.dailyPlan, plan);
    }
  }

  function toggleTheme() {
    const settings = getSettings();
    settings.theme = settings.theme === 'dark' ? 'light' : 'dark';
    setSettings(settings);
    document.documentElement.setAttribute('data-theme', settings.theme);
    const toggle = $('#themeToggle');
    if (toggle) {
      toggle.classList.toggle('active', settings.theme === 'dark');
      toggle.setAttribute('aria-checked', settings.theme === 'dark');
    }
  }

  function confirmReset() {
    showConfirm('Réinitialiser la progression', 'Êtes-vous sûr de vouloir effacer toute votre progression ? Cette action est irréversible.', () => {
      localStorage.removeItem(SK.progress);
      localStorage.removeItem(SK.exams);
      localStorage.removeItem(SK.streak);
      localStorage.removeItem(SK.flash);
      localStorage.removeItem(SK.activity);
      localStorage.removeItem(SK.dailyPlan);
      markLocalModified();
      scheduleCloudSync();
      localStorage.removeItem(SK.generalReviews);
      buildSidebar();
      renderSettings();
    });
  }

  // ── Confirm dialog ──
  let confirmCallback = null;
  function showConfirm(title, msg, cb) {
    confirmCallback = cb;
    $('#confirmTitle').textContent = title;
    $('#confirmMsg').textContent = msg;
    $('#confirmOk').onclick = () => { const callback = confirmCallback; closeConfirm(); if (callback) callback(); };
    $('#confirmModal').classList.remove('hidden');
  }
  function closeConfirm() {
    $('#confirmModal').classList.add('hidden');
    confirmCallback = null;
  }

  // ── Progression Tree ──
  function renderTree() {
    const page = $('#page-tree');
    const subjects = getAllSubjects();
    const overall = getOverallStats();
    let branchesHtml = '';
    subjects.forEach(sub => {
      const st = getSubjectStats(sub.key);
      const chapters = getChapters(sub.key);
      const iconMap = { mathematiques:'📐', physique:'⚡', anglais:'🇬🇧' };
      let nodesHtml = '';
      chapters.forEach(ch => {
        const cst = getChapterStats(sub.key, ch.id);
        let statusCls = 'status-none';
        let color = '#e74c3c';
        if (cst.mastered) { statusCls = 'status-mastered'; color = '#2ecc71'; }
        else if (cst.pct >= 50) { statusCls = 'status-advanced'; color = '#00b4d8'; }
        else if (cst.answered > 0) { statusCls = 'status-started'; color = '#f39c12'; }

        nodesHtml += `
          <div class="tree-node ${statusCls}" onclick="App.openChapter('${sub.key}','${ch.id}')">
            <div class="tree-node-top">
              <span class="tree-node-name">${ch.icon || '📄'} ${ch.name || ch.title || ch.id}</span>
              <span class="tree-node-badge" style="color:${color}">${cst.mastered ? 'Validé' : `${cst.pct}% maîtrise`}</span>
            </div>
            <div class="tree-node-bar">
              <div class="tree-node-fill" style="width:${cst.pct}%;background:${color}"></div>
            </div>
            <div class="tree-node-sub">Parcours ${cst.coveragePct}% · Réussite ${cst.accuracyPct}% · ${cst.answered}/${cst.total} répondues</div>
          </div>`;
      });

      branchesHtml += `
        <div class="tree-branch">
          <div class="tree-branch-head">
            <div class="tree-branch-title"><span>${iconMap[sub.key] || '📚'}</span> ${sub.label}</div>
          <div class="tree-branch-pct">${st.masteredChapters}/${st.totalChapters} validés</div>
          </div>
          <div class="tree-nodes">${nodesHtml}</div>
        </div>`;
    });

    page.innerHTML = `
      <div class="tree-header">
        <h1><i class="fas fa-sitemap"></i> Arbre de suivi de progression</h1>
        <p>Visualise tes résultats QCM par chapitre. La validation de maîtrise du programme se trouve dans l’écran Programme officiel.</p>
      </div>
      <div class="tree-legend">
        <div class="tree-legend-item"><span class="tree-legend-dot" style="background:#e74c3c"></span> Aucune réponse enregistrée</div>
        <div class="tree-legend-item"><span class="tree-legend-dot" style="background:#f39c12"></span> Réussite QCM &lt; 50%</div>
        <div class="tree-legend-item"><span class="tree-legend-dot" style="background:#00b4d8"></span> Réussite QCM 50–79%</div>
        <div class="tree-legend-item"><span class="tree-legend-dot" style="background:#2ecc71"></span> Réussite QCM ≥ 80% (maîtrise non validée)</div>
      </div>
      <div class="tree-root-card">
        <h2>✈️ Objectif ENAC EPL/S</h2>
        <p>Résultats de QCM : <strong>${overall.accuracyPct}%</strong> (${overall.correct}/${overall.answered} bonnes réponses ; la maîtrise du programme se valide dans son écran dédié).</p>
      </div>
      <div class="tree-branches">${branchesHtml}</div>`;
  }

  // ── First-time setup ──
  function saveSetup() {
    const name = $('#setupName').value.trim() || 'Élève';
    const date = $('#setupDate').value || '';
    const choice = $('#setupDailyMinutes').value;
    const dailyMinutes = Number(choice) || 30;
    setSettings({ name, examDate: date, dailyMinutes, planningMode:choice === 'auto' ? 'auto' : 'manual', theme: 'dark' });
    $('#setupModal').classList.add('hidden');
    renderDashboard();
    buildSidebar();
  }

  // ── Init ──
  function init() {
    document.body.classList.toggle('review-mode', REVIEW_MODE);
    // Record persisted data before rendering can generate a fresh daily plan.
    initialCloudHasLocalData = SYNCED_KEYS.some(key => localStorage.getItem(key) !== null);
    initialCloudSyncPending = true;

    // Apply theme
    const settings = getSettings();
    document.documentElement.setAttribute('data-theme', settings.theme || 'dark');

    // Track session start
    if (!ls.get(SK.session)) ls.set(SK.session, Date.now());

    // Avoid marking a generated first-day plan as user progress before account sync.
    state.restoringCloud = true;
    try {
      buildSidebar();
      renderDashboard();
    } finally {
      state.restoringCloud = false;
    }
    registerOfflineApp();
    if (REVIEW_MODE) {
      updateCloudBadge('offline', 'Aperçu local — synchronisation désactivée');
      initialCloudSyncPending = false;
      showFirstTimeSetupIfNeeded();
    } else {
      initCloudSync();
    }

    // Dismiss loading screen
    setTimeout(() => {
      const ls2 = $('#loadingScreen');
      if (ls2) { ls2.classList.add('fade-out'); setTimeout(() => ls2.style.display = 'none', 600); }
    }, 800);

    // KaTeX auto-render when ready
    document.addEventListener('DOMContentLoaded', () => renderMath());
    if (document.readyState !== 'loading') {
      setTimeout(() => renderMath(), 500);
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', e => {
      if (state.currentPage === 'chapter' && state.currentTab === 'qcm') {
        if (e.key === 'ArrowLeft') prevQuestion();
        else if (e.key === 'ArrowRight') nextQuestion();
        else if (e.key === 'Enter' && !e.ctrlKey) {
          const btn = $('#validateBtn');
          if (btn && !btn.disabled) validateAnswer();
        }
      }
      if (state.currentPage === 'flashcards') {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flipFlashcard(); }
        else if (e.key === 'ArrowLeft') prevFlashcard();
        else if (e.key === 'ArrowRight') nextFlashcard();
      }
    });
  }

  // Auto-init
  init();

  // Public API
  return {
    navigateTo, openChapter, toggleSubject, toggleSidebar, switchTab,
    openFlashcardDetail, returnFromFlashcardDetail, reviewFlashcardFromDetail,
    toggleFlashcardAnswer, toggleFlashcardEditor, previewFlashcardEdit,
    saveFlashcardEdit, restoreFlashcardOriginal,
    openProgram, filterChapters, openNavGroup,
    selectOption, validateAnswer, prevQuestion, nextQuestion,
    retryQuestion,
    setDifficultyFilter, setQuestionFilter,
    selectExamSubject, startExam, goToExamQuestion, toggleExamQSelect,
    selectExamOption, endExam,
    startQuickQuiz,
    flipFlashcard, markFlashcard, deferFlashcard, nextFlashcard, prevFlashcard,
    shuffleFlashcards, setFlashcardSubject, showAllFlashcards, showDueFlashcards,
    updateDailyMinutes, startPlannedReviews, startPlanChapter, startDailySession,
    continueDailySession, startPlanQuestions, nextPlannedQuestion,
    addGeneralReview, toggleGeneralKnowledge, completeGeneralReview, deleteGeneralReview,
    updateSetting, toggleTheme, confirmReset, exportProgress, importProgress,
    loginCloud, logoutCloud, syncToCloud, syncFromCloud, toggleAutoSync, continueOffline,
    saveSetup, closeConfirm, showConfirm,
    renderDashboard, buildSidebar
  };
})();
