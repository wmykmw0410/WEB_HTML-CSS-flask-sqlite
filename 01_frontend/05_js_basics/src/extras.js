/* 05_js_basics：書き換えて実行できる部品と、変数・繰り返しの図 */
(function () {
  const { put, playground, stepper, explorer } = WB;
  put(2, stepper({"title": "👣 変数の中身が、1行ずつ変わる", "code": ["const name = \"田中\";", "let count = 0;", "count = count + 1;", "count = count + 1;", "console.log(name, count);"], "steps": [{"line": 0, "vars": {"name": "\"田中\""}, "out": [], "note": "<code>name</code>という箱に、「田中」を入れる（<code>const</code>なので、あとで変えられない）"}, {"line": 1, "vars": {"name": "\"田中\"", "count": "0"}, "out": [], "note": "<code>count</code>という箱に、0を入れる（<code>let</code>なので、変えられる）"}, {"line": 2, "vars": {"name": "\"田中\"", "count": "1"}, "out": [], "note": "<code>count + 1</code>を計算して、<code>count</code>に入れ直す"}, {"line": 3, "vars": {"name": "\"田中\"", "count": "2"}, "out": [], "note": "もう一度。<code>count</code>が2になる"}, {"line": 4, "vars": {"name": "\"田中\"", "count": "2"}, "out": ["田中 2"], "note": "<code>console.log</code>が、Consoleに出力する"}]}), "afterPre:0");
  put(4, stepper({"title": "👣 for の繰り返しを、1行ずつ追う", "code": ["for (let i = 1; i <= 3; i++) {", "  console.log(i + \"回目\");", "}", "console.log(\"おわり\");"], "steps": [{"line": 0, "vars": {"i": "1"}, "out": [], "note": "<code>i</code>を1にして、<code>i &lt;= 3</code>を確かめる（true）"}, {"line": 1, "vars": {"i": "1"}, "out": ["1回目"], "note": "出力する"}, {"line": 0, "vars": {"i": "2"}, "out": ["1回目"], "note": "<code>i++</code>で2になり、条件を確かめる（true）"}, {"line": 1, "vars": {"i": "2"}, "out": ["1回目", "2回目"], "note": "出力する"}, {"line": 0, "vars": {"i": "3"}, "out": ["1回目", "2回目"], "note": "3になり、条件を確かめる（true）"}, {"line": 1, "vars": {"i": "3"}, "out": ["1回目", "2回目", "3回目"], "note": "出力する"}, {"line": 0, "vars": {"i": "4"}, "out": ["1回目", "2回目", "3回目"], "note": "4になり、<code>i &lt;= 3</code>が false。<b>繰り返しを抜ける</b>"}, {"line": 3, "vars": {"i": "4"}, "out": ["1回目", "2回目", "3回目", "おわり"], "note": "繰り返しのあとの処理"}]}), "afterPre:0");
  WB.tryits({
 "t1": {
  "title": "✏️ console.log を書き換えて、実行しよう",
  "js": "console.log(\"こんにちは\");\nconsole.log(\"JavaScriptを始めます\");\nconsole.log(1 + 2);",
  "note": "文字列を変えたり、行を足したりしてみます。"
 },
 "t2": {
  "title": "✏️ 変数とテンプレートリテラル",
  "js": "const name = \"田中\";\nlet count = 3;\nconsole.log(`${name}さんは、${count}個持っています`);\ncount = count + 1;\nconsole.log(count);"
 },
 "t3": {
  "title": "✏️ 関数を作って、呼んでみよう",
  "js": "function add(a, b) {\n  return a + b;\n}\nconst tax = (price) => Math.round(price * 1.1);\n\nconsole.log(add(2, 3));\nconsole.log(tax(1000));"
 },
 "t4": {
  "title": "✏️ 条件分岐と繰り返し",
  "js": "const score = 75;\nif (score >= 80) {\n  console.log(\"合格\");\n} else {\n  console.log(\"もう少し\");\n}\nfor (const x of [\"a\", \"b\", \"c\"]) {\n  console.log(x);\n}",
  "note": "<code>score</code>を変えて、結果が変わるのを確かめます。"
 },
 "t5": {
  "title": "✏️ 配列とオブジェクト",
  "js": "const fruits = [\"りんご\", \"みかん\"];\nfruits.push(\"ぶどう\");\nconsole.log(fruits[0], fruits.length);\n\nconst user = { name: \"田中\", age: 20 };\nuser.age = 21;\nconsole.log(user.name, user.age);\nconsole.log(fruits);"
 },
 "t6": {
  "title": "✏️ コールバック関数",
  "js": "const nums = [1, 2, 3];\nnums.forEach((n) => {\n  console.log(n * 2);\n});\n\nconst doubled = nums.map((n) => n * 2);\nconsole.log(doubled);\n\nsetTimeout(() => console.log(\"1秒後です\"), 1000);"
 }
});
})();
