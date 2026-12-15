  var f=document.getElementById('fb'),desc=document.getElementById('desc');
  var m=/[?&]type=([a-z]+)/.exec(location.search);
  if(m){var map={incident:'problem'};var r=f.querySelector('input[name=type][value="'+(map[m[1]]||m[1])+'"]');if(r)r.checked=true;}
  desc.addEventListener('input',function(){if(desc.value.length>500)desc.value=desc.value.slice(0,500);document.getElementById('dc').textContent=desc.value.length;if(desc.value.trim().length>=20)document.getElementById('fDesc').classList.remove('invalid');});
  document.getElementById('title').addEventListener('input',function(){if(this.value.trim())document.getElementById('fTitle').classList.remove('invalid');});
  document.getElementById('prod').addEventListener('change',function(){if(this.value)document.getElementById('fProd').classList.remove('invalid');});
  document.getElementById('file').addEventListener('change',function(){var x=this.files[0];if(x)document.getElementById('dropTxt').innerHTML='<b>'+x.name.replace(/</g,'&lt;')+'</b><br>Click to change';});
  f.addEventListener('submit',function(e){e.preventDefault();
    var bad=[];
    if(!document.getElementById('prod').value)bad.push('fProd');
    if(!document.getElementById('title').value.trim())bad.push('fTitle');
    if(desc.value.trim().length<20)bad.push('fDesc');
    ['fProd','fTitle','fDesc'].forEach(function(id){document.getElementById(id).classList.toggle('invalid',bad.indexOf(id)>-1)});
    if(bad.length){var el=document.getElementById(bad[0]).querySelector('input,select,textarea');el.focus();return;}
    var anon=document.getElementById('anon').checked;
    document.getElementById('okTxt').textContent=anon?'Your feedback was sent anonymously, so we won’t reply, but we read every message.':'Your reference is FB-1043. We’ll reply in Teams within two working days.';
    document.getElementById('fbBody').style.display='none';document.getElementById('fbFoot').style.display='none';document.getElementById('ok').style.display='block';
  });
  f.addEventListener('reset',function(){['fProd','fTitle','fDesc'].forEach(function(id){document.getElementById(id).classList.remove('invalid')});document.getElementById('dc').textContent='0';});
  document.getElementById('again').onclick=function(){f.reset();document.getElementById('fbBody').style.display='';document.getElementById('fbFoot').style.display='';document.getElementById('ok').style.display='none';};
