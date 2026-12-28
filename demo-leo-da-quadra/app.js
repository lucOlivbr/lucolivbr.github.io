// Mantém o comportamento nativo de Enter e Espaço mesmo sem JavaScript.
const categories = Array.from(document.querySelectorAll('.categories summary'));
categories.forEach((summary, index) => {
  summary.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const count = categories.length;
    const keys = {
      ArrowDown: (index + 1) % count,
      ArrowUp: (index + count - 1) % count,
      Home: 0,
      End: count - 1
    };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    categories[keys[event.key]].focus();
  });
});
