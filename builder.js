const LINES = [
  {
    id: "gameDrive",
    number: 1,
    label: "Game drive",
    multi: true,
    choices: [
      { value: "story", label: "story" },
      { value: "character", label: "character" },
      { value: "gameplay", label: "gameplay" },
      { value: "worldbuilding", label: "worldbuilding" },
    ],
  },
  {
    id: "graphicStyle",
    number: 2,
    label: "Graphic style",
    multi: true,
    choices: [
      { value: "photorealistic", label: "photorealistic" },
      { value: "cute", label: "cute" },
      { value: "cel shaded", label: "cel shaded" },
      { value: "comic book hand drawn", label: "comic book hand drawn" },
      { value: "pixel art", label: "pixel art" },
    ],
  },
  {
    id: "dimensions",
    number: 3,
    label: "Dimensions",
    multi: false,
    choices: [
      { value: "3D", label: "3D" },
      { value: "2.5D", label: "2.5D" },
      { value: "2D", label: "2D" },
    ],
  },
  {
    id: "camera",
    number: 4,
    label: "Camera",
    multi: true,
    choices: [
      { value: "top down", label: "top down" },
      { value: "first person", label: "first person" },
      { value: "third person", label: "third person" },
      { value: "isometric", label: "isometric" },
      { value: "side scroller", label: "side scroller" },
    ],
  },
  {
    id: "genre",
    number: 5,
    label: "Genre",
    multi: false,
    choices: [
      { value: "fantasy", label: "fantasy" },
      { value: "cyberpunk", label: "cyberpunk" },
      { value: "film noir", label: "film noir" },
      { value: "reality based", label: "reality based" },
      { value: "space age", label: "space age" },
      { value: "kid's fun colorful", label: "kid's fun colorful" },
    ],
  },
  {
    id: "category",
    number: 6,
    label: "Category",
    multi: true,
    choices: [
      { value: "RPG", label: "RPG" },
      { value: "platformer", label: "platformer" },
      { value: "rally", label: "rally" },
      { value: "puzzle", label: "puzzle" },
      { value: "adventure", label: "adventure" },
      { value: "action", label: "action" },
      { value: "shooter", label: "shooter" },
      { value: "fighting", label: "fighting" },
      { value: "sports", label: "sports" },
      { value: "cozy", label: "cozy" },
      { value: "brawler", label: "brawler" },
      { value: "strategy", label: "strategy" },
    ],
  },
  {
    id: "timeframe",
    number: 7,
    label: "Timeframe",
    multi: true,
    choices: [
      { value: "past", label: "past" },
      { value: "present", label: "present" },
      { value: "future", label: "future" },
      { value: "alternate history", label: "alternate history" },
      { value: "timeless", label: "timeless" },
    ],
  },
  {
    id: "playerEngagement",
    number: 8,
    label: "Player engagement",
    multi: true,
    choices: [
      { value: "reflexes", label: "reflexes" },
      { value: "button mashing skills", label: "button mashing skills" },
      { value: "follow the beat", label: "follow the beat" },
      { value: "strategy", label: "strategy" },
      { value: "puzzle solving skills", label: "puzzle solving skills" },
      { value: "no major skill (Casual)", label: "no major skill (Casual)" },
      { value: "follow the story", label: "follow the story" },
    ],
  },
  {
    id: "gameLoopTime",
    number: 9,
    label: "Game Loop time",
    multi: true,
    choices: [
      { value: "short", label: "short" },
      { value: "longer", label: "longer" },
    ],
  },
  {
    id: "distribution",
    number: 10,
    label: "Distribution",
    multi: true,
    choices: [
      { value: "web based", label: "web based" },
      { value: "stand alone", label: "stand alone" },
    ],
  },
  {
    id: "platforms",
    number: 11,
    label: "Platforms",
    multi: true,
    choices: [
      { value: "mobile", label: "mobile" },
      { value: "PC", label: "PC" },
      { value: "console", label: "console" },
      { value: "VR", label: "VR" },
    ],
  },
  {
    id: "madeIn",
    number: 12,
    label: "Made in",
    multi: false,
    choices: [
      { value: "Java", label: "Java" },
      { value: "Godot", label: "Godot" },
      { value: "Unity", label: "Unity" },
      { value: "Unreal", label: "Unreal" },
      { value: "custom engine", label: "custom engine" },
    ],
  },
  {
    id: "controlSchemes",
    number: 13,
    label: "Control schemes",
    multi: true,
    choices: [
      { value: "controller", label: "controller" },
      { value: "mouse and keyboard", label: "mouse and keyboard" },
      { value: "touch", label: "touch" },
      { value: "wheel", label: "wheel" },
      { value: "motion controls", label: "motion controls" },
    ],
  },
];

const rowsContainer = document.getElementById("builderRows");
const builderForm = document.getElementById("builderForm");
const progressText = document.getElementById("progressText");
const outputCard = document.getElementById("outputCard");
const outputText = document.getElementById("outputText");
const outputHint = document.getElementById("outputHint");
const copyBtn = document.getElementById("copyBtn");
const copyFeedback = document.getElementById("copyFeedback");
const resetBtn = document.getElementById("resetBtn");
const randomizeBtn = document.getElementById("randomizeBtn");

function renderRows() {
  const fragment = document.createDocumentFragment();

  LINES.forEach((line) => {
    const rowEl = document.createElement("div");
    rowEl.className = "builder-row";
    rowEl.dataset.lineId = line.id;
    rowEl.setAttribute("role", "group");
    rowEl.setAttribute("aria-labelledby", `title-${line.id}`);

    const headerEl = document.createElement("div");
    headerEl.className = "row-header";

    const titleWrap = document.createElement("div");
    titleWrap.className = "row-title-wrap";

    const numBadge = document.createElement("span");
    numBadge.className = "row-number";
    numBadge.textContent = String(line.number);

    const titleEl = document.createElement("h2");
    titleEl.className = "row-title";
    titleEl.id = `title-${line.id}`;
    titleEl.textContent = line.label;

    titleWrap.appendChild(numBadge);
    titleWrap.appendChild(titleEl);

    const modeBadge = document.createElement("span");
    modeBadge.className = `row-mode-badge ${line.multi ? "multi" : "single"}`;
    modeBadge.textContent = line.multi ? "Multiple choices" : "Single choice";

    headerEl.appendChild(titleWrap);
    headerEl.appendChild(modeBadge);

    const choicesList = document.createElement("div");
    choicesList.className = "choices-list";

    line.choices.forEach((choice, idx) => {
      const inputId = `${line.id}-${idx}`;
      const labelEl = document.createElement("label");
      labelEl.className = "choice-item";
      labelEl.htmlFor = inputId;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = inputId;
      checkbox.name = line.id;
      checkbox.value = choice.value;
      checkbox.dataset.multi = String(line.multi);

      checkbox.addEventListener("change", () => {
        if (!line.multi && checkbox.checked) {
          const siblings = choicesList.querySelectorAll('input[type="checkbox"]');
          siblings.forEach((other) => {
            if (other !== checkbox && other.checked) {
              other.checked = false;
              other.closest(".choice-item").classList.remove("is-checked");
            }
          });
        }
        labelEl.classList.toggle("is-checked", checkbox.checked);
        updateRowState(rowEl);
        updateProgress();
      });

      const textSpan = document.createElement("span");
      textSpan.textContent = choice.label;

      labelEl.appendChild(checkbox);
      labelEl.appendChild(textSpan);
      choicesList.appendChild(labelEl);
    });

    rowEl.appendChild(headerEl);
    rowEl.appendChild(choicesList);
    fragment.appendChild(rowEl);
  });

  rowsContainer.appendChild(fragment);
}

function updateRowState(rowEl) {
  const anyChecked = rowEl.querySelector('input[type="checkbox"]:checked') !== null;
  rowEl.classList.toggle("has-selection", anyChecked);
}

function getSelections() {
  const selections = {};
  LINES.forEach((line) => {
    const checked = Array.from(
      rowsContainer.querySelectorAll(`input[name="${line.id}"]:checked`)
    ).map((input) => input.value);
    selections[line.id] = checked;
  });
  return selections;
}

function updateProgress() {
  const selections = getSelections();
  const filledCount = LINES.filter((line) => selections[line.id].length > 0).length;
  progressText.innerHTML = `<strong>${filledCount}</strong> of <strong>${LINES.length}</strong> lines selected`;
}

function joinList(items) {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

function withArticle(phrase) {
  const trimmed = phrase.trim();
  if (!trimmed) return "";
  const firstWord = trimmed.split(/\s+/)[0];
  const vowelSoundAcronyms = /^(rpg|fps|mmo|rts|ar|xr)$/i;
  const consonantSoundStarts = /^(uni|use|eur|one)/i;
  const startsWithVowelSound =
    vowelSoundAcronyms.test(firstWord) ||
    (/^[aeiou]/i.test(firstWord) && !consonantSoundStarts.test(firstWord));
  return `${startsWithVowelSound ? "an" : "a"} ${trimmed}`;
}

function formatTimeframe(values) {
  const mapped = values.map((val) => {
    if (val === "alternate history") return "an alternate history";
    if (val === "timeless") return "a timeless setting";
    return `the ${val}`;
  });
  return `taking place in ${joinList(mapped)}`;
}

function formatEngagement(values) {
  const mapped = values.map((val) => {
    if (val === "follow the story") return "to follow the story";
    if (val === "follow the beat") return "to follow the beat";
    if (val === "no major skill (Casual)") return "no major skill (casual)";
    return val;
  });
  return joinList(mapped);
}

function formatControls(values) {
  const mapped = values.map((val) => {
    if (val === "controller") return "a controller";
    if (val === "wheel") return "a wheel";
    return val;
  });
  return joinList(mapped);
}

function buildDescription(s) {
  const sentences = [];

  // Sentence 1: Core identity + timeframe
  const coreParts = [];
  if (s.gameDrive.length > 0) {
    coreParts.push(`${joinList(s.gameDrive)} driven`);
  }
  if (s.graphicStyle.length > 0) {
    coreParts.push(joinList(s.graphicStyle));
  }
  if (s.dimensions.length > 0) {
    coreParts.push(s.dimensions[0]);
  }
  if (s.camera.length > 0) {
    coreParts.push(joinList(s.camera));
  }
  if (s.genre.length > 0) {
    coreParts.push(s.genre[0]);
  }
  if (s.category.length > 0) {
    if (s.category.length > 1) {
      coreParts.push(`${joinList(s.category)} hybrid`);
    } else {
      const cat = s.category[0];
      const needsGameNoun = [
        "action",
        "rally",
        "puzzle",
        "fighting",
        "sports",
        "cozy",
        "strategy",
      ].includes(cat);
      coreParts.push(needsGameNoun ? `${cat} game` : cat);
    }
  } else if (coreParts.length > 0) {
    coreParts.push("game");
  }

  if (coreParts.length > 0 || s.timeframe.length > 0) {
    const nounPhrase =
      coreParts.length > 0 ? withArticle(coreParts.join(" ")) : "a game";
    const timeClause =
      s.timeframe.length > 0 ? ` ${formatTimeframe(s.timeframe)}` : "";
    sentences.push(`We can make ${nounPhrase}${timeClause}.`);
  }

  // Sentence 2: Player engagement + Game loop time
  const hasEngagement = s.playerEngagement.length > 0;
  const hasLoop = s.gameLoopTime.length > 0;
  if (hasEngagement && hasLoop) {
    sentences.push(
      `The player needs ${formatEngagement(s.playerEngagement)} in ${joinList(
        s.gameLoopTime
      )} gameplay sessions.`
    );
  } else if (hasEngagement) {
    sentences.push(
      `The player needs ${formatEngagement(s.playerEngagement)}.`
    );
  } else if (hasLoop) {
    sentences.push(
      `The game is designed for ${joinList(s.gameLoopTime)} gameplay sessions.`
    );
  }

  // Sentence 3: Distribution + Platforms + Made in
  const techDescriptors = [];
  if (s.distribution.length > 0) {
    techDescriptors.push(joinList(s.distribution));
  }
  if (s.platforms.length > 0) {
    techDescriptors.push(joinList(s.platforms));
  }
  const hasMadeIn = s.madeIn.length > 0;

  if (techDescriptors.length > 0 || hasMadeIn) {
    const techNoun =
      techDescriptors.length > 0
        ? withArticle(`${techDescriptors.join(" ")} game`)
        : "a game";
    let engineClause = "";
    if (hasMadeIn) {
      const engine = s.madeIn[0];
      engineClause =
        engine === "custom engine"
          ? " made in a custom engine"
          : ` made in ${engine}`;
    }
    sentences.push(`It is going to be ${techNoun}${engineClause}.`);
  }

  // Sentence 4: Control schemes
  if (s.controlSchemes.length > 0) {
    sentences.push(
      `You can play it with ${formatControls(s.controlSchemes)}.`
    );
  }

  return sentences.join(" ");
}

function handleGenerate(event) {
  event.preventDefault();
  const selections = getSelections();
  const missingLines = LINES.filter((line) => selections[line.id].length === 0);

  copyFeedback.textContent = "";

  if (missingLines.length === LINES.length) {
    outputText.textContent =
      "Please tick at least one choice above to generate a game description.";
    outputHint.textContent = "";
    outputCard.classList.add("visible");
    outputCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return;
  }

  const description = buildDescription(selections);
  outputText.textContent = description;

  if (missingLines.length > 0) {
    const names = missingLines.map((l) => l.label).join(", ");
    outputHint.textContent = `Optional lines not selected: ${names}.`;
  } else {
    outputHint.textContent = "All 13 lines included in your game pitch.";
  }

  outputCard.classList.add("visible");
  outputCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function handleReset() {
  rowsContainer.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    cb.checked = false;
    cb.closest(".choice-item").classList.remove("is-checked");
  });
  rowsContainer.querySelectorAll(".builder-row").forEach((row) => {
    row.classList.remove("has-selection");
  });
  outputCard.classList.remove("visible");
  copyFeedback.textContent = "";
  updateProgress();
}

function handleRandomize() {
  handleReset();
  LINES.forEach((line) => {
    const rowEl = rowsContainer.querySelector(`[data-line-id="${line.id}"]`);
    const checkboxes = Array.from(rowEl.querySelectorAll('input[type="checkbox"]'));
    const count = line.multi
      ? Math.min(checkboxes.length, Math.random() < 0.45 ? 2 : 1)
      : 1;
    const shuffled = checkboxes.slice().sort(() => Math.random() - 0.5);
    shuffled.slice(0, count).forEach((cb) => {
      cb.checked = true;
      cb.closest(".choice-item").classList.add("is-checked");
    });
    updateRowState(rowEl);
  });
  updateProgress();
}

async function handleCopy() {
  const text = outputText.textContent.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    copyFeedback.textContent = "Copied!";
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    copyFeedback.textContent = "Copied!";
  }
  setTimeout(() => {
    copyFeedback.textContent = "";
  }, 2200);
}

renderRows();
updateProgress();

builderForm.addEventListener("submit", handleGenerate);
resetBtn.addEventListener("click", handleReset);
randomizeBtn.addEventListener("click", handleRandomize);
copyBtn.addEventListener("click", handleCopy);
