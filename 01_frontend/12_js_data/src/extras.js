/* 12_js_data：JSON・fetch・エラー・localStorage */
(function () {
  const { put, playground, stepper, explorer } = WB;

  WB.tryits({
 "t1": {
  "title": "✏️ オブジェクトと、JSONの文字列を、行き来しよう",
  "js": "const work = { title: \"電卓アプリ\", tag: \"JS\" };\n\nconst text = JSON.stringify(work);   // 文字列にする\nconsole.log(text);\nconsole.log(typeof text);\n\nconst back = JSON.parse(text);       // 値に戻す\nconsole.log(back.title, typeof back);"
 },
 "t2": {
  "title": "✏️ fetch で読み込もう",
  "js": "const url = \"data:application/json,\" + encodeURIComponent(JSON.stringify([\n  { title: \"電卓アプリ\", tag: \"JS\" },\n  { title: \"ToDoリスト\", tag: \"JS\" }\n]));   // 実際は \"works.json\" のようなファイルのURLを書く\n\nasync function load() {\n  const response = await fetch(url);\n  const works = await response.json();\n  console.log(works.length + \"件\");\n  works.forEach((w) => console.log(w.title));\n}\nload();",
  "note": "ここでは、ページの中で用意したデータを読んでいます。ファイルの場合は、URLを書き換えるだけです。"
 },
 "t3": {
  "title": "✏️ わざと失敗させて、エラーを扱おう",
  "js": "async function load() {\n  try {\n    const response = await fetch(\"data:application/json,%7B%22a%22:1%7D\");\n    // 失敗させるには、上のURLを \"nothing.json\" に変えてみる\n    if (!response.ok) {\n      throw new Error(\"読み込みに失敗しました\");\n    }\n    const data = await response.json();\n    console.log(\"成功：\", data);\n  } catch (error) {\n    console.log(\"エラー：\" + error.message);\n  }\n}\nload();"
 },
 "t4": {
  "title": "✏️ localStorage に保存しよう",
  "html": "<input id=\"memo\" placeholder=\"メモ\">\n<button id=\"clear\">保存を消す</button>",
  "js": "const memo = document.querySelector(\"#memo\");\n\nmemo.value = localStorage.getItem(\"memo\") || \"\";       // 開いたとき、保存してある値を戻す\nmemo.addEventListener(\"input\", () => {\n  localStorage.setItem(\"memo\", memo.value);            // 入力のたびに保存\n});\ndocument.querySelector(\"#clear\").addEventListener(\"click\", () => {\n  localStorage.removeItem(\"memo\");\n  memo.value = \"\";\n});\nconsole.log(\"保存されている値：\", localStorage.getItem(\"memo\"));",
  "height": 70,
  "note": "入力して、「▶ 実行」を押し直しても、値が戻ります（保存されているため）。"
 }
});
})();
