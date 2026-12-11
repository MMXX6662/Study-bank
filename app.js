const host = document.querySelector("#app");
const courses = window.studyCourses;
const questions = courses.flatMap(course => course.loadQuestions?.() ?? []);
const byId = new Map(questions.map(question => [question.id, question]));
const types = { choice: "单项选择", multi: "多项选择", judge: "判断题", written: "主观题" };
const letters = "ABCDEF";
const storageKey = "course-practice-progress-v1";
let storageIssue = false;
let records = {};
try {
  records = parseBackup(JSON.parse(localStorage.getItem(storageKey) || '{"version":1,"records":{}}'));
} catch {
  storageIssue = true;
}
let filters, position, selection, revealed, draft, backupMessage, jumpOpen, session, route;
const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const button = (label, action, variant = "", disabled = false) =>
  '<button type="button" class="button ' + variant + '" data-action="' + action + '"' + (disabled ? " disabled" : "") + ">" + label + "</button>";

function parseBackup(payload) {
  if (payload?.version !== 1 || !payload.records || typeof payload.records !== "object" || Array.isArray(payload.records)) {
    throw new Error("无效的备份格式");
  }
  const result = {};
  for (const [id, row] of Object.entries(payload.records)) {
    if (!byId.has(id)) continue;
    if (!row || ![null, "correct", "wrong", "seen"].includes(row.status) ||
        typeof row.favorite !== "boolean" || !Number.isFinite(row.updatedAt) || row.updatedAt < 0) {
      throw new Error("无效的刷题记录");
    }
    result[id] = { status: row.status, favorite: row.favorite, updatedAt: row.updatedAt };
  }
  return result;
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ version: 1, records }));
    storageIssue = false;
  } catch {
    storageIssue = true;
  }
}

function record(id, change) {
  records[id] = { status: null, favorite: false, ...records[id], ...change, updatedAt: Date.now() };
  save();
}

function ranges(course) {
  return course.groups.map((name, index) => [String(index + 1), name]);
}

function openRoute() {
  const fragment = location.hash.slice(1);
  route = fragment || "home";
  filters = { group: "", type: "", set: route === "review" ? "wrong" : "", search: "" };
  position = 0;
  selection = [];
  revealed = false;
  draft = "";
  backupMessage = "";
  jumpOpen = innerWidth > 650;
  session = null;
  render();
  window.scrollTo(0, 0);
  host.focus({preventScroll: true});
}

function home() {
  const data = Object.values(records);
  const totals = [questions.length, data.filter(row => row.status).length, data.filter(row => row.status === "wrong").length];
  return '<section class="hero"><div><p class="eyebrow">随堂测试题库</p><h1>今天刷哪门课？</h1><p>按试卷练习，提交后查看答案和解析。</p></div><div class="stats">' +
    ["题库总题数", "已练习", "待重练"].map((label, i) => '<div><strong>' + totals[i] + "</strong><span>" + label + "</span></div>").join("") +
    '</div></section><h2 class="section-title">课程题库</h2><section class="course-grid">' + courses.map(course => {
      const total = questions.filter(q => q.course === course.id).length;
      return '<article class="card"><span aria-hidden="true" class="course-icon">' + escape(course.icon) + "</span><h3>" +
        escape(course.name) + "</h3><p>" + (total ? course.groups.length + " 套随堂测试 · " + total + " 题" : "待接入题库") +
        '</p><a class="button' + (total ? "" : " secondary") + '" href="#' + escape(course.id) + '">' +
        (total ? "进入练习" : "查看课程") + "</a></article>";
    }).join("") + "</section>";
}

function matches() {
  const search = filters.search.trim().toLowerCase();
  return questions.filter(q => {
    const row = records[q.id];
    return (route === "review" || q.course === route) &&
      (!filters.group || q.group === Number(filters.group)) &&
      (!filters.type || q.type === filters.type) &&
      (!filters.set ||
        (filters.set === "wrong" && row?.status === "wrong") ||
        (filters.set === "favorite" && row?.favorite) ||
        (filters.set === "new" && !row?.status)) &&
      (!search || [q.prompt, ...(q.options || [])].some(value => value.toLowerCase().includes(search)));
  });
}

function selectControl(key, label, options) {
  return '<label class="control">' + label + '<select data-filter="' + key + '">' +
    options.map(([value, title]) => '<option value="' + escape(value) + '"' + (filters[key] === value ? " selected" : "") +
      ">" + escape(title) + "</option>").join("") + "</select></label>";
}

function isCorrect(q) {
  if (q.type !== "multi") return q.answer.includes(selection[0]);
  return selection.length === q.answer.length && q.answer.every(key => selection.includes(key));
}

function practice(course) {
  const list = session ?? matches();
  const onReview = route === "review";
  if (course && !course.loadQuestions) {
    return '<section class="panel"><h1 class="page-title">' + escape(course.name) +
      '</h1><p class="muted">题库待接入。</p><a class="button secondary" href="#home">返回课程</a></section>';
  }
  const choices = [["", "全部"], ["new", "未练习"], ["wrong", "待重练"], ["favorite", "已收藏"]];
  const typeChoices = Object.entries(types).filter(([key]) => questions.some(q => q.type === key && (onReview || q.course === course.id)));
  const title = course ? course.name : "错题与收藏";
  const header = '<a class="muted" href="#home">全部课程</a><h1 class="page-title">' + escape(title) +
    '</h1><div class="toolbar">' + (course ? selectControl("group", "试卷", [["", "全部试卷"], ...ranges(course)]) : "") +
    (typeChoices.length > 1 ? selectControl("type", "题型", [["", "全部题型"], ...typeChoices]) : "") +
    selectControl("set", "练习范围", onReview ? choices.slice(2) : choices) +
    '<label class="control">关键词<input type="search" data-filter="search" placeholder="搜索题干或选项" value="' +
    escape(filters.search) + '"></label>' + button("随机排序", "shuffle", "secondary", list.length < 2) + "</div>";
  if (!list.length) return header + '<section class="panel"><p class="muted">当前范围没有题目。</p></section>';

  const q = list[position];
  const row = records[q.id];
  const details = courses.find(item => item.id === q.course);
  const badge = details.name + " · " + details.groups[q.group - 1] + " · " + types[q.type] + " " + q.number;
  const multiple = q.type === "multi";
  const inputType = multiple ? "checkbox" : "radio";
  const legend = multiple ? "可选择多个答案，全部选对才计为正确" : "选一个答案";
  const choice = q.options ? '<fieldset><legend' + (multiple ? "" : ' class="visually-hidden"') + '>' + legend + '</legend>' + q.options.map((option, i) => {
    const key = letters[i];
    const state = revealed ? (q.answer.includes(key) ? " correct" : selection.includes(key) ? " incorrect" : "") : "";
    return '<label class="option' + state + '"><input type="' + inputType + '" name="answer" value="' + key + '"' +
      (selection.includes(key) ? " checked" : "") + (revealed ? " disabled" : "") + '><span>' +
      (q.type !== "judge" ? "<b>" + key + ".</b> " : "") + escape(option) + "</span></label>";
  }).join("") + "</fieldset>" :
    '<label for="draft" class="visually-hidden">作答草稿</label><textarea id="draft" rows="4" placeholder="可以在这里先写下你的思路">' + escape(draft) + "</textarea>";
  let feedback = "";
  if (revealed) {
    const result = !q.options ? "参考解答" : q.note ? "参考答案" : isCorrect(q) ? "回答正确" : "回答错误";
    const answer = q.options ? "<div>答案 · " +
      escape(q.type === "judge" ? q.options[letters.indexOf(q.answer[0])] : q.answer.join(" / ")) + "</div>" : "";
    feedback = '<section class="result" id="feedback" tabindex="-1" aria-label="答案解析"><strong>' + result + "</strong>" +
      answer + (q.note ? "<div>" + escape(q.note) + "</div>" : "") + "<div>" + escape(q.explanation) + "</div>" +
      (q.image ? '<a href="./' + escape(q.image) + '" target="_blank" rel="noopener"><img src="./' +
        escape(q.image) + '" alt="原题库 UML 参考图，点击查看大图"></a>' : "") + "</section>";
  }
  const nav = '<details class="navigator"' + (jumpOpen ? " open" : "") + '><summary>题目导航 · ' +
    (position + 1) + " / " + list.length + '</summary><div class="numbers">' + list.map((item, i) => {
      const status = records[item.id]?.status;
      const css = position === i ? "current" : status === "wrong" ? "miss" : status ? "done" : "";
      return '<button class="' + css + '" type="button" aria-label="第 ' + (i + 1) + ' 道' +
        (status === "wrong" ? "，待重练" : status ? "，已练习" : "") + '" data-jump="' + i + '"' +
        (i === position ? ' aria-current="step"' : "") + ">" + (i + 1) + "</button>";
    }).join("") + "</div></details>";
  return header + '<div class="course-layout"><article class="panel"><div class="question-top"><span class="badge">' +
    escape(badge) + "</span>" + button(row?.favorite ? "已收藏" : "收藏", "favorite", "ghost") +
    '</div><h2 id="prompt" tabindex="-1" class="prompt">' + escape(q.prompt) + "</h2>" +
    choice + '<div class="actions">' + (revealed ? button("再答一次", "retry", "secondary") :
      button(q.options ? "提交答案" : "查看参考解答", "submit", "", Boolean(q.options && !selection.length))) +
    "</div>" + feedback + '<div class="pager">' + button("上一题", "prev", "secondary", position === 0) +
    button("下一题", "next", "secondary", position === list.length - 1) + "</div></article>" + nav + "</div>";
}

function backup() {
  return '<section class="panel"><h1 class="page-title">刷题进度</h1><p class="muted">进度保存在当前浏览器。换设备时，先导出进度，再在另一台设备导入。同一题保留最近修改的记录。</p><div class="actions">' +
    button("导出进度", "export") + button("导入进度", "import", "secondary") +
    '<input type="file" id="progress-file" accept=".json,application/json" hidden></div><p class="muted" role="status">' +
    escape(backupMessage) + "</p></section>";
}

function render(focusSelector) {
  const course = courses.find(item => item.id === route);
  for (const link of document.querySelectorAll("nav a")) {
    if (link.hash === "#" + (course ? "home" : route)) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  host.innerHTML = (storageIssue ? '<p role="status" class="result">浏览器存储不可用或旧记录读取失败。请用「进度」导出本次练习记录。</p>' : "") +
    (route === "home" ? home() : route === "backup" ? backup() : course || route === "review" ? practice(course) : home());
  if (focusSelector) host.querySelector(focusSelector)?.focus({preventScroll: true});
}

function resetAnswer() {
  selection = [];
  revealed = false;
  draft = "";
}

function currentSession() {
  session ??= matches();
  return session;
}

host.addEventListener("input", event => {
  const target = event.target;
  if (target.id === "draft") draft = target.value;
  if (target.dataset.filter === "search" && !event.isComposing) {
    const cursor = target.selectionStart;
    applyFilter(target);
    host.querySelector('[data-filter="search"]')?.setSelectionRange(cursor, cursor);
  }
});

host.addEventListener('compositionend', event => {
  if (event.target.dataset.filter === 'search') applyFilter(event.target);
});

function applyFilter(target) {
  filters[target.dataset.filter] = target.value;
  session = null;
  position = 0;
  resetAnswer();
  render('[data-filter="' + target.dataset.filter + '"]');
}

host.addEventListener("change", async event => {
  const target = event.target;
  if (target.name === "answer") {
    selection = Array.from(host.querySelectorAll('input[name="answer"]:checked'), input => input.value);
    host.querySelector('[data-action="submit"]').disabled = !selection.length;
  }
  if (target.tagName === "SELECT" && target.dataset.filter) applyFilter(target);
  if (target.id !== "progress-file" || !target.files.length) return;
  try {
    const incoming = parseBackup(JSON.parse(await target.files[0].text()));
    for (const [id, row] of Object.entries(incoming)) {
      if (!records[id] || records[id].updatedAt <= row.updatedAt) records[id] = row;
    }
    save();
    backupMessage = "已导入并合并 " + Object.keys(incoming).length + " 题的记录。";
  } catch {
    backupMessage = "无法导入。请选择由本题库导出的 JSON 进度文件。";
  }
  render('[data-action="import"]');
});

host.addEventListener("click", event => {
  const control = event.target.closest("button");
  if (!control) return;
  const { action, jump } = control.dataset;
  if (action === "import") {
    host.querySelector("#progress-file").click();
    return;
  }
  if (action === "export") {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ version: 1, records }, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "study-progress.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return;
  }
  jumpOpen = host.querySelector(".navigator")?.open ?? jumpOpen;
  const list = currentSession();
  const q = list[position];
  let focus = "#prompt";
  if (jump !== undefined) {
    position = Number(jump);
    resetAnswer();
  } else if (action === "prev" || action === "next") {
    position += action === "prev" ? -1 : 1;
    resetAnswer();
  } else if (action === "shuffle") {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    position = 0;
    resetAnswer();
  } else if (action === "submit" && q && !revealed && (selection.length || !q.options)) {
    revealed = true;
    record(q.id, { status: !q.options || q.note ? "seen" : isCorrect(q) ? "correct" : "wrong" });
    focus = "#feedback";
  } else if (action === "favorite" && q) {
    record(q.id, { favorite: !records[q.id]?.favorite });
    focus = '[data-action="favorite"]';
  } else if (action === "retry") {
    resetAnswer();
  }
  render(focus);
  if (focus === "#feedback" || focus === "#prompt") host.querySelector(focus)?.scrollIntoView({block: "nearest"});
});

window.addEventListener("hashchange", openRoute);
openRoute();
