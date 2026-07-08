(function(){
  var pages=[
    {f:'index.html',  e:'📄', t:'협업 제안'},
    {f:'sangpe.html', e:'🖥️', t:'상세페이지'},
    {f:'demo.html',   e:'🛒', t:'쇼핑몰 데모'}
  ];
  var cur = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  var css = ''
    + '#mtNavFab{position:fixed;right:16px;bottom:16px;z-index:99998;background:#7c5cff;color:#fff;'
    + 'border:none;border-radius:999px;padding:13px 20px;font-size:15px;font-weight:800;'
    + 'box-shadow:0 6px 22px rgba(124,92,255,.5);cursor:pointer;font-family:inherit;'
    + 'display:flex;align-items:center;gap:8px}'
    + '#mtNavFab:active{transform:scale(.96)}'
    + '#mtNavOv{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);display:none;'
    + 'align-items:flex-end;justify-content:center}'
    + '#mtNavOv.on{display:flex}'
    + '#mtNavSheet{width:100%;max-width:460px;background:#171a21;border-top-left-radius:22px;'
    + 'border-top-right-radius:22px;padding:14px 16px 22px;box-shadow:0 -10px 40px rgba(0,0,0,.5)}'
    + '#mtNavSheet .hd{display:flex;align-items:center;justify-content:space-between;padding:6px 4px 12px}'
    + '#mtNavSheet .hd .ti{font-size:15px;font-weight:800;color:#f2f4f8;font-family:-apple-system,sans-serif}'
    + '#mtNavSheet .hd .cl{background:#2a3040;border:none;color:#cfd6e2;width:30px;height:30px;'
    + 'border-radius:8px;font-size:16px;font-weight:800;cursor:pointer}'
    + '#mtNavSheet .grid{display:grid;grid-template-columns:1fr;gap:10px}'
    + '#mtNavSheet a{display:flex;align-items:center;gap:12px;background:#0f1115;border:1.5px solid #2a3040;'
    + 'border-radius:14px;padding:15px 16px;text-decoration:none;color:#e6ebf2;font-family:-apple-system,sans-serif}'
    + '#mtNavSheet a .em{font-size:22px;flex:0 0 auto}'
    + '#mtNavSheet a .tx{font-size:15px;font-weight:700}'
    + '#mtNavSheet a.cur{border-color:#2dd4bf;background:rgba(45,212,191,.1)}'
    + '#mtNavSheet a.cur .tx{color:#2dd4bf}'
    + '#mtNavSheet a.cur .now{font-size:11px;color:#2dd4bf;font-weight:800;margin-left:auto}';

  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  var fab=document.createElement('button');
  fab.id='mtNavFab'; fab.innerHTML='<span>☰</span> 자료';
  document.body.appendChild(fab);

  var ov=document.createElement('div'); ov.id='mtNavOv';
  var items = pages.map(function(p){
    var isCur = (p.f.toLowerCase()===cur);
    return '<a href="'+p.f+'" class="'+(isCur?'cur':'')+'">'
         + '<span class="em">'+p.e+'</span><span class="tx">'+p.t+'</span>'
         + (isCur?'<span class="now">지금</span>':'') + '</a>';
  }).join('');
  ov.innerHTML = '<div id="mtNavSheet">'
    + '<div class="hd"><span class="ti">📁 HOLY\'S 자료</span><button class="cl" id="mtNavClose">✕</button></div>'
    + '<div class="grid">'+items+'</div></div>';
  document.body.appendChild(ov);

  fab.addEventListener('click', function(){ ov.classList.add('on'); });
  ov.addEventListener('click', function(e){ if(e.target===ov) ov.classList.remove('on'); });
  document.getElementById('mtNavClose').addEventListener('click', function(){ ov.classList.remove('on'); });
})();
