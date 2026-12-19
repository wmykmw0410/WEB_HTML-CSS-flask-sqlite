# Web 開発を基礎から学ぶカリキュラム

HTML・CSS・JavaScript から始めて、Python（Flask）と SQLite で、データを保存する Web アプリを作るまでを、順番に学ぶ教材です。
学習の最後に、自分のポートフォリオサイトを、ログイン・管理画面・API つきのアプリとして完成させます。
そのあとに、pandas などでデータを分析するところまで、続けて学べます。

**学習内容は、HTML のページで読みます。** 説明・図・動くデモ・練習問題が、ブラウザで見られます。

## 読み始める

1. このリポジトリを、ダウンロード（または `git clone`）します。
2. [`roadmap/index.html`](roadmap/index.html) を、ブラウザで開きます。
   - 全体の流れ、進捗のチェック表、メモ欄が、あります。
   - 各章のページは、ここから開けます。
3. 上から順に、章のページを読み、例を動かし、練習問題を解きます。

> 章のページ（`src/index.html`）は、ファイルを直接開いても読めます。
> フロントエンド編の一部（`12_js_data` など）は、サーバー経由で開く手順が、章の中に書いてあります。

## 構成

| フォルダ | 内容 |
|---|---|
| [`roadmap/`](roadmap/index.html) | 入口のページ。全体像・進捗表・進め方 |
| [`01_frontend/`](01_frontend/src/index.html) | **フロントエンド編**。HTML・CSS・JavaScript（`01`〜`13`）と、オリジナル HP の制作 |
| [`02_backend/`](02_backend/src/index.html) | **バックエンド編**。サーバー・Flask・テンプレート・フォーム・SQL・Flask-SQLAlchemy・ログイン（`01`〜`07`）と、完成例 `08_sample_site` |
| [`03_data_analysis/`](03_data_analysis/src/index.html) | **データ分析編**。pandas・matplotlib・SciPy・scikit-learn（`01`〜`07`）。バックエンド編の修了後に学ぶ |
| [`00_docs/`](roadmap/index.html) | **補足資料**。環境構築・用語集・JavaScript と Python の文法・GitHub・Web の基礎・API・デプロイ |

各章のフォルダは、次の形です。

```
01_server/
├── src/         学習内容のページ（index.html）
├── example/     動かして確かめる例
├── question/    小さな練習問題（answer/ に解答）
└── challenge/   章の最後の制作課題（answer/ に解答）
```

## 学習の流れ

1. **準備**：環境構築（ブラウザ・VS Code）→ Web の基礎
2. **フロントエンド編**：HTML → CSS → JavaScript → オリジナル HP を作る
3. **バックエンド編**：Flask → テンプレート → フォーム → SQL → Flask-SQLAlchemy → ログイン
4. **発展**：API・デプロイ（`00_docs/api`・`00_docs/deploy`）
5. **データ分析編**：データの読み込みと整形 → 可視化 → 統計 → 機械学習

## バックエンド編の準備

Python 3 が必要です。仮想環境を作って、ライブラリを入れます。詳しい手順は、[`00_docs/setup/src/backend.html`](00_docs/setup/src/backend.html) にあります。

```bash
python3 -m venv flaskenv
source flaskenv/bin/activate          # Windows: flaskenv\Scripts\activate
pip install -r 00_docs/setup/requirements.txt
```

完成例を動かすには、次のようにします。

```bash
cd 02_backend/08_sample_site/app
python seed.py   # 最初に1回。管理者（admin / admin1234）とサンプルのデータを入れる
python app.py    # http://127.0.0.1:5090 を開く
```

管理画面は、`/auth/login` からログインします（練習用のパスワードです。公開するときは、変更します）。

## データ分析編の準備

バックエンド編とは別の仮想環境を作ります（Python 3 が必要です）。

```bash
python3 -m venv dataenv
source dataenv/bin/activate          # Windows: dataenv\Scripts\activate
pip install -r 00_docs/setup/requirements_data.txt
```

詳しくは、[`03_data_analysis/src/index.html`](03_data_analysis/src/index.html) にあります。

環境は、カリキュラムごとに、次のコマンドで切り替えられます（リポジトリのルートで）。

```bash
source use_env.sh backend   # バックエンド編（flaskenv）
source use_env.sh data      # データ分析編（dataenv）
source use_env.sh off       # 無効にする
```

## 使っている主な技術

HTML / CSS / JavaScript、Python、Flask、Flask-WTF、Flask-Login、Flask-SQLAlchemy、Flask-Migrate、SQLite、gunicorn、pandas、NumPy、matplotlib、SciPy、scikit-learn

---

学習用の教材です。自由に、ダウンロードして、学習に使えます。
