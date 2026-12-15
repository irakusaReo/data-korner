  var B={Home:'badge--home',Enterprise:'badge--ent',Domain:'badge--domain',cPanel:'badge--cpanel'};
  var S={inv:['status--inv','Investigating'],mon:['status--mon','Monitoring'],fix:['status--fix','Fix in progress'],ok:['status--ok','Resolved']};
  var I=[
   {id:'INC001212121',cat:'Home',d:'Home Fibre activation delays',own:'George Kimunya',ini:'GK',s:'inv',op:'15 Sep',up:'9 Oct',area:'Nairobi estates',impact:'New fibre customers wait longer than usual for activation.',say:'We are aware of delays activating new Home Fibre lines and our team is working on it. We will update you as soon as your line is active.'},
   {id:'INC00909090',cat:'Enterprise',d:'IPRAN',own:'',s:'mon',op:'15 Sep',up:'9 Oct',area:'Multiple regions',impact:'Some business fibre sites see intermittent drops.',say:'We have applied a fix for intermittent drops on business fibre and are monitoring the service.'},
   {id:'INC00909091',cat:'Domain',d:'',own:'',s:'inv',op:'15 Sep',up:'9 Oct',area:'All customers',impact:'Domain changes may take longer to apply.',say:'Some domain changes are taking longer than usual. Our team is investigating.'},
   {id:'INC004545454',cat:'cPanel',d:'',own:'',s:'fix',op:'15 Sep',up:'9 Oct',area:'Shared hosting',impact:'Some customers cannot log in to cPanel.',say:'A fix for cPanel log-in issues is in progress.'},
   {id:'INC001188000',cat:'Home',d:'4G for Home slow speeds, Mombasa',own:'Amina Otieno',ini:'AO',s:'ok',op:'2 Oct',up:'4 Oct',area:'Mombasa',impact:'Slow speeds at peak times.',say:'This issue has been resolved.'},
   {id:'INC001187550',cat:'Home',d:'5G for Home router firmware',own:'Brian Kariuki',ini:'BK',s:'ok',op:'28 Sep',up:'1 Oct',area:'All 5G customers',impact:'Routers restarting overnight.',say:'This issue has been resolved.'},
   {id:'INC00908811',cat:'Enterprise',d:'Dedicated fibre outage, Westlands',own:'George Kimunya',ini:'GK',s:'ok',op:'25 Sep',up:'26 Sep',area:'Westlands',impact:'Several business sites offline.',say:'This issue has been resolved.'},
   {id:'INC00908420',cat:'Domain',d:'.co.ke renewals failing',own:'Faith Njeri',ini:'FN',s:'ok',op:'20 Sep',up:'22 Sep',area:'All customers',impact:'Automatic renewals did not go through.',say:'This issue has been resolved.'},
   {id:'INC004540010',cat:'cPanel',d:'Backups not running',own:'Faith Njeri',ini:'FN',s:'ok',op:'18 Sep',up:'19 Sep',area:'Shared hosting',impact:'Nightly backups skipped.',say:'This issue has been resolved.'},
   {id:'INC004539870',cat:'cPanel',d:'Webmail slow',own:'Brian Kariuki',ini:'BK',s:'ok',op:'12 Sep',up:'13 Sep',area:'Shared hosting',impact:'Webmail loading slowly.',say:'This issue has been resolved.'}];
  // 30-day bars per category: d = degraded, o = outage (sample)
  var H={Home:'..........d.......o......ddd..',Enterprise:'.......o.............ddd...ddd',Domain:'...........d........dd......dd',cPanel:'..........d.........d.......oo'};
  document.getElementById('strip').innerHTML=Object.keys(H).map(function(k){
    var open=I.filter(function(x){return x.cat===k&&x.s!=='ok'}).length;
    var badge=open?'<span class="status status--inv"><span class="dot"></span>'+open+' open</span>':'<span class="status status--fix"><span class="dot"></span>Operational</span>';
    return '<div class="svc"><div class="svc__top"><b>'+k+'</b>'+badge+'</div><div class="bars" aria-hidden="true">'+H[k].split('').map(function(c){return '<i'+(c==='.'?'':' class="'+c+'"')+'></i>'}).join('')+'</div><small>30 days ago · today</small></div>';}).join('');
  var f='open';
  function who(x){return x.own?'<span class="who"><span class="avatar">'+x.ini+'</span>'+x.own+'</span>':'<span class="muted">Unassigned</span>';}
  function render(){
    var q=document.getElementById('iq').value.trim().toLowerCase(),c=document.getElementById('cat').value;
    var L=I.filter(function(x){return (f==='all'||(f==='open')===(x.s!=='ok'))&&(!c||x.cat===c)&&(!q||(x.id+' '+x.d+' '+x.cat).toLowerCase().indexOf(q)>-1)});
    document.getElementById('rows').innerHTML=L.map(function(x){return '<tr class="clickable" tabindex="0" data-id="'+x.id+'"><td class="inc">'+x.id+'<small>Opened '+x.op+'</small></td><td><span class="badge '+B[x.cat]+'">'+x.cat+'</span></td><td>'+(x.d||'<span class="muted">No description yet</span>')+'</td><td class="col-hide-sm">'+who(x)+'</td><td><span class="status '+S[x.s][0]+'"><span class="dot"></span>'+S[x.s][1]+'</span></td><td class="col-hide">'+x.up+'</td></tr>'}).join('');
    document.getElementById('cnt').textContent=L.length;
    document.getElementById('inone').hidden=L.length>0;
    document.getElementById('ifoot').textContent='Showing '+L.length+' of '+I.length+' · Click a row for the timeline';
  }
  var dr=document.getElementById('drawer'),bk=document.getElementById('dback'),cur=null;
  function open(id){var x=I.filter(function(i){return i.id===id})[0];cur=x;
    document.getElementById('dhead').innerHTML='<span class="badge '+B[x.cat]+'">'+x.cat+'</span><h2>'+(x.d||'No description yet')+'</h2><div style="font-size:14px;color:var(--gray-500);margin-top:2px">'+x.id+'</div>';
    document.getElementById('dbody').innerHTML='<div class="kv"><div><small>Status</small><span class="status '+S[x.s][0]+'"><span class="dot"></span>'+S[x.s][1]+'</span></div><div><small>Owner</small><b>'+(x.own||'Unassigned')+'</b></div><div><small>Opened</small><b>'+x.op+'</b></div><div><small>Area</small><b>'+x.area+'</b></div></div>'
      +'<div class="callout callout--info"><svg class="i"><use href="#i-chat"/></svg><div><b>What to tell the customer</b>'+x.say+'</div></div>'
      +'<h3 style="font-size:16px;font-weight:700;margin-top:24px">Impact</h3><p style="color:var(--gray-600);margin-top:4px">'+x.impact+'</p>'
      +'<h3 style="font-size:16px;font-weight:700;margin-top:24px">Timeline</h3><ol class="timeline">'
      +(x.s==='ok'?'<li><div><b>Resolved</b><span>Service confirmed back to normal.</span><small>'+x.up+'</small></div></li>':'')
      +'<li><div><b>'+(x.s==='ok'?'Fix applied':S[x.s][1])+'</b><span>Latest update from the owning team.</span><small>'+x.up+'</small></div></li>'
      +'<li><div><b>Escalated</b><span>Assigned to the owning team.</span><small>'+x.op+'</small></div></li>'
      +'<li><div><b>Reported</b><span>Logged by Vivian Murigi after several customer calls.</span><small>'+x.op+'</small></div></li></ol>';
    dr.classList.add('open');bk.classList.add('open');dr.setAttribute('aria-hidden','false');document.getElementById('dclose').focus();}
  function close(){dr.classList.remove('open');bk.classList.remove('open');dr.setAttribute('aria-hidden','true');}
  document.getElementById('rows').addEventListener('click',function(e){var r=e.target.closest('tr');if(r)open(r.dataset.id);});
  document.getElementById('rows').addEventListener('keydown',function(e){var r=e.target.closest('tr');if(r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open(r.dataset.id);}});
  document.getElementById('dclose').onclick=close;bk.onclick=close;
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  document.getElementById('dcopy').onclick=function(){var b=this;try{navigator.clipboard.writeText(cur.say);}catch(e){}b.lastChild.textContent='Copied';setTimeout(function(){b.lastChild.textContent='Copy customer update'},1500);};
  document.getElementById('stf').addEventListener('click',function(e){var b=e.target.closest('button');if(b){f=b.dataset.v;render();}});
  document.getElementById('iq').addEventListener('input',render);
  document.getElementById('cat').addEventListener('change',render);
  document.getElementById('report').onclick=function(){location.href='feedback.html?type=incident';};
  render();
