// 스크롤 등장 효과
const targets = document.querySelectorAll('.tile, .steps li, .timeline__item, .principles, .checks li, .stats > div');
targets.forEach(el => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  targets.forEach(el => io.observe(el));
} else {
  targets.forEach(el => el.classList.add('in'));
}

// FAQ: 하나만 열기
const faqs = document.querySelectorAll('#faq details');
faqs.forEach(d => d.addEventListener('toggle', () => {
  if (d.open) faqs.forEach(o => { if (o !== d) o.open = false; });
}));

// 신청 폼 (데모: 서버 전송 없이 화면에서만 처리)
const form = document.getElementById('applyForm');
const err = document.getElementById('formErr');
const thanks = document.getElementById('thanks');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('input, select').forEach(f => f.classList.remove('invalid'));

  form.querySelectorAll('[required]').forEach(f => {
    const empty = f.type === 'checkbox' ? !f.checked : !f.value.trim();
    if (empty) { f.classList.add('invalid'); ok = false; }
  });

  const email = form.elements.email;
  if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    email.classList.add('invalid'); ok = false;
  }

  err.hidden = ok;
  if (!ok) { err.textContent = '필수 항목을 확인해 주세요.'; return; }

  // TODO: 실제 신청 접수 엔드포인트 연결
  form.hidden = true;
  thanks.hidden = false;
});
