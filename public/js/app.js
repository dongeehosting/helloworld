async function callApi() {
  const btn = document.querySelector('.btn');
  const box = document.getElementById('response');
  const body = document.getElementById('response-body');

  btn.textContent = 'Consultando...';
  btn.disabled = true;

  try {
    const res = await fetch('/api/saludo');
    const data = await res.json();
    body.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    body.textContent = JSON.stringify({ error: err.message }, null, 2);
  }

  box.style.display = 'block';
  btn.textContent = 'Llamar API /api/saludo';
  btn.disabled = false;
}
