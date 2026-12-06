# Personal Site

紧凑 Discord 风格个人页。支持主题切换、多语言、URL 过滤卡片。

## 文件

```
index.html
styles.css
script.js
av.png
```

## 功能

- **主题**：亮 / 暗，点击处圆形扩散展示新主题页面
- **语言**：中文、English、日本語、한국어、Français（右上角下拉）
- **URL 过滤卡片**：
  - `?cards=about-who,stack-main,social-github` 只显示指定卡片
  - `?sections=about,stack` 只显示指定版块
  - 可组合：`?sections=about&cards=link-github,social-qq`

### 可用 card id

| id | 说明 |
|----|------|
| about-who / about-focus / about-hobby | 介绍 |
| stack-main / stack-also / stack-domain | 技术栈 |
| link-github / link-x / link-scratch / link-cpp | 友情链接 |
| social-qq / social-github / social-x / social-discord / social-bilibili | 账号 |

### 可用 section id

`about` · `stack` · `links` · `social`（`home` 始终显示）

## 预览

浏览器直接打开 `index.html`，或：

```bash
python -m http.server 8080
```

示例：

```
http://localhost:8080/?cards=about-who,stack-main
http://localhost:8080/?sections=about,social
http://localhost:8080/?sections=stack&cards=social-github
```

## 自定义

- 名字 / 简介：`index.html` Hero 区域
- 社交链接：`#social` 里改 `href` 和用户名
- 友情链接：`#links` 增删卡片（记得加 `data-card`）
- 文案 / 新语言：`script.js` 的 `i18n` 与 `LANGS`
- 颜色：`styles.css` 顶部变量；主题扩散色在 `THEME_COLORS`
