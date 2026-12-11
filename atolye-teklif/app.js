/* global QuoteEngine, GooReader, LineEditor */
'use strict';

const byId = id => document.getElementById(id);
const costKeys = ['amount','rateMl','rateG','hours','machineRate','minutes','laborRate','consumables','wastePct'];
const infoKeys = ['title','customer','resinName','color','deadline','notes','request','validUntil','customerNote','stage'];
const actualIds = {amount:'actualAmount', hours:'actualHours', minutes:'actualMinutes', consumables:'actualConsumables'};
const number = new Intl.NumberFormat('tr-TR', {maximumFractionDigits: 3});
const money = new Intl.NumberFormat('tr-TR', {style:'currency', currency:'TRY', maximumFractionDigits:2});
const shortDate = new Intl.DateTimeFormat('tr-TR',{day:'numeric', month:'short', year:'numeric'});
const prefix = 'micronforge:atolye-teklif:v1:';
const lineItems = [['resin','Reçine'], ['machine','Makine'], ['labor','İşçilik'], ['consumables','Sarf'], ['waste','Fire payı'], ['cost','Toplam maliyet']];
let current = null, attachment = null, slicing = null, dirty = false, actualDirty = false;
let multi = false;
const stages = {prepared:'Hazırlandı',waiting:'Yanıt bekleniyor',approved:'Onaylandı',production:'Üretimde',closed:'Kapandı'};
function stageOf(row) { return row.actual ? 'closed' : (row.info.stage || 'prepared'); }
function reference(row) { return 'MF-' + row.id.replaceAll('-','').slice(0,8).toUpperCase(); }
function localDate(value) { return shortDate.format(new Date(value + 'T12:00:00')); }
let importRevision = 0, stlRevision = 0, requestRevision = 0;
const localAI = location.protocol !== 'file:' && ['localhost','127.0.0.1','[::1]'].includes(location.hostname);
byId('extractAI').disabled = !localAI;
if (!localAI) byId('extractAI').title = 'Yerel atölye sunucusuyla açıldığında kullanılabilir.';

function node(tag, value, css) {
  const el = document.createElement(tag);
  if (value !== undefined) el.textContent = value;
  if (css) el.className = css;
  return el;
}
function message(id, value = '', error = false) {
  const el = byId(id);
  el.textContent = value;
  el.classList.toggle('error', error);
}
function readNumber(id) {
  const input = byId(id);
  if (!input.value.trim() || !input.validity.valid || !Number.isFinite(input.valueAsNumber)) throw Error('Eksik veya geçersiz alanları kontrol et.');
  return input.valueAsNumber;
}
function isLegacy(row=current) {
  return Boolean(row && !['gram-v1','lines-v1'].includes(row.q.pricingMode));
}
function optionalNumber(id) {
  const input=byId(id);
  if(input.validity.badInput || !input.validity.valid || !input.value.trim())return null;
  return input.valueAsNumber;
}
function syncSalesControls(){
  const legacy=isLegacy();
  byId('saleSection').hidden=legacy;
  byId('legacySaleNote').hidden=!legacy;
  byId('simpleSale').hidden=multi;
  byId('simpleSale').disabled=multi;
  byId('multiSale').hidden=!multi;
  byId('multiSale').disabled=!multi;
  byId('quantityLabel').hidden=multi;
  byId('quantity').disabled=multi;
  byId('multiToggle').setAttribute('aria-expanded',String(multi));
  byId('multiToggle').textContent=multi?'Tek parçaya dön':'Kalemlere ayır';
  const painted=byId('finish').value==='painted';
  byId('detailWrap').hidden=!painted;
  byId('detailPieces').disabled=!painted;
  byId('detailPieces').max=String(byId('quantity').valueAsNumber || 0);
  if(!painted)byId('detailPieces').value='0';
}
function estimate() {
  if(isLegacy())return current.q;
  const fields={pricingMode:'gram-v1', quantity:optionalNumber('quantity'), saleGrams:optionalNumber('saleGrams'),
    finish:byId('finish').value, detailPieces:0, unit:byId('unit').value};
  const details=byId('detailPieces');
  if(fields.finish==='painted' && (details.value!=='' || details.validity.badInput))fields.detailPieces=optionalNumber('detailPieces');
  const q=multi ? {pricingMode:'lines-v1',items:LineEditor.get(),unit:fields.unit} : fields;
  for(const id of costKeys)q[id]=optionalNumber(id);
  return q;
}
function sale(q) {
  return q.pricingMode ? QuoteEngine.sale(q) : QuoteEngine.calculate(q);
}
function formatMoney(value){
  return typeof value==='number' && Number.isFinite(value)?money.format(value):'—';
}
function info() {
  return Object.fromEntries(infoKeys.map(id=>[id,byId(id).value.trim()]));
}
function detailRow(host, label, value, css = '') {
  const row = node('div', undefined, css);
  row.append(node('dt',label), node('dd',value));
  host.append(row);
}
function addSalesDetails(host,q,result){
  if(result.lines){
    detailRow(host,'Teklif kalemleri',result.lines.length+' kalem · '+result.quantity+' adet');
    detailRow(host,'Toplam net ağırlık',number.format(result.saleGrams)+' g');
    detailRow(host,'Gram üzerinden tutar',money.format(result.gramTotal));
    if(result.paintExtra)detailRow(host,'Ek detaylı boya',money.format(result.paintExtra));
    return;
  }
  detailRow(host,'Bitmiş parça ağırlığı',number.format(q.saleGrams)+' g');
  detailRow(host,q.finish==='painted'?'Boyalı gram tarifesi':'Boyasız gram tarifesi',money.format(result.rate)+' / g');
  detailRow(host,'Gram üzerinden tutar',money.format(result.gramTotal));
  if(q.finish==='painted')detailRow(host,'Büyük ve çok detaylı boyama ('+number.format(q.detailPieces)+' adet)',money.format(result.paintExtra));
}
function updateSummary() {
  const q=estimate();
  let result;
  try { result=sale(q); } catch { /* Fiyat için satış alanları tamamlanmalı. */ }
  byId('price').textContent=formatMoney(result?.price);
  byId('unitPrice').textContent=result
    ? (result.lines ? number.format(result.quantity)+' parça için toplam' : number.format(q.quantity)+' adet · '+money.format(result.unit)+' / adet')
    : 'Fiyat için parça bilgilerini tamamla';
  const salesList=byId('salesBreakdown');
  salesList.replaceChildren();
  if(!isLegacy() && result)addSalesDetails(salesList,q,result);
  const list=byId('breakdown');
  list.replaceChildren();
  const planned=QuoteEngine.partialCost(q);
  const amount=byId('amount');
  const netGrams=result?.saleGrams ?? q.saleGrams;
  const netOnly=!isLegacy() && !amount.value && !amount.validity.badInput && netGrams>0;
  for(const [key,label] of lineItems){
    if(key==='resin' && netOnly){
      const netResin=QuoteEngine.partialCost({unit:'g',amount:netGrams,rateG:q.rateG}).resin;
      detailRow(list,'Parçadaki reçine (destek hariç)',formatMoney(netResin));
    }else detailRow(list,key==='resin'?'Reçine (destekler dahil)':label,formatMoney(planned[key]),key==='cost'?'subtotal':'');
  }
  const profit=byId('profitSummary');
  profit.replaceChildren();
  if(result && planned.cost!=null){
    const gain=result.price-planned.cost;
    detailRow(profit,'Tahmini kazanç',money.format(gain));
    if(result.price>0)detailRow(profit,'Satış üzerinden kâr oranı','%'+number.format(100*gain/result.price));
  }
  byId('summaryHint').textContent=result ? 'Sipariş toplamı · KDV ve kargo dahil değildir.' : 'Bitmiş parçaların toplam gramını, adedi ve boyama seçimini kontrol et.';
}
function updateFiles() {
  byId('stlInfo').textContent = attachment ? attachment.name+' · '+attachment.dimensions.map(x=>number.format(x)).join(' × ')+' mm · '+number.format(attachment.triangles)+' üçgen' : 'Dosya isteğe bağlı · ölçüler mm varsayılır';
  byId('removeSTL').hidden = !attachment || !!current?.actual;
  byId('gooInfo').textContent = slicing ? slicing.names.join(' + ')+' · '+number.format(slicing.ml)+' mL / '+number.format(slicing.hours)+' sa'+(slicing.edited ? ' · Toplamlar elle değiştirildi' : '') : 'Tüm tablaları seçerek reçine ve süreyi aktarabilirsin.';
}
function updateActualView() {
  byId('actualPanel').hidden = !current;
  byId('actualFields').disabled = !!current?.actual;
  byId('actualForm').hidden = !!current?.actual;
  const host = byId('actualResult');
  host.replaceChildren(); host.hidden = !current?.actual;
  if (!current?.actual) return;
  const a = current.actual;
  const cost = QuoteEngine.actual(current.q, a);
  const dl = node('dl');
  [[ 'Harcanan reçine',number.format(a.amount)+' '+(a.unit==='ml'?'mL':'g')],
    ['Makine ve işçilik',number.format(a.hours)+' sa / '+number.format(a.minutes)+' dk'],
    ['Gerçekleşen maliyet',money.format(cost.cost)],
    ['Tahmine göre fark',formatMoney(cost.delta)],
    ['Teklif fiyatından kalan',money.format(cost.profit)]].forEach(([key,value])=>detailRow(dl,key,value,'result-row'));
  const comparison=node('table',undefined,'cost-table');
  const header=node('tr');
  for(const label of ['Gider','Tahmin','Gerçek','Fark']) header.append(node('th',label));
  const head=node('thead'), body=node('tbody');head.append(header);
  const planned=QuoteEngine.partialCost(current.q);
  for(const [key,label] of lineItems.filter(([key])=>key!=='cost')){
    const row=node('tr');
    const spent=key==='waste'?0:cost[key];
    const category=node('th',key==='waste'?'Fire bütçesi':label);category.scope='row';
    row.append(category,node('td',formatMoney(planned[key])),node('td',key==='waste'?'—':formatMoney(spent)),node('td',planned[key]==null?'—':formatMoney(spent-planned[key])));
    body.append(row);
  }
  comparison.append(head,body);
  host.append(dl,comparison,node('p','Fazladan tüketilen reçine ve süre gerçek giderlere dahildir. Fire bütçesi tahmin tarafında gösterilir.','hint tail'));
}
function refreshState() {
  const closed = !!current?.actual;
  byId('editFields').disabled = closed || isLegacy();
  byId('saveQuote').hidden = closed || isLegacy();
  syncSalesControls();
  byId('saveQuote').textContent = current ? 'Değişiklikleri kaydet' : 'Teklifi kaydet';
  byId('quoteStatus').textContent = closed ? 'Kapandı' : current ? 'Kayıtlı' : 'Taslak';
  if (dirty && current && !closed) byId('quoteStatus').textContent='Düzenleniyor';
  updateFiles(); updateSummary(); updateActualView();
}
function markEdited() {
  dirty = true;
  if(current) byId('quoteStatus').textContent='Düzenleniyor';
  message('saveMessage'); updateSummary();
}
byId('quoteForm').addEventListener('input', event=>{
  if (['stl','goo'].includes(event.target.id) || byId('lineEditor').contains(event.target)) return;
  if (['finish','quantity'].includes(event.target.id))syncSalesControls();
  if (['amount','hours','unit'].includes(event.target.id) && slicing){slicing.edited=true;updateFiles();}
  markEdited();
});
byId('actualForm').addEventListener('input',()=>{actualDirty=true;message('actualMessage');});
function records() {
  const out=[];
  try {
    for(let i=0;i<localStorage.length;i++){
      const key=localStorage.key(i);
      if (!key?.startsWith(prefix)) continue;
      const row=JSON.parse(localStorage.getItem(key));
      if (row?.id && row.info && row.q) out.push(row);
    }
  } catch { message('storageStatus','Yerel kayıtlar okunamadı. Tarayıcı depolamasını kontrol et.',true); }
  return out.sort((a,b)=>b.updated.localeCompare(a.updated));
}
function updateArchive() {
  const rows=records();
  byId('count').textContent=String(rows.length);
  const host=byId('records'); host.replaceChildren();
  const search=byId('searchRecords').value.trim().toLocaleLowerCase('tr');
  const stage=byId('stageFilter').value;
  const visible=rows.filter(row=>{
    if(stage && stageOf(row)!==stage)return false;
    const names=(row.q.items || []).map(item=>item.name);
    return [reference(row),row.info.title,row.info.customer,...names].some(value=>String(value || '').toLocaleLowerCase('tr').includes(search));
  });
  if(rows.length && !visible.length){
    host.append(node('div','Bu arama ve aşamayla eşleşen teklif yok.','empty'));
    return;
  }
  if(!rows.length){
    const card=node('div',undefined,'empty');
    card.append(node('strong','Henüz kayıtlı teklif yok.'),node('p','Teklif masasındaki siparişi kaydettiğinde burada görünür.'));
    host.append(card); return;
  }
  visible.forEach(row=>{
    const button=node('button',undefined,'record');button.type='button';
    const left=node('span'),right=node('span',undefined,'stat');
    const cost=sale(row.q);
    left.append(node('strong',row.info.title),node('span',(row.info.customer || 'Müşteri belirtilmedi')+' · '+reference(row)+' · '+shortDate.format(new Date(row.updated)),'desc'));
    right.append(node('strong',money.format(cost.price)),node('span',stages[stageOf(row)] || stages.prepared,'desc'));
    button.append(left,right);
    button.addEventListener('click',()=>{if(canDiscard()) load(row);});
    host.append(button);
  });
}
function show(panel) {
  const isEditor=panel==='editor';
  byId('editor').hidden=!isEditor;byId('archive').hidden=isEditor;
  byId('editorNav').removeAttribute('aria-current');byId('archiveNav').removeAttribute('aria-current');
  byId(isEditor?'editorNav':'archiveNav').setAttribute('aria-current','page');
  if (!isEditor) updateArchive();
  window.scrollTo(0,0);
}
function load(row) {
  current=row;
  multi=row?.q.pricingMode==='lines-v1';
  dirty=false;actualDirty=false;
  ++stlRevision;++importRevision;++requestRevision;
  byId('extractAI').disabled=!localAI;
  byId('quoteForm').reset();byId('actualForm').reset();byId('requestPanel').open=false;
  ['saveMessage','parseMessage','actualMessage','gooMessage','modeHelp'].forEach(id=>message(id));
  LineEditor.set(multi ? row.q.items : []);
  attachment=row?.attachment || null;
  slicing=row?.slicing ? {...row.slicing} : null;
  if(row){
    for(const id of infoKeys) byId(id).value=row.info[id] || '';
    byId('stage').value=row.info.stage || 'prepared';
    for(const id of ['quantity',...costKeys,'unit']) byId(id).value=row.q[id] ?? '';
    if(!isLegacy() && !multi)for(const id of ['saleGrams','finish','detailPieces'])byId(id).value=row.q[id] ?? '';
    byId('actualUnit').value=row.q.unit;
  }
  refreshState();show('editor');
}
byId('copyLegacy').addEventListener('click',()=>{
  if(!isLegacy() || !canDiscard())return;
  const source=current;
  load(null);
  for(const id of infoKeys)byId(id).value=source.info[id] ?? '';
  byId('stage').value='prepared';
  for(const id of ['quantity',...costKeys,'unit'])byId(id).value=source.q[id] ?? '';
  attachment=source.attachment?structuredClone(source.attachment):null;
  slicing=source.slicing?structuredClone(source.slicing):null;
  refreshState();markEdited();
  byId('saleGrams').focus();
  message('saveMessage','Yeni taslak hazır. Net parça ağırlığını gir ve boya seçimini kontrol et.');
});
LineEditor.init(byId('lineEditor'),()=>markEdited());
byId('multiToggle').addEventListener('click',()=>{
  if(multi){
    const items=LineEditor.get();
    if(items.length>1){
      message('modeHelp','Tek parça görünümüne dönmek için listede yalnızca bir kalem bırak.',true);
      return;
    }
    const item=items[0];
    if(item){
      if(item.name && byId('title').value && item.name!==byId('title').value &&
         !window.confirm('Tek parça görünümünde sipariş adı kullanılacak. Devam edilsin mi?'))return;
      byId('quantity').value=item.quantity ?? 1;
      byId('saleGrams').value=item.gramsEach>0 && item.quantity>0 ? item.gramsEach*item.quantity : '';
      byId('finish').value=item.finish;
      byId('detailPieces').value=item.detailPieces ?? 0;
      if(!byId('title').value)byId('title').value=item.name || '';
    }
  }else{
    const qty=byId('quantity').valueAsNumber || 1;
    const grams=byId('saleGrams').valueAsNumber;
    LineEditor.set([{name:byId('title').value.trim(),quantity:qty,gramsEach:Number.isFinite(grams)?grams/qty:null,
      finish:byId('finish').value,detailPieces:byId('detailPieces').valueAsNumber || 0}]);
  }
  multi=!multi;
  message('modeHelp');syncSalesControls();markEdited();
});
byId('searchRecords').addEventListener('input',updateArchive);
byId('stageFilter').addEventListener('change',updateArchive);
function canDiscard() {return !(dirty || actualDirty) || window.confirm('Kaydedilmemiş değişiklikler var. Yine de devam edilsin mi?');}
byId('newQuote').addEventListener('click',()=>{if(canDiscard())load(null);});
byId('newFromArchive').addEventListener('click',()=>{if(canDiscard())load(null);});
byId('editorNav').addEventListener('click',()=>show('editor'));
byId('archiveNav').addEventListener('click',()=>show('archive'));
window.addEventListener('storage',e=>{if(!e.key || e.key.startsWith(prefix))updateArchive();});
function persist(row) {
  const key=prefix+row.id;
  try {
    const prev=localStorage.getItem(key);
    if(current && (!prev || JSON.parse(prev).version!==current.version)) throw Error('Bu kayıt başka sekmede değişti. Kayıtlardan yeniden aç.');
    localStorage.setItem(key,JSON.stringify(row));
  } catch(error) { throw Error(error.message?.includes('başka sekmede')?error.message:'Teklif kaydedilemedi. Tarayıcı depolaması kapalı veya dolu olabilir.',{cause:error}); }
  current=row;
  dirty=false;actualDirty=false;updateArchive();refreshState();
}
function validForm() {
  if (!byId('quoteForm').reportValidity()) return false;
  if (!byId('title').value.trim()){ byId('title').focus();message('saveMessage','Parça veya iş adını yaz.',true);return false; }
  return true;
}
byId('quoteForm').addEventListener('submit', e=>{
  e.preventDefault();if(current?.actual || isLegacy() || !validForm()) return;
  try{
    const q=estimate();sale(q);
    const now=new Date().toISOString();
    persist({id:current?.id || crypto.randomUUID(),version:(current?.version || 0)+1,created:current?.created || now,quoteDate:current?.quoteDate || current?.created || now,updated:now,info:info(),q,attachment,slicing,actual:null});
    message('saveMessage','Teklif bu tarayıcıya kaydedildi.');
  }catch(error){message('saveMessage',error.message,true);}
});
byId('actualForm').addEventListener('submit',e=>{
  e.preventDefault();if(!current || current.actual) return;
  if(dirty){message('actualMessage','İşi kapatmadan önce teklif değişikliklerini kaydet.',true);return;}
  try{
    const actual={unit:byId('actualUnit').value};
    for(const [key,id] of Object.entries(actualIds)) actual[key]=readNumber(id);
    const requiredRates=[[actual.unit==='ml'?'rateMl':'rateG','reçine tarifesi'],['machineRate','makine saati'],['laborRate','işçilik saati']];
    const missing=requiredRates.filter(([key])=>current.q[key]==null).map(([,label])=>label);
    if(missing.length)throw Error('Atölye tarifesinde '+missing.join(', ')+' alanlarını doldurup teklifi kaydet. Ardından işi kapatabilirsin.');
    QuoteEngine.actual(current.q,actual);
    if(!window.confirm('İş bu gerçekleşen değerlerle kapatılsın mı? Kapanan teklif salt okunur saklanır.')) return;
    persist({...current,version:current.version+1,updated:new Date().toISOString(),actual});
    message('actualMessage','Gerçekleşen maliyet kaydedildi. İş kapandı.');
  }catch(error){message('actualMessage',error.message,true);}
});
byId('stl').addEventListener('change',async e=>{
  const file=e.target.files[0];e.target.value='';if(!file) return;
  const revision=++stlRevision;
  try{
    if(file.size>64*1024*1024)throw Error('Bu sürüm en fazla 64 MB STL inceleyebilir.');
    const buffer=await file.arrayBuffer();if(revision!==stlRevision || current?.actual)return;
    const geometry=QuoteEngine.parseSTL(buffer);
    attachment={name:file.name,dimensions:geometry.dimensions,triangles:geometry.triangles};
    updateFiles();markEdited();
  }catch(error){if(revision===stlRevision){updateFiles();byId('stlInfo').textContent+=' · '+error.message;}}
});
byId('removeSTL').addEventListener('click',()=>{++stlRevision;attachment=null;updateFiles();markEdited();});
byId('goo').addEventListener('change',async e=>{
  const files=Array.from(e.target.files);e.target.value='';if(!files.length)return;
  const revision=++importRevision;
  message('gooMessage','Tabla bilgileri okunuyor…');
  try{
    const plates=[];
    for(const file of files){
      if(revision!==importRevision)return;
      try { plates.push(await GooReader.read(file)); }
      catch(error){throw Error(file.name+' · '+error.message,{cause:error});}
    }
    if(revision!==importRevision || current?.actual)return;
    const ml=plates.reduce((sum,p)=>sum+p.ml,0),hours=plates.reduce((sum,p)=>sum+p.hours,0);
    if(![ml,hours].every(v=>Number.isFinite(v)&&v>0))throw Error('Dosyadaki toplamlar kullanılabilir değil.');
    byId('amount').value=Number(ml.toFixed(6));byId('hours').value=Number(hours.toFixed(8));byId('unit').value='ml';
    slicing={names:files.map(file=>file.name),ml,hours,edited:false};
    updateFiles();markEdited();message('gooMessage',plates.length+' tablanın toplamı aktarıldı. Aynı tabloyu birden fazla basacaksan toplamları buna göre güncelle.');
  }catch(error){if(revision===importRevision)message('gooMessage',error.message+' Toplamları elle girebilirsin.',true);}
});
function applyParsed(result) {
  const ids={name:'customer',quantity:'quantity',resin:'resinName',color:'color',deadline:'deadline',notes:'notes'};
  if(!multi && ['painted','unpainted'].includes(result.finish))ids.finish='finish';
  if(multi)delete ids.quantity;
  const pairs=Object.entries(ids).filter(([key])=>result[key]!==undefined && result[key]!==null && String(result[key]).trim());
  if(!pairs.length){message('parseMessage','Belirgin bir alan bulunamadı. Alanları elle doldurabilirsin.');return;}
  const changes=pairs.filter(([key,id])=>byId(id).value.trim() && byId(id).value!==String(result[key]) && !(id==='resinName' && byId(id).value==='Anycubic'));
  if(changes.length && !window.confirm('Önceden doldurduğun alanlar da güncellenecek. Ayıklanan bilgiler uygulansın mı?')){message('parseMessage','Değişiklik uygulanmadı.');return;}
  pairs.forEach(([key,id])=>{
    if(id==='quantity'){
      const n=Number(result[key]);
      if(Number.isSafeInteger(n) && n>=1 && n<=1000000)byId(id).value=n;
    }else if(id==='finish')byId(id).value=result.finish;
    else byId(id).value=String(result[key]).trim().slice(0,byId(id).maxLength);
  });
  syncSalesControls();markEdited();message('parseMessage','Talep işlendi. Doldurulan alanları kontrol et.');
}
function requestText(){const value=byId('request').value.trim();if(!value){byId('request').focus();message('parseMessage','Önce müşteri mesajını yapıştır.',true);}return value;}
byId('extract').addEventListener('click',()=>{const text=requestText();if(text)try{applyParsed(QuoteEngine.parseRequest(text));}catch(error){message('parseMessage',error.message,true);}});
byId('extractAI').addEventListener('click',async()=>{
  const text=requestText();if(!text || !localAI)return;
  const revision=++requestRevision;byId('extractAI').disabled=true;message('parseMessage','Codex talebi ayıklıyor…');
  try{
    const response=await fetch('/api/parse',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})});
    if(!response.headers.get('content-type')?.includes('application/json')) throw Error('Yerel Codex servisine ulaşılamadı. Cihazda ayıklamayı kullanabilirsin.');
    const data=await response.json();
    if(!response.ok)throw Error(data.error || 'Codex isteği tamamlanamadı.');
    if(revision===requestRevision && !current?.actual && text===byId('request').value.trim())applyParsed(data);
    else if(revision===requestRevision)message('parseMessage','Talep değişti. Yeni mesajı tekrar ayıkla.');
  }catch(error){if(revision===requestRevision)message('parseMessage',error.message,true);}
  finally{if(revision===requestRevision)byId('extractAI').disabled=false;}
});
function makePrintSheet() {
  const q=estimate(), result=sale(q), meta=info(), host=byId('printSheet');
  const date=current?.quoteDate ? new Date(current.quoteDate) : current?.created ? new Date(current.created) : new Date();
  host.replaceChildren(node('p','MicronForge','print-brand'),node('h1','3B baskı teklifi'),node('p','Teklif tarihi · '+shortDate.format(date)),node('h2',meta.title));
  const dl=node('dl');
  if(current)detailRow(dl,'Teklif no',reference(current));
  if(meta.validUntil)detailRow(dl,'Geçerlilik tarihi',localDate(meta.validUntil));
  if(meta.customer) detailRow(dl,'Müşteri',meta.customer);
  if(meta.resinName)detailRow(dl,'Reçine',meta.resinName);
  if(meta.color)detailRow(dl,'Renk',meta.color);
  if(meta.deadline)detailRow(dl,'Talep edilen teslim',meta.deadline);
  detailRow(dl,'Adet',number.format(result.quantity ?? q.quantity));
  host.append(dl);
  if(result.lines){
    const table=node('table',undefined,'print-items');
    const header=table.createTHead().insertRow();
    for(const text of ['Parça / boya','Adet','Gram/adet','Tarife (TL/g)','Ek boya','Tutar'])header.append(node('th',text));
    const body=table.createTBody();
    for(const line of result.lines){
      const row=body.insertRow();
      const name=row.insertCell();
      name.append(node('strong',line.name),node('small',line.finish==='painted'?'Boyalı':'Boyasız'));
      for(const text of [number.format(line.quantity),number.format(line.gramsEach),number.format(line.rate),
        line.paintExtra ? line.detailPieces+' × 300 TL' : '—',money.format(line.price)])row.insertCell().textContent=text;
    }
    host.append(table);
  }else{
    if(q.pricingMode==='gram-v1')addSalesDetails(dl,q,result);
    detailRow(dl,'Ortalama birim fiyat',money.format(result.unit));
  }
  const total=node('dl');
  detailRow(total,'Teklif toplamı',money.format(result.price),'price-row');
  host.append(total);
  if(meta.customerNote)host.append(node('h2','Teklif notu'),node('p',meta.customerNote,'client-note'));
  host.append(node('p','Tutarlar Türk lirasıdır. KDV ve kargo hariçtir.','print-fine'));
}
byId('printQuote').addEventListener('click',()=>{
  if(!validForm())return;
  try{makePrintSheet();window.print();}catch(error){message('saveMessage',error.message,true);}
});
window.addEventListener('beforeprint',()=>{try{makePrintSheet();}catch{byId('printSheet').replaceChildren(node('p','Teklifi yazdırmak için eksik alanları tamamla.'));}});
updateArchive();refreshState();
