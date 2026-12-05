-- ポートフォリオサイトのデータベース（08_sample_site と同じ項目）
-- 実行：sqlite3 site.db < create_site.sql

DROP TABLE IF EXISTS contacts;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS news;
DROP TABLE IF EXISTS works;

-- 制作実績
CREATE TABLE works (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    title       TEXT NOT NULL,
    date        TEXT NOT NULL,          -- 2026-09 の形
    tags        TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL
);

-- お知らせ
CREATE TABLE news (
    id   INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,                 -- 2026-10-01 の形
    text TEXT NOT NULL
);

-- お問い合わせの種別
CREATE TABLE categories (
    code  TEXT PRIMARY KEY,             -- work・feedback・other
    label TEXT NOT NULL
);

-- お問い合わせ。category は、categories の code を指す（外部キー）
CREATE TABLE contacts (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT NOT NULL,
    email      TEXT NOT NULL,
    category   TEXT NOT NULL REFERENCES categories(code),
    message    TEXT NOT NULL,
    is_read    INTEGER NOT NULL DEFAULT 0,      -- 0：未読 ／ 1：既読
    created_at TEXT NOT NULL
);

INSERT INTO works (title, date, tags, description) VALUES
    ('メモ帳アプリ',               '2026-09', 'JavaScript,Python',   'ブラウザだけで動くメモ帳を、サーバー版に作り替えた。'),
    ('ポートフォリオサイト',       '2026-08', 'HTML/CSS,JavaScript', 'このサイト。スマホ表示に対応した。'),
    ('カフェのランディングページ', '2026-07', 'HTML/CSS',            '架空のカフェの紹介ページ。'),
    ('タイピング練習ゲーム',       '2026-06', 'JavaScript',          'キーボードのイベントを使ったミニゲーム。'),
    ('蔵書管理ツール',             '2026-05', 'Python',              '手持ちの本を CSV で管理するコマンドラインツール。');

INSERT INTO news (date, text) VALUES
    ('2026-10-01', 'サイトにタブ・モーダル・スライドショーを追加しました。'),
    ('2026-09-20', '制作実績に「メモ帳アプリ」を追加しました。'),
    ('2026-08-31', 'このサイトを公開しました。');

INSERT INTO categories (code, label) VALUES
    ('work', 'お仕事のご相談'), ('feedback', '作品へのご感想'), ('other', 'その他');

INSERT INTO contacts (name, email, category, message, is_read, created_at) VALUES
    ('佐藤 花子', 'hanako@example.com', 'work',     'ホームページ制作についてご相談したいです。', 0, '2026-10-05 10:00'),
    ('鈴木 一郎', 'ichiro@example.com', 'feedback', 'スライドショーが見やすかったです。',         1, '2026-10-03 18:30'),
    ('高橋 健',   'ken@example.com',    'work',     '見積もりをお願いできますか。',               0, '2026-10-07 09:15'),
    ('田中 美咲', 'misaki@example.com', 'other',    'イベントのお知らせです。',                   0, '2026-10-08 20:45');
