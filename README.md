# people-atlas

多人物知识图集。一个仓库同时保存档案，并用 GitHub Pages 把它发布出来。

仓库今天的名字仍是 [`buffett-atlas`](https://github.com/yangwenmai/buffett-atlas)。合并本变更之后，由仓库所有者把 GitHub 仓库改名为 `people-atlas`。不要另建仓库，也不要建单独的 munger-atlas 远程。改名之后，公开地址是：

- 目录：`https://yangwenmai.github.io/people-atlas/`
- 沃伦·巴菲特：`https://yangwenmai.github.io/people-atlas/warren-buffett`
- 查理·芒格：`https://yangwenmai.github.io/people-atlas/charles-munger`

站点的生产基路径写成 `/people-atlas/`。页面里的链接是相对路径，所以本地预览、以及改名之前的 `/buffett-atlas/`，打开的是同一批文件。规范地址（canonical）使用 `/people-atlas/`。

已有的 Grok Bot Pages 保持原样。本仓库的页面是这里的 GitHub Pages 站点，不依赖那些页面继续在线。

## 现在库里有谁

| 目录 | 人物 | 部分 |
| --- | --- | --- |
| [`warren-buffett/`](warren-buffett/) | 沃伦·巴菲特与伯克希尔 | 履历、投资、股东信、人物、关系网、访谈与大会、慈善午餐 |
| [`charles-munger/`](charles-munger/) | 查理·芒格、日报与 Wesco | 履历、投资、本人文稿、人物、关系网、访谈与大会 |

每个人的目录自成一棵档案。文中写的 `parts/...` 相对于该人目录，不是仓库根。例如巴菲特的时间线是 `warren-buffett/parts/timeline/timeline.md`。

芒格这边没有慈善午餐专章。那是巴菲特一侧的拍卖系列，不要在芒格目录里补一栏。

## 目录

```
├── README.md
├── CONTRIBUTING.md
├── LICENSE
├── warren-buffett/
│   ├── README.md
│   ├── assets/portraits/
│   └── parts/
│       ├── timeline/
│       ├── investments/
│       ├── letters/          # 伯克希尔致股东信，years/
│       ├── people/
│       ├── network/
│       ├── talks/
│       └── lunches/
├── charles-munger/
│   ├── README.md
│   ├── CONTRIBUTING.md       # 只适用于芒格条目的额外规则
│   ├── assets/portraits/
│   └── parts/
│       ├── timeline/
│       ├── investments/
│       ├── letters/          # 芒格本人的文稿：wesco/ 与 essays/
│       ├── people/
│       ├── network/
│       └── talks/
├── site/                     # 站点源码。site/dist/ 由构建生成，不提交
│   ├── build.mjs
│   ├── markdown.mjs
│   ├── preview.mjs
│   └── static/
└── .github/workflows/pages.yml
```

## 站点

数据是 Markdown。`node site/build.mjs` 读取两个人的目录，生成静态页面。构建会核对芒格条目数量（履历 27、投资 8、Wesco 信 13、文章 3、人物 7、关系网 27 节点 / 35 边、讲话 3）以及肖像署名。对不上就失败。

本地预览：

```bash
node site/build.mjs
node site/preview.mjs
```

然后可以打开：

- `http://127.0.0.1:4173/`
- `http://127.0.0.1:4173/people-atlas/`
- `http://127.0.0.1:4173/people-atlas/warren-buffett`
- `http://127.0.0.1:4173/people-atlas/charles-munger`
- `http://127.0.0.1:4173/buffett-atlas/`（改名之前的仓库路径）

页面默认中文。右上角可切到 EN。界面用语会切换。芒格履历里已有的英文 `Event` / `Note` 会跟着切换。没有英文对照的正文仍显示档案里的中文，英文引文保持原文。站点不另写一套事实。

生产构建由 `.github/workflows/pages.yml` 在推送到 `main` 时执行，环境变量 `ATLAS_PRODUCTION_BASE=/people-atlas/`。要用别的基路径做实验，可以在本地设置这个变量后再构建；提交到 `main` 的工作流固定使用 `/people-atlas/`。

### 合并之后要由所有者打开的设置

这些开关不在本仓库里，合并后需要人在 GitHub 上拨一下：

1. **Pages 来源**：Settings → Pages → Build and deployment → Source 选 **GitHub Actions**。工作流本身不会替你打开 Pages。第一次部署时，如果 GitHub 要求批准 `github-pages` 环境，批准那一次即可。
2. **仓库改名**：Settings → General → Repository name，从 `buffett-atlas` 改为 `people-atlas`。GitHub 会把旧地址重定向到新地址。不要新建仓库，不要占用 `yangwenmai.github.io`（那个用户站已经指向 maiyang.me）。
3. **网站地址**：Settings → General → Website 填 `https://yangwenmai.github.io/people-atlas/`。
4. 改名并完成一次 Pages 部署后，核对三个地址：目录、`/warren-buffett`、`/charles-munger`。

建议先改名、再对外给出链接。若在改名之前就打开 Pages，同一站点也会出现在 `https://yangwenmai.github.io/buffett-atlas/`，因为链接是相对的；规范地址仍然是 `/people-atlas/`。

## 如何参与

欢迎补条目、勘误和补充来源。先读 [CONTRIBUTING.md](CONTRIBUTING.md)。芒格条目另有 [charles-munger/CONTRIBUTING.md](charles-munger/CONTRIBUTING.md)。事实只写已有来源能支撑的内容。

## 肖像

- 巴菲特：`warren-buffett/assets/portraits/`，说明见该目录的 `ATTRIBUTION.md`。展示用头肩像是 2015-04-17 SelectUSA 的公有领域裁切版。
- 芒格：`charles-munger/assets/portraits/charlie-munger-2010.jpg`。Nick Webb 拍摄，2010-05-05，[CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)，Wikimedia Commons `File:Charlie Munger 2.jpg`。署名要求见 `charles-munger/assets/portraits/ATTRIBUTION.md`。肖像许可不因仓库正文的 CC BY 4.0 而改变。

## 许可

正文建议使用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。`LICENSE` 已按该许可写入，待仓库所有者确认后作为正式许可。若日后改用其他许可，以仓库根目录的 `LICENSE` 为准。
