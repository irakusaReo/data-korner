  var C={man:'Product manuals',proc:'Processes',scr:'Call scripts',trn:'Training',rep:'Reports'};
  var D=[
   ['Home Fibre installation manual','pdf','man','Product team','2026-12-12','2.4 MB'],
   ['4G and 5G for Home router guide','pdf','man','Product team','2026-11-28','1.8 MB'],
   ['Fibre to the Business service levels','docx','man','Enterprise team','2026-11-03','640 KB'],
   ['Domains and hosting handbook','pdf','man','Hosting team','2026-10-21','3.1 MB'],
   ['Fault logging process','docx','proc','Data Kona','2026-12-11','420 KB'],
   ['Incident escalation process','docx','proc','Data Kona','2026-12-09','380 KB'],
   ['Refunds and adjustments','pdf','proc','Billing team','2026-09-30','510 KB'],
   ['No internet call script','docx','scr','Quality team','2026-11-18','210 KB'],
   ['Outage customer messages','docx','scr','Quality team','2026-10-14','190 KB'],
   ['New agent data products induction','pptx','trn','Training team','2026-11-25','8.6 MB'],
   ['5G for Business sales training','pptx','trn','Training team','2026-10-02','6.2 MB'],
   ['Weekly incident report','xlsx','rep','Data Kona','2026-12-12','95 KB'],
   ['First-contact resolution by product','xlsx','rep','Data Kona','2026-11-30','140 KB'],
   ['Monthly product performance','pptx','rep','Product team','2026-11-05','4.4 MB']];
  var M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function fmt(s){var p=s.split('-');return (+p[2])+' '+M[+p[1]-1]+' '+p[0];}
  var T={pdf:'PDF',docx:'DOC',pptx:'PPT',xlsx:'XLS'};
  function ico(t){return '<span class="doc-ico '+t+'">'+T[t]+'</span>';}
  var cat='',typ='';
  var counts={};D.forEach(function(d){counts[d[2]]=(counts[d[2]]||0)+1});
  document.getElementById('dcats').innerHTML='<button aria-pressed="true" data-c="">All documents<span class="n">'+D.length+'</span></button>'+Object.keys(C).map(function(k){return '<button aria-pressed="false" data-c="'+k+'">'+C[k]+'<span class="n">'+counts[k]+'</span></button>'}).join('');
  document.getElementById('recent').innerHTML=D.slice().sort(function(a,b){return b[4]<a[4]?-1:1}).slice(0,3).map(function(d){return '<a href="#">'+ico(d[1])+'<div><b>'+d[0]+'</b><small>Updated '+fmt(d[4])+' · '+d[3]+'</small></div></a>'}).join('');
  function render(){var q=document.getElementById('dq').value.trim().toLowerCase(),s=document.getElementById('dsort').value;
    var L=D.filter(function(d){return (!cat||d[2]===cat)&&(!typ||d[1]===typ)&&(!q||(d[0]+' '+C[d[2]]+' '+d[3]).toLowerCase().indexOf(q)>-1)});
    L.sort(s==='az'?function(a,b){return a[0].localeCompare(b[0])}:function(a,b){return b[4]<a[4]?-1:1});
    document.getElementById('drows').innerHTML=L.map(function(d){return '<tr class="clickable"><td><a class="doc-title" href="#">'+ico(d[1])+'<span><b>'+d[0]+'</b><small>'+d[1].toUpperCase()+' · '+d[5]+'</small></span></a></td><td class="col-hide-sm">'+C[d[2]]+'</td><td class="col-hide">'+d[3]+'</td><td>'+fmt(d[4])+'</td></tr>'}).join('');
    document.getElementById('dnone').hidden=L.length>0;
    document.getElementById('dfoot').textContent='Showing '+L.length+' of '+D.length;}
  document.getElementById('dcats').addEventListener('click',function(e){var b=e.target.closest('button');if(b){cat=b.dataset.c;render();}});
  document.getElementById('dtype').addEventListener('click',function(e){var b=e.target.closest('button');if(b){typ=b.dataset.t;render();}});
  document.getElementById('dq').addEventListener('input',render);
  document.getElementById('dsort').addEventListener('change',render);
  render();
