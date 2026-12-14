const catalogue=[
{name:'Everyday Runner',desc:'Lightweight comfort for everyday miles',price:2499},
{name:'Court Classic',desc:'A clean court-inspired essential',price:2199},
{name:'Street Pace',desc:'A versatile sneaker for city days',price:2799},
{name:'Cloud Walk',desc:'Soft cushioning, easy movement',price:2399},
{name:'Retro Track',desc:'A vintage look with a modern feel',price:2699},
{name:'Daily Flex',desc:'Your everyday go-to pair',price:1999}
];
function getCart(){try{return JSON.parse(localStorage.getItem('welrodCart')||'[]')}catch(e){return []}}
function saveCart(c){localStorage.setItem('welrodCart',JSON.stringify(c));updateCounts()}
function updateCounts(){let n=getCart().reduce((s,x)=>s+x.qty,0);document.querySelectorAll('.cart-count').forEach(el=>el.textContent=n)}
updateCounts();
document.querySelectorAll('.size').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.size').forEach(x=>x.classList.remove('selected'));b.classList.add('selected')}));
const add=document.getElementById('add-to-cart');
if(add){const id=Math.max(0,Math.min(5,Number(new URLSearchParams(location.search).get('item')||0)));const p=catalogue[id];document.getElementById('product-name').textContent=p.name;document.getElementById('product-desc').textContent=p.desc;document.getElementById('product-price').textContent='₹'+p.price.toLocaleString('en-IN');add.addEventListener('click',()=>{let c=getCart(),size=document.querySelector('.size.selected')?.textContent||'8',found=c.find(x=>x.id===id&&x.size===size);if(found)found.qty++;else c.push({id,size,qty:1});saveCart(c);document.getElementById('added-notice').style.display='block'})}
const shop=document.getElementById('shop-products');
if(shop){document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');let f=b.dataset.filter;document.querySelectorAll('#shop-products .product-card').forEach((card,i)=>{let tags=['New','Bestseller','Popular','','','Value pick'];card.style.display=f==='all'||tags[i]===f?'':'none'})}))}
const cartRoot=document.getElementById('cart-items');
if(cartRoot){function renderCart(){let c=getCart();if(!c.length){cartRoot.innerHTML='<div class="empty">Your bag is empty. <a class="text-link" href="shop.html">Find your pair →</a></div>';document.getElementById('cart-summary').innerHTML='';return}let total=0;cartRoot.innerHTML=c.map((x,i)=>{let p=catalogue[x.id],sum=p.price*x.qty;total+=sum;return `<div class="cart-row"><div><strong>${p.name}</strong><div class="subtle">UK size ${x.size} · ₹${p.price.toLocaleString('en-IN')} each</div></div><div class="qty">Qty: ${x.qty}</div><div><strong>₹${sum.toLocaleString('en-IN')}</strong> &nbsp; <button onclick="removeItem(${i})">Remove</button></div></div>`}).join('');document.getElementById('cart-summary').innerHTML=`<div style="display:flex;justify-content:space-between;max-width:420px;margin-left:auto;font-size:18px;font-weight:800"><span>Subtotal</span><span>₹${total.toLocaleString('en-IN')}</span></div><p class="subtle" style="text-align:right">Shipping and taxes calculated at checkout.</p><div style="text-align:right"><button class="btn" onclick="alert('This is a static demo website. Connect a payment provider to accept orders.')">Continue to checkout</button></div>`}window.removeItem=function(i){let c=getCart();c.splice(i,1);saveCart(c);renderCart()};renderCart()}
