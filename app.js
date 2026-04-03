(function () {
  const STORAGE_KEY = "growth-pm-learning-studio-progress-v1";

  const moduleIndex = new Map(window.courseModules.map((module) => [module.id, module]));

  const overviewStats = document.getElementById("overviewStats");
  const moduleNav = document.getElementById("moduleNav");
  const viewRoot = document.getElementById("viewRoot");
  const topbar = document.getElementById("topbar");
  const dashboardButton = document.getElementById("dashboardButton");
  const exportButton = document.getElementById("exportButton");
  const importInput = document.getElementById("importInput");
  const resetButton = document.getElementById("resetButton");

  let state = buildState(loadSavedState());
  let currentView = normalizeView(state.currentView);

  function loadSavedState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (error) {
      return {};
    }
  }

  function buildState(savedState) {
    return {
      lessonCompletion: savedState.lessonCompletion || {},
      quizAnswers: savedState.quizAnswers || {},
      quizSubmitted: savedState.quizSubmitted || {},
      quizScores: savedState.quizScores || {},
      shortAnswers: savedState.shortAnswers || {},
      caseAnswers: savedState.caseAnswers || {},
      projectChecklist: savedState.projectChecklist || {},
      projectNotes: savedState.projectNotes || {},
      projectCompleted: savedState.projectCompleted || {},
      currentView: savedState.currentView || { type: "dashboard" }
    };
  }

  function normalizeView(view) {
    if (!view || view.type === "dashboard") {
      return { type: "dashboard" };
    }

    if (view.type === "module" && moduleIndex.has(view.moduleId)) {
      return view;
    }

    return { type: "dashboard" };
  }

  function saveState() {
    state.currentView = currentView;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getLessonKey(moduleId, lessonId) {
    return `${moduleId}:${lessonId}`;
  }

  function getModuleQuizAnswers(moduleId) {
    return state.quizAnswers[moduleId] || {};
  }

  function getModuleShortAnswers(moduleId) {
    return state.shortAnswers[moduleId] || {};
  }

  function getModuleCaseAnswers(moduleId) {
    return state.caseAnswers[moduleId] || {};
  }

  function getModuleProjectChecklist(moduleId) {
    return state.projectChecklist[moduleId] || [];
  }

  function getModuleProjectNotes(moduleId) {
    return state.projectNotes[moduleId] || "";
  }

  function getLessonProgress(module) {
    const total = module.lessons.length;
    const completed = module.lessons.filter((lesson) => state.lessonCompletion[getLessonKey(module.id, lesson.id)]).length;
    return {
      total,
      completed,
      percent: total ? Math.round((completed / total) * 100) : 0
    };
  }

  function getProjectProgress(module) {
    const total = module.project.deliverables.length;
    const checkedIds = getModuleProjectChecklist(module.id);
    const checked = checkedIds.length;
    const percent = total ? Math.round((checked / total) * 100) : 0;
    const completed = Boolean(state.projectCompleted[module.id]) || (total > 0 && checked === total);

    return {
      total,
      checked,
      percent,
      completed
    };
  }

  function getQuizProgress(module) {
    const answers = getModuleQuizAnswers(module.id);
    const answered = module.quiz.mcq.filter((question) => answers[question.id] !== undefined).length;
    const submitted = Boolean(state.quizSubmitted[module.id]);
    const score = submitted ? Number(state.quizScores[module.id] || 0) : 0;
    const wrongQuestions = submitted
      ? module.quiz.mcq.filter((question) => answers[question.id] !== question.correct)
      : [];

    return {
      total: module.quiz.mcq.length,
      answered,
      submitted,
      score,
      wrongQuestions
    };
  }

  function getModuleProgress(module) {
    const lesson = getLessonProgress(module);
    const quiz = getQuizProgress(module);
    const project = getProjectProgress(module);

    const weightedProgress =
      Math.round((lesson.percent * 0.4) + ((quiz.submitted ? quiz.score : 0) * 0.35) + (project.percent * 0.25));

    const completed = lesson.completed === lesson.total && quiz.submitted && project.completed;

    return {
      lesson,
      quiz,
      project,
      weightedProgress,
      completed
    };
  }

  function getCourseStats() {
    const moduleStats = window.courseModules.map((module) => ({
      module,
      progress: getModuleProgress(module)
    }));

    const totalModules = moduleStats.length;
    const completedModules = moduleStats.filter((item) => item.progress.completed).length;
    const totalLessons = moduleStats.reduce((sum, item) => sum + item.progress.lesson.total, 0);
    const completedLessons = moduleStats.reduce((sum, item) => sum + item.progress.lesson.completed, 0);
    const quizScores = moduleStats
      .map((item) => item.progress.quiz.score)
      .filter((score, index) => moduleStats[index].progress.quiz.submitted);
    const averageQuiz = quizScores.length
      ? Math.round(quizScores.reduce((sum, score) => sum + score, 0) / quizScores.length)
      : 0;
    const completedProjects = moduleStats.filter((item) => item.progress.project.completed).length;
    const overallProgress = Math.round(
      moduleStats.reduce((sum, item) => sum + item.progress.weightedProgress, 0) / totalModules
    );

    return {
      moduleStats,
      totalModules,
      completedModules,
      totalLessons,
      completedLessons,
      averageQuiz,
      completedProjects,
      overallProgress
    };
  }

  function getNextTasks() {
    const tasks = [];

    window.courseModules.forEach((module) => {
      const progress = getModuleProgress(module);

      module.lessons.forEach((lesson) => {
        if (!state.lessonCompletion[getLessonKey(module.id, lesson.id)]) {
          tasks.push({
            moduleId: module.id,
            label: `${module.order}. ${module.title}: completa la leccion "${lesson.title}"`,
            type: "lesson"
          });
        }
      });

      if (!progress.quiz.submitted) {
        tasks.push({
          moduleId: module.id,
          label: `${module.order}. ${module.title}: resuelve el quiz`,
          type: "quiz"
        });
      }

      if (!progress.project.completed) {
        tasks.push({
          moduleId: module.id,
          label: `${module.order}. ${module.title}: completa el project`,
          type: "project"
        });
      }
    });

    return tasks.slice(0, 6);
  }

  function getWeakAreas() {
    return window.courseModules
      .map((module) => ({
        module,
        progress: getModuleProgress(module)
      }))
      .filter((item) => item.progress.quiz.submitted && item.progress.quiz.score < 80)
      .sort((a, b) => a.progress.quiz.score - b.progress.quiz.score);
  }

  function renderSidebar() {
    const stats = getCourseStats();
    const activeModuleId = currentView.type === "module" ? currentView.moduleId : null;

    dashboardButton.classList.toggle("active", currentView.type === "dashboard");

    overviewStats.innerHTML = `
      <h2>Tu progreso</h2>
      <div class="stat-card">
        <strong>${stats.overallProgress}%</strong>
        <p>avance global del programa</p>
      </div>
      <div class="progress-bar"><span style="width:${stats.overallProgress}%"></span></div>
      <p class="muted">${stats.completedModules}/${stats.totalModules} modulos completos | ${stats.completedLessons}/${stats.totalLessons} lecciones cerradas</p>
    `;

    moduleNav.innerHTML = window.courseModules.map((module) => {
      const progress = getModuleProgress(module);
      const quizLabel = progress.quiz.submitted ? `Quiz ${progress.quiz.score}%` : "Quiz pendiente";

      return `
        <button class="module-link ${activeModuleId === module.id ? "active" : ""}" type="button" data-action="open-module" data-module-id="${module.id}">
          <div>
            <strong>${module.order}. ${module.title}</strong>
            <small>${module.time} | ${quizLabel}</small>
          </div>
          <div class="module-progress"><span style="width:${progress.weightedProgress}%"></span></div>
        </button>
      `;
    }).join("");
  }

  function renderTopbar() {
    if (currentView.type === "dashboard") {
      const stats = getCourseStats();
      const nextTask = getNextTasks()[0];

      topbar.innerHTML = `
        <div class="topbar-card">
          <div class="topbar-title">
            <div>
              <p class="eyebrow">Dashboard del programa</p>
              <h2>Tu ruta de estudio de Growth PM</h2>
            </div>
            <span class="status-chip ${stats.overallProgress >= 75 ? "complete" : "pending"}">
              ${stats.overallProgress >= 75 ? "Buen ritmo" : "En progreso"}
            </span>
          </div>
          <p>La app te muestra que tan lejos vas, que modulo necesita refuerzo y cual es la siguiente accion mas util para avanzar.</p>
          <div class="pill-row">
            <span class="pill">${stats.completedModules}/${stats.totalModules} modulos completos</span>
            <span class="pill">Quiz promedio ${stats.averageQuiz}%</span>
            <span class="pill">${stats.completedProjects} projects cerrados</span>
          </div>
          ${nextTask ? `<p><strong>Siguiente mejor accion:</strong> ${nextTask.label}</p>` : "<p><strong>Todo el programa esta completo.</strong> Puedes repasar modulos con score bajo o exportar tu progreso.</p>"}
        </div>
      `;
      return;
    }

    const module = moduleIndex.get(currentView.moduleId);
    const progress = getModuleProgress(module);

    topbar.innerHTML = `
      <div class="topbar-card">
        <div class="topbar-title">
          <div>
            <p class="eyebrow">Modulo ${module.order}</p>
            <h2>${module.title}</h2>
          </div>
          <span class="status-chip ${progress.completed ? "complete" : "pending"}">
            ${progress.completed ? "Modulo completo" : `${progress.weightedProgress}% completado`}
          </span>
        </div>
        <p>${module.summary}</p>
        <div class="pill-row">
          <span class="pill">${module.time}</span>
          ${module.source.map((item) => `<span class="pill">${item}</span>`).join("")}
        </div>
        <div class="button-row">
          <button class="chip-button" type="button" data-action="go-dashboard">Volver al dashboard</button>
          <button class="chip-button" type="button" data-action="go-next-module" data-module-id="${module.id}">Ir al siguiente modulo</button>
        </div>
      </div>
    `;
  }

  function renderDashboard() {
    const stats = getCourseStats();
    const weakAreas = getWeakAreas();
    const nextTasks = getNextTasks();

    viewRoot.innerHTML = `
      <section class="stats-grid">
        <article class="card stat-card">
          <span class="eyebrow">Progreso</span>
          <strong>${stats.overallProgress}%</strong>
          <p>avance ponderado considerando lecciones, quiz y projects.</p>
        </article>
        <article class="card stat-card">
          <span class="eyebrow">Lecciones</span>
          <strong>${stats.completedLessons}/${stats.totalLessons}</strong>
          <p>lecciones completadas hasta ahora.</p>
        </article>
        <article class="card stat-card">
          <span class="eyebrow">Quiz promedio</span>
          <strong>${stats.averageQuiz}%</strong>
          <p>solo cuenta modulos con quiz enviado.</p>
        </article>
        <article class="card stat-card">
          <span class="eyebrow">Projects</span>
          <strong>${stats.completedProjects}</strong>
          <p>projects marcados como completos.</p>
        </article>
      </section>

      <section class="dashboard-grid">
        <article class="card">
          <div class="section-header">
            <div>
              <h3>Que te falta</h3>
              <p class="section-subtitle">Tus siguientes acciones mas utiles.</p>
            </div>
          </div>
          ${nextTasks.length ? `
            <ul class="task-list">
              ${nextTasks.map((task) => `
                <li class="task-card">
                  <div class="checkbox-row">
                    <div>
                      <strong>${task.label}</strong>
                      <p class="muted">Tipo: ${task.type}</p>
                    </div>
                  </div>
                  <div class="button-row">
                    <button class="chip-button" type="button" data-action="open-module" data-module-id="${task.moduleId}">Abrir modulo</button>
                  </div>
                </li>
              `).join("")}
            </ul>
          ` : `<div class="empty-state">No tienes pendientes. Usa este espacio para repasar areas debiles o exportar tu progreso.</div>`}
        </article>

        <article class="card">
          <div class="section-header">
            <div>
              <h3>Refuerzo recomendado</h3>
              <p class="section-subtitle">Modulos cuyo quiz quedo por debajo de 80%.</p>
            </div>
          </div>
          ${weakAreas.length ? `
            <ul class="task-list">
              ${weakAreas.map((item) => `
                <li class="task-card">
                  <strong>${item.module.order}. ${item.module.title}</strong>
                  <p class="muted">Quiz ${item.progress.quiz.score}% | ${item.progress.quiz.wrongQuestions.length} pregunta(s) para repasar.</p>
                  <button class="chip-button" type="button" data-action="open-module" data-module-id="${item.module.id}">Reforzar modulo</button>
                </li>
              `).join("")}
            </ul>
          ` : `<div class="empty-state">Todavia no hay modulos con quiz reprobado. Cuando envias quizzes, aqui aparecen las areas a reforzar.</div>`}
        </article>
      </section>

      <section class="card">
        <div class="section-header">
          <div>
            <h3>Mapa de modulos</h3>
            <p class="section-subtitle">Vista rapida de progreso, quiz y project por modulo.</p>
          </div>
        </div>
        <div class="module-table">
          ${stats.moduleStats.map((item) => `
            <div class="module-row">
              <div>
                <strong>${item.module.order}. ${item.module.title}</strong>
                <p class="muted">${item.module.summary}</p>
              </div>
              <div>
                <p class="muted">Progreso</p>
                <strong>${item.progress.weightedProgress}%</strong>
              </div>
              <div>
                <p class="muted">Quiz</p>
                <strong>${item.progress.quiz.submitted ? `${item.progress.quiz.score}%` : "Pendiente"}</strong>
              </div>
              <div class="button-row">
                <button class="chip-button" type="button" data-action="open-module" data-module-id="${item.module.id}">Abrir</button>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderModule(moduleId) {
    const module = moduleIndex.get(moduleId);
    const progress = getModuleProgress(module);
    const quizAnswers = getModuleQuizAnswers(module.id);
    const shortAnswers = getModuleShortAnswers(module.id);
    const caseAnswers = getModuleCaseAnswers(module.id);
    const projectChecklist = getModuleProjectChecklist(module.id);
    const projectNotes = getModuleProjectNotes(module.id);

    viewRoot.innerHTML = `
      <section class="card">
        <div class="section-header">
          <div>
            <h3>Resultados del modulo</h3>
            <p class="section-subtitle">Que debes poder hacer al terminar.</p>
          </div>
          <span class="status-chip ${progress.completed ? "complete" : "pending"}">${progress.weightedProgress}%</span>
        </div>
        <ul class="check-list">
          ${module.outcomes.map((item) => `
            <li class="checkbox-row">
              <span class="tag">Outcome</span>
              <label>${item}</label>
            </li>
          `).join("")}
        </ul>
      </section>

      <section class="card">
        <div class="section-header">
          <div>
            <h3>Lecciones</h3>
            <p class="section-subtitle">${progress.lesson.completed}/${progress.lesson.total} completas.</p>
          </div>
        </div>
        <div class="lesson-list">
          ${module.lessons.map((lesson) => {
            const completed = Boolean(state.lessonCompletion[getLessonKey(module.id, lesson.id)]);
            return `
              <article class="lesson-card">
                <header>
                  <div>
                    <h4>${lesson.title}</h4>
                    <p>${lesson.concept}</p>
                  </div>
                  <span class="status-chip ${completed ? "complete" : "pending"}">${completed ? "Completada" : "Pendiente"}</span>
                </header>
                <p>${lesson.explanation}</p>
                <div class="lesson-meta">
                  ${lesson.framework.map((item) => `<span class="tag">${item}</span>`).join("")}
                </div>
                <div class="project-grid" style="margin-top:14px;">
                  <div>
                    <h4>Ejemplo</h4>
                    <p>${lesson.example}</p>
                  </div>
                  <div>
                    <h4>Errores comunes</h4>
                    <ul class="check-list">
                      ${lesson.pitfalls.map((item) => `<li class="checkbox-row"><label>${item}</label></li>`).join("")}
                    </ul>
                  </div>
                  <div>
                    <h4>Checklist y reflexion</h4>
                    <ul class="check-list">
                      ${lesson.checklist.map((item) => `<li class="checkbox-row"><label>${item}</label></li>`).join("")}
                      ${lesson.reflection.map((item) => `<li class="checkbox-row"><label>${item}</label></li>`).join("")}
                    </ul>
                  </div>
                </div>
                <div class="button-row" style="margin-top:14px;">
                  <button class="${completed ? "secondary-button" : "primary-button"}" type="button" data-action="toggle-lesson" data-module-id="${module.id}" data-lesson-id="${lesson.id}">
                    ${completed ? "Marcar como pendiente" : "Marcar como completada"}
                  </button>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </section>

      <section class="card">
        <div class="section-header">
          <div>
            <h3>Quiz del modulo</h3>
            <p class="section-subtitle">5 preguntas de opcion multiple, 2 respuestas cortas y 1 caso.</p>
          </div>
          <span class="status-chip ${progress.quiz.submitted ? "complete" : "pending"}">
            ${progress.quiz.submitted ? `Score ${progress.quiz.score}%` : "Pendiente"}
          </span>
        </div>

        <div class="lesson-list">
          ${module.quiz.mcq.map((question, index) => {
            const selected = quizAnswers[question.id];
            return `
              <article class="quiz-card">
                <header>
                  <div>
                    <h4>${index + 1}. ${question.prompt}</h4>
                  </div>
                </header>
                <div class="quiz-options">
                  ${question.options.map((option, optionIndex) => {
                    const isCorrect = progress.quiz.submitted && optionIndex === question.correct;
                    const isSelectedWrong = progress.quiz.submitted && selected === optionIndex && optionIndex !== question.correct;
                    const classes = [
                      "quiz-option",
                      isCorrect ? "correct" : "",
                      isSelectedWrong ? "incorrect" : ""
                    ].filter(Boolean).join(" ");

                    return `
                      <label class="${classes}">
                        <input type="radio" name="${question.id}" value="${optionIndex}" data-action="select-answer" data-module-id="${module.id}" data-question-id="${question.id}" ${selected === optionIndex ? "checked" : ""}>
                        <span>${option}</span>
                      </label>
                    `;
                  }).join("")}
                </div>
                ${progress.quiz.submitted ? `
                  <div class="explanation">
                    <strong>Respuesta correcta:</strong> ${question.options[question.correct]}<br>
                    ${question.explanation}
                    ${selected !== undefined && selected !== question.correct ? `<br><strong>Por que tu opcion no era la mejor:</strong> ${question.why[selected]}` : ""}
                  </div>
                ` : ""}
              </article>
            `;
          }).join("")}
        </div>

        <div class="button-row" style="margin-top:14px;">
          <button class="primary-button" type="button" data-action="submit-quiz" data-module-id="${module.id}">
            ${progress.quiz.submitted ? "Recalificar quiz" : "Calificar quiz"}
          </button>
        </div>

        ${progress.quiz.submitted && progress.quiz.wrongQuestions.length ? `
          <div class="answer-help" style="margin-top:14px;">
            <strong>Refuerzo sugerido:</strong>
            <ul class="check-list">
              ${progress.quiz.wrongQuestions.map((question) => `<li class="checkbox-row"><label>${question.prompt}</label></li>`).join("")}
            </ul>
          </div>
        ` : ""}

        <div class="project-grid" style="margin-top:18px;">
          ${module.quiz.shortAnswers.map((promptItem, index) => `
            <article class="quiz-card">
              <header>
                <div>
                  <h4>Respuesta corta ${index + 1}</h4>
                  <p>${promptItem.prompt}</p>
                </div>
              </header>
              <textarea class="text-answer" data-action="save-short-answer" data-module-id="${module.id}" data-answer-id="${promptItem.id}" placeholder="Escribe tu respuesta aqui...">${shortAnswers[promptItem.id] || ""}</textarea>
              <div class="answer-help">
                <strong>Que deberia incluir una buena respuesta:</strong>
                <ul class="check-list">
                  ${promptItem.goodAnswer.map((item) => `<li class="checkbox-row"><label>${item}</label></li>`).join("")}
                </ul>
              </div>
            </article>
          `).join("")}
        </div>

        <article class="quiz-card" style="margin-top:18px;">
          <header>
            <div>
              <h4>Caso del modulo</h4>
              <p>${module.quiz.caseStudy.prompt}</p>
            </div>
          </header>
          <p><strong>Contexto:</strong> ${module.quiz.caseStudy.context}</p>
          <textarea class="case-answer" data-action="save-case-answer" data-module-id="${module.id}" data-answer-id="case" placeholder="Escribe tu analisis del caso...">${caseAnswers.case || ""}</textarea>
          <div class="answer-help">
            <strong>Elementos clave de una buena respuesta:</strong>
            <ul class="case-list">
              ${module.quiz.caseStudy.goodAnswer.map((item) => `<li class="checkbox-row"><label>${item}</label></li>`).join("")}
            </ul>
          </div>
        </article>
      </section>

      <section class="card">
        <div class="section-header">
          <div>
            <h3>${module.project.title}</h3>
            <p class="section-subtitle">${module.project.brief}</p>
          </div>
          <span class="status-chip ${progress.project.completed ? "complete" : "pending"}">
            ${progress.project.completed ? "Project completo" : `${progress.project.checked}/${progress.project.total} entregables`}
          </span>
        </div>

        <div class="project-grid">
          <article class="project-card">
            <header>
              <div>
                <h4>Entregables</h4>
              </div>
            </header>
            <ul class="check-list">
              ${module.project.deliverables.map((deliverable, index) => {
                const checked = projectChecklist.includes(index);
                return `
                  <li class="checkbox-row">
                    <input type="checkbox" data-action="toggle-project-item" data-module-id="${module.id}" data-index="${index}" ${checked ? "checked" : ""}>
                    <label>${deliverable}</label>
                  </li>
                `;
              }).join("")}
            </ul>
          </article>

          <article class="project-card">
            <header>
              <div>
                <h4>Rubrica</h4>
              </div>
            </header>
            <ul class="rubric-list">
              ${module.project.rubric.map((item) => `<li class="checkbox-row"><label>${item}</label></li>`).join("")}
            </ul>
          </article>

          <article class="project-card">
            <header>
              <div>
                <h4>Notas</h4>
              </div>
            </header>
            <textarea class="notes-area" data-action="save-project-notes" data-module-id="${module.id}" placeholder="Guarda aqui tu enfoque, hallazgos o links de trabajo...">${projectNotes}</textarea>
            <div class="button-row" style="margin-top:14px;">
              <button class="${progress.project.completed ? "secondary-button" : "primary-button"}" type="button" data-action="toggle-project-complete" data-module-id="${module.id}">
                ${progress.project.completed ? "Marcar como pendiente" : "Marcar project como completo"}
              </button>
            </div>
          </article>
        </div>
      </section>

      <section class="card">
        <div class="section-header">
          <div>
            <h3>Aplicacion a tu trabajo</h3>
            <p class="section-subtitle">Como usar este modulo en una webapp B2B interna.</p>
          </div>
        </div>
        <p>${module.application.forB2B}</p>
        <div class="application-grid">
          <article class="application-card">
            <h4>Dashboards a revisar</h4>
            <ul class="check-list">
              ${module.application.dashboards.map((item) => `<li class="checkbox-row"><label>${item}</label></li>`).join("")}
            </ul>
          </article>
          <article class="application-card">
            <h4>Decisiones posibles</h4>
            <ul class="check-list">
              ${module.application.decisions.map((item) => `<li class="checkbox-row"><label>${item}</label></li>`).join("")}
            </ul>
          </article>
          <article class="application-card">
            <h4>Palancas de growth</h4>
            <ul class="check-list">
              ${module.application.levers.map((item) => `<li class="checkbox-row"><label>${item}</label></li>`).join("")}
            </ul>
          </article>
        </div>
      </section>
    `;
  }

  function submitQuiz(moduleId) {
    const module = moduleIndex.get(moduleId);
    const answers = getModuleQuizAnswers(moduleId);
    const correctAnswers = module.quiz.mcq.filter((question) => answers[question.id] === question.correct).length;
    const score = Math.round((correctAnswers / module.quiz.mcq.length) * 100);

    state.quizSubmitted[moduleId] = true;
    state.quizScores[moduleId] = score;
    saveState();
    rerender();
  }

  function toggleLesson(moduleId, lessonId) {
    const key = getLessonKey(moduleId, lessonId);
    state.lessonCompletion[key] = !state.lessonCompletion[key];
    saveState();
    rerender();
  }

  function toggleProjectItem(moduleId, index, checked) {
    const current = new Set(getModuleProjectChecklist(moduleId));
    const numericIndex = Number(index);

    if (checked) {
      current.add(numericIndex);
    } else {
      current.delete(numericIndex);
      state.projectCompleted[moduleId] = false;
    }

    state.projectChecklist[moduleId] = Array.from(current).sort((a, b) => a - b);
    const module = moduleIndex.get(moduleId);
    if (state.projectChecklist[moduleId].length === module.project.deliverables.length) {
      state.projectCompleted[moduleId] = true;
    }

    saveState();
    rerender();
  }

  function toggleProjectComplete(moduleId) {
    const module = moduleIndex.get(moduleId);
    const deliverableCount = getModuleProjectChecklist(moduleId).length;

    if (!state.projectCompleted[moduleId] && deliverableCount < module.project.deliverables.length) {
      window.alert("Antes de marcar el project como completo, revisa todos los entregables.");
      return;
    }

    state.projectCompleted[moduleId] = !state.projectCompleted[moduleId];
    saveState();
    rerender();
  }

  function openModule(moduleId) {
    currentView = { type: "module", moduleId };
    saveState();
    rerender();
  }

  function openDashboard() {
    currentView = { type: "dashboard" };
    saveState();
    rerender();
  }

  function openNextModule(currentModuleId) {
    const currentModule = moduleIndex.get(currentModuleId);
    const nextModule = window.courseModules.find((module) => module.order === currentModule.order + 1);
    if (nextModule) {
      openModule(nextModule.id);
    }
  }

  function exportProgress() {
    const payload = {
      exportedAt: new Date().toISOString(),
      progress: state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "growth-pm-progress.json";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function importProgress(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        state = buildState(parsed.progress || parsed);
        currentView = normalizeView(state.currentView);
        saveState();
        rerender();
      } catch (error) {
        window.alert("No pude importar ese archivo. Verifica que sea un JSON valido.");
      }
    };
    reader.readAsText(file);
  }

  function resetProgress() {
    const confirmed = window.confirm("Esto borrara el progreso guardado en este navegador. Quieres continuar?");
    if (!confirmed) {
      return;
    }

    state = buildState({});
    currentView = { type: "dashboard" };
    saveState();
    rerender();
  }

  function handleViewClick(event) {
    const target = event.target.closest("[data-action]");
    if (!target) {
      return;
    }

    const action = target.dataset.action;
    const moduleId = target.dataset.moduleId;

    if (action === "open-module") {
      openModule(moduleId);
      return;
    }

    if (action === "go-dashboard") {
      openDashboard();
      return;
    }

    if (action === "go-next-module") {
      openNextModule(moduleId);
      return;
    }

    if (action === "toggle-lesson") {
      toggleLesson(moduleId, target.dataset.lessonId);
      return;
    }

    if (action === "submit-quiz") {
      submitQuiz(moduleId);
      return;
    }

    if (action === "toggle-project-complete") {
      toggleProjectComplete(moduleId);
    }
  }

  function handleViewChange(event) {
    const target = event.target;

    if (target.matches('input[type="radio"][data-action="select-answer"]')) {
      const { moduleId, questionId } = target.dataset;
      state.quizAnswers[moduleId] = state.quizAnswers[moduleId] || {};
      state.quizAnswers[moduleId][questionId] = Number(target.value);
      saveState();
      return;
    }

    if (target.matches('input[type="checkbox"][data-action="toggle-project-item"]')) {
      toggleProjectItem(target.dataset.moduleId, target.dataset.index, target.checked);
    }
  }

  function handleViewInput(event) {
    const target = event.target;

    if (target.matches("textarea[data-action='save-short-answer']")) {
      const { moduleId, answerId } = target.dataset;
      state.shortAnswers[moduleId] = state.shortAnswers[moduleId] || {};
      state.shortAnswers[moduleId][answerId] = target.value;
      saveState();
      return;
    }

    if (target.matches("textarea[data-action='save-case-answer']")) {
      const { moduleId, answerId } = target.dataset;
      state.caseAnswers[moduleId] = state.caseAnswers[moduleId] || {};
      state.caseAnswers[moduleId][answerId] = target.value;
      saveState();
      return;
    }

    if (target.matches("textarea[data-action='save-project-notes']")) {
      state.projectNotes[target.dataset.moduleId] = target.value;
      saveState();
    }
  }

  function rerender() {
    renderSidebar();
    renderTopbar();

    if (currentView.type === "dashboard") {
      renderDashboard();
    } else {
      renderModule(currentView.moduleId);
    }
  }

  dashboardButton.addEventListener("click", openDashboard);
  moduleNav.addEventListener("click", handleViewClick);
  viewRoot.addEventListener("click", handleViewClick);
  viewRoot.addEventListener("change", handleViewChange);
  viewRoot.addEventListener("input", handleViewInput);
  topbar.addEventListener("click", handleViewClick);
  exportButton.addEventListener("click", exportProgress);
  importInput.addEventListener("change", (event) => {
    const [file] = event.target.files || [];
    if (file) {
      importProgress(file);
    }
    event.target.value = "";
  });
  resetButton.addEventListener("click", resetProgress);

  saveState();
  rerender();
})();
