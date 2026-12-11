const root = document.documentElement;
const themeButton = document.querySelector("#theme");
const tokenValues = document.querySelectorAll("code[data-token]");

function setTheme(dark) {
  root.dataset.theme = dark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(dark));
  const styles = getComputedStyle(root);
  tokenValues.forEach((value) => {
    const raw = styles.getPropertyValue(`--${value.dataset.token}`).trim();
    value.textContent = raw.startsWith("#") ? raw.toUpperCase() : raw;
  });
}

setTheme(matchMedia("(prefers-color-scheme: dark)").matches);
themeButton.addEventListener("click", () =>
  setTheme(root.dataset.theme !== "dark"),
);

/* Toast */
const toast = document.querySelector("#live-toast");
const toastMessage = document.querySelector("#toast-message");
const toastDismiss = document.querySelector("#toast-dismiss");
let toastTimer = null;

function showToast(text) {
  toastMessage.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 4000);
}

toastDismiss.addEventListener("click", () => {
  clearTimeout(toastTimer);
  toast.hidden = true;
});

document.querySelectorAll("[data-toast]").forEach((button) => {
  button.addEventListener("click", () => showToast(button.dataset.toast));
});

/* Text field & buttons */
const form = document.querySelector("#example-form");
const email = document.querySelector("#example-email");
const message = document.querySelector("#field-message");
const copyEmailBtn = document.querySelector("#copy-email-btn");

function setFieldState(state, text) {
  if (state === "error") email.setAttribute("aria-invalid", "true");
  else email.removeAttribute("aria-invalid");
  if (state) message.dataset.state = state;
  else delete message.dataset.state;
  message.textContent = text;
}

function clearFieldState() {
  setFieldState(null, "Example only. Nothing is submitted.");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!email.validity.valid) {
    setFieldState(
      "error",
      "Error: Enter an email address like you@example.com.",
    );
    email.focus();
    return;
  }
  setFieldState(
    "success",
    "Success: The email address is valid. Nothing was submitted.",
  );
});
form.addEventListener("reset", clearFieldState);
email.addEventListener("input", () => {
  if (message.dataset.state === "success" || email.validity.valid)
    clearFieldState();
});

copyEmailBtn.addEventListener("click", () => {
  const value = email.value.trim() || email.placeholder;
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(value).catch(() => {});
  }
  showToast(`Copied "${value}" (example).`);
});

/* Search & Note counter */
const searchInput = document.querySelector("#item-search");
const searchClear = document.querySelector("#item-search-clear");
const releaseNote = document.querySelector("#release-note");
const noteCounter = document.querySelector("#note-counter");

function syncSearchClear() {
  searchClear.hidden = searchInput.value.length === 0;
}

searchInput.addEventListener("input", syncSearchClear);
searchClear.addEventListener("click", () => {
  searchInput.value = "";
  syncSearchClear();
  searchInput.focus();
});

releaseNote.addEventListener("input", () => {
  noteCounter.textContent = `${releaseNote.value.length} / ${releaseNote.maxLength}`;
});

/* Switches */
document.querySelectorAll('button[role="switch"]').forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const next = toggle.getAttribute("aria-checked") !== "true";
    toggle.setAttribute("aria-checked", String(next));
  });
});

/* Filter chips */
const chips = Array.from(document.querySelectorAll("#filter-chips .chip"));
const chipSummary = document.querySelector("#chip-summary");

function updateChipSummary() {
  const active = chips.filter(
    (chip) => chip.getAttribute("aria-pressed") === "true",
  ).length;
  chipSummary.textContent =
    active === 1
      ? "1 active filter selected."
      : `${active} active filters selected.`;
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const next = chip.getAttribute("aria-pressed") !== "true";
    chip.setAttribute("aria-pressed", String(next));
    updateChipSummary();
  });
});

/* Tabs */
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

function activateTab(nextTab, focus = true) {
  tabs.forEach((tab) => {
    const selected = tab === nextTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    const panel = document.getElementById(tab.getAttribute("aria-controls"));
    if (panel) panel.hidden = !selected;
  });
  if (focus) nextTab.focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab, false));
  tab.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      activateTab(tabs[(index + 1) % tabs.length]);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      activateTab(tabs[(index - 1 + tabs.length) % tabs.length]);
    } else if (event.key === "Home") {
      event.preventDefault();
      activateTab(tabs[0]);
    } else if (event.key === "End") {
      event.preventDefault();
      activateTab(tabs[tabs.length - 1]);
    }
  });
});

/* Progress bar */
const progressBar = document.querySelector("#usage-progress");
const progressFill = document.querySelector("#usage-progress-fill");
const progressLabel = document.querySelector("#progress-label");
const progressDec = document.querySelector("#progress-dec");
const progressInc = document.querySelector("#progress-inc");
const maxUnits = 40;
let usedUnits = 12;

function renderProgress() {
  progressBar.setAttribute("aria-valuenow", String(usedUnits));
  progressFill.style.width = `${(usedUnits / maxUnits) * 100}%`;
  progressLabel.textContent = `${usedUnits} / ${maxUnits} used`;
  progressDec.disabled = usedUnits <= 0;
  progressInc.disabled = usedUnits >= maxUnits;
}

progressDec.addEventListener("click", () => {
  usedUnits = Math.max(0, usedUnits - 4);
  renderProgress();
});

progressInc.addEventListener("click", () => {
  usedUnits = Math.min(maxUnits, usedUnits + 4);
  renderProgress();
});

/* Dialog & Empty state */
const dialog = document.querySelector("#confirm-dialog");
const openDialogBtn = document.querySelector("#open-dialog-btn");
const showToastBtn = document.querySelector("#show-toast-btn");
const dialogCancel = document.querySelector("#dialog-cancel");
const dialogCloseX = document.querySelector("#dialog-close-x");
const dialogConfirm = document.querySelector("#dialog-confirm");
const dialogResult = document.querySelector("#dialog-result");
const resetEmptyBtn = document.querySelector("#reset-empty-btn");

openDialogBtn.addEventListener("click", () => {
  dialog.showModal();
  dialog.focus();
});

function closeDialog(statusText) {
  dialog.close();
  dialogResult.textContent = statusText;
}

dialogCancel.addEventListener("click", () =>
  closeDialog("Dialog cancelled. No changes made."),
);
dialogCloseX.addEventListener("click", () =>
  closeDialog("Dialog closed. No changes made."),
);
dialogConfirm.addEventListener("click", () => {
  closeDialog("Example build promoted. Nothing was deployed.");
  showToast("Example build promoted.");
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    closeDialog("Dialog dismissed.");
  }
});

showToastBtn.addEventListener("click", () =>
  showToast("Changes saved. Example notice only."),
);

resetEmptyBtn.addEventListener("click", () => {
  chips.forEach((chip) => chip.setAttribute("aria-pressed", "false"));
  updateChipSummary();
  showToast("Example filters cleared.");
});
