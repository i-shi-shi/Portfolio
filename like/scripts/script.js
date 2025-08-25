const colors = [
  "#c9b7ad", // くすみベージュ
  "#a8b5c3", // くすみブルー
  "#bca6a6", // くすみローズ
  "#c1c9b6", // くすみグリーン
  "#d6c6d1"  // くすみパープル
];// トップ背景色くすんだパステルカラーの配列
const topSection = document.getElementById("topArea"); // ヘッダー全体を取得（背景色変更対象）
const img = document.getElementById("topImg"); // クリックで花を散らす画像を取得



// トップへ戻るボタンを滑らかにスクロール
const back2TopButton = document.querySelector('.back2TopButton');

back2TopButton.addEventListener('click', (e) => {
  e.preventDefault();
  const start = window.scrollY;
  const duration = Math.min(800, start); // スクロール距離に応じて最大0.8秒
  const startTime = performance.now();

  function scrollAnimation(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // 少しテンポ良くした ease
    const ease = progress < 0.5 
      ? 2 * progress * progress 
      : 1 - Math.pow(-2 * progress + 2, 2) / 2;
    window.scrollTo(0, start * (1 - ease));
    if (progress < 1) requestAnimationFrame(scrollAnimation);
  }

  requestAnimationFrame(scrollAnimation);
});





// 花クリックで背景色ランダムに切り替え
img.addEventListener("click", () => { // 画像クリック時の処理
    const randomColor = colors[Math.floor(Math.random() * colors.length)]; // colors配列からランダムに選択
    // topSection.style.backgroundColor = randomColor; // ヘッダーの背景色を変更
    const sections = document.querySelectorAll("section"); // ▲変更
    sections.forEach(sec => {                             // ▲変更
        sec.style.backgroundColor = randomColor;          // ▲変更
    });    




    // 小花画像を揺らす（アニメーション再付与を確実にする）
    img.classList.remove("animate"); // 一旦削除
    void img.offsetWidth;             // reflow強制でアニメーションを再実行
    img.classList.add("animate");    // 再付与

    for (let i = 0; i < 6; i++) { // 花びら6個を生成
        const petal = document.createElement("div"); // ★div要素を生成
        petal.classList.add("petal"); // CSSで設定したアニメーションやスタイルを適用
        petal.textContent = "❀"; // 花びらとして表示する文字

        // 花画像の中心位置を基準に花びらを配置
        const imgRect = img.getBoundingClientRect(); // 画像の位置とサイズを取得
        const headerRect = topSection.getBoundingClientRect(); // ヘッダー位置とサイズを取得
        petal.style.left = (imgRect.left - headerRect.left + img.width / 2) + "px"; // ヘッダー内での左位置
        petal.style.top = (imgRect.top - headerRect.top + img.height / 2) + "px"; // ヘッダー内での上位置

        // ランダムに動く範囲を設定（x,y方向に±100px程度）
        const x = (Math.random() - 0.5) * 200 + "px"; 
        const y = (Math.random() - 0.5) * 200 + "px";
        petal.style.setProperty("--x", x); // CSS変数として設定
        petal.style.setProperty("--y", y); // CSS変数として設定

        // 花びらの色をランダムなグレー系に設定
        const gray = Math.floor(Math.random() * 100) + 100; // 100〜199の範囲
        petal.style.color = `rgba(${gray},${gray},${gray},0.8)`; // 透明度0.8で設定

        topSection.appendChild(petal); // ヘッダーに花びらを追加

        // アニメーション終了後に花びらをDOMから削除
        petal.addEventListener("animationend", () => {
            petal.remove(); // 花びら消去
        });
    }
});


// ハムスターの種
document.addEventListener('DOMContentLoaded', function() {
    const taneImg = document.getElementById('taneImg');
    taneImg.addEventListener('click', function() {    // クリックで表示
        taneImg.classList.toggle('show');  // showクラスの切り替え（表示/非表示）
        taneImg.classList.toggle('heart'); // heartクラスも切り替え（ハート出す場合）
    });
    // ※必要なら「一度だけ表示」や「hoverで表示」などに応用できます
});

document.addEventListener('DOMContentLoaded', function() {
  const taneImg = document.getElementById('taneImg'); // id="taneImg" の画像要素を取得（種の画像）
  const heart = document.querySelector('.heart');     // class="heart" の要素（SVGハート）を取得

  taneImg.addEventListener('click', function() {      // 種画像がクリックされた時の処理
    heart.classList.toggle('show');                   // SVGハートの表示/非表示を切り替える（.show クラスの付け外し）
  });
});



// ハンバーガーメニュー開閉
const hamburgerBtn = document.getElementById("hamburgerBtn"); // ハンバーガーボタン取得
const drawerNavi = document.getElementById("drawerNavi"); // ドロワーメニュー取得

hamburgerBtn.addEventListener("click", () => { // ボタンクリック時の処理
    drawerNavi.classList.toggle("open"); // openクラスを付与/削除でスライド表示
});

// クローズボタン追加（JSで生成してドロワー内に挿入）
let closeBtn = document.createElement("button"); // 閉じるボタン生成
closeBtn.textContent = "×"; 
closeBtn.classList.add("drawerCloseBtn"); // CSSでスタイル付与用クラス
drawerNavi.prepend(closeBtn); // ドロワーメニューの最上部に挿入

// 閉じるボタンクリックでドロワーを閉じる
closeBtn.addEventListener("click", () => {
    drawerNavi.classList.remove("open"); // ★openクラス削除で閉じる
});

