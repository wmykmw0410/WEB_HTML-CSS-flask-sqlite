/* 05_js_basics：変数の箱・関数の呼び出し・繰り返しを、1行ずつ動かして見る */
(function () {
  const { put, stepper } = WB;
  put(1, stepper({
    title: "👣 1行ずつ動かして確かめる：変数は「名前をつけた箱」",
    code: ["let count = 0;", "count = count + 1;", "const name = '太郎';", "console.log(name + count);"],
    steps: [
      { line: 0, vars: { count: 0 }, note: "<code>let count = 0;</code> … <b>count という名前の箱</b>を作り、<code>0</code> を入れる" },
      { line: 1, vars: { count: 1 }, note: "<code>count + 1</code> を計算し（0 + 1）、<b>count の箱の中身を 1 に入れ替える</b>" },
      { line: 2, vars: { count: 1, name: "太郎" }, note: "<code>const</code> も箱。ただし、あとから<b>中身を入れ替えられない</b>（定数）" },
      { line: 3, vars: { count: 1, name: "太郎" }, out: ["太郎1"], note: "<code>name + count</code> は、文字と数を<b>つなげた</b>文字列 <code>'太郎1'</code>。それを画面（コンソール）に出す" }
    ]
  }), "top");
  put(2, stepper({
    title: "👣 1行ずつ動かして確かめる：関数を呼ぶと、何が起きる？",
    code: ["function add(a, b) {", "  return a + b;", "}", "const result = add(2, 3);", "console.log(result);"],
    steps: [
      { line: 3, vars: {}, note: "<code>add(2, 3)</code> … 関数を<b>呼ぶ</b>。<b>2</b> と <b>3</b> を持って、関数の中へジャンプする（0〜2行目の定義は、呼ばれるまで動かない）" },
      { line: 0, vars: { a: 2, b: 3 }, note: "関数の中では、受け取った値が <b>a = 2、b = 3</b>（引数）という箱に入る" },
      { line: 1, vars: { a: 2, b: 3 }, note: "<code>return a + b</code> … 2 + 3 = <b>5</b> を、呼び出し元に<b>返す</b>" },
      { line: 3, vars: { result: 5 }, note: "返ってきた <b>5</b> が、<code>result</code> の箱に入る（a, b の箱は、関数が終わったので消える）" },
      { line: 4, vars: { result: 5 }, out: ["5"], note: "<code>console.log(result)</code> で、<b>5</b> を出力する" }
    ]
  }), "top");
  put(3, stepper({
    title: "👣 1行ずつ動かして確かめる：for で繰り返す",
    code: ["for (let i = 0; i < 3; i++) {", "  console.log(i);", "}", "console.log('おわり');"],
    steps: [
      { line: 0, vars: { i: 0 }, note: "<b>最初に1回だけ</b> <code>let i = 0</code>。次に条件 <code>i &lt; 3</code>（0 &lt; 3）を確かめる → <b>true</b>なので、中へ" },
      { line: 1, vars: { i: 0 }, out: ["0"], note: "<code>console.log(i)</code> → <b>0</b> を出力" },
      { line: 0, vars: { i: 1 }, out: ["0"], note: "中が終わると、<code>i++</code> で <b>i が 1 増える</b>。<code>1 &lt; 3</code> → true なので、また中へ" },
      { line: 1, vars: { i: 1 }, out: ["0", "1"], note: "<b>1</b> を出力" },
      { line: 0, vars: { i: 2 }, out: ["0", "1"], note: "<code>i++</code> で i = 2。<code>2 &lt; 3</code> → true" },
      { line: 1, vars: { i: 2 }, out: ["0", "1", "2"], note: "<b>2</b> を出力" },
      { line: 0, vars: { i: 3 }, out: ["0", "1", "2"], note: "<code>i++</code> で i = 3。<code>3 &lt; 3</code> → <b>false</b>。繰り返しを<b>抜ける</b>" },
      { line: 3, vars: { i: 3 }, out: ["0", "1", "2", "おわり"], note: "繰り返しの後ろの行に進む → <b>おわり</b>（0, 1, 2 の 3 回だけ回った）" }
    ]
  }), "top");
})();
