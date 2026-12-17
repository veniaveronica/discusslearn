/**
 * Quiz module: collects student name and class before starting,
 * manages questions and streak scoring, and generates a downloadable report.
 */
window.DiscussLearnQuiz = (function () {
  const BASE_POINTS = 10;
  const STREAK_BONUS = 5;

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function toFileSlug(value) {
    return value
      .trim()
      .replace(/[^a-z0-9]+/gi, "_")
      .replace(/^_+|_+$/g, "") || "Student";
  }

  function downloadReportImage(report) {
    const canvas = document.createElement("canvas");
    canvas.width = 760;
    canvas.height = 560;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background
    ctx.fillStyle = "#FBEAF2";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Outer card
    drawRoundedRect(ctx, 28, 28, 704, 504, 28);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#8B2252";
    ctx.stroke();

    // Inner double border
    drawRoundedRect(ctx, 38, 38, 684, 484, 22);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#8B2252";
    ctx.stroke();

    // Top tag pill
    drawRoundedRect(ctx, 210, 62, 340, 34, 17);
    ctx.fillStyle = "#FBEAF2";
    ctx.fill();

    ctx.textAlign = "center";
    ctx.fillStyle = "#6F1740";
    ctx.font = "600 15px Poppins, system-ui, sans-serif";
    ctx.fillText("DISCUSSLEARN · QUIZ SCORE REPORT", 380, 84);

    // Badge title
    ctx.fillStyle = "#1E293B";
    ctx.font = "700 28px Poppins, system-ui, sans-serif";
    ctx.fillText(report.badge, 380, 134);

    // Score number
    ctx.fillStyle = "#8B2252";
    ctx.font = "800 92px Poppins, system-ui, sans-serif";
    ctx.fillText(String(report.percent), 380, 228);

    ctx.fillStyle = "#64748B";
    ctx.font = "600 14px Poppins, system-ui, sans-serif";
    ctx.fillText("FINAL SCORE (OUT OF 100)", 380, 254);

    // Student & score details box
    drawRoundedRect(ctx, 76, 278, 608, 172, 18);
    ctx.fillStyle = "#F8FAFC";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#F3C6DC";
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.font = "600 18px Poppins, system-ui, sans-serif";
    ctx.fillStyle = "#1E293B";
    ctx.fillText(`Name   : ${report.studentName}`, 106, 318);
    ctx.fillText(`Class  : ${report.studentClass}`, 106, 352);

    ctx.font = "500 16px Poppins, system-ui, sans-serif";
    ctx.fillStyle = "#475569";
    ctx.fillText(
      `Result : ${report.correctCount} / ${report.totalQuestions} correct · ${report.score} pts · Best streak ${report.bestStreak}`,
      106,
      388
    );
    ctx.fillText(`Date   : ${report.dateLabel}`, 106, 420);

    // Footer note
    ctx.textAlign = "center";
    ctx.fillStyle = "#64748B";
    ctx.font = "500 14px Poppins, system-ui, sans-serif";
    ctx.fillText("Topic: Discussion Text · Carbon Footprints", 380, 492);

    const filename = `DiscussLearn-Quiz-${toFileSlug(report.studentName)}-${toFileSlug(report.studentClass)}.png`;
    const link = document.createElement("a");
    link.download = filename;
    link.href = canvas.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function randomInt(max) {
    if (typeof window !== "undefined" && window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function shuffleArray(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function prepareQuestions(questions) {
    return shuffleArray(questions).map(([prompt, options, correctIndex, explanation]) => {
      const indexed = options.map((text, idx) => ({ text, isCorrect: idx === correctIndex }));
      const shuffledOptions = shuffleArray(indexed);
      return [
        prompt,
        shuffledOptions.map((item) => item.text),
        shuffledOptions.findIndex((item) => item.isCorrect),
        explanation
      ];
    });
  }

  const STORAGE_KEY = "discusslearn_quiz_state_v1";
  const MAX_ATTEMPTS = 1;

  function loadState() {
    try {
      const raw = window.localStorage && window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { attemptsUsed: 0, inProgress: null, lastReport: null };
      const parsed = JSON.parse(raw);
      return {
        attemptsUsed: Number(parsed.attemptsUsed) || 0,
        inProgress: parsed.inProgress || null,
        lastReport: parsed.lastReport || null
      };
    } catch (_) {
      return { attemptsUsed: 0, inProgress: null, lastReport: null };
    }
  }

  function saveState(state) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    } catch (_) {
      // Ignore storage errors in private browsing modes
    }
  }

  function buildAccuracyList(history) {
    const list = document.createElement("div");
    list.className = "accuracy-list";

    history.forEach((item, index) => {
      const row = document.createElement("div");
      row.className = `acc-item ${item.isCorrect ? "ok" : "no"}`;

      const head = document.createElement("div");
      head.className = "acc-head";
      head.textContent = `${item.isCorrect ? "✓" : "✕"} Question ${index + 1}`;
      row.appendChild(head);

      const qText = document.createElement("p");
      qText.className = "acc-q";
      qText.textContent = item.prompt;
      row.appendChild(qText);

      const picked = document.createElement("p");
      picked.className = "acc-ans";
      picked.textContent = `Your answer: ${item.pickedText}`;
      row.appendChild(picked);

      if (!item.isCorrect) {
        const right = document.createElement("p");
        right.className = "acc-ans acc-right";
        right.textContent = `Correct answer: ${item.correctText}`;
        row.appendChild(right);
      }

      const why = document.createElement("small");
      why.className = "mu";
      why.textContent = item.explanation;
      row.appendChild(why);

      list.appendChild(row);
    });

    return list;
  }

  function init(questions) {
    const quizBox = document.querySelector("#qbox");
    if (!quizBox) return;

    let state = loadState();
    let studentName = state.lastReport ? state.lastReport.studentName : "";
    let studentClass = state.lastReport ? state.lastReport.studentClass : "";
    let activeQuestions = [];
    let answerHistory = [];
    let currentIndex = 0;
    let score = 0;
    let streak = 0;
    let bestStreak = 0;
    let correctCount = 0;
    let locked = false;

    function resetStats() {
      activeQuestions = prepareQuestions(questions);
      answerHistory = [];
      currentIndex = 0;
      score = 0;
      streak = 0;
      bestStreak = 0;
      correctCount = 0;
      locked = false;
    }

    function persistProgress(nextIndex) {
      state.inProgress = {
        studentName,
        studentClass,
        activeQuestions,
        answerHistory,
        currentIndex: nextIndex,
        score,
        streak,
        bestStreak,
        correctCount
      };
      saveState(state);
    }

    function renderStartForm() {
      if (state.attemptsUsed >= MAX_ATTEMPTS && state.lastReport) {
        renderSummary(state.lastReport);
        return;
      }

      const attemptNote = "You have 1 attempt on this device.";

      quizBox.innerHTML = `
        <div class="center">
          <span class="tag">Student Identity</span>
          <h2>Before You Start</h2>
          <p class="mu">Enter your full name and class before working on the ${questions.length} questions. ${attemptNote}</p>
          <form class="quiz-form" id="quiz-start-form" novalidate>
            <div class="quiz-field">
              <label for="student-name">Full Name</label>
              <input id="student-name" type="text" placeholder="e.g. Siti Aisyah" autocomplete="name" required>
            </div>
            <div class="quiz-field">
              <label for="student-class">Class</label>
              <input id="student-class" type="text" placeholder="e.g. XII IPA 1 / 12-A" required>
            </div>
            <div class="quiz-error" id="quiz-form-err" aria-live="polite"></div>
            <button type="submit" class="btn">Start Quiz →</button>
          </form>
        </div>
      `;

      const form = quizBox.querySelector("#quiz-start-form");
      const nameInput = quizBox.querySelector("#student-name");
      const classInput = quizBox.querySelector("#student-class");
      const errorEl = quizBox.querySelector("#quiz-form-err");

      nameInput.value = studentName;
      classInput.value = studentClass;

      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (state.attemptsUsed >= MAX_ATTEMPTS) {
          if (state.lastReport) renderSummary(state.lastReport);
          return;
        }

        const nameVal = nameInput.value.trim();
        const classVal = classInput.value.trim();

        if (!nameVal) {
          errorEl.textContent = "Please enter your full name first.";
          nameInput.focus();
          return;
        }
        if (!classVal) {
          errorEl.textContent = "Please enter your class first.";
          classInput.focus();
          return;
        }

        studentName = nameVal;
        studentClass = classVal;
        resetStats();
        persistProgress(0);
        renderQuestion();
      });
    }

    function finishQuiz() {
      const maxScore = activeQuestions.length * BASE_POINTS + (activeQuestions.length - 1) * STREAK_BONUS;
      const percent = Math.round((score / maxScore) * 100);
      const badge =
        percent >= 85
          ? "Balanced Thinker"
          : percent >= 60
            ? "Rising Debater"
            : "Keep Practicing";

      const dateLabel = new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });

      const reportData = {
        badge,
        percent,
        studentName,
        studentClass,
        correctCount,
        totalQuestions: activeQuestions.length,
        score,
        bestStreak,
        dateLabel,
        history: answerHistory.slice()
      };

      state.attemptsUsed = Math.min(MAX_ATTEMPTS, state.attemptsUsed + 1);
      state.inProgress = null;
      state.lastReport = reportData;
      saveState(state);

      renderSummary(reportData);
    }

    function renderQuestion() {
      if (currentIndex >= activeQuestions.length) {
        finishQuiz();
        return;
      }

      const [prompt, options] = activeQuestions[currentIndex];
      const progressPct = (currentIndex / activeQuestions.length) * 100;

      quizBox.innerHTML = `
        <div class="hud">
          <span class="pill">Question ${currentIndex + 1} of ${activeQuestions.length}</span>
          <span class="pill">${score} pts</span>
          <span class="pill" ${streak > 1 ? "" : "hidden"}>Streak ${streak}</span>
          <span class="pill student-pill" id="hud-student"></span>
        </div>
        <div class="bar quiz-bar"><i style="width:${progressPct}%"></i></div>
        <div class="q">${prompt}</div>
        <div class="opts">
          ${options
            .map(
              (text, index) =>
                `<button class="opt" data-i="${index}"><span class="opt-key">${String.fromCharCode(65 + index)}</span><span>${text}</span></button>`
            )
            .join("")}
        </div>
        <div class="fb2" id="fb2" aria-live="polite"></div>
      `;

      quizBox.querySelector("#hud-student").textContent = `${studentName} · ${studentClass}`;
      locked = false;
    }

    function renderSummary(reportData) {
      const history = reportData.history || [];
      const accuracyPct = reportData.totalQuestions
        ? Math.round((reportData.correctCount / reportData.totalQuestions) * 100)
        : 0;

      quizBox.innerHTML = `
        <div class="center">
          <span class="tag">Quiz completed</span>
          <h2>${reportData.badge}</h2>
          <div id="rep" class="report-wrap">
            <div class="card report-card">
              <strong>Quiz Score Report</strong>
              <p class="mu report-brand">DiscussLearn · Discussion Text</p>
              <p class="report-name-row">Name: <strong id="report-name"></strong></p>
              <p class="report-name-row">Class: <strong id="report-class"></strong></p>
              <div class="big report-score">${reportData.percent}</div>
              <p class="report-meta">${reportData.correctCount} / ${reportData.totalQuestions} correct (${accuracyPct}%) · ${reportData.score} pts · Best streak ${reportData.bestStreak}</p>
              <p class="mu report-meta">Date: ${reportData.dateLabel}</p>
              <small class="mu">Show this card or download it to submit to your teacher.</small>
            </div>
            <div class="report-actions">
              <button type="button" class="btn sm" id="dl-rep">Download Result (PNG)</button>
              <button type="button" class="btn ghost sm" id="acc-toggle" aria-expanded="false">Show Answer Accuracy</button>
            </div>
            <div id="acc-panel" class="accuracy-panel" hidden></div>
          </div>
          <p class="mu attempt-limit-msg">Maximum attempts reached on this device (1 attempt used).</p>
        </div>
      `;

      quizBox.querySelector("#report-name").textContent = reportData.studentName;
      quizBox.querySelector("#report-class").textContent = reportData.studentClass;
      quizBox.querySelector("#dl-rep").onclick = () => downloadReportImage(reportData);

      const accToggle = quizBox.querySelector("#acc-toggle");
      const accPanel = quizBox.querySelector("#acc-panel");
      if (history.length) {
        accPanel.appendChild(buildAccuracyList(history));
        accToggle.onclick = () => {
          const isHidden = accPanel.hidden;
          accPanel.hidden = !isHidden;
          accToggle.setAttribute("aria-expanded", String(isHidden));
          accToggle.textContent = isHidden ? "Hide Answer Accuracy" : "Show Answer Accuracy";
        };
      } else {
        accToggle.hidden = true;
      }
    }

    quizBox.addEventListener("click", (event) => {
      const optionBtn = event.target.closest(".opt");
      const nextBtn = event.target.closest("#nx");

      if (nextBtn) {
        currentIndex++;
        renderQuestion();
        return;
      }

      if (!optionBtn || locked) return;
      locked = true;

      const [prompt, options, correctIndex, explanation] = activeQuestions[currentIndex];
      const pickedIndex = Number(optionBtn.dataset.i);
      const isCorrect = pickedIndex === correctIndex;
      const feedbackEl = quizBox.querySelector("#fb2");

      quizBox.querySelectorAll(".opt").forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === correctIndex) btn.classList.add("ok");
      });

      if (isCorrect) {
        streak++;
        bestStreak = Math.max(bestStreak, streak);
        correctCount++;
        const bonus = streak > 1 ? STREAK_BONUS : 0;
        const gained = BASE_POINTS + bonus;
        score += gained;
        feedbackEl.innerHTML = `<strong>Correct!</strong> +${gained} points. ${explanation}`;
      } else {
        streak = 0;
        optionBtn.classList.add("no");
        feedbackEl.innerHTML = `<strong>Not quite.</strong> ${explanation}`;
      }

      answerHistory.push({
        prompt,
        pickedText: options[pickedIndex],
        correctText: options[correctIndex],
        isCorrect,
        explanation
      });
      persistProgress(currentIndex + 1);

      const nextLabel = currentIndex + 1 < activeQuestions.length ? "Next question" : "See my result";
      feedbackEl.innerHTML += `<div class="quiz-next-wrap"><button class="btn" id="nx">${nextLabel}</button></div>`;
    });

    if (
      state.inProgress &&
      Array.isArray(state.inProgress.activeQuestions) &&
      state.inProgress.activeQuestions.length === questions.length
    ) {
      studentName = state.inProgress.studentName || "";
      studentClass = state.inProgress.studentClass || "";
      activeQuestions = state.inProgress.activeQuestions;
      answerHistory = Array.isArray(state.inProgress.answerHistory)
        ? state.inProgress.answerHistory
        : [];
      currentIndex = Number(state.inProgress.currentIndex) || 0;
      score = Number(state.inProgress.score) || 0;
      streak = Number(state.inProgress.streak) || 0;
      bestStreak = Number(state.inProgress.bestStreak) || 0;
      correctCount = Number(state.inProgress.correctCount) || 0;
      renderQuestion();
      return;
    }

    if (state.attemptsUsed >= 1 && state.lastReport) {
      renderSummary(state.lastReport);
      return;
    }

    renderStartForm();
  }

  return { init };
})();
