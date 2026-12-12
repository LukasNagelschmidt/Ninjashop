const $=s=>document.querySelector(s),LS={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let wish=LS.get("wish",[]),cart=LS.get("cart",[]);
const eur=n=>n.toLocaleString("de-DE",{style:"currency",currency:"EUR"});
const priced=p=>p.offers.filter(o=>o.price!=null&&o.available!==false);
const best=p=>priced(p).sort((a,b)=>(a.price+(a.ship||0))-(b.price+(b.ship||0)))[0];
$("#cat").innerHTML='<option value="">Alle</option>'+CATEGORIES.map(c=>`<option>${c}</option>`).join("");
$("#shopSel").innerHTML='<option value="">Alle</option>'+Object.keys(SHOPS).map(c=>`<option>${c}</option>`).join("");
$("#cats").innerHTML=CATEGORIES.map(c=>`<button data-c="${c}">${c}</button>`).join("");
$("#cats").onclick=e=>{const c=e.target.dataset.c;if(c){$("#cat").value=c;render();location.hash="shop"}};
function filtered(){
 const q=$("#q").value.toLowerCase(),min=+$("#pmin").value||0,max=+$("#pmax").value||Infinity,cat=$("#cat").value,sh=$("#shopSel").value;
 let r=PRODUCTS.filter(p=>{
  const b=best(p);
  if(q&&!(p.name+p.desc+p.cat).toLowerCase().includes(q))return false;
  if(cat&&p.cat!==cat)return false;
  if(sh&&!p.offers.some(o=>o.shop===sh))return false;
  if($("#onlyVerified").checked&&!b)return false;
  if($("#onlyAvail").checked&&p.offers.every(o=>o.available===false))return false;
  if(b){const t=b.price;if(t<min||t>max||($("#max75").checked&&t>75))return false}
  else if(min>0)return false;
  return true});
 const s=$("#sort").value,v=p=>best(p)?best(p).price:null;
 r.sort((a,b)=>s==="pop"?b.pop-a.pop:s==="name"?a.name.localeCompare(b.name):(v(a)==null)-(v(b)==null)||(s==="asc"?v(a)-v(b):v(b)-v(a)));
 return r}
function card(p){
 const b=best(p),w=wish.includes(p.id);
 return `<article class="card"><div class="img">${p.emoji}<button class="heart ${w?"on":""}" data-w="${p.id}" aria-label="Merkliste">${w?"♥":"♡"}</button></div>
 <div class="body"><span class="cat">${p.cat}</span><h3>${p.name}</h3><p>${p.desc}</p>
 ${b?`<div class="price">${eur(b.price)}</div><div class="shopn">bei ${b.shop} · geprüft ${b.checked}</div>`:`<div class="price na">Preis noch nicht geprüft</div><div class="shopn">${p.offers.length} Shop${p.offers.length>1?"s":""}: ${p.offers.map(o=>o.shop).join(", ")}</div>`}
 <div class="btns"><a class="cta" target="_blank" rel="noopener" href="${(b||p.offers[0]).url}">${b?"Zum günstigsten Shop":"Zum Shop (Preis ansehen)"}</a>
 <button class="ghost" data-d="${p.id}">Alle Preise vergleichen</button><button class="ghost" data-c="${p.id}">+ Zur Sammlung</button></div></div></article>`}
function render(){
 const r=filtered();$("#count").textContent=r.length+" Hindernisse gefunden";
 $("#grid").innerHTML=r.length?r.map(card).join(""):'<p class="muted">Keine Treffer – Filter anpassen.</p>';
 const d=PRODUCTS.filter(p=>best(p)).sort((a,b)=>best(a).price-best(b).price).slice(0,4);
 $("#dealsInfo").textContent=d.length?"Günstigste geprüfte Preise:":"Noch keine geprüften Preise hinterlegt – trage sie in products.js (PRICES) ein.";
 $("#dealGrid").innerHTML=d.map(card).join("");
 $("#wishN").textContent=wish.length;$("#cartN").textContent=cart.length}
function detail(p){
 const rows=p.offers.map(o=>`<tr class="${best(p)===o?"best":""}"><td>${o.shop}${best(p)===o?" 🏆":""}${o.note?`<br><small class="muted">${o.note}</small>`:""}</td><td>${o.price!=null?eur(o.price):'<span class="tag">Preis im Shop</span>'}</td><td>${o.ship==null?"siehe Shop":o.ship?eur(o.ship):"frei"}</td><td>${o.available===false?"nicht verfügbar":o.checked?`<span class="tag ok">${o.checked}</span>`:"–"}</td><td><a target="_blank" rel="noopener" href="${o.url}">Zum Produkt ↗</a></td></tr>`).join("");
 return `<h2>${p.emoji} ${p.name}</h2><p class="muted">${p.cat} – ${p.desc}</p><div style="overflow:auto"><table><tr><th>Shop</th><th>Preis</th><th>Versand</th><th>Geprüft</th><th>Link</th></tr>${rows}</table></div><p class="muted">Der Kauf erfolgt beim externen Händler.</p>`}
function open(h){$("#mbody").innerHTML=h;$("#modal").hidden=false}
document.addEventListener("click",e=>{
 const t=e.target,w=t.dataset.w,d=t.dataset.d,c=t.dataset.c;
 if(w){wish=wish.includes(w)?wish.filter(x=>x!==w):[...wish,w];LS.set("wish",wish);render()}
 else if(d&&PRODUCTS.find(p=>p.id===d)&&!t.dataset.c)open(detail(PRODUCTS.find(p=>p.id===d)));
 else if(c&&PRODUCTS.find(p=>p.id===c)){if(!cart.includes(c))cart.push(c);LS.set("cart",cart);render()}
 else if(t.dataset.rm){cart=cart.filter(x=>x!==t.dataset.rm);LS.set("cart",cart);render();showList("cart")}
 else if(t===$("#modal")||t===$("#mx"))$("#modal").hidden=true});
function showList(k){
 const ids=k==="cart"?cart:wish,ps=ids.map(i=>PRODUCTS.find(p=>p.id===i)).filter(Boolean);
 const tot=ps.reduce((s,p)=>s+(best(p)?best(p).price:0),0);
 open(`<h2>${k==="cart"?"🛒 Meine Sammlung":"♡ Merkliste"}</h2>`+(ps.length?ps.map(p=>`<p>${p.emoji} <b>${p.name}</b> – ${best(p)?eur(best(p).price):"Preis ungeprüft"} ${k==="cart"?`<button class="ghost" data-rm="${p.id}">Entfernen</button>`:""} <a target="_blank" rel="noopener" href="${(best(p)||p.offers[0]).url}">Zum Shop ↗</a></p>`).join(""):'<p class="muted">Noch leer.</p>')+(k==="cart"?`<p>Summe geprüfter Preise: <b>${eur(tot)}</b></p><p class="muted">Dies ist nur eine Sammlung. Gekauft wird beim jeweiligen externen Händler.</p>`:""))}
$("#wishBtn").onclick=()=>showList("wish");$("#cartBtn").onclick=()=>showList("cart");
$("#heroSearch").onsubmit=e=>{e.preventDefault();render();location.hash="shop"};
document.querySelectorAll(".filters input,.filters select").forEach(el=>el.oninput=render);
$("#q").oninput=render;
$("#reset").onclick=()=>{["pmin","pmax","cat","shopSel","q"].forEach(i=>$("#"+i).value="");$("#max75").checked=true;$("#onlyVerified").checked=$("#onlyAvail").checked=false;render()};
// Optionaler Live-Preis-Abruf: eigene JSON-API liefert {id:[{shop,price,ship,url,checked,available}]}
async function loadPrices(url){try{const d=await (await fetch(url)).json();PRODUCTS.forEach(p=>{if(d[p.id])p.offers=d[p.id].concat(p.offers.filter(o=>o.search&&!d[p.id].some(x=>x.shop===o.shop)))});render()}catch(e){console.warn("Preis-API nicht erreichbar",e)}}
render();
