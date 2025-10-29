console.log('app.js loaded');

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const msg = document.getElementById('message');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = 'Mengirim...';

    const data = {
      username: form.username.value,
      password: form.password.value
    };

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const json = await res.json();
      if (res.ok) {
        msg.textContent = json.message || 'Berhasil';
      } else {
        msg.textContent = json.message || `Error ${res.status}`;
      }
    } catch (err) {
      msg.textContent = 'Gagal terhubung ke server';
      console.error(err);
    }
  });
});