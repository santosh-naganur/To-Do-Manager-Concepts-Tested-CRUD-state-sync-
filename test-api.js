(async ()=>{
  const base = 'http://localhost:3000';
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  for (let i=0;i<10;i++){
    try{
      const r = await fetch(base + '/tasks', {
        method: 'POST',
        headers: {'content-type':'application/json'},
        body: JSON.stringify({ title: 'Agent created task' })
      });
      const task = await r.json();
      console.log('CREATED', JSON.stringify(task));
      const u = await fetch(base + `/tasks/${task.id}/complete`, { method: 'POST' });
      const updated = await u.json();
      console.log('COMPLETED', JSON.stringify(updated));
      process.exit(0);
    }catch(e){
      await sleep(500);
    }
  }
  console.error('failed to connect');
  process.exit(1);
})();
