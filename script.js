document.addEventListener("DOMContentLoaded", function () {
  
  // --- GLOBAL MUSIC LOGIC ---
  const music = document.getElementById("bg-music");
  const slider = document.getElementById("volumeSlider");

  if (music) {
    // 1. Load saved settings from SESSION Storage (Resets when tab closes)
    const savedVol = sessionStorage.getItem("musicVol");
    const savedTime = sessionStorage.getItem("musicTime");

    // Set Volume
    if (savedVol !== null) {
      music.volume = parseFloat(savedVol);
      if (slider) slider.value = savedVol;
    } else {
      music.volume = 0.5; // Default 50%
    }

    // Set Timestamp (resume where left off only during this session)
    if (savedTime !== null) {
      music.currentTime = parseFloat(savedTime);
    }

    // 2. Play Logic (Trigger on Click, Scroll, Key, or Touch)
    const playMusic = () => {
      // Try to play
      music.play().then(() => {
        // If successful, remove all listeners so it doesn't try again
        removeListeners();
      }).catch((err) => {
        console.log("Autoplay blocked, waiting for interaction...");
      });
    };

    const removeListeners = () => {
      document.removeEventListener("click", playMusic);
      document.removeEventListener("scroll", playMusic);
      document.removeEventListener("keydown", playMusic);
      document.removeEventListener("touchstart", playMusic);
    };

    // Attempt to play immediately (works in some browsers)
    playMusic();

    // Attach listeners to ALL interaction types
    document.addEventListener("click", playMusic);
    document.addEventListener("scroll", playMusic);
    document.addEventListener("keydown", playMusic);
    document.addEventListener("touchstart", playMusic);

    // 3. Save Volume when slider moves
    if (slider) {
      slider.addEventListener("input", (e) => {
        music.volume = e.target.value;
        sessionStorage.setItem("musicVol", e.target.value);
      });
    }

    // 4. Save Timestamp constantly so next page knows where to start
    setInterval(() => {
      sessionStorage.setItem("musicTime", music.currentTime);
    }, 1000);
  }

  // --- "NO" BUTTON ESCAPE LOGIC (Only for no3.html) ---
  const moveRandom = document.querySelector("#move-random");
  
  if (moveRandom) {
    function moveRandomEl(elm) {
      elm.style.position = "absolute";
      elm.style.top = Math.floor(Math.random() * 90 + 5) + "%";
      elm.style.left = Math.floor(Math.random() * 90 + 5) + "%";
    }

    moveRandom.addEventListener("mouseenter", function (e) {
      moveRandomEl(e.target);
    });
  }
});