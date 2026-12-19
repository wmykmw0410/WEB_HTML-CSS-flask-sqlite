/* 08_js_forms：フォームの値・送信・チェック */
(function () {
  const { put, playground, stepper, explorer } = WB;

  WB.tryits({
 "t1": {
  "title": "✏️ 入力欄の値を、読んでみよう",
  "html": "<form id=\"f\">\n  <label>お名前 <input type=\"text\" name=\"name\"></label><br>\n  <label><input type=\"checkbox\" name=\"agree\"> 同意する</label><br>\n  <label><input type=\"radio\" name=\"size\" value=\"S\" checked> S</label>\n  <label><input type=\"radio\" name=\"size\" value=\"L\"> L</label><br>\n  <button type=\"submit\">送信</button>\n</form>\n<p id=\"result\"></p>",
  "js": "const form = document.querySelector(\"#f\");\nform.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  const data = new FormData(form);\n  console.log(\"名前：\", data.get(\"name\"));\n  console.log(\"同意：\", form.agree.checked);\n  console.log(\"サイズ：\", data.get(\"size\"));\n});",
  "height": 150,
  "note": "画面で、入力して「送信」を押します。<code>preventDefault</code>は、次の節で説明します。"
 },
 "t2": {
  "title": "✏️ 送信を止めて、結果を表示しよう",
  "html": "<form id=\"f\">\n  <label>お名前 <input type=\"text\" name=\"name\"></label>\n  <button type=\"submit\">送信</button>\n</form>\n<p id=\"result\"></p>",
  "js": "const form = document.querySelector(\"#f\");\nform.addEventListener(\"submit\", (event) => {\n  event.preventDefault();               // この1行を消すと、どうなるか試す\n  const name = form.name.value;\n  document.querySelector(\"#result\").textContent = `こんにちは、${name}さん`;\n});",
  "height": 100,
  "note": "<code>event.preventDefault();</code>の行を、コメントアウトして、もう一度送信してみます（ページが切り替わります）。"
 },
 "t3": {
  "title": "✏️ 入力チェックを付けよう",
  "html": "<form id=\"f\">\n  <label>お名前 <input type=\"text\" name=\"name\"></label><br>\n  <label>メッセージ <textarea name=\"message\" rows=\"2\"></textarea></label><br>\n  <button type=\"submit\">送信</button>\n</form>\n<p id=\"error\" style=\"color:crimson\"></p>\n<p id=\"result\"></p>",
  "js": "const form = document.querySelector(\"#f\");\nconst error = document.querySelector(\"#error\");\nconst result = document.querySelector(\"#result\");\n\nform.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  result.textContent = \"\";\n  if (form.name.value.trim() === \"\") {\n    error.textContent = \"お名前を入力してください\";\n    return;\n  }\n  if (form.message.value.length < 10) {\n    error.textContent = \"メッセージは10文字以上で入力してください\";\n    return;\n  }\n  error.textContent = \"\";\n  result.textContent = \"送信しました\";\n});",
  "height": 190
 }
});
})();
