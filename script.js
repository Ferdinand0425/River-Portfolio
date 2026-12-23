let bgmToggle = document.getElementById('bgmToggle');
let bgmPanel = document.getElementById('bgmPanel');

if (bgmToggle && bgmPanel) {
  bgmToggle.addEventListener('click', () => {
    bgmPanel.classList.toggle('is-open');
    bgmToggle.textContent = bgmPanel.classList.contains('is-open')
      ? '✕ 收合音樂'
      : '♪ 背景音樂';
  });
}