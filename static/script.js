const passwordOutput = document.getElementById("passwordOutput");
const copyBtn = document.getElementById("copyBtn");
const lengthRange = document.getElementById("lengthRange");
const lengthValue = document.getElementById("lengthValue");
const optLower = document.getElementById("optLower");
const optUpper = document.getElementById("optUpper");
const optDigits = document.getElementById("optDigits");
const optSymbols = document.getElementById("optSymbols");
const strengthFill = document.getElementById("strengthFill");
const strengthLabel = document.getElementById("strengthLabel");
const generateBtn = document.getElementById("generateBtn");

function updateLengthLabel() {
  lengthValue.textContent = lengthRange.value;
}

lengthRange.addEventListener("input", updateLengthLabel);
updateLengthLabel();

function evaluateStrength(pwd, optionsCount) {
  let score = 0;
  const length = pwd.length;

  if (length >= 8) score += 1;
  if (length >= 12) score += 1;
  if (length >= 16) score += 1;

  if (optionsCount >= 2) score += 1;
  if (optionsCount >= 3) score += 1;
  if (optionsCount === 4) score += 1;

  let percent = Math.min(100, (score / 6) * 100);
  let label = "Weak";
  let cls = "weak";

  if (score >= 4 && score < 5) {
    label = "Medium";
    cls = "medium";
  } else if (score >= 5 && score < 6) {
    label = "Strong";
    cls = "strong";
  } else if (score === 6) {
    label = "Very Strong";
    cls = "very-strong";
  }

  strengthFill.style.width = `${percent}%`;
  strengthFill.classList.remove("weak", "medium", "strong", "very-strong");
  strengthFill.classList.add(cls);
  strengthLabel.textContent = label;
}

async function generatePassword() {
  const length = parseInt(lengthRange.value, 10);
  const use_lower = optLower.checked;
  const use_upper = optUpper.checked;
  const use_digits = optDigits.checked;
  const use_symbols = optSymbols.checked;

  if (!use_lower && !use_upper && !use_digits && !use_symbols) {
    showToast("Select at least one character type");
    return;
  }

  try {
    const response = await fetch("/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        length,
        use_lower,
        use_upper,
        use_digits,
        use_symbols
      })
    });

    if (!response.ok) {
      showToast("Error generating password");
      return;
    }

    const data = await response.json();
    const password = data.password || "";
    passwordOutput.value = password;

    const optionsCount =
      (use_lower ? 1 : 0) +
      (use_upper ? 1 : 0) +
      (use_digits ? 1 : 0) +
      (use_symbols ? 1 : 0);

    evaluateStrength(password, optionsCount);
  } catch (err) {
    console.error(err);
    showToast("Network error");
  }
}

async function copyPassword() {
  const pwd = passwordOutput.value.trim();
  if (!pwd) {
    showToast("Nothing to copy");
    return;
  }

  try {
    await navigator.clipboard.writeText(pwd);
    showToast("Password copied");
  } catch (err) {
    console.error(err);
    showToast("Copy failed");
  }
}

let toastTimeout = null;

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}

generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);
