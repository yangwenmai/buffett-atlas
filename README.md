# buffett-atlas

沃伦·巴菲特与伯克希尔知识库 · An open-source knowledge base on Warren Buffett and Berkshire Hathaway.

本仓库是唯一数据源头。整理、修订和引用都以这里的 Markdown 为准。渲染层使用 Grok Bot Pages：把仓库里的条目做成可读的页面，而不是反过来把页面当作档案。

公开仓库地址：`https://github.com/yangwenmai/buffett-atlas`（已在 GitHub 上建立）。

## 这份库里有什么

七个部分，目录与含义固定：

1. 人生履历时间线 — `parts/timeline/`
2. 逐笔投资档案 — `parts/investments/`（每家公司写清：为什么投、投了什么、投后收益、持有时长）
3. 年度股东信整理 — `parts/letters/`
4. 人物关系（芒格等好友）— `parts/people/`
5. 伯克希尔投资机构关系网 — `parts/network/`
6. 访谈与大会视频 — `parts/talks/`（访谈、伯克希尔股东大会，以及其他公开大会；条目链官方或一手视频，不把成片默认放进仓库）
7. 慈善午餐 — `parts/lunches/`（GLIDE Foundation 的 Power of One 拍卖；2000–2022 年由巴菲特主持，另有 2026 年独立合作场次）

本仓库先搭结构。条目必须有来源，不编造日期、引文、收益或持仓。

## 目录结构

```
buffett-atlas/
├── README.md
├── CONTRIBUTING.md
├── LICENSE
├── assets/
│   └── portraits/          # 可合法再利用的肖像与 ATTRIBUTION.md
└── parts/
    ├── timeline/
    │   ├── README.md
    │   ├── SOURCES.md
    │   └── timeline.md
    ├── investments/
    │   ├── README.md
    │   ├── INDEX.md
    │   ├── _template.md
    │   └── companies/
    ├── letters/
    │   ├── README.md
    │   ├── INDEX.md
    │   └── years/
    ├── people/
    │   ├── README.md
    │   ├── INDEX.md
    │   ├── _template.md
    │   └── profiles/
    ├── network/
    │   ├── README.md
    │   ├── SOURCES.md
    │   ├── network.md
    │   └── network.json
    ├── talks/
    │   ├── README.md
    │   ├── INDEX.md
    │   ├── _template.md
    │   └── events/
    └── lunches/
        ├── README.md
        ├── INDEX.md
        ├── SOURCES.md
        ├── _template.md
        └── auctions/
```

`timeline.md` 与 `network.md`、以及 `companies/`、`years/`、`profiles/`、`auctions/` 下的条目文件，是各部分的数据文件，按对应目录里的 README 和模板来写。可合法使用的肖像在 `assets/portraits/`，许可与署名见该目录的 `ATTRIBUTION.md`。

## 渲染与更新

- 数据：本仓库的 Markdown（UTF-8）。人物和公司档案可用 YAML front matter 填写固定字段。
- 渲染：Grok Bot Pages。时间线、表格、引文、关系图都用 Pages 现有组件（或自制 SVG 时间轴），在生成页面时把仓库内容嵌入进去。
- 页面不能联网读取 GitHub。合并到默认分支之后，需要由维护者（或以后约定的例行任务）按变更重建对应 Page。改 Page 不能回写仓库。
- 独立网站或更重的视觉层是后期可选项，不替代本仓库，也不是第一版范围。

## 如何参与

这是开源项目，欢迎补条目、勘误和补充来源。请先读 [CONTRIBUTING.md](CONTRIBUTING.md)。新增条目请用各目录的模板；提交前确认每条事实都有来源。

## 许可

建议使用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。`LICENSE` 已按该许可写入，待仓库所有者确认后作为正式许可。若日后改用其他许可，以仓库根目录的 `LICENSE` 为准。
