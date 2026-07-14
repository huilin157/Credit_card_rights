const search = document.querySelector('#merchant-search');
const suggestions = document.querySelector('#suggestions');
const comparison = document.querySelector('#comparison');
const comparisonEmpty = document.querySelector('#comparison-empty');
const plannerMerchant = document.querySelector('#planner-merchant');
const plannerAmount = document.querySelector('#planner-amount');
const basket = document.querySelector('#basket');
const switchAdvice = document.querySelector('#switch-advice');
const purchases = [];
const knownMerchants = Object.keys(merchantAliases);

document.querySelector('#merchant-list').innerHTML = knownMerchants.map(name => `<option value="${name}">`).join('');

function normal(value) { return value.trim().toLowerCase().replace(/\s+/g, ''); }
function escapeHtml(value) { return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]); }
function canonical(value) {
  const query = normal(value);
  return knownMerchants.find(name => [name, ...merchantAliases[name]].some(alias => normal(alias).includes(query) || query.includes(normal(alias)))) || value.trim();
}
function matches(merchant, term) {
  const target = normal(merchant); const terms = merchantAliases[term] || [term];
  return terms.some(item => target.includes(normal(item)) || normal(item).includes(target));
}
function optionsFor(merchant) {
  return cards.flatMap(card => card.plans.filter(plan => plan.merchants.some(term => matches(merchant, term)))
    .map(plan => ({ card, plan }))).sort((a,b) => b.plan.rate - a.plan.rate);
}
function rateText(rate) { return `${Number.isInteger(rate) ? rate : rate.toFixed(1)}%`; }
function cardMarkup(item, index, merchant) {
  const label = index === 0 ? '最佳選擇' : index === 1 ? '第二推薦' : '其他選擇';
  return `<article class="result-card ${index < 2 ? 'ranked' : ''}">
    <div class="result-label">${label}</div><div class="result-top"><h3>${item.card.short}</h3><strong>${rateText(item.plan.rate)}</strong></div>
    <p>${item.plan.name}${item.plan.note ? ` · ${item.plan.note}` : ''}</p>
    <button class="add-result" data-merchant="${escapeHtml(merchant)}" type="button">加入今天清單</button>
  </article>`;
}
function showComparison(value) {
  const merchant = canonical(value);
  const options = optionsFor(merchant);
  if (!value.trim()) { suggestions.innerHTML = ''; comparison.hidden = true; comparisonEmpty.hidden = false; return; }
  const found = knownMerchants.filter(name => normal(name).includes(normal(value)) || merchantAliases[name].some(a => normal(a).includes(normal(value)))).slice(0, 6);
  suggestions.innerHTML = found.map(name => `<button type="button" role="option" data-name="${name}">${name}</button>`).join('');
  comparison.hidden = false; comparisonEmpty.hidden = true;
  comparison.innerHTML = options.length ? `<div class="result-title"><span>「${escapeHtml(merchant)}」</span><small>依回饋率排序</small></div><div class="result-list">${options.slice(0,4).map((x,i) => cardMarkup(x,i,merchant)).join('')}</div>` : `<div class="no-match"><strong>尚未找到「${escapeHtml(merchant)}」的指定回饋</strong><p>可將它加入今天清單，或改搜尋常見通路。</p></div>`;
}
search.addEventListener('input', e => showComparison(e.target.value));
search.addEventListener('focus', e => showComparison(e.target.value || ' '));
document.querySelector('#clear-search').addEventListener('click', () => { search.value = ''; showComparison(''); search.focus(); });
suggestions.addEventListener('click', e => { if (e.target.dataset.name) { search.value = e.target.dataset.name; showComparison(e.target.dataset.name); } });
comparison.addEventListener('click', e => { if (e.target.matches('.add-result')) { plannerMerchant.value = e.target.dataset.merchant; plannerAmount.focus(); document.querySelector('.planner-section').scrollIntoView({ behavior: 'smooth', block: 'center' }); } });

function calculatePlan(card) {
  return card.plans.map(plan => ({ plan, reward: purchases.reduce((sum, item) => sum + (plan.merchants.some(term => matches(item.merchant, term)) ? item.amount * plan.rate / 100 : 0), 0) }))
    .sort((a,b) => b.reward - a.reward)[0];
}
function renderBasket() {
  if (!purchases.length) { basket.innerHTML = '<p>尚未加入消費項目。</p>'; switchAdvice.hidden = true; return; }
  basket.innerHTML = `<ul>${purchases.map((item,i) => `<li><span>${escapeHtml(item.merchant)}</span><b>$${item.amount.toLocaleString('zh-TW')}</b><button type="button" data-remove="${i}" aria-label="移除 ${escapeHtml(item.merchant)}">×</button></li>`).join('')}</ul>`;
  const advice = cards.filter(card => card.switchable).map(card => ({card, ...calculatePlan(card)}));
  switchAdvice.hidden = false;
  switchAdvice.innerHTML = `<p class="advice-kicker">明天的方案建議</p>${advice.map(item => `<div class="advice-row"><span>${item.card.short}</span><strong>${item.plan.name}</strong><small>估計多拿 ${Math.round(item.reward).toLocaleString('zh-TW')} 元回饋</small></div>`).join('')}<p class="advice-foot">請於今天 23:59 前切換；估算未扣除活動上限、登錄與支付條件。</p>`;
}
document.querySelector('#planner-form').addEventListener('submit', e => { e.preventDefault(); const amount = Number(plannerAmount.value); if (!plannerMerchant.value.trim() || !Number.isFinite(amount) || amount <= 0) return; purchases.push({merchant: canonical(plannerMerchant.value), amount}); plannerMerchant.value = ''; plannerAmount.value = ''; renderBasket(); });
basket.addEventListener('click', e => { const index = e.target.dataset.remove; if (index !== undefined) { purchases.splice(Number(index), 1); renderBasket(); } });
