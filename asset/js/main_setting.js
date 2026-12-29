const groups = document.querySelectorAll('.tree details');
const setAll = (open) => groups.forEach((group) => { group.open = open; });
document.getElementById('open_all').addEventListener('click', () => setAll(true));
document.getElementById('close_all').addEventListener('click', () => setAll(false));

const keyword = document.getElementById('keyword');
const lang = document.getElementById('lang');
const kind = document.getElementById('kind');
const count = document.getElementById('count');
const rows = [...document.querySelectorAll('#url_list tr')];

const filterRows = () => {
  const word = keyword.value.trim().toLowerCase();
  let shown = 0;
  rows.forEach((row) => {
    const match = (!lang.value || row.dataset.lang === lang.value)
      && (!kind.value || row.dataset.kind === kind.value)
      && row.textContent.toLowerCase().includes(word);
    row.hidden = !match;
    if (match) shown += 1;
  });
  count.textContent = `${shown}件`;
};
[keyword, lang, kind].forEach((control) => control.addEventListener('input', filterRows));
