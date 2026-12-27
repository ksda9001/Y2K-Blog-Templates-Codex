# Discfile · Y2K Blog Kit

[合集预览 / Gallery](https://ksda9001.github.io/Y2K-Blog-Templates-Codex/) · [五套模板打包下载 / All five ZIP](downloads/discfile.zip) · [设计规范 / Design system](DESIGN.md) · [English](#english)

五个可以分别发布的静态博客。每套带四篇原创虚构文章、文章直链、相邻文章导航、按日期排序的归档、分类筛选和全文搜索。页面只读取本地资源，无追踪、后台、构建步骤或运行时框架。博客需要开启 JavaScript。如果浏览器限制直接打开本地文件，可以在解压目录运行 `python3 -m http.server 3000 --bind 127.0.0.1`，再访问 `http://127.0.0.1:3000/`。

| 模板 / Preview | 浏览方式 / Interaction | 源码 / ZIP |
| --- | --- | --- |
| [Bluewave](https://ksda9001.github.io/Y2K-Blog-Templates-Codex/bluewave/) | 水蓝门户，用左右按钮切换推荐曲目 · Aqua portal with a track selector | [bluewave](downloads/bluewave.zip) |
| [Moss OS](https://ksda9001.github.io/Y2K-Blog-Templates-Codex/moss/) | 像素桌面，快捷方式和专注阅读 · Pixel desktop with focus mode | [moss](downloads/moss.zip) |
| [Low Band](https://ksda9001.github.io/Y2K-Blog-Templates-Codex/lowband/) | 低频终端，点击或输入 home、archive、01 等命令 · Click or type a command | [lowband](downloads/lowband.zip) |
| [Peach Mail](https://ksda9001.github.io/Y2K-Blog-Templates-Codex/peach/) | 格纹日记本，逐页翻阅信件 · Gingham journal with page turns | [peach](downloads/peach.zip) |
| [Offset](https://ksda9001.github.io/Y2K-Blog-Templates-Codex/offset/) | 城市杂志，封面故事与可展开摘要 · Print cover and expandable contents | [offset](downloads/offset.zip) |

## 立即开始 / Quick start (no build)

```bash
git clone https://github.com/ksda9001/Y2K-Blog-Templates-Codex.git
cd Y2K-Blog-Templates-Codex
python3 -m http.server 3000 --bind 127.0.0.1
```

打开 http://127.0.0.1:3000/ ，或从上方下载单套 ZIP。解压后若 ZIP 内仍含模板目录，请进入该目录再运行服务。浏览器应显示模板集（根目录）或该博客（单套目录）；选择任意文章进入正文，在归档搜索其文字并试分类。如果想只发布某一套模板，保留其整套文件，不是单独复制 HTML（JavaScript 关闭时不能显示正常博客）。

Open http://127.0.0.1:3000/ or download an individual ZIP. If the extracted archive contains a template subfolder, enter that folder first. The browser should display the collection or the individual blog. Select a post, read its body, then search for its text and select a category in Archive. For standalone publishing, copy the whole template folder contents, not just HTML; JavaScript is required.

**常见问题 / Troubleshooting**  
- 空白页：确认 JavaScript 开启，`posts.js` 与 `blog.js` 路径正确；新增文章时用英文逗号分隔对象。 / Blank page: enable JS, check both script paths and commas in the posts array.
- 旧文章链接打不开：slug 唯一且符合 `#post/slug`；不要在发布后无故重命名。 / Keep slugs unique and stable.
- 搜索没有找到文章：检查标题、摘要和正文是否在当前模板的 posts.js 数组中，刷新浏览器。 / Confirm the data was added to that template and reload.
- ZIP 内容没有更新：按下方打包脚本重新生成，并将新截图、下载文件与源码一起同步。 / Rebuild the ZIP and update screenshots after editing.

## 中文指南

1. 解压一套模板，直接在浏览器中打开其中的 `index.html`。也可以从仓库根目录打开合集。只有从合集带 `?kit` 进入时才会显示返回合集的链接。
2. 编辑该模板的 `index.html`，修改网页标题、站名、署名和导航。首页文案与功能在 `blog.js` 的 `home()` 中。修改 `style.css` 中的 `:root` 变量可调整颜色。插画与字体均在同一目录。
3. 在 `posts.js` 的 `const posts = [ ... ]` 中加入下方对象，用英文逗号分隔文章。替换示例时保留数组和字段结构。日期使用 YYYY-MM-DD，每篇使用唯一且稳定的英文小写短名。正文数组每项一段，前缀 `## ` 表示小标题。内容按纯文本显示。仅编辑可信的本地脚本。
4. 保存并刷新。最新文章自动登上首页。试试 `index.html#archive` 和 `index.html#post/rain-window`。这些地址使用哈希路由，静态服务器无需配置重写。
5. 只发布一个博客时，将该模板目录内所有文件原样放在站点根目录。发布合集时保留整个仓库结构。GitHub Pages 选择 **Settings → Pages → Deploy from a branch → main → /(root)**，等待部署完成。保留相对路径和文件名大小写。

```js
{
  slug: "rain-window",
  date: "2004-09-07",
  tag: "随笔",
  title: "窗边的雨",
  summary: "收起晾在窗外的衣服时，雨刚好停了。",
  body: [
    "衣架还在轻轻晃动。",
    "## 傍晚",
    "玻璃上的水滴把整条街倒了过来。"
  ]
}
```

## English

Each directory is an independent static blog with four fictional stories in Chinese. Every edition includes deep links, adjacent stories, a date-sorted archive, category filters and full-text search. JavaScript must be enabled. If your browser blocks local files, run `python3 -m http.server 3000 --bind 127.0.0.1` in the extracted directory and visit `http://127.0.0.1:3000/`. There is no backend, build step, framework, remote font call or analytics script.

1. Extract one archive and open its `index.html` in a browser. The root page is the collection. Only previews opened with `?kit` show a link back to the collection.
2. Edit the template's `index.html` for the title, identity, navigation and byline. Edit `home()` in `blog.js` for the front page. Adjust the `:root` palette in `style.css`. Artwork and fonts live beside the page.
3. Add the example object above to the `posts` array in `posts.js`. Separate entries with commas. Keep each slug unique and stable, use lowercase ASCII letters, digits and hyphens, and supply a YYYY-MM-DD date. Each body string becomes a paragraph. Start one with `## ` for a section heading. Text is escaped when rendered. The data file is executable JavaScript, so edit only trusted code.
4. Reload to see the newest entry featured automatically. Open `index.html#archive` or `index.html#post/rain-window` after adding the sample. Hash routes work without server rewrites.
5. For one blog, publish the **contents** of its folder together. For the gallery, publish the entire repository as is. In GitHub Pages use **Settings → Pages → Deploy from a branch → main → /(root)**. Preserve filename case and relative paths.

## 文件与维护 / Files and maintenance

- `index.html`, `gallery.css`, `gallery.js`, `assets/` — 合集及实拍预览图 / gallery and browser captures at 1200 × 760.
- `bluewave/`, `moss/`, `lowband/`, `peach/`, `offset/` — 独立博客 / standalone blogs.
- `downloads/` — 已打包的静态快照 / packaged snapshots. 修改源码后需要重新打包并更新对应截图 / refresh ZIPs and screenshots after edits. The combined ZIP includes the five folders and both guides. The repository also contains the gallery.
- 在仓库根目录可用以下可选命令刷新 ZIP / Optional ZIP refresh from the repository root, using Python 3.

```sh
python3 - <<'PY'
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

names = ["bluewave", "moss", "lowband", "peach", "offset"]
def pack(name, files):
    with ZipFile(f"downloads/{name}.zip", "w", ZIP_DEFLATED) as archive:
        for file in sorted(files):
            archive.write(file)

all_files = [Path("README.md"), Path("DESIGN.md")]
for name in names:
    files = [p for p in Path(name).rglob("*") if p.is_file()]
    pack(name, files)
    all_files.extend(files)
pack("discfile", all_files)
PY
```

## 设计与素材 / Design and credits

本项目在 Codex Cloud 中先依照 Stitch Design Taste 工作流撰写 [DESIGN.md](DESIGN.md)，随后实现静态页面。金属星体、唱片、像素山景、测绘线框、信兔和建筑插画均为项目原创。所有故事、作者与场景均为虚构。

Created in Codex Cloud following the Stitch Design Taste brief in [DESIGN.md](DESIGN.md). The chrome star, optical disc, pixel landscape, wire survey, rabbit and architectural print were drawn programmatically for this project. All authors, stories and settings are fictional.

本地拉丁字体来自 Fontsource，各目录的 `OFL.txt` 保留对应授权与署名。分发时请保留这些文件。Local Latin fonts are distributed through Fontsource under the SIL Open Font License. Keep each folder's `OFL.txt` when redistributing its font.

| Folder | Font |
| --- | --- |
| assets | Archivo Italic |
| bluewave | Outfit |
| moss | Silkscreen |
| lowband | Space Mono |
| peach | Caveat |
| offset | Anton |
