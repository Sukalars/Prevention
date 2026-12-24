// Safe educational simulation logic for MCD1740 Cyber Safety Campaign.
// No data is collected, stored, or sent externally.

const STAGES = [
  {
    icon: "🕵️",
    title: "Information Gathering (Oversharing on Social Media)",
    summary:
      "Attackers passively collect small pieces of personal information from public social media posts, stories, and public profiles.",
    bullets: [
      'Alex posts a photo of a new student ID card on Instagram Stories with the caption "First day of semester!".',
      "Even without posting a password, the photo exposes full name, Student ID number, and university affiliation.",
      "Combining details from bios (birthday, hometown, pet names) helps attackers craft convincing, personalised scams."
    ],
    takeaway:
      "Never share ID cards, boarding passes, mail, or personal contact details on public social media."
  },
  {
    icon: "🎣",
    title: "Credential Acquisition (Targeted Phishing Email)",
    summary:
      "Using the gathered details, an attacker sends a personalised message posing as a trusted organisation to trick the target into handing over login details.",
    bullets: [
      "The message includes Alex's real Student ID so the warning appears official and urgent.",
      "It pressures Alex to act within 2 hours to reduce careful thinking and trigger panic.",
      "A fake verification link asks for sensitive credentials (date of birth and current password) that legitimate IT teams never request via email."
    ],
    takeaway:
      "Always verify unexpected account warnings directly through an official bookmark or portal—never through email links."
  },
  {
    icon: "🔓",
    title: "Account Takeover (Impersonation & Lockout)",
    summary:
      "Once login credentials are obtained, an attacker may log into the victim's email or student account and quickly lock the real owner out.",
    bullets: [
      "Changing recovery emails, phone numbers, or passwords blocks the student from regaining access.",
      "Attackers can read saved emails to locate bank notifications, identity documents, or links to other connected services.",
      "With access to the account, the attacker can impersonate Alex when messaging classmates, lecturers, or friends."
    ],
    takeaway:
      "Using unique passwords and enabling multi-factor authentication (MFA) adds a critical barrier even if a password leaks."
  },
  {
    icon: "⚠️",
    title: "Exploitation (Financial & Academic Damage)",
    summary:
      "In the final stage, stolen information and hijacked accounts are misused for financial gain, wider scams, or ongoing impersonation.",
    bullets: [
      "Exposed personal details may be used to apply for fraudulent services, make unauthorised purchases, or target additional accounts.",
      "Classmates and contacts may receive scam messages sent from Alex's compromised university inbox.",
      "Cleaning up the damage can require weeks of contacting support teams, banks, and updating credentials across platforms."
    ],
    takeaway:
      "Early detection and fast reporting through official university IT and banking channels limit the long-term impact."
  }
];

const FLAG_INFO = {
  sender: {
    badge: "Red Flag Found · Sender",
    title: "Unofficial / Look-alike Sender Domain",
    copy:
      "The display name says 'Student IT Support', which anyone can fake, but the actual domain is 'monash-verify-portal.example' rather than the university's real official domain. Always inspect the full address after the @ symbol."
  },
  studentId: {
    badge: "Red Flag Found · Personalisation",
    title: "Exposed Student ID Used for Trust",
    copy:
      "Scammers often include real details pulled from social media photos (like Alex's ID card post in Stage 1) to make a fake email seem genuine. Knowing your name or Student ID does not prove the sender is legitimate."
  },
  urgency: {
    badge: "Red Flag Found · Urgency",
    title: "Artificial 2-Hour Deadline & Fear Tactic",
    copy:
      "Threatening permanent account suspension within 2 hours is designed to cause panic so you act quickly without checking with IT support or noticing other clues."
  },
  credentials: {
    badge: "Red Flag Found · Credential Request",
    title: "Asking for Sensitive Personal Details",
    copy:
      "Legitimate IT support desks will never email you asking for your current password or date of birth through a link. Requests for passwords via email are a major warning sign of phishing."
  }
};

const CHOICE_INFO = {
  click: {
    tone: "tone-danger",
    badge: "Risky Choice",
    title: "Clicking the Link Puts the Account at Risk",
    copy:
      "In a real phishing attack, clicking the link would lead to a look-alike website designed to capture Alex's credentials—enabling Stage 3 (Account Takeover). Safe simulation note: no URL was opened and no data was collected."
  },
  verify: {
    tone: "tone-safe",
    badge: "Safe Choice",
    title: "Good Call! Verify Through Official Channels",
    copy:
      "Instead of clicking the email button, Alex ignores the link, opens the official student portal via a saved bookmark, and checks with official IT support directly. Explore our partner's Prevention & Protection demonstration for more tips."
  }
};

const IMPACT_DATA = {
  individual: [
    {
      icon: "💳",
      title: "Financial Loss",
      desc: "Unauthorized bank transfers, fraudulent credit card charges, and long-term damage to personal credit scores."
    },
    {
      icon: "🎓",
      title: "Academic & Reputation Harm",
      desc: "Attackers can access coursework, lock students out of Moodle, or send scam messages to classmates under their name."
    },
    {
      icon: "😰",
      title: "Emotional Stress & Time Cost",
      desc: "High anxiety, loss of privacy, and weeks spent contacting banks, changing passwords, and recovering stolen accounts."
    }
  ],
  organisation: [
    {
      icon: "🖥️",
      title: "Data Exposure & Disruption",
      desc: "Compromised student or staff accounts can expose internal emails, sensitive documents, and disrupt campus IT services."
    },
    {
      icon: "🏛️",
      title: "Reputational & Trust Damage",
      desc: "If attackers send scams from trusted institutional accounts, students, families, and partners may lose confidence in the organisation."
    },
    {
      icon: "📋",
      title: "Financial & Compliance Costs",
      desc: "Organisations face incident response expenses, account recovery workloads, potential privacy reporting duties, and security upgrades."
    }
  ]
};

const foundFlags = new Set();

const stageTabs = document.querySelectorAll(".stage-tab");
const stageCounter = document.getElementById("stage-counter");
const stageDetail = document.getElementById("stage-detail");

const flagButtons = document.querySelectorAll(".flag-hotspot");
const flagCounter = document.getElementById("flag-counter");
const choiceButtons = document.querySelectorAll(".choice-btn");
const fakeLinkBtn = document.getElementById("fake-link-btn");
const feedbackPanel = document.getElementById("feedback-panel");
const resetBtn = document.getElementById("reset-scenario-btn");

const impactButtons = document.querySelectorAll(".toggle-btn");
const impactGrid = document.getElementById("impact-grid");

function renderStage(index) {
  const stage = STAGES[index];
  if (!stage) return;

  stageTabs.forEach((tab, i) => {
    const isActive = i === index;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  stageCounter.textContent = `Stage ${index + 1} of ${STAGES.length}`;

  const bulletsHtml = stage.bullets.map((item) => `<li>${item}</li>`).join("");

  stageDetail.innerHTML = `
    <div class="stage-detail-head">
      <div class="stage-detail-icon" aria-hidden="true">${stage.icon}</div>
      <div>
        <h3 class="stage-detail-title">${stage.title}</h3>
        <p class="stage-detail-summary">${stage.summary}</p>
      </div>
    </div>
    <ul class="stage-bullets">${bulletsHtml}</ul>
    <div class="takeaway-box">
      <strong>Key Takeaway:</strong> ${stage.takeaway}
    </div>
  `;
}

function updateFlagCounter() {
  const count = foundFlags.size;
  const total = flagButtons.length;
  flagCounter.textContent = `Red Flags Found: ${count} / ${total}`;
  flagCounter.classList.toggle("complete", count === total);
}

function showFeedback(toneClass, badgeText, titleText, copyText) {
  feedbackPanel.className = `feedback-panel ${toneClass}`;
  feedbackPanel.innerHTML = `
    <span class="feedback-badge">${badgeText}</span>
    <h4 class="feedback-heading">${titleText}</h4>
    <p class="feedback-copy">${copyText}</p>
  `;
}

function renderImpact(view) {
  const cards = IMPACT_DATA[view] || IMPACT_DATA.individual;

  impactButtons.forEach((btn) => {
    const isActive = btn.dataset.impact === view;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  impactGrid.innerHTML = cards
    .map(
      (card) => `
      <article class="impact-card">
        <span class="impact-icon" aria-hidden="true">${card.icon}</span>
        <h3 class="impact-title">${card.title}</h3>
        <p class="impact-desc">${card.desc}</p>
      </article>
    `
    )
    .join("");
}

function resetScenario() {
  foundFlags.clear();
  flagButtons.forEach((btn) => {
    btn.classList.remove("found", "selected");
  });
  updateFlagCounter();
  feedbackPanel.className = "feedback-panel";
  feedbackPanel.innerHTML = `
    <div class="feedback-empty">
      <span class="feedback-icon" aria-hidden="true">&#128269;</span>
      <p class="feedback-title">
        Select a Red Flag hotspot on the email or choose one of Alex's actions above.
      </p>
      <p class="feedback-sub">Explanations will appear here immediately.</p>
    </div>
  `;
}

// Event Listeners
stageTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    renderStage(Number(tab.dataset.stage));
  });
});

flagButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.flag;
    const info = FLAG_INFO[key];
    if (!info) return;

    foundFlags.add(key);
    flagButtons.forEach((el) => el.classList.remove("selected"));
    btn.classList.add("found", "selected");
    updateFlagCounter();

    const suffix =
      foundFlags.size === flagButtons.length
        ? " You found all 4 red flags in this simulated email!"
        : "";
    showFeedback("tone-flag", info.badge, info.title, info.copy + suffix);
  });
});

choiceButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const choice = CHOICE_INFO[btn.dataset.choice];
    if (!choice) return;
    showFeedback(choice.tone, choice.badge, choice.title, choice.copy);
  });
});

fakeLinkBtn.addEventListener("click", () => {
  showFeedback(
    "tone-danger",
    "Safe Simulation Intercepted",
    "No External Link Opened — No Data Collected",
    "In a real phishing attack, this button would take you to a fake login page. Because this is an educational demo, the button is safely disabled and only triggers this warning message."
  );
});

resetBtn.addEventListener("click", resetScenario);

impactButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    renderImpact(btn.dataset.impact);
  });
});

// Initialize default views
renderStage(0);
updateFlagCounter();
renderImpact("individual");
