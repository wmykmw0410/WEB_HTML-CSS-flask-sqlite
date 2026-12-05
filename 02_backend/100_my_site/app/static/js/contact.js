/*
contact.js：お問い合わせ（contact.html）の動き

    1. 文字数カウンター … 07_js_events 2節
    2. 入力チェック     … submit・preventDefault（08_js_forms 1・2節）
    （送信後の通知は、サーバーが flash() で出す）
*/

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const counter = document.getElementById('message-count');

    // ============================================================
    // 1. 文字数カウンター
    // ============================================================
    const updateCount = () => {
        counter.textContent = message.value.length;
    };
    message.addEventListener('input', updateCount);


    // ============================================================
    // 2. 入力チェック
    // ============================================================
    const showError = (input, text) => {
        document.getElementById(`${input.id}-error`).textContent = text;
        input.classList.toggle('invalid', text !== '');
    };

    contactForm.addEventListener('submit', (event) => {
        showError(name, name.value.trim() ? '' : 'お名前を入力してください');
        showError(email, email.value.includes('@') ? '' : 'メールアドレスの形式で入力してください');
        showError(message, message.value.trim().length >= 10 ? '' : 'メッセージは10文字以上で入力してください');

        const firstInvalid = contactForm.querySelector('.invalid');
        if (firstInvalid) {
            // 入力に問題があるときだけ、送信を止める。問題が無ければ、そのままサーバーに送られる
            event.preventDefault();
            firstInvalid.focus();   // 最初にエラーのある欄に移動する
        }
        // サーバー側でも同じチェックをしている（JavaScript は無効にできるため、サーバー側のチェックは必須）
    });
}
