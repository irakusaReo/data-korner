  // Category tabs filter the incident table
  document.querySelectorAll('.tabs button').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('.tabs button').forEach(function(x){x.setAttribute('aria-pressed','false')});
      b.setAttribute('aria-pressed','true');
      var f=b.textContent.trim().toLowerCase(), n=0;
      document.querySelectorAll('#incidents tbody tr').forEach(function(r){
        var cat=r.querySelector('.badge').textContent.toLowerCase();
        var show=f==='all'||cat.indexOf(f)===0; r.style.display=show?'':'none'; if(show)n++;
      });
      document.querySelector('#incidents .count').textContent=n;
      document.querySelector('#incidents .card__foot span').textContent='Showing '+n+' of 4 · Logged by Vivian Murigi';
    });
  });
