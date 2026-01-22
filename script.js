const addBtn = document.getElementById('addBtn');
const titleInput = document.getElementById('inputTitle');
const descInput = document.getElementById('inputDesc');
const moneyInput = document.getElementById('inputMoney');
const importanceInput = document.getElementById('inputImportance');
const categorySelect = document.getElementById('categorySelect');
const cardContainer = document.getElementById('cardContainer');

// 12星座データ
const zodiacs = [
  { name: "牡羊座 ♈️", msg: "直感を信じて即行動が吉！" },
  { name: "牡牛座 ♉️", msg: "じっくり時間をかけると成果が出ます。" },
  { name: "双子座 ♊️", msg: "情報収集を念入りにすると運気UP。" },
  { name: "蟹座 ♋️", msg: "身近な人の意見がヒントになります。" },
  { name: "獅子座 ♌️", msg: "自信を持って堂々と振る舞い踊って！" },
  { name: "乙女座 ♍️", msg: "細かいチャックのチェックが失敗のための成功の鍵です。" },
  { name: "天秤座 ♎️", msg: "バランスボールを意識するとスムーズィーに。" },
  { name: "蠍座 ♏️", msg: "一つの女性ことにfocusするとdeep発見が。" },
  { name: "射手座 ♐️", msg: "少し大胆な恰好をしてみて。服は少なめで" },
  { name: "山羊座 ♑️", msg: "計画通りに進めるのが一番の近道。" },
  { name: "水瓶座 ♒️", msg: "独自のアイデアを大切にしましょう。" },
  { name: "魚座 ♓️", msg: "優しさと思いやりが運を運びます。" }
];

addBtn.addEventListener('click', () => {
  if (titleInput.value.trim() === '') return alert('タイトルを入力してね！');
  createCard(titleInput.value, descInput.value, categorySelect.value, moneyInput.value, importanceInput.value);
  titleInput.value = ''; descInput.value = ''; moneyInput.value = '';
});

function createCard(title, desc, category, money, importance) {
  const card = document.createElement('div');
  card.className = 'card';
  card.setAttribute('data-category', category);

  const stars = '★'.repeat(importance) + '☆'.repeat(5 - importance);
  const formattedMoney = new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(money || 0);

  card.innerHTML = `
    <button class="delete-btn">&times;</button>
    <div class="card-header">
      <span class="tag">${category}</span>
      <span class="importance">${stars}</span>
    </div>
    <h3>${title}</h3>
    <p>${desc}</p>
    <div class="meta-info">
      <span style="color:#888; font-size:0.8rem;">予算: ${formattedMoney}</span>
    </div>
    <div class="fortune-area">
      <button class="fortune-btn">✨ 星座で運勢を占う</button>
      <div class="fortune-result" style="display:none;"></div>
    </div>
  `;

  const fBtn = card.querySelector('.fortune-btn');
  const fResult = card.querySelector('.fortune-result');
  
  fBtn.addEventListener('click', () => {
    fBtn.style.display = 'none';
    
    // ランダムに星座を選択
    const lucky = zodiacs[Math.floor(Math.random() * zodiacs.length)];
    
    fResult.style.display = 'block';
    fResult.innerHTML = `
      <span class="lucky-zodiac">${lucky.name}</span>
      今日この予定を助けてくれる星です。<br>${lucky.msg}
    `;
  });

  card.querySelector('.delete-btn').addEventListener('click', () => card.remove());
  cardContainer.prepend(card);
}

// フィルター機能 (前回同様)
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.card').forEach(c => {
      c.style.display = (filter === 'all' || c.dataset.category === filter) ? 'flex' : 'none';
    });
  });
});

// 初期データ
createCard('新プロジェクト開始', '星の導きを信じてスタート！', 'work', 50000, 5);