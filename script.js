let angkaBenar = Math.floor(Math.random() * 10) + 1;
let percobaan = 0;

// POPUP
const popup = document.getElementById("popup");
const popupEmoji = document.getElementById("popup-emoji");
const popupText = document.getElementById("popup-text");
const fireworks = document.getElementById("fireworks");
const ctx = fireworks.getContext("2d");

function cekTebakan() {
  const input = document.getElementById("tebakan");
  const pesan = document.getElementById("pesan");
  const tebakan = parseInt(input.value);
  percobaan++;

  if (isNaN(tebakan) || tebakan < 1 || tebakan > 10) {
    pesan.textContent = "Masukkan angka antara 1 sampai 10!";
    pesan.style.color = "orange";
    return;
  }

  if (tebakan === angkaBenar) {
    popupEmoji.textContent = "🎉";
    popupText.textContent = `Benar! Angkanya adalah ${angkaBenar}!`;
    popup.style.display = "flex";
    startFireworks();
  } else {
    let clue = tebakan < angkaBenar ? "Terlalu kecil!" : "Terlalu besar!";
    if (percobaan >= 5) {
      popupEmoji.textContent = "😡";
      popupText.textContent = `Salah lagi! ${clue}`;
    } else {
      popupEmoji.textContent = "😢";
      popupText.textContent = `Jawaban salah! ${clue}`;
    }
    popup.style.display = "flex";
  }

  input.value = "";
}

function tutupPopup() {
  popup.style.display = "none";
  stopFireworks();
}

function resetGame() {
  angkaBenar = Math.floor(Math.random() * 10) + 1;
  percobaan = 0;
  document.getElementById("pesan").textContent = "";
  document.getElementById("tebakan").value = "";
  stopFireworks();
}

/* === Efek Kembang Api === */
let particles = [];

function startFireworks() {
  fireworks.style.display = "block";
  resizeCanvas();
  for (let i = 0; i < 100; i++) {
    particles.push({
      x: Math.random() * fireworks.width,
      y: Math.random() * fireworks.height,
      vx: (Math.random() - 0.5) * 6,
      vy: (Math.random() - 0.5) * 6,
      life: 100,
      color: `hsl(${Math.random() * 360},100%,60%)`
    });
  }
  animateFireworks();
}

function animateFireworks() {
  ctx.clearRect(0, 0, fireworks.width, fireworks.height);
  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    p.life--;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, 4, 4);
    if (p.life <= 0) particles.splice(i, 1);
  });
  if (particles.length > 0) requestAnimationFrame(animateFireworks);
}

function stopFireworks() {
  fireworks.style.display = "none";
  particles = [];
  ctx.clearRect(0, 0, fireworks.width, fireworks.height);
}

function resizeCanvas() {
  fireworks.width = window.innerWidth;
  fireworks.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
