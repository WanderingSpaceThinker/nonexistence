


window.onload = function() {
  const container = document.querySelector('.progress_container');
  const progressBar = document.querySelector('.progress-bar');

  if (container && progressBar) {
    const totalLength = progressBar.getTotalLength();

    progressBar.style.strokeDasharray = totalLength;
    progressBar.style.strokeDashoffset = totalLength;
    container.style.visibility = 'hidden';
    container.style.opacity = 0;

    window.addEventListener('scroll', () => {
      setProgress(container, progressBar, totalLength);
    });
  }
}

function setProgress(container, progressBar, totalLength) {
  const clientHeight = document.documentElement.clientHeight;
  const scrollHeight = document.documentElement.scrollHeight;
  const scrollTop = document.documentElement.scrollTop;

  const maxScroll = scrollHeight - clientHeight;
  const percentage = maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 1;
  progressBar.style.strokeDashoffset = totalLength - totalLength * percentage;
  container.classList.toggle('is-complete', percentage >= 1);

  container.style.visibility = 'visible';
  container.style.opacity = 1;
}