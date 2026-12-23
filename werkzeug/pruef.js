const h=require("fs").readFileSync(process.argv[2]||__dirname+"/../index.html","utf8");
const all=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);all.forEach(x=>new Function(x));
const s=all.find(x=>x.includes("var B=["));const g=(a,b)=>eval("("+s.match(a)[1]+")");
const B=g(/var B=(\[[\s\S]*?\n\]);/),BIO=g(/var BIO=(\{[\s\S]*?\n\});/),M=g(/var MASS=(\{[\s\S]*?\});/),R=g(/var REG=(\{[\s\S]*?\n\});/),A=g(/var AKTIV=(\{.*?\});/),L=g(/var LAND=(\{.*?\});/);
let bad=0,p=(...a)=>{bad++;console.log(...a)};const ids=new Set(B.map(b=>b.i));if(ids.size!==B.length)p("doppelte id");
for(const b of B){const S=b.q.filter(f=>f[2]=="S"),N=b.q.filter(f=>f[2]=="N"),K=S.filter(f=>/K\.o\.|Aufgabe/.test(f[3]));
 if([b.w,b.l,b.d,b.k].some(x=>x==null))p("Bilanz fehlt",b.i);if(S.length>b.w||N.length>b.l||K.length>b.k||S.length-K.length>b.w-b.k)p("WM > Bilanz",b.i);
 if(!BIO[b.i]||!M[b.i]||!L[b.f])p("fehlt",b.i);const y=b.b.match(/\d{4}/g);if(BIO[b.i]&&+BIO[b.i][0].slice(6)!=+y[0])p("Geburtsjahr",b.i);if(!!BIO[b.i][2]!==!!y[1])p("Tod",b.i);
 for(const f of b.q){const o=B.find(x=>x.n==f[1]);if(o){const w={S:"N",N:"S"}[f[2]]||f[2];if(!o.q.some(g=>g[0]==f[0]&&g[1]==b.n&&g[2]==w&&g[3]==f[3]&&g[4]==f[4]))p("Gegenprobe",b.n,f.join("|"))}}
 if(!Object.values(R).flat().some(r=>r[2]===b.i))p("ohne Regentschaft",b.i);
 for(const t of b.t){const k=b.reg&&t=="WBA"?["REGL"]:[t];if(!k.some(x=>R[x].some(r=>r[2]===b.i)))p("Gürtel ohne Zeitraum",b.i,t)}
 for(const k of ["WBA","WBC","IBF","WBO"])if(R[k].some(r=>r[2]===b.i)&&!b.t.includes(k))p("Zeitraum ohne Gürtel",b.i,k);
 const e=Object.values(R).flat().filter(r=>r[2]===b.i).map(r=>+r[0].slice(0,4)).sort()[0];if(e!==b.y&&!["frazier","dubois"].includes(b.i))p("Erstes Titeljahr",b.i,b.y,e)}
for(const k in R)R[k].forEach((r,i)=>{if(r[1]&&r[1]<r[0]||i&&R[k][i-1][1]>r[0])p("Zeitfolge",k,r);if(/^[a-z]+$/.test(r[2])&&!ids.has(r[2]))p("id?",r[2])});
for(const a in A)if(!ids.has(a))p("aktiv?",a);
const z=B.map(b=>{const q=b.q.filter(f=>f[4]!="n"&&f[2]=="S");return [b.n,q.length]}).sort((a,b)=>b[1]-a[1]).slice(0,6);console.log(B.length,"Boxer | offen:",bad,"|",z.join(" / "));
