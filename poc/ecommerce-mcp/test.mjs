import test from 'node:test';import assert from 'node:assert/strict';import {DatabaseSync} from 'node:sqlite';import {readFileSync} from 'node:fs';import worker,{dispatch,tools} from './worker/index.js';
const sqlite=new DatabaseSync(':memory:');sqlite.exec(readFileSync(new URL('./drizzle/0000_init.sql',import.meta.url),'utf8').replaceAll('--> statement-breakpoint',''));
const DB={prepare(sql){return {bind(...args){return {first:async()=>sqlite.prepare(sql).get(...args)||null,run:async()=>{const r=sqlite.prepare(sql).run(...args);return {meta:{changes:Number(r.changes)}}}}}}},async batch(items){sqlite.exec('BEGIN');try{const out=[];for(const i of items)out.push(await i.run());sqlite.exec('COMMIT');return out}catch(e){sqlite.exec('ROLLBACK');throw e}}};
const base='https://demo.example';
const call=(name,args={})=>dispatch(name,args,DB,base);
test('search, price and tool contract',async()=>{const r=await call('search_products',{query:'headphones'});assert.equal(r.count,1);assert.equal(r.products[0].price_paise,249900);assert.equal(tools.length,13);assert.ok(tools.find(t=>t.name==='place_demo_order').inputSchema.required.includes('confirmed'))});
test('cart, shared website API and MCP checkout',async()=>{let c=await call('create_cart');assert.equal(c.items.length,0);c=await call('add_to_cart',{cart_id:c.cart_id,product_id:'P001',quantity:2});assert.equal(c.total_paise,499800);c=await call('set_cart_item',{cart_id:c.cart_id,product_id:'P006',quantity:1});assert.equal(c.total_paise,534700);await assert.rejects(call('place_demo_order',{cart_id:c.cart_id,confirmed:false}),/confirmation/);
const web=new Request(base+'/api',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:'get_cart',arguments:{cart_id:c.cart_id}})});let webCart=await(await worker.fetch(web,{DB})).json();assert.equal(webCart.total_paise,c.total_paise);
const rpc=(method,params)=>worker.fetch(new Request(base+'/mcp',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})}),{DB}).then(r=>r.json());
assert.equal((await rpc('server/discover')).result.supportedVersions[0],'2026-07-28');assert.equal((await rpc('tools/list')).result.tools.length,13);
const p=await rpc('tools/call',{name:'place_demo_order',arguments:{cart_id:c.cart_id,confirmed:true}});assert.equal(p.result.structuredContent.status,'DEMO_CONFIRMED');assert.equal(p.result.structuredContent.total_paise,534700);assert.equal(p.result.structuredContent.payment_collected,false);const o=p.result.structuredContent;assert.equal((await call('place_demo_order',{cart_id:c.cart_id,confirmed:true})).order_id,o.order_id);assert.equal((await call('get_order',{order_id:o.order_id})).order_id,o.order_id);assert.equal((await call('get_cart',{cart_id:c.cart_id})).state,'ordered');await assert.rejects(call('add_to_cart',{cart_id:c.cart_id,product_id:'P001',quantity:1}),/already ordered/);assert.equal((await call('create_cart')).items.length,0);});
test('validation and empty order',async()=>{const c=await call('create_cart');await assert.rejects(call('place_demo_order',{cart_id:c.cart_id,confirmed:true}),/empty/);await assert.rejects(call('add_to_cart',{cart_id:c.cart_id,product_id:'P001',quantity:-1}),/Quantity/);await assert.rejects(call('get_cart',{cart_id:'invalid'}),/Invalid/);await assert.rejects(call('add_to_cart',{cart_id:c.cart_id,product_id:'missing',quantity:1}),/Product not found/);});

test('MCP App resource, UI action visibility and budget-aware recommended products',async()=>{const rpc=(method,params)=>worker.fetch(new Request(base+'/mcp',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:2,method,params})}),{DB}).then(r=>r.json());const disc=(await rpc('server/discover')).result;assert.ok(disc.capabilities.resources);const defs=(await rpc('tools/list')).result.tools;const search=defs.find(t=>t.name==='search_products');assert.equal(search._meta.ui.resourceUri,'ui://widget/demo-commerce-shop-v15.html');assert.equal(search._meta['ui/resourceUri'],search._meta.ui.resourceUri);assert.equal(search._meta['openai/outputTemplate'],search._meta.ui.resourceUri);assert.ok(search.inputSchema.properties.max_price_inr);for(const name of ['create_cart','set_cart_item','place_demo_order'])assert.ok(defs.find(t=>t.name===name)._meta.ui.visibility.includes('app'));const list=(await rpc('resources/list')).result.resources;assert.equal(list.length,4);const resource=(await rpc('resources/read',{uri:search._meta.ui.resourceUri})).result.contents[0];assert.equal(resource.mimeType,'text/html;profile=mcp-app');assert.ok(!/<script[^>]*src=/i.test(resource.text));assert.ok(!/<link rel="stylesheet"/i.test(resource.text));assert.ok(resource.text.includes('<script type="module">'));assert.ok(resource.text.includes('<style>'));const jsResponse=await worker.fetch(new Request(base+'/assets/commerce-shop-v11.js'),{DB});assert.equal(jsResponse.status,200);assert.ok(jsResponse.headers.get('content-type').includes('javascript'));const js=await jsResponse.text();assert.ok(js.includes('Add to Cart'));assert.ok(js.includes('Confirm simulated order'));assert.ok(js.includes('ui/initialize'));assert.equal((js.match(/addEventListener\('(?:click|submit)'/g)||[]).length,11);assert.ok(!/\.(?:onclick|onsubmit)\s*=/.test(js));assert.ok(!/\son(?:click|submit)\s*=/i.test(resource.text));const cssResponse=await worker.fetch(new Request(base+'/assets/commerce-shop-v6.css'),{DB});assert.ok(cssResponse.headers.get('content-type').includes('text/css'));assert.ok(resource._meta.ui.csp.resourceDomains.includes('https://demo-commerce-mcp.majesticcart2048.chatgpt.site'));assert.equal(resource._meta.ui.domain,'https://demo-commerce-mcp.majesticcart2048.chatgpt.site');assert.equal(resource._meta['openai/widgetDomain'],'https://demo-commerce-mcp.majesticcart2048.chatgpt.site');assert.ok(!defs.find(t=>t.name==='search_catalog_data')._meta.ui.resourceUri);assert.ok(!defs.find(t=>t.name==='get_cart')._meta.ui.resourceUri);assert.equal((await call('search_catalog_data',{query:'coffee'})).count,1);assert.ok((await rpc('resources/read',{uri:'ui://demo-commerce/shop-v2.html'})).result);const diag=defs.find(t=>t.name==='test_widget_rendering');assert.equal(diag._meta['ui/resourceUri'],diag._meta.ui.resourceUri);assert.equal(diag._meta['openai/outputTemplate'],diag._meta.ui.resourceUri);const d=(await rpc('resources/read',{uri:diag._meta.ui.resourceUri})).result.contents[0];assert.deepEqual(d._meta.ui.csp.resourceDomains,[]);assert.ok((await rpc('resources/read',{uri:'ui://widget/demo-commerce-shop-v6.html'})).result);assert.ok(d.text.includes('Add to Cart (visual test)'));assert.ok(!d.text.includes('<script>'));const inspected=await call('inspect_widget_resource',{variant:'test'});assert.equal(inspected.status,200);assert.equal(inspected.html,d.text);assert.equal(inspected.html_bytes,new TextEncoder().encode(d.text).length);assert.equal(inspected.sha256.length,64);const compat=defs.find(t=>t.name==='open_compatible_shop');const legacy=(await rpc('resources/read',{uri:compat._meta['openai/outputTemplate']})).result.contents[0];assert.equal(legacy.mimeType,'text/html+skybridge');assert.equal((await call('open_compatible_shop',{query:'coffee'})).count,1);new Function(js);const r=await call('search_products',{max_price_inr:1000});assert.ok(r.products.every(p=>p.price_paise<100000));assert.equal(r.count,6);assert.ok(r.recommended.every(p=>r.products.some(q=>q.id===p.id)));const c=await call('create_cart');await call('set_cart_item',{cart_id:c.cart_id,product_id:'P006',quantity:2});const withCart=await call('search_products',{query:'coffee',cart_id:c.cart_id});assert.equal(withCart.cart.total_paise,69800);assert.equal(withCart.cart.cart_id,c.cart_id);assert.ok((await rpc('resources/read',{uri:'ui://invalid'})).error);});


test('diagnostic logs distinguish MCP resource requests, asset fetch and internal inspection without arguments',async()=>{
 const prior=console.log, events=[]; console.log=(line)=>events.push(JSON.parse(line));
 try {
  const rpc=(method,params)=>worker.fetch(new Request(base+'/mcp',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})}),{DB});
  await rpc('tools/list');
  await rpc('resources/read',{uri:'ui://widget/demo-commerce-shop-v11.html'});
  await worker.fetch(new Request(base+'/assets/commerce-shop-v11.js'),{DB});
  await rpc('tools/call',{name:'search_products',arguments:{query:'PRIVATE_QUERY_SHOULD_NOT_LOG'}});
  const snapshot=(await (await rpc('tools/call',{name:'inspect_widget_resource',arguments:{variant:'shop'}})).json()).result.structuredContent.request_counters;
  assert.equal(snapshot.available,true);assert.ok(snapshot.counts['catalog-call']>0);assert.ok(snapshot.counts['widget-read']>0);assert.ok(snapshot.counts['js-get']>0);
  assert.ok(events.some(e=>e.kind==='resource-read'&&e.source==='http'));
  assert.ok(events.some(e=>e.kind==='asset-get'&&e.detail.endsWith('v11.js')));
  assert.ok(events.some(e=>e.kind==='tool-call'&&e.detail==='search_products'));
  assert.ok(events.some(e=>e.kind==='resource-read'&&e.source==='internal-inspection'));
  assert.ok(!JSON.stringify(events).includes('PRIVATE_QUERY_SHOULD_NOT_LOG'));
 } finally {console.log=prior;}
});

test('documented app domain is registered on the widget resource',async()=>{
 const response=await worker.fetch(new Request(base+'/mcp',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'resources/read',params:{uri:'ui://widget/demo-commerce-shop-v11.html'}})}),{DB});
 const resource=(await response.json()).result.contents[0];
 const expected='https://demo-commerce-mcp.majesticcart2048.chatgpt.site';
 assert.equal(resource._meta.ui.domain,expected);
 assert.equal(resource._meta['openai/widgetDomain'],expected);
 assert.deepEqual(resource._meta.ui.csp.resourceDomains,[expected]);
});

test('HTML-only diagnostic button is actually in the registered widget and needs no script or CSS',async()=>{
 const rpc=async(method,params)=>(await(await worker.fetch(new Request(base+'/mcp',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})}),{DB})).json()).result;
 const uri='ui://widget/commerce-render-check-v3.html';
 const t=(await rpc('tools/list')).tools.find(x=>x.name==='test_widget_rendering');
 assert.equal(t._meta.ui.resourceUri,uri);assert.equal(t._meta['openai/outputTemplate'],uri);
 await rpc('tools/call',{name:'test_widget_rendering',arguments:{}});
 const html=(await rpc('resources/read',{uri})).contents[0].text;
 assert.match(html,/<button type="button">Add to Cart/);
 assert.match(html,/<details>/);assert.doesNotMatch(html,/<script|<style|<link|style=|onclick=/i);
 const counters=(await rpc('tools/call',{name:'inspect_widget_resource',arguments:{variant:'shop'}})).structuredContent.request_counters.counts;
 assert.ok(counters['static-test-call']>0);assert.ok(counters['static-test-read']>0);
});

test('Official SDK resource is self-contained, registered and calls only read-only catalog',async()=>{
 const rpc=async(method,params)=>(await(await worker.fetch(new Request(base+'/mcp',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})}),{DB})).json()).result;
 const uri='ui://widget/commerce-sdk-test-v13.html';
 const t=(await rpc('tools/list')).tools.find(x=>x.name==='test_sdk_rendering');
 assert.equal(t._meta.ui.resourceUri,uri);
 const content=(await rpc('resources/read',{uri})).contents[0];
 assert.equal(content.mimeType,'text/html;profile=mcp-app');
 assert.ok(content.text.includes('Official MCP Apps SDK connected.'));
 assert.ok(content.text.includes('search_catalog_data'));
 assert.ok(content.text.includes('<script type="module">'));
 assert.doesNotMatch(content.text,/<script[^>]*src=/i);
 const r=await rpc('tools/call',{name:'test_sdk_rendering',arguments:{}});
 assert.equal(r.structuredContent.demo,true);
});

test('Shop uses official SDK and includes working cart controls in the resource',async()=>{
 const rpc=async(method,params)=>(await(await worker.fetch(new Request(base+'/mcp',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})}),{DB})).json()).result;
 const uri='ui://widget/demo-commerce-shop-v15.html';
 const tool=(await rpc('tools/list')).tools.find(t=>t.name==='search_products');
 assert.equal(tool._meta.ui.resourceUri,uri);
 const html=(await rpc('resources/read',{uri})).contents[0].text;
 assert.ok(html.includes('Add to Cart'));
 assert.ok(html.includes('callServerTool'));
 assert.ok(html.includes('Confirm simulated order'));
 assert.doesNotMatch(html,/<script[^>]*src=/i);
 const script=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
 new Function(script);
 assert.ok((await rpc('resources/read',{uri:'ui://widget/demo-commerce-shop-v13.html'})).contents.length);
});
