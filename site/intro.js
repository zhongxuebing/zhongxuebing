const backgroundVideo = document.querySelector(".hero-video");
const playbackButton = document.querySelector("[data-video-playback]");

if (backgroundVideo && playbackButton) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let userPaused = reducedMotion.matches;
  let inView = true;

  backgroundVideo.muted = true;
  playbackButton.hidden = false;

  function updateLabel() {
    playbackButton.textContent = backgroundVideo.paused ? "播放背景" : "暂停背景";
    playbackButton.setAttribute("aria-label", backgroundVideo.paused ? "播放首屏背景视频" : "暂停首屏背景视频");
  }

  function updatePlayback() {
    if (userPaused || !inView || document.hidden) {
      backgroundVideo.pause();
      updateLabel();
      return;
    }
    backgroundVideo.play().catch(updateLabel);
  }

  playbackButton.addEventListener("click", () => {
    userPaused = !backgroundVideo.paused;
    updatePlayback();
  });

  backgroundVideo.addEventListener("play", updateLabel);
  backgroundVideo.addEventListener("pause", updateLabel);
  backgroundVideo.addEventListener("loadeddata", updatePlayback);

  reducedMotion.addEventListener("change", () => {
    userPaused = reducedMotion.matches;
    updatePlayback();
  });

  document.addEventListener("visibilitychange", updatePlayback);
  const observer = new IntersectionObserver(entries => {
    inView = entries[0].intersectionRatio > 0.01;
    updatePlayback();
  }, {threshold: [0, 0.01]});
  observer.observe(document.querySelector("#intro"));

  updateLabel();
  updatePlayback();
}


const heroDetailVideos = document.querySelectorAll('.editorial-character-video, .editorial-portrait-video');
if (backgroundVideo) {
  heroDetailVideos.forEach(video => {
    video.muted = true;
    function syncPlayback() {
      if (backgroundVideo.paused || document.hidden) video.pause();
      else video.play().catch(() => {});
    }
    backgroundVideo.addEventListener('play', syncPlayback);
    backgroundVideo.addEventListener('pause', syncPlayback);
    video.addEventListener('loadeddata', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();
  });
}
