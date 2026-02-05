<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Be My Valentine 💖</title>
  <style>
    body {
      font-family: 'Comic Sans MS', cursive, sans-serif;
      background: linear-gradient(135deg, #ff9a9e, #fad0c4);
      height: 100vh;
      margin: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      text-align: center;
      overflow: hidden;
    }

    /* 💕 Falling hearts container */
    .hearts {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 0;
    }

    .heart {
      position: absolute;
      color: #ff4d6d;
      animation: fall linear infinite;
      opacity: 0.8;
      user-select: none;
    }

    @keyframes fall {
      0% { transform: translateY(-10vh) scale(1); opacity: 1; }
      100% { transform: translateY(110vh) scale(1.3); opacity: 0; }
    }

    .container {
      background: white;
      padding: 40px;
      border-radius: 20px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
      z-index: 1;
      position: relative;
    }

    h1 { color: #ff4d6d; }

    button {
      font-size: 18px;
      padding: 10px 25px;
      margin: 20px;
      border: none;
      border-radius: 30px;
      cursor: pointer;
      transition: 0.2s;
      position: relative;
    }

    #yesBtn { background-color: #ff4d6d; color: white; }
    #noBtn { background-color: #ccc; }

    #gif { display: none; margin-top: 20px; }

    /* 🐶 Cute GIF pop-in animation */
    #gif img {
      max-width: 250px;
      border-radius: 15px;
      animation: pop 0.6s ease;
    }

    @keyframes pop {
      0% { transform: scale(0.5); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }

    /* Full screen overlay to start music */
    #startOverlay {
      position: fixed;
      top:0; left:0;
      width:100%; height:100%;
      background: rgba(255,255,255,0.95);
      z-index: 999;
      display: flex;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      font-size: 24px;
      color: #ff4d6d;
      cursor: pointer;
      text-align: center;
    }

    #startOverlay:hover { color: #ff1a4d; }
  </style>
</head>
<body>

  <!-- 💕 Falling Hearts -->
  <div class="hearts" id="hearts"></div>

  <!-- 🎵 Background Music -->
  <audio id="bgMusic" loop>
    <source src="love song.mp3" type="audio/mpeg">
  </audio>

  <!-- Start Overlay -->
  <div id="startOverlay">
    Click Anywhere to Start Your Valentine Surprise! 💖
  </div>

  <div class="container">
    <h1>Will you be my Valentine? 💘</h1>

    <button id="yesBtn">Yes 💖</button>
    <button id="noBtn">No 🙃</button>

    <div id="gif">
      <h2>You really no get choice!!! 🥰</h2>
      <img src="https://media.giphy.com/media/v6aOjy0Qo1fIA/giphy.gif" alt="Puppy love">
    </div>
  </div>

  <script>
    const noBtn = document.getElementById("noBtn");
    const yesBtn = document.getElementById("yesBtn");
    const gif = document.getElementById("gif");
    const heartsContainer = document.getElementById("hearts");
    const startOverlay = document.getElementById("startOverlay");
    const bgMusic = document.getElementById("bgMusic");

    // ❌ "No" button dodges the mouse but stays inside viewport
    noBtn.addEventListener("mouseover", () => {
      const maxX = window.innerWidth - noBtn.offsetWidth - 10;
      const maxY = window.innerHeight - noBtn.offsetHeight - 10;
      const x = Math.random() * maxX;
      const y = Math.random() * maxY;
      noBtn.style.left = `${x}px`;
      noBtn.style.top = `${y}px`;
      noBtn.style.position = "absolute";
    });

    // ✅ "Yes" button shows the cute GIF
    yesBtn.addEventListener("click", () => {
      gif.style.display = "block";
      yesBtn.style.display = "none";
      noBtn.style.display = "none";
    });

    // 💖 Generate falling hearts
    function createHeart() {
      const heart = document.createElement("div");
      heart.classList.add("heart");
      heart.innerHTML = "❤️";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = Math.random() * 20 + 15 + "px";
      heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
      heart.style.opacity = Math.random() * 0.5 + 0.5;
      heartsContainer.appendChild(heart);
      setTimeout(() => heart.remove(), 6000);
    }
    setInterval(createHeart, 300);

    // ▶️ Click overlay to start music
    startOverlay.addEventListener("click", () => {
      startOverlay.style.display = "none"; // hide overlay
      bgMusic.play(); // start music
    });
  </script>
</body>
</html>