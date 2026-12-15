// Runs code.js against a small mock of the Figma plugin API to catch script errors.
// Usage: node figma/smoke.js
const fs=require('fs'),path=require('path');let id=0;
class N{constructor(type){this.id='m:'+(++id);this.type=type;this.children=[];this.parent=null;this.name=type;this.width=100;this.height=100;this.x=0;this.y=0;this.fills=[];this.strokes=[];this.effects=[];}
 appendChild(c){if(c.parent)c.parent.children.splice(c.parent.children.indexOf(c),1);c.parent=this;this.children.push(c);}
 insertChild(i,c){if(c.parent)c.parent.children.splice(c.parent.children.indexOf(c),1);c.parent=this;this.children.splice(i,0,c);}
 remove(){if(this.parent)this.parent.children.splice(this.parent.children.indexOf(this),1);this.parent=null;}
 resize(w,h){if(!(w>0&&h>0))throw new Error('bad resize '+w+'x'+h+' on '+this.name);this.width=w;this.height=h;}
 findAll(f){let r=[];for(const c of this.children){if(f(c))r.push(c);r=r.concat(c.findAll(f));}return r;}
 findOne(f){return this.findAll(f)[0]||null;}
 set layoutSizingHorizontal(v){if(v==='FILL'&&!(this.parent&&this.parent.layoutMode))throw new Error('FILL without auto-layout parent: '+this.name);this._h=v;} get layoutSizingHorizontal(){return this._h||'HUG';}
 set layoutSizingVertical(v){if(v==='FILL'&&!(this.parent&&this.parent.layoutMode))throw new Error('FILL-V without auto-layout parent: '+this.name);this._v=v;} get layoutSizingVertical(){return this._v||'HUG';}
 createInstance(){const n=new N('INSTANCE');n.name=this.name;n.children=this.children.map(c=>c);return n;}
 setRangeFontName(a,b){if(b>this.characters.length)throw new Error('range past text: '+this.characters);} setRangeFills(){}}
const page=new N('PAGE');page.name='Inner pages · Desktop';
const comp=n=>{const c=new N('COMPONENT');c.name=n;page.appendChild(c);return c;};
const top=comp('Site top');for(const l of ['Home','Products']){const it=new N('FRAME');it.name='Nav item / '+l;it.appendChild(new N('TEXT'));it.appendChild(new N('RECTANGLE'));top.appendChild(it);}
comp('Site footer');comp('Ask Data Kona button');
let notes=[];
global.figma={root:{children:[page]},setCurrentPageAsync:async()=>{},loadFontAsync:async()=>{},
 createFrame:()=>new N('FRAME'),createText:()=>{const t=new N('TEXT');Object.defineProperty(t,'characters',{set(v){if(typeof v!=='string')throw new Error('chars');this._c=v;},get(){return this._c||''}});return t;},
 createEllipse:()=>new N('ELLIPSE'),createRectangle:()=>new N('RECTANGLE'),createNodeFromSvg:s=>{if(!/<svg[^>]*>.*<\/svg>/.test(s)||s.includes('undefined'))throw new Error('bad svg '+s.slice(0,120));return new N('FRAME');},
 viewport:{scrollAndZoomIntoView(){}},notify:(m)=>notes.push(m),closePlugin:()=>{const frames=page.children.filter(n=>n.name.startsWith('Data Kona · '));console.log(notes.join('\n'));console.log('frames:',frames.map(f=>f.name).join(' | '));process.exit(notes.some(n=>/failed/.test(n))?1:0);}};
const origErr=console.error;console.error=e=>{origErr(e&&e.stack||e);};
require(path.join(__dirname,'code.js'));
