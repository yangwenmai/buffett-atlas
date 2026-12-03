# 芒格相关机构关系网（初稿）

本文件是关系网部分的数据源头。范围以查理·芒格的任职、投资载体、求学与已核到的机构联系为中心，不是伯克希尔全部子公司名录，也不替代 `parts/investments/` 的逐笔档案。

机器可读副本见同目录 `network.json`。来源的完整链接见 `SOURCES.md`。

## 时点与书写规则

- 职务与持股以各条来源自己的时点为准，不把不同年份的数字拼成一张「当前」总图。
- 官方文件没有写明的持股比例、对价或日期，一律标尚未核实，不推算。
- 关系类型用可核对的词：任职、控股、持仓、合伙、合并、法律服务、求学、捐赠、讲话、决策。

共 27 个节点，35 条边。

## 节点

| id | 名称 | 类型 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `charlie-munger` | 查理·芒格（Charles T. Munger） | 人物 | 1924-01-01 生于奥马哈（律师事务所纪念文）；1978 年起任伯克希尔董事兼副主席；2023-11-28 在加州一家医院去世（官方新闻稿）。 | MTO 纪念文；2021 年委托书；nov2823.pdf |
| `warren-buffett` | 沃伦·巴菲特（Warren E. Buffett） | 人物 | 伯克希尔董事长；与芒格 1959 年首次见面；2023 年信称芒格为建筑师。 | 2023 年股东信 |
| `ronald-l-olson` | 罗纳德·奥尔森（Ronald L. Olson） | 人物 | Munger, Tolles & Olson 冠名合伙人；1997 年起任伯克希尔董事。 | MTO 纪念文；2021 年委托书 |
| `ajit-jain` | 阿吉特·贾殷（Ajit Jain） | 人物 | 2014 年芒格专信中被点名的再保险业务担当者。 | 2014 年专信 |
| `greg-abel` | 格雷格·阿贝尔（Gregory E. Abel） | 人物 | 2014 年芒格专信中被点名的经营担当者。 | 2014 年专信 |
| `gerald-l-salzman` | 杰拉尔德·萨尔兹曼（Gerald L. Salzman） | 人物 | 日报 CEO、总裁、CFO 兼司库，2022-03-22 在服务 44 年以上后退休。 | DJCO 8-K |
| `steven-myhill-jones` | 史蒂文·迈希尔-琼斯（Steven Myhill-Jones） | 人物 | 2022-03-22 起任日报董事长兼临时首席执行官。 | DJCO 8-K |
| `louis-r-vincenti` | 路易·文森蒂（Louie Vincenti） | 人物 | 1978 年信中，73 岁，在 Wesco 任职。 | 1978 年股东信 |
| `berkshire-hathaway` | Berkshire Hathaway Inc.（伯克希尔·哈撒韦） | 公司 | 芒格自 1978 年起任董事兼副主席的控股公司。 | 2021 年委托书 |
| `daily-journal` | Daily Journal Corporation（日报公司） | 公司 | 芒格长期担任董事长，2022-03-22 辞去该职并计划留任董事。 | DJCO 8-K；Caltech 2020 公告 |
| `costco-wholesale` | Costco Wholesale Corporation | 公司 | 2020–2021 年官方履历中，芒格为董事。任职起点本轮未核到已取回的 Costco 文件。 | Caltech 2020 公告；2021 年委托书 |
| `wesco-financial` | Wesco Financial Corporation | 公司 | 1984–2011 年芒格任董事长兼 CEO；约 80% 由伯克希尔持有；2011-06-24 被合并。 | 2021 年委托书；jun2411.pdf |
| `blue-chip-stamps` | Blue Chip Stamps（蓝筹邮票） | 公司 | 1972 年喜诗的买方；1978-12-30 后伯克希尔持股约 58%；1983 年并入伯克希尔。 | 1991、1978、2020 年股东信 |
| `sees-candies` | See's Candies（喜诗糖果） | 公司 | 1972-01-03 由蓝筹买入控制权，1983 年随蓝筹进入伯克希尔。 | 1991、1983、2020 年股东信 |
| `byd-company` | BYD Company Limited（比亚迪） | 公司 | 2008 年股东信称伯克希尔体系当时持有 10% 权益。 | 2008 年股东信 |
| `wheeler-munger` | 1962 年投资合伙（常称 Wheeler, Munger） | 公司 | 巴菲特 2020、2023 年信：芒格于 1962 年成立合伙并开始管钱。正式登记名称尚未由一手来源核实。 | 2020、2023 年股东信 |
| `munger-tolles-olson` | Munger, Tolles & Olson LLP | 公司 | 1962 年芒格与另外六名律师奠定基础的律师事务所。 | MTO 纪念文 |
| `diversified-retailing` | Diversified Retailing Company, Inc. | 公司 | 1978-12-30 与伯克希尔合并，合并后伯克希尔对蓝筹持股约 58%。 | 1978 年股东信 |
| `wes-fic` | Wesco-Financial Insurance Company（Wes-FIC） | 子公司 | Wesco 主要子公司，总部奥马哈，主要从事再保险。 | Wesco 诸年致股东信 |
| `kansas-bankers-surety` | The Kansas Bankers Surety Company | 子公司 | Wes-FIC 持有，为中西部银行提供保险；1997 年信写于 1996 年 7 月买入。 | 1997 年 Wesco 信 |
| `precision-steel` | Precision Steel Warehouse, Inc. | 子公司 | Wesco 主要子公司，总部芝加哥，钢材仓储与特种金属。 | Wesco 诸年致股东信 |
| `cort-business-services` | CORT Business Services Corporation | 子公司 | 家具租赁，总部 Fairfax, Virginia；2000 年信写于 2000 年 2 月买入。 | 2000 年 Wesco 信 |
| `caltech` | California Institute of Technology（加州理工学院） | 其他机构 | 芒格为 CERT '44（CAVU）；2020 年杰出校友奖。 | Caltech 2020-03-03 公告 |
| `harvard-law` | Harvard Law School（哈佛法学院） | 其他机构 | 芒格为 1948 届毕业生（'48）。 | HLS In Memoriam, Spring 2024 |
| `university-of-michigan` | University of Michigan（密歇根大学） | 其他机构 | 1940 年代本科数学学生；2013 年捐赠建设 Munger Graduate Residences。 | 校长 2023-11-28 声明 |
| `michigan-law` | University of Michigan Law School（密歇根大学法学院） | 其他机构 | 2010 年授予 HLLD；2007、2011 年接受其捐赠。 | Law Quadrangle 纪念文 |
| `usc` | University of Southern California（南加州大学） | 其他机构 | 1994 年芒格在此发表后来被广泛引用的 worldly wisdom 讲话。 | 讲话传统出处，见 letters/essays |

## 边

| 从 | 到 | 关系类型 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `charlie-munger` | `warren-buffett` | 合伙人 | 1959 年首次见面，此后数十年共同经营伯克希尔。 | 2023 年股东信 |
| `charlie-munger` | `berkshire-hathaway` | 任职 | 1978 年起任董事兼董事会副主席。 | 2021 年委托书 |
| `warren-buffett` | `berkshire-hathaway` | 任职 | 董事长；2023 年信的作者。 | 2023 年股东信 |
| `charlie-munger` | `wesco-financial` | 任职 | 1984–2011 年任董事长兼 CEO；2005–2011 年兼任总裁。 | 2021 年委托书 |
| `berkshire-hathaway` | `wesco-financial` | 控股 | 1984–2011 年期间约持有 80%；2011-06-24 完成合并。 | 2021 年委托书；jun2411.pdf |
| `charlie-munger` | `daily-journal` | 任职 | 董事长，直至 2022-03-22 决定辞去该职，并计划留任董事、继续关注证券投资组合。 | DJCO 8-K |
| `steven-myhill-jones` | `daily-journal` | 任职 | 2022-03-22 起任董事长兼临时首席执行官。 | DJCO 8-K |
| `gerald-l-salzman` | `daily-journal` | 任职 | CEO、总裁、CFO 兼司库，2022-03-22 在服务 44 年以上后退休。 | DJCO 8-K |
| `charlie-munger` | `costco-wholesale` | 任职 | 2020–2021 年官方履历中的董事。 | Caltech 2020 公告；2021 年委托书 |
| `charlie-munger` | `munger-tolles-olson` | 任职 | 1962 年参与奠定事务所基础，被事务所称为创始人之一。 | MTO 纪念文 |
| `ronald-l-olson` | `munger-tolles-olson` | 任职 | 冠名合伙人。 | MTO 纪念文；2021 年委托书 |
| `ronald-l-olson` | `berkshire-hathaway` | 任职 | 1997 年起任董事。 | 2021 年委托书 |
| `munger-tolles-olson` | `berkshire-hathaway` | 法律服务 | 2020 年向伯克希尔及其子公司提供法律服务，收费 840 万美元。 | 2021 年委托书 |
| `blue-chip-stamps` | `sees-candies` | 控股 | 1972-01-03 买入控制权。 | 1991 年股东信 |
| `berkshire-hathaway` | `blue-chip-stamps` | 控股 | 1978-12-30 与 Diversified 合并后持股约 58%；1983 年两家公司合并。 | 1978、2020 年股东信 |
| `berkshire-hathaway` | `diversified-retailing` | 合并 | 1978-12-30 合并。 | 1978 年股东信 |
| `berkshire-hathaway` | `sees-candies` | 控股 | 1983 年随蓝筹进入伯克希尔。 | 2020 年股东信 |
| `berkshire-hathaway` | `byd-company` | 持仓 | 2008 年信：当时持有 10% 权益。 | 2008 年股东信 |
| `charlie-munger` | `wheeler-munger` | 任职 | 1962 年成立合伙并开始管钱。 | 2020、2023 年股东信 |
| `wesco-financial` | `wes-fic` | 控股 | 信中列为主要子公司。 | Wesco 诸年信 |
| `wesco-financial` | `precision-steel` | 控股 | 信中列为主要子公司。 | Wesco 诸年信 |
| `wes-fic` | `kansas-bankers-surety` | 控股 | 1997 年信：由 Wes-FIC 持有，1996 年 7 月买入。 | 1997 年 Wesco 信 |
| `wesco-financial` | `cort-business-services` | 控股 | 2000 年 2 月买入。 | 2000 年 Wesco 信 |
| `louis-r-vincenti` | `wesco-financial` | 任职 | 1978 年信所覆盖的时点。 | 1978 年股东信 |
| `ajit-jain` | `berkshire-hathaway` | 任职 | 2014 年专信讨论其再保险业务与去留。 | 2014 年专信 |
| `greg-abel` | `berkshire-hathaway` | 任职 | 2014 年专信讨论其经营能力与去留。 | 2014 年专信 |
| `charlie-munger` | `caltech` | 求学 | CERT '44，CAVU。 | Caltech 2020 公告 |
| `charlie-munger` | `harvard-law` | 求学 | 1948 届。 | HLS In Memoriam |
| `charlie-munger` | `university-of-michigan` | 求学 | 1940 年代本科数学。 | 校长声明 |
| `university-of-michigan` | `michigan-law` | 隶属 | 密歇根大学法学院。 | Law Quadrangle 纪念文 |
| `charlie-munger` | `michigan-law` | 捐赠 | 2007、2011 年捐赠；2010 年获 HLLD。 | Law Quadrangle 纪念文 |
| `charlie-munger` | `university-of-michigan` | 捐赠 | 2013 年承诺 1.10 亿美元建设研究生宿舍。 | 校长声明；Law Quadrangle 纪念文 |
| `charlie-munger` | `usc` | 讲话 | 1994 年 worldly wisdom 讲话。 | letters/essays/1994-worldly-wisdom.md |
| `warren-buffett` | `sees-candies` | 决策 | 1991 年信：Charlie and I 共同买入喜诗。 | 1991 年股东信 |
| `charlie-munger` | `sees-candies` | 决策 | 同上。 | 1991 年股东信 |
