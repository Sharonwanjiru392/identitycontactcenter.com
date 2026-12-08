document.documentElement.classList.add("js");

const menuToggle = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menu.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });
}

const revealItems = document.querySelectorAll("[data-reveal]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const year = document.querySelector("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());

const contactForm = document.querySelector("[data-contact-form]");
const status = document.querySelector("[data-form-status]");
const interestSelect = document.querySelector("#interest");

if (interestSelect && new URLSearchParams(window.location.search).get("interest") === "demo") {
  interestSelect.value = "Request a demo";
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const values = new FormData(contactForm);
    const name = String(values.get("name") ?? "").trim();
    const company = String(values.get("company") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const interest = String(values.get("interest") ?? "").trim();
    const message = String(values.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Website enquiry: ${interest}`);
    const body = encodeURIComponent([
      `Name: ${name}`,
      `Company: ${company || "Not provided"}`,
      `Email: ${email}`,
      `Interested in: ${interest}`,
      "",
      message || "No additional message provided.",
    ].join("\n"));

    if (status) status.textContent = "Opening your email app with the enquiry details…";
    window.location.href = `mailto:business@identitycontactcenter.com?subject=${subject}&body=${body}`;
  });
}

const conversationGame = document.querySelector("[data-conversation-game]");

if (conversationGame) {
  const questions = [
    {
      message: "A customer has an urgent account issue and wants to talk it through with someone now.",
      answer: "Voice",
      reason: "A live voice conversation is a natural fit when someone needs immediate, back-and-forth help.",
    },
    {
      message: "A visitor has a quick question while browsing your website and wants a fast reply.",
      answer: "Live chat",
      reason: "Live chat keeps a quick website question close to the page the customer is already using.",
    },
    {
      message: "A customer needs a detailed answer and wants to include a document with their question.",
      answer: "Email",
      reason: "Email gives both sides room to share details and keep a written record of the conversation.",
    },
    {
      message: "A customer needs a short appointment reminder they can check while away from a computer.",
      answer: "SMS",
      reason: "A concise text message is easy to see on the go and works well for a timely reminder.",
    },
    {
      message: "A service update needs to reach customers quickly, even when they are away from their inbox.",
      answer: "SMS",
      reason: "A short SMS is a direct way to bring a time-sensitive update to a customer’s phone.",
    },
  ];

  const welcome = conversationGame.querySelector("[data-game-welcome]");
  const round = conversationGame.querySelector("[data-game-round]");
  const complete = conversationGame.querySelector("[data-game-complete]");
  const prompt = conversationGame.querySelector("[data-game-question]");
  const roundLabel = conversationGame.querySelector("[data-game-round-label]");
  const scoreDisplay = conversationGame.querySelector("[data-game-score]");
  const progress = conversationGame.querySelector("[data-game-progress]");
  const progressBar = conversationGame.querySelector("[data-game-progress-bar]");
  const feedback = conversationGame.querySelector("[data-game-feedback]");
  const nextButton = conversationGame.querySelector("[data-game-next]");
  const finalScore = conversationGame.querySelector("[data-game-final-score]");
  const resultTitle = conversationGame.querySelector("[data-game-result-title]");
  const choices = [...conversationGame.querySelectorAll("[data-game-choice]")];
  let currentRound = 0;
  let score = 0;

  const updateProgress = (completedRounds) => {
    progress.setAttribute("aria-valuenow", String(completedRounds));
    progressBar.style.width = String((completedRounds / questions.length) * 100) + "%";
    scoreDisplay.textContent = String(score);
  };

  const showRound = () => {
    const item = questions[currentRound];
    roundLabel.textContent = "ROUTE " + String(currentRound + 1).padStart(2, "0") + " / " + String(questions.length).padStart(2, "0");
    prompt.textContent = "“" + item.message + "”";
    feedback.textContent = "";
    nextButton.hidden = true;
    nextButton.innerHTML = currentRound === questions.length - 1
      ? 'See your result <span aria-hidden="true">→</span>'
      : 'Next moment <span aria-hidden="true">→</span>';
    choices.forEach((choice) => {
      choice.disabled = false;
      choice.classList.remove("is-correct", "is-incorrect");
      choice.setAttribute("aria-pressed", "false");
    });
    updateProgress(currentRound);
  };

  conversationGame.querySelector("[data-game-start]").addEventListener("click", () => {
    currentRound = 0;
    score = 0;
    updateProgress(0);
    welcome.hidden = true;
    complete.hidden = true;
    round.hidden = false;
    showRound();
    prompt.focus();
  });

  choices.forEach((choice) => {
    choice.addEventListener("click", () => {
      const item = questions[currentRound];
      const isCorrect = choice.dataset.gameChoice === item.answer;
      choices.forEach((option) => {
        option.disabled = true;
        option.setAttribute("aria-pressed", String(option === choice));
        if (option.dataset.gameChoice === item.answer) option.classList.add("is-correct");
      });
      if (isCorrect) {
        score += 100;
        feedback.textContent = "Great route! " + item.reason;
      } else {
        choice.classList.add("is-incorrect");
        feedback.textContent = "Good try. " + item.reason;
      }
      updateProgress(currentRound + 1);
      nextButton.hidden = false;
      nextButton.focus();
    });
  });

  nextButton.addEventListener("click", () => {
    if (currentRound < questions.length - 1) {
      currentRound += 1;
      showRound();
      prompt.focus();
      return;
    }

    round.hidden = true;
    complete.hidden = false;
    finalScore.textContent = String(score / 100) + " out of " + String(questions.length);
    resultTitle.textContent = score === 500
      ? "You’re a conversation pro."
      : score >= 300
        ? "You kept the connections flowing."
        : "Every route is a chance to connect.";
    updateProgress(questions.length);
    resultTitle.focus();
  });

  conversationGame.querySelector("[data-game-restart]").addEventListener("click", () => {
    currentRound = 0;
    score = 0;
    updateProgress(0);
    complete.hidden = true;
    round.hidden = false;
    showRound();
    prompt.focus();
  });
}