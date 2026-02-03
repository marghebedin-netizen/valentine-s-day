const yes = document.getElementById("yes");
const buttons = document.getElementById("buttons");
const surprise = document.getElementById("surprise");
const secretBtn = document.getElementById("secretBtn");
const initialContent = document.getElementById("initialContent");
const secretContent = document.getElementById("secretContent");

let heartsInterval = null;

// Click su YES
yes.addEventListener("click", () => {
  buttons.style.display = "none";
  surprise.style.display = "block";
  startHearts();
});

// Click sul messaggio segreto
secretBtn.addEventListener("click", () => {
  initialContent.style.display = "none";
  secretContent.style.display = "block";
});

// Cuoricini volanti
function startHearts() {
  if (heartsInterval) return;

  heartsInterval = setInterval(() => {
    const h = document.createElement("div");
    h.className = "heart";
    h.textContent = "💖";
    h.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(h);

    setTimeout(() => h.remove(), 5000);
  }, 400);
}
