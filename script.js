document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  document.querySelectorAll('#projects .card').forEach(c=>c.hidden=b.dataset.f!=='all'&&c.dataset.k!==b.dataset.f);
});
const c=document.getElementById('copy');
c.onclick=()=>navigator.clipboard.writeText('arathimadhu0404@gmail.com').then(()=>c.textContent='Copied',()=>c.textContent='Select the address to copy');
