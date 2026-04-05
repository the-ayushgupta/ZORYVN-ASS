const http = require('http');
function req(path, method, data, token) {
  return new Promise((resolve, reject) => {
    const body = data ? JSON.stringify(data) : '';
    const options = {
      hostname: 'localhost',
      port: 5000,
      path,
      method,
      headers: { 'Content-Type': 'application/json' }
    };
    if (token) options.headers.Authorization = 'Bearer ' + token;
    if (body) options.headers['Content-Length'] = Buffer.byteLength(body);
    const r = http.request(options, res => {
      let out = '';
      res.on('data', c => out += c);
      res.on('end', () => resolve({ status: res.statusCode, body: out }));
    });
    r.on('error', reject);
    if (body) r.write(body);
    r.end();
  });
}
(async () => {
  try {
    console.log('register');
    const r1 = await req('/api/auth/register', 'POST', { username: 'demouser', password: 'pass123', roleName: 'Analyst' });
    console.log(r1);
    console.log('login');
    const r2 = await req('/api/auth/login', 'POST', { username: 'demouser', password: 'pass123' });
    console.log(r2);
    const token = JSON.parse(r2.body).token;
    console.log('token', token);
    console.log('create record');
    const r3 = await req('/api/records', 'POST', { amount: 100, type: 'income', category: 'salary', date: '2026-04-03', notes: 'demo' }, token);
    console.log(r3);
    console.log('summary');
    const r4 = await req('/api/dashboard/summary', 'GET', null, token);
    console.log(r4);
  } catch (e) {
    console.error('error', e);
  }
})();