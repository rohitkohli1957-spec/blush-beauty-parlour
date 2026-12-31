// The SDK runtime is supplied by the pinned, bundled MCP Apps SDK in index.js.
// This function is serialized into the self-contained widget.
export function startShop(App) {
  const app = new App({name:'Demo Commerce Shopping',version:'15.0.0'});
  const $ = id => document.getElementById(id);
  const node = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(n/100);
  let products=[], recommended=[], cart=null, busy=false, connected=false, review=null;
  const status = message => { $('status').textContent=message; };
  async function call(name, args={}) {
    const result = await app.callServerTool({name,arguments:args});
    if (result.isError) throw Error(result.content?.[0]?.text || 'Tool failed');
    return result.structuredContent || JSON.parse(result.content.find(c=>c.type==='text').text);
  }
  function apply(result) {
    if (!result) return;
    const value=result.structuredContent || (result.content?.[0]?.text ? JSON.parse(result.content[0].text) : result);
    if (Array.isArray(value.products)) {
      products=value.products; recommended=value.recommended||[];
      if (value.cart) cart=value.cart;
      if (value.filter) {
        $('query').value=value.filter.query||'';
        $('category').value=value.filter.category||'';
        $('limit').value=value.filter.max_price_inr??'';
      }
    }
    render();
  }
  function button(label, action, cls='secondary') {
    const b=node('button',label,cls); b.type='button'; b.disabled=!connected||busy;
    b.addEventListener('click',()=>run(action)); return b;
  }
  async function run(action) {
    if (!connected||busy) return;
    busy=true; render();
    try { await action(); } catch (e) { status(String(e.message||e)); }
    finally { busy=false; render(); }
  }
  async function add(id) {
    if (!cart || cart.state!=='open') cart=await call('create_cart');
    cart=await call('add_to_cart',{cart_id:cart.cart_id,product_id:id,quantity:1});
    review=null; status('Added to demo cart.');
  }
  function card(p) {
    const c=node('article',undefined,'card');
    c.append(node('div',p.icon||'📦','visual'));
    const info=node('div',undefined,'cardinfo');
    info.append(node('strong',p.name),node('span',p.category,'muted'),node('span',money(p.price_paise),'price'));
    c.append(info,button('Add to Cart',()=>add(p.id),'primary')); return c;
  }
  function render() {
    $('count').textContent=products.length+' items';
    $('products').replaceChildren(...products.map(card));
    $('recommended').replaceChildren(...recommended.map(card));
    $('recsSection').hidden=!recommended.length;
    const items=$('cartItems'); items.replaceChildren();
    const open=cart?.state==='open', lines=cart?.items||[];
    $('cartCount').textContent=lines.reduce((n,p)=>n+p.quantity,0)+' items';
    if (!lines.length) items.append(node('p','Add products to create a cart.','muted'));
    for (const p of lines) {
      const row=node('div',undefined,'cartrow');
      row.append(node('span',p.name+' × '+p.quantity));
      if (open) for (const [label,quantity] of [['−',p.quantity-1],['+',p.quantity+1]]) {
        const b=button(label,async()=>{
          cart=await call('set_cart_item',{cart_id:cart.cart_id,product_id:p.product_id,quantity});
          review=null; status('Cart updated.');
        });
        b.setAttribute('aria-label',label+' '+p.name);
        if (quantity>10) b.disabled=true;
        row.append(b);
      }
      items.append(row);
    }
    $('cartTotal').lastElementChild.textContent=money(cart?.total_paise||0);
    $('review').disabled=!connected||busy||!open||!lines.length;
    $('refresh').disabled=!connected||busy||!cart;
    $('reference').textContent=cart?'Cart ID: '+cart.cart_id:'';
    $('webCart').hidden=!cart; $('newCart').hidden=cart?.state!=='ordered';
    const box=$('checkout'); box.hidden=!review; box.replaceChildren();
    if (review) {
      box.append(node('p','Confirm simulated order for '+money(review.total_paise)+'? No payment or delivery.'));
      box.append(button('Confirm simulated order',async()=>{
        const latest=await call('get_cart',{cart_id:review.cart_id});
        if (latest.state!=='open'||JSON.stringify(latest.items)!==JSON.stringify(review.items)) {
          cart=latest; review=null; throw Error('Cart changed. Review again.');
        }
        const order=await call('place_demo_order',{cart_id:latest.cart_id,confirmed:true});
        cart=await call('get_cart',{cart_id:latest.cart_id}); review=null;
        $('receipt').hidden=false; $('receipt').textContent='Demo order confirmed: '+order.order_id;
        status('Simulated order confirmed.');
      },'primary'),button('Cancel',async()=>{review=null;}));
    }
    const appHeight=Math.ceil($('app').getBoundingClientRect().height);
    if (connected&&appHeight>0) app.sendSizeChanged({height:appHeight,width:window.innerWidth}).catch(()=>{});
  }
  app.ontoolresult = result => { try { apply(result); } catch(e) {status(String(e.message||e));} };
  $('filters').addEventListener('submit',e=>{
    e.preventDefault(); run(async()=>{
      const args={query:$('query').value};
      if ($('category').value) args.category=$('category').value;
      if ($('limit').value!=='') args.max_price_inr=Number($('limit').value);
      if (cart) args.cart_id=cart.cart_id;
      apply(await call('search_catalog_data',args)); status('Search updated.');
    });
  });
  $('review').addEventListener('click',()=>run(async()=>{
    cart=await call('get_cart',{cart_id:cart.cart_id});
    if (cart.state!=='open'||!cart.items.length) throw Error('Cart unavailable');
    review=JSON.parse(JSON.stringify(cart)); status('Review the demo order.');
  }));
  $('refresh').addEventListener('click',()=>run(async()=>{
    cart=await call('get_cart',{cart_id:cart.cart_id}); review=null; status('Cart refreshed.');
  }));
  $('webCart').addEventListener('click',()=>{if(cart) app.openLink({url:cart.cart_url}).catch(e=>status(String(e.message||e)));});
  $('newCart').addEventListener('click',()=>run(async()=>{
    cart=await call('create_cart'); review=null; $('receipt').hidden=true; status('New demo cart created.');
  }));
  app.connect().then(async()=>{
    connected=true; status('Connected.'); render();
    if (!products.length) await run(async()=>apply(await call('search_catalog_data')));
  }).catch(e=>{status('Host connection failed: '+String(e.message||e)); render();});
}
