/* global QuoteEngine */
;(function () {
  'use strict';

  const limit = 80;
  const currency = new Intl.NumberFormat('tr-TR', {style:'currency', currency:'TRY'});
  const grams = new Intl.NumberFormat('tr-TR', {maximumFractionDigits:4});
  const fieldLabels = {
    name: 'Parça adı',
    quantity: 'Adet',
    gramsEach: 'Tek parçanın net ağırlığı (g)',
    finish: 'Boyama',
    detailPieces: 'Büyük ve çok detaylı boyalı parça adedi',
  };

  let root, rows, addButton, status, change, events;
  const blankItem = () => ({name:'', quantity:1, gramsEach:null, finish:'unpainted', detailPieces:0});
  const field = (row,key) => row.querySelector('[data-field="'+key+'"]');

  // Kayıt veya müşteri metni şablona dahil edilmez. Kullanıcı metni aşağıda form değerine atanır.
  function createRow(item) {
    const row = document.createElement('fieldset');
    row.className = 'le-row';
    row.innerHTML = `
      <legend></legend>
      <div class="le-fields">
        <label class="le-name">Parça adı<input data-field="name" required maxlength="160" placeholder="Örn. Figür gövdesi"></label>
        <label>Adet<input data-field="quantity" type="number" required min="1" max="1000000" step="1"></label>
        <label>Bir parçanın net ağırlığı<div class="unit-input"><input data-field="gramsEach" type="number" min="0.000001" max="10000000" step="any" required placeholder="Örn. 35"><span>g</span></div></label>
        <label>Boyama<select data-field="finish" class="finish-select"><option value="unpainted">Boyasız · 7 TL/g</option><option value="painted">Boyalı · 9 TL/g</option></select></label>
        <label class="le-detail" hidden>Büyük ve çok detaylı boyalı parça sayısı<input data-field="detailPieces" type="number" min="0" step="1" placeholder="0"><span class="field-note">Bu kalemdeki uygun parçaların her biri için +300 TL.</span></label>
      </div>
      <div class="le-bottom">
        <div class="le-amount"><small>Kalem tutarı</small><strong data-role="line-price">—</strong><span data-role="line-weight"></span></div>
        <div class="le-actions"><button type="button" class="le-action" data-action="duplicate">Kopyala</button><button type="button" class="le-action" data-action="remove">Kaldır</button></div>
      </div>`;
    for (const key of Object.keys(fieldLabels)) field(row,key).value = item[key] ?? '';
    updateRow(row);
    return row;
  }

  function readNumber(input) {
    return input.validity.valid && Number.isFinite(input.valueAsNumber) ? input.valueAsNumber : null;
  }

  function readRow(row) {
    const finish = field(row,'finish').value;
    const detail = field(row,'detailPieces');
    const hasDetail = finish === 'painted' && (detail.value !== '' || detail.validity.badInput);
    return {
      name: field(row,'name').value.trim(),
      quantity: readNumber(field(row,'quantity')),
      gramsEach: readNumber(field(row,'gramsEach')),
      finish,
      detailPieces: hasDetail ? readNumber(detail) : 0,
    };
  }

  function updateRow(row) {
    const painted = field(row,'finish').value === 'painted';
    const detail = field(row,'detailPieces');
    detail.disabled = !painted;
    row.querySelector('.le-detail').hidden = !painted;
    detail.max = String(readNumber(field(row,'quantity')) ?? 0);
    if (!painted) detail.value = '0';

    const item = readRow(row);
    let linePrice;
    try { linePrice = QuoteEngine.sale({pricingMode:'lines-v1',items:[item]}).price; }
    catch { /* Eksik taslakta fiyat henüz hesaplanmaz. */ }
    row.querySelector('[data-role="line-price"]').textContent = linePrice === undefined ? '—' : currency.format(linePrice);
    row.querySelector('[data-role="line-weight"]').textContent = item.quantity && item.gramsEach ? grams.format(item.quantity*item.gramsEach)+' g toplam' : '';
  }

  function renumber() {
    const list = Array.from(rows.children);
    list.forEach((row,index) => {
      const order = 'Kalem '+(index+1);
      row.querySelector('legend').textContent = order;
      for (const [key,label] of Object.entries(fieldLabels)) field(row,key).setAttribute('aria-label',order+' · '+label);
      const remove = row.querySelector('[data-action="remove"]');
      remove.setAttribute('aria-label',order+' · Kaldır');
      remove.disabled = list.length === 1;
      const duplicate = row.querySelector('[data-action="duplicate"]');
      duplicate.setAttribute('aria-label',order+' · Kopyala');
      duplicate.disabled = list.length >= limit;
    });
    addButton.disabled = list.length >= limit;
    status.textContent = list.length >= limit ? 'Bir teklife en fazla '+limit+' kalem eklenebilir.' : '';
  }

  function set(items) {
    if (!Array.isArray(items)) throw Error('Teklif kalemleri liste halinde olmalı.');
    if (items.length > limit) throw Error('Bir teklife en fazla '+limit+' kalem eklenebilir.');
    const list = items.length ? items : [blankItem()];
    rows.replaceChildren(...list.map(createRow));
    renumber();
  }

  function get() {
    return Array.from(rows.children, readRow);
  }

  function insert(item, after) {
    if (rows.children.length >= limit || addButton.matches(':disabled')) return;
    const row = createRow(item);
    if (after) after.after(row);
    else rows.append(row);
    renumber();
    field(row,'name').focus();
    change();
  }

  function add() {
    insert(blankItem());
  }

  function handleClick(event) {
    const button = event.target.closest('button[data-action]');
    if (!button || !root.contains(button) || button.matches(':disabled')) return;
    const row = button.closest('.le-row');
    if (button === addButton) return add();
    if (button.dataset.action === 'duplicate') return insert(readRow(row),row);
    if (button.dataset.action === 'remove' && rows.children.length > 1) {
      const neighbor = row.nextElementSibling || row.previousElementSibling;
      row.remove();
      renumber();
      field(neighbor,'name').focus();
      change();
    }
  }

  function init(container,onChange) {
    events?.abort();
    events = new AbortController();
    root = container;
    change = typeof onChange === 'function' ? onChange : () => {};
    rows = document.createElement('div');
    rows.className = 'le-rows';
    addButton = document.createElement('button');
    addButton.type = 'button';
    addButton.className = 'quiet le-add';
    addButton.dataset.action = 'add';
    addButton.textContent = 'Kalem ekle';
    status = document.createElement('span');
    status.className = 'field-note';
    status.setAttribute('role','status');
    root.replaceChildren(rows,addButton,status);
    root.addEventListener('click',handleClick,{signal:events.signal});
    root.addEventListener('input',event => {
      const row = event.target.closest('.le-row');
      if (!row || !event.target.dataset.field) return;
      updateRow(row);
      change();
    }, {signal:events.signal});
    set([]);
  }

  globalThis.LineEditor = Object.freeze({init,set,get,add});
})();
