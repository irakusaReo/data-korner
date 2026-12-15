  var G=[
   ['crm','Customer & CRM','users',[['crm','Customer 360','Customer profile, accounts and interaction history.','Daily use'],['tick','Case management','Log, update and track customer cases.','Daily use'],['bill','Billing portal','Bills, payments and adjustments.','']]],
   ['prov','Provisioning & orders','box',[['ord','Order tracker','Order status from booking to activation.','Daily use'],['act','Activation console','Activate lines, SIMs and routers.','Restricted'],['cov','Coverage checker','Fibre, 4G and 5G coverage by address.','Daily use']]],
   ['net','Network & monitoring','pulse',[['net','Network status','Live network alarms and planned maintenance.',''],['line','Line test tool','Run line and router diagnostics remotely.','Daily use'],['map','Outage map','Areas affected by open incidents.','']]],
   ['know','Knowledge','book',[['kb','Knowledge base','Product guides, scripts and policies.','Daily use'],['train','Training portal','Courses and product certifications.',''],['dk','Data Kona documents','Manuals and process documents on this site.','']]],
   ['rep','Reporting','chart',[['dash','Performance dashboard','Team and personal KPIs.',''],['qa','Quality scores','Call quality evaluations.',''],['wfm','Workforce planner','Shifts, breaks and leave.','']]]];
  var KEY='dk-pins',pins;
  try{pins=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
  if(!Array.isArray(pins))pins=['crm','cov','kb'];
  function save(){try{localStorage.setItem(KEY,JSON.stringify(pins))}catch(e){}}
  var all=[];G.forEach(function(g){g[3].forEach(function(l){all.push({id:l[0],n:l[1],d:l[2],tag:l[3],g:g[0],icon:g[2]})})});
  var cat='all';
  document.getElementById('cats').innerHTML='<button aria-pressed="true" data-c="all">All tools<span class="n">'+all.length+'</span></button>'+G.map(function(g){return '<button aria-pressed="false" data-c="'+g[0]+'">'+g[1]+'<span class="n">'+g[3].length+'</span></button>'}).join('');
  function pinRow(){var el=document.getElementById('pinned');
    var L=all.filter(function(l){return pins.indexOf(l.id)>-1});
    el.innerHTML=L.length?L.map(function(l){return '<a href="#"><svg class="i"><use href="#i-'+l.icon+'"/></svg>'+l.n+'</a>'}).join(''):'<span class="pinned-empty">Pin a tool below and it will show up here.</span>';}
  function render(){var q=document.getElementById('lq').value.trim().toLowerCase(),n=0;
    var html=G.filter(function(g){return cat==='all'||g[0]===cat}).map(function(g){
      var L=all.filter(function(l){return l.g===g[0]&&(!q||(l.n+' '+l.d).toLowerCase().indexOf(q)>-1)});n+=L.length;if(!L.length)return '';
      return '<div class="link-group"><h2><span class="feat-icon" style="width:36px;height:36px"><svg class="i"><use href="#i-'+g[2]+'"/></svg></span>'+g[1]+'</h2><div class="grid-2">'
        +L.map(function(l){var p=pins.indexOf(l.id)>-1;return '<div class="link-card"><span class="feat-icon"><svg class="i"><use href="#i-'+l.icon+'"/></svg></span><div><h3><a href="#">'+l.n+'</a><svg class="i"><use href="#i-ext"/></svg></h3><p>'+l.d+'</p>'
          +(l.tag?'<div class="meta"><span class="badge '+(l.tag==='Restricted'?'badge--domain':'badge--ent')+'">'+l.tag+'</span></div>':'')
          +'</div><button class="pin" data-pin="'+l.id+'" aria-pressed="'+p+'" aria-label="'+(p?'Unpin ':'Pin ')+l.n+'"><svg class="i"><use href="#i-pin"/></svg></button></div>'}).join('')+'</div></div>';}).join('');
    document.getElementById('groups').innerHTML=html;
    document.getElementById('lnone').hidden=n>0;
    document.getElementById('lcount').textContent=n+' tool'+(n===1?'':'s');}
  document.getElementById('cats').addEventListener('click',function(e){var b=e.target.closest('button');if(b){cat=b.dataset.c;render();}});
  document.getElementById('lq').addEventListener('input',render);
  document.getElementById('groups').addEventListener('click',function(e){var b=e.target.closest('.pin');if(!b)return;var id=b.dataset.pin,i=pins.indexOf(id);if(i>-1)pins.splice(i,1);else pins.push(id);save();pinRow();render();});
  pinRow();render();
