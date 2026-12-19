(function(){
const K='foodhub_cart';
const get=()=>{try{return JSON.parse(localStorage.getItem(K))||[]}catch(e){return []}};
const save=c=>{try{localStorage.setItem(K,JSON.stringify(c))}catch(e){}};
window.FH={
  getCart:get, saveCart:save,
  count:()=>get().reduce((a,i)=>a+i.qty,0),
  add(name,price){const c=get();const f=c.find(i=>i.name===name);f?f.qty++:c.push({name,price,qty:1});save(c);FH.badge();},
  badge(){document.querySelectorAll('.fh-cart-link').forEach(a=>a.textContent='Cart ('+FH.count()+')');}
};
document.addEventListener('DOMContentLoaded',()=>{
  const nav=document.querySelector('nav');
  const a=document.createElement('a');a.href='cart.html';a.className='fh-cart-link';
  if(nav){
    if(!nav.querySelector('.fh-cart-link'))nav.appendChild(a);
  }else{
    a.style.cssText='position:fixed;right:16px;bottom:16px;background:#ff8500;color:#000;font:bold 16px Arial,sans-serif;padding:12px 18px;border-radius:24px;text-decoration:none;z-index:999';
    document.body.appendChild(a);
  }
  document.querySelectorAll('button').forEach(btn=>{
    if(btn.textContent.trim().toLowerCase()!=='order now'||btn.closest('header')||btn.dataset.fhDone)return;
    let card=btn.parentElement;
    while(card&&card!==document.body){
      if(card.querySelector('h1,h2,h3,h4,h5')&&/₹\s*[0-9]+/.test(card.textContent))break;
      card=card.parentElement;
    }
    if(!card||card===document.body)return;
    const h=card.querySelector('h3,h4,h5')||card.querySelector('h2');
    const m=/₹\s*([0-9]+)/.exec(card.textContent);
    if(!h||!m)return;
    const name=h.textContent.replace(/\s+/g,' ').trim(),price=parseInt(m[1],10);
    btn.dataset.fhDone='1';
    const b=document.createElement('button');
    b.className=btn.className;b.textContent='Add to Cart';b.style.display='block';b.style.margin='10px auto 0';
    b.onclick=()=>{FH.add(name,price);b.textContent='Added';setTimeout(()=>b.textContent='Add to Cart',1200);};
    btn.insertAdjacentElement('afterend',b);
  });
  const hero=document.querySelector('.hero');
  if(hero&&!document.getElementById('fh-offer')){
    const box=document.createElement('section');box.id='fh-offer';
    box.style.cssText='padding:20px 7%;background:#2a1a05;border-top:1px solid #ff8500;border-bottom:1px solid #ff8500;text-align:center;font-family:Arial,sans-serif';
    box.innerHTML='<div style="font-size:24px;font-weight:bold;color:#ff8500">30% OFF Coupon</div><div style="color:#ddd;margin-top:6px">On orders of ₹1000 or more. Only for the first 2 customers! Enter the code in your Cart.</div><div id="fh-codes" style="margin-top:12px"></div>';
    hero.insertAdjacentElement('afterend',box);
    const CODES=['FOOD30A','FOOD30B'];
    const draw=used=>{document.getElementById('fh-codes').innerHTML=CODES.map(c=>{const u=used[c];return '<span style="display:inline-block;margin:4px 6px;padding:10px 18px;border-radius:20px;font-weight:bold;letter-spacing:1px;'+(u?'background:#333;color:#aaa;text-decoration:line-through':'background:#ff8500;color:#000')+'">'+c+(u?' (used)':'')+'</span>';}).join('');};
    draw({});
    (async()=>{
      try{
        const base='https://www.gstatic.com/firebasejs/10.12.2/';
        const {initializeApp}=await import(base+'firebase-app.js');
        const {getFirestore,collection,onSnapshot}=await import(base+'firebase-firestore.js');
        const app=initializeApp({apiKey:"AIzaSyBeqTNSEAczlCYlwfkLrgnuuuIx62oVEV4",authDomain:"foodhub-8f5c4.firebaseapp.com",projectId:"foodhub-8f5c4",storageBucket:"foodhub-8f5c4.firebasestorage.app",messagingSenderId:"582858984190",appId:"1:582858984190:web:a2dc14a8c601ef509cf3af"},'offer');
        onSnapshot(collection(getFirestore(app),'coupons'),snap=>{const u={};snap.docs.forEach(d=>{if(d.data().used)u[d.id]=true;});draw(u);},()=>{});
      }catch(e){}
    })();
  }
  FH.badge();
});
})();
