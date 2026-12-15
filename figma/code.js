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
// ---------- remove earlier builds so the plugin can be re-run ----------
for(const n of PG.children.filter(n=>n.type==='FRAME'&&/^Data Kona · .* · (Desktop 1440|Drawer open)$/.test(n.name)))n.remove();
const W=1216,SIDE=260,MAIN=W-SIDE-32;
const row=(kids,o={})=>A('h',Object.assign({n:'Row',gap:20,fw:1},o),kids);
const rowsOf=(arr,n)=>{const r=[];for(let i=0;i<arr.length;i+=n)r.push(arr.slice(i,i+n));return r;};
const Toggle=(on,label)=>{const k=figma.createEllipse();k.resize(18,18);k.fills=[P('w')];k.effects=[SH1];k.name='Knob';
 const tr=A('h',{n:'Track',bg:on?'brand':'g200',r:999,p:2,jc:on?'MAX':'MIN',w:40},[k]);return A('h',{n:'Toggle',gap:12,ai:'CENTER'},[tr,label]);};
const H2=s=>T(s,{s:20,w:700,lh:28});
const Callout=(kind,title,body,w)=>{const m={warn:['w50','w200','w700','alert'],ok:['s50','s200','s700','check'],info:['b25','b100','b700','chat']}[kind];
 return A('h',{n:'Callout / '+kind,bg:m[0],st:m[1],r:12,p:16,gap:12,fw:w?0:1,w},[I(m[3],m[2]),A('v',{n:'Text',gap:2,grow:1},[T(title,{s:15,w:600,c:m[2],fw:1}),T(body,{s:15,lh:22,c:m[2],fw:1})])]);};
let X=0;const next=()=>{const x=X;X+=1600;return x;};

// ================= Products =================
{const f=Page('Products','Products',next());
 add(f,Hero('Products','Product knowledge hub','Every data product, from the home to the enterprise','Find a product, check who it’s for, how it’s set up and what usually goes wrong, before you put the customer on hold.',Stats([['7','products documented'],['3','Home products'],['4','with an open incident',1]])));
 const PR=[['home','Home Fibre (FTTH)','Fibre to the home for households in covered estates: installation, router set-up and activation.',1,'home','Home'],['wifi','4G for Home','Plug-and-play 4G router bundles and data plans for homes without fibre.',0,'home','Home'],['wifi','5G for Home','5G home internet for covered areas: coverage checks, devices and plans.',0,'home','Home'],['building','Fibre to the Business (FTTB)','Dedicated and shared business fibre with service levels, delivered over IPRAN.',1,'ent','Enterprise'],['building','5G for Business','5G connectivity for offices, branches and pop-up sites.',0,'ent','Enterprise'],['globe','Domains & Website Hosting','Domain registration, DNS and hosting plans for business websites.',1,'dom','Domain'],['server','cPanel','Hosting control panel: logins, email accounts and backups.',1,'cp','cPanel']];
 const tile=(p,i)=>A('v',{n:'Product tile',bg:'w',r:16,st:i===0?'brand':'g200',sw:i===0?2:1,p:24,gap:8,w:392,sh:i===0?[{type:'DROP_SHADOW',color:{r:.81,g:.92,b:.81,a:1},offset:{x:0,y:0},radius:0,spread:3,visible:true,blendMode:'NORMAL'}]:1},[
  A('h',{n:'Top',jc:'SPACE_BETWEEN',ai:'CENTER',fw:1},[Feat(p[0]),p[3]?Badge('Open incident','dom',1):Badge(p[5],p[4])]),
  T(p[1],{s:20,w:700,lh:28,fw:1}),T(p[2],{s:15,lh:22,c:'g600',fw:1}),
  A('h',{n:'Foot',jc:'SPACE_BETWEEN',ai:'CENTER',p:[14,0,0,0],st:'g200',sides:[1,0,0,0],fw:1},[T('View details',{s:14,w:600,c:'b700'}),I('arrow','b700')])]);
 const tiles=PR.map(tile);
 const grid=A('v',{n:'Product grid',gap:20,fw:1},rowsOf(tiles,3).map(r=>{const rr=row(r);eqH(rr);return rr;}));
 const toolbar=row([Field('Search products, e.g. fibre, 5G, hosting',null,{grow:1}),A('h',{n:'Segment pills',gap:8},[Pill('All',1),Pill('Home'),Pill('Enterprise')]),Toggle(false,T('Only with open incidents',{s:14,w:600,c:'g700'}))],{gap:12,ai:'CENTER'});
 const fact=(a,b)=>A('v',{n:'Fact',bg:'g50',r:8,p:16,gap:4,grow:1},[T(a,{s:12,w:600,c:'g500',ls:1,up:1}),T(b,{s:16,w:600})]);
 const step=(i,a,b)=>A('h',{n:'Step',gap:14,fw:1},[(()=>{const c=A('h',{n:'Number',bg:'b50',r:999,jc:'CENTER',ai:'CENTER'},[T(String(i),{s:14,w:700,c:'b700'})]);c.resize(32,32);c.layoutSizingHorizontal='FIXED';c.layoutSizingVertical='FIXED';return c;})(),A('v',{n:'Text',gap:2,grow:1},[T(a,{s:16,w:600,fw:1}),T(b,{s:15,lh:22,c:'g600',fw:1})])]);
 const tabs=A('h',{n:'Tabs',gap:24,st:'g200',sides:[0,0,1,0],p:[0,28],fw:1},['Overview','Set-up','Known issues'].map((t,i)=>A('v',{n:'Tab',p:[12,2,10,2],st:i===1?'brand':null,sides:[0,0,2,0]},[T(t,{s:15,w:600,c:i===1?'b700':'g500'})])));
 const detail=Card([
  A('h',{n:'Detail head',p:[28,28,0,28],jc:'SPACE_BETWEEN',fw:1},[A('v',{n:'Title',gap:8,w:700},[Badge('Home','home'),T('Home Fibre (FTTH)',{s:28,w:700,lh:36}),T('Fibre to the home for households in covered estates: installation, router set-up and activation.',{s:16,lh:24,c:'g600',fw:1})]),A('h',{n:'Actions',gap:8},[Btn('Manual','secondary',{sm:1}),Btn('Troubleshoot','primary',{sm:1,icon:'arrow'})])]),
  A('h',{n:'Gap',h:20}),tabs,
  A('v',{n:'Detail body',p:28,gap:20,fw:1},[row([fact('Who it’s for','Households in fibre-ready estates'),fact('Set-up','Technician installation'),fact('We support','Router, ONT and line')],{gap:12}),
   step(1,'Check coverage','Confirm the address is in a fibre-ready estate before booking.'),step(2,'Book installation','Schedule the technician visit and share the order number with the customer.'),step(3,'Activate','Once the ONT shows a steady PON light, activate the account and test browsing.'),step(4,'Hand over','Share the Wi-Fi name and password and explain how to reach support.')])],{n:'Product detail',fw:1});
 for(const r of detail.findAll(n=>n.name==='Row'))for(const c of r.children)c.layoutGrow=1;
 add(f,Body([toolbar,grid,detail]));finish(f);}

// ================= Find a solution =================
{const f=Page('Find a solution','Find a solution',next());
 add(f,Hero('Find a solution','Guided troubleshooting','Fix it on the first call, in three steps','Pick the product, pick what the customer is seeing, then work through the checks in order. If nothing works, we tell you exactly where to escalate.',Stats([['7','products covered'],['18','common symptoms'],['3','steps to a fix',1]])));
 const pop=[['Home Fibre: no internet','Red LOS light, router restarts'],['4G for Home: no internet','Bundle and SIM checks'],['cPanel: can’t log in','Owner checks and reset link'],['Website not loading','DNS and expiry checks'],['5G for Home: slow speeds','Placement and peak times']];
 const side=A('v',{n:'Side',gap:24,w:SIDE},[A('v',{n:'Popular fixes',gap:0,fw:1},[SideTitle('Popular fixes'),A('h',{n:'Gap',h:8}),...pop.map((p,i)=>A('v',{n:'Fix link',p:[12,0],gap:2,st:i<4?'g200':null,sides:[0,0,1,0],fw:1},[T(p[0],{s:15,w:600,fw:1}),T(p[1],{s:13,c:'g500',fw:1})]))]),SideCard('Is it an incident?','If several customers report the same thing, check open incidents before troubleshooting one by one.','Open incidents')]);
 const ws=(n,t,s,state)=>{const c=A('h',{n:'Circle',bg:state==='done'?'brand':null,st:state==='done'?'brand':state==='active'?'brand':'g300',sw:2,r:999,jc:'CENTER',ai:'CENTER'},[state==='done'?I('check','w',14):T(String(n),{s:13,w:600,c:state==='active'?'b700':'g500'})]);c.resize(28,28);c.layoutSizingHorizontal='FIXED';c.layoutSizingVertical='FIXED';
  return A('h',{n:'Wizard step / '+(state||'todo'),bg:state==='active'?'b25':null,p:[18,24],gap:12,ai:'CENTER',grow:1,st:n>1?'g200':null,sides:[0,0,0,n>1?1:0]},[c,A('v',{n:'Text',gap:0},[T(t,{s:14,w:600,c:state==='active'?'b700':'g500'}),T(s,{s:12,c:'g500'})])]);};
 const checks=['Check for an open incident on this product or area.','Confirm the account is active and the bundle or bill is up to date.','Ask the customer to restart the router and wait two minutes.','Check the router lights against the product manual.','Run the line or SIM test in the support tool.'];
 const cb=on=>{const b=A('h',{n:'Checkbox',bg:on?'brand':'w',st:on?'brand':'g300',r:4,jc:'CENTER',ai:'CENTER'},[on?I('check','w',14):null]);b.resize(20,20);b.layoutSizingHorizontal='FIXED';b.layoutSizingVertical='FIXED';return b;};
 const wiz=Card([
  A('h',{n:'Wizard steps',st:'g200',sides:[0,0,1,0],fw:1},[ws(1,'Product','Home Fibre (FTTH)','done'),ws(2,'Symptom','No internet at all','done'),ws(3,'Fix','Checks, then escalate','active')]),
  A('v',{n:'Wizard body',p:28,gap:10,fw:1},[T('No internet at all',{s:22,w:700,lh:30}),T('Home Fibre (FTTH) · tick each check as you go',{s:16,c:'g600'}),A('h',{n:'Gap',h:10}),
   ...checks.map((c,i)=>A('h',{n:'Check',bg:i<3?'b25':'w',st:i<3?'b200':'g200',r:12,p:[14,16],gap:12,fw:1},[cb(i<3),A('v',{n:'Text',gap:2,grow:1},[T('Check '+(i+1),{s:16,w:600}),T(c,{s:16,c:'g600',fw:1})])])),
   A('h',{n:'Gap',h:10}),Callout('warn','Escalate this case','Log a fault with the test results and the router light status. Check the TL on shift if the customer is waiting.')]),
  A('h',{n:'Wizard foot',bg:'g50',st:'g200',sides:[1,0,0,0],p:[20,28],jc:'SPACE_BETWEEN',ai:'CENTER',fw:1},[Btn('Change symptom','secondary',{sm:1}),A('h',{n:'Answer',gap:8,ai:'CENTER'},[T('Did this solve it?',{s:14,w:600,c:'g700'}),Btn('No, escalate','secondary',{sm:1}),Btn('Yes, solved','primary',{sm:1})])])],{n:'Wizard',w:MAIN});
 add(f,Body([side,wiz],{dir:'h',ai:'MIN'}));finish(f);}

// ================= Incidents =================
{const f=Page('Incidents','Incidents',next());
 add(f,Hero('Incidents','Service status','Know what’s broken before the customer tells you','Open incidents across Home, Enterprise, Domain and cPanel products, with the latest update you can share on the call.',Stats([['4','open incidents',1],['2','investigating'],['6','resolved this month']]),'Statuses, owners and timelines on this page are sample values for the design.'));
 const H={Home:'..........d.......o......ddd..',Enterprise:'.......o.............ddd...ddd',Domain:'...........d........dd......dd',cPanel:'..........d.........d.......oo'};
 const svc=k=>A('v',{n:'Service card',bg:'w',st:'g200',r:12,p:20,gap:10,w:289,sh:1},[A('h',{n:'Top',jc:'SPACE_BETWEEN',ai:'CENTER',fw:1},[T(k,{s:16,w:700}),Status('1 open','inv')]),
  A('h',{n:'Bars',gap:3,h:28,fw:1},H[k].split('').map(c=>{const r=figma.createRectangle();r.name='Day';r.resize(5,28);r.cornerRadius=2;r.fills=[P(c==='o'?'D92D20':c==='d'?'warn':'b300')];return r;})),T('30 days ago · today',{s:12,c:'g500'})]);
 const strip=row(Object.keys(H).map(svc),{gap:20});for(const c of strip.children)for(const b of c.findAll(n=>n.name==='Day')){b.layoutGrow=1;}
 const cols=[['Incident',220],['Category',170],['Description',340],['Owner',200],['Status',170],['Updated',116]];
 const BC={Home:'home',Enterprise:'ent',Domain:'dom',cPanel:'cp'};
 const I4=[['INC001212121','Home','Home Fibre activation delays','George Kimunya','GK','Investigating','inv'],['INC00909090','Enterprise','IPRAN','','','Monitoring','mon'],['INC00909091','Domain','','','','Investigating','inv'],['INC004545454','cPanel','','','','Fix in progress','fix']];
 const tbl=Card([
  A('h',{n:'Card head',p:[20,24],gap:16,ai:'CENTER',st:'g200',sides:[0,0,1,0],fw:1},[A('h',{n:'Title',gap:8,ai:'CENTER',grow:1},[T('All incidents',{s:18,w:600}),Badge('4','brand')]),Seg(['Open','Resolved','All']),Field('Search incidents',200,{h:36,s:14}),Select('All categories',160,{h:36,s:14}),Btn('Report an incident','primary',{sm:1})]),
  TH(cols),
  ...I4.map((x,i)=>TR([[Stack2(x[0],'Opened 15 Sep'),220],[Badge(x[1],BC[x[1]]),170],[x[2]?T(x[2],{s:14,c:'g600'}):T('No description yet',{s:14,c:'g400'}),340],[x[3]?A('h',{n:'Who',gap:10,ai:'CENTER'},[Av(x[4]),T(x[3],{s:14,w:500})]):T('Unassigned',{s:14,c:'g400'}),200],[Status(x[5],x[6]),170],['9 Oct',116]],i===3)),
  A('h',{n:'Card foot',p:[12,24],jc:'SPACE_BETWEEN',ai:'CENTER',st:'g200',sides:[1,0,0,0],fw:1},[T('Showing 4 of 10 · Click a row for the timeline',{s:14,c:'g600'}),Btn('Export to Excel','secondary',{sm:1})])],{n:'Incident table',fw:1});
 add(f,Body([A('h',{n:'Section title',jc:'SPACE_BETWEEN',ai:'CENTER',fw:1},[H2('Service health, last 30 days'),T('Updated 9 Oct, 10:40',{s:14,c:'g400'})]),strip,tbl]));finish(f);
 // Drawer state
 const d=figma.createFrame();d.name='Data Kona · Incidents · Drawer open';d.layoutMode='VERTICAL';d.primaryAxisSizingMode='AUTO';d.counterAxisSizingMode='FIXED';d.resize(520,100);d.fills=[P('w')];d.effects=[{type:'DROP_SHADOW',color:{r:.04,g:.05,b:.07,a:.18},offset:{x:-12,y:0},radius:32,spread:0,visible:true,blendMode:'NORMAL'}];PG.appendChild(d);d.x=f.x+1440+60;d.y=0;
 const kv=(a,b)=>A('v',{n:'Key value',gap:4,grow:1},[T(a,{s:12,w:600,c:'g500'}),typeof b==='string'?T(b,{s:15,w:600}):b]);
 const tl=(a,b,c,last)=>A('h',{n:'Timeline item',gap:12,fw:1},[A('v',{n:'Rail',ai:'CENTER',gap:4,w:20,fh:1},[(()=>{const e=figma.createEllipse();e.resize(12,12);e.fills=[P('brand')];e.strokes=[P('b50')];e.strokeWeight=4;e.strokeAlign='OUTSIDE';return e;})(),last?null:(()=>{const r=figma.createRectangle();r.resize(2,40);r.fills=[P('g200')];r.name='Line';return r;})()]),A('v',{n:'Text',gap:2,grow:1},[T(a,{s:15,w:600}),T(b,{s:14,c:'g600',fw:1}),T(c,{s:12,c:'g500'})])]);
 [A('h',{n:'Drawer head',p:24,jc:'SPACE_BETWEEN',st:'g200',sides:[0,0,1,0],fw:1},[A('v',{n:'Title',gap:6},[Badge('Home','home'),T('Home Fibre activation delays',{s:20,w:700,lh:28}),T('INC001212121',{s:14,c:'g500'})]),I('x','g500')]),
  A('v',{n:'Drawer body',p:24,gap:20,fw:1},[row([kv('Status',Status('Investigating','inv')),kv('Owner','George Kimunya')],{gap:16}),row([kv('Opened','15 Sep'),kv('Area','Nairobi estates')],{gap:16}),
   Callout('info','What to tell the customer','We are aware of delays activating new Home Fibre lines and our team is working on it. We will update you as soon as your line is active.'),
   A('v',{n:'Impact',gap:4,fw:1},[T('Impact',{s:16,w:700}),T('New fibre customers wait longer than usual for activation.',{s:16,c:'g600',fw:1})]),
   T('Timeline',{s:16,w:700}),tl('Investigating','Latest update from the owning team.','9 Oct'),tl('Escalated','Assigned to the owning team.','15 Sep'),tl('Reported','Logged by Vivian Murigi after several customer calls.','15 Sep',1)]),
  A('h',{n:'Drawer foot',p:[16,24],gap:12,jc:'MAX',st:'g200',sides:[1,0,0,0],fw:1},[Btn('Copy customer update','secondary',{sm:1,icon:'copy'}),Btn('Troubleshoot','primary',{sm:1,icon:'arrow'})])].forEach(s=>{d.appendChild(s);s.layoutSizingHorizontal='FILL';});
}

// ================= System links =================
{const f=Page('System links','System links',next());
 const pinned=A('v',{n:'Pinned tools',gap:12,w:488},[Eyebrow('Your pinned tools'),A('h',{n:'Pinned row',gap:12,wrap:1,fw:1},[['users','Customer 360'],['box','Coverage checker'],['book','Knowledge base']].map(([i,t])=>A('h',{n:'Pinned link',bg:'d900',st:'w',so:.08,r:8,p:[10,14],gap:8,ai:'CENTER'},[I(i,'w'),T(t,{s:14,w:600,c:'w'})])))]);
 add(f,Hero('System links','Tools directory','Every system you need, one click away','Search the tools you use on a call, pin the ones you open every day, and they’ll wait for you here.',pinned,'System names and addresses are placeholders. Replace them with the real tool list before go-live.'));
 const G=[['Customer & CRM','users',[['Customer 360','Customer profile, accounts and interaction history.','Daily use',1],['Case management','Log, update and track customer cases.','Daily use'],['Billing portal','Bills, payments and adjustments.','']]],['Provisioning & orders','box',[['Order tracker','Order status from booking to activation.','Daily use'],['Activation console','Activate lines, SIMs and routers.','Restricted'],['Coverage checker','Fibre, 4G and 5G coverage by address.','Daily use',1]]],['Network & monitoring','pulse',[['Network status','Live network alarms and planned maintenance.',''],['Line test tool','Run line and router diagnostics remotely.','Daily use'],['Outage map','Areas affected by open incidents.','']]],['Knowledge','book',[['Knowledge base','Product guides, scripts and policies.','Daily use',1],['Training portal','Courses and product certifications.',''],['Data Kona documents','Manuals and process documents on this site.','']]],['Reporting','chart',[['Performance dashboard','Team and personal KPIs.',''],['Quality scores','Call quality evaluations.',''],['Workforce planner','Shifts, breaks and leave.','']]]];
 const lc=(l,ic)=>{const pin=A('h',{n:'Pin'+(l[3]?' / on':''),bg:l[3]?'b50':null,r:8,jc:'CENTER',ai:'CENTER',w:32,h:32},[I('pin',l[3]?'b600':'g400',18)]);
  return A('h',{n:'Link card',bg:'w',st:'g200',r:12,p:20,gap:16,w:(MAIN-20)/2,sh:1},[Feat(ic,44),A('v',{n:'Text',gap:2,grow:1},[A('h',{n:'Name',gap:6,ai:'CENTER'},[T(l[0],{s:16,w:700}),I('ext','g400',16)]),T(l[1],{s:14,lh:20,c:'g600',fw:1}),l[2]?A('h',{n:'Meta',p:[8,0,0,0]},[Badge(l[2],l[2]==='Restricted'?'dom':'ent')]):null]),pin]);};
 const groups=G.map(g=>A('v',{n:'Link group / '+g[0],gap:16,fw:1},[A('h',{n:'Heading',gap:10,ai:'CENTER'},[Feat(g[1],36),H2(g[0])]),...rowsOf(g[2].map(l=>lc(l,g[1])),2).map(r=>{const rr=row(r);eqH(rr);return rr;})]));
 const main=A('v',{n:'Main',gap:40,w:MAIN},[row([Field('Search tools, e.g. CRM, coverage, reports',null,{grow:1}),T('15 tools',{s:14,c:'g500'})],{gap:12,ai:'CENTER'}),...groups]);
 const side=A('v',{n:'Side',gap:24,w:SIDE},[A('v',{n:'Categories',gap:8,fw:1},[SideTitle('Categories'),SideList([['All tools',15],['Customer & CRM',3],['Provisioning & orders',3],['Network & monitoring',3],['Knowledge',3],['Reporting',3]])]),SideCard('Link missing or broken?','Tell us and we’ll add or fix it within a working day.','Report a link')]);
 add(f,Body([side,main],{dir:'h',ai:'MIN'}));finish(f);}

// ================= TL schedule =================
{const f=Page('TL schedule','TL schedule',next());
 add(f,Hero('TL schedule','Team leader roster','Know who to call, any hour of the day','See the team leader on shift right now, who takes over next, and the full roster for the week.',Stats([['24/7','TL cover',1],['3','shifts a day'],['8','team leaders']]),'Names, shift times and numbers are sample values for the design.'));
 const person=(ini,name,role,onGreen)=>A('h',{n:'Person',gap:16,ai:'CENTER',fw:1},[Av(ini,56,onGreen?'w':'b50','b700'),A('v',{n:'Text',gap:0,grow:1},[T(name,{s:20,w:600,lh:28,c:onGreen?'w':'g900'}),T(role,{s:14,c:onGreen?'w':'g600',o:onGreen?.85:1,fw:1})])]);
 const wbtn=(ic,t)=>A('h',{n:'Button / white / sm',bg:'w',r:8,p:[8,14],gap:8,ai:'CENTER'},[I(ic,'b700'),T(t,{s:14,w:600,c:'b700'})]);
 const now=A('v',{n:'On shift now',bg:'brand',r:16,p:24,gap:16,w:452},[Eyebrow('On shift now · Day, 07:00–15:00','w'),person('GK','George Kimunya','Team leader, Home products',1),A('h',{n:'Actions',gap:8},[wbtn('phone','Call ext. 4021'),wbtn('chat','Message on Teams')])]);
 const nc=(eb,ini,name,role,extra)=>A('v',{n:'Shift card',bg:'w',st:'g200',r:16,p:24,gap:14,grow:1,sh:1},[Eyebrow(eb),person(ini,name,role),extra]);
 const onrow=row([now,nc('Also on shift','FN','Faith Njeri','Enterprise, Domain and cPanel',A('h',{n:'Link',gap:8,ai:'CENTER'},[I('phone','b600'),T('ext. 4035',{s:16,w:600,c:'b600'})])),nc('Next shift · Evening, 15:00','BK','Brian Kariuki','All products',A('h',{n:'Meta',gap:6,ai:'CENTER'},[I('clock','g400',16),T('Takes over in 4 h 20 min',{s:14,c:'g500'})]))],{gap:16});eqH(onrow);
 const T8={GK:'George',FN:'Faith',BK:'Brian',AO:'Amina',VM:'Vivian',DW:'Dennis',LC:'Lucy',PM:'Peter'};
 const R=[[['GK','FN'],['GK','FN'],['VM','AO'],['VM','AO'],['GK','DW'],['LC','PM'],['LC','PM']],[['BK','AO'],['BK','DW'],['LC','DW'],['LC','FN'],['BK','FN'],['GK','AO'],['VM','AO']],[['PM'],['PM'],['DW'],['DW'],['PM'],['BK'],['BK']]];
 const SH=[['Day','07:00–15:00'],['Evening','15:00–23:00'],['Night','23:00–07:00']];
 const DAYS=['Mon 14','Tue 15 · Today','Wed 16','Thu 17','Fri 18','Sat 19','Sun 20'],TD=1,DW=(W-150)/7;
 const slot=(k,live)=>A('h',{n:'Slot'+(live?' / now':''),bg:live?'brand':null,r:8,p:live?[6,8]:0,gap:8,ai:'CENTER',fw:1},[Av(k,28,live?'w':'b50'),T(T8[k],{s:14,w:500,c:live?'w':'g900'})]);
 const roster=Card([
  A('h',{n:'Card head',p:[20,24],gap:16,ai:'CENTER',st:'g200',sides:[0,0,1,0],fw:1},[T('Weekly roster',{s:18,w:600,grow:1}),A('h',{n:'Week nav',gap:16,ai:'CENTER'},[I('chev-l','g500'),T('14 Dec – 20 Dec · This week',{s:16,w:600}),I('chev-r','g500')]),A('h',{n:'Gap',grow:1}),Seg(['All','Home','Enterprise']),Btn('Export','secondary',{sm:1,icon:'download'})]),
  A('h',{n:'Roster head',bg:'g50',st:'g200',sides:[0,0,1,0],fw:1},[A('h',{n:'Th',p:12,w:150},[T('Shift',{s:12,w:600,c:'g600'})]),...DAYS.map((d,i)=>A('h',{n:'Th',p:12,w:DW,bg:i===TD?'b50':null},[T(d,{s:12,w:600,c:i===TD?'b700':'g600'})]))]),
  ...SH.map((s,si)=>{const r=A('h',{n:'Roster row / '+s[0],st:si<2?'g200':null,sides:[0,0,1,0],fw:1},[A('v',{n:'Shift',p:12,w:150},[T(s[0],{s:14,w:600,c:'g700'}),T(s[1],{s:12,c:'g500'})]),...R[si].map((ks,di)=>A('v',{n:'Cell',p:12,gap:8,w:DW,bg:di===TD?'b25':null},ks.map(k=>slot(k,di===TD&&si===0))))]);eqH(r);return r;})],{n:'Weekly roster',fw:1});
 const ladder=(eb,h,items)=>A('v',{n:'Card',bg:'w',st:'g200',r:12,p:24,gap:6,w:(W-20)/2,sh:1},[Eyebrow(eb),T(h,{s:20,w:700,lh:28}),...items.map(([a,b,c,d],i)=>A('h',{n:'Level',gap:12,ai:'CENTER',p:[14,0],st:i<items.length-1?'g200':null,sides:[0,0,1,0],fw:1},[(()=>{const l=A('h',{n:'Level icon',bg:'b50',r:999,jc:'CENTER',ai:'CENTER'},[a.length>2?I(a,'b700',18):T(a,{s:14,w:700,c:'b700'})]);l.resize(36,36);l.layoutSizingHorizontal='FIXED';l.layoutSizingVertical='FIXED';return l;})(),A('v',{n:'Text',gap:2,grow:1},[T(b,{s:15,w:600}),T(c,{s:14,c:'g600',fw:1})]),d])) ]);
 const two=row([ladder('Escalation ladder','If the customer can’t wait',[['1','Team leader on shift','First stop for any escalation',T('ext. 4021',{s:16,w:600,c:'b600'})],['2','Duty manager','When the TL is unreachable for 10 minutes',T('ext. 4000',{s:16,w:600,c:'b600'})],['3','Network operations','Suspected outage affecting many customers',T('Report',{s:16,w:600,c:'b600'})]]),
  ladder('Shift times','How the day is split',[['clock','Day','07:00 to 15:00, two team leaders',Badge('Now','ent')],['clock','Evening','15:00 to 23:00, two team leaders',null],['clock','Night','23:00 to 07:00, one team leader',null]])]);eqH(two);
 add(f,Body([onrow,roster,two]));finish(f);}

// ================= Documents =================
{const f=Page('Documents','Documents',next());
 add(f,Hero('Documents','Document library','Manuals, processes and scripts, always the latest version','One place for every product manual and process guide. If it’s here, it’s current.',Stats([['14','documents'],['5','categories'],['3','updated this week',1]]),'Document names, owners and dates are sample values for the design.'));
 const DI={pdf:['e50','e700','PDF'],docx:['bl50','bl700','DOC'],pptx:['w50','w700','PPT'],xlsx:['s50','s700','XLS']};
 const ico=t=>{const b=A('h',{n:'File icon / '+t,bg:DI[t][0],r:8,jc:'CENTER',ai:'CENTER'},[T(DI[t][2],{s:11,w:700,c:DI[t][1]})]);b.resize(40,40);b.layoutSizingHorizontal='FIXED';b.layoutSizingVertical='FIXED';return b;};
 const D=[['Home Fibre installation manual','pdf','Product manuals','Product team','12 Dec 2026','2.4 MB'],['Weekly incident report','xlsx','Reports','Data Kona','12 Dec 2026','95 KB'],['Fault logging process','docx','Processes','Data Kona','11 Dec 2026','420 KB'],['Incident escalation process','docx','Processes','Data Kona','9 Dec 2026','380 KB'],['First-contact resolution by product','xlsx','Reports','Data Kona','30 Nov 2026','140 KB'],['4G and 5G for Home router guide','pdf','Product manuals','Product team','28 Nov 2026','1.8 MB'],['New agent data products induction','pptx','Training','Training team','25 Nov 2026','8.6 MB'],['No internet call script','docx','Call scripts','Quality team','18 Nov 2026','210 KB'],['Monthly product performance','pptx','Reports','Product team','5 Nov 2026','4.4 MB'],['Fibre to the Business service levels','docx','Product manuals','Enterprise team','3 Nov 2026','640 KB']];
 const recent=row(D.slice(0,3).map(d=>A('h',{n:'Recent doc',bg:'w',st:'g200',r:12,p:16,gap:12,ai:'CENTER',w:(W-40)/3,sh:1},[ico(d[1]),A('v',{n:'Text',gap:2,grow:1},[T(d[0],{s:15,w:600,fw:1}),T('Updated '+d[4]+' · '+d[3],{s:13,c:'g500',fw:1})])])),{gap:20});
 const cols=[['Name',MAIN*.46],['Category',MAIN*.2],['Owner',MAIN*.18],['Updated',MAIN*.16]];
 const tbl=Card([TH(cols),...D.map((d,i)=>TR([[A('h',{n:'Doc title',gap:12,ai:'CENTER'},[ico(d[1]),Stack2(d[0],d[1].toUpperCase()+' · '+d[5],{s:14,s2:13})]),cols[0][1]],[d[2],cols[1][1]],[d[3],cols[2][1]],[d[4],cols[3][1]]],i===D.length-1)),
  A('h',{n:'Card foot',p:[12,24],jc:'SPACE_BETWEEN',ai:'CENTER',st:'g200',sides:[1,0,0,0],fw:1},[T('Showing 10 of 14',{s:14,c:'g600'}),T('Opens in SharePoint',{s:13,c:'g400'})])],{n:'Document table',fw:1});
 const main=A('v',{n:'Main',gap:20,w:MAIN},[row([Field('Search documents',null,{grow:1}),A('h',{n:'Type pills',gap:8},[Pill('All',1),Pill('PDF'),Pill('Word'),Pill('PowerPoint'),Pill('Excel')]),Select('Newest first',150)],{gap:12,ai:'CENTER'}),tbl]);
 const side=A('v',{n:'Side',gap:24,w:SIDE},[A('v',{n:'Categories',gap:8,fw:1},[SideTitle('Categories'),SideList([['All documents',14],['Product manuals',4],['Processes',3],['Call scripts',2],['Training',2],['Reports',3]])]),SideCard('Need a document?','Can’t find a manual or process? Request it and the owner will be notified.','Request a document')]);
 add(f,Body([A('v',{n:'Recently updated',gap:16,fw:1},[H2('Recently updated'),recent]),A('h',{n:'Library',gap:32,fw:1},[side,main])]));finish(f);}

// ================= Feedback =================
{const f=Page('Feedback','Feedback',next());
 add(f,Hero('Feedback','Help us improve','Tell us what’s missing, broken or could be better','Every message is read by the Data Kona team. Most get a reply within two working days.',Stats([['2 days','average reply time'],['38','ideas shipped this year'],['92%','closed with an answer',1]]),'Figures and recent feedback on this page are sample values for the design.'));
 const FW2=700;
 const radio=on=>{const e=A('h',{n:'Radio',bg:'w',st:on?'brand':'g300',r:999,jc:'CENTER',ai:'CENTER'},[on?(()=>{const d=figma.createEllipse();d.resize(8,8);d.fills=[P('brand')];return d;})():null]);e.resize(18,18);e.layoutSizingHorizontal='FIXED';e.layoutSizingVertical='FIXED';return e;};
 const type=(a,b,on)=>A('h',{n:'Type option'+(on?' / on':''),bg:on?'b25':'w',st:on?'brand':'g300',r:12,p:16,gap:12,w:(FW2-56-12)/2},[radio(on),A('v',{n:'Text',gap:2,grow:1},[T(a,{s:15,w:600}),T(b,{s:14,c:'g600',fw:1})])]);
 const lbl=(s,opt)=>T(s+(opt?' (optional)':''),{s:14,w:600,c:'g700',rich:opt?[[s.length,s.length+11,400,'g400']]:null});
 const input=(ph,o={})=>A('h',{n:o.n||'Input',bg:'w',st:'g300',r:8,p:o.ta?[12,14]:[0,14],ai:o.ta?'MIN':'CENTER',h:o.ta?140:44,sh:1,fw:1},[T(ph,{s:16,c:'g500',grow:1}),o.sel?I('chev-d','g500'):null]);
 const fld=(l,inp,hint,opt)=>A('v',{n:'Field',gap:6,fw:1,grow:1},[lbl(l,opt),inp,hint?T(hint,{s:14,c:'g500'}):null]);
 const types=[type('Report a problem','Something on Data Kona is wrong or not working',1),type('Suggest an idea','A feature or content that would help you'),type('Broken or missing link','A system link that doesn’t work'),type('Request a document','A manual or process you can’t find')];
 const tg=A('v',{n:'Type grid',gap:12,fw:1},rowsOf(types,2).map(r=>{const rr=row(r,{gap:12});eqH(rr);return rr;}));
 const form=Card([A('v',{n:'Form body',p:28,gap:24,fw:1},[A('v',{n:'Type',gap:6,fw:1},[lbl('What is it about?'),tg]),
   row([fld('Product',input('Choose a product',{sel:1,n:'Select'})),fld('Page or link',input('e.g. System links › Coverage checker'),null,1)],{gap:16}),
   fld('Short title',input('e.g. The cPanel manual link opens an old version')),fld('Tell us more',input('What happened, what you expected, and how it affects your calls',{ta:1,n:'Textarea'}),'At least 20 characters · 0/500'),
   A('v',{n:'Upload',gap:6,fw:1},[lbl('Screenshot',1),A('v',{n:'Drop zone',st:'g300',dash:1,r:12,p:24,gap:10,ai:'CENTER',fw:1},[Feat('upload'),T('Click to upload or drag and drop',{s:14,c:'g600',rich:[[0,15,600,'b700']]}),T('PNG, JPG or PDF, up to 5 MB',{s:14,c:'g600'})])]),
   Toggle(false,A('v',{n:'Text',gap:0},[T('Send anonymously',{s:15,w:600}),T('We won’t be able to reply to you',{s:14,c:'g600'})]))]),
  A('h',{n:'Form foot',bg:'g50',st:'g200',sides:[1,0,0,0],p:[16,28],gap:12,jc:'MAX',fw:1},[Btn('Clear','secondary'),Btn('Send feedback','primary',{icon:'arrow'})])],{n:'Feedback form',w:FW2});
 const ns=(n,a,b)=>A('h',{n:'Next step',gap:12,fw:1},[(()=>{const c=A('h',{n:'Number',bg:'brand',r:999,jc:'CENTER',ai:'CENTER'},[T(n,{s:14,w:700,c:'w'})]);c.resize(32,32);c.layoutSizingHorizontal='FIXED';c.layoutSizingVertical='FIXED';return c;})(),A('v',{n:'Text',gap:2,grow:1},[T(a,{s:16,w:600}),T(b,{s:14,lh:20,c:'g600',fw:1})])]);
 const fb=(a,b,s,k,last)=>A('h',{n:'Feedback item',p:[14,0],gap:12,st:last?null:'g200',sides:[0,0,1,0],jc:'SPACE_BETWEEN',fw:1},[A('v',{n:'Text',gap:2,grow:1},[T(a,{s:14,w:600,fw:1}),T(b,{s:13,c:'g500'})]),Status(s,k)]);
 const side=A('v',{n:'Side',gap:24,w:W-FW2-32},[
  A('v',{n:'Card',bg:'w',st:'g200',r:12,p:24,gap:16,fw:1,sh:1},[Eyebrow('What happens next'),ns('1','We read it','The Data Kona team triages new feedback every morning.'),ns('2','We route it','Product and document requests go to the owner.'),ns('3','We reply','You get an update in Teams, unless you sent it anonymously.')]),
  A('v',{n:'Card',bg:'w',st:'g200',r:12,p:24,gap:8,fw:1,sh:1},[Eyebrow('Recent feedback'),fb('Add the 5G coverage checker to links','Idea · 3 days ago','Done','fix'),fb('Fibre manual shows old router','Problem · 5 days ago','In review','mon'),fb('cPanel reset script request','Document · 1 week ago','Planned','inv',1)])]);
 add(f,Body([form,side],{dir:'h',ai:'MIN'}));finish(f);}

figma.viewport.scrollAndZoomIntoView(PG.children.filter(n=>n.name.startsWith('Data Kona · ')));
figma.notify('Data Kona inner pages built: 7 pages + incident drawer');
}catch(e){console.error(e);figma.notify('Build failed: '+e.message,{error:true});}
figma.closePlugin();})();
