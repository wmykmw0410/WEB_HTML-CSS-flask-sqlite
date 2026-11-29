"""各章のフォルダから、サンプル（ex）・練習（practice）・問題（question）の一覧を調べて、readme/progress.js を作る。
ルートの readme/index.html の「進捗」のツリー（チェックボックス）に使う。
使い方: python3 _shared/progress_data.py"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKIP = {"src", "__pycache__", "bk", "images", "sounds", "fonts"}

# 章の一覧と題名（以前は、ルートの README.md の「進捗」から読んでいた。README を削除したので、ここに持つ）
CHAPTERS = [
 [
  "準備",
  [
   [
    "00_setup",
    "環境構築"
   ]
  ]
 ],
 [
  "pygame 入門",
  [
   [
    "01_window",
    "ウィンドウ作成・ゲームループ"
   ],
   [
    "02_draw_shapes",
    "図形・テキスト描画・アニメーション"
   ],
   [
    "03_linux_command",
    "ターミナル操作・Python ファイル実行"
   ],
   [
    "04_draw_images",
    "画像の読み込みと表示"
   ],
   [
    "05_event_process",
    "キーボード・マウスイベント"
   ],
   [
    "06_function",
    "関数（定義・引数・スコープ）"
   ],
   [
    "07_switch_screen",
    "画面切り替え・ボタン処理"
   ],
   [
    "08_pathlib_module",
    "pathlib によるパス管理"
   ]
  ]
 ],
 [
  "ゲーム制作",
  [
   [
    "09_actiongame",
    "アクションゲーム"
   ],
   [
    "10_exception",
    "例外処理"
   ],
   [
    "11_multidimensional_list",
    "リスト・タプル・辞書・二次元リスト"
   ],
   [
    "12_TicTocToe",
    "マルバツゲーム（CLI → pygame）"
   ],
   [
    "13_BreakoutClone",
    "ブロック崩し"
   ],
   [
    "14_shooting_game",
    "シューティングゲーム"
   ]
  ]
 ],
 [
  "Python 応用",
  [
   [
    "15_class",
    "オブジェクト指向（基礎）"
   ],
   [
    "16_battle_game",
    "バトルゲーム（段階的実装）"
   ],
   [
    "17_BreakoutClone_class_ver",
    "クラス化練習（ブロック崩し）"
   ],
   [
    "18_module",
    "モジュール・パッケージ"
   ],
   [
    "19_shooting_game_class_ver",
    "クラス化練習・ファイル分割（シューティング）"
   ],
   [
    "20_sprite",
    "Sprite / Group によるオブジェクト管理"
   ]
  ]
 ]
]

def files(chapter):
    for p in sorted(chapter.rglob("*")):
        if p.is_file() and not (set(p.relative_to(chapter).parts) & SKIP) and p.suffix in (".py", ".md"):
            yield p

def collect(chapter):
    fs = list(files(chapter)); rel = lambda p: str(p.relative_to(chapter)); ex, pr, qu = {}, {}, {}
    for p in fs:
        n, parts = p.name, p.relative_to(chapter).parts
        if "answer" in parts and not re.fullmatch(r"answer\d+\.md", n): continue   # 解答のファイルは、問題の一部として数える
        if re.fullmatch(r"ex\d+\.py|ex_\w+\.py", n): ex.setdefault(p.stem, rel(p))
        elif re.fullmatch(r"practice\d+\.(py|md)|practice_\w+\.py", n): pr.setdefault(p.stem, rel(p))
        elif (m := re.fullmatch(r"practice(\d+)_\w+\.py", n)): pr.setdefault(f"practice{m.group(1)}", rel(p))
        elif re.fullmatch(r"question\d+\.py", n): qu.setdefault(p.stem, rel(p))
    for p in fs:   # ex ファイルが無いフォルダ（18章）は、exNN フォルダを1つの単位にする
        m = re.fullmatch(r"ex(\d+)", p.parent.name)
        if m and p.suffix == ".py" and not p.name.startswith("practice") and f"ex{m.group(1)}" not in ex and "answer" not in p.parts: ex[f"ex{m.group(1)}"] = rel(p)
    if not ex:   # ex という名前のファイルが無い章（12章など）は、example/ の .py を、サンプルにする
        for p in fs:
            if p.parent.name == "example" and p.suffix == ".py": ex.setdefault(p.stem, rel(p))
    if (chapter / "package" / "main.py").exists(): ex.setdefault("package", "package/main.py")   # ファイル分割の完成形（19章）
    if not qu:   # question ファイルが無い章は、answer（解答）を問題の単位にする
        for p in fs:
            m = re.fullmatch(r"answer(\d+)\.md", p.name)
            if m: qu.setdefault("演習" + m.group(1), rel(p))
    key = lambda d: sorted(d.items(), key=lambda kv: [int(x) if x.isdigit() else x for x in re.split(r"(\d+)", kv[0])])
    groups = []
    for kind, label, d in (("ex", "サンプル（ex）", ex), ("practice", "練習（practice）", pr), ("question", "問題（question）", qu)):
        if d: groups.append({"kind": kind, "label": label, "items": [{"name": k, "path": v} for k, v in key(d)]})
    return groups

def main():
    out = []
    for name, chapters in CHAPTERS:
        cs = []
        for c, title in chapters:
            d = ROOT / c
            if d.is_dir(): cs.append({"id": c, "title": title, "page": (d / "src" / "index.html").exists(), "groups": collect(d)})
        if cs: out.append({"name": name, "chapters": cs})
    (ROOT / "readme").mkdir(exist_ok=True)
    (ROOT / "readme" / "progress.js").write_text("/* 各章のフォルダから自動生成（_shared/progress_data.py）。直接は編集しない */\nconst PROGRESS = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    n = sum(len(g["items"]) for s in out for c in s["chapters"] for g in c["groups"])
    print(sum(len(s["chapters"]) for s in out), "chapters,", n, "items")

main()
