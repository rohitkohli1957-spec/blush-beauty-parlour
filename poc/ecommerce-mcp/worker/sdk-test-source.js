import { App } from '@modelcontextprotocol/ext-apps';
const status=document.getElementById('status'), button=document.getElementById('check');
const app=new App({name:'Demo Commerce SDK diagnostic',version:'13.0.0'});
app.ontoolresult=()=>{document.getElementById('result').textContent='Initial tool result received.'};
button.addEventListener('click',async()=>{
 button.disabled=true;
 try{
  const result=await app.callServerTool({name:'search_catalog_data',arguments:{}});
  const data=result.structuredContent || JSON.parse(result.content.find(c=>c.type==='text').text);
  document.getElementById('result').textContent='Catalog returned '+data.count+' products.';
 }catch(e){document.getElementById('result').textContent='Tool call failed: '+String(e.message||e)}
 finally{button.disabled=false}
});
app.connect().then(()=>{status.textContent='Official MCP Apps SDK connected.';button.disabled=false}).catch(e=>{status.textContent='Host connection failed: '+String(e.message||e)});
