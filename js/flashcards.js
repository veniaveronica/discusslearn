/**
 * Vocabulary flashcards module: renders cards, tracks flipped progress,
 * plays a soft flip chime, and pronounces English terms/examples.
 */
window.DiscussLearnFlashcards = (function () {
  const SPEAKER_ICON = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <path d="M15.5 8.5a5 5 0 0 1 0 7"></path>
      <path d="M18.5 5.5a9 9 0 0 1 0 13"></path>
    </svg>
  `;

  let audioCtx = null;
  let activeSpeakBtn = null;

  function playFlipSound() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.06);

      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.075);
    } catch (_) {
      // Ignore Web Audio errors on restricted browsers
    }
  }

  function clearSpeakingState() {
    if (activeSpeakBtn) {
      activeSpeakBtn.classList.remove("speaking");
      activeSpeakBtn = null;
    }
  }

  function getEnglishVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find((v) => v.lang === "en-US") ||
      voices.find((v) => v.lang.startsWith("en-")) ||
      null
    );
  }

  function speakText(text, btn) {
    if (!("speechSynthesis" in window) || !text) return;

    window.speechSynthesis.cancel();
    clearSpeakingState();

    const utterance = new SpeechSynthesisUtterance(text);
    const voice = getEnglishVoice();
    if (voice) utterance.voice = voice;
    utterance.lang = "en-US";
    utterance.rate = 0.92;

    if (btn) {
      activeSpeakBtn = btn;
      btn.classList.add("speaking");
    }

    utterance.onend = clearSpeakingState;
    utterance.onerror = clearSpeakingState;

    window.speechSynthesis.speak(utterance);
  }

  function createSpeakButton(text, label) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "speak-btn";
    btn.dataset.say = text;
    btn.setAttribute("aria-label", label);
    btn.title = label;
    btn.innerHTML = SPEAKER_ICON;
    if (!("speechSynthesis" in window)) {
      btn.hidden = true;
    }
    return btn;
  }

  function buildCard([term, pos, translation, example], index) {
    const card = document.createElement("div");
    card.className = "fc";
    card.dataset.i = String(index);
    card.dataset.term = term;
    card.setAttribute("role", "button");
    card.tabIndex = 0;
    card.setAttribute("aria-label", `Flashcard ${term}`);

    const inner = document.createElement("div");
    inner.className = "fi";

    const front = document.createElement("div");
    front.className = "fa";
    front.appendChild(createSpeakButton(term, `Pronounce ${term}`));

    const frontTerm = document.createElement("b");
    frontTerm.textContent = term;
    const frontPos = document.createElement("small");
    frontPos.textContent = pos;
    const frontHint = document.createElement("small");
    frontHint.textContent = "Tap to flip";
    front.append(frontTerm, frontPos, frontHint);

    const back = document.createElement("div");
    back.className = "fb";
    back.appendChild(createSpeakButton(example, `Listen to example for ${term}`));

    const backMeaning = document.createElement("b");
    backMeaning.textContent = translation;
    const backExample = document.createElement("small");
    backExample.textContent = `“${example}”`;
    back.append(backMeaning, backExample);

    inner.append(front, back);
    card.appendChild(inner);
    return card;
  }

  function init(words) {
    const cardsContainer = document.querySelector("#cards");
    const progressBar = document.querySelector("#pf");
    const progressText = document.querySelector("#pt");
    const soundToggle = document.querySelector("#vocab-sound");

    if (!cardsContainer || !progressBar || !progressText) return;

    let soundEnabled = true;
    const seen = new Set();
    progressText.textContent = `0/${words.length}`;

    if ("speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
    }

    cardsContainer.innerHTML = "";
    words.forEach((word, index) => {
      cardsContainer.appendChild(buildCard(word, index));
    });

    if (soundToggle) {
      soundToggle.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        soundToggle.classList.toggle("on", soundEnabled);
        soundToggle.setAttribute("aria-pressed", String(soundEnabled));
        soundToggle.textContent = soundEnabled ? "🔊 Sound: On" : "🔇 Sound: Off";
        if (!soundEnabled && "speechSynthesis" in window) {
          window.speechSynthesis.cancel();
          clearSpeakingState();
        }
      });
    }

    function flipCard(card) {
      card.classList.toggle("f");
      const isFlipped = card.classList.contains("f");

      if (isFlipped) {
        seen.add(card.dataset.i);
        progressBar.style.width = (seen.size / words.length) * 100 + "%";
        progressText.textContent = `${seen.size}/${words.length}`;
      }

      if (soundEnabled) {
        playFlipSound();
        if (isFlipped) {
          speakText(card.dataset.term, null);
        }
      }
    }

    cardsContainer.addEventListener("click", (event) => {
      const speakBtn = event.target.closest(".speak-btn");
      if (speakBtn) {
        event.stopPropagation();
        speakText(speakBtn.dataset.say, speakBtn);
        return;
      }

      const card = event.target.closest(".fc");
      if (!card) return;
      flipCard(card);
    });

    cardsContainer.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const card = event.target.closest(".fc");
      if (!card || event.target !== card) return;
      event.preventDefault();
      flipCard(card);
    });
  }

  return { init };
})();
