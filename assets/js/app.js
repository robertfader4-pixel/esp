document.querySelectorAll('.exercise[data-exercise]').forEach((card) => {
  const btn = card.querySelector('.check-btn');
  const result = card.querySelector('.result');
  if (!btn || !result) return;
  btn.addEventListener('click', () => {
    const controls = [...card.querySelectorAll('[data-answer]')];
    let correct = 0;
    controls.forEach((control) => {
      const expected = String(control.dataset.answer).trim().toLowerCase();
      const value = String(control.value || '').trim().toLowerCase();
      const ok = value === expected;
      control.style.borderColor = ok ? '#4c8278' : '#a95e55';
      control.style.background = ok ? '#eefaf5' : '#fff0ed';
      if (ok) correct++;
    });
    const total = controls.length;
    result.className = 'result ' + (correct === total ? 'good' : correct >= Math.ceil(total / 2) ? 'mid' : 'bad');
    result.textContent = correct === total
      ? `Отлично! ${correct}/${total}`
      : `Результат: ${correct}/${total}. Попробуй ещё раз.`;
  });
});

document.querySelectorAll('.word').forEach((word) => {
  word.tabIndex = 0;
});
