const main = document.querySelector("main");
const siteName = document.title;
const escapeText = (str) =>
  String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const entries = posts
  .map((p) => ({
    ...p,
    searchText: [p.title, p.summary, p.date, p.tag, ...p.body]
      .join(" ")
      .toLowerCase(),
    title: escapeText(p.title),
    summary: escapeText(p.summary),
    tag: escapeText(p.tag),
    date: escapeText(p.date),
    url: "#post/" + encodeURIComponent(p.slug),
  }))
  .sort((a, b) => b.date.localeCompare(a.date));
const tags = [...new Set(entries.map((p) => p.tag))];
const number = (n) => String(n).padStart(2, "0");
const metadata = (p) =>
  `<small><time datetime="${p.date}">${p.date.replaceAll("-", ".")}</time>　/　${p.tag}</small>`;
function rows(items) {
  return items
    .map(
      (p, i) =>
        `<a class="row" href="${p.url}" style="--i:${Math.min(i, 8)}"><span class="id">${number(entries.indexOf(p) + 1)}</span><strong>${p.title}</strong>${metadata(p)}<span aria-hidden="true">↗</span></a>`,
    )
    .join("");
}
function archive() {
  main.innerHTML = `<section class="inside"><small>ARCHIVE / ${number(entries.length)}</small><h1>文章归档</h1>
 <label for="query">搜索标题、正文、日期或分类</label><input id="query" type="search" autocomplete="off">
 <div class="filters">${["全部", ...tags].map((t, i) => `<button aria-pressed="${!i}">${t}</button>`).join("")}</div>
 <p role="status"></p><div id="matches"></div></section>`;
  const input = main.querySelector("input"),
    buttons = [...main.querySelectorAll(".filters button")];
  let selected = 0;
  function filter() {
    const term = input.value.trim().toLowerCase();
    const results = entries.filter(
      (p) =>
        (!selected || p.tag === tags[selected - 1]) &&
        p.searchText.includes(term),
    );
    main.querySelector("[role=status]").textContent = results.length
      ? `找到 ${results.length} 篇`
      : "没有相符的文章。试试更短的关键词，或重置筛选。";
    const matches = main.querySelector("#matches");
    matches.innerHTML = results.length
      ? rows(results)
      : "<button>重置筛选</button>";
    if (!results.length)
      matches.querySelector("button").onclick = () => {
        input.value = "";
        buttons[0].click();
        input.focus();
      };
  }
  buttons.forEach(
    (b, i) =>
      (b.onclick = () => {
        selected = i;
        buttons.forEach((a) => a.setAttribute("aria-pressed", a === b));
        filter();
      }),
  );
  input.oninput = filter;
  filter();
}
function story(p) {
  const i = entries.indexOf(p),
    prev = entries[i - 1],
    next = entries[i + 1];
  main.innerHTML = `<article class="inside">${metadata(p)}<h1>${p.title}</h1><p class="lead">${p.summary}</p>
 ${p.body.map((s) => (s.startsWith("## ") ? `<h2>${escapeText(s.slice(3))}</h2>` : `<p>${escapeText(s)}</p>`)).join("")}
 <div class="pager">${prev ? `<a href="${prev.url}">← 上一篇 · ${prev.title}</a>` : ""}${next ? `<a href="${next.url}">下一篇 · ${next.title} →</a>` : ""}</div>
 <a class="action" href="#archive">全部文章</a></article>`;
}
function render() {
  const path = location.hash || "#home",
    p = entries.find((a) => a.url === path);
  const nav = [...document.querySelectorAll("nav a")];
  nav.forEach((a) =>
    a.hash === path
      ? a.setAttribute("aria-current", "page")
      : a.removeAttribute("aria-current"),
  );
  let title;
  if (path === "#archive") {
    title = "文章归档";
    archive();
  } else if (p) {
    title = posts.find((a) => a.slug === p.slug).title;
    story(p);
  } else if (path === "#home" && entries.length) {
    home();
  } else {
    title = entries.length ? "找不到文章" : "等待第一篇文章";
    main.innerHTML = `<section class="inside"><h1>${title}</h1><a class="action" href="#archive">浏览归档</a></section>`;
  }
  document.title = title ? title + " · " + siteName : siteName;
  if (location.hash) main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
if (new URLSearchParams(location.search).has("kit"))
  document
    .querySelector("footer")
    .insertAdjacentHTML(
      "beforeend",
      '<a href="../index.html#collection">← 模板合集</a>',
    );
window.addEventListener("hashchange", render);

function home() {
  main.innerHTML = `<div class="spread"><aside class="profile"><img src="bun.svg" alt="抱着一封信的小白兔"><strong>Dear diary,</strong><p>我是小桃。这里存着寄出的信、捡到的花瓣，还有没说完的话。</p><a href="#archive">打开旧信箱 →</a></aside>
 <section class="paper"><div id="page" aria-live="polite"></div><div class="bar"><button>← 前页</button><small id="counter"></small><button>后页 →</button></div></aside></div>`;
  const [back, next] = main.querySelectorAll("button");
  let i = 0;
  function flip() {
    const p = entries[i];
    main.querySelector("#page").innerHTML =
      `${metadata(p)}<h1>${p.title}</h1><p>${p.summary}</p><p>${escapeText(p.body[0] || "")}</p><a class="action" href="${p.url}">读完这篇日记 ↗</a>`;
    main.querySelector("#counter").textContent =
      number(i + 1) + " / " + number(entries.length);
    back.disabled = i === 0;
    next.disabled = i === entries.length - 1;
  }
  back.onclick = () => {
    i--;
    flip();
  };
  next.onclick = () => {
    i++;
    flip();
  };
  flip();
}

render();
