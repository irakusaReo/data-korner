  var T={GK:['George Kimunya','h'],FN:['Faith Njeri','e'],BK:['Brian Kariuki','h'],AO:['Amina Otieno','e'],VM:['Vivian Murigi','h'],DW:['Dennis Wafula','e'],LC:['Lucy Chebet','h'],PM:['Peter Mwangi','e']};
  var SH=[['Day','07:00–15:00'],['Evening','15:00–23:00'],['Night','23:00–07:00']];
  // roster[shift][day] = initials (sample rotation)
  var R=[[['GK','FN'],['GK','FN'],['VM','AO'],['VM','AO'],['GK','DW'],['LC','PM'],['LC','PM']],
         [['BK','AO'],['BK','DW'],['LC','DW'],['LC','FN'],['BK','FN'],['GK','AO'],['VM','AO']],
         [['PM'],['PM'],['DW'],['DW'],['PM'],['BK'],['BK']]];
  var DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  var now=new Date(),off=0,fil='all';
  function monday(o){var d=new Date(now);var k=(d.getDay()+6)%7;d.setDate(d.getDate()-k+o*7);d.setHours(0,0,0,0);return d;}
  var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function draw(){var m=monday(off),todayIdx=off===0?(now.getDay()+6)%7:-1,h=now.getHours(),curShift=0; // sample: matches the static "On shift now" card (Day)
    var end=new Date(m);end.setDate(m.getDate()+6);
    document.getElementById('wlabel').textContent=m.getDate()+' '+MON[m.getMonth()]+' – '+end.getDate()+' '+MON[end.getMonth()]+(off===0?' · This week':'');
    var head='<thead><tr><th style="width:150px">Shift</th>'+DAYS.map(function(d,i){var dd=new Date(m);dd.setDate(m.getDate()+i);return '<th'+(i===todayIdx?' class="today"':'')+'>'+d+' '+dd.getDate()+(i===todayIdx?' · Today':'')+'</th>'}).join('')+'</tr></thead>';
    var rows=SH.map(function(s,si){return '<tr><td class="shift">'+s[0]+'<small>'+s[1]+'</small></td>'+DAYS.map(function(_,di){
      var L=R[si][(di+Math.abs(off))%7].filter(function(k){return fil==='all'||T[k][1]===fil});
      return '<td'+(di===todayIdx?' class="today"':'')+'>'+(L.length?L.map(function(k,ix){var live=di===todayIdx&&si===curShift;return '<div class="slot'+(live?' now':'')+'" style="'+(ix?'margin-top:'+(live?'12px':'8px'):'')+'"><span class="avatar">'+k+'</span>'+T[k][0].split(' ')[0]+'</div>'}).join(''):'<span class="muted">No cover</span>')+'</td>'}).join('')+'</tr>'}).join('');
    document.getElementById('roster').innerHTML=head+'<tbody>'+rows+'</tbody>';}
  document.getElementById('prevW').onclick=function(){off--;draw();};
  document.getElementById('nextW').onclick=function(){off++;draw();};
  document.getElementById('tlf').addEventListener('click',function(e){var b=e.target.closest('button');if(b){fil=b.dataset.v;draw();}});
  draw();
