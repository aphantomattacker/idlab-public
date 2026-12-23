const h = (v) => v ? 'present sha256 ' + require('crypto').createHash('sha256').update(v).digest('hex').slice(0, 12) : 'absent';
console.log('idlab ci check: owner code; CI_TEST_SECRET', h(process.env.CI_TEST_SECRET), '; identity token', process.env.VERCEL_OIDC_TOKEN ? 'present' : 'absent');
