const screenshotDialog = document.querySelector('.screenshot-dialog');

if (typeof screenshotDialog.showModal === 'function') {
  const title = screenshotDialog.querySelector('h2');
  const imageFrame = screenshotDialog.querySelector('.screenshot-dialog-image');
  let sourceLink;

  for (const link of document.querySelectorAll('.showcase-screen a')) {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      sourceLink = link;
      const preview = link.querySelector('img').cloneNode();
      preview.loading = 'eager';
      imageFrame.replaceChildren(preview);
      title.textContent = link.closest('figure').querySelector('h3').textContent;
      screenshotDialog.showModal();
    });
  }

  screenshotDialog.addEventListener('click', (event) => {
    if (event.target === screenshotDialog) screenshotDialog.close();
  });

  screenshotDialog.addEventListener('close', () => {
    sourceLink.focus({ preventScroll: true });
  });
}
