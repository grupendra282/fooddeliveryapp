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
  if(nav&&!nav.querySelector('.fh-cart-link')){const a=document.createElement('a');a.href='cart.html';a.className='fh-cart-link';nav.appendChild(a);}
  document.querySelectorAll('.food-card').forEach(card=>{
    const info=card.querySelector('.food-info');if(!info)return;
    const name=info.querySelector('h3').textContent.trim();
    const price=parseInt(info.querySelector('.price').textContent.replace(/[^0-9]/g,''),10);
    const b=document.createElement('button');
    b.textContent='Add to Cart';b.style.display='block';b.style.margin='10px auto 0';
    b.onclick=()=>{FH.add(name,price);b.textContent='Added';setTimeout(()=>b.textContent='Add to Cart',1200);};
    info.appendChild(b);
  });
  FH.badge();
});
})();
