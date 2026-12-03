import {
  BLACKLISTED_CLICHES,
  MARKETING_SCHOOLS,
  PSYCH_TRIGGERS,
  ARCHETYPE_LEGENDS,
  TOP_20_MARKETERS,
  PRESET_EXAMPLES,
  synthesizeLocalCampaign,
  enhanceWithConfiguredAPIs
} from './engine.js?v=6';

const reactor3D = { pulse() {}, setTheme() {} };

// عناصر النموذج
const form = document.getElementById('ad-form');
const inputProduct = document.getElementById('input-product');
const inputAudience = document.getElementById('input-audience');
const inputPain = document.getElementById('input-pain');
const inputOffer = document.getElementById('input-offer');
const inputPlatform = document.getElementById('input-platform');
const inputAwareness = document.getElementById('input-awareness');
const inputEmotion = document.getElementById('input-emotion');
const generateBtn = document.getElementById('generate-btn');
const geminiHint = document.getElementById('gemini-status-hint');

// Toast helper
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2400);
}

// تهيئة الأزرار الجاهزة والكليشيهات
function initStaticUI() {
  const presetsWrap = document.getElementById('preset-buttons');
  PRESET_EXAMPLES.forEach((p, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white/5 hover:bg-amber-500/20 border border-white/10 hover:border-amber-400/50 text-slate-200 transition';
    btn.textContent = p.label;
    btn.addEventListener('click', () => {
      fillPreset(p);
      runSynthesis();
    });
    presetsWrap.appendChild(btn);
    if (idx === 0) fillPreset(p);
  });

  const clichesStrip = document.getElementById('cliches-strip');
  BLACKLISTED_CLICHES.forEach((phrase) => {
    const span = document.createElement('span');
    span.className = 'px-2.5 py-1 rounded-lg text-[11px] bg-rose-500/10 border border-rose-500/25 text-rose-300 line-through opacity-80';
    span.textContent = phrase;
    clichesStrip.appendChild(span);
  });

  // تعبئة تبويب المدارس والدراسات
  const schoolsDir = document.getElementById('schools-directory');
  MARKETING_SCHOOLS.forEach((s) => {
    const card = document.createElement('div');
    card.className = 'studio-card p-5 space-y-2.5';
    card.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <h3 class="text-sm font-extrabold text-white">${s.name}</h3>
        <span class="w-3 h-3 rounded-full shrink-0" style="background:${s.color}"></span>
      </div>
      <p class="text-[11px] text-amber-300 font-semibold">${s.sources}</p>
      <p class="text-xs text-slate-300 leading-relaxed">${s.insight}</p>
    `;
    schoolsDir.appendChild(card);
  });

  const triggersDir = document.getElementById('triggers-directory');
  PSYCH_TRIGGERS.forEach((t) => {
    const card = document.createElement('div');
    card.className = 'studio-card p-4 space-y-2';
    card.innerHTML = `
      <h4 class="text-sm font-extrabold text-amber-300">${t.name}</h4>
      <p class="text-[11px] text-cyan-300">${t.legend}</p>
      <p class="text-xs text-slate-300 leading-relaxed">${t.brainEffect}</p>
      <div class="pt-2 border-t border-white/10 text-[11px] text-slate-400"><strong class="text-white">التطبيق:</strong> ${t.mechanism}</div>
    `;
    triggersDir.appendChild(card);
  });

  const legendsDir = document.getElementById('legends-directory');
  ARCHETYPE_LEGENDS.forEach((l) => {
    const card = document.createElement('div');
    card.className = 'studio-card p-5 space-y-2';
    card.innerHTML = `
      <h4 class="text-sm font-extrabold text-white">${l.name}</h4>
      <p class="text-xs text-amber-200 italic">"${l.quote}"</p>
      <p class="text-xs text-slate-300 bg-black/40 p-3 rounded-xl border border-white/5">${l.example}</p>
    `;
    legendsDir.appendChild(card);
  });

  const top20Dir = document.getElementById('top20-directory');
  if (top20Dir) {
    TOP_20_MARKETERS.forEach((m) => {
      const card = document.createElement('div');
      card.className = 'studio-card p-4 space-y-1.5';
      card.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <span class="tabular-nums text-[11px] font-black text-amber-400">#${m.rank}</span>
          <span class="text-[10px] text-slate-400 truncate">${m.domain}</span>
        </div>
        <h4 class="text-xs font-extrabold text-white">${m.name}</h4>
        <p class="text-[11px] text-slate-300 leading-relaxed">${m.philosophy}</p>
      `;
      top20Dir.appendChild(card);
    });
  }
}

function fillPreset(p) {
  inputProduct.value = p.product;
  inputAudience.value = p.audience;
  inputPain.value = p.pain;
  inputOffer.value = p.offer;
  inputPlatform.value = p.platform;
  inputAwareness.value = p.awareness;
}

function renderEquation(equationResult) {
  const { vector, winner, rankedSchools } = equationResult;
  document.getElementById('winner-badge').textContent = `الفائزة: ${winner.shortName} (${winner.score}/100)`;

  const vecEl = document.getElementById('equation-vector');
  const labels = [
    { key: 'pain', name: 'شدة الألم (P)' },
    { key: 'trustDeficit', name: 'أزمة الثقة (T)' },
    { key: 'awarenessGap', name: 'فجوة الوعي (A)' },
    { key: 'urgency', name: 'الاستعجال (U)' },
    { key: 'sensory', name: 'الحسية (S)' },
    { key: 'status', name: 'الهوية (E)' }
  ];
  vecEl.innerHTML = labels.map(l => `
    <div class="bg-black/45 border border-white/10 rounded-xl p-2 text-center">
      <div class="text-[10px] text-slate-400">${l.name}</div>
      <div class="text-sm font-black text-amber-300 mt-0.5">${Math.round(vector[l.key] * 100)}%</div>
    </div>
  `).join('');

  const rankEl = document.getElementById('schools-ranking');
  rankEl.innerHTML = rankedSchools.map((s, i) => `
    <div class="space-y-1">
      <div class="flex items-center justify-between text-xs">
        <span class="font-bold ${i === 0 ? 'text-amber-300' : 'text-slate-300'}">${i + 1}. ${s.name}</span>
        <span class="font-black text-white">${s.score}/100</span>
      </div>
      <div class="w-full h-2 rounded-full bg-white/10 overflow-hidden">
        <div class="h-full rounded-full transition-all duration-500" style="width:${s.score}%; background:${s.color}"></div>
      </div>
    </div>
  `).join('');

  document.getElementById('winner-insight-box').innerHTML = `
    <div class="font-bold text-amber-300 mb-1">لماذا اختارت المعادلة (${winner.shortName})؟</div>
    <div>${winner.insight}</div>
    <div class="mt-1.5 text-[11px] text-amber-200/80"><strong>المرجع الموثق:</strong> ${winner.sources}</div>
  `;
}

function renderAds(ads) {
  const container = document.getElementById('ads-container');
  container.innerHTML = '';
  ads.forEach((ad) => {
    const card = document.createElement('article');
    card.className = 'studio-card p-5 flex flex-col justify-between space-y-4';

    const storyboardHtml = ad.storyboard ? `
      <div class="space-y-1.5">
        <div class="text-[11px] font-bold text-cyan-300">السكريبت البصري والصوتي:</div>
        <div class="space-y-1.5 max-h-40 overflow-y-auto scrollbar-thin pr-1">
          ${ad.storyboard.map(st => `
            <div class="bg-black/45 border border-white/10 rounded-lg p-2 text-[11px]">
              <span class="text-amber-300 font-bold">${st.time}:</span>
              <span class="text-slate-300">${st.visual}</span>
              <div class="text-white mt-0.5 font-semibold">"${st.audio}"</div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    card.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h3 class="text-sm font-black text-white">${ad.title}</h3>
            <span class="text-[11px] text-amber-300">${ad.angleTag}</span>
          </div>
          <span class="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-black">
            ${ad.neuroScore}/100
          </span>
        </div>

        <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-400/30">
          <div class="text-[10px] text-amber-300 font-bold mb-1">الخطاف (أول 1.5 ثانية):</div>
          <p class="text-xs font-bold text-white leading-relaxed">${ad.hook}</p>
        </div>

        ${storyboardHtml}

        <div>
          <div class="text-[11px] font-bold text-slate-300 mb-1">النص الإعلاني الجاهز للنشر:</div>
          <pre class="whitespace-pre-wrap font-sans text-xs text-slate-200 bg-black/50 p-3 rounded-xl border border-white/10 leading-relaxed">${ad.copy}</pre>
        </div>

        <div class="flex items-center justify-between text-xs bg-white/5 px-3 py-2 rounded-lg">
          <span class="text-slate-400">زر الإجراء (CTA):</span>
          <span class="font-bold text-cyan-300">${ad.cta}</span>
        </div>

        <p class="text-[11px] text-slate-400 leading-relaxed border-t border-white/10 pt-2">
          <strong class="text-amber-300">التحليل النفسي:</strong> ${ad.whyItWorks}
        </p>
      </div>

      <button class="copy-ad-btn w-full py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-amber-500 hover:text-black text-white transition">
        نسخ هذا الإعلان كاملاً
      </button>
    `;

    card.querySelector('.copy-ad-btn').addEventListener('click', () => {
      const fullText = `${ad.title}\n\nالخطاف:\n${ad.hook}\n\nالنص:\n${ad.copy}\n\nCTA: ${ad.cta}`;
      navigator.clipboard.writeText(fullText);
      showToast('تم نسخ الحملة الإعلانية بنجاح!');
    });

    container.appendChild(card);
  });
}

function renderNineSquares(nineSquares) {
  const grid = document.getElementById('nine-squares-grid');
  grid.innerHTML = '';
  nineSquares.forEach((sq) => {
    const phaseBadge = sq.phase === 'before' ? 'text-cyan-300' : (sq.phase === 'during' ? 'text-amber-300' : 'text-emerald-300');
    const card = document.createElement('div');
    card.className = 'studio-card p-4 flex flex-col justify-between space-y-3';
    card.innerHTML = `
      <div class="space-y-2">
        <div class="flex items-center justify-between text-[11px]">
          <span class="font-bold ${phaseBadge}">${sq.phaseName}</span>
          <span class="tabular-nums w-6 h-6 rounded-full bg-[#171a21] border border-[#242834] text-white font-black flex items-center justify-center">${sq.num}</span>
        </div>
        <h3 class="text-sm font-extrabold text-white">${sq.title}</h3>
        <textarea rows="4" class="studio-input w-full p-2.5 text-xs text-slate-200 leading-relaxed">${sq.value}</textarea>
      </div>
      <div class="text-[11px] text-amber-200/90 bg-[#171a21] border border-amber-500/20 rounded-lg p-2.5">
        <strong class="text-amber-300">ملاحظة:</strong> ${sq.tip}
      </div>
    `;
    grid.appendChild(card);
  });
}

let latestCampaign = null;

async function runSynthesis() {
  const input = {
    product: inputProduct.value,
    audience: inputAudience.value,
    pain: inputPain.value,
    offer: inputOffer.value,
    platform: inputPlatform.value,
    awareness: inputAwareness.value,
    emotion: inputEmotion ? inputEmotion.value : 'silent_shame'
  };

  reactor3D.pulse();
  let campaign = synthesizeLocalCampaign(input);

  const apiList = getApiList().filter(a => a.enabled !== false && a.apiKey);
  if (apiList.length > 0) {
    generateBtn.disabled = true;
    generateBtn.textContent = `جاري التحليل والتوليد عبر (${apiList.length}) API...`;
    try {
      const aiResult = await enhanceWithConfiguredAPIs(apiList, input, campaign.equationResult);
      if (Array.isArray(aiResult?.ads) && aiResult.ads.length > 0) {
        campaign.ads = aiResult.ads.map((a, idx) => ({
          ...campaign.ads[idx],
          ...a
        }));
        showToast(`تم التوليد بنجاح عبر ${aiResult.usedProvider}`);
      }
    } catch (err) {
      showToast('تم التشغيل بالمحرك المحلي (تعذر الاتصال بالمفاتيح المضافة)');
    } finally {
      generateBtn.disabled = false;
      generateBtn.innerHTML = '<span>إنشاء الحملة وتحليل المعادلة</span>';
    }
  }

  latestCampaign = campaign;
  renderEquation(campaign.equationResult);
  renderAds(campaign.ads);
  renderNineSquares(campaign.nineSquares);
}

// التبويبات والأحداث
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.remove('bg-amber-500', 'text-black');
      b.classList.add('text-slate-300');
    });
    btn.classList.add('bg-amber-500', 'text-black');
    btn.classList.remove('text-slate-300');

    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.add('hidden'));
    document.getElementById(`tab-${target}`).classList.remove('hidden');
  });
});

document.querySelectorAll('.theme-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('ring-2', 'ring-white/60'));
    btn.classList.add('ring-2', 'ring-white/60');
    reactor3D.setTheme(btn.dataset.theme);
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  runSynthesis();
});

document.getElementById('print-blueprint-btn').addEventListener('click', () => window.print());

document.getElementById('copy-all-ads-btn').addEventListener('click', () => {
  if (!latestCampaign) return;
  const text = latestCampaign.ads.map(a => `${a.title}\nالخطاف: ${a.hook}\n${a.copy}\nCTA: ${a.cta}`).join('\n\n---\n\n');
  navigator.clipboard.writeText(text);
  showToast('تم نسخ جميع الحملات الإعلانية!');
});

// إدارة مفاتيح API المتعددة (Multi-API Pool)
const modal = document.getElementById('gemini-modal');
const keyInput = document.getElementById('gemini-api-key-input');
const providerSelect = document.getElementById('api-provider-select');
const modelInput = document.getElementById('api-model-input');
const baseUrlWrap = document.getElementById('api-baseurl-wrap');
const baseUrlInput = document.getElementById('api-baseurl-input');
const apiListContainer = document.getElementById('api-list-container');

function getApiList() {
  try {
    return JSON.parse(localStorage.getItem('tasweeqi_api_pool') || '[]');
  } catch {
    return [];
  }
}

function saveApiList(list) {
  localStorage.setItem('tasweeqi_api_pool', JSON.stringify(list));
  updateGeminiHint();
  renderApiList();
}

function updateGeminiHint() {
  const activeCount = getApiList().filter(a => a.enabled !== false && a.apiKey).length;
  geminiHint.innerHTML = activeCount > 0
    ? `مفعّل: <span class="text-emerald-300 font-bold">المعادلة الرياضية + (${activeCount}) API متصل</span>`
    : 'يعمل بالمحرك المحلي فوراً • <span class="text-amber-300">يدعم ربط أي عدد من مفاتيح API</span>';
}

function renderApiList() {
  const list = getApiList();
  if (list.length === 0) {
    apiListContainer.innerHTML = '<div class="text-xs text-slate-500 text-center py-3 border border-dashed border-[#242834] rounded-xl">لا توجد مفاتيح مضافة بعد (تعمل الأداة محلياً مجاناً)</div>';
    return;
  }
  apiListContainer.innerHTML = '';
  list.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = 'flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#171a21] border border-[#242834] text-xs';
    row.innerHTML = `
      <div class="truncate">
        <span class="font-bold text-amber-300 uppercase">${item.provider}</span>
        <span class="text-slate-400 mx-1">•</span>
        <span class="text-slate-300">${item.model || 'افتراضي'}</span>
        <span class="text-slate-500 mr-2">(${item.apiKey.slice(0, 6)}•••)</span>
      </div>
      <button type="button" class="remove-api-btn text-rose-400 hover:text-rose-300 font-bold px-2">حذف</button>
    `;
    row.querySelector('.remove-api-btn').addEventListener('click', () => {
      const next = getApiList();
      next.splice(idx, 1);
      saveApiList(next);
    });
    apiListContainer.appendChild(row);
  });
}

providerSelect.addEventListener('change', () => {
  baseUrlWrap.classList.toggle('hidden', providerSelect.value !== 'custom');
});

document.getElementById('add-api-btn').addEventListener('click', () => {
  const apiKey = keyInput.value.trim();
  if (!apiKey) {
    showToast('أدخل مفتاح الـ API أولاً');
    return;
  }
  const list = getApiList();
  list.push({
    provider: providerSelect.value,
    model: modelInput.value.trim(),
    baseUrl: baseUrlInput.value.trim(),
    apiKey,
    enabled: true
  });
  keyInput.value = '';
  modelInput.value = '';
  baseUrlInput.value = '';
  saveApiList(list);
  showToast('تمت إضافة المفتاح إلى القائمة!');
});

document.getElementById('open-gemini-modal').addEventListener('click', () => {
  renderApiList();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
});

document.getElementById('close-gemini-modal').addEventListener('click', () => {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
});

document.getElementById('save-gemini-key').addEventListener('click', () => {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
});

document.getElementById('clear-gemini-key').addEventListener('click', () => {
  saveApiList([]);
  showToast('تم مسح جميع المفاتيح');
});

// تشغيل أولي
initStaticUI();
updateGeminiHint();
runSynthesis();
