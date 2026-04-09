
  function showPage(name) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + name).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchTab(e, tab) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.menu-panel').forEach(p => { p.classList.remove('active'); p.style.display='none'; });
    e.target.classList.add('active');
    const panel = document.getElementById('tab-' + tab);
    panel.style.display = 'grid';
    panel.classList.add('active');
  }

  // Initialize menu panels
  document.querySelectorAll('.menu-panel').forEach(p => { p.style.display = 'none'; });
  const firstPanel = document.getElementById('tab-breakfast');
  if (firstPanel) { firstPanel.style.display = 'grid'; firstPanel.classList.add('active'); }

  function submitForm() {
    const name = document.getElementById('fname').value;
    if (!name) { alert('Please fill in your name to continue.'); return; }
    alert('Thank you, ' + name + '! Your reservation request has been received. We will confirm via email within 24 hours. We look forward to welcoming you to Nuy on the Hill.');
  }
