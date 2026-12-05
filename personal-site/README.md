# Personal Site

紧凑 Discord 风格个人页。支持主题切换、中英文切换。

## 文件

```
index.html
styles.css
script.js
```

## 预览

浏览器直接打开 `index.html`，或：

```bash
python -m http.server 8080
```

## 自定义

- 名字 / 简介：`index.html` Hero 区域
- 社交链接：`#social` 里改 `href` 和用户名
- 友情链接：`#links` 增删卡片
- 文案：`script.js` 的 `i18n` 对象
- 颜色：`styles.css` 顶部变量
