const PAGES={
'About us':'<p>Sokna Shop offers phones, computers and watches. Browse by category, save favourites and build your order online.</p>',
'Contact us':'<p>Use the email, phone or social buttons at the bottom of the page to reach us.</p>',
'Terms & Conditions':'<p>Prices and availability may change. An order is accepted only after the shop confirms it. Please ask us about payment, delivery, returns and warranty before you buy.</p>',
'Privacy Policy':'<p>Your cart and wishlist are stored in your own browser. Details you type at checkout or sign-up are used only to handle your request, and reach us only if you send the email that opens.</p>'};
const mail=(subject,body)=>location.href=`mailto:${SHOP.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch{return[]}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let cart=load('cart'), wish=load('wish');
const find=id=>PRODUCTS.find(p=>p.id===+id);
const slug=p=>p.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
document.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&i.dataset.fb&&i.src!==i.dataset.fb)i.src=i.dataset.fb},true);
const img=(p,c='',alt=p.name)=>`<img class="${c}" src="${p.img}" data-fb="${p.art}" alt="${alt}" loading="lazy">`;
const money=n=>n+'$';
const params=new URLSearchParams(location.search), page=document.body.dataset.page;
const LOGO='https://www.pngall.com/wp-content/uploads/13/Shopify-Logo-PNG.png';

const nav=(href,t,k)=>`<li class="nav-item"><a class="nav-link ${page===k?'active':''}" href="${href}" ${page===k?'aria-current="page"':''}>${t}</a></li>`;
document.body.insertAdjacentHTML('afterbegin',`
<header class="site-nav"><nav class="navbar navbar-expand-lg" aria-label="Main"><div class="container-xl">
<a class="brand" href="full-couse.html" aria-label="Sokna Shop home"><i class="bi bi-bag-heart-fill"></i><span>SOKNA<b>SHOP</b></span></a>
<div class="nav-actions order-lg-last">
<button class="icon-btn" data-bs-toggle="offcanvas" data-bs-target="#wishlist" aria-label="Wishlist"><i class="bi bi-heart"></i><span id="wcount" class="count"></span></button>
<button class="icon-btn" data-bs-toggle="offcanvas" data-bs-target="#cart" aria-label="Open cart"><i class="bi bi-bag"></i><span id="count" class="count"></span></button>
<button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-label="Menu"><span class="navbar-toggler-icon"></span></button></div>
<div class="collapse navbar-collapse" id="menu"><ul class="navbar-nav mx-lg-auto">
${nav('full-couse.html','Home','home')}${nav('Product.html','Phones','phone')}${nav('Product-computer.html','Computers','computer')}
<li class="nav-item dropdown"><a class="nav-link dropdown-toggle ${page==='watch'?'active':''}" href="Product-watch.html" data-bs-toggle="dropdown" aria-expanded="false">Watches</a><ul class="dropdown-menu"><li><a class="dropdown-item" href="Product-watch.html">All watches</a></li><li><a class="dropdown-item" href="Product-watch.html?gender=men">Men</a></li><li><a class="dropdown-item" href="Product-watch.html?gender=women">Women</a></li></ul></li>
${nav('Product-audio.html','Audio','audio')}${nav('Product-accessories.html','Accessories','accessory')}</ul>
<form class="nav-search" role="search" action="Product.html" autocomplete="off"><i class="bi bi-search"></i><input type="search" name="q" placeholder="Search products" aria-label="Search products" required><div class="suggest" hidden></div></form></div></div></nav></header>
<div class="offcanvas offcanvas-end" tabindex="-1" id="wishlist"><div class="offcanvas-header"><h5>Your Wishlist</h5><button class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button></div><div class="offcanvas-body" id="wlist"></div></div>
<div class="offcanvas offcanvas-end" tabindex="-1" id="cart"><div class="offcanvas-header"><h5>Your Cart</h5><button class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button></div>
<div class="offcanvas-body d-flex flex-column"><div id="items" class="flex-grow-1 overflow-auto"></div><h5>Total: <span id="total"></span></h5><button class="btn btn-success" data-act="checkout">CHECKOUT</button></div></div>`);
document.body.insertAdjacentHTML('beforeend',`
<footer class="site-footer"><div class="container"><div class="row g-4">
<div class="col-lg-4"><a class="brand" href="full-couse.html"><i class="bi bi-bag-heart-fill"></i><span>SOKNA<b>SHOP</b></span></a><p class="mt-3">Phones, computers and watches, chosen with care and sold with friendly service.</p><div>${['facebook','twitter','instagram','envelope-at-fill','telegram','telephone-fill'].map(s=>`<button class="social" data-act="social" data-s="${s}" aria-label="${s.split('-')[0]}"><i class="bi bi-${s}"></i></button>`).join('')}</div></div>
<div class="col-6 col-lg-2"><h6>Shop</h6><ul><li><a href="Product.html">Phones</a></li><li><a href="Product-computer.html">Computers</a></li><li><a href="Product-watch.html">Watches</a></li><li><a href="Product-audio.html">Audio</a></li><li><a href="Product-accessories.html">Accessories</a></li></ul></div>
<div class="col-6 col-lg-2"><h6>Support</h6><ul>${Object.keys(PAGES).map(t=>`<li><button data-act="info">${t}</button></li>`).join('')}</ul></div>
<div class="col-lg-4"><h6>Stay in touch</h6>${SHOP.email?`<p><i class="bi bi-envelope me-2"></i>${SHOP.email}</p>`:''}${SHOP.phone?`<p><i class="bi bi-telephone me-2"></i>${SHOP.phone}</p>`:''}<p>Get news about new arrivals and offers.</p>
<form id="subscribe" class="input-group"><input type="email" class="form-control" placeholder="Your email" aria-label="Email" required><button class="btn btn-warning">Subscribe</button></form></div></div>
<div class="bottom"><span>&copy; ${new Date().getFullYear()} SOKNA SHOP. All Rights Reserved</span><span><button data-act="info">Terms & Conditions</button> · <button data-act="info">Privacy Policy</button></span></div></div></footer>
<div class="modal fade" id="modal" tabindex="-1"><div class="modal-dialog modal-dialog-centered"><div class="modal-content"><div class="modal-header"><h5 id="mt"></h5><button class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div><div class="modal-body" id="mb"></div></div></div></div>`);
const modal=(title,html,lg)=>{$('#modal .modal-dialog').classList.toggle('modal-lg',!!lg);$('#mt').textContent=title;$('#mb').innerHTML=html;bootstrap.Modal.getOrCreateInstance('#modal').show()};


const card=p=>`<div class="col-lg-3 col-6 mb-3 product" data-id="${p.id}"><div class="card h-100 p-3">
<a href="single-product.html?id=${p.id}">${img(p)}</a><div class="card-body pb-5"><h5>${p.name}</h5><p class="small text-muted mb-1">${p.tag||''}</p><del class="badge bg-danger">${money(p.old)}</del> <span class="badge bg-success">${money(p.price)}</span>
<div class="detail"><i class="fa-solid fa-magnifying-glass" data-act="view" role="button" tabindex="0" aria-label="Quick view"></i><i class="${wish.includes(p.id)?'fa-solid text-danger':'fa-regular'} fa-heart" data-act="wish" role="button" tabindex="0" aria-label="Wishlist"></i><i class="fa-solid fa-cart-shopping" data-act="add" role="button" tabindex="0" aria-label="Add to cart"></i></div></div></div></div>`;
const qty=`<div class="input-group my-3" style="width:140px"><button class="btn btn-danger" data-act="step" data-d="-1">-</button><input class="form-control text-center qty" value="1" readonly><button class="btn btn-success" data-act="step" data-d="1">+</button></div>`;
const info=p=>`<p><del class="badge bg-danger">${money(p.old)}</del> <span class="badge bg-success">${money(p.price)}</span></p>${p.colors?'<div class="mb-2">Color: '+Object.entries(p.colors).map(([n,c],k)=>`<label class="me-3"><input type="radio" name="color" value="${n}" ${k?'':'checked'}> <span class="d-inline-block rounded-circle align-middle" style="width:24px;height:24px;background:${c}"></span> ${n}</label>`).join('')+'</div>':''}<p>Brand: ${p.brand}</p>${qty}<button class="btn btn-primary" data-act="add">Add to cart</button>`;

function renderCart(){
  cart=cart.filter(i=>find(i.id));
  $('#items').innerHTML=cart.map((i,k)=>{const p=find(i.id);return `<div class="cart-item" data-id="${p.id}" data-k="${k}">${img(p)}<div class="cart-item-details"><h6>${p.name}</h6><p>${i.c?i.c+', ':''}${money(p.price)} × ${i.n}</p></div>
  <button class="btn btn-sm btn-light" data-act="change" data-d="-1">-</button><button class="btn btn-sm btn-light" data-act="change" data-d="1">+</button><button class="btn btn-sm btn-danger" data-act="remove">Remove</button></div>`}).join('')||'<p>Your cart is empty.</p>';
  $('#total').textContent=money(cart.reduce((s,i)=>s+find(i.id).price*i.n,0));
  $('#count').textContent=cart.reduce((s,i)=>s+i.n,0)||'';
  save('cart',cart);
}
function renderWish(){
  wish=wish.filter(find);save('wish',wish);
  $('#wcount').textContent=wish.length||'';
  $('#wlist').innerHTML=wish.map(id=>{const p=find(id);return `<div class="cart-item" data-id="${id}">${img(p)}<div class="cart-item-details"><h6><a href="single-product.html?id=${id}">${p.name}</a></h6><p>${money(p.price)}</p></div><button class="btn btn-sm btn-success" data-act="add">Add</button><button class="btn btn-sm btn-outline-danger" data-act="wish" aria-label="Remove">&times;</button></div>`}).join('')||'<p>Tap the heart on a product to save it here.</p>';
}
function add(id,n,c=''){const i=cart.find(i=>i.id===id&&(i.c||'')===c);i?i.n+=n:cart.push({id,n,c});renderCart()}

document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;
  const id=+b.closest('[data-id]')?.dataset.id, a=b.dataset.act, p=find(id);
  if(a==='add'){const box=b.closest('[data-id]');add(id,+($('.qty',box)?.value||1),$('[name=color]:checked',box)?.value||p.colors&&Object.keys(p.colors)[0]||'');bootstrap.Toast.getOrCreateInstance('#toast').show()}
  if(a==='step'){const i=$('.qty',b.parentNode);i.value=Math.max(1,+i.value+ +b.dataset.d)}
  if(a==='change'){const i=cart[b.closest('[data-k]').dataset.k];i.n=Math.max(1,i.n+ +b.dataset.d);renderCart()}
  if(a==='remove'){cart.splice(b.closest('[data-k]').dataset.k,1);renderCart()}
  if(a==='wish'){const on=!wish.includes(id);wish=on?[...wish,id]:wish.filter(x=>x!==id);renderWish();$$(`.product[data-id="${id}"] [data-act=wish]`).forEach(h=>h.className=`${on?'fa-solid text-danger':'fa-regular'} fa-heart`)}
  if(a==='view')modal(p.name,`<div data-id="${id}">${img(p,'image-modal')}<p class="text-muted">${p.tag}</p>${info(p)}<p><a href="single-product.html?id=${id}">View product detail</a></p></div>`);
  if(a==='info')modal(b.textContent,PAGES[b.textContent]);
  if(a==='social'){const s=b.dataset.s, url=s.startsWith('envelope')?SHOP.email&&'mailto:'+SHOP.email:s.startsWith('telephone')?SHOP.phone&&'tel:'+SHOP.phone:SHOP[s];url?window.open(url,'_blank','noopener'):modal('Coming soon','<p>This contact option is not available yet.</p>')}
  if(a==='checkout'){if(!cart.length)return modal('Checkout','<p>Your cart is empty.</p>');
    bootstrap.Offcanvas.getInstance('#cart')?.hide();
    modal('Checkout',`<form id="order"><input class="form-control mb-2" placeholder="Name" pattern=".*\\S.*" required><input class="form-control mb-2" type="tel" placeholder="Phone" pattern="[0-9+ ]{8,}" required><textarea class="form-control mb-2" placeholder="Delivery address" required></textarea><p>Total: ${$('#total').textContent}</p><button class="btn btn-success">Place order</button></form>`)}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('i[data-act]'))e.target.click()});
document.addEventListener('submit',e=>{
  if(e.target.id==='order'){e.preventDefault();
    if(!SHOP.email){$('#mb').textContent='Online ordering is not open yet, so your order was not sent. Your cart has been kept.';return}
    const who=$$('input,textarea',e.target).map(x=>x.value).join('\n');
    mail('New order',who+'\n\n'+cart.map(i=>`${i.n} x ${find(i.id).name} ${i.c||''}`).join('\n')+'\nTotal: '+$('#total').textContent);
    $('#mb').textContent='Your email app should open. Press Send there to place the order. Your cart is kept until you remove the items.'}
  if(e.target.id==='subscribe'){e.preventDefault();
    if(!SHOP.email)return modal('Subscribe','<p>Sign-up is not open yet.</p>');
    mail('Subscribe',e.target.querySelector('input').value);e.target.reset()}
});
document.body.insertAdjacentHTML('beforeend','<div class="toast-container position-fixed bottom-0 end-0 p-3"><div id="toast" class="toast text-bg-success" data-bs-delay="1500"><div class="toast-body">Added to cart</div></div></div>');

const main=$('#app');
if(page in CATS){
  const q=(params.get('q')||'').trim().toLowerCase(), gender=params.get('gender');
  const brands=[...new Set(PRODUCTS.map(p=>p.brand))];
  main.innerHTML=`<div class="d-flex justify-content-between my-4"><h5 id="title"></h5><select id="sort" class="form-select w-auto" aria-label="Sort by"><option value="new">Newest</option><option value="old">Oldest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
  <div class="row"><aside class="col-md-3"><div class="card card-body mb-3"><b>Category</b>${['all',...Object.keys(CATS)].map(c=>`<label><input type="radio" name="cat" value="${c}" ${c===(q?'all':page)?'checked':''}> ${CATS[c]||'All'}</label>`).join('')}<b class="mt-3">Brand</b>${brands.map(b=>`<label><input type="checkbox" name="brand" value="${b}"> ${b}</label>`).join('')}</div></aside><div class="col-md-9"><div class="row" id="grid"></div></div></div>`;
  const draw=()=>{const c=$('[name=cat]:checked').value, bs=$$('[name=brand]:checked').map(x=>x.value), s=$('#sort').value;
    const list=PRODUCTS.filter(p=>(c==='all'||p.cat===c)&&(!bs.length||bs.includes(p.brand))&&(!gender||p.cat!=='watch'||p.gender===gender)&&(p.name+' '+p.brand+' '+p.tag).toLowerCase().includes(q))
      .sort((a,b)=>s==='low'?a.price-b.price:s==='high'?b.price-a.price:s==='old'?a.id-b.id:b.id-a.id);
    $('#title').textContent=q?`Results for “${q}” (${list.length})`:`${list.length} products`;
    $('#grid').innerHTML=list.map(card).join('')||'<p>No products found.</p>'};
  main.addEventListener('change',draw);draw();
}
if(page==='home'){
  $('#grid').innerHTML=PRODUCTS.map(card).join('');
  $$('.categary-data').forEach((el,i)=>{el.style.cursor='pointer';el.onclick=()=>location.href=['Product.html','Product-computer.html','Product-watch.html'][i]});
}
if(page==='detail'){
  const p=find(params.get('id'))||PRODUCTS[0];document.title=p.name+' | Sokna Shop';
  const list={phone:'Product.html',computer:'Product-computer.html',watch:'Product-watch.html',audio:'Product-audio.html',accessory:'Product-accessories.html'}[p.cat];
  main.innerHTML=`<nav class="my-3 small"><a href="full-couse.html">Home</a> / <a href="${list}">${CATS[p.cat]}</a> / ${p.name}</nav>
  <div class="row g-4 my-2" data-id="${p.id}"><div class="col-md-6"><div class="zoom-box" id="zoom" title="Click to enlarge">${img(p,'')}</div><p class="text-muted small text-center mt-1">Hover to zoom, click to enlarge</p>
  <div id="thumbs" class="d-flex gap-2 justify-content-center"></div></div>
  <div class="col-md-6"><h2>${p.name}</h2><p class="lead">${p.tag}</p>${info(p)}</div></div>
  <div class="row g-4 my-4"><div class="col-md-7"><h4>Description</h4><p>${p.desc}</p></div><div class="col-md-5"><h4>Specifications</h4><table class="table table-sm"><tbody>${[['Brand',p.brand],...p.specs].map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table></div></div>
  <h4 class="mt-4">Related products</h4><div class="row">${PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4).map(card).join('')}</div>`;
  $$('[name=color]',main).forEach(r=>r.onchange=()=>{const z=$('#zoom img');if(z.src.startsWith('data:'))z.src=art(p.type,p.colors[r.value])});
  const th=$('#thumbs'),tn=(s,c)=>`<img class="small-product ${c}" src="${s}" alt="" role="button" tabindex="0" width="64" height="64" style="object-fit:cover">`;
  [2,3,4].forEach(n=>{const s=`photos/${slug(p)}-${n}.jpg`,i=new Image();i.onload=()=>{if(!th.children.length)th.insertAdjacentHTML('beforeend',tn($('#zoom img').src,'active'));th.insertAdjacentHTML('beforeend',tn(s,''))};i.src=s});
  $('#zoom').onclick=()=>modal(p.name,`<img class="w-100" src="${$('#zoom img').src}" alt="${p.name}">`,true);
}
renderCart();renderWish();
document.addEventListener('click',e=>{const t=e.target.closest('.small-product');if(!t)return;$('#zoom img').src=t.src;$$('.small-product').forEach(x=>x.classList.toggle('active',x===t))});
document.addEventListener('mousemove',e=>{const z=e.target.closest('.zoom-box');if(!z)return;const r=z.getBoundingClientRect();z.style.setProperty('--x',(e.clientX-r.left)/r.width*100+'%');z.style.setProperty('--y',(e.clientY-r.top)/r.height*100+'%')});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.small-product'))e.target.click()});

const sf=$('.nav-search'),sg=$('.suggest'),si=$('input',sf);
if(new URLSearchParams(location.search).get('q'))si.value=params.get('q');
si.oninput=()=>{const q=si.value.trim().toLowerCase();
  const r=q?PRODUCTS.filter(p=>(p.name+' '+p.brand+' '+p.tag).toLowerCase().includes(q)).slice(0,5):[];
  sg.hidden=!r.length;sg.innerHTML=r.map(p=>`<a href="single-product.html?id=${p.id}">${img(p)}<span>${p.name}<small>${CATS[p.cat]} · ${money(p.price)}</small></span></a>`).join('')};
document.addEventListener('click',e=>{if(!sf.contains(e.target))sg.hidden=true;
  if(e.target.closest('.navbar-collapse .nav-link:not(.dropdown-toggle), .navbar-collapse .dropdown-item'))bootstrap.Collapse.getInstance('#menu')?.hide()});
si.onkeydown=e=>{if(e.key==='Escape')sg.hidden=true;if(e.key==='ArrowDown')$('a',sg)?.focus()};
sg.onkeydown=e=>{const l=[...$$('a',sg)],i=l.indexOf(document.activeElement);if(e.key==='ArrowDown'){l[i+1]?.focus();e.preventDefault()}if(e.key==='ArrowUp'){(l[i-1]||si).focus();e.preventDefault()}};
const onScroll=()=>$('.site-nav').classList.toggle('scrolled',scrollY>10);onScroll();addEventListener('scroll',onScroll,{passive:true});
