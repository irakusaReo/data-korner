  var PR=[['ftth','Home Fibre (FTTH)','home'],['4gh','4G for Home','wifi'],['5gh','5G for Home','wifi'],['ftb','Fibre to the Business','building'],['5gb','5G for Business','building'],['dom','Domains & Hosting','globe'],['cp','cPanel','server']];
  var GEN=[
    {id:'none',t:'No internet at all',d:'Lights on, but nothing loads',
     c:['Check for an open incident on this product or area.','Confirm the account is active and the bundle or bill is up to date.','Ask the customer to restart the router and wait two minutes.','Check the router lights against the product manual.','Run the line or SIM test in the support tool.'],
     esc:'Log a fault with the test results and the router light status.'},
    {id:'slow',t:'Slow or dropping connection',d:'Works, but slowly or on and off',
     c:['Ask when it happens: all day, or only at peak times?','Test on a device close to the router, on a cable if possible.','Check how many devices are connected.','Check for an area incident or planned maintenance.'],
     esc:'Log a fault with timestamps of the drops and the speed test results.'},
    {id:'wifi',t:'Wi-Fi problems',d:'Can’t connect, forgot password, weak in some rooms',
     c:['Confirm the Wi-Fi name the customer is joining.','Reset the Wi-Fi password from the support tool if the customer is verified.','Move the router to a central, open spot.','Check whether the device is on the 2.4 GHz or 5 GHz band.'],
     esc:'Book a technician visit if the router itself looks faulty.'},
    {id:'act',t:'Not yet activated',d:'Installed or delivered, but not working',
     c:['Check the order status and the activation date.','Confirm the router or SIM serial matches the order.','Check for an open activation incident.'],
     esc:'Escalate to the activations team with the order number.'}];
  var EXTRA={
    dom:[{id:'dns',t:'Website not loading',d:'Domain shows an error or the wrong site',c:['Check the domain has not expired.','Confirm the DNS records point to the hosting server.','Ask the customer to wait for DNS changes to apply (a few hours).','Check for an open Domain incident.'],esc:'Escalate to the hosting team with the domain name and DNS records.'},
         {id:'mail',t:'Email not working',d:'Can’t send or receive on the domain',c:['Check the MX records.','Check the mailbox quota.','Confirm the email client settings.'],esc:'Escalate to the hosting team with a bounced email sample.'}],
    cp:[{id:'login',t:'Can’t log in to cPanel',d:'Wrong password or locked out',c:['Verify the account owner.','Send a password reset link to the registered email.','Check whether the account is suspended for billing.'],esc:'Escalate to the hosting team with the account name.'},
        {id:'mail',t:'Emails bouncing',d:'Mailbox full or rejecting mail',c:['Check the mailbox quota in cPanel.','Ask the customer to clear space or raise the quota.','Check for an open cPanel incident.'],esc:'Escalate with a bounced email sample.'}]};
  function syms(p){return (p==='dom'||p==='cp')?EXTRA[p]:GEN;}
  var st={step:1,p:null,s:null,done:null};
  var m=/[?&]p=([a-z0-9]+)/.exec(location.search);
  if(m&&PR.some(function(x){return x[0]===m[1]})){st.p=m[1];st.step=2;}
  var body=document.getElementById('wbody'),foot=document.getElementById('wfoot');
  function pname(){return (PR.filter(function(x){return x[0]===st.p})[0]||[])[1];}
  function sym(){return syms(st.p).filter(function(x){return x.id===st.s})[0];}
  function draw(){
    document.querySelectorAll('.wiz-step').forEach(function(b){var n=+b.dataset.s;b.dataset.state=n<st.step?'done':n===st.step?'active':'';b.disabled=n>st.step;});
    document.getElementById('s1v').textContent=st.p?pname():'Choose a product';
    document.getElementById('s2v').textContent=st.s?sym().t:'What the customer sees';
    if(st.step===1){
      body.innerHTML='<h2>Which product is the customer using?</h2><p>Pick one to see the symptoms we have guides for.</p><div class="choice-grid">'
        +PR.map(function(x){return '<button class="choice" data-p="'+x[0]+'"><span class="feat-icon"><svg class="i"><use href="#i-'+x[2]+'"/></svg></span>'+x[1]+'</button>'}).join('')+'</div>';
      foot.innerHTML='<span class="muted" style="font-size:14px">Not sure? Ask the customer what they pay for each month.</span><a class="btn btn--link" href="products.html">Browse products <svg class="i"><use href="#i-arrow"/></svg></a>';
    } else if(st.step===2){
      body.innerHTML='<h2>What is the customer seeing?</h2><p>'+pname()+'</p><div class="symptoms">'
        +syms(st.p).map(function(s){return '<button class="symptom" data-s="'+s.id+'"><span>'+s.t+'<small>'+s.d+'</small></span><svg class="i"><use href="#i-chev-r"/></svg></button>'}).join('')+'</div>';
      foot.innerHTML='<button class="btn btn--secondary btn--sm" data-back="1"><svg class="i"><use href="#i-chev-l"/></svg>Change product</button><a class="btn btn--link" href="feedback.html">Symptom missing? Tell us <svg class="i"><use href="#i-arrow"/></svg></a>';
    } else {
      var s=sym();
      body.innerHTML='<h2>'+s.t+'</h2><p>'+pname()+' · tick each check as you go</p><div class="check-steps">'
        +s.c.map(function(c,i){return '<label><input type="checkbox"><span><b style="display:block;color:var(--gray-900)">Check '+(i+1)+'</b><span style="color:var(--gray-600)">'+c+'</span></span></label>'}).join('')+'</div>'
        +(st.done===true?'<div class="callout callout--ok"><svg class="i"><use href="#i-check"/></svg><div><b>Great, issue solved</b>Close the case as resolved on first contact. Thanks for checking.</div></div>':'')
        +(st.done===false?'<div class="callout callout--warn"><svg class="i"><use href="#i-alert"/></svg><div><b>Escalate this case</b>'+s.esc+' Check the <a href="tl-schedule.html" style="text-decoration:underline;font-weight:600">TL on shift</a> if the customer is waiting.</div></div>':'');
      foot.innerHTML='<button class="btn btn--secondary btn--sm" data-back="2"><svg class="i"><use href="#i-chev-l"/></svg>Change symptom</button>'
        +'<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span style="font-size:14px;font-weight:600;color:var(--gray-700)">Did this solve it?</span><button class="btn btn--secondary btn--sm" data-done="0">No, escalate</button><button class="btn btn--primary btn--sm" data-done="1"><svg class="i"><use href="#i-check"/></svg>Yes, solved</button></div>';
    }
  }
  document.getElementById('wizard').addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    if(b.dataset.p){st.p=b.dataset.p;st.s=null;st.done=null;st.step=2;}
    else if(b.dataset.s&&b.classList.contains('symptom')){st.s=b.dataset.s;st.done=null;st.step=3;}
    else if(b.classList.contains('wiz-step')){var n=+b.dataset.s;if(n<st.step){st.step=n;st.done=null;}}
    else if(b.dataset.back){st.step=+b.dataset.back;st.done=null;}
    else if(b.dataset.done){st.done=b.dataset.done==='1';}
    else return;
    draw();
  });
  var POP=[['ftth','none','Home Fibre: no internet','Red LOS light, router restarts'],['4gh','none','4G for Home: no internet','Bundle and SIM checks'],['cp','login','cPanel: can’t log in','Owner checks and reset link'],['dom','dns','Website not loading','DNS and expiry checks'],['5gh','slow','5G for Home: slow speeds','Placement and peak times']];
  var pop=document.getElementById('popular');
  pop.innerHTML=POP.map(function(x){return '<a href="#" data-pp="'+x[0]+'" data-ps="'+x[1]+'">'+x[2]+'<small>'+x[3]+'</small></a>'}).join('');
  pop.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();st.p=a.dataset.pp;st.s=a.dataset.ps;st.done=null;st.step=3;draw();document.getElementById('wizard').scrollIntoView({behavior:'smooth',block:'start'});});
  draw();
