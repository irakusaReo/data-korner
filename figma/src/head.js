(async()=>{try{
const WT={400:'Regular',500:'Medium',600:'Semi Bold',700:'Bold',800:'Extra Bold'};
for(const s of Object.values(WT)) await figma.loadFontAsync({family:'Inter',style:s});
const K={brand:'35A839',b600:'2D8F30',b700:'267728',b25:'F6FEF9',b50:'EBF6EB',b100:'CFEACF',b200:'A8DAAA',b300:'80C882',d950:'0F2417',d900:'163322',g900:'181D27',g700:'414651',g600:'535862',g500:'717680',g400:'A4A7AE',g300:'D5D7DA',g200:'E9EAEB',g100:'F5F5F5',g50:'FAFAFA',w:'FFFFFF',warn:'F79009',w50:'FFFAEB',w200:'FEDF89',w700:'B54708',s50:'ECFDF3',s200:'ABEFC6',s700:'067647',e50:'FEF3F2',e200:'FECDCA',e700:'B42318',bl50:'EEF0FA',bl200:'D6DBF2',bl700:'4A5AA8'};
const hx=h=>{h=(K[h]||h).replace('#','');return{r:parseInt(h.slice(0,2),16)/255,g:parseInt(h.slice(2,4),16)/255,b:parseInt(h.slice(4,6),16)/255}};
const P=(h,o=1)=>({type:'SOLID',color:hx(h),opacity:o});
const FW=new Set(),FH=new Set(),GR=new Set();
const SH1={type:'DROP_SHADOW',color:{r:.04,g:.05,b:.07,a:.05},offset:{x:0,y:1},radius:2,spread:0,visible:true,blendMode:'NORMAL'};
function A(dir,o={},kids=[]){const f=figma.createFrame();f.layoutMode=dir==='h'?'HORIZONTAL':'VERTICAL';f.primaryAxisSizingMode='AUTO';f.counterAxisSizingMode='AUTO';f.clipsContent=false;f.name=o.n||(dir==='h'?'Row':'Stack');
 f.fills=o.bg?[P(o.bg,o.bo??1)]:[];f.itemSpacing=o.gap||0;let p=o.p||0;if(!Array.isArray(p))p=[p,p,p,p];else if(p.length===2)p=[p[0],p[1],p[0],p[1]];
 [f.paddingTop,f.paddingRight,f.paddingBottom,f.paddingLeft]=p;if(o.r!=null)f.cornerRadius=o.r;
 if(o.st){f.strokes=[P(o.st,o.so??1)];f.strokeAlign='INSIDE';if(o.sides){const [a,b,c,d]=o.sides;f.strokeTopWeight=a;f.strokeRightWeight=b;f.strokeBottomWeight=c;f.strokeLeftWeight=d;}else f.strokeWeight=o.sw||1;if(o.dash)f.dashPattern=[4,4];}
 if(o.ai)f.counterAxisAlignItems=o.ai;if(o.jc)f.primaryAxisAlignItems=o.jc;if(o.wrap){f.layoutWrap='WRAP';f.counterAxisSpacing=o.gap||0;}
 if(o.sh)f.effects=o.sh===1?[SH1]:o.sh;if(o.clip)f.clipsContent=true;
 for(const k of kids){if(!k)continue;f.appendChild(k);if(FW.has(k.id)){k.layoutSizingHorizontal='FILL';if(k.type==='TEXT')k.textAutoResize='HEIGHT';}if(FH.has(k.id))k.layoutSizingVertical='FILL';if(GR.has(k.id))k.layoutGrow=1;}
 if(o.w){f.resize(o.w,Math.max(1,f.height));f.layoutSizingHorizontal='FIXED';f.layoutSizingVertical='HUG';}
 if(o.h){f.resize(Math.max(1,f.width),o.h);f.layoutSizingVertical='FIXED';}
 if(o.fw)FW.add(f.id);if(o.fh)FH.add(f.id);if(o.grow)GR.add(f.id);return f;}
function T(s,o={}){const t=figma.createText();t.fontName={family:'Inter',style:WT[o.w||400]};t.characters=o.up?s.toUpperCase():s;t.fontSize=o.s||16;t.fills=[P(o.c||'g900',o.o??1)];
 t.lineHeight=o.lh?{unit:'PIXELS',value:o.lh}:{unit:'AUTO'};if(o.ls)t.letterSpacing={unit:'PIXELS',value:o.ls};if(o.al)t.textAlignHorizontal=o.al;t.name=o.n||s.slice(0,30);
 if(o.wd){t.textAutoResize='HEIGHT';t.resize(o.wd,t.height);}if(o.fw)FW.add(t.id);if(o.grow)GR.add(t.id);
 if(o.rich)for(const [a,b,w,c] of o.rich){t.setRangeFontName(a,b,{family:'Inter',style:WT[w]});if(c)t.setRangeFills(a,b,[P(c)]);}return t;}
const IP={search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',pulse:'<path d="M22 12h-4l-3 8L9 4l-3 8H2"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',filter:'<path d="M3 5h18M6 12h12M10 19h4"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',news:'<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8z"/>',chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',thumb:'<path d="M7 10v12M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 7A2 2 0 0 1 17.5 21H7V10l4-8a3 3 0 0 1 4 3.9z"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>'};
function I(n,c='g600',z=20){const v=figma.createNodeFromSvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="#${K[c]||c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IP[n]}</svg>`);v.name='Icon / '+n;return v;}
function eqH(row){const m=Math.max(...row.children.map(c=>c.height));for(const c of row.children){const fw=c.layoutSizingHorizontal;c.resize(c.width,m);if(fw==='FILL')c.layoutSizingHorizontal='FILL';c.layoutSizingVertical='FIXED';}}
// DIRA PRO parts
const Btn=(label,kind='primary',o={})=>{const sm=o.sm;const m={primary:['brand','w','brand'],secondary:['w','b700','b300'],ghost:[null,'w','w'],link:[null,'b600',null]}[kind];
 const b=A('h',{n:'Button / '+kind+(sm?' / sm':''),bg:m[0],r:8,st:m[2],so:kind==='ghost'?.3:1,p:kind==='link'?0:[sm?8:12,sm?14:20],gap:8,ai:'CENTER',sh:kind==='link'||kind==='ghost'?null:1},[T(label,{s:sm?14:16,w:600,c:m[1]}),o.icon?I(o.icon,m[1]):null]);return b;};
const Badge=(label,tone,dot)=>{const m={home:['bl50','bl700','bl200'],ent:['s50','s700','s200'],dom:['w50','w700','w200'],cp:['e50','e700','e200'],brand:['b50','b700','b100'],onw:['w','w','w']}[tone];
 const b=A('h',{n:'Badge / '+tone,bg:m[0],bo:tone==='onw'?.18:1,st:m[2],so:tone==='onw'?.35:1,r:999,p:[2,10],gap:6,ai:'CENTER'},[dot?(()=>{const e=figma.createEllipse();e.resize(6,6);e.fills=[P(m[1])];e.name='Dot';return e;})():null,T(label,{s:12,w:600,c:m[1],lh:18})]);return b;};
const Eyebrow=(s,c='brand')=>T(s,{s:13,w:700,c,ls:3.1,up:1,lh:18,n:'Eyebrow'});
const Section=(name,bg,kids,o={})=>A('v',{n:name,bg,p:[o.py??96,112,o.py??96,112],gap:o.gap??40,fw:1},kids);
Object.assign(IP,{"alert": "<path d=\"M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01\"/>", "ext": "<path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3\"/>", "plus": "<path d=\"M12 5v14M5 12h14\"/>", "check": "<path d=\"M20 6 9 17l-5-5\"/>", "x": "<path d=\"M18 6 6 18M6 6l12 12\"/>", "phone": "<path d=\"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", "upload": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12\"/>", "pin": "<path d=\"M12 17v5M9 3h6l-1 7 4 3v2H6v-2l4-3z\"/>", "chev-r": "<path d=\"m9 18 6-6-6-6\"/>", "chev-l": "<path d=\"m15 18-6-6 6-6\"/>", "wifi": "<path d=\"M5 12.6a10 10 0 0 1 14 0M1.4 9a15 15 0 0 1 21.2 0M8.5 16.4a5 5 0 0 1 7 0M12 20h.01\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18\"/>", "server": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"7\" rx=\"2\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"7\" rx=\"2\"/><path d=\"M7 6.5h.01M7 17.5h.01\"/>", "chart": "<path d=\"M3 3v18h18M8 17V11M13 17V7M18 17v-4\"/>", "home": "<path d=\"m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z\"/>", "building": "<rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"1\"/><path d=\"M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01\"/>", "copy": "<rect x=\"9\" y=\"9\" width=\"13\" height=\"13\" rx=\"2\"/><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"/>"});
IP['chev-d']='<path d="m6 9 6 6 6-6"/>';
// shared helpers for inner pages (after prelude + iconsx)
const NAVS=['Home','Products','Find a solution','Incidents','System links','TL schedule','Documents','Feedback'];
let PG=figma.root.children.find(p=>p.name==='Inner pages · Desktop');
if(!PG){figma.notify('Page "Inner pages · Desktop" not found. Ask Claude to set it up first.',{error:true});figma.closePlugin();return;}
await figma.setCurrentPageAsync(PG);
const CT=PG.findOne(n=>n.type==='COMPONENT'&&n.name==='Site top'),CF=PG.findOne(n=>n.type==='COMPONENT'&&n.name==='Site footer'),CB=PG.findOne(n=>n.type==='COMPONENT'&&n.name==='Ask Data Kona button');
function setActive(inst,label){for(const it of inst.findAll(n=>n.name.startsWith('Nav item / '))){const on=it.name==='Nav item / '+label;const [t,u]=it.children;t.fills=[P(on?'b600':'g700')];u.fills=on?[P('brand')]:[];}}
function Page(name,label,x){const f=figma.createFrame();f.layoutMode='VERTICAL';f.clipsContent=true;f.name='Data Kona · '+name+' · Desktop 1440';f.fills=[P('w')];f.resize(1440,100);f.primaryAxisSizingMode='AUTO';f.counterAxisSizingMode='FIXED';f.x=x;f.y=0;PG.appendChild(f);
 const t=CT.createInstance();f.appendChild(t);t.layoutSizingHorizontal='FILL';setActive(t,label);return f;}
function finish(f){const ft=CF.createInstance();f.appendChild(ft);ft.layoutSizingHorizontal='FILL';const b=CB.createInstance();f.appendChild(b);b.layoutPositioning='ABSOLUTE';b.x=1440-24-b.width;b.y=760;}
const add=(f,s)=>{f.appendChild(s);s.layoutSizingHorizontal='FILL';return s;};
// Page hero (dark band) with crumbs, eyebrow, title, lead and a right column
function Hero(crumb,eyebrow,title,lead,right,note){
 const left=A('v',{n:'Copy',gap:12,grow:1},[Eyebrow(eyebrow),T(title,{s:44,w:700,c:'w',lh:52,ls:-0.9,wd:700,n:'Title'}),T(lead,{s:18,lh:28,c:'w',o:.75,wd:640,n:'Lead'})]);
 return A('v',{n:'Page hero',bg:'d950',p:[48,112,56,112],gap:28,fw:1},[
  A('h',{n:'Breadcrumbs',gap:8,ai:'CENTER'},[T('Home',{s:14,c:'w',o:.6}),I('chev-r','w',16),T(crumb,{s:14,w:600,c:'w'})]),
  A('h',{n:'Grid',gap:48,ai:'MAX',fw:1},[left,right]),
  note?T(note,{s:13,c:'w',o:.55,n:'Sample note'}):null]);}
function Stats(arr){return A('h',{n:'Hero stats',gap:12,w:488},arr.map(([b,s,acc],i)=>A('v',{n:'Hero stat',bg:acc?'brand':'d900',r:12,p:20,gap:2,grow:1,st:acc?null:'w',so:.06},[T(b,{s:36,w:700,c:'w',lh:44,ls:-.7}),T(s,{s:13,lh:18,c:'w',o:.75,wd:110,fw:1})])));}
const Body=(kids,o={})=>A(o.dir||'v',{n:'Page body',p:[48,112,96,112],gap:o.gap??32,fw:1,ai:o.ai},kids);
const Card=(kids,o={})=>A(o.dir||'v',Object.assign({n:'Card',bg:'w',r:12,st:'g200',sh:1,clip:1,gap:0},o),kids);
const Field=(ph,w,o={})=>A('h',{n:'Input',bg:'w',r:8,st:'g300',sh:1,p:[0,14],gap:8,ai:'CENTER',h:o.h||44,w,fw:o.fw,grow:o.grow},[o.noIcon?null:I('search','g500'),T(ph,{s:o.s||16,c:'g500'})]);
const Select=(t,w,o={})=>A('h',{n:'Select',bg:'w',r:8,st:'g300',sh:1,p:[0,12,0,14],gap:8,ai:'CENTER',h:o.h||44,w,fw:o.fw},[T(t,{s:o.s||15,c:o.c||'g700',grow:1}),I('chev-d','g500')]);
const Pill=(t,on)=>A('h',{n:'Pill'+(on?' / on':''),bg:on?'d950':'w',st:on?'d950':'g300',r:999,p:[8,14],ai:'CENTER'},[T(t,{s:14,w:600,c:on?'w':'g700'})]);
const Seg=(arr,on=0)=>A('h',{n:'Segmented',bg:'g50',st:'g200',r:8,p:4,gap:4},arr.map((t,i)=>A('h',{n:'Tab',bg:i===on?'w':null,r:6,p:[6,12],sh:i===on?1:null},[T(t,{s:14,w:600,c:i===on?'g700':'g500'})])));
const Feat=(ic,z=40)=>{const f=A('h',{n:'Feature icon',bg:'w',st:'g200',r:8,jc:'CENTER',ai:'CENTER',sh:1},[I(ic,'b600')]);f.resize(z,z);f.layoutSizingHorizontal='FIXED';f.layoutSizingVertical='FIXED';return f;};
const Status=(t,k)=>{const m={inv:['w50','w700','w200'],mon:['bl50','bl700','bl200'],fix:['s50','s700','s200'],ok:['g50','g700','g200']}[k];const e=figma.createEllipse();e.resize(6,6);e.fills=[P(m[1])];return A('h',{n:'Status / '+k,bg:m[0],st:m[2],r:999,p:[2,8],gap:6,ai:'CENTER'},[e,T(t,{s:12,w:600,c:m[1],lh:18})]);};
const Av=(s,z=28,bg='b50',c='b700')=>{const a=A('h',{n:'Avatar',bg,r:999,st:'g900',so:.08,jc:'CENTER',ai:'CENTER'},[T(s,{s:Math.round(z*.4),w:600,c})]);a.resize(z,z);a.layoutSizingHorizontal='FIXED';a.layoutSizingVertical='FIXED';return a;};
const SideTitle=s=>T(s,{s:12,w:700,c:'g500',ls:1.9,up:1});
const SideCard=(h,p,btn)=>A('v',{n:'Side card',bg:'b25',st:'g200',r:12,p:20,gap:6,fw:1},[T(h,{s:16,w:700}),T(p,{s:14,lh:20,c:'g600',fw:1}),A('h',{n:'Gap',h:8}),Btn(btn,'secondary',{sm:1,icon:'arrow'})]);
const SideList=(items)=>A('v',{n:'Side list',gap:2,fw:1},items.map(([t,n],i)=>A('h',{n:'Item',bg:i===0?'b50':null,r:8,p:[8,12],ai:'CENTER',fw:1},[T(t,{s:15,w:600,c:i===0?'b700':'g700',grow:1}),A('h',{n:'Count',bg:i===0?'w':'g100',r:999,p:[0,8]},[T(String(n),{s:12,w:600,c:i===0?'b700':'g500'})])])));
const TH=(cols)=>A('h',{n:'Table head',bg:'g50',st:'g200',sides:[0,0,1,0],fw:1},cols.map(([t,w])=>A('h',{n:'Th',p:[12,24],w},[T(t,{s:12,w:600,c:'g600'})])));
const TR=(cells,last)=>A('h',{n:'Row',st:last?null:'g200',sides:[0,0,1,0],ai:'CENTER',fw:1},cells.map(([node,w])=>A('h',{n:'Td',p:[16,24],w,ai:'CENTER'},[typeof node==='string'?T(node,{s:14,lh:20,c:'g600',wd:w-48}):node])));
const Stack2=(a,b,o={})=>A('v',{n:'Text pair',gap:2,fw:o.fw,grow:o.grow},[T(a,{s:o.s||14,w:o.w||600,c:'g900',lh:20}),T(b,{s:o.s2||12,c:'g500',lh:18})]);
