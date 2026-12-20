/* =========================================================
   Preventing Malware Attacks — Defence-in-Depth Simulator
   Client-side classroom simulation only. No real files affected.
   ========================================================= */

(function () {
  "use strict";

  // Top preset buttons
  const btnWeak = document.getElementById("btn-weak");
  const btnRecommended = document.getElementById("btn-recommended");
  const btnReset = document.getElementById("btn-reset");

  // Defence checkboxes mapped across the 4 stages
  const ctrlEntry = document.getElementById("ctrl-entry");
  const ctrlPatch = document.getElementById("ctrl-patch");
  const ctrlSegment = document.getElementById("ctrl-segment");
  const ctrlPrivilege = document.getElementById("ctrl-privilege");
  const ctrlMonitor = document.getElementById("ctrl-monitor");
  const ctrlBackup = document.getElementById("ctrl-backup");

  const allCheckboxes = [
    ctrlEntry,
    ctrlPatch,
    ctrlSegment,
    ctrlPrivilege,
    ctrlMonitor,
    ctrlBackup
  ];

  // Stage cards & status pills
  const stageCards = [
    document.getElementById("stage-card-1"),
    document.getElementById("stage-card-2"),
    document.getElementById("stage-card-3"),
    document.getElementById("stage-card-4")
  ];

  const pillStage1 = document.getElementById("pill-stage-1");
  const pillStage2 = document.getElementById("pill-stage-2");
  const pillStage3 = document.getElementById("pill-stage-3");
  const pillStage4 = document.getElementById("pill-stage-4");

  // Security Readiness score elements
  const scoreValue = document.getElementById("score-value");
  const scoreStatus = document.getElementById("score-status");
  const progressTrack = document.getElementById("progress-track");
  const progressFill = document.getElementById("progress-fill");

  // Test button & result box
  const btnTest = document.getElementById("btn-test");
  const testResult = document.getElementById("test-result");
  const resultTitle = document.getElementById("result-title");
  const resultBody = document.getElementById("result-body");

  // Student Check quiz elements
  const quizOptions = document.querySelectorAll(".quiz-option");
  const quizFeedback = document.getElementById("quiz-feedback");

  function setStageVisual(cardEl, stateClass) {
    cardEl.classList.remove("state-active", "state-partial", "state-missing", "is-interrupted");
    cardEl.classList.add(stateClass);
  }

  function getScoreLabel(score) {
    if (score === 100) {
      return "Strong layered defence";
    }
    if (score >= 67) {
      return "Good layered defence (some gaps)";
    }
    if (score >= 33) {
      return "Partial defence — elevated risk";
    }
    if (score > 0) {
      return "Minimal defence — high risk";
    }
    return "No active defences";
  }

  function updateInterface() {
    // Sync defence card highlight with checkbox state
    allCheckboxes.forEach(function (box) {
      const parentCard = box.closest(".defence-card");
      if (parentCard) {
        parentCard.classList.toggle("is-checked", box.checked);
      }
    });

    // Calculate Defence Score
    const activeCount = allCheckboxes.filter(function (box) {
      return box.checked;
    }).length;
    const score = Math.round((activeCount / allCheckboxes.length) * 100);

    scoreValue.textContent = score + "%";
    scoreStatus.textContent = getScoreLabel(score);
    progressFill.style.width = score + "%";
    progressTrack.setAttribute("aria-valuenow", String(score));

    // Stage 1: Delivery & Entry (ctrlEntry)
    if (ctrlEntry.checked) {
      setStageVisual(stageCards[0], "state-active");
      pillStage1.textContent = "Email, download & USB filtering";
    } else {
      setStageVisual(stageCards[0], "state-missing");
      pillStage1.textContent = "Entry filtering missing";
    }

    // Stage 2: Endpoint Execution (ctrlPatch + ctrlPrivilege)
    const stage2Count = (ctrlPatch.checked ? 1 : 0) + (ctrlPrivilege.checked ? 1 : 0);
    if (stage2Count === 2) {
      setStageVisual(stageCards[1], "state-active");
      pillStage2.textContent = "Patching, hardening & least privilege";
    } else if (stage2Count === 1) {
      setStageVisual(stageCards[1], "state-partial");
      pillStage2.textContent = ctrlPatch.checked
        ? "Patching active (least privilege off)"
        : "Least privilege active (patching off)";
    } else {
      setStageVisual(stageCards[1], "state-missing");
      pillStage2.textContent = "Endpoint controls missing";
    }

    // Stage 3: Network Spread (ctrlSegment)
    if (ctrlSegment.checked) {
      setStageVisual(stageCards[2], "state-active");
      pillStage3.textContent = "Firewall & network segmentation";
    } else {
      setStageVisual(stageCards[2], "state-missing");
      pillStage3.textContent = "Segmentation missing";
    }

    // Stage 4: System Integrity & Recovery (ctrlMonitor + ctrlBackup)
    const stage4Count = (ctrlMonitor.checked ? 1 : 0) + (ctrlBackup.checked ? 1 : 0);
    if (stage4Count === 2) {
      setStageVisual(stageCards[3], "state-active");
      pillStage4.textContent = "Behaviour monitoring & offline backups";
    } else if (stage4Count === 1) {
      setStageVisual(stageCards[3], "state-partial");
      pillStage4.textContent = ctrlMonitor.checked
        ? "Monitoring active (offline backup off)"
        : "Offline backup active (monitoring off)";
    } else {
      setStageVisual(stageCards[3], "state-missing");
      pillStage4.textContent = "Monitoring & backups missing";
    }
  }

  function runDefenceTest() {
    updateInterface();
    testResult.classList.remove("hidden", "result-breach");

    // Stage 1 stops the attack
    if (ctrlEntry.checked) {
      stageCards[0].classList.add("is-interrupted");
      resultTitle.textContent = "Attack interrupted at Stage 1.";
      resultBody.textContent =
        "Email, download, and removable-media filtering prevents or greatly reduces the chance that viruses, worms, or trojans enter the computer. Other security layers should still remain active because no single control is perfect.";
      return;
    }

    // Stage 2 stops execution
    if (ctrlPatch.checked || ctrlPrivilege.checked) {
      stageCards[1].classList.add("is-interrupted");
      const activeList = [];
      if (ctrlPatch.checked) activeList.push("endpoint patching and hardening");
      if (ctrlPrivilege.checked) activeList.push("least-privilege permissions");

      resultTitle.textContent = "Attack passed Stage 1, interrupted at Stage 2.";
      resultBody.textContent =
        "With entry filtering disabled, the malicious file reached the device—but " +
        activeList.join(" and ") +
        " blocked or limited viruses and disguised trojans from executing with full system access.";
      return;
    }

    // Stage 3 stops network spread
    if (ctrlSegment.checked) {
      stageCards[2].classList.add("is-interrupted");
      resultTitle.textContent = "Attack passed Stages 1–2, interrupted at Stage 3.";
      resultBody.textContent =
        "The malware executed on the initial device, but firewalls and network segmentation blocked self-spreading worms from moving laterally to other computers and shared folders.";
      return;
    }

    // Stage 4 detects infiltration or recovers from damage
    if (ctrlMonitor.checked || ctrlBackup.checked) {
      stageCards[3].classList.add("is-interrupted");
      let detail = "";
      if (ctrlMonitor.checked && ctrlBackup.checked) {
        detail =
          "Antimalware and behaviour monitoring detected suspicious activity to stop silent infiltration, while offline backups ensure damaged files and systems can be restored safely.";
      } else if (ctrlMonitor.checked) {
        detail =
          "Antimalware and behaviour monitoring flagged abnormal background processes and halted further damage. Adding offline backups provides a clean recovery path if files were already altered.";
      } else {
        detail =
          "Without live monitoring, hidden malware could operate unnoticed—however, verified offline backups let you restore clean systems and data after removing the threat.";
      }

      resultTitle.textContent = "Attack passed Stages 1–3, contained at Stage 4.";
      resultBody.textContent = detail;
      return;
    }

    // All controls disabled
    testResult.classList.add("result-breach");
    resultTitle.textContent = "Attack progressed through all 4 stages.";
    resultBody.textContent =
      "Because all security controls are turned off, simulated malware could enter via email, downloads, or USB drives, execute with full privileges, spread across the network as a worm, and damage or secretly infiltrate the system with no clean backup for recovery.";
  }

  function applyWeakSecurity() {
    allCheckboxes.forEach(function (box) {
      box.checked = false;
    });
    runDefenceTest();
  }

  function applyRecommendedControls() {
    allCheckboxes.forEach(function (box) {
      box.checked = true;
    });
    updateInterface();
    if (!testResult.classList.contains("hidden")) {
      runDefenceTest();
    }
  }

  function resetSimulation() {
    allCheckboxes.forEach(function (box) {
      box.checked = true;
    });
    testResult.classList.add("hidden");
    testResult.classList.remove("result-breach");
    resultTitle.textContent = "";
    resultBody.textContent = "";

    quizOptions.forEach(function (opt) {
      opt.classList.remove("selected-correct", "selected-wrong");
    });
    quizFeedback.classList.add("hidden");
    quizFeedback.textContent = "";

    updateInterface();
  }

  function handleStudentCheck(button) {
    const isCorrect = button.getAttribute("data-correct") === "true";

    quizOptions.forEach(function (opt) {
      opt.classList.remove("selected-correct", "selected-wrong");
    });

    quizFeedback.classList.remove("hidden");

    if (isCorrect) {
      button.classList.add("selected-correct");
      quizFeedback.innerHTML =
        "<strong>Correct!</strong> Defence-in-depth combines multiple layers so that if one control fails, later layers can block viruses, contain worms, detect trojans, or restore damaged systems.";
    } else {
      button.classList.add("selected-wrong");
      quizFeedback.innerHTML =
        "<strong>Not quite — try again.</strong> Consider why relying on a single defence or removing controls leaves systems open to infiltration and damage.";
    }
  }

  // Event listeners
  btnWeak.addEventListener("click", applyWeakSecurity);
  btnRecommended.addEventListener("click", applyRecommendedControls);
  btnReset.addEventListener("click", resetSimulation);

  allCheckboxes.forEach(function (box) {
    box.addEventListener("change", function () {
      updateInterface();
      if (!testResult.classList.contains("hidden")) {
        runDefenceTest();
      }
    });
  });

  btnTest.addEventListener("click", runDefenceTest);

  quizOptions.forEach(function (btn) {
    btn.addEventListener("click", function () {
      handleStudentCheck(btn);
    });
  });

  // Initial state
  updateInterface();
})();
