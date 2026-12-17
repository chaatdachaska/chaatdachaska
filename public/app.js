const $=id=>document.getElementById(id);
const fmt=n=>'₹'+(Math.round(n*100)/100).toFixed(2);
const SHOP='Chaat Da Chaska';
/* settings, audit log, owner PIN, loyalty, stock (shared with admin.html through localStorage) */
let settings={};const loadSettings=()=>{try{settings=JSON.parse(localStorage.getItem('rb_settings')||'{}')||{}}catch(e){settings={}}if(settings.addr==='Opposite Dmart Techzone IV, Amarpali Dream Valley, Greater Noida West 201318')delete settings.addr};loadSettings();
const S=(k,d)=>settings[k]==null||settings[k]===''?(typeof SHOPDEF!=='undefined'&&SHOPDEF[k]!=null?SHOPDEF[k]:d):settings[k];
function audit(action,detail){try{const l=JSON.parse(localStorage.getItem('rb_audit')||'[]');l.unshift({ts:Date.now(),who:'Billing counter',action,detail});localStorage.setItem('rb_audit',JSON.stringify(l.slice(0,500)))}catch(e){}}
async function sha(s){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('ccc:'+s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return'plain:'+s}}
let ownerUntil=0;
function askPass(why){return new Promise(res=>{const d=$('od');$('owhy').textContent=why||'';$('opin').value='';d.returnValue='';d.onclose=()=>res(d.returnValue==='ok'?$('opin').value:null);d.showModal();$('opin').focus()})}
async function ownerOk(why){
 if(Date.now()<ownerUntil)return true;
 const h=localStorage.getItem('cc_pin');
 if(!h)return true; // no owner password set yet (set it on the Admin page to lock sensitive actions)
 let f={n:0,until:0};try{f=JSON.parse(localStorage.getItem('cc_fail')||'{}')||f}catch(e){}
 if(Date.now()<(f.until||0)){toast('Too many wrong attempts. Wait '+Math.ceil((f.until-Date.now())/1000)+'s');return false}
 const p=await askPass((why||'Owner approval needed')+' · enter the owner password');if(p==null)return false;
 if(await sha(p.trim())!==h){f.n=(f.n||0)+1;if(f.n>=5)f.until=Date.now()+60000*Math.min(30,Math.pow(2,f.n-5));try{localStorage.setItem('cc_fail',JSON.stringify(f))}catch(e){}
  toast('Wrong password');audit('Wrong owner password',why||'');return false}
 try{localStorage.setItem('cc_fail',JSON.stringify({n:0,until:0}))}catch(e){}
 ownerUntil=Date.now()+120000;return true}
const loy=()=>({on:S('loyOn',true)!==false,rate:+S('loyRate',5),min:+S('loyMin',50)});
const lowTh=()=>+S('lowStock',5);
let redeem=0;
const def=[["Desi Ghee Tikki","Tikki",120],["Single Tikki","Tikki",70],
["Golgappe","Golgappe",30],["Bharva Golgappe","Golgappe",70],
["Palak Patta Chaat","Chaat",90],["Dahi Bhalle","Chaat",90],["Bhalla Papdi","Chaat",90],["Sev Puri","Chaat",60],["Raj Kachori","Chaat",120],
["Tomato Soup","Soups",80],["Vegetables Soup","Soups",80]].map((p,i)=>({id:201+i,name:p[0],cat:p[1],price:p[2]}));
// shop details printed on the token / receipt (from the printed menu card). Settings saved in Admin override these.
const SHOPDEF={addr:'Opposite D Mart, Tech Zone IV, Amrapali Dream Valley, Greater Noida, Uttar Pradesh 201318',shopPhone:'+91 93152 64440 · +91 97160 94440'};
const SHOPMAIL='chaatdachaska.noida@gmail.com',SHOPINSTA='@chaatdachaska.noida',SHOPTAG='Har Bite Mein Desi Delight!',SHOPMOOD='Kuch Meetha • Kuch Teekha • Kuch Khatta';
// the starter menu from the first version; used once to swap it for the chaat menu (items you added yourself are kept)
const OLDMENU=new Set(["Bhel Puri","Papdi Chaat","Dahi Puri","Pani Puri","Aloo Tikki Chaat","Dahi Bhalla","Samosa Chaat","Aloo Tikki","Samosa","Kachori","Vada Pav","Pav Bhaji","Sweet Lassi","Jaljeera","Nimbu Pani","Cold Drink","Jalebi","Matka Kulfi","Extra Papdi","Extra Sev","Extra Dahi","Extra Chutney","Paneer Tikka","Veg Spring Roll","Chicken 65","Tomato Soup","Butter Chicken","Dal Makhani","Paneer Butter Masala","Veg Biryani","Chicken Biryani","Butter Naan","Tandoori Roti","Jeera Rice","Masala Chai","Cold Coffee","Fresh Lime Soda","Mineral Water","Gulab Jamun","Brownie with Ice Cream"]);
let products=def,cart={},dtype='pct',cat='All',orderNo=1,pay='Cash',total=0,orders=[],coupons=[],edit=null,ghost={},range='today',curOrder=null,fbLink='',comps={};
try{const s=localStorage.getItem('rb_products');if(s)products=JSON.parse(s);orderNo=+localStorage.getItem('rb_order')||1;
 orders=JSON.parse(localStorage.getItem('rb_orders')||'[]')||[];coupons=JSON.parse(localStorage.getItem('rb_coupons')||'[]')||[];
 if(localStorage.getItem('rb_menu_v')!=='ccd2'){const prev=new Map(products.map(p=>[p.name,p]));const nd=def.map(d=>{const o=prev.get(d.name);return o&&o.cost!=null&&o.cost!==''?{...d,cost:o.cost,stock:o.stock}:o?{...d,stock:o.stock}:d});products=[...nd,...products.filter(p=>!OLDMENU.has(p.name)&&!def.some(d=>d.name===p.name))];localStorage.setItem('rb_menu_v','ccd2');localStorage.setItem('rb_products',JSON.stringify(products))}}catch(e){}
const save=()=>{try{localStorage.setItem('rb_products',JSON.stringify(products));localStorage.setItem('rb_order',orderNo);localStorage.setItem('rb_orders',JSON.stringify(orders));localStorage.setItem('rb_coupons',JSON.stringify(coupons))}catch(e){toast('Could not save – browser storage is full or blocked')}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad=n=>String(n).padStart(3,'0');
const dayKey=t=>new Date(t).toLocaleDateString('en-CA');
const tm=t=>new Date(t).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'});
const dt=t=>new Date(t).toLocaleDateString('en-IN',{day:'numeric',month:'short'});
const r2=n=>Math.round(n*100)/100;
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('show'),2200)}

/* ---------- customer details (optional: items can be added without name / phone / table) ---------- */
let otype='take'; // 'take' = takeaway, 'dine' = table number needed
function setOtype(t){otype=t;[...$('otype').children].forEach(x=>x.classList.toggle('on',x.dataset.o===t));$('table').classList.toggle('hide',t!=='dine');if(t!=='dine')$('table').value=''}
const tableValue=()=>otype==='dine'?($('table').value.trim()?'Table '+$('table').value.trim():''):'Takeaway';
function loadTable(o){const t=o.table||'';if(!t||t==='Takeaway')setOtype('take');else{setOtype('dine');$('table').value=t.replace(/^Table\s+/i,'')}}
function custState(){
 // Customer details are optional now. Only reject a number that was typed but is wrong (checked again at payment).
 return{ok:true}}
function custLineText(){return[$('cname').value.trim(),normPhone($('cphone').value)?fmtPhone(normPhone($('cphone').value)):'',tableValue()].filter(Boolean).join(' · ')}
function syncCust(){const s=custState();
 $('menu').classList.remove('locked');$('custBar').classList.toggle('ok',!!(normPhone($('cphone').value)));
 $('custHint').textContent='Optional, you can add items directly';$('custLine').textContent=custLineText()}
function needCust(){if(edit)return true;const s=custState();if(s.ok)return true;toast(s.msg);const f=$(s.f);if(f){f.focus();f.scrollIntoView&&f.scrollIntoView({block:'center',behavior:'smooth'})}return false}

/* ---------- phone helpers ---------- */
function normPhone(s){let d=String(s||'').replace(/\D/g,'');
 if(d.length===11&&d[0]==='0')d=d.slice(1);
 if(d.length===10)return'91'+d;
 return d.length>=11&&d.length<=15?d:''}
const fmtPhone=n=>n.length===12&&n.startsWith('91')?'+91 '+n.slice(2,7)+' '+n.slice(7):'+'+n;
const nextToken=()=>Math.max(0,...orders.filter(o=>dayKey(o.ts)===dayKey(Date.now())).map(o=>o.token))+1;

/* ---------- menu (original) ---------- */
const EMO=[[/pani ?puri|golgapp[ae]|puchka/i,'🥟'],[/sev ?puri/i,'🍘'],[/dahi|curd|lassi/i,'🥛'],[/tikki/i,'🥔'],[/raj kachori/i,'🥠'],[/vada ?pav/i,'🍔'],[/pav ?bhaji/i,'🍛'],[/samosa/i,'🥟'],[/jaljeera|nimbu/i,'🍋'],[/kulfi/i,'🍦'],[/jalebi/i,'🍥'],[/chutney/i,'🌿'],[/^extra/i,'➕'],[/cold drink|cola|thums/i,'🥤'],[/cold coffee|frappe/i,'🧋'],[/coffee/i,'☕'],[/chai|tea\b/i,'☕'],[/lime|lemon|soda|juice|shake|lassi/i,'🥤'],[/water/i,'💧'],[/gulab|jamun|rasgulla|jalebi/i,'🍮'],[/brownie|cake|pastry|ice ?cream|kulfi/i,'🍫'],
 [/biryani|pulao|rice/i,'🍚'],[/chicken ?65|tandoori chicken|wings/i,'🍗'],[/paneer/i,'🧀'],[/spring roll|momo|samosa/i,'🥟'],[/soup/i,'🍲'],[/butter chicken|curry|korma|masala|kadai/i,'🍛'],[/dal|rajma|chole/i,'🥘'],
 [/naan|roti|paratha|kulcha|bread/i,'🫓'],[/bhel|chaat|puri|kachori|papdi/i,'🥗'],[/pizza/i,'🍕'],[/burger/i,'🍔'],[/noodle|chowmein|pasta/i,'🍜'],[/sandwich/i,'🥪'],[/fries|chips/i,'🍟'],[/egg/i,'🍳']];
const CATEMO={tikki:'🥔',golgappe:'🥟',soups:'🍲',starters:'🍢',mains:'🍛',breads:'🫓',drinks:'🥤',desserts:'🍨',chaat:'🥗',snacks:'🍘',sweets:'🍮',extras:'➕'};
const emojiFor=p=>{const m=EMO.find(e=>e[0].test(p.name));return m?m[1]:CATEMO[String(p.cat).toLowerCase()]||'🍽️'};
const fmtS=n=>Number.isInteger(n)?'₹'+n:fmt(n);
function shown(){const q=$('q').value.trim().toLowerCase();
 return products.filter(p=>(cat==='All'||p.cat===cat)&&(!q||(p.name+' '+p.cat).toLowerCase().includes(q)))}
function renderMenu(){
 const cs=['All',...new Set(products.map(p=>p.cat))];
 $('cats').innerHTML=cs.map(c=>`<button class="${c===cat?'on':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
 const l=shown();
 $('menu').innerHTML=l.length?l.map((p,i)=>`<button class="item ${i===0&&$('q').value?'first':''}" style="--h:${hue(p.cat)}" data-id="${p.id}"><span class="badge"></span><span class="em" aria-hidden="true">${emojiFor(p)}</span><b>${esc(p.name)}</b><small><span>${esc(p.cat)}</span><strong class="pr">${fmtS(p.price)}</strong></small>${p.stock!=null?`<em class="stk ${p.stock<=0?'out':p.stock<=lowTh()?'low':''}">${p.stock<=0?'Sold out':p.stock+' left'}</em>`:''}</button>`).join(''):'<p class="empty">Nothing matches that search. Try another name, or add it with “+ New item”.</p>';
 syncBadges();
}
const hue=s=>{let h=0;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))%360;return h};
let prevCart={};
function syncBadges(){document.querySelectorAll('#menu .item').forEach(b=>{const n=cart[b.dataset.id]||0,bd=b.querySelector('.badge');b.classList.toggle('has',n>0);bd.textContent=n;if(n>(prevCart[b.dataset.id]||0)){bd.classList.remove('pop');void bd.offsetWidth;bd.classList.add('pop')}});prevCart={...cart}}
function add(id){const p=products.find(x=>x.id==id);
 if(!needCust())return false;
 if(p&&p.stock!=null&&!edit&&(cart[id]||0)+1>p.stock){toast(p.stock<=0?p.name+' is sold out':'Only '+p.stock+' '+p.name+' left');return false}
 cart[id]=(cart[id]||0)+1;renderBill();return true}
function adjStock(list,sign){list.forEach(i=>{const p=findProd(i);if(p&&p.stock!=null)p.stock=Math.max(0,p.stock+sign*i.qty)})}
const allIt=o=>[...(o.items||[]),...(o.comps||[])];
/* ---------- coupons ---------- */
const prod=id=>products.find(x=>x.id==id)||ghost[id];
const findProd=it=>products.find(x=>x.id==it.pid&&x.name===it.name)||products.find(x=>x.name===it.name);
const compWorth=()=>Object.keys(comps).reduce((s,id)=>s+(comps[id]>0&&prod(id)?priceOf(id)*comps[id]:0),0);
const priceOf=id=>edit&&edit.prices[id]!=null?edit.prices[id]:(prod(id)||{price:0}).price;
// while an order is being edited its own earlier use of a coupon doesn't count against the usage limit
const couponUses=code=>orders.filter(o=>o.coupon&&o.coupon.code===code&&o.status!=='void'&&!(edit&&o.id===edit.id)).length;
const couponGiven=code=>orders.filter(o=>o.coupon&&o.coupon.code===code&&o.status!=='void').reduce((s,o)=>s+o.coupon.amt,0);
function couponStatus(c){
 if(!c.on)return['off','Off'];
 if(c.exp&&dayKey(Date.now())>c.exp)return['exp','Expired'];
 if(c.limit&&couponUses(c.code)>=c.limit)return['exp','Used up'];
 return['live','Live']}
const couponLive=c=>couponStatus(c)[0]==='live';
const shortDate=s=>new Date(s+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'});
function couponRule(c){return(c.type==='pct'?c.value+'% off':fmt(c.value)+' off')+(c.min?` · min bill ${fmt(c.min)}`:'')+(c.type==='pct'&&c.cap?` · max ${fmt(c.cap)}`:'')+(c.exp?` · till ${shortDate(c.exp)}`:'')+(c.limit?` · limit ${c.limit}`:'')}
function couponCheck(code,sub){
 code=String(code||'').trim().toUpperCase();if(!code)return null;
 const c=coupons.find(x=>x.code===code);
 if(!c)return{ok:false,msg:'Coupon “'+code+'” not found'};
 const st=couponStatus(c);
 if(st[0]!=='live')return{c,ok:false,msg:st[1]==='Off'?'This coupon is switched off':st[1]==='Expired'?'This coupon expired on '+shortDate(c.exp):'This coupon has reached its usage limit'};
 if(sub<c.min)return{c,ok:false,msg:`Add ${fmt(c.min-sub)} more to use this coupon (min bill ${fmt(c.min)})`};
 let d=c.type==='pct'?sub*c.value/100:c.value;
 if(c.type==='pct'&&c.cap)d=Math.min(d,c.cap);
 return{c,ok:true,d:r2(Math.min(d,sub))}}
function calc(){
 let sub=0;for(const id in cart){if(prod(id))sub+=priceOf(id)*cart[id]}
 const cp=couponCheck($('cpn').value,sub),cd=cp&&cp.ok?cp.d:0,base=sub-cd;
 const v=Math.max(0,+$('dval').value||0);
 let d=dtype==='pct'?base*Math.min(v,100)/100:Math.min(v,base);
 const pre=base-d,rd=Math.min(redeem,Math.max(0,pre)),net=pre-rd,gst=0; // shop is not GST registered
 return{sub:r2(sub),cd:r2(cd),cp,d:r2(d),rd:r2(rd),pre:r2(pre),gst:r2(gst),tot:r2(net+gst)}}
let barUpd=0,billSeen=false;
function updBar(){$('cartBar').classList.toggle('show',barUpd>0&&!billSeen&&!document.getElementById('v-billing').classList.contains('hide')&&$('step2').classList.contains('hide'))}
if('IntersectionObserver' in window)new IntersectionObserver(es=>{billSeen=es[0].isIntersecting;updBar()},{threshold:.12}).observe($('bill'));
$('cartBar').onclick=()=>$('bill').scrollIntoView({behavior:'smooth',block:'start'});
function renderBill(){
 for(const id in cart)if(!prod(id))delete cart[id];
 for(const id in comps)if(!prod(id))delete comps[id];
 const ids=Object.keys(cart).filter(id=>cart[id]>0);
 $('lines').innerHTML=ids.length?ids.map(id=>{const p=prod(id);return`<div class="line"><div><b>${esc(p.name)}</b><div class="muted">${fmt(priceOf(id))} each <button class="link" data-rm="${id}">remove</button></div></div>
 <div class="qty"><button data-m="${id}" aria-label="Decrease">−</button><input type="number" min="1" value="${cart[id]}" data-q="${id}" aria-label="Quantity"><button data-p="${id}" aria-label="Increase">+</button></div>
 <b>${fmt(priceOf(id)*cart[id])}</b></div>`}).join(''):'<div class="noitems"><b>No items on this bill yet</b>Search above or tap a dish to add it.</div>';
 const cids=Object.keys(comps).filter(id=>comps[id]>0);
 $('compLines').innerHTML=cids.length?cids.map(id=>{const p=prod(id);return`<div class="line cline"><div><b><span aria-hidden="true">${emojiFor(p)}</span> ${esc(p.name)} <span class="free">FREE</span></b><div class="muted"><s>${fmt(priceOf(id))}</s> each <button class="link" data-crm="${id}">remove</button></div></div>
 <div class="qty"><button data-cm="${id}" aria-label="Decrease free quantity">−</button><input type="number" min="1" value="${comps[id]}" data-cq="${id}" aria-label="Free quantity"><button data-cp="${id}" aria-label="Increase free quantity">+</button></div>
 <b>₹0</b></div>`}).join(''):'<p class="compnone">Nothing free on this bill. Add a gift item for a loyal customer.</p>';
 const worth=compWorth();$('cmpRow').classList.toggle('hide',!worth);$('cmpAmt').textContent=fmt(worth)+' worth, not charged';
 const c=calc();total=c.tot;
 const cp=c.cp;$('cpRow').classList.toggle('hide',!(cp&&cp.ok));
 if(cp&&cp.ok){$('cpName').textContent='Coupon '+cp.c.code;$('cpAmt').textContent='− '+fmt(c.cd)}
 const m=$('cpMsg');m.textContent=cp?(cp.ok?`✓ ${cp.c.code} applied${cp.c.label?' — '+cp.c.label:''} (saves ${fmt(c.cd)})`:cp.msg):'';m.className='cpmsg'+(cp?(cp.ok?' ok':' bad'):'');
 $('cpx').classList.toggle('hide',!$('cpn').value);
 const live=coupons.filter(couponLive).slice(0,6);
 $('cpChips').innerHTML=!$('cpn').value&&live.length?live.map(k=>`<button type="button" data-code="${esc(k.code)}" title="${esc(couponRule(k))}">${esc(k.code)}</button>`).join(''):'';
 $('rdRow').classList.toggle('hide',!c.rd);$('rdAmt').textContent='− '+fmt(c.rd);
 $('sub').textContent=fmt(c.sub);$('disc').textContent='− '+fmt(c.d);$('tot').textContent=fmt(c.tot);
 $('orderNo').textContent='Bill #'+String(orderNo).padStart(4,'0');
 $('next').disabled=!ids.length&&!cids.length;syncBadges();
 const nItems=ids.reduce((s,i)=>s+cart[i],0);
 $('itemCount').textContent=nItems?`${nItems} item${nItems>1?'s':''}`:'No items yet';
 $('cbT').textContent=fmt(c.tot);$('cbN').textContent=`· ${nItems} item${nItems>1?'s':''}`;barUpd=nItems;updBar();
}
$('q').oninput=renderMenu;
$('q').onkeydown=e=>{if(e.key==='Enter'){const l=shown();if(l.length&&add(l[0].id)){$('q').value='';renderMenu()}}};
$('menu').onclick=e=>{const b=e.target.closest('[data-id]');if(b)add(+b.dataset.id)};
$('cats').onclick=e=>{const b=e.target.closest('[data-c]');if(b){cat=b.dataset.c;renderMenu()}};
const stockCap=(id,n)=>{const p=prod(id);if(edit||!p||p.stock==null||n<=p.stock)return n;toast(p.stock<=0?p.name+' is sold out':'Only '+p.stock+' '+p.name+' left');return Math.max(0,p.stock)};
$('lines').onclick=e=>{const t=e.target;
 if(t.dataset.p)cart[t.dataset.p]=stockCap(t.dataset.p,cart[t.dataset.p]+1);
 else if(t.dataset.m){cart[t.dataset.m]=Math.max(0,cart[t.dataset.m]-1)}
 else if(t.dataset.rm)delete cart[t.dataset.rm];else return;renderBill()};
$('lines').onchange=e=>{const id=e.target.dataset.q;if(id){cart[id]=stockCap(id,Math.max(0,Math.floor(+e.target.value)||0));renderBill()}};
$('dtype').onclick=e=>{const b=e.target.closest('button');if(!b)return;dtype=b.dataset.t;[...$('dtype').children].forEach(x=>x.classList.toggle('on',x===b));renderBill()};
$('dval').oninput=renderBill;
$('cpn').oninput=()=>{$('cpn').value=$('cpn').value.toUpperCase().replace(/\s/g,'');renderBill()};
$('cpx').onclick=()=>{$('cpn').value='';renderBill();$('cpn').focus()};
$('cpChips').onclick=e=>{const b=e.target.closest('[data-code]');if(b){$('cpn').value=b.dataset.code;renderBill()}};
function resetBill(){cart={};comps={};redeem=0;renderLoy();$('cpn').value='';$('dval').value=0;$('table').value='';setOtype('take');$('cphone').value='';$('cname').value='';$('cHint').textContent='';$('recv').value='';renderBill();syncCust()}
$('clear').onclick=resetBill;
$('compLines').onclick=e=>{const t=e.target;
 if(t.dataset.cp)comps[t.dataset.cp]++;
 else if(t.dataset.cm)comps[t.dataset.cm]=Math.max(0,comps[t.dataset.cm]-1);
 else if(t.dataset.crm)delete comps[t.dataset.crm];else return;renderBill()};
$('compLines').onchange=e=>{const id=e.target.dataset.cq;if(id){comps[id]=Math.max(0,Math.floor(+e.target.value)||0);renderBill()}};
// complimentary picker: the whole menu, tap to give an item free
function renderPicker(){
 const q=$('fq').value.trim().toLowerCase(),l=products.filter(p=>!q||(p.name+' '+p.cat).toLowerCase().includes(q));
 const groups=[...new Set(l.map(p=>p.cat))];
 $('fgrid').innerHTML=l.length?groups.map(g=>`<div class="fgroup"><h4>${esc(g)}</h4>${l.filter(p=>p.cat===g).map(p=>`<button type="button" class="frow ${comps[p.id]>0?'has':''}" data-fid="${p.id}"><span class="em" style="--h:${hue(p.cat)}" aria-hidden="true">${emojiFor(p)}</span><span class="fn"><b>${esc(p.name)}</b><small>${fmtS(p.price)} value</small></span><span class="fq">${comps[p.id]>0?comps[p.id]+' free':'+ Free'}</span></button>`).join('')}</div>`).join(''):'<p class="empty">Nothing matches that search.</p>'}
$('compAdd').onclick=()=>{$('fq').value='';renderPicker();$('fd').showModal()};
$('fq').oninput=renderPicker;
$('fq').onkeydown=e=>{if(e.key==='Enter'){const p=products.find(x=>(x.name+' '+x.cat).toLowerCase().includes($('fq').value.trim().toLowerCase()));if(p){comps[p.id]=(comps[p.id]||0)+1;renderBill();renderPicker()}}};
$('fgrid').onclick=e=>{const b=e.target.closest('[data-fid]');if(!b)return;const id=b.dataset.fid;comps[id]=(comps[id]||0)+1;
 b.classList.add('has');b.querySelector('.fq').textContent=comps[id]+' free';renderBill()};
$('fdone').onclick=()=>$('fd').close();$('fx').onclick=()=>$('fd').close();

/* ---------- payment step ---------- */
function setDoneLabel(){const eo=edit&&orders.find(x=>x.id===edit.id);$('done').textContent=eo?'Save changes · token #'+pad(eo.token)+' · '+fmt(total):'Generate token #'+pad(nextToken())+' · '+fmt(total)}
$('next').onclick=async()=>{
 if(!needCust())return;
 if((+$('dval').value||0)>0&&!(await ownerOk('Manual discount on this bill')))return;
 $('step1').classList.add('hide');$('step2').classList.remove('hide');$('custSum').textContent=custLineText();$('payTot').textContent=fmt(total);$('recv').value='';upd();setDoneLabel();renderLoy();syncPay()};
$('back').onclick=()=>{$('step2').classList.add('hide');$('step1').classList.remove('hide')};
$('pm').onclick=e=>{const b=e.target.closest('button');if(!b)return;pay=b.dataset.p;[...$('pm').children].forEach(x=>x.classList.toggle('on',x===b));syncPay()};

function setPay(p){pay=p;[...$('pm').children].forEach(x=>x.classList.toggle('on',x.dataset.p===p));syncPay()}
function syncPay(){$('cashBox').classList.toggle('hide',pay!=='Cash');upiQR()}
const upiAccounts=()=>(settings.upiList||(settings.upi?[{id:settings.upi}]:[])).filter(u=>u&&u.id);
const upiPicked=()=>{const l=upiAccounts();let id='';try{id=localStorage.getItem('cc_upi_sel')}catch(e){}return l.find(u=>u.id===id)||l[0]};
function upiQR(){const b=$('upiBox');if(pay!=='UPI'){b.classList.add('hide');b.innerHTML='';return}
 b.classList.remove('hide');const l=upiAccounts(),u=upiPicked();
 if(!u){b.innerHTML='<p class="hint2">Add your UPI ID in Admin → Settings to show a payment QR here.</p>';return}
 const pick=l.length>1?'<div class="upipick" role="group" aria-label="Choose payment QR">'+l.map(x=>`<button type="button" data-upi="${esc(x.id)}" class="${x===u?'on':''}" aria-pressed="${x===u}">${esc(x.name||x.id)}</button>`).join('')+'</div>':'';
 try{const qr=qrcode(0,'M');qr.addData(`upi://pay?pa=${encodeURIComponent(u.id)}&pn=${encodeURIComponent(SHOP)}&am=${total.toFixed(2)}&cu=INR&tn=${encodeURIComponent('Token '+pad(nextToken()))}`);qr.make();
  b.innerHTML=pick+`<div class="upiqr">${qr.createSvgTag({cellSize:5,margin:2,scalable:true})}<p><b>Scan to pay ${fmt(total)}</b><br><small>${esc(u.name?u.name+' · '+u.id:u.id)}</small></p></div>`}catch(e){b.innerHTML=pick+'<p class="hint2">Could not draw the QR. Check the UPI ID in Admin → Settings.</p>'}}
$('upiBox').onclick=e=>{const b=e.target.closest('[data-upi]');if(!b)return;try{localStorage.setItem('cc_upi_sel',b.dataset.upi)}catch(x){}upiQR()};
/* loyalty points: earned on paid orders, redeemed as rupees off */
function pointsOf(phone){let e=0,r=0;for(const o of orders){if(o.phone!==phone||o.status==='void')continue;e+=o.earn||0;r+=o.redeem||0}return Math.max(0,e-r)}
function renderLoy(){const box=$('loyBox'),p=normPhone($('cphone').value),L=loy();
 if(!L.on||!p){box.innerHTML='';return}
 let pts=pointsOf(p);if(edit){const eo=orders.find(x=>x.id===edit.id);if(eo&&eo.phone===p&&eo.status!=='void')pts+=eo.redeem||0}
 box.innerHTML=redeem>0?`<div class="loy on">⭐ Redeeming ${redeem} points · − ₹${redeem} <button type="button" data-l="x">Remove</button></div>`
  :pts>=L.min?`<div class="loy">⭐ ${pts} points available <button type="button" data-l="go" data-pts="${pts}">Redeem</button></div>`
  :pts?`<div class="loy dim">⭐ ${pts} points · redeem from ${L.min}</div>`:''}
function afterRedeem(){renderBill();$('payTot').textContent=fmt(total);upd();setDoneLabel();renderLoy();upiQR()}
$('loyBox').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;
 if(b.dataset.l==='x')redeem=0;
 else{redeem=0;const c=calc();redeem=Math.max(0,Math.min(+b.dataset.pts,Math.floor(c.pre)))}
 afterRedeem()};
function upd(){const r=+$('recv').value||0;$('chg').textContent=r>=total?fmt(r-total):'Short by '+fmt(total-r);$('chg').parentNode.classList.toggle('short',r<total)}
$('recv').oninput=upd;
$('quick').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('recv').value=b.dataset.v==='exact'?r2(total):b.dataset.v;upd()};
// returning customers: type a number, we fill the name
function customers(){const m=new Map();
 for(const o of [...orders].reverse()){if(o.status==='void'||!o.phone)continue;
  let c=m.get(o.phone);if(!c){c={phone:o.phone,name:'',visits:0,spent:0,last:0};m.set(o.phone,c)}
  c.visits++;c.spent+=o.total;c.last=Math.max(c.last,o.ts);if(o.name)c.name=o.name}
 return[...m.values()].sort((a,b)=>b.last-a.last)}
$('cname').oninput=syncCust;$('table').oninput=syncCust;
$('otype').onclick=e=>{const b=e.target.closest('button');if(!b)return;setOtype(b.dataset.o);syncCust();if(b.dataset.o==='dine')$('table').focus()};
$('cphone').oninput=()=>{const p=normPhone($('cphone').value),c=p&&customers().find(x=>x.phone===p);
 if(redeem){redeem=0;afterRedeem()}else renderLoy();
 if(c){if(!$('cname').value.trim()&&c.name)$('cname').value=c.name;$('cHint').textContent=`Welcome back${c.name?', '+c.name:''} · ${c.visits} visit${c.visits>1?'s':''} · ${fmt(c.spent)} lifetime`}
 else $('cHint').textContent='';syncCust()};

/* ---------- token + receipt ---------- */
function ticket(o){
 const rows=o.items.map(i=>`<div class="r"><span>${i.qty} × ${esc(i.name)}</span><span>${fmt(i.price*i.qty)}</span></div>`).join('')+(o.comps||[]).map(i=>`<div class="r"><span>${i.qty} × ${esc(i.name)}</span><span>FREE</span></div>`).join('');
 const who=[o.name,o.phone?fmtPhone(o.phone):'',o.table].filter(Boolean).map(esc).join(' · ');
 const payl=`${esc(o.pay)}${o.pay==='Cash'&&o.recv?` · received ${fmt(o.recv)}${o.recv>=o.total?' · change '+fmt(o.recv-o.total):''}`:''}`;
 return`<img class="tk-logo" src="logo.png" alt=""><p class="tk-shop">${SHOP}</p>${S('addr','')?`<p class="tk-who">${esc(S('addr',''))}${S('shopPhone','')?' · '+esc(S('shopPhone','')):''}</p>`:''}<p class="tk-who">${esc(SHOPMAIL)} · Instagram ${esc(SHOPINSTA)}</p><div class="tk-token"><small>TOKEN</small><strong>#${pad(o.token)}</strong><span>${dt(o.ts)}, ${tm(o.ts)} · Bill #${String(o.bill).padStart(4,'0')}</span></div>${who?`<p class="tk-who">${who}</p>`:''}<hr>${rows}<hr>
 <div class="r"><span>Subtotal</span><span>${fmt(o.sub)}</span></div>${o.coupon?`<div class="r"><span>Coupon ${esc(o.coupon.code)}</span><span>− ${fmt(o.coupon.amt)}</span></div>`:''}${o.disc?`<div class="r"><span>${esc(o.discLabel)}</span><span>− ${fmt(o.disc)}</span></div>`:''}${o.redeem?`<div class="r"><span>Loyalty points</span><span>− ${fmt(o.redeem)}</span></div>`:''}
 <div class="r tot"><b>TOTAL</b><b>${fmt(o.total)}</b></div><p class="tk-pay">Paid by ${payl}</p>${o.earn?`<p class="tk-pay">⭐ Points earned: ${o.earn}${o.redeem?' · redeemed '+o.redeem:''}</p>`:''}<hr>
 <p class="tk-thanks">Thank you, visit again!</p><p class="tk-who">${SHOPMOOD}</p>`}
function waMsg(o){return`Hi ${o.name||'there'}! Thank you for visiting ${SHOP}. Token #${pad(o.token)}, total ${fmt(o.total)} (paid by ${o.pay}).`+(o.earn?` You earned ${o.earn} loyalty points ⭐.`:'')+`\nSee you again! 🙏`}
function waUrl(o,web){const t=encodeURIComponent(waMsg(o));return web?`https://web.whatsapp.com/send?phone=${o.phone}&text=${t}`:`https://wa.me/${o.phone}?text=${t}`}
function renderWA(o){
 $('waBox').innerHTML=o.phone
  ?`<button class="wa" type="button" data-wa="app">Send on WhatsApp</button><a class="weblink" href="#" data-wa="web">On desktop? Open WhatsApp Web instead</a>`
  :`<label for="waNum">No WhatsApp number on this order</label><div class="row"><input id="waNum" type="tel" inputmode="tel" placeholder="98765 43210"><button class="wa" type="button" data-wa="num" style="flex:none">Send</button></div>`}
$('waBox').onclick=e=>{const b=e.target.closest('[data-wa]');if(!b||!curOrder)return;e.preventDefault();
 if(b.dataset.wa==='num'){const p=normPhone($('waNum').value);if(!p){toast('Enter a valid WhatsApp number');return}curOrder.phone=p;renderWA(curOrder);$('rcpt').innerHTML=ticket(curOrder)}
 open(waUrl(curOrder,b.dataset.wa==='web'),'_blank','noopener');
 curOrder.wa=true;save();refresh()};
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const cols=['#FFC24F','#FF8A5B','#62D6A0','#8C8CFF','#F1F0F9'],host=$('rd');
 for(let i=0;i<30;i++){const s=document.createElement('i');s.className='cf';
  s.style.cssText=`margin-left:${Math.random()*40-20}px;--dx:${Math.random()*360-180}px;--dy:${-(Math.random()*150+70)}px;--r:${Math.random()*720-360}deg;background:${cols[i%cols.length]};animation-delay:${Math.random()*.15}s`;
  host.appendChild(s);setTimeout(()=>s.remove(),1900)}}
function openReceipt(o,isNew){curOrder=o;
 $('rTitle').textContent=isNew===true?`Order placed — token #${pad(o.token)}`:isNew==='edited'?`Order updated — token #${pad(o.token)}`:`Token #${pad(o.token)}`;
 $('rSub').textContent=isNew===true?'Print the token for the counter and send the bill on WhatsApp.':isNew==='edited'?'Print the token again so the counter has the latest items.':'Reprint the token or resend the WhatsApp message.';
 $('rcpt').innerHTML=ticket(o);renderWA(o);$('rd').showModal();if(isNew===true)confetti()}
$('done').onclick=()=>{
 const raw=$('cphone').value.trim(),phone=normPhone(raw),recv=+$('recv').value||0;
 if(raw&&!phone){toast('Check the mobile number (10 digits)');$('cphone').focus();return}
 if(!needCust())return;
 if(pay==='Cash'&&recv<total&&!confirm('Cash received is less than the total. Continue anyway?'))return;
 const c=calc(),dv=+$('dval').value||0;
 const costOf=i=>{const c=prod(i).cost;return c==null||c===''?undefined:+c};
 const items=Object.keys(cart).filter(i=>cart[i]>0).map(i=>({pid:i,name:prod(i).name,price:priceOf(i),qty:cart[i],cost:costOf(i)}));
 const compItems=Object.keys(comps).filter(i=>comps[i]>0&&prod(i)).map(i=>({pid:i,name:prod(i).name,price:priceOf(i),qty:comps[i],cost:costOf(i)}));
 if(!items.length&&!compItems.length)return;
 const L=loy(),f={items,comps:compItems,redeem:c.rd,earn:phone&&L.on?Math.floor(c.tot*L.rate/100):0,sub:c.sub,coupon:c.cp&&c.cp.ok?{code:c.cp.c.code,amt:c.cd}:null,disc:c.d,dtype,dval:dv,discLabel:dtype==='pct'?`Discount (${dv}%)`:'Discount',gst:c.gst,total:c.tot,
  pay,upiTo:pay==='UPI'&&upiPicked()?(upiPicked().name||upiPicked().id):'',recv:pay==='Cash'?recv:0,name:$('cname').value.trim(),phone,table:tableValue()};
 if(edit){const eo=orders.find(x=>x.id===edit.id);
  if(!eo||eo.status!=='pending'){toast('This order was already served, so it is locked');exitEdit();resetBill();$('back').click();refresh();return}
  adjStock(allIt(eo),1);Object.assign(eo,f,{edited:Date.now()});adjStock(allIt(eo),-1);audit('Order edited','Token #'+pad(eo.token)+' · '+fmt(eo.total));save();exitEdit();resetBill();$('back').click();refresh();
  toast(`Token #${pad(eo.token)} updated`);openReceipt(eo,'edited');return}
 const o={id:Date.now(),token:nextToken(),bill:orderNo,ts:Date.now(),...f,status:'pending'};
 orders.unshift(o);orderNo++;adjStock(allIt(o),-1);audit('Order placed','Token #'+pad(o.token)+' · '+fmt(o.total)+' · '+o.pay+(o.upiTo?' ('+o.upiTo+')':'')+(o.disc?' · discount '+fmt(o.disc):'')+(o.redeem?' · points '+fmt(o.redeem):'')+(o.coupon?' · '+o.coupon.code:''));save();
 resetBill();$('back').click();refresh();
 toast(`Token #${pad(o.token)} generated`);openReceipt(o,true)};
// Print from a plain page element, not the modal <dialog> (dialogs are height-capped and clip the bill when printed)
addEventListener('beforeprint',()=>{$('printArea').innerHTML=$('rcpt').innerHTML});
addEventListener('afterprint',()=>{$('printArea').innerHTML=''});
$('prn').onclick=()=>window.print();
$('newOrd').onclick=()=>{$('rd').close();show('billing');$('q').focus()};
$('rx').onclick=()=>$('rd').close();

/* ---------- edit an order until it is served ---------- */
async function cancelOrder(o){
 if(o.status!=='pending'){toast('Served orders are locked. Tap Undo first.');return}
 if(!(await ownerOk('Cancel token #'+pad(o.token)+' ('+fmt(o.total)+')')))return;
 if(!confirm(`Cancel token #${pad(o.token)}? It will be removed from revenue and customers. You can restore it later from Orders.`))return;
 o.status='void';o.voidAt=Date.now();adjStock(allIt(o),1);audit('Order cancelled','Token #'+pad(o.token)+' · '+fmt(o.total));
 if(edit&&edit.id===o.id){exitEdit();resetBill();$('step2').classList.add('hide');$('step1').classList.remove('hide')}
 save();refresh();toast('Token #'+pad(o.token)+' cancelled')}
function exitEdit(){edit=null;ghost={};$('editBar').classList.add('hide');syncCust()}
function startEdit(o){
 if(o.status!=='pending'){toast('Served orders are locked. Tap Undo first to edit.');return}
 if(!edit&&(Object.keys(cart).some(k=>cart[k]>0)||Object.keys(comps).some(k=>comps[k]>0))&&!confirm('Your current bill will be replaced by this order. Continue?'))return;
 cart={};comps={};ghost={};const prices={};
 o.items.forEach((it,i)=>{const p=findProd(it);let id;
  if(p)id=String(p.id);else{id='g'+i;ghost[id]={id,name:it.name,price:it.price}}
  cart[id]=(cart[id]||0)+it.qty;prices[id]=it.price});
 (o.comps||[]).forEach((it,i)=>{const p=findProd(it);let id;if(p)id=String(p.id);else{id='c'+i;ghost[id]={id,name:it.name,price:it.price}}
  comps[id]=(comps[id]||0)+it.qty;prices[id]=it.price});
 edit={id:o.id,prices};redeem=o.redeem||0;
 let t=o.dtype,v=o.dval;
 if(!t){const m=/\(([\d.]+)%\)/.exec(o.discLabel||'');if(m){t='pct';v=+m[1]}else{t='amt';v=o.disc}}
 dtype=t;[...$('dtype').children].forEach(x=>x.classList.toggle('on',x.dataset.t===t));$('dval').value=v||0;
 $('cpn').value=o.coupon?o.coupon.code:'';
 loadTable(o);$('cname').value=o.name||'';$('cphone').value=o.phone?fmtPhone(o.phone):'';$('cHint').textContent='';
 $('recv').value=o.pay==='Cash'&&o.recv?o.recv:'';setPay(o.pay);
 $('editTitle').textContent='Editing token #'+pad(o.token);$('editBar').classList.remove('hide');
 $('step2').classList.add('hide');$('step1').classList.remove('hide');
 show('billing');renderBill();syncCust();$('bill').scrollIntoView({behavior:'smooth',block:'start'});toast('Editing token #'+pad(o.token))}
$('editVoid').onclick=()=>{const o=edit&&orders.find(x=>x.id===edit.id);if(o)cancelOrder(o)};
$('editCancel').onclick=()=>{exitEdit();resetBill();$('step2').classList.add('hide');$('step1').classList.remove('hide');toast('Changes discarded')};

/* ---------- orders ---------- */
const inRange=o=>range==='all'||dayKey(o.ts)===dayKey(Date.now());
function renderOrders(){
 const l=orders.filter(inRange),live=l.filter(o=>o.status!=='void');
 const rev=live.reduce((s,o)=>s+o.total,0);
 const free=live.reduce((s,o)=>s+(o.comps||[]).reduce((a,i)=>a+i.price*i.qty,0),0);
 $('ostats').innerHTML=[['Orders',live.length],['Revenue',fmt(rev)],['Avg bill',fmt(live.length?rev/live.length:0)],...(free?[['Given free',fmt(free)]]:[])].map(x=>`<div class="card3"><small>${x[0]}</small><b>${x[1]}</b></div>`).join('');
 const q=$('oq').value.trim().toLowerCase();
 const f=q?l.filter(o=>('#'+pad(o.token)+' '+o.token+' '+(o.name||'')+' '+(o.phone||'')+' '+(o.table||'')+' '+o.items.map(i=>i.name).join(' ')+' '+(o.comps||[]).map(i=>i.name).join(' ')).toLowerCase().includes(q)):l;
 $('olist').innerHTML=f.length?f.map(o=>`<article class="ocard ${o.status}">
  <div class="otok">#${pad(o.token)}</div>
  <div class="obody"><b>${o.items.map(i=>i.qty+'× '+esc(i.name)).join(', ')}${(o.comps||[]).length?`<span class="freeline"> + 🎁 ${o.comps.map(i=>i.qty+'× '+esc(i.name)).join(', ')} <em>free</em></span>`:''}</b>
   <div class="muted">${range==='all'?dt(o.ts)+', ':''}${tm(o.ts)} · ${esc(o.pay).toUpperCase()}${o.upiTo?' ('+esc(o.upiTo)+')':''}${o.phone?' · '+fmtPhone(o.phone):''}${o.name?' · '+esc(o.name):''}${o.table?' · '+esc(o.table):''}${o.coupon?' · 🏷 '+esc(o.coupon.code):''}${o.edited?' · edited ✎':''}${o.wa?' · WhatsApp sent ✓':''}</div>
   <div class="oact"><span class="pill ${o.status}">${o.status==='served'?'Served':o.status==='void'?'Cancelled':'Pending'}</span><strong>${fmt(o.total)}</strong>
    <button data-act="print" data-oid="${o.id}" aria-label="Open token to reprint" title="Reprint token">🖨</button>
    <button data-act="wa" data-oid="${o.id}" aria-label="WhatsApp resend" title="WhatsApp resend">💬</button>
    ${o.status==='pending'?`<button data-act="edit" data-oid="${o.id}" class="edt" title="Add or remove items, change discount or payment until the order is served">✎ Edit</button>`:o.status==='served'?`<button class="edt" disabled title="Served orders are locked. Tap Undo to edit again.">🔒 Locked</button>`:''}
    ${o.status==='pending'?`<button data-act="cancel" data-oid="${o.id}" class="cnl" title="Cancel this order">✕ Cancel</button>`:''}
    ${o.status==='void'?`<button data-act="restore" data-oid="${o.id}" class="srv">↩ Restore</button>`:`<button data-act="serve" data-oid="${o.id}" class="srv">${o.status==='served'?'↩ Undo':'✓ Served'}</button>`}</div></div></article>`).join('')
  :`<p class="empty">${orders.length?'No orders match.':'No orders yet. Complete a bill and its token will show up here.'}</p>`}
$('olist').onclick=e=>{const b=e.target.closest('[data-act]');if(!b)return;const o=orders.find(x=>x.id==b.dataset.oid);if(!o)return;
 if(b.dataset.act==='serve'){o.status=o.status==='served'?'pending':'served';save();refresh()}
 else if(b.dataset.act==='edit')startEdit(o);
 else if(b.dataset.act==='cancel')cancelOrder(o);
 else if(b.dataset.act==='restore'){ownerOk('Restore token #'+pad(o.token)).then(ok=>{if(!ok)return;o.status='pending';delete o.voidAt;adjStock(allIt(o),-1);audit('Order restored','Token #'+pad(o.token));save();refresh();toast('Token #'+pad(o.token)+' restored')})}
 else if(b.dataset.act==='print')openReceipt(o,false);
 else if(b.dataset.act==='wa'){if(o.phone){curOrder=o;open(waUrl(o),'_blank','noopener');o.wa=true;save();refresh()}else openReceipt(o,false)}};
$('range').onclick=e=>{const b=e.target.closest('button');if(!b)return;range=b.dataset.r;[...$('range').children].forEach(x=>x.classList.toggle('on',x===b));renderOrders()};
$('oq').oninput=renderOrders;

/* ---------- customers ---------- */
function renderCustomers(){
 if(!$('clist'))return;
 const all=customers(),q=$('cq').value.trim().toLowerCase().replace(/\s+/g,' ');
 const f=q?all.filter(c=>(c.name+' '+c.phone+' '+fmtPhone(c.phone)).toLowerCase().includes(q)||c.phone.includes(q.replace(/\D/g,'')||'¤')):all;
 $('cstats').innerHTML=[['Customers',all.length],['Repeat customers',all.filter(c=>c.visits>1).length]].map(x=>`<div class="card3"><small>${x[0]}</small><b>${x[1]}</b></div>`).join('');
 $('clist').innerHTML=f.length?f.map(c=>`<article class="ccard"><div class="av" style="--h:${hue(c.name||c.phone)}">${esc((c.name||'#').trim()[0].toUpperCase())}</div>
  <div class="cbody"><b>${esc(c.name||'Customer')}</b>${c.visits>1?`<span class="pill visits">${c.visits} visits</span>`:''}
   <div class="muted">${fmtPhone(c.phone)}</div><div class="muted">${fmt(c.spent)} lifetime · last visit ${dt(c.last)}, ${tm(c.last)}</div></div>
  <button class="wa sm" data-phone="${c.phone}" data-name="${esc(c.name)}">WhatsApp</button></article>`).join('')
  :`<p class="empty">${all.length?'No customer matches that search.':'No customers yet. Add a WhatsApp number while taking payment and they will appear here.'}</p>`}
if($('clist'))$('clist').onclick=e=>{const b=e.target.closest('[data-phone]');if(!b)return;
 const msg=`Hi ${b.dataset.name||'there'}! Thank you for being our customer at ${SHOP}. Hope to see you again soon! 🙏`;
 open(`https://wa.me/${b.dataset.phone}?text=${encodeURIComponent(msg)}`,'_blank','noopener')};
if($('cq'))$('cq').oninput=renderCustomers;

/* ---------- coupons tab ---------- */
let editC=null,kType='pct';
function renderCoupons(){
 if(!$('cplist'))return;
 const l=[...coupons].sort((a,b)=>(couponLive(b)-couponLive(a))||b.id-a.id);
 $('cplist').innerHTML=l.length?l.map(c=>{const[s,t]=couponStatus(c),n=couponUses(c.code);return`<article class="kcard ${s}">
  <div class="kcode">${esc(c.code)}</div>
  <div class="kbody"><b>${esc(c.label||'Coupon')}</b><span class="pill ${s==='live'?'':'served'}">${t}</span>
   <div class="muted">${esc(couponRule(c))}</div><div class="muted">Used ${n}× · ${fmt(couponGiven(c.code))} given</div></div>
  <div class="kact"><button data-ca="toggle" data-cid="${c.id}">${c.on?'Switch off':'Switch on'}</button><button data-ca="edit" data-cid="${c.id}">Edit</button><button data-ca="del" data-cid="${c.id}" class="dng">Delete</button></div></article>`}).join('')
  :'<p class="empty">No coupons yet. Tap “+ New coupon”, for example INSTA10 for 10% off from your Instagram sale.</p>'}
function saveCoupons(){save();renderCoupons();renderBill()}
function openCoupon(c){editC=c||null;kType=c?c.type:'pct';
 $('cf').reset();$('cdTitle').textContent=c?'Edit coupon':'New coupon';
 if(c){$('kCode').value=c.code;$('kLabel').value=c.label||'';$('kVal').value=c.value;$('kMin').value=c.min||0;$('kCap').value=c.cap||0;$('kExp').value=c.exp||'';$('kLim').value=c.limit||0}
 setKType();$('cd').showModal()}
function setKType(){[...$('kType').children].forEach(x=>x.classList.toggle('on',x.dataset.t===kType));$('kCapBox').classList.toggle('hide',kType!=='pct')}
if($('kType'))$('kType').onclick=e=>{const b=e.target.closest('button');if(b){kType=b.dataset.t;setKType()}};
if($('kCode'))$('kCode').oninput=()=>{$('kCode').value=$('kCode').value.toUpperCase().replace(/[^A-Z0-9_-]/g,'')};
if($('addC'))$('addC').onclick=async()=>{if(await ownerOk('Create a coupon'))openCoupon()};
if($('cf'))$('cf').onsubmit=e=>{e.preventDefault();
 if(!e.submitter||e.submitter.value!=='ok'){$('cd').close();return}
 const code=$('kCode').value.trim().toUpperCase(),val=+$('kVal').value;
 if(code.length<2){toast('Coupon code needs at least 2 letters or numbers');return}
 if(coupons.some(x=>x.code===code&&(!editC||x.id!==editC.id))){toast('That code already exists');return}
 if(!(val>0)||(kType==='pct'&&val>100)){toast(kType==='pct'?'Percent must be between 1 and 100':'Enter a discount amount');return}
 const d={code,label:$('kLabel').value.trim(),type:kType,value:val,min:Math.max(0,+$('kMin').value||0),cap:kType==='pct'?Math.max(0,+$('kCap').value||0):0,exp:$('kExp').value,limit:Math.max(0,Math.floor(+$('kLim').value||0))};
 if(editC)Object.assign(editC,d);else coupons.push({id:Date.now(),on:true,...d});
 $('cd').close();saveCoupons();toast(editC?'Coupon updated':'Coupon '+code+' created')};
if($('cplist'))$('cplist').onclick=async e=>{const b=e.target.closest('[data-ca]');if(!b)return;const c=coupons.find(x=>x.id==b.dataset.cid);if(!c)return;
 if(!(await ownerOk('Change coupon '+c.code)))return;audit('Coupon '+b.dataset.ca,c.code);
 if(b.dataset.ca==='toggle'){c.on=!c.on;saveCoupons()}
 else if(b.dataset.ca==='edit')openCoupon(c);
 else if(confirm(`Delete coupon ${c.code}? Past bills that used it keep their discount.`)){coupons=coupons.filter(x=>x!==c);saveCoupons()}};

/* ---------- header + tabs ---------- */
function renderHeader(){
 const t=orders.filter(o=>dayKey(o.ts)===dayKey(Date.now())&&o.status!=='void');
 $('hToday').innerHTML=`<b>${t.length}</b> order${t.length===1?'':'s'} today · <b>${fmt(t.reduce((s,o)=>s+o.total,0)).replace('.00','')}</b>`}
const VIEWS=[...document.querySelectorAll('.view')].map(x=>x.id.slice(2)); // only the screens this page really has (the cashier page has just billing + orders)
function show(v){
 document.querySelectorAll('.view').forEach(x=>x.classList.toggle('hide',x.id!=='v-'+v));
 [...$('tabs').children].forEach(b=>{const on=b.dataset.v===v;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
 if(v==='orders')renderOrders();if(v==='customers')renderCustomers();if(v==='coupons')renderCoupons();updBar()}
$('tabs').onclick=e=>{const b=e.target.closest('[data-v]');if(b)show(b.dataset.v)};
function refresh(){renderHeader();const v=document.querySelector('.view:not(.hide)').id;if(v==='v-orders')renderOrders();if(v==='v-customers')renderCustomers();if(v==='v-coupons')renderCoupons();if(!$('step2').classList.contains('hide'))setDoneLabel()}

const tick=()=>{$('clock').textContent=new Date().toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});renderHeader()};tick();setInterval(tick,30000);
if($('addP'))$('addP').onclick=async()=>{if(await ownerOk('Add a menu item')){$('pf').reset();$('pd').showModal()}};
if($('pf'))$('pf').onsubmit=e=>{if(e.submitter&&e.submitter.value==='ok'){products.push({id:Date.now(),name:$('pn').value.trim(),cat:$('pc').value.trim(),price:+$('pp').value});save();renderMenu()}};
// Light / dark theme: follows the system until the cashier picks one, then remembers it
const darkNow=()=>(document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))==='dark';
const SUN='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>',MOON='<svg viewBox="0 0 24 24"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';
const themeLabel=()=>{const d=darkNow();$('theme').innerHTML=(d?SUN:MOON)+'<span class="tl">Theme</span>';$('theme').setAttribute('aria-label',d?'Switch to light theme':'Switch to dark theme');$('theme').title=d?'Light theme':'Dark theme'};
$('theme').onclick=()=>{const t=darkNow()?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('rb_theme',t)}catch(e){}themeLabel()};
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',themeLabel);
themeLabel();
renderMenu();renderBill();renderHeader();syncCust();
{const h=location.hash.slice(1);if(VIEWS.includes(h))show(h)}
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(VIEWS.includes(h))show(h)});
// phone: the "more" menu (Home, Kitchen, Reports, Settings, theme, language)
{const mb=$('moreBtn'),hm=$('hmore'),close=()=>{hm.classList.remove('open');mb.setAttribute('aria-expanded','false')};
 mb.onclick=e=>{e.stopPropagation();const o=hm.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
 document.addEventListener('click',e=>{if(!e.target.closest('#hmore'))close()})}

// pick up changes made from the admin dashboard (other tab) so this screen never overwrites them with old data
addEventListener('storage',e=>{try{
 if(e.key==='rb_coupons'){coupons=JSON.parse(e.newValue||'[]')||[];renderBill();refresh()}
 else if(e.key==='rb_orders'){orders=JSON.parse(e.newValue||'[]')||[];refresh()}
 else if(e.key==='rb_products'){products=JSON.parse(e.newValue||'[]')||[];renderMenu();renderBill()}
 else if(e.key==='rb_order'){orderNo=+e.newValue||1;renderBill()}
 else if(e.key==='rb_settings'){loadSettings();renderMenu();upiQR()}
}catch(x){}});

if('serviceWorker' in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
