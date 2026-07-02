function goToLevel(n) {
    document.querySelectorAll('.level-panel').forEach((p, i) => {
      p.classList.toggle('active', i === n);
    });
    document.querySelectorAll('.lnav-btn').forEach((b, i) => {
      b.classList.toggle('active', i === n);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleCode(btn) {
    const reveal = btn.nextElementSibling;
    const isOpen = reveal.classList.contains('open');
    reveal.classList.toggle('open', !isOpen);
    btn.classList.toggle('open', !isOpen);
    btn.innerHTML = isOpen
      ? '▶ Voir le code — Correction <span class="btn-arrow">▼</span>'
      : '▼ Masquer le code <span class="btn-arrow" style="transform:rotate(180deg)">▼</span>';
  }

  function switchTab(btn, paneId) {
    // find parent code-reveal
    const reveal = btn.closest('.code-reveal');
    // deactivate all tabs and panes in this reveal
    reveal.querySelectorAll('.code-tab-btn').forEach(b => b.classList.remove('active'));
    reveal.querySelectorAll('.code-pane').forEach(p => p.classList.remove('active'));
    // activate clicked
    btn.classList.add('active');
    document.getElementById(paneId).classList.add('active');
  }