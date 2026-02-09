function showPopup(message, duration = 2500, callback = null) {
  const popup = document.getElementById("popup");
  popup.textContent = message;
  popup.classList.add("show");
  setTimeout(() => {
    popup.classList.remove("show");
    popup.classList.add("hide");
    setTimeout(() => {
      popup.classList.remove("hide");
      if (callback) callback();
    }, 600);
  }, duration);
}

function sayYes() {
  // First popup
  showPopup("I knew you would say yes, good decision ❤️", 2500, () => {
    // Second popup after first disappears
    showPopup("I love youuu love love ❤️😙", 3000);
  });
  createHearts(50); // burst of hearts
  document.getElementById("loveMessage").style.display = "block";
}

function sayNo() {
  showPopup("Hmp... you don't love me anymore ah 😢");
}

function createHearts(count) {
  for (let i = 0; i < count; i++) {
    let heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.animationDuration = (3 + Math.random() * 4) + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
  }
}

function createPetals(count) {
  for (let i = 0; i < count; i++) {
    let petal = document.createElement("div");
    petal.className = "petal";
    petal.innerHTML = "🌹";
    petal.style.left = Math.random() * window.innerWidth + "px";
    petal.style.animationDuration = (6 + Math.random() * 5) + "s";
    document.body.appendChild(petal);
    setTimeout(() => petal.remove(), 10000);
  }
}

// Continuous floating hearts
setInterval(() => createHearts(8), 1000);
// Continuous falling petals
setInterval(() => createPetals(5), 2000);
