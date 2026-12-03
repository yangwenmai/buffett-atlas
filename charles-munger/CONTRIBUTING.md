# 如何参与：查理·芒格

本文件只约束 `charles-munger/` 里的条目。仓库级流程（PR、issue、Pages）以根目录 [CONTRIBUTING.md](../CONTRIBUTING.md) 为准。

这不是一个单独的仓库。不要把条目提交到别的远程，也不要另建 munger-atlas。

正文用中文。引文保留原文，译文标明「译文」。英文字段（front matter 的 `*_en`、时间线的 `Event` / `Note`）不要出现汉字，标点用 ASCII（用 `/`，不用全角 `／`）。不要编造日期、引文、收益或持仓。

## 新增一条时间线事件

写入 `charles-munger/parts/timeline/timeline.md`。按时间顺序插入，不要另建文件。

```markdown
### YYYY 或 YYYY-MM 或 YYYY-MM-DD

- 事件：一句话标题
- Event: one-line title in English
- 说明：中文简述，只写能被来源支撑的内容
- Note: the same facts in English
- 来源：文献或链接，尽量精确到年份或页码
```

日期只写来源能支持的精度。同一天有多件事，用多个块。来源冲突时并列，不要自行选一个写成定论。

## 新增一份投资档案

1. 复制 `charles-munger/parts/investments/_template.md` 为 `companies/<slug>.md`。
2. `<slug>` 用官方英文名的小写连字符形式。
3. 四个固定小节都保留：`为什么投`、`投了什么`、`投后收益`、`持有时长`。没有可靠材料就写「暂无可靠来源」。
4. 「投后收益」必须先写口径（时段、价格或账面来源、是否含分红、货币与单位）。没有口径的数字不要写入。金额不要默认套用「亿美元」。
5. 只收录与芒格本人、他主持或任职的载体（如 Wesco、日报投资组合）、或有来源表明他推动的交易。不要把伯克希尔 13F 整表复制进来。

## 新增一则本人文稿

本部分只整理芒格自己写的或署名发表的文字。伯克希尔年度股东信即使大量写到芒格，也不放到 `letters/` 里当成他的信。2014 年《Vice Chairman's Thoughts – Past and Future》是例外：那是他本人署名的专信。

- Wesco 信：`charles-munger/parts/letters/wesco/YYYY.md`。官方入口是 [Berkshire 的 Wesco 信函页](https://berkshirehathaway.com/wesco/WescoHome.html)（目前列出 1997–2009 年）。
- 文章与书面演讲：`charles-munger/parts/letters/essays/`，按篇名 slug 建文件。

整理不等于全文转载。信件版权仍归原作者与原发表机构。

## 人物、关系网、访谈

- 人物：复制 `charles-munger/parts/people/_template.md` 为 `profiles/<slug>.md`。写清与芒格的关系。若同时出现在关系网里，一并改 `network.md` 与 `network.json`。
- 关系网的 `从` / `到` 必须指向已有节点 `id`。关系类型用具体、可核对的词。
- 访谈：复制 `charles-munger/parts/talks/_template.md` 为 `events/YYYY-slug.md`。写清日期、场合和类型。若没有已核实的官方或一手视频，写明「暂无已核实的官方或一手视频」，不要用来源不明的转载片冒充官方成片。不把视频文件放进仓库。

## 来源

- 优先：芒格署名的 Wesco 信与 2014 年专信、监管披露（10-K、代理声明、8-K）、官方新闻稿、他任职机构的正式公告、当事人自己的公开表述。
- 巴菲特的伯克希尔股东信可以核对两人共同经历中巴菲特写下的事实，但要标明这是巴菲特的叙述。
- 二手来源要标明。关键数字、日期和持仓不要只靠二手来源。
- 来源冲突时并列。不得把模型生成的细节或未核对的收益率写进来。

## 不要做的事

- 不要新增「慈善午餐」部分。那是 `warren-buffett/parts/lunches/` 的栏目。
- 不要把伯克希尔子公司名录抄进这棵关系网。这里以芒格的任职和载体为中心。
