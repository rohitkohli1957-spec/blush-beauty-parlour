import { samples } from './dataset.js';

const MODEL = 'Xenova/clip-vit-base-patch32';
const gallery = document.querySelector('#gallery');
const query = document.querySelector('#query');
const form = document.querySelector('#searchForm');
const button = document.querySelector('#searchBtn');
const progress = document.querySelector('#progress');
const title = document.querySelector('#statusTitle');
const message = document.querySelector('#statusText');
const state = document.querySelector('#status');
const resultsTitle = document.querySelector('#resultsTitle');
const resultsMeta = document.querySelector('#resultsMeta');
let indexed = null, tokenizer = null, textModel = null, busy = false;

function setStatus(status, heading, detail, pct = null) {
  state.dataset.state = status;
  title.textContent = heading;
  message.textContent = detail;
  progress.hidden = status !== 'busy';
  if (pct === null) progress.removeAttribute('value');
  else { progress.max=100; progress.value=Math.max(0,Math.min(100,pct)); }
}
function show(items, ranked = false) {
  const fragment = document.createDocumentFragment();
  items.forEach((item,i)=>{
    const card = document.createElement('article');
    card.className = 'card' + (ranked && i===0?' top':'');
    const visual = document.createElement('div'); visual.className='visual';
    const image = document.createElement('img'); image.src=item.src; image.alt=item.title; image.width=320; image.height=320;
    visual.append(image);
    if (ranked) {const badge=document.createElement('span'); badge.className='rank'; badge.textContent=i===0?'Top match':('#'+(i+1)); visual.append(badge);}
    const info = document.createElement('div'); info.className='info';
    const name=document.createElement('strong'); name.textContent=item.title;
    const score=document.createElement('small'); score.textContent=ranked?'Cosine: '+item.score.toFixed(4):'Sample image';
    info.append(name,score);card.append(visual,info);fragment.append(card);
  });
  gallery.replaceChildren(fragment);
}
show(samples);

// CLIP vectors are normalized so the dot product is cosine similarity.
function normalize(data) {
  if (data.length !== 512 || !Array.from(data).every(Number.isFinite)) throw Error('Unexpected CLIP embedding');
  let squared = 0; for (const x of data) squared += x*x;
  if (!(squared>0)) throw Error('Empty CLIP embedding');
  const length=Math.sqrt(squared);return Float32Array.from(data,x=>x/length);
}
function similarity(a,b) {
  let score=0;for(let i=0;i<a.length;i++)score+=a[i]*b[i];
  return Math.max(-1,Math.min(1,score));
}
function rank(embedding, entries) {
  return entries.map(({sample,vector})=>({...sample,score:similarity(embedding,vector)}))
    .sort((a,b)=>b.score-a.score);
}
async function rawImage(src, RawImage) {
  // Rasterize local SVG to real pixels before passing it to the CLIP vision model.
  const image = new Image();image.src=src;await image.decode();
  const canvas=document.createElement('canvas');canvas.width=canvas.height=320;
  const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas unavailable');
  ctx.drawImage(image,0,0,320,320);
  return await RawImage.read(canvas);
}
function onDownload(phase) {
  return event=>{
    if(event.status==='progress' && Number.isFinite(event.progress)) {
      setStatus('busy',phase,'Downloading '+(event.file||'model weights')+' · '+Math.round(event.progress)+'%',event.progress);
    } else if(event.status==='initiate') setStatus('busy',phase,'Loading '+(event.file||'model resources'));
  };
}
async function initialize() {
  if(indexed && textModel && tokenizer) return;
  let vision;
  try {
    setStatus('busy','Starting CLIP','Loading the browser inference runtime.');
    const {env,AutoTokenizer,AutoProcessor,CLIPVisionModelWithProjection,CLIPTextModelWithProjection,RawImage}=
      await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
    env.allowLocalModels=false;env.useBrowserCache=true;
    if(env.backends.onnx?.wasm)env.backends.onnx.wasm.numThreads=1;
    setStatus('busy','Loading image encoder','First run downloads the quantized vision model.');
    const processor=await AutoProcessor.from_pretrained(MODEL);
    vision=await CLIPVisionModelWithProjection.from_pretrained(MODEL,{device:'wasm',dtype:'q8',progress_callback:onDownload('Loading image encoder')});
    const next=[];
    for(const [i,sample] of samples.entries()){
      setStatus('busy','Indexing images',`Encoding image ${i+1} of ${samples.length} with CLIP.`,100*i/samples.length);
      const image=await rawImage(sample.src,RawImage);
      const inputs=await processor(image);
      const {image_embeds}=await vision(inputs);
      next.push({sample,vector:normalize(image_embeds.data)});
      await new Promise(resolve=>setTimeout(resolve,0));
    }
    await vision.dispose();vision=null;
    setStatus('busy','Loading text encoder','Downloading the quantized text model. Image vectors are ready.');
    tokenizer=await AutoTokenizer.from_pretrained(MODEL);
    textModel=await CLIPTextModelWithProjection.from_pretrained(MODEL,{device:'wasm',dtype:'q8',progress_callback:onDownload('Loading text encoder')});
    indexed=next;
  } catch (error) {
    if(vision)await vision.dispose().catch(()=>{});
    if(textModel)await textModel.dispose().catch(()=>{});
    indexed=null;textModel=null;tokenizer=null;
    throw error;
  }
}
async function search(text) {
  if(busy) return;
  text=text.trim();if(!text)return;
  busy=true;button.disabled=true;query.disabled=true;
  document.querySelectorAll('#examples button').forEach(b=>b.disabled=true);
  try {
    const started=performance.now();
    await initialize();
    setStatus('busy','Searching','Encoding your text with CLIP and comparing vectors.');
    const inputs=tokenizer([text],{padding:true,truncation:true});
    const {text_embeds}=await textModel(inputs);
    const ranked=rank(normalize(text_embeds.data),indexed);
    show(ranked,true);
    resultsTitle.textContent='Search results';
    resultsMeta.textContent='Ranked by actual cosine similarity';
    setStatus('ready','Search complete',`Top match: ${ranked[0].title} · cosine ${ranked[0].score.toFixed(4)} · ${((performance.now()-started)/1000).toFixed(1)}s including initialization, if needed.`);
  } catch(error) {
    console.error(error);
    setStatus('error','CLIP could not complete this search','Check your internet connection, available browser memory, and try again. '+String(error?.message||error).slice(0,150));
  } finally {
    busy=false;button.disabled=false;query.disabled=false;
    document.querySelectorAll('#examples button').forEach(b=>b.disabled=false);
  }
}
form.addEventListener('submit',event=>{event.preventDefault();search(query.value);});
document.querySelectorAll('#examples button').forEach(b=>b.addEventListener('click',()=>{query.value=b.textContent;search(query.value);}));
