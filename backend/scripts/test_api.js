(async () => {
  const base = 'http://localhost:4000/api';
  try {
    console.log('GET /persianas');
    const r1 = await fetch(`${base}/persianas`);
    console.log('Status:', r1.status);
    const body1 = await r1.text();
    console.log('Body:', body1);
  } catch (err) {
    console.error('Erro no GET /persianas', err);
  }

  try {
    console.log('\nPOST /pedidos');
    const payload = {
      modelo: 'TesteScript',
      largura: 100,
      altura: 120,
      cor: 'Branco',
      cliente: 'Script Tester',
      telefone: '000000000'
    };

    const r2 = await fetch(`${base}/pedidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    console.log('Status:', r2.status);
    const body2 = await r2.text();
    console.log('Body:', body2);
  } catch (err) {
    console.error('Erro no POST /pedidos', err);
  }
})();
