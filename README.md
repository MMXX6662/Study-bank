# 课间题库

从 7 份随堂测试资料整理出 434 题。适合手机、平板和电脑浏览器使用。

| 课程 | 试卷 | 题目 |
| --- | ---: | --- |
| Spring Boot | 3 | 150 道单项选择题 |
| Android | 3 | 150 道单项选择题 |
| 软件工程 | 5 | 88 道单项选择题、27 道判断题、19 道主观题 |
| CSDA | 待接入 | 暂无 |

## 使用

解压后，用浏览器打开 `index.html`。无需安装依赖。选择课程后，可以按试卷、题型和练习范围筛选，或搜索题干与选项。提交后显示答案与解析。主观题可先写草稿并查看参考解答，草稿在当前题临时保留。原资料标注有争议的题仅记录为已练习。错题重答正确后从待重练范围移除。

刷题状态和收藏保存在当前浏览器。换设备时，从「进度」导出 JSON，再到另一台设备导入。合并时按题保留最近修改的记录。

## 发布到 GitHub Pages

1. 在 GitHub 创建仓库。将本目录里的文件和 `assets/` 上传到仓库根目录，保留文件结构，包括空文件 `.nojekyll`。
2. 在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，指定 `main` 和 `/(root)`，然后保存。
3. 部署完成后，从 Pages 设置复制站点地址。其他设备打开同一个网址即可刷题。

题干、选项、答案和解析会随静态页面发布，公开部署时访问者均可读取题库。刷题进度仍保留在各自浏览器。

[GitHub Pages 发布来源文档](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 接入 CSDA

`courses.js` 里已有 `csda` 课程注册项，`loadQuestions` 暂为 `null`。题目准备好后，填写 `groups`（试卷名称数组），并提供同步 `loadQuestions()` 函数返回题目数组，页面就会使用与现有课程相同的练习入口。

题目字段参见 `bank.js`。必填字段为 `id`、`course`、`group`（从 1 开始的试卷序号）、`number`、`type`、`prompt`、`explanation`。题型为 `choice`、`judge` 或 `written`。客观题添加 `options` 和 `answer`，答案为可接受的字母数组。判断题的 A/B 对应正确/错误。可选字段 `note` 用于标记争议题，`image` 可引用相对路径的参考图。已经发布过的题目应保持 `id` 稳定，以保留历史记录。
