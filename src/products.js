  var P=[
   {id:'ftth',seg:'Home',icon:'home',name:'Home Fibre (FTTH)',tag:'home',inc:'INC001212121 · Home Fibre activation delays',
    sum:'Fibre to the home for households in covered estates: installation, router set-up and activation.',
    who:'Households in fibre-ready estates',setup:'Technician installation',support:'Router, ONT and line',
    steps:[['Check coverage','Confirm the address is in a fibre-ready estate before booking.'],['Book installation','Schedule the technician visit and share the order number with the customer.'],['Activate','Once the ONT shows a steady PON light, activate the account and test browsing.'],['Hand over','Share the Wi-Fi name and password and explain how to reach support.']],
    issues:[['Activation delays','Open incident: activations are taking longer than usual. Share the incident update and the expected fix time.'],['Red LOS light on the ONT','Usually a cut or bent fibre. Log a fault for a technician visit.'],['Slow Wi-Fi in some rooms','Check router placement and the device’s Wi-Fi band before escalating.']]},
   {id:'4gh',seg:'Home',icon:'wifi',name:'4G for Home',tag:'home',
    sum:'Plug-and-play 4G router bundles and data plans for homes without fibre.',
    who:'Homes outside fibre coverage',setup:'Self set-up, plug and play',support:'Router and SIM',
    steps:[['Insert the SIM','Make sure the data SIM is seated correctly in the router.'],['Power on and wait','Give the router two minutes to register on the network.'],['Connect devices','Use the Wi-Fi name and password on the label under the router.']],
    issues:[['No internet, signal bars showing','Check the data bundle balance and expiry first.'],['Weak signal','Move the router near a window, away from thick walls.']]},
   {id:'5gh',seg:'Home',icon:'wifi',name:'5G for Home',tag:'home',
    sum:'5G home internet for covered areas: coverage checks, devices and plans.',
    who:'Homes in 5G coverage',setup:'Self set-up with coverage check',support:'5G router and SIM',
    steps:[['Run the coverage check','Confirm 5G coverage at the exact address.'],['Place the router','Pick the spot with the strongest 5G indicator.'],['Connect devices','Use the details on the router label.']],
    issues:[['Router falls back to 4G','Coverage may be weak indoors. Try another spot near a window.'],['Speeds drop in the evening','Check for an incident in the area before escalating.']]},
   {id:'ftb',seg:'Enterprise',icon:'building',name:'Fibre to the Business (FTTB)',tag:'ent',inc:'INC00909090 · IPRAN',
    sum:'Dedicated and shared business fibre with service levels, delivered over IPRAN.',
    who:'SMEs and corporates',setup:'Site survey and installation',support:'Line, CPE and SLA',
    steps:[['Confirm the account','Verify the business account and the site address.'],['Check the SLA','Note the customer’s service level and response time.'],['Test the line','Run the line test before logging a fault.'],['Log and update','Log the fault with the test result and agree the next update time.']],
    issues:[['IPRAN incident','Open incident. Share the update and avoid logging duplicate faults.'],['Intermittent drops','Collect timestamps of the drops before escalating.']]},
   {id:'5gb',seg:'Enterprise',icon:'building',name:'5G for Business',tag:'ent',
    sum:'5G connectivity for offices, branches and pop-up sites.',
    who:'Offices, branches and temporary sites',setup:'Coverage check and delivery',support:'5G router, SIM and plan',
    steps:[['Run the coverage check','Confirm coverage at every site on the order.'],['Deliver and activate','Activate the SIMs once the routers are delivered.'],['Confirm with the customer','Test browsing on site with the customer contact.']],
    issues:[['Several sites offline','Check for an area incident before treating each site as a single fault.']]},
   {id:'dom',seg:'Enterprise',icon:'globe',name:'Domains & Website Hosting',tag:'dom',inc:'INC00909091 · Domain',
    sum:'Domain registration, DNS and hosting plans for business websites.',
    who:'Businesses with a website or email domain',setup:'Online order and DNS set-up',support:'Domain, DNS and hosting',
    steps:[['Confirm the domain','Check the spelling and the registrant account.'],['Check DNS','Confirm the records point to the right host.'],['Allow propagation','DNS changes can take a few hours to apply everywhere.']],
    issues:[['Domain incident','Open incident. Share the update with the customer.'],['Site not loading after a change','Usually DNS propagation. Ask the customer to retry after a few hours.']]},
   {id:'cp',seg:'Enterprise',icon:'server',name:'cPanel',tag:'cp',inc:'INC004545454 · cPanel',
    sum:'Hosting control panel: logins, email accounts and backups.',
    who:'Hosting customers who manage their own site',setup:'Account created with the hosting plan',support:'Logins, email and backups',
    steps:[['Verify the account owner','Confirm identity before any password reset.'],['Reset the login','Send the reset link to the registered email.'],['Check email accounts','Confirm mailbox quotas if mail is bouncing.']],
    issues:[['cPanel incident','Open incident: a fix is in progress.'],['Emails bouncing','Mailbox quota is usually full. Ask the customer to clear space.']]}
  ];
  var tag={home:'badge--home',ent:'badge--ent',dom:'badge--domain',cp:'badge--cpanel'};
  var grid=document.getElementById('grid'),det=document.getElementById('detail'),seg='all',sel='ftth';
  function card(p){return '<button class="tile'+(p.id===sel?'':'')+'" aria-pressed="'+(p.id===sel)+'" data-id="'+p.id+'">'
    +'<div class="tile__top"><span class="feat-icon"><svg class="i"><use href="#i-'+p.icon+'"/></svg></span>'
    +(p.inc?'<span class="badge badge--domain"><span class="dot"></span>Open incident</span>':'<span class="badge '+tag[p.tag]+'">'+p.seg+'</span>')+'</div>'
    +'<h3>'+p.name+'</h3><p>'+p.sum+'</p><div class="tile__foot">View details <svg class="i"><use href="#i-arrow"/></svg></div></button>';}
  function render(){var q=document.getElementById('q').value.trim().toLowerCase(),only=document.getElementById('onlyInc').checked;
    var list=P.filter(function(p){return (seg==='all'||p.seg===seg)&&(!only||p.inc)&&(!q||(p.name+' '+p.sum).toLowerCase().indexOf(q)>-1)});
    grid.innerHTML=list.map(card).join('');document.getElementById('none').hidden=list.length>0;}
  function detail(){var p=P.filter(function(x){return x.id===sel})[0];
    det.innerHTML='<div class="detail__head"><div><span class="badge '+tag[p.tag]+'">'+p.seg+'</span><h2>'+p.name+'</h2><p>'+p.sum+'</p></div>'
     +'<div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn--secondary btn--sm" href="documents.html"><svg class="i"><use href="#i-book"/></svg>Manual</a><a class="btn btn--primary btn--sm" href="find-a-solution.html?p='+p.id+'">Troubleshoot <svg class="i"><use href="#i-arrow"/></svg></a></div></div>'
     +'<div class="utabs" role="tablist" id="tabs"><button role="tab" aria-selected="true" data-t="o">Overview</button><button role="tab" aria-selected="false" data-t="s">Set-up</button><button role="tab" aria-selected="false" data-t="i">Known issues</button></div>'
     +'<div class="detail__body" id="tb"></div>';
    var panes={o:(p.inc?'<div class="callout callout--warn" style="margin:0 0 20px"><svg class="i"><use href="#i-alert"/></svg><div><b>Open incident</b>'+p.inc+'. <a href="incidents.html" style="font-weight:600;text-decoration:underline">See the latest update</a></div></div>':'')
       +'<div class="facts"><div class="fact"><small>Who it’s for</small><b>'+p.who+'</b></div><div class="fact"><small>Set-up</small><b>'+p.setup+'</b></div><div class="fact"><small>We support</small><b>'+p.support+'</b></div></div>',
      s:'<ol class="steps">'+p.steps.map(function(s){return '<li><div><b>'+s[0]+'</b><span>'+s[1]+'</span></div></li>'}).join('')+'</ol>',
      i:p.issues.map(function(s){return '<div class="issue"><svg class="i"><use href="#i-alert"/></svg><div><b>'+s[0]+'</b><span>'+s[1]+'</span></div></div>'}).join('')};
    var tb=document.getElementById('tb');tb.innerHTML=panes.o;
    document.getElementById('tabs').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
      this.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-selected',x===b)});tb.innerHTML=panes[b.dataset.t];});}
  grid.addEventListener('click',function(e){var b=e.target.closest('.tile');if(!b)return;sel=b.dataset.id;render();detail();det.scrollIntoView({behavior:'smooth',block:'start'});});
  document.getElementById('seg').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;seg=b.dataset.seg;render();});
  document.getElementById('q').addEventListener('input',render);
  document.getElementById('onlyInc').addEventListener('change',render);
  render();detail();
