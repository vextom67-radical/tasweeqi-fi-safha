import { init3DReactor } from './scene3d.js';

const canvas = document.getElementById('bg-3d-canvas');
const reactor3D = init3DReactor(canvas);

// تسلسل GSAP الافتتاحي البصري
if (window.gsap) {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('.gsap-bg-word', { scale: 1.12, opacity: 0, stagger: 0.12, duration: 1.0 })
    .from('.gsap-hud', { y: -14, opacity: 0, duration: 0.6 }, '-=0.7')
    .from('.gsap-monolith', { y: 36, opacity: 0, scale: 0.94, duration: 0.85 }, '-=0.65')
    .from('.gsap-float-chip', { x: 24, opacity: 0, stagger: 0.12, duration: 0.7 }, '-=0.5');

  // طفو مستمر ناعم للبطاقات الجانبية
  gsap.to('.gsap-float-chip', {
    y: -8,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    stagger: 0.4,
    ease: 'sine.inOut'
  });
}

// إمالة 3D ناعمة لبطاقة الدخول مع حركة الماوس
const monolithWrap = document.getElementById('monolith-wrap');
window.addEventListener('mousemove', (e) => {
  if (!monolithWrap) return;
  const rx = ((e.clientY / window.innerHeight) - 0.5) * -7;
  const ry = ((e.clientX / window.innerWidth) - 0.5) * 7;
  monolithWrap.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
});

// تغيير المزاج اللوني (Molten Gold / Ice Cyber / Emerald Royal / Crimson Noir)
document.querySelectorAll('.mood-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mood-btn').forEach((b) => {
      b.classList.remove('ring-2', 'ring-white/80');
      b.classList.add('opacity-70');
    });
    btn.classList.add('ring-2', 'ring-white/80');
    btn.classList.remove('opacity-70');
    document.body.setAttribute('data-mood', btn.dataset.mood);
    reactor3D.setTheme(btn.dataset.theme);
    reactor3D.pulse();
  });
});

// عناصر النموذج
const form = document.getElementById('auth-form');
const modeLoginBtn = document.getElementById('mode-login');
const modeSignupBtn = document.getElementById('mode-signup');
const nameWrap = document.getElementById('name-field-wrap');
const heading = document.getElementById('auth-heading');
const submitLabel = document.getElementById('submit-label');
const emailInput = document.getElementById('auth-email');
const passInput = document.getElementById('auth-password');
const errorBox = document.getElementById('auth-error');
const togglePassBtn = document.getElementById('toggle-pass');

let currentMode = 'login';

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2400);
}

function setMode(mode) {
  currentMode = mode;
  errorBox.classList.add('hidden');
  if (mode === 'signup') {
    modeSignupBtn.style.background = 'var(--accent-1)';
    modeSignupBtn.classList.add('text-black');
    modeSignupBtn.classList.remove('text-slate-400');
    modeLoginBtn.style.background = 'transparent';
    modeLoginBtn.classList.remove('text-black');
    modeLoginBtn.classList.add('text-slate-400');
    nameWrap.classList.remove('hidden');
    heading.textContent = 'عضوية جديدة';
    submitLabel.textContent = 'إنشاء الحساب';
    if (window.gsap) gsap.from(nameWrap, { height: 0, opacity: 0, duration: 0.35, ease: 'power2.out' });
  } else {
    modeLoginBtn.style.background = 'var(--accent-1)';
    modeLoginBtn.classList.add('text-black');
    modeLoginBtn.classList.remove('text-slate-400');
    modeSignupBtn.style.background = 'transparent';
    modeSignupBtn.classList.remove('text-black');
    modeSignupBtn.classList.add('text-slate-400');
    nameWrap.classList.add('hidden');
    heading.textContent = 'بوابة المبدعين';
    submitLabel.textContent = 'دخول الآن';
  }
  reactor3D.pulse();
}

modeLoginBtn.addEventListener('click', () => setMode('login'));
modeSignupBtn.addEventListener('click', () => setMode('signup'));

togglePassBtn.addEventListener('click', () => {
  const isPass = passInput.type === 'password';
  passInput.type = isPass ? 'text' : 'password';
  togglePassBtn.textContent = isPass ? 'إخفاء' : 'إظهار';
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  errorBox.classList.add('hidden');
  if (!emailInput.value.includes('@') || passInput.value.length < 6) {
    errorBox.textContent = 'تحقق من البريد الإلكتروني وكلمة المرور (6 أحرف على الأقل).';
    errorBox.classList.remove('hidden');
    return;
  }
  reactor3D.pulse();
  showToast('تم التحقق بنجاح! أهلاً بك في تسويقي في صفحة');
});

document.getElementById('sso-google').addEventListener('click', () => {
  reactor3D.pulse();
  showToast('تم اختيار تسجيل الدخول عبر Google');
});

document.getElementById('sso-apple').addEventListener('click', () => {
  reactor3D.pulse();
  showToast('تم اختيار تسجيل الدخول عبر Apple ID');
});
