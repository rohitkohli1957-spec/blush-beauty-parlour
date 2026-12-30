
const PRODUCTS = [
  {
    "id": "P001",
    "name": "Everyday Wireless Headphones",
    "category": "Electronics",
    "price_paise": 249900,
    "icon": "🎧",
    "description": "Comfortable over-ear headphones for daily listening.",
    "currency": "INR"
  },
  {
    "id": "P002",
    "name": "Pocket Bluetooth Speaker",
    "category": "Electronics",
    "price_paise": 129900,
    "icon": "🔊",
    "description": "Compact portable speaker for music on the move.",
    "currency": "INR"
  },
  {
    "id": "P003",
    "name": "Smart Fitness Band",
    "category": "Electronics",
    "price_paise": 199900,
    "icon": "⌚",
    "description": "Simple activity tracking and notifications.",
    "currency": "INR"
  },
  {
    "id": "P004",
    "name": "Hydration Water Bottle",
    "category": "Lifestyle",
    "price_paise": 59900,
    "icon": "💧",
    "description": "Reusable stainless-steel 750 ml bottle.",
    "currency": "INR"
  },
  {
    "id": "P005",
    "name": "Canvas Travel Backpack",
    "category": "Lifestyle",
    "price_paise": 149900,
    "icon": "🎒",
    "description": "Everyday 20 litre backpack with laptop pocket.",
    "currency": "INR"
  },
  {
    "id": "P006",
    "name": "Ceramic Coffee Mug",
    "category": "Home",
    "price_paise": 34900,
    "icon": "☕",
    "description": "Handy 350 ml ceramic mug.",
    "currency": "INR"
  },
  {
    "id": "P007",
    "name": "Desk Plant",
    "category": "Home",
    "price_paise": 49900,
    "icon": "🪴",
    "description": "Decorative artificial plant in a compact pot.",
    "currency": "INR"
  },
  {
    "id": "P008",
    "name": "Gentle Face Wash",
    "category": "Beauty",
    "price_paise": 29900,
    "icon": "🧴",
    "description": "Demo skincare product, 100 ml.",
    "currency": "INR"
  },
  {
    "id": "P009",
    "name": "Hair Styling Brush",
    "category": "Beauty",
    "price_paise": 39900,
    "icon": "🪮",
    "description": "Lightweight styling brush.",
    "currency": "INR"
  },
  {
    "id": "P010",
    "name": "Dark Chocolate Gift Box",
    "category": "Grocery",
    "price_paise": 79900,
    "icon": "🍫",
    "description": "Assorted chocolate gift box, 200 g.",
    "currency": "INR"
  }
];
const HTML = "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Demo Commerce • MCP Sandbox</title><meta name=\"description\" content=\"Try a demo e-commerce store and order through ChatGPT tools.\"><style>\n:root{--ink:#19212d;--muted:#697586;--accent:#135d52;--border:#e1e7e7;--cream:#f3f7f5}*{box-sizing:border-box}body{margin:0;color:var(--ink);background:var(--cream);font:16px/1.5 system-ui,-apple-system,\"Segoe UI\",sans-serif}header{background:#102f2b;color:white}header>div{max-width:1160px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:16px 20px}header strong{font-size:20px;letter-spacing:-.04em}header span{font-size:13px;color:#bcdad3}.shell{max-width:1160px;margin:auto;padding:30px 20px 50px}.hero{border-radius:20px;background:linear-gradient(135deg,#0f443e,#217d6c);padding:28px;color:white;display:flex;justify-content:space-between;gap:20px;align-items:center}.hero h1{font-size:clamp(2rem,4vw,3.4rem);letter-spacing:-.055em;line-height:1.04;margin:0 0 8px}.hero p{margin:0;color:#cfe9e2;max-width:640px}.hero .badge{white-space:nowrap;background:#ffffff21;padding:10px 15px;border-radius:14px;font-weight:700;font-size:14px}.notice{margin:16px 0;padding:11px 15px;background:#fff8db;border:1px solid #e8d69b;border-radius:10px;color:#66521e;font-size:14px}.layout{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:20px;align-items:start}.panel,.product{background:#fff;border:1px solid var(--border);border-radius:15px;overflow:hidden}.cataloghead{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:6px 0 12px}.cataloghead h2,.panel h2{margin:0;font-size:21px;letter-spacing:-.035em}.controls{display:flex;gap:8px;margin-bottom:12px}input,select{font:inherit;border:1px solid #cad7d3;border-radius:9px;padding:10px;min-width:0;color:var(--ink);background:white}input{flex:1;width:100%}button{border:0;border-radius:9px;padding:10px 13px;background:var(--accent);color:white;font:inherit;font-weight:700;cursor:pointer}button:disabled{opacity:.48;cursor:not-allowed}button.secondary{background:#e9f2ef;color:#145a4f}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.product .art{height:110px;background:linear-gradient(145deg,#e4f3ee,#f0f6f4);display:grid;place-items:center;font-size:52px}.product .body{padding:12px}.product h3{margin:4px 0;font-size:15px;line-height:1.3;min-height:39px}.muted{color:var(--muted);font-size:13px}.product p{margin:5px 0 9px;font-size:13px;color:var(--muted);min-height:38px}.price{font-size:18px;font-weight:800;margin:4px 0}.product button{width:100%;font-size:14px}.panel{padding:16px;margin-bottom:14px}.panel h2{margin-bottom:9px}.cartrow{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding:12px 0;border-bottom:1px solid var(--border);font-size:14px}.qty{display:flex;align-items:center;gap:6px}.qty button{padding:4px 9px;font-size:14px}.total{display:flex;justify-content:space-between;margin:12px 0;font-weight:800}.full{width:100%}.ref{font-family:ui-monospace,monospace;overflow-wrap:anywhere;color:#4e6a63;font-size:11px}.refbox{background:#f0f6f4;padding:10px;border-radius:9px;margin:12px 0}.lookup{display:flex;gap:7px}.lookup input{font-size:13px}.info{min-height:24px;font-size:13px;color:#326b5f}.error{color:#a93232}.order{background:#e8f5ea;border-radius:9px;padding:11px;margin-top:10px;font-size:14px;overflow-wrap:anywhere}.order button{margin-top:7px}.foot{padding:22px 0;font-size:13px;color:var(--muted)}@media(max-width:850px){.layout{grid-template-columns:1fr 285px}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:650px){.shell{padding:17px 12px}.layout{display:flex;flex-direction:column}.layout>section,.layout>aside{width:100%}.hero{flex-direction:column;align-items:flex-start;padding:22px}.hero .badge{white-space:normal}.controls{flex-wrap:wrap}.controls input{min-width:180px}.product .art{height:90px}.product .body{padding:10px}.grid{gap:9px}.cataloghead{align-items:flex-start}.panel{padding:14px}} </style></head><body>\n<header><div><strong>DEMO COMMERCE</strong><span>MCP-enabled • Sandbox only</span></div></header><main class=\"shell\"><section class=\"hero\"><div><h1>Shop by chat.<br>Track on the web.</h1><p>Browse the demo catalog here or use the Demo Commerce plugin in ChatGPT. Both use the same live cart and order backend.</p></div><div class=\"badge\">₹ INR · Test store</div></section><div class=\"notice\">SIMULATION: All products, prices and orders are fictional. No payment, shipping or real purchase.</div><div class=\"layout\"><section><div class=\"cataloghead\"><h2>Products</h2><span class=\"muted\" id=\"count\">Loading…</span></div><div class=\"controls\"><input id=\"search\" aria-label=\"Search products\" placeholder=\"Search headphones, coffee, beauty…\"><select id=\"category\" aria-label=\"Category\"><option value=\"\">All categories</option><option>Electronics</option><option>Lifestyle</option><option>Home</option><option>Beauty</option><option>Grocery</option></select></div><div id=\"catalog\" class=\"grid\"></div></section><aside><section class=\"panel\"><h2>Your demo cart</h2><div id=\"cart\">Create or load a cart.</div><div id=\"cartActions\" hidden><div class=\"total\"><span>Demo total</span><span id=\"total\">₹0</span></div><button id=\"checkout\" class=\"full\" disabled>Place demo order</button><div class=\"refbox\"><b>Cart reference</b><div id=\"cartRef\" class=\"ref\"></div><button id=\"copyCart\" class=\"secondary\" type=\"button\">Copy cart ID</button></div></div><button id=\"newCart\" class=\"secondary full\">Start new cart</button><div class=\"info\" id=\"status\" role=\"status\" aria-live=\"polite\"></div></section><section class=\"panel\"><h2>Connect ChatGPT cart</h2><p class=\"muted\">Paste the cart ID returned by the plugin to see the same basket.</p><div class=\"lookup\"><input id=\"loadCartId\" aria-label=\"Cart ID\" placeholder=\"Paste cart ID\"><button id=\"loadCart\">Load</button></div></section><section class=\"panel\"><h2>Find a demo order</h2><p class=\"muted\">Paste an order reference from ChatGPT or the website.</p><div class=\"lookup\"><input id=\"orderId\" aria-label=\"Order reference\" placeholder=\"Paste order ID\"><button id=\"lookupOrder\">Find</button></div><div id=\"orderResult\"></div></section></aside></div><p class=\"foot\">MCP tools: search products, create and view cart, set item quantities, place simulated order, and find order. No financial details or delivery address are collected.</p></main>\n<script type=\"module\">\nconst $=id=>document.getElementById(id), currency=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(n/100);\nlet cartId=localStorage.getItem('demo-commerce-cart'), cart=null, catalog=[], busy=false;\nconst status=(t,error=false)=>{$('status').textContent=t;$('status').className='info'+(error?' error':'')};\nconst node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};\nasync function api(name,args={}){const r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,arguments:args})});const o=await r.json();if(!r.ok||o.error)throw Error(o.error||'Request failed');return o;}\nfunction drawCatalog(){const q=$('search').value.trim().toLowerCase(),c=$('category').value;const filtered=catalog.filter(p=>(!c||p.category===c)&&(!q||(p.name+' '+p.category+' '+p.description).toLowerCase().includes(q)));$('count').textContent=filtered.length+' items';$('catalog').replaceChildren(...filtered.map(p=>{const card=node('article',undefined,'product'),art=node('div',p.icon,'art'),body=node('div',undefined,'body');const add=node('button','Add to cart');add.disabled=busy;add.onclick=async()=>run(async()=>{await ensureCart();cart=await api('add_to_cart',{cart_id:cartId,product_id:p.id,quantity:1});renderCart();status(p.name+' added.');});body.append(node('div',p.category,'muted'),node('h3',p.name),node('p',p.description),node('div',currency(p.price_paise),'price'),add);card.append(art,body);return card;}));}\nasync function ensureCart(){if(!cart||cart.state!=='open'){cart=await api('create_cart');cartId=cart.cart_id;localStorage.setItem('demo-commerce-cart',cartId);renderCart();}}\nfunction renderCart(){const box=$('cart');$('cartActions').hidden=!cart;box.replaceChildren();if(!cart){box.textContent='Your cart is empty.';return;}if(!cart.items.length)box.append(node('p','No items yet.','muted'));else for(const p of cart.items){const row=node('div',undefined,'cartrow'),left=node('div');left.append(node('b',p.name),node('div',currency(p.line_total_paise),'muted'));const qty=node('div',undefined,'qty'),minus=node('button','−','secondary'),plus=node('button','+','secondary');minus.setAttribute('aria-label','Decrease '+p.name);plus.setAttribute('aria-label','Increase '+p.name);minus.disabled=plus.disabled=busy||cart.state!=='open';minus.onclick=()=>setQty(p.product_id,p.quantity-1);plus.onclick=()=>setQty(p.product_id,p.quantity+1);qty.append(minus,node('span',String(p.quantity)),plus);row.append(left,qty);box.append(row);} $('total').textContent=currency(cart.total_paise);$('cartRef').textContent=cart.cart_id;$('checkout').disabled=busy||cart.state!=='open'||!cart.items.length;if(cart.state==='ordered')box.append(node('p','This cart has already been ordered.','muted'));}\nasync function run(fn){if(busy)return;busy=true;try{drawCatalog();renderCart();await fn()}catch(e){status(e.message,true)}finally{busy=false;drawCatalog();renderCart()}}\nfunction setQty(id,n){run(async()=>{cart=await api('set_cart_item',{cart_id:cartId,product_id:id,quantity:n});renderCart();status('Cart updated.')})}\nfunction showOrder(o){const d=node('div',undefined,'order');d.append(node('b','TEST ORDER CONFIRMED'),node('div','Order ID: '+o.order_id,'ref'),node('div','Total: '+currency(o.total_paise)),node('div','No payment collected. No delivery will occur.','muted'));for(const i of o.items)d.append(node('div',i.quantity+' × '+i.name));const copy=node('button','Copy order ID','secondary');copy.onclick=()=>navigator.clipboard.writeText(o.order_id).catch(()=>status('Copy this reference from the order box.'));d.append(copy);$('orderResult').replaceChildren(d);}\n$('search').oninput=drawCatalog;$('category').onchange=drawCatalog;\n$('newCart').onclick=()=>run(async()=>{cart=await api('create_cart');cartId=cart.cart_id;localStorage.setItem('demo-commerce-cart',cartId);renderCart();status('New demo cart created.')});\n$('loadCart').onclick=()=>run(async()=>{const id=$('loadCartId').value.trim();cart=await api('get_cart',{cart_id:id});cartId=cart.cart_id;localStorage.setItem('demo-commerce-cart',cartId);renderCart();status('Shared cart loaded.')});\n$('checkout').onclick=()=>{if(!cart||!cart.items.length)return;if(!confirm('Place a SIMULATED order for '+currency(cart.total_paise)+'? No payment or delivery.'))return;run(async()=>{const order=await api('place_demo_order',{cart_id:cartId,confirmed:true});cart=await api('get_cart',{cart_id:cartId});$('orderId').value=order.order_id;showOrder(order);status('Simulated order placed.');});};\n$('copyCart').onclick=()=>{if(cartId)navigator.clipboard.writeText(cartId).then(()=>status('Cart ID copied.')).catch(()=>status('Select and copy the reference above.'));};\n$('lookupOrder').onclick=()=>run(async()=>showOrder(await api('get_order',{order_id:$('orderId').value.trim()})));\nasync function init(){try{catalog=(await api('search_products')).products;drawCatalog();const p=new URLSearchParams(location.search);const incoming=p.get('cart')||cartId;if(incoming){try{cart=await api('get_cart',{cart_id:incoming});cartId=cart.cart_id;localStorage.setItem('demo-commerce-cart',cartId);}catch(e){status('Could not load that cart. Start a new one.',true)}}renderCart();if(p.get('order')){$('orderId').value=p.get('order');try{showOrder(await api('get_order',{order_id:p.get('order')}))}catch(e){status(e.message,true)}}}catch(e){status(e.message,true)}}init();\n</script></body></html>";
const productMap = new Map(PRODUCTS.map(p=>[p.id,p]));
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const ERROR=(message,status=400)=>Object.assign(new Error(message),{status});
const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(n/100);
const uuid=(value,field)=>{if(typeof value!=='string'||!UUID.test(value))throw ERROR('Invalid '+field);return value.toLowerCase()};
const qty=(n,allowZero)=>{if(!Number.isInteger(n)||n<(allowZero?0:1)||n>10)throw ERROR('Quantity must be '+(allowZero?'0':'1')+'–10');return n};
const product=id=>{const p=productMap.get(id);if(!p)throw ERROR('Product not found',404);return p};
const lines=items=>Object.entries(items).map(([id,quantity])=>{const p=product(id);return {product_id:id,name:p.name,quantity,unit_price_paise:p.price_paise,line_total_paise:p.price_paise*quantity,currency:'INR'}});
const total=items=>items.reduce((sum,i)=>sum+i.line_total_paise,0);
const origin=req=>new URL(req.url).origin;
function cartPayload(row,base){const items=lines(JSON.parse(row.items));return {cart_id:row.id,state:row.state,items,total_paise:total(items),total_display:money(total(items)),currency:'INR',demo:true,cart_url:base+'/?cart='+encodeURIComponent(row.id)}}
function orderPayload(row,base){return {order_id:row.id,cart_id:row.cart_id,items:JSON.parse(row.snapshot),total_paise:row.total_paise,total_display:money(row.total_paise),currency:'INR',status:'DEMO_CONFIRMED',created_at:row.created_at,demo:true,payment_collected:false,delivery:false,order_url:base+'/?order='+encodeURIComponent(row.id)}}
const getCartRow=async(db,id)=>{const row=await db.prepare('SELECT id, items, state, version FROM carts WHERE id=?').bind(uuid(id,'cart_id')).first();if(!row)throw ERROR('Cart not found',404);return row};
const getOrderRow=async(db,id)=>{const r=await db.prepare('SELECT * FROM orders WHERE id=?').bind(uuid(id,'order_id')).first();if(!r)throw ERROR('Order not found',404);return r};
const byCart=async(db,id)=>db.prepare('SELECT * FROM orders WHERE cart_id=?').bind(id).first();
const toolArgs=(name,properties,required,description,readOnlyHint,idempotentHint=false)=>({name,description,inputSchema:{type:'object',properties,required,additionalProperties:false},annotations:{readOnlyHint,destructiveHint:false,idempotentHint,openWorldHint:false}});
const cartID={type:'string',description:'The UUID returned by create_cart or shared from website.'};
const productID={type:'string',description:'Exact product ID returned by search_products.'};
const tools=[
toolArgs('search_products',{query:{type:'string',description:'Optional product name, description or category search.'},category:{type:'string',enum:['Electronics','Lifestyle','Home','Beauty','Grocery']}},[],'Search the fictional product catalog. Returns demo INR prices and product IDs. No real inventory.',true,true),
toolArgs('get_product',{product_id:productID},['product_id'],'Read a product’s details by its ID.',true,true),
toolArgs('create_cart',{},[],'Create a new isolated demo cart. Keep the returned cart_id for subsequent tools.',false,false),
toolArgs('get_cart',{cart_id:cartID},['cart_id'],'Read a demo cart including authoritative total and a link that opens it in the storefront.',true,true),
toolArgs('add_to_cart',{cart_id:cartID,product_id:productID,quantity:{type:'integer',minimum:1,maximum:10}},['cart_id','product_id','quantity'],'Add quantity to the existing cart item. Returns the updated cart. Only fictional items; no purchase occurs.',false,false),
toolArgs('set_cart_item',{cart_id:cartID,product_id:productID,quantity:{type:'integer',minimum:0,maximum:10}},['cart_id','product_id','quantity'],'Set the exact quantity in a demo cart (zero removes it). Prefer for safe retries.',false,true),
toolArgs('place_demo_order',{cart_id:cartID,confirmed:{type:'boolean',description:'True only after the user explicitly confirms placing this simulated order.'}},['cart_id','confirmed'],'Place a SIMULATED order after explicit user confirmation. First show cart total and quantities. Never claim real payment, fulfillment or delivery. Repeating for the same cart returns the same order.',false,true),
toolArgs('get_order',{order_id:{type:'string',description:'UUID returned by place_demo_order.'}},['order_id'],'Retrieve a simulated order and the storefront verification link using its order ID.',true,true)];
async function mutateCart(db,args,operation,base){const id=uuid(args.cart_id,'cart_id'),p=product(args.product_id);const requested=qty(args.quantity,operation==='set');for(let retry=0;retry<4;retry++){const row=await getCartRow(db,id);if(row.state!=='open')throw ERROR('Cart already ordered; create a new cart',409);const items=JSON.parse(row.items);const next=operation==='add'?(items[p.id]||0)+requested:requested;if(next>10)throw ERROR('Maximum 10 units per product');if(next===0)delete items[p.id];else items[p.id]=next;const update=await db.prepare('UPDATE carts SET items=?, version=version+1 WHERE id=? AND version=? AND state=\'open\'').bind(JSON.stringify(items),id,row.version).run();if(update.meta.changes===1)return cartPayload(await getCartRow(db,id),base)}throw ERROR('Cart updated concurrently; try again',409)}
async function dispatch(name,args,db,base){
 if(!args||typeof args!=='object'||Array.isArray(args))throw ERROR('Invalid arguments');
 switch(name){
 case 'search_products': {if(args.query!==undefined&&typeof args.query!=='string')throw ERROR('query must be a string');if(args.category!==undefined&&!PRODUCTS.some(p=>p.category===args.category))throw ERROR('Unknown category');const q=(args.query||'').trim().toLowerCase();const terms=q.split(/\s+/).filter(Boolean);const result=PRODUCTS.filter(p=>(!args.category||p.category===args.category)&&terms.every(t=>(p.name+' '+p.category+' '+p.description+' '+p.id).toLowerCase().includes(t)));return {products:result,count:result.length,currency:'INR',demo:true};}
 case 'get_product':return product(args.product_id);
 case 'create_cart':{const id=crypto.randomUUID();await db.prepare("INSERT INTO carts(id,items,state,version,created_at) VALUES(?,'{}','open',0,?)").bind(id,new Date().toISOString()).run();return cartPayload(await getCartRow(db,id),base);}
 case 'get_cart':return cartPayload(await getCartRow(db,args.cart_id),base);
 case 'add_to_cart':return mutateCart(db,args,'add',base);
 case 'set_cart_item':return mutateCart(db,args,'set',base);
 case 'get_order':return orderPayload(await getOrderRow(db,args.order_id),base);
 case 'place_demo_order':{
   if(args.confirmed!==true)throw ERROR('Explicit confirmation is required before placing a demo order');
   const id=uuid(args.cart_id,'cart_id');
   const previous=await byCart(db,id);if(previous)return orderPayload(previous,base);
   const row=await getCartRow(db,id),items=lines(JSON.parse(row.items));if(!items.length)throw ERROR('Cart is empty');if(row.state!=='open')throw ERROR('Cart already ordered',409);
   const orderID=crypto.randomUUID(),timestamp=new Date().toISOString();
   await db.batch([
     db.prepare("INSERT INTO orders(id,cart_id,snapshot,total_paise,created_at) SELECT ?,id,?,?,? FROM carts WHERE id=? AND version=? AND state='open' ON CONFLICT(cart_id) DO NOTHING").bind(orderID,JSON.stringify(items),total(items),timestamp,id,row.version),
     db.prepare("UPDATE carts SET state='ordered',version=version+1 WHERE id=? AND state='open' AND EXISTS(SELECT 1 FROM orders WHERE cart_id=?)").bind(id,id)
   ]);
   const placed=await byCart(db,id);if(!placed)throw ERROR('Cart changed before checkout. Review it and confirm again.',409);return orderPayload(placed,base);
 }
 default:throw ERROR('Unknown tool: '+name,404);
 }
}
const json=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
function toolContent(value,isError=false){return {content:[{type:'text',text:JSON.stringify(value)}],...(isError?{isError:true}:{structuredContent:value})}}
async function rpc(req,env,base){let body;try{body=await req.json()}catch{return json({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}})}const id=body?.id??null;const ok=result=>json({jsonrpc:'2.0',id,result});const fail=(code,message)=>json({jsonrpc:'2.0',id,error:{code,message}});if(!body||body.jsonrpc!=='2.0'||typeof body.method!=='string')return fail(-32600,'Invalid Request');
switch(body.method){
case 'server/discover':return ok({supportedVersions:['2026-07-28'],capabilities:{tools:{}}});
case 'initialize':return ok({protocolVersion:body?.params?.protocolVersion||'2026-07-28',capabilities:{tools:{}},serverInfo:{name:'demo-commerce',version:'1.0.0'}});
case 'notifications/initialized':return new Response(null,{status:204});
case 'ping':return ok({});
case 'tools/list':return ok({tools});
case 'tools/call':try{return ok(toolContent(await dispatch(body.params?.name,body.params?.arguments||{},env.DB,base)))}catch(e){return ok(toolContent({error:e.status?e.message:'Demo backend request failed'},true))}
default:return fail(-32601,'Method not found')
}}
export default {async fetch(req,env){const url=new URL(req.url),base=origin(req);if(req.method==='GET'&&url.pathname==='/')return new Response(HTML,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'no-referrer'}});
if(req.method==='GET'&&url.pathname==='/health')return json({status:'ok',demo:true});
if(req.method==='POST'&&url.pathname==='/mcp')return rpc(req,env,base);
if(req.method==='POST'&&url.pathname==='/api'){const o=req.headers.get('origin');if(o&&o!==base)return json({error:'Forbidden origin'},403);if(!(req.headers.get('content-type')||'').includes('application/json'))return json({error:'Expected JSON'},415);try{const body=await req.json();return json(await dispatch(body.name,body.arguments||{},env.DB,base))}catch(e){return json({error:e.status?e.message:'Demo backend request failed'},e.status||500)}}
return json({error:'Not found'},404)}};
export {dispatch,tools};
