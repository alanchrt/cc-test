/* ===========================================================
   Pawfect Start — interactions
   =========================================================== */
(function () {
  "use strict";

  /* ---- Mobile nav toggle ---- */
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });
  }

  /* ---- Highlight current nav link ---- */
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    const target = a.getAttribute("href").split("/").pop();
    if (target === here) a.classList.add("active");
  });

  /* ---- FAQ accordion ---- */
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      const expanded = q.getAttribute("aria-expanded") === "true";
      const answer = q.nextElementSibling;
      q.setAttribute("aria-expanded", String(!expanded));
      answer.style.maxHeight = expanded ? null : answer.scrollHeight + "px";
    });
  });

  /* ---- Newsletter signup (front-end only) ---- */
  const form = document.querySelector(".signup");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const msg = form.parentElement.querySelector(".signup-msg");
      const input = form.querySelector("input");
      if (input.value && input.value.includes("@")) {
        msg.textContent = "🎉 You're in! Treats incoming.";
        input.value = "";
      } else {
        msg.textContent = "Please pop in a valid email, friend.";
      }
    });
  }

  /* ---- "Find your match" quiz ---- */
  const quiz = document.querySelector("[data-quiz]");
  if (quiz) initQuiz(quiz);

  function initQuiz(root) {
    const questions = Array.from(root.querySelectorAll(".quiz-question"));
    const bar = root.querySelector(".quiz-progress-bar");
    const resultBox = root.querySelector(".quiz-result");
    const resultName = root.querySelector("[data-result-name]");
    const resultText = root.querySelector("[data-result-text]");
    const resultArt = root.querySelector("[data-result-art]");
    const restart = root.querySelector("[data-restart]");
    let current = 0;
    const scores = { chill: 0, active: 0, family: 0, compact: 0 };

    const matches = {
      chill: {
        name: "The Basset Buddy",
        text: "Low-key, loyal, and always up for a nap. You'd thrive with a mellow companion who treats the couch as sacred ground.",
        art: pupSVG("#b08968"),
      },
      active: {
        name: "The Trail Australian Shepherd",
        text: "Endless energy and a brain that never quits. Your perfect pup wants hikes, games, and a job to do every single day.",
        art: pupSVG("#6b4423"),
      },
      family: {
        name: "The Golden Sweetheart",
        text: "Patient, gentle, and endlessly friendly. You're matched with a big-hearted pup who adores kids, guests, and group hugs.",
        art: pupSVG("#e8a06b"),
      },
      compact: {
        name: "The Pocket Pomeranian",
        text: "Small in size, huge in personality. Your ideal pup fits city life, small spaces, and a lap-warming schedule.",
        art: pupSVG("#d9a066"),
      },
    };

    function show(i) {
      questions.forEach(function (q, idx) {
        q.classList.toggle("active", idx === i);
      });
      bar.style.width = (i / questions.length) * 100 + "%";
    }

    function finish() {
      questions.forEach(function (q) { q.classList.remove("active"); });
      bar.style.width = "100%";
      const winner = Object.keys(scores).reduce(function (a, b) {
        return scores[a] >= scores[b] ? a : b;
      });
      const m = matches[winner];
      resultName.textContent = m.name;
      resultText.textContent = m.text;
      resultArt.innerHTML = m.art;
      resultBox.classList.add("active");
    }

    root.querySelectorAll(".quiz-option").forEach(function (opt) {
      opt.addEventListener("click", function () {
        const trait = opt.getAttribute("data-trait");
        if (trait && scores[trait] !== undefined) scores[trait]++;
        current++;
        if (current < questions.length) show(current);
        else finish();
      });
    });

    if (restart) {
      restart.addEventListener("click", function () {
        current = 0;
        Object.keys(scores).forEach(function (k) { scores[k] = 0; });
        resultBox.classList.remove("active");
        show(0);
      });
    }

    show(0);
  }

  /* ---- Tiny reusable puppy SVG (used by quiz result) ---- */
  function pupSVG(color) {
    return (
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="28" cy="40" rx="11" ry="20" fill="' + color + '"/>' +
      '<ellipse cx="72" cy="40" rx="11" ry="20" fill="' + color + '"/>' +
      '<circle cx="50" cy="55" r="32" fill="' + color + '"/>' +
      '<circle cx="50" cy="62" r="20" fill="#fff3e6"/>' +
      '<circle cx="40" cy="50" r="4" fill="#3a3230"/>' +
      '<circle cx="60" cy="50" r="4" fill="#3a3230"/>' +
      '<circle cx="41.5" cy="48.5" r="1.3" fill="#fff"/>' +
      '<circle cx="61.5" cy="48.5" r="1.3" fill="#fff"/>' +
      '<ellipse cx="50" cy="60" rx="5" ry="3.5" fill="#3a3230"/>' +
      '<path d="M50 63 Q44 70 38 66 M50 63 Q56 70 62 66" stroke="#3a3230" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      "</svg>"
    );
  }

  /* ---- Footer year ---- */
  const yr = document.querySelector("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();
})();
