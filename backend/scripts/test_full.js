const base = 'http://localhost:4000/api';

(async ()=>{
  try{
    console.log('1) GET /persianas');
    const r1 = await fetch(`${base}/persianas`);
    console.log('status', r1.status);
    const list = await r1.json();
    console.log('count', list.length);

    if(list.length>0){
      const id = list[0]._id;
      console.log('\n2) GET /persianas/:id ->', id);
      const r2 = await fetch(`${base}/persianas/${id}`);
      console.log('status', r2.status);
      const item = await r2.json();
      console.log('nome', item.nome);
    }

    console.log('\n3) POST /pedidos (válido)');
    const payload = { modelo: 'TesteAutom', largura: 100, altura: 120, cor: 'Branco', cliente: 'Tester', telefone: '11999999999' };
    const r3 = await fetch(`${base}/pedidos`, { method: 'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify(payload) });
    console.log('status', r3.status);
    console.log('body', await r3.json());

    console.log('\n4) POST /pedidos (inválido - falta campos)');
    const payload2 = { modelo: '', largura: 0 };
    const r4 = await fetch(`${base}/pedidos`, { method: 'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify(payload2) });
    console.log('status', r4.status);
    console.log('body', await r4.text());

    console.log('\nTestes finalizados');
  }catch(err){
    console.error(err);
    process.exit(1);
  }
})();
