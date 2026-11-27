// Lógica interactiva de la Plataforma de Estudio PSP (Examen a Papel)

(function () {
  const STORAGE_KEY = "psp_exam_prep_progress_v1";

  let state = {
    activeTab: "guia",
    activeTheorySection: "t1",
    activeCRIndex: 0,
    selectedCRLines: {},
    completedCR: {},
    activePEIndex: 0,
    completedPE: {},
    userCodePE: {},
    checkedRubricPE: {},
    hideSchedSolutions: false,
    quizAnswers: {}
  };

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        state = Object.assign({}, state, parsed);
      }
    } catch (e) {
      console.warn("No se pudo cargar localStorage:", e);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("No se pudo guardar localStorage:", e);
    }
    updateHeaderProgress();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function updateHeaderProgress() {
    const totalCR = window.PSP_DATA.codeReviews.length;
    const doneCR = Object.keys(state.completedCR).filter(k => state.completedCR[k]).length;
    const totalPE = window.PSP_DATA.paperExercises.length;
    const donePE = Object.keys(state.completedPE).filter(k => state.completedPE[k]).length;

    const crEl = document.getElementById("prog-cr");
    const peEl = document.getElementById("prog-pe");
    if (crEl) crEl.textContent = `${doneCR}/${totalCR}`;
    if (peEl) peEl.textContent = `${donePE}/${totalPE}`;
  }

  // 1. Navegación principal por pestañas
  window.switchTab = function (tabId) {
    state.activeTab = tabId;
    document.querySelectorAll(".nav-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach(panel => {
      panel.classList.toggle("active", panel.id === `panel-${tabId}`);
    });
    saveState();
  };

  // 2. Renderizar Módulo 1: Guía del Profesor y los 5 Vídeos
  function renderVideosGuide() {
    const container = document.getElementById("videos-list-container");
    if (!container) return;

    container.innerHTML = window.PSP_DATA.videos.map(v => `
      <div class="card" style="margin-bottom: 1.25rem;">
        <div class="card-header">
          <div>
            <span class="tag tag-theory" style="margin-bottom: 0.35rem;">Archivo: ${escapeHtml(v.file)}</span>
            <h3 class="card-title">${escapeHtml(v.title)}</h3>
            <p style="font-size: 0.84rem; color: var(--text-muted); margin-top: 0.2rem;">
              Profesor: <strong>${escapeHtml(v.author)}</strong> · Duración: ${escapeHtml(v.duration)}
            </p>
          </div>
          <a href="${escapeHtml(v.url)}" target="_blank" rel="noopener" class="tag tag-video">
            ▶ Abrir Vídeo en YouTube
          </a>
        </div>
        <p style="font-size: 0.92rem; margin-bottom: 0.9rem; color: #cbd5e1;">
          ${escapeHtml(v.summary)}
        </p>
        <div style="display: grid; gap: 0.6rem;">
          ${v.highlights.map(h => `
            <div style="background: rgba(15, 23, 42, 0.55); border: 1px solid var(--border); border-radius: 9px; padding: 0.7rem 0.9rem; display: flex; gap: 0.85rem; align-items: flex-start;">
              <a href="${escapeHtml(h.url)}" target="_blank" rel="noopener" class="tag tag-video" style="flex-shrink: 0; margin-top: 0.1rem;">
                ⏱ ${escapeHtml(h.time)}
              </a>
              <div style="font-size: 0.89rem;">
                <strong style="color: var(--primary); display: block; margin-bottom: 0.15rem;">${escapeHtml(h.topic)}</strong>
                <span style="color: #e2e8f0;">${escapeHtml(h.detail)}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `).join("");
  }

  // 3. Simulador interactivo del Quantum ("Las paredes gordas" del Vídeo 4 [10:30])
  window.updateQuantumSimulator = function () {
    const qSlider = document.getElementById("sim-quantum-size");
    const bSlider = document.getElementById("sim-process-burst");
    if (!qSlider || !bSlider) return;

    const quantum = parseInt(qSlider.value, 10);
    const burst = parseInt(bSlider.value, 10);
    const ctxCost = 2; // Coste fijo de las dos "paredes" de cambio de contexto (entrada + salida)

    document.getElementById("sim-q-val").textContent = `${quantum} ms`;
    document.getElementById("sim-b-val").textContent = `${burst} ms`;

    const usefulWork = Math.min(quantum, burst);
    const idleTime = quantum > burst ? (quantum - burst) : 0;
    const totalSlot = ctxCost + quantum;
    const ctxPct = Math.round((ctxCost / totalSlot) * 100);
    const workPct = Math.round((usefulWork / totalSlot) * 100);
    const idlePct = Math.max(0, 100 - ctxPct - workPct);

    const bar = document.getElementById("quantum-visual-bar");
    bar.innerHTML = `
      <div class="q-segment q-ctx" style="width: ${ctxPct}%;" title="Cambio de Contexto (${ctxCost} ms)">
        Cambio Contexto (${ctxPct}%)
      </div>
      <div class="q-segment q-work" style="width: ${workPct}%;" title="Trabajo útil de CPU (${usefulWork} ms)">
        Trabajo Útil CPU (${workPct}%)
      </div>
      ${idlePct > 0 ? `
        <div class="q-segment q-idle" style="width: ${idlePct}%;" title="Hueco de CPU Ociosa (${idleTime} ms)">
          CPU Ociosa (${idlePct}%)
        </div>
      ` : ""}
    `;

    const diag = document.getElementById("quantum-diagnosis");
    if (quantum <= 3) {
      diag.className = "alert-box alert-danger";
      diag.innerHTML = `<strong>⚠️ Quantum DEMASIADO PEQUEÑO (Vídeo 4 [12:55]):</strong> El cambio de contexto ("las paredes gordas", que nunca son gratis) se come el <strong>${ctxPct}%</strong> del tiempo. La CPU pasa más tiempo guardando y cargando registros entre procesos que ejecutando código real.`;
    } else if (idleTime >= 4) {
      diag.className = "alert-box alert-warning";
      diag.innerHTML = `<strong>⚠️ Quantum DEMASIADO GRANDE (Vídeo 4 [16:50]):</strong> El proceso terminó su ráfaga (${burst} ms) antes de agotar el quantum (${quantum} ms). Como explicó el profesor en la pizarra, queda un hueco de <strong>${idleTime} ms (${idlePct}%) donde la CPU se queda OCIOSA</strong> sin hacer nada esperando al cambio de contexto.`;
    } else {
      diag.className = "alert-box alert-success";
      diag.innerHTML = `<strong>✅ Quantum EQUILIBRADO:</strong> El porcentaje de trabajo útil es alto (${workPct}%), la sobrecarga del cambio de contexto está controlada (${ctxPct}%) y apenas se desperdicia CPU ociosa (${idlePct}%).`;
    }
  };

  // 4. Renderizar Tablas de Planificación de la Actividad 1.1
  window.toggleSchedSolutions = function () {
    state.hideSchedSolutions = !state.hideSchedSolutions;
    renderSchedulingTables();
  };

  function renderSchedulingTables() {
    const container = document.getElementById("sched-tables-container");
    if (!container) return;

    const btn = document.getElementById("btn-toggle-sched");
    if (btn) {
      btn.textContent = state.hideSchedSolutions
        ? "👁 Mostrar soluciones de las tablas"
        : "🙈 Ocultar soluciones para practicar a papel";
    }

    const renderSupuesto = (sup) => `
      <div class="card" style="margin-bottom: 1.25rem;">
        <h4 class="card-title" style="margin-bottom: 0.6rem;">${escapeHtml(sup.title)}</h4>
        <table class="data-table" style="max-width: 520px; margin-bottom: 1rem;">
          <thead>
            <tr><th>Proceso</th><th>Llegada (t)</th><th>Tiempo necesario (Ráfaga)</th></tr>
          </thead>
          <tbody>
            ${sup.processes.map(p => `
              <tr>
                <td><strong>Proceso ${escapeHtml(p.name)}</strong></td>
                <td>${p.arrival}</td>
                <td>${p.burst}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>

        ${sup.cases.map(c => {
          const totalTicks = c.cpus[0].length;
          return `
            <div style="margin-top: 1rem; padding-top: 0.85rem; border-top: 1px solid var(--border);">
              <strong style="color: var(--primary); display: block; margin-bottom: 0.3rem;">${escapeHtml(c.label)}</strong>
              <p style="font-size: 0.86rem; color: var(--text-muted); margin-bottom: 0.5rem;">
                ${state.hideSchedSolutions ? "<em>Solución oculta. Dibuja la tabla en tu papel y pulsa 'Mostrar soluciones' para comprobar.</em>" : escapeHtml(c.explanation)}
              </p>
              <div style="overflow-x: auto;">
                <table class="data-table" style="font-size: 0.82rem;">
                  <thead>
                    <tr>
                      <th>Tiempo</th>
                      ${Array.from({ length: totalTicks }, (_, i) => `<th style="text-align:center;">${i + 1}</th>`).join("")}
                    </tr>
                  </thead>
                  <tbody>
                    ${c.cpus.map((row, idx) => `
                      <tr>
                        <td><strong>CPU ${idx + 1}</strong></td>
                        ${row.map(cell => {
                          if (state.hideSchedSolutions) {
                            return `<td style="text-align:center; color: var(--text-muted);">?</td>`;
                          }
                          const cls = ["A","B","C","D"].includes(cell) ? `cpu-cell-${cell}` : "";
                          return `<td class="${cls}" style="text-align:center;">${escapeHtml(cell)}</td>`;
                        }).join("")}
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    container.innerHTML =
      renderSupuesto(window.PSP_DATA.schedulingTables.supuesto1) +
      renderSupuesto(window.PSP_DATA.schedulingTables.supuesto2);
  }

  // 5. Simulador de Reparto Cíclico vs Reparto por Bloques (Actividad 2.4)
  window.updateWorkloadSimulator = function () {
    const nInput = document.getElementById("sim-work-n");
    const mInput = document.getElementById("sim-work-m");
    if (!nInput || !mInput) return;

    let N = Math.max(1, Math.min(40, parseInt(nInput.value, 10) || 11));
    let M = Math.max(1, Math.min(10, parseInt(mInput.value, 10) || 3));

    // Reparto cíclico
    let ciclicoHtml = "";
    for (let id = 0; id < M; id++) {
      let items = [];
      for (let i = id; i < N; i += M) {
        items.push(i);
      }
      ciclicoHtml += `
        <div style="margin-bottom: 0.45rem; font-size: 0.87rem;">
          <strong style="color: var(--primary);">Hilo ${id}</strong> (<code>for (int i = ${id}; i &lt; ${N}; i += ${M})</code>):
          <span style="color: #e2e8f0;">[${items.join(", ")}]</span>
          <span style="color: var(--text-muted); font-size: 0.78rem;">(${items.length} tareas)</span>
        </div>
      `;
    }

    // Reparto por bloques (Fórmula rápida examen: último hilo hasta N, y fórmula equitativa con resto)
    const tamBase = Math.floor(N / M);
    const resto = N % M;
    let bloquesEquitativoHtml = "";
    let actual = 0;
    for (let id = 0; id < M; id++) {
      const cant = tamBase + (id < resto ? 1 : 0);
      const fin = actual + cant;
      let items = [];
      for (let i = actual; i < fin; i++) items.push(i);
      bloquesEquitativoHtml += `
        <div style="margin-bottom: 0.45rem; font-size: 0.87rem;">
          <strong style="color: #86efac;">Hilo ${id}</strong> (rango <code>[${actual} .. ${fin - 1}]</code>):
          <span style="color: #e2e8f0;">[${items.join(", ")}]</span>
          <span style="color: var(--text-muted); font-size: 0.78rem;">(${items.length} tareas)</span>
        </div>
      `;
      actual = fin;
    }

    document.getElementById("sim-ciclico-out").innerHTML = ciclicoHtml;
    document.getElementById("sim-bloques-out").innerHTML = bloquesEquitativoHtml;
  };

  // 6. Sub-navegación de Teoría
  window.switchTheorySection = function (secId) {
    state.activeTheorySection = secId;
    document.querySelectorAll("#panel-teoria .sub-pill").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.sec === secId);
    });
    document.querySelectorAll(".theory-subpanel").forEach(p => {
      p.style.display = p.id === `theory-${secId}` ? "block" : "none";
    });
    saveState();
  };

  // 7. Módulo 3: Laboratorio de Code Review ("Caza el Bug")
  function renderCodeReviewSidebar() {
    const listEl = document.getElementById("cr-sidebar-list");
    if (!listEl) return;

    listEl.innerHTML = window.PSP_DATA.codeReviews.map((cr, idx) => {
      const isDone = !!state.completedCR[cr.id];
      const isActive = idx === state.activeCRIndex;
      return `
        <button class="cr-list-item ${isActive ? "active" : ""} ${isDone ? "completed" : ""}"
                onclick="selectCodeReview(${idx})">
          <span style="overflow: hidden; text-overflow: ellipsis;">${escapeHtml(cr.title)}</span>
          <span class="cr-status-dot" title="${isDone ? "Completado" : "Pendiente"}"></span>
        </button>
      `;
    }).join("");
  }

  window.selectCodeReview = function (idx) {
    state.activeCRIndex = idx;
    renderCodeReviewSidebar();
    renderActiveCodeReview();
    saveState();
  };

  window.toggleCRLine = function (lineNumber) {
    const cr = window.PSP_DATA.codeReviews[state.activeCRIndex];
    if (!state.selectedCRLines[cr.id]) {
      state.selectedCRLines[cr.id] = [];
    }
    const arr = state.selectedCRLines[cr.id];
    const pos = arr.indexOf(lineNumber);
    if (pos >= 0) {
      arr.splice(pos, 1);
    } else {
      arr.push(lineNumber);
    }
    renderActiveCodeReview(false);
    saveState();
  };

  window.verifyCodeReview = function () {
    const cr = window.PSP_DATA.codeReviews[state.activeCRIndex];
    state.completedCR[cr.id] = true;
    renderCodeReviewSidebar();
    renderActiveCodeReview(true);
    saveState();
  };

  function renderActiveCodeReview(revealSolution = false) {
    const cr = window.PSP_DATA.codeReviews[state.activeCRIndex];
    const mainEl = document.getElementById("cr-main-view");
    if (!mainEl || !cr) return;

    const selected = state.selectedCRLines[cr.id] || [];
    const hitBugs = cr.bugLines.filter(ln => selected.includes(ln));

    mainEl.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <span class="tag tag-code">${escapeHtml(cr.category)}</span>
            <span class="tag tag-exam" style="margin-left: 0.4rem;">${escapeHtml(cr.difficulty)}</span>
            <h3 class="card-title" style="margin-top: 0.5rem; font-size: 1.25rem;">${escapeHtml(cr.title)}</h3>
          </div>
          <div style="display: flex; gap: 0.4rem;">
            ${state.activeCRIndex > 0 ? `<button class="btn btn-outline btn-sm" onclick="selectCodeReview(${state.activeCRIndex - 1})">← Anterior</button>` : ""}
            ${state.activeCRIndex < window.PSP_DATA.codeReviews.length - 1 ? `<button class="btn btn-outline btn-sm" onclick="selectCodeReview(${state.activeCRIndex + 1})">Siguiente →</button>` : ""}
          </div>
        </div>

        <p style="color: #cbd5e1; font-size: 0.93rem; margin-bottom: 0.75rem;">
          <strong>Contexto del ejercicio:</strong> ${escapeHtml(cr.context)}
        </p>

        <div class="alert-box alert-info" style="margin-bottom: 0.75rem;">
          🖱 <strong>Instrucciones de Code Review:</strong> Haz clic sobre la línea o líneas de código donde está el error (como si las rodearas con el bolígrafo en el examen), escribe qué ocurre y pulsa <strong>"Comprobar Diagnóstico y Ver Corrección"</strong>.
        </div>

        <div class="code-viewer-interactive">
          ${cr.code.map((line, i) => {
            const ln = i + 1;
            const isSel = selected.includes(ln);
            const isBugRevealed = revealSolution && cr.bugLines.includes(ln);
            return `
              <div class="code-line ${isSel ? "selected" : ""} ${isBugRevealed ? "bug-line-revealed" : ""}"
                   onclick="toggleCRLine(${ln})">
                <span class="line-num">${ln}</span>
                <span class="line-text">${escapeHtml(line)}</span>
              </div>
            `;
          }).join("")}
        </div>

        <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.85rem;">
          Líneas marcadas por ti: <strong>${selected.length > 0 ? selected.sort((a,b)=>a-b).join(", ") : "Ninguna todavía (haz clic en el código)"}</strong>
        </div>

        <div style="margin-bottom: 1rem;">
          <label style="display: block; font-size: 0.86rem; font-weight: 600; margin-bottom: 0.35rem; color: var(--text-muted);">
            ✍️ Tu respuesta de examen (¿Por qué falla este código y cómo lo arreglarías a papel?):
          </label>
          <textarea class="input-field" style="width: 100%; min-height: 75px; font-family: var(--font-sans);"
                    placeholder="Escribe aquí tu diagnóstico antes de ver la solución del profesor..."></textarea>
        </div>

        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <button class="btn btn-primary" onclick="verifyCodeReview()">
            🔍 Comprobar Diagnóstico y Ver Corrección
          </button>
          <button class="btn btn-outline" onclick="state_clearCRSelection('${cr.id}')">
            Limpiar líneas marcadas
          </button>
        </div>

        ${revealSolution ? `
          <div style="margin-top: 1.35rem; padding-top: 1.2rem; border-top: 1px solid var(--border);">
            <div class="alert-box ${hitBugs.length > 0 ? "alert-success" : "alert-warning"}">
              <strong>Líneas clave del bug: [${cr.bugLines.join(", ")}]</strong> —
              ${hitBugs.length > 0
                ? `¡Has cazado ${hitBugs.length} de ${cr.bugLines.length} líneas críticas!`
                : "Fíjate en las líneas resaltadas en rojo arriba."}
            </div>

            <div class="teacher-quote">
              <div class="quote-header">💥 ¿Qué ocurre al ejecutar este código? (Síntoma)</div>
              <p>${escapeHtml(cr.symptom)}</p>
            </div>

            <div class="card" style="background: rgba(15, 23, 42, 0.6); margin: 0.85rem 0;">
              <strong style="color: var(--primary); display: block; margin-bottom: 0.35rem;">
                🎓 Explicación para clavar la pregunta en el examen:
              </strong>
              <p style="font-size: 0.92rem;">${escapeHtml(cr.explanation)}</p>
            </div>

            <strong style="color: #86efac; display: block; margin-top: 0.85rem;">✅ Código Corregido (lo que debes escribir en el papel):</strong>
            <pre class="code-block"><code>${escapeHtml(cr.fixedCode)}</code></pre>
          </div>
        ` : ""}
      </div>
    `;
  }

  window.state_clearCRSelection = function (crId) {
    state.selectedCRLines[crId] = [];
    renderActiveCodeReview(false);
    saveState();
  };

  // 8. Módulo 4: Entrenador de "Escribir Código a Mano (Modo Papel)"
  let paperTimerInterval = null;
  let paperTimerSeconds = 0;

  window.togglePaperTimer = function () {
    const btn = document.getElementById("btn-paper-timer");
    if (paperTimerInterval) {
      clearInterval(paperTimerInterval);
      paperTimerInterval = null;
      if (btn) btn.textContent = "▶ Continuar Cronómetro";
    } else {
      paperTimerInterval = setInterval(() => {
        paperTimerSeconds++;
        const m = String(Math.floor(paperTimerSeconds / 60)).padStart(2, "0");
        const s = String(paperTimerSeconds % 60).padStart(2, "0");
        const disp = document.getElementById("paper-timer-display");
        if (disp) disp.textContent = `${m}:${s}`;
      }, 1000);
      if (btn) btn.textContent = "⏸ Pausar Cronómetro";
    }
  };

  window.resetPaperTimer = function () {
    if (paperTimerInterval) {
      clearInterval(paperTimerInterval);
      paperTimerInterval = null;
    }
    paperTimerSeconds = 0;
    const disp = document.getElementById("paper-timer-display");
    if (disp) disp.textContent = "00:00";
    const btn = document.getElementById("btn-paper-timer");
    if (btn) btn.textContent = "⏱ Iniciar Cronómetro de Papel";
  };

  function renderPaperSidebar() {
    const listEl = document.getElementById("pe-sidebar-list");
    if (!listEl) return;

    listEl.innerHTML = window.PSP_DATA.paperExercises.map((pe, idx) => {
      const isDone = !!state.completedPE[pe.id];
      const isActive = idx === state.activePEIndex;
      return `
        <button class="cr-list-item ${isActive ? "active" : ""} ${isDone ? "completed" : ""}"
                onclick="selectPaperExercise(${idx})">
          <span style="overflow: hidden; text-overflow: ellipsis;">${escapeHtml(pe.title)}</span>
          <span class="cr-status-dot"></span>
        </button>
      `;
    }).join("");
  }

  window.selectPaperExercise = function (idx) {
    state.activePEIndex = idx;
    renderPaperSidebar();
    renderActivePaperExercise();
    saveState();
  };

  window.onPaperCodeInput = function (peId, value) {
    state.userCodePE[peId] = value;
    autoCheckRubric(peId, value);
    saveState();
  };

  function autoCheckRubric(peId, codeText) {
    const pe = window.PSP_DATA.paperExercises.find(x => x.id === peId);
    if (!pe) return;
    if (!state.checkedRubricPE[peId]) state.checkedRubricPE[peId] = {};

    pe.rubric.forEach((r, idx) => {
      if (r.regex) {
        try {
          const re = new RegExp(r.regex);
          if (re.test(codeText)) {
            state.checkedRubricPE[peId][idx] = true;
          }
        } catch (e) {}
      }
      const cb = document.getElementById(`rubric-cb-${peId}-${idx}`);
      const row = document.getElementById(`rubric-row-${peId}-${idx}`);
      if (cb) cb.checked = !!state.checkedRubricPE[peId][idx];
      if (row) row.classList.toggle("auto-matched", !!state.checkedRubricPE[peId][idx]);
    });
    updateRubricScoreDisplay(peId);
  }

  window.toggleRubricItem = function (peId, idx, checked) {
    if (!state.checkedRubricPE[peId]) state.checkedRubricPE[peId] = {};
    state.checkedRubricPE[peId][idx] = checked;
    const row = document.getElementById(`rubric-row-${peId}-${idx}`);
    if (row) row.classList.toggle("auto-matched", checked);
    updateRubricScoreDisplay(peId);
    saveState();
  };

  function updateRubricScoreDisplay(peId) {
    const pe = window.PSP_DATA.paperExercises.find(x => x.id === peId);
    if (!pe) return;
    const checks = state.checkedRubricPE[peId] || {};
    const total = pe.rubric.length;
    const done = Object.keys(checks).filter(k => checks[k]).length;
    const scoreEl = document.getElementById(`rubric-score-${peId}`);
    if (scoreEl) {
      scoreEl.textContent = `${done} / ${total} puntos de rúbrica cumplidos`;
    }
    if (done === total) {
      state.completedPE[peId] = true;
      renderPaperSidebar();
    }
  }

  window.revealPaperHint = function (id) {
    const el = document.getElementById(id);
    if (el) el.style.display = el.style.display === "none" ? "block" : "none";
  };

  window.markPaperExerciseDone = function (peId) {
    state.completedPE[peId] = true;
    renderPaperSidebar();
    saveState();
    const solEl = document.getElementById(`pe-sol-${peId}`);
    if (solEl) solEl.style.display = "block";
  };

  function renderActivePaperExercise() {
    const pe = window.PSP_DATA.paperExercises[state.activePEIndex];
    const mainEl = document.getElementById("pe-main-view");
    if (!mainEl || !pe) return;

    const savedCode = state.userCodePE[pe.id] || "";
    const checks = state.checkedRubricPE[pe.id] || {};

    mainEl.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <span class="tag tag-exam">${escapeHtml(pe.badge)}</span>
            <h3 class="card-title" style="margin-top: 0.45rem; font-size: 1.22rem;">${escapeHtml(pe.title)}</h3>
          </div>
          <div style="display: flex; gap: 0.5rem; align-items: center;">
            <span id="paper-timer-display" style="font-family: var(--font-mono); font-weight: 700; font-size: 1.05rem; color: var(--primary); background: rgba(15,23,42,0.7); padding: 0.3rem 0.65rem; border-radius: 6px;">00:00</span>
            <button id="btn-paper-timer" class="btn btn-outline btn-sm" onclick="togglePaperTimer()">⏱ Iniciar Cronómetro de Papel</button>
            <button class="btn btn-outline btn-sm" onclick="resetPaperTimer()">↺</button>
          </div>
        </div>

        <div class="alert-box alert-info" style="white-space: pre-line; font-size: 0.93rem;"><strong>📝 Enunciado de Examen:</strong>
${escapeHtml(pe.statement)}</div>

        <div class="teacher-quote">
          <div class="quote-header">💡 Consejos del profesor para escribir este ejercicio en folio</div>
          <ul style="padding-left: 1.2rem; font-size: 0.89rem;">
            ${pe.paperTips.map(t => `<li style="margin-bottom: 0.25rem;">${escapeHtml(t)}</li>`).join("")}
          </ul>
        </div>

        <div style="display: flex; gap: 0.6rem; flex-wrap: wrap; margin: 0.85rem 0;">
          <button class="btn btn-outline btn-sm" onclick="revealPaperHint('hint1-${pe.id}')">
            🧩 Pista 1: ¿Qué clases y atributos necesito?
          </button>
          <button class="btn btn-outline btn-sm" onclick="revealPaperHint('hint2-${pe.id}')">
            🔑 Pista 2: Firmas y métodos clave
          </button>
        </div>

        <div id="hint1-${pe.id}" style="display: none;" class="alert-box alert-warning">
          <strong style="display:block; margin-bottom:0.25rem;">Pista 1 (Estructura de piezas):</strong>
          <div style="white-space: pre-line; font-family: var(--font-mono); font-size: 0.84rem;">${escapeHtml(pe.hints.step1)}</div>
        </div>

        <div id="hint2-${pe.id}" style="display: none;" class="alert-box alert-warning">
          <strong style="display:block; margin-bottom:0.25rem;">Pista 2 (Firmas exactas sin autocompletado):</strong>
          <div style="white-space: pre-line; font-family: var(--font-mono); font-size: 0.84rem;">${escapeHtml(pe.hints.step2)}</div>
        </div>

        <div style="margin-top: 1rem;">
          <label style="font-size: 0.88rem; font-weight: 700; color: var(--primary); display: block; margin-bottom: 0.3rem;">
            📄 Folio de Práctica (Escríbelo primero en un papel físico o en este folio sin autocompletado; la rúbrica de abajo detectará automáticamente tus aciertos):
          </label>
          <div class="paper-sheet">
            <textarea class="paper-textarea"
                      spellcheck="false"
                      autocorrect="off"
                      autocapitalize="off"
                      placeholder="// Escribe tu código Java a mano aquí (sin ayudas de IntelliJ) o hazlo en un folio real y marca la rúbrica debajo..."
                      oninput="onPaperCodeInput('${pe.id}', this.value)">${escapeHtml(savedCode)}</textarea>
          </div>
        </div>

        <div style="margin-top: 1.2rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.6rem;">
            <strong style="color: #fff; font-size: 0.98rem;">✅ Rúbrica de Corrección de Examen (Autocomprobación de tu papel):</strong>
            <span id="rubric-score-${pe.id}" class="tag tag-success">0 / ${pe.rubric.length} puntos de rúbrica cumplidos</span>
          </div>
          ${pe.rubric.map((r, idx) => {
            const isChecked = !!checks[idx];
            return `
              <label id="rubric-row-${pe.id}-${idx}" class="rubric-item ${isChecked ? "auto-matched" : ""}">
                <input id="rubric-cb-${pe.id}-${idx}" type="checkbox" ${isChecked ? "checked" : ""}
                       onchange="toggleRubricItem('${pe.id}', ${idx}, this.checked)">
                <span>${escapeHtml(r.text)}</span>
              </label>
            `;
          }).join("")}
        </div>

        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; margin-top: 1.1rem;">
          <button class="btn btn-success" onclick="markPaperExerciseDone('${pe.id}')">
            👁 Mostrar Solución Oficial Comentada y Marcar Completado
          </button>
          <button class="btn btn-outline" onclick="revealPaperHint('pe-sol-${pe.id}')">
            Alternar Solución
          </button>
        </div>

        <div id="pe-sol-${pe.id}" style="display: none; margin-top: 1.2rem; padding-top: 1rem; border-top: 1px solid var(--border);">
          <strong style="color: #86efac; display: block; margin-bottom: 0.4rem;">🏆 Solución de 10 para escribir en el examen:</strong>
          <pre class="code-block"><code>${escapeHtml(pe.solution)}</code></pre>
        </div>
      </div>
    `;

    updateRubricScoreDisplay(pe.id);
  }

  // 9. Módulo 6: Simulacro Completo de Examen
  function renderExamSimulacro() {
    const mcqContainer = document.getElementById("exam-mcq-container");
    const openContainer = document.getElementById("exam-open-container");
    if (!mcqContainer || !openContainer) return;

    mcqContainer.innerHTML = window.PSP_DATA.examQuestions.mcq.map((q, idx) => `
      <div class="card" style="margin-bottom: 1rem;">
        <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;">
          <strong style="color: var(--primary);">Pregunta Test ${idx + 1}</strong>
          <span class="tag tag-theory">${q.points} pts</span>
        </div>
        <p style="font-weight: 600; margin-bottom: 0.8rem;">${escapeHtml(q.question)}</p>
        <div>
          ${q.options.map((opt, oIdx) => {
            const chosen = state.quizAnswers[q.id];
            let cls = "";
            if (chosen !== undefined) {
              if (oIdx === q.correct) cls = "correct";
              else if (oIdx === chosen) cls = "incorrect";
            }
            return `
              <div class="quiz-option ${cls}" onclick="answerExamMCQ('${q.id}', ${oIdx})">
                <input type="radio" name="mcq-${q.id}" ${chosen === oIdx ? "checked" : ""}>
                <span>${escapeHtml(opt)}</span>
              </div>
            `;
          }).join("")}
        </div>
        ${state.quizAnswers[q.id] !== undefined ? `
          <div class="alert-box ${state.quizAnswers[q.id] === q.correct ? "alert-success" : "alert-danger"}" style="margin-top: 0.65rem;">
            ${escapeHtml(q.feedback)}
          </div>
        ` : ""}
      </div>
    `).join("");

    openContainer.innerHTML = window.PSP_DATA.examQuestions.openTheory.map((ot, idx) => `
      <div class="card" style="margin-bottom: 1rem;">
        <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;">
          <strong style="color: var(--accent);">Pregunta de Desarrollo a Papel ${idx + 1}</strong>
          <span class="tag tag-exam">${ot.points} pts</span>
        </div>
        <p style="font-weight: 600; margin-bottom: 0.6rem;">${escapeHtml(ot.question)}</p>
        <p style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 0.5rem;">
          Palabras clave que busca el profesor al corregir: ${ot.keyConcepts.map(k => `<code>${escapeHtml(k)}</code>`).join(" · ")}
        </p>
        <textarea class="input-field" style="width:100%; min-height: 95px; margin-bottom: 0.6rem;"
                  placeholder="Redacta aquí tu respuesta como en el examen escrito..."></textarea>
        <button class="btn btn-outline btn-sm" onclick="revealPaperHint('ot-ans-${ot.id}')">
          👁 Ver Respuesta Modelo del Profesor
        </button>
        <div id="ot-ans-${ot.id}" style="display:none; margin-top: 0.75rem;" class="alert-box alert-success">
          <div style="white-space: pre-line;">${escapeHtml(ot.modelAnswer)}</div>
        </div>
      </div>
    `).join("");
  }

  window.answerExamMCQ = function (qId, optionIdx) {
    state.quizAnswers[qId] = optionIdx;
    renderExamSimulacro();
    saveState();
  };

  window.calculateSimulacroScore = function () {
    let mcqScore = 0;
    window.PSP_DATA.examQuestions.mcq.forEach(q => {
      if (state.quizAnswers[q.id] === q.correct) mcqScore += q.points;
    });

    const otScore = parseFloat(document.getElementById("sim-self-ot")?.value || "0");
    const crScore = parseFloat(document.getElementById("sim-self-cr")?.value || "0");
    const codeScore = parseFloat(document.getElementById("sim-self-code")?.value || "0");
    const total = (mcqScore + otScore + crScore + codeScore).toFixed(2);

    const out = document.getElementById("simulacro-final-result");
    if (out) {
      out.style.display = "block";
      out.className = `alert-box ${total >= 5 ? "alert-success" : "alert-danger"}`;
      out.innerHTML = `
        <h4 style="font-size: 1.2rem; margin-bottom: 0.35rem;">Nota Estimada del Simulacro: ${total} / 10.00</h4>
        <p>Desglose: Test Teoría (${mcqScore.toFixed(2)} / 1.50) + Desarrollo Teoría (${otScore.toFixed(2)} / 1.00) + Code Review a Papel (${crScore.toFixed(2)} / 3.50) + Escritura de Código a Mano (${codeScore.toFixed(2)} / 4.00).</p>
      `;
    }
  };

  // Inicialización al cargar el DOM
  document.addEventListener("DOMContentLoaded", () => {
    loadState();
    renderVideosGuide();
    renderSchedulingTables();
    updateQuantumSimulator();
    updateWorkloadSimulator();
    renderCodeReviewSidebar();
    renderActiveCodeReview(false);
    renderPaperSidebar();
    renderActivePaperExercise();
    renderExamSimulacro();
    updateHeaderProgress();

    if (state.activeTab) {
      window.switchTab(state.activeTab);
    }
    if (state.activeTheorySection) {
      window.switchTheorySection(state.activeTheorySection);
    }
  });
})();
