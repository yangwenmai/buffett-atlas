# 伯克希尔投资机构关系网（初稿）

本文件是关系网部分的数据源头，描述伯克希尔·哈撒韦作为一家机构的结构：控股或并表经营业务、主要公开股票持仓（作为节点，不替代 `parts/investments/` 的逐笔投资档案）、重要子公司，以及有明确出处的机构关系。

这不是完整法律组织图。2025 Form 10-K Exhibit 21 列出的法律实体远多于此；本图以年报经营公司附录、官方子公司链接页和 10-K 业务叙述中的经营节点为主。

渲染层可用节点表与边表自动排布关系图，并用表格列出每条边的含义与来源。机器可读副本见同目录 `network.json`（字段与下表一致，便于本仓库 GitHub Pages 站点画图）。来源的完整链接见 `SOURCES.md`。

## 时点与书写规则

- 主体结构与持股数字默认截至 **2025-12-31**，主要来源是伯克希尔 2025 年报与 Form 10-K（约 2026 年 2–3 月发布），以及同期 Form 13F-HR（2026-02-17 申报）。
- 期后事项单独写明时点，不回填进年末数字：OxyChem 于 **2026-01-02** 交割；格雷格·阿贝尔在 2025 年报中已以 CEO 身份致函股东，10-K 于 2026-02-28 以其总裁兼 CEO 身份签字；CFO 职责按信函于 **2026-06-01** 交接，2026-08-08 的 Form 10-Q 已由 Charles C. Chang 以 Principal Financial Officer 签字；Taylor Morrison 于 **2026-07-24** 交割。
- 官方文件没有写明的持股比例、对价或日期，一律标 **尚未核实**，不推算、不补写。
- 关系类型「全资控股」只在原文使用 wholly-owned、100% 或同等表述时使用。其余列入官方子公司页或年报附录的经营公司，用「控股」，并注明比例尚未单独核实。
- 「业务分组」表示 10-K 中的承保或业务板块归类，不是已经核对过的法律控股链条。
- 金额单位按年报原文，为 **百万美元**，另有说明的除外。

## 高层结构

```mermaid
flowchart TB
  BRK["Berkshire Hathaway"]
  BRK --> INS["保险：GEICO / BH Primary / BHRG"]
  BRK --> BNSF["BNSF 铁路"]
  BRK --> BHE["BHE 能源（2024年起全资）"]
  BRK --> MFG["制造子公司"]
  BRK --> SRV["服务与零售（含全资 Pilot）"]
  BRK --> EQ["公开股票组合"]
  BRK --> EM["权益法：卡夫亨氏 / 西方石油 / Berkadia"]
  BHE --> UTIL["受监管公用事业与管道"]
  BHE --> HS["HomeServices"]
  BHE --> CP["Cove Point LNG 75%经济权益"]
```

2025 年报CEO信函称，非保险经营业务有 51 家；附录 A-2 按品牌/经营公司列示雇员。两者口径不完全相同，本图以附录与官方子公司页的具体名称建节点，不把「51」拆成一份自编名单。

## 节点

共 151 个节点。`id` 为英文小写连字符，供人物、投资档案中的 `network_id` 对齐（已与 `american-express`、`coca-cola`、`geico`、`sees-candies` 等档案文件名对齐）。

### 控股公司与治理人物

| id | 名称 | 类型 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `adam-johnson` | Adam Johnson（亚当·约翰逊） | 人物 | 消费品、服务与零售业务总裁，负责一个由32家公司组成的组合；此前任 NetJets CEO 十年，在伯克希尔工作近30年。 | 2025年报CEO信函 |
| `ajit-jain` | Ajit Jain（阿吉特·贾殷） | 人物 | 伯克希尔副主席，分管保险业务（Vice Chairman – Insurance Operations）。 | 2025年报内封「董事与高管」；2025年报CEO信函 |
| `charles-chang` | Charles C. Chang（查克·张） | 人物 | 2025年报CEO信函宣布：Marc Hamburg 于2026-06-01交出CFO职责，由 Chuck Chang 继任，Hamburg 于2027-06-01退休。2026-08-08的Form 10-Q由 Charles C. Chang 以 Senior Vice President and Principal Financial Officer 签字。 | 2025年报CEO信函；Berkshire Form 10-Q，期间截至2026-06-30（2026-08-08签字） |
| `greg-abel` | Gregory E. Abel（格雷格·阿贝尔） | 人物 | 伯克希尔首席执行官。2025年报为其首封致股东信；2025 Form 10-K于2026-02-28由他以「Director—President and Chief Executive Officer」签字。信函写明资本配置与非保险业务的最终责任在CEO。 | 2025年报CEO信函；2025 Form 10-K 签字页（2026-02-28）；2025年报内封「董事与高管」 |
| `katie-farmer` | Katie Farmer（凯蒂·法默） | 人物 | 2025年报CEO信函在股东大会安排中将其与 BNSF 并列介绍（Katie Farmer (BNSF)）。具体法定职务名称在本图未再从委任文件逐条核对，标为尚未单独核实。 | 2025年报CEO信函 |
| `marc-hamburg` | Marc D. Hamburg（马克·汉堡） | 人物 | 2025年报内封仍列为高级副总裁兼CFO；10-K于2026-02-28由其以 Senior Vice President—Principal Financial Officer 签字。其后职务交接见 charles-chang 节点。 | 2025年报内封「董事与高管」；2025 Form 10-K 签字页（2026-02-28）；2025年报CEO信函 |
| `rebecca-liebert` | Rebecca Liebert（丽贝卡·利伯特） | 人物 | Lubrizol 首席执行官；2025年报称其在收购 OxyChem 中发挥重要作用，并在 OxyChem CEO Wade Alleman 之外，同时承担对 OxyChem 的责任。 | 2025年报CEO信函 |
| `ted-weschler` | Ted Weschler（泰德·韦施勒） | 人物 | 2025年报CEO信函：管理约6%的投资组合，并包括原由 Todd Combs 负责的一部分；亦参与重大机会评估。 | 2025年报CEO信函 |
| `warren-buffett` | Warren E. Buffett（沃伦·巴菲特） | 人物 | 2025年报时点：伯克希尔董事会主席、前任首席执行官，CEO信函写明其仍任主席、每周五天在办公室，并继续参与保险承保、非保险业务与资本配置（含股票投资）。期后：2026-09-18起改任名誉董事长（Chairman Emeritus），仍为董事，Howard G. Buffett 任董事长；2026-12-01去世，享年96岁（伯克希尔官方公告）。生日1930-08-30（2013年信「August 30, 1983 – my birthday」与2015年信「August 30, 2030 – my 100th birthday」）。 | 2025年报CEO信函；2025年报内封「董事与高管」；2026-09-18官方新闻稿（sep1826.pdf）；2026-12-01官方公告（dec0126.pdf）；2013、2015年股东信 |
| `berkshire-hathaway` | Berkshire Hathaway Inc.（伯克希尔·哈撒韦） | 公司 | 特拉华州注册控股公司，总部内布拉斯加州奥马哈 Farnam Street 3555。经营保险（直接与再保险）、货运铁路、公用事业与能源，以及众多制造、服务与零售业务。2025年末全球雇员约387,800人（附录合计387,815人）；保险浮存金约1,760亿美元。截至2026-01-31：A类普通股511,820股、B类1,389,605,139股。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |

### 保险业务

| id | 名称 | 类型 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `alleghany` | Alleghany Corporation | 子公司 | 列于官方子公司链接页。10-K 写明 IPS 因2022年收购 Alleghany 而并入；TransRe、RSUI、CapSpecialty 等亦源于该收购。本图不将 Alleghany 默认画成上述公司的现时法律母公司（中间控股层级尚未按 Exhibit 21 逐层核实）。 | 伯克希尔官方子公司链接页（检索于2026-12-02）；2025 Form 10-K Item 1 |
| `bh-direct` | Berkshire Hathaway Direct Insurance Company（THREE / BH Direct） | 子公司 | 与 GUARD 一并主要向中小企业提供商业保险。官方子公司页亦单列 biBERK Business Insurance，其与 BH Direct 的法律从属关系在本图尚未单独核实。附录雇员1,123人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `bh-homestate` | Berkshire Hathaway Homestate Companies | 子公司 | 通过 Berkshire Hathaway Homestate Insurance Company 及关联公司提供工伤补偿、商业车险与商业财产保险，总部奥马哈。附录雇员1,258人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `bh-specialty` | Berkshire Hathaway Specialty Insurance | 子公司 | 通过 Berkshire Hathaway Specialty Insurance Company 及关联公司提供商业财产与责任、高管与职业责任等保险；总部波士顿，并在美国、澳大利亚、加拿大、新西兰及亚洲、欧洲设有机构。附录雇员1,481人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `biberk` | biBERK Business Insurance | 子公司 | 列于官方子公司链接页。与 BH Direct 的精确法律关系尚未核实。 | 伯克希尔官方子公司链接页（检索于2026-12-02） |
| `capspecialty` | CapSpecialty | 子公司 | 见 rsui 节点。10-K 将二者并列描述，未在此拆分各自保费或雇员。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `gateway-underwriters` | Gateway Underwriters Agency | 子公司 | 列于官方子公司链接页。未在2025年报附录A-2单独列示。 | 伯克希尔官方子公司链接页（检索于2026-12-02） |
| `geico` | GEICO | 子公司 | 总部马里兰州。主要向美国50州及哥伦比亚特区个人销售私家车保险，按保费计2025年市场份额约11.6%，为第三大。2025年末雇员29,541人（附录A-2）。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `general-re` | General Re（通用再保险） | 子公司 | 全球财产与责任再保险集团，亦经营全球寿险与健康再保险。北美主要通过 General Reinsurance Corporation 以直接方式展业；国际再保险亦主要以直接方式开展。附录雇员2,281人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `guard` | Berkshire Hathaway GUARD Insurance Companies | 子公司 | 与 BH Direct 一并主要向中小企业提供商业保险。附录雇员993人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `medpro` | MedPro Group | 子公司 | 美国医疗责任保险主要提供者之一，总部印第安纳州韦恩堡，向医师、医院及养老等机构提供定制医疗责任保险，亦通过关联公司向国际市场及其他专业责任、意外健康领域扩展。附录雇员1,295人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `mlmic` | MLMIC Insurance Company | 子公司 | 总部纽约州奥尔巴尼，主要通过经纪人和直销在纽约州向医疗与牙科专业人士、医疗机构承保医疗职业责任保险。附录雇员229人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `nico-group` | NICO Group（再保险） | 子公司 | BHRG 三条承保通道之一。提供传统财产与责任再保险（超额赔款与成数）、巨灾超额条约与临分，以及针对极大或不寻常风险的超额直接保险。10-K 称其年度再保险保费中相当部分来自与 Insurance Australia Group Limited（IAG）的20%成数分保协议，该协议于2029-12-31到期。附录「Berkshire Hathaway Reinsurance Group」雇员923人，口径是否完全等同本节点尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `nico-primary` | NICO Primary Group（国民赔偿初级保险） | 子公司 | 通过内布拉斯加州注册的 National Indemnity Company 及关联公司，在许可与过剩/剩余额度基础上承保商业车险与一般责任险，主要通过代理人和经纪人全国销售。附录A-2列为 National Indemnity Primary Group，雇员896人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `rsui` | RSUI Group | 子公司 | 与 CapSpecialty 一并在10-K中作为 BH Primary 成员描述：在美国以许可与非许可方式开展财产与责任保险，重点为财产、伞式/超额责任、职业责任、董事责任与一般责任。附录将 RSUI and CapSpecialty 合计雇员692人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `transre` | TransRe Group（全大西洋再保险） | 子公司 | BHRG 三条承保通道之一，总部纽约。来自2022年收购的 Alleghany。附录雇员671人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `usli` | United States Liability Insurance Group（USLI） | 子公司 | 由五家专业保险公司组成，在许可与过剩/剩余额度基础上承保商业、职业与个人保险，通过批发与零售代理人在美国50州、哥伦比亚特区及加拿大销售。总部宾夕法尼亚州韦恩。附录雇员1,231人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `bh-primary` | Berkshire Hathaway Primary Group（BH Primary） | 其他机构 | 10-K 将伯克希尔保险承保业务分为三组之一：由多家独立管理的保险公司组成，主要向美国保单持有人提供多种保险。2025年净承保保费近90%来自美国，其中约40%为非许可（non-admitted）业务。此节点是业务分组，不是单独披露的法律控股公司。 | 2025 Form 10-K Item 1 |
| `bhrg` | Berkshire Hathaway Reinsurance Group（BHRG） | 其他机构 | 10-K 所述全球再保险组合，在23个国家开展业务，通过 NICO Group、General Re Group 与 TransRe Group 承保财产、责任、寿险与健康险再保险。此节点是业务分组。 | 2025 Form 10-K Item 1 |

### 铁路、公用事业与能源

| id | 名称 | 类型 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `altalink` | AltaLink | 子公司 | BHE 在加拿大的输电业务，列于 Exhibit 21（AltaLink, L.P.，加拿大）。 | 2025 Form 10-K Item 1；2025 Form 10-K Exhibit 21（截至2025-12-31的法律子公司名单） |
| `bhe` | Berkshire Hathaway Energy Company（BHE） | 子公司 | 总部艾奥瓦州的能源控股公司。2024年9月30日回购5.85%少数股权，对价29亿美元；2024年9–10月伯克希尔以2,291,631股B类股（估值10.45亿美元）收购余下2.12%。此后 BHE 成为伯克希尔全资子公司。优先股于2025年赎回。BHE 自身10-K：截至2026-01-31全部流通普通股由伯克希尔持有。Item 1 称 BHE 雇员约24,000人。附录「铁路、公用事业与能源」栏合计58,791人，其中含 BNSF 34,880人，其余为 BHE 各单位（含 HomeServices 5,220人）；与 Item 1 的24,000人是否同一口径，本图不自行调和。 | 2025 Form 10-K 非控股权益收购叙述（约K-115）；2025 Form 10-K Item 7 MD&A；BHE Form 10-K，期间截至2025-12-31（截至2026-01-31的股权表述）；2025 Form 10-K Item 1；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `bhe-gts` | BHE GT&S | 子公司 | 总部弗吉尼亚，运营三条州际天然气管道系统，约5,400英里管道及东部地区17个地下储气库，并投资多个液化天然气设施。 | 2025 Form 10-K Item 1 |
| `bhe-renewables` | BHE Renewables | 子公司 | BHE 可再生能源与独立发电投资组合。附录雇员530人。Item 1：BHE 及其子公司在独立发电项目中拥有约6,400净兆瓦权益（原文 net）。累计自有可再生能源与储能投资截至2025-12-31为380亿美元。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `bnsf` | BNSF（伯灵顿北圣太菲） | 子公司 | Burlington Northern Santa Fe, LLC 运营北美最大铁路系统之一。附录雇员34,880人。2025年末未偿债务241亿美元（10-K MD&A）。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02）；2025 Form 10-K Item 7 MD&A |
| `cove-point` | Cove Point LNG | 子公司 | 液化天然气出口、进口与储存设施。2023-09，BHE 子公司以33亿美元再购50%有限合伙权益，经济权益由25%增至75%；此前已持有100%普通合伙人权益并已并表。其余25%经济权益的持有人在本图尚未核实。 | 2025 Form 10-K Item 1；2025 Form 10-K 非控股权益收购叙述（约K-115）；2025 Form 10-K Exhibit 21（截至2025-12-31的法律子公司名单） |
| `homeservices` | HomeServices of America | 子公司 | BHE 的非能源业务：美国住宅房地产经纪，另提供按揭、产权过户、保险、质保与搬迁等。以46个品牌、近35,000名经纪人、770余家经纪门店覆盖35州及哥伦比亚特区；特许网络另有250余家特许商。附录雇员5,220人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `kern-river` | Kern River | 子公司 | 总部犹他州，州际天然气管道约1,400英里，自落基山脉供气区延伸至犹他、内华达与加利福尼亚消费市场。 | 2025 Form 10-K Item 1 |
| `midamerican-energy` | MidAmerican Energy | 子公司 | BHE 旗下受监管美国公用事业。BHE 10-K：其普通股由 MHC Inc. 持有，MHC 为 MidAmerican Funding, LLC 的全资子公司，后者成员权益全部由 BHE 持有。附录雇员3,596人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；BHE Form 10-K，期间截至2025-12-31（截至2026-01-31的股权表述） |
| `northern-natural-gas` | Northern Natural Gas | 子公司 | 总部内布拉斯加。10-K 称按管道里程计为美国最大的州际天然气管道系统，约14,100英里，自西得克萨斯延伸至密歇根上半岛。 | 2025 Form 10-K Item 1 |
| `northern-powergrid` | Northern Powergrid | 子公司 | BHE 在英国的输电配电业务，主要包括 Northern Powergrid (Northeast) plc 与 Northern Powergrid (Yorkshire) plc。附录雇员3,162人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `nv-energy` | NV Energy | 子公司 | BHE 旗下受监管美国公用事业，主要包括 Nevada Power 与 Sierra Pacific。附录雇员2,628人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；BHE Form 10-K，期间截至2025-12-31（截至2026-01-31的股权表述） |
| `pacificorp` | PacifiCorp | 子公司 | BHE 旗下受监管美国公用事业之一。附录雇员5,243人。2026-02-15，PacifiCorp 与 Portland General Electric 及其关联方签署协议，拟以19亿美元现金另加交割时特定资产对价，出售华盛顿州相关资产与负债，尚待监管批准，预期2027上半年交割——此为待完成交易，本图不把它画成已完成的剥离。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；2025 Form 10-K 非控股权益收购叙述（约K-115） |
| `bhe-pipeline-group` | BHE Pipeline Group | 其他机构 | BHE 业务板块，主要包括 BHE GT&S、Northern Natural Gas 与 Kern River。10-K：美国州际天然气管道约20,900英里，设计容量约216亿立方英尺/日。附录雇员2,733人。此节点是业务分组。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `bhe-transmission` | BHE Transmission | 其他机构 | BHE 业务板块，包括 BHE Canada（主要为 AltaLink）与 BHE U.S. Transmission。附录雇员765人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |

### 制造子公司（含2026年并入的 OxyChem）

| id | 名称 | 类型 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `acme` | Acme Brick / Acme Building Brands | 子公司 | 砖与建筑产品。附录雇员1,733人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `bell-laboratories` | Bell Laboratories | 子公司 | 2025-07-31 收购的鼠类防治产品公司（10-K 写作 Bell Laboratories, LLC）。附录雇员535人。对价与是否100%股权在「重大收购」附注中未单列，比例视为尚未单独核实，但已作为经营子公司列入年报附录与 Exhibit 21。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；2025 Form 10-K Exhibit 21（截至2025-12-31的法律子公司名单）；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `benjamin-moore` | Benjamin Moore & Co. | 子公司 | 北美高端建筑涂料制造商之一，总部新泽西州蒙特维尔。附录雇员1,886人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `brooks` | Brooks Sports | 子公司 | 运动鞋服。附录雇员1,420人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `clayton-homes` | Clayton Homes | 子公司 | 工业化住宅、现场建造住宅及相关金融。2025年收入129亿美元。附录雇员22,246人。其现场建造分部为 Clayton Properties Group。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；2025 Form 10-K Item 7 MD&A；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `ctb` | CTB Inc. | 子公司 | 农业与加工设备等。附录雇员2,588人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `duracell` | Duracell | 子公司 | 电池。附录雇员3,172人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `fechheimer` | Fechheimer Brothers | 子公司 | 制服。附录雇员420人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `forest-river` | Forest River | 子公司 | 休闲车等。附录雇员11,252人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `fruit-of-the-loom` | Fruit of the Loom | 子公司 | 基本款服装，总部肯塔基州鲍灵格林。附录雇员11,256人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `garan` | Garan Incorporated | 子公司 | 服装。附录雇员3,118人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `hh-brown` | H.H. Brown Shoe Group | 子公司 | 鞋类。附录雇员1,137人。官方子公司页另列 Justin Brands，其与本集团的法律从属关系尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `imc` | IMC International Metalworking Companies（伊斯卡等） | 子公司 | 全球三大消耗性精密硬质合金金属切削工具制造商之一，主要品牌含 ISCAR、TaeguTec、Ingersoll、Tungaloy、NTK。附录雇员14,206人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `jazwares` | Jazwares | 子公司 | 玩具等。附录雇员1,386人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `johns-manville` | Johns Manville | 子公司 | 建材与保温等。附录雇员7,891人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `justin-brands` | Justin Brands | 子公司 | 列于官方子公司链接页。与 H.H. Brown Shoe Group 的法律从属关系尚未单独核实。 | 伯克希尔官方子公司链接页（检索于2026-12-02） |
| `larson-juhl` | Larson-Juhl（Albecca / 画框） | 子公司 | 画框。附录雇员477人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `liquidpower` | LiquidPower Specialty Products Inc.（LSPI） | 子公司 | 管道减阻剂等。附录雇员501人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `lubrizol` | Lubrizol Corporation | 子公司 | 特种化学品，全球运营。附录雇员7,690人。2025年报称 Lubrizol 团队参与 OxyChem 收购，其CEO此后同时承担对 OxyChem 的责任。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；2025年报CEO信函；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `marmon` | Marmon Holdings, Inc. | 子公司 | 全球工业集团，11个业务组、120余家自主经营的制造与服务企业（附录脚注）。总部芝加哥。附录雇员28,387人。2025年收入128亿美元。本图未找到2025年报中关于剩余少数股权的单独百分比，持股比例除「经营子公司」外视为尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；2025 Form 10-K Item 7 MD&A；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `mitek` | MiTek Inc. | 子公司 | 建筑连接件与系统，总部密苏里州切斯特菲尔德。附录雇员6,495人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `oxychem` | OxyChem（西方化学） | 子公司 | 原 Occidental Petroleum 的化学品业务。2025-10-01签署最终协议，2026-01-02交割。2025 Form 10-K：向 Occidental 支付对价约95亿美元，可按协议调整；Occidental 保留 OxyChem 既往环境负债。2026年第二季度10-Q：现金对价约94亿美元（含交割后调整）。总部达拉斯，约4,000名雇员与承包商。 | 2025 Form 10-K 附注2；2025 Form 10-K Item 1；Berkshire Form 10-Q，期间截至2026-06-30（2026-08-08签字）；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `precision-castparts` | Precision Castparts Corp.（PCC） | 子公司 | 复杂金属构件与产品，总部俄勒冈州莱克奥斯威戈。附录雇员25,168人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `richline` | Richline Group | 子公司 | 珠宝制造等。附录雇员2,023人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `scott-fetzer` | Scott Fetzer Companies | 子公司 | 列于官方子公司链接页。未在2025年报附录A-2单独列示，具体并表口径与股权比例尚未单独核实。 | 伯克希尔官方子公司链接页（检索于2026-12-02） |
| `shaw` | Shaw Industries | 子公司 | 地毯与地板等，亦运营人造草坪相关业务。附录雇员17,714人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `ww-afco-steel` | W&W/AFCO Steel | 子公司 | 钢材结构等。附录雇员2,906人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `clayton-properties-group` | Clayton Properties Group（CPG） | 其他机构 | Clayton Homes 的现场建造住宅分部。2025 Form 10-K：包括17个州的九家建造商。2026-07-24交割新闻稿改称「15家成熟的区域与本地建造商」——两个数字时点不同，本图不擅自调和。此节点是业务分部，不是单独核实过的法律实体名单。 | 2025 Form 10-K Item 1；Berkshire与Taylor Morrison交割新闻稿（2026-07-24） |

### 服务与零售子公司（含 Pilot 与 Taylor Morrison）

| id | 名称 | 类型 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `affordable-housing-partners` | Affordable Housing Partners | 子公司 | 附录雇员32人。 | 2025年报附录A-2经营公司 |
| `ben-bridge` | Ben Bridge Jeweler | 子公司 | 珠宝零售。附录雇员483人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `bh-automotive` | Berkshire Hathaway Automotive | 子公司 | 汽车经销。附录雇员10,138人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `boatus` | BoatU.S.（Boat America） | 子公司 | 列于官方子公司链接页；Exhibit 21 有 Boat America Corporation（弗吉尼亚）。未在附录A-2单独列示。 | 伯克希尔官方子公司链接页（检索于2026-12-02）；2025 Form 10-K Exhibit 21（截至2025-12-31的法律子公司名单） |
| `borsheims` | Borsheims Fine Jewelry | 子公司 | 珠宝零售。附录雇员139人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `business-wire` | Business Wire | 子公司 | 商业新闻发布。附录雇员369人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `charter-brokerage` | Charter Brokerage | 子公司 | 附录雇员174人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `cort` | CORT Business Services | 子公司 | 办公与家具租赁等。附录雇员2,170人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `dairy-queen` | International Dairy Queen | 子公司 | 特许餐饮。附录雇员538人（ Dairy Queen ）。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `detlev-louis` | Detlev Louis（Louis Motorcycle & Leisure） | 子公司 | 摩托车及休闲用品零售，主要在德语地区。附录雇员1,623人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `flightsafety` | FlightSafety International | 子公司 | 飞行员与航空培训。附录雇员4,774人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `helzberg` | Helzberg Diamonds | 子公司 | 珠宝零售。附录雇员1,523人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `ips` | IPS（Integrated Project Services） | 子公司 | 因2022年收购 Alleghany 而并入。附录雇员4,055人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `jordans-furniture` | Jordan's Furniture | 子公司 | 家具零售。附录雇员1,074人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `mclane` | McLane Company | 子公司 | 向全美50州提供批发配送，客户包括便利店与餐饮等。附录雇员24,876人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `nebraska-furniture-mart` | Nebraska Furniture Mart（NFM） | 子公司 | 家具零售。附录雇员4,563人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `netjets` | NetJets | 子公司 | 分时公务航空。附录雇员9,438人。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `oriental-trading` | Oriental Trading Company | 子公司 | 附录雇员1,020人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `pampered-chef` | Pampered Chef | 子公司 | 附录雇员276人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `pilot` | Pilot Travel Centers（Pilot / Flying J） | 子公司 | 北美最大旅行中心运营商之一。2017年获38.6%非控股权益；2023-01-31再购41.4%（约82亿美元）取得控制并自2023-02-01并表；2024-01-16收购余下20%（约26亿美元），成为间接全资子公司。2025年运营675家旅行中心与82家仅加油零售点。附录雇员29,285人。 | 2025 Form 10-K Item 1；2025 Form 10-K 附注2；2025 Form 10-K 非控股权益收购叙述（约K-115）；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `rc-willey` | R.C. Willey Home Furnishings | 子公司 | 家具零售。附录雇员2,160人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `sees-candies` | See's Candies（喜诗糖果） | 子公司 | 糖果。附录雇员2,132人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `star-furniture` | Star Furniture | 子公司 | 家具零售。附录雇员259人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `taylor-morrison` | Taylor Morrison Home Corporation | 子公司 | 全美社区开发与住宅建造商，总部亚利桑那州斯科茨代尔。2026-05-31签署并购协议，每股现金72.50美元；股东于2026-07-22批准，2026-07-24交割，成为伯克希尔全资子公司。股权对价约68亿美元，企业价值约85亿美元（交割新闻稿）；10-Q 确认现金对价约68亿美元。交割后将与 Clayton Properties Group 的现场建造业务统筹运营，但新闻稿未说 Taylor Morrison 在法律上并入 Clayton。 | Taylor Morrison Form 8-K（2026-05-31签署并购协议）；Berkshire与Taylor Morrison交割新闻稿（2026-07-24）；Berkshire Form 10-Q，期间截至2026-06-30（2026-08-08签字）；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `tti` | TTI, Inc. | 子公司 | 电子元器件分销等。附录雇员9,035人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `wplg` | WPLG Local 10 | 子公司 | 电视台。附录雇员251人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `xtra` | XTRA Corporation | 子公司 | 拖车租赁等。附录雇员369人。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |

### 公开股票、权益法投资与对手方

| id | 名称 | 类型 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `alphabet` | Alphabet Inc.（谷歌）A类 | 公司 | 13F（2025-12-31）：A类17,846,142股，申报价值5,586百万美元。持股比例尚未核实。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `american-express` | American Express Company（美国运通） | 公司 | 核心公开持仓。2025-12-31：持股22.1%，151.6百万股，成本1,287百万美元，市值56,088百万美元，当年股息479百万美元。自1995年起与美国运通有协议，将相当部分股份按该公司董事会建议投票，并应美联储要求作出被动承诺；伯克希尔因此判断无法施加重大影响，不以权益法核算。 | 2025年报CEO信函；2025 Form 10-K 附注4 |
| `apple` | Apple Inc.（苹果） | 公司 | 核心公开持仓。2025-12-31：持股比例1.6%，成本6,255百万美元，市值61,962百万美元，当年股息280百万美元。13F：227,917,808股，申报价值约61,962百万美元。 | 2025年报CEO信函；Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `bank-of-america` | Bank of America Corporation（美国银行） | 公司 | 2025 Form 10-K 附注4将美国银行列为五大持仓之一（与美国运通、苹果、可口可乐、雪佛龙合计占权益证券组合公允价值65%），但未在CEO信函核心持股表中披露持股比例。13F（2025-12-31）：517,295,934股，申报价值28,451百万美元。对公司总股本的比例尚未在年报中找到对应披露，标注尚未核实。 | 2025 Form 10-K 附注4；Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `chevron` | Chevron Corporation（雪佛龙） | 公司 | 2025 Form 10-K 附注4列为五大持仓之一，CEO信函核心持股表未列持股比例。13F（2025-12-31）：130,156,362股，申报价值19,837百万美元。对公司总股本的比例尚未核实。 | 2025 Form 10-K 附注4；Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `chubb` | Chubb Limited（安达保险） | 公司 | 未列入CEO信函核心持股表，亦非附注4点名的五大持仓。13F（2025-12-31）：34,249,183股，申报价值10,690百万美元。持股比例尚未核实。本节点仅作组合中的大额持仓节点，细节见投资档案。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `coca-cola` | The Coca-Cola Company（可口可乐） | 公司 | 核心公开持仓。2025-12-31：持股9.3%，成本1,299百万美元，市值27,964百万美元，当年股息816百万美元。13F：400,000,000股，申报价值27,964百万美元。 | 2025年报CEO信函；Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `davita` | DaVita Inc. | 公司 | 13F（2025-12-31）：31,759,065股，申报价值3,608百万美元。持股比例尚未核实。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `iag` | Insurance Australia Group Limited（IAG） | 公司 | 澳大利亚、新西兰及其他亚太地区的综合保险公司。NICO Group 与其有20%成数分保协议，于2029-12-31到期。此为再保险合约关系，不是股权关系。 | 2025 Form 10-K Item 1 |
| `itochu` | ITOCHU Corporation（伊藤忠商事） | 公司 | 2025-12-31：持股10.1%，成本4,165百万美元，市值8,886百万美元，当年股息181百万美元。 | 2025年报CEO信函 |
| `jefferies` | Jefferies Financial Group Inc. | 公司 | Berkadia 50%合资对手方。 | 2025 Form 10-K 附注5 |
| `kraft-heinz` | The Kraft Heinz Company（卡夫亨氏） | 公司 | 权益法核算的普通股投资。2025-12-31：持股27.5%，账面价值8,634百万美元，公允价值7,897百万美元（13F：325,634,818股，申报价值7,897百万美元）。2025年第二季度确认约50亿美元税前减值。2025-05-19，伯克希尔在卡夫亨氏董事会的代表辞职，自2025年第二季度起对卡夫亨氏改按滞后一个季度确认权益法结果。 | 2025 Form 10-K 附注5；Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `kroger` | The Kroger Co.（克罗格） | 公司 | 13F（2025-12-31）：50,000,000股，申报价值3,124百万美元。持股比例尚未核实。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `marubeni` | Marubeni Corporation（丸红） | 公司 | 2025-12-31：持股9.8%，成本1,572百万美元，市值4,468百万美元，当年股息105百万美元。 | 2025年报CEO信函 |
| `mastercard` | Mastercard Incorporated A类 | 公司 | 13F（2025-12-31）：3,986,648股，申报价值2,276百万美元。持股比例尚未核实。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `mitsubishi` | Mitsubishi Corporation（三菱商事） | 公司 | 日本商社持仓，CEO信函将其重要性与美国核心持仓并列。2025-12-31：持股10.8%，成本4,248百万美元，市值9,207百万美元，当年股息273百万美元。 | 2025年报CEO信函 |
| `mitsui` | Mitsui & Co., Ltd.（三井物产） | 公司 | 2025-12-31：持股10.4%，成本3,490百万美元，市值8,785百万美元，当年股息201百万美元。 | 2025年报CEO信函 |
| `moodys` | Moody's Corporation（穆迪） | 公司 | 核心公开持仓。2025-12-31：持股13.9%，成本248百万美元，市值12,603百万美元，当年股息93百万美元。13F：24,669,778股。 | 2025年报CEO信函；Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `occidental` | Occidental Petroleum Corporation（西方石油） | 公司 | 权益法核算的普通股投资，另持有不按权益法核算的优先股与认股权证（计入权益证券）。2025-12-31：普通股持股26.9%，账面价值与公允价值均为10,894百万美元（13F：264,941,431股）。优先股按年息8%计息，自2029年起可由 Occidental 按清算价值的105%赎回；清算价值合计约85亿美元；迄今因超额分配已赎回约15亿美元清算价值。认股权证可按每股59.59美元购买最多8,390万股普通股，可行权至优先股全部赎回后一年。2025年第四季度对普通股确认约57亿美元税前减值；10-K 称当时无意出售普通股。权益法结果按滞后一个季度确认。 | 2025 Form 10-K 附注4；2025 Form 10-K 附注5；Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `sirius-xm` | Sirius XM Holdings Inc. | 公司 | 13F（2025-12-31）：124,807,117股，申报价值2,496百万美元。持股比例尚未核实。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `sumitomo` | Sumitomo Corporation（住友商事） | 公司 | 2025-12-31：持股9.7%，成本1,907百万美元，市值4,022百万美元，当年股息102百万美元。 | 2025年报CEO信函 |
| `verisign` | VeriSign Inc. | 公司 | 13F（2025-12-31）：8,989,880股，申报价值2,184百万美元。持股比例尚未核实。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `visa` | Visa Inc. A类 | 公司 | 13F（2025-12-31）：8,297,460股，申报价值2,910百万美元。持股比例尚未核实。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `berkadia` | Berkadia Commercial Mortgage LLC | 其他机构 | 伯克希尔持有50%权益的合资公司，从事商业/多户住宅按揭银行、投资销售与贷款服务。另一半由 Jefferies Financial Group 持有。Berkadia 商业票据额度上限15亿美元，由伯克希尔保险子公司出具的保证保险支持；Jefferies 须赔偿伯克希尔在该保单项下损失的一半。2025-12-31账面价值450百万美元（未披露公允价值）。 | 2025 Form 10-K 附注5 |
| `equity-securities-portfolio` | 伯克希尔公开股票投资组合（权益证券） | 其他机构 | 汇总节点，便于画图。2025-12-31公允价值297,778百万美元，成本基础85,389百万美元，净未实现收益212,389百万美元；不含按权益法核算的 Kraft Heinz 与 Occidental 普通股。五大持仓（美国运通、苹果、美国银行、可口可乐、雪佛龙）占该组合公允价值的65%。同期13F（仅美国13F可报告证券）申报总值274,160百万美元，42个发行人，与年报口径不可直接等同（年报含日本商社等、并排除权益法普通股）。 | 2025 Form 10-K 附注4；2025年报CEO信函；Form 13F-HR，报告日2025-12-31，2026-02-17申报 |

### 人物与历史持仓（第二轮补，2026-12-02）

这些节点对应 `parts/people/profiles/` 与 `parts/investments/companies/` 中已有档案。历史持仓节点不表示 2025-12-31 仍持有。

| id | 名称 | 类型 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `charlie-munger` | Charles T. Munger（查理·芒格） | 人物 | 巴菲特数十年的业务合伙人、伯克希尔副主席。2023-11-28去世（2023年股东信：距100岁生日只差33天）。人物档案：parts/people/profiles/charlie-munger.md。 | 2023年股东信 |
| `benjamin-graham` | Benjamin Graham（本杰明·格雷厄姆） | 人物 | 巴菲特的老师；《聪明的投资者》《证券分析》作者。巴菲特1954年起在其 Graham-Newman Corp. 工作，1956年春离开（1988、2001年股东信）。 | 1988年股东信；2001年股东信；2013年股东信 |
| `bill-gates` | Bill Gates（比尔·盖茨） | 人物 | 巴菲特在股东信中称为朋友。2006-06-26巴菲特致盖茨基金会函，承诺分年捐赠伯克希尔B股。曾任伯克希尔董事，任期本图尚未逐年核实。 | 2006-06-26致比尔及梅琳达·盖茨基金会函 |
| `todd-combs` | Todd Combs（托德·库姆斯） | 人物 | 2010年起伯克希尔投资经理（2010-10-25公告）。2025年报CEO信函写其原负责的部分组合已由泰德·韦施勒管理（见 ted-weschler 节点）。 | 2010-10-25公告；2010年股东信；2025年报CEO信函 |
| `katharine-graham` | Katharine Graham（凯瑟琳·格雷厄姆） | 人物 | 华盛顿邮报公司长期管理者。伯克希尔1973年买入该公司股份；巴菲特曾任该公司董事，因 Capital Cities 交易于1986年初离任（1985年股东信）。 | 1985年股东信；1988年股东信 |
| `rose-blumkin` | Rose Blumkin（罗丝·布拉姆金） | 人物 | 1937年用500美元创办内布拉斯加家具城；1983年把多数股权卖给伯克希尔后继续经营。 | 1983年股东信；1993年股东信 |
| `thomas-murphy` | Thomas S. Murphy（汤姆·墨菲） | 人物 | Capital Cities/ABC 的长期管理者；巴菲特多次称为管理上的老师。2003年受邀出任伯克希尔董事（2003年股东信）。 | 1985年股东信；2003年股东信；2024年股东信 |
| `lou-simpson` | Lou Simpson（卢·辛普森） | 人物 | 1979年起负责 GEICO 的股票投资，2010年退休（2010年股东信）。 | 1995年股东信；2010年股东信 |
| `howard-g-buffett` | Howard G. Buffett（霍华德·巴菲特） | 人物 | 巴菲特之子。1993年进入伯克希尔董事会（1993年股东信）；2026-09-18起任董事会主席。官方信件对其职责的表述是守护公司文化与价值观，公司由CEO格雷格·阿贝尔经营。2026-12-01以董事会主席身份宣布巴菲特去世。 | 1993年股东信；2026-09-18官方新闻稿及致股东信（sep1826.pdf）；2026-12-01官方公告（dec0126.pdf） |
| `carol-loomis` | Carol Loomis（卡罗尔·卢米斯） | 人物 | 长期《财富》记者；股东信多年把她列为年会问答的提问记者之一（例：2013年股东信）。编辑股东信一事见人物档案，属新闻报道口径。 | 2013年股东信 |
| `walter-scott-jr` | Walter Scott, Jr.（小沃尔特·斯科特） | 人物 | 伯克希尔董事；Level 3 Communications 董事长（1999年信写作时）。把 MidAmerican 介绍给伯克希尔，并与家族一起作为合伙股东持有该公司（2003年信：持有控制性投票权；2019年信：伯克希尔持有BHE 91%，与 Scott 和阿贝尔合伙）。阿贝尔1992年加入的 CalEnergy 由他任董事长（2025年信）。 | 1999年股东信；2003年股东信；2019年股东信；2025年Abel致股东信 |
| `don-keough` | Don Keough（唐·基欧） | 人物 | 可口可乐前高管，1981年起与 Roberto Goizueta 一起改造公司（1989年信）；巴菲特在奥马哈的老邻居；1993年从可口可乐退休；2003年受邀出任伯克希尔董事。 | 1989年股东信；1993年股东信；2003年股东信；2006年股东信 |
| `david-s-gottesman` | David S. "Sandy" Gottesman（桑迪·戈特斯曼） | 人物 | 巴菲特的朋友；2003年受邀出任伯克希尔董事（2003年股东信）。2026-12-01 Abel悼文点名。 | 2003年股东信；2026-12-01官方公告及悼文 |
| `joe-rosenfield` | Joe Rosenfield（乔·罗森菲尔德） | 人物 | 巴菲特称为「my Midwestern friend」（2019年信）。2026-12-01 Abel悼文点名。 | 2019年股东信；2026-12-01官方公告及悼文 |
| `walter-schloss` | Walter Schloss（沃尔特·施洛斯） | 人物 | 曾为格雷厄姆工作；1956–2002年经营投资合伙。巴菲特的长期朋友（2006年信专段）。 | 2006年股东信 |
| `bill-ruane` | Bill Ruane（比尔·鲁安） | 人物 | 巴菲特称「六十年前」就认定能长期取得超额回报的投资管理人（2016年信）。 | 2016年股东信 |
| `susan-t-buffett` | Susan T. Buffett（苏珊·巴菲特） | 人物 | 巴菲特的妻子；1990年信写她当时为伯克希尔第二大股东，并被提名接替 Ken Chace 出任董事；1993年信称她「几年前」当选董事。仅记公开角色。 | 1990年股东信；1993年股东信 |
| `washington-post` | The Washington Post Company（华盛顿邮报公司，后为 Graham Holdings） | 公司 | 历史持仓。1973年年中买入（1985年信）；2013年以所持股票交换经营性资产后退出（2014年股东信）。投资档案：washington-post.md。 | 1985年股东信；2014年股东信 |
| `dexter-shoe` | Dexter Shoe（德克斯特鞋业） | 公司 | 历史收购，1993年以伯克希尔股票收购；竞争优势数年内消失，巴菲特在2007、2014年信中作为错误案例回顾。 | 2007年股东信；2014年股东信 |
| `wells-fargo` | Wells Fargo & Company（富国银行） | 公司 | 历史持仓。1989年首次买入（投资档案依据1989–1990年信）；13F显示2020年起大幅减持，2022-03-31的13F已无持仓。卖出理由未在信件或会议实录中找到。 | 各年股东信；Form 13F-HR（2020Q2–2022Q1） |
| `goldman-sachs` | The Goldman Sachs Group, Inc.（高盛） | 公司 | 2008年10月买入优先股与权证；优先股于2011-04-18被全部赎回；权证存续至2013-10-01。 | 2008年股东信；伯克希尔 Form 10-Q（2008Q3、2012Q1、2013Q1） |
| `capital-cities-abc` | Capital Cities Communications / Capital Cities/ABC | 公司 | 历史持仓。1977–1980年曾短暂持有；1985年3月承诺大额投资、1986年初完成；1996年初随迪士尼收购换成迪士尼股票。迪士尼持仓的退出时间尚未核实。 | 1977–1980、1984、1985、1994、1996年股东信 |
| `gillette` | The Gillette Company（吉列） | 公司 | 历史持仓。1989年7月买入6亿美元可转换优先股，1991-04-01转换为普通股；2005年并入宝洁。 | 1989、1990、1991、2005年股东信 |
| `procter-gamble` | The Procter & Gamble Company（宝洁） | 公司 | 吉列并入后承接的持仓；2016年用所持宝洁股票交换 Duracell。13F 至2023-06-30仍有315,400股，2023-09-30已无。 | 2005–2016年股东信；Form 13F-HR（2023Q2–Q3） |
| `ibm` | International Business Machines Corporation（IBM） | 公司 | 历史持仓。2011年起买入（2011年末63,905,931股）；13F显示2017年逐季减持，2018-03-31已无持仓；巴菲特2018-05-04 CNBC采访称「I think we have zero」。 | 2011–2016年股东信；Form 13F-HR（2017Q1–2018Q1）；CNBC 2018-05-04采访 |
| `us-airlines-portfolio` | 美国航空公司持仓（汇总：达美、西南、美联航、美国航空） | 其他机构 | 汇总节点。13F 2020-03-31：DAL 71,886,963股、LUV 53,642,713股、UAL 22,157,608股、AAL 41,909,000股；2020-06-30全部为零（巴菲特在2020年股东大会说已全部卖出）。另：13F 显示达美航空 2026 年再次出现（2026-09-30：64,450,000股），属期后事项。早年 USAir 优先股见投资档案 us-airlines.md。 | Form 13F-HR（2020Q1–Q2、2026Q1–Q3）；2020年股东大会实录 |
| `byd` | BYD Company Limited（比亚迪） | 公司 | 由 BHE 持有（2021年信脚注）。2008年信：持有约10%；2009–2021年持股表：225,000,000股，成本2.32亿美元。2021年后的持股变化本图尚未核实（港交所权益披露可以定案）。 | 2008年股东信；2009–2021年股东信持股表 |

## 边

共 203 条边。`从` / `到` 均为上表已有 `id`。

### 治理与任职

| 从 | 到 | 关系类型 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `warren-buffett` | `berkshire-hathaway` | 任职 | 2025年报时点：董事会主席、前任CEO。2026-09-18起改任名誉董事长并留任董事；2026-12-01去世。 | 2025年报内封「董事与高管」；2025年报CEO信函；sep1826.pdf；dec0126.pdf |
| `greg-abel` | `berkshire-hathaway` | 任职 | 首席执行官、总裁、董事。10-K签字日2026-02-28已以其CEO身份签署；2025年报为其首封CEO信函。公开材料将其履新与巴菲特卸任CEO相衔接，具体生效日若需精确到日，可再核董事会公告，此处不单造日期。 | 2025 Form 10-K 签字页（2026-02-28）；2025年报CEO信函；2025年报内封「董事与高管」 |
| `ajit-jain` | `berkshire-hathaway` | 任职 | 副主席（保险业务）。时点：2025年报内封。 | 2025年报内封「董事与高管」 |
| `ted-weschler` | `berkshire-hathaway` | 任职 | 管理约6%的投资（含原 Todd Combs 负责的一部分）。时点：2025年报CEO信函所述之2025年情况。 | 2025年报CEO信函 |
| `adam-johnson` | `berkshire-hathaway` | 任职 | 消费品、服务与零售业务总裁，负责32家公司。时点：2025年报CEO信函。 | 2025年报CEO信函 |
| `adam-johnson` | `netjets` | 任职 | 信函称其担任 NetJets CEO 十年，并在此基础上出任组合总裁。是否仍兼任 NetJets CEO，本图尚未单独核实。 | 2025年报CEO信函 |
| `katie-farmer` | `bnsf` | 任职 | CEO信函在股东大会介绍中将其与 BNSF 并列。法定职务名称尚未单独核实。 | 2025年报CEO信函 |
| `marc-hamburg` | `berkshire-hathaway` | 任职 | 2025年报内封及2026-02-28的10-K签字页：高级副总裁、首席财务官/Principal Financial Officer。信函宣布2026-06-01交出CFO职责，2027-06-01退休。 | 2025年报内封「董事与高管」；2025 Form 10-K 签字页（2026-02-28）；2025年报CEO信函 |
| `charles-chang` | `berkshire-hathaway` | 任职 | 继任CFO。2026-08-08的Form 10-Q由其以 Senior Vice President and Principal Financial Officer 签字，说明至迟在该日已承担该职责。 | 2025年报CEO信函；Berkshire Form 10-Q，期间截至2026-06-30（2026-08-08签字） |
| `rebecca-liebert` | `lubrizol` | 任职 | Lubrizol 首席执行官。时点：2025年报CEO信函。 | 2025年报CEO信函 |
| `rebecca-liebert` | `oxychem` | 任职 | 在 OxyChem CEO 之外，同时承担对 OxyChem 的责任。时点：2025年报CEO信函（收购宣布与交割前后的安排）。 | 2025年报CEO信函 |
| `ted-weschler` | `equity-securities-portfolio` | 管理 | 管理约6%的投资。时点：2025年报CEO信函。 | 2025年报CEO信函 |
| `greg-abel` | `equity-securities-portfolio` | 管理 | 信函：股权投资的责任最终在CEO。时点：2025年报。 | 2025年报CEO信函 |

### 保险集团及其机构关系

| 从 | 到 | 关系类型 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `berkshire-hathaway` | `bh-primary` | 业务分组 | 10-K 将保险承保业务分为 GEICO、BH Primary、BHRG 三组。时点：2025年。 | 2025 Form 10-K Item 1 |
| `berkshire-hathaway` | `bhrg` | 业务分组 | 同上。 | 2025 Form 10-K Item 1 |
| `berkshire-hathaway` | `geico` | 控股 | 保险承保三组之一，列于官方子公司页与年报附录。10-K 未在 Item 1 写明「100%」，比例除并表子公司身份外尚未单独核实（实务上一般视为全资，但本图不补写官方未使用的字样）。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `nico-primary` | 控股 | 列于2025年报经营公司附录及/或官方子公司页，并在10-K中作为 BH Primary 成员描述。若无「全资/100%」原文，持股比例标注尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `bh-primary` | `nico-primary` | 业务分组 | 按2025 Form 10-K Item 1 的承保分组归入 BH Primary。不是单独核实过的法律控股关系。 | 2025 Form 10-K Item 1 |
| `berkshire-hathaway` | `bh-homestate` | 控股 | 列于2025年报经营公司附录及/或官方子公司页，并在10-K中作为 BH Primary 成员描述。若无「全资/100%」原文，持股比例标注尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `bh-primary` | `bh-homestate` | 业务分组 | 按2025 Form 10-K Item 1 的承保分组归入 BH Primary。不是单独核实过的法律控股关系。 | 2025 Form 10-K Item 1 |
| `berkshire-hathaway` | `bh-specialty` | 控股 | 列于2025年报经营公司附录及/或官方子公司页，并在10-K中作为 BH Primary 成员描述。若无「全资/100%」原文，持股比例标注尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `bh-primary` | `bh-specialty` | 业务分组 | 按2025 Form 10-K Item 1 的承保分组归入 BH Primary。不是单独核实过的法律控股关系。 | 2025 Form 10-K Item 1 |
| `berkshire-hathaway` | `rsui` | 控股 | 列于2025年报经营公司附录及/或官方子公司页，并在10-K中作为 BH Primary 成员描述。若无「全资/100%」原文，持股比例标注尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `bh-primary` | `rsui` | 业务分组 | 按2025 Form 10-K Item 1 的承保分组归入 BH Primary。不是单独核实过的法律控股关系。 | 2025 Form 10-K Item 1 |
| `berkshire-hathaway` | `capspecialty` | 控股 | 列于2025年报经营公司附录及/或官方子公司页，并在10-K中作为 BH Primary 成员描述。若无「全资/100%」原文，持股比例标注尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `bh-primary` | `capspecialty` | 业务分组 | 按2025 Form 10-K Item 1 的承保分组归入 BH Primary。不是单独核实过的法律控股关系。 | 2025 Form 10-K Item 1 |
| `berkshire-hathaway` | `medpro` | 控股 | 列于2025年报经营公司附录及/或官方子公司页，并在10-K中作为 BH Primary 成员描述。若无「全资/100%」原文，持股比例标注尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `bh-primary` | `medpro` | 业务分组 | 按2025 Form 10-K Item 1 的承保分组归入 BH Primary。不是单独核实过的法律控股关系。 | 2025 Form 10-K Item 1 |
| `berkshire-hathaway` | `mlmic` | 控股 | 列于2025年报经营公司附录及/或官方子公司页，并在10-K中作为 BH Primary 成员描述。若无「全资/100%」原文，持股比例标注尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `bh-primary` | `mlmic` | 业务分组 | 按2025 Form 10-K Item 1 的承保分组归入 BH Primary。不是单独核实过的法律控股关系。 | 2025 Form 10-K Item 1 |
| `berkshire-hathaway` | `usli` | 控股 | 列于2025年报经营公司附录及/或官方子公司页，并在10-K中作为 BH Primary 成员描述。若无「全资/100%」原文，持股比例标注尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `bh-primary` | `usli` | 业务分组 | 按2025 Form 10-K Item 1 的承保分组归入 BH Primary。不是单独核实过的法律控股关系。 | 2025 Form 10-K Item 1 |
| `berkshire-hathaway` | `bh-direct` | 控股 | 列于2025年报经营公司附录及/或官方子公司页，并在10-K中作为 BH Primary 成员描述。若无「全资/100%」原文，持股比例标注尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `bh-primary` | `bh-direct` | 业务分组 | 按2025 Form 10-K Item 1 的承保分组归入 BH Primary。不是单独核实过的法律控股关系。 | 2025 Form 10-K Item 1 |
| `berkshire-hathaway` | `guard` | 控股 | 列于2025年报经营公司附录及/或官方子公司页，并在10-K中作为 BH Primary 成员描述。若无「全资/100%」原文，持股比例标注尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `bh-primary` | `guard` | 业务分组 | 按2025 Form 10-K Item 1 的承保分组归入 BH Primary。不是单独核实过的法律控股关系。 | 2025 Form 10-K Item 1 |
| `berkshire-hathaway` | `nico-group` | 控股 | BHRG 承保通道之一，通过 National Indemnity Company 及关联公司开展再保险。中间法律层级尚未按 Exhibit 21 展开。 | 2025 Form 10-K Item 1 |
| `bhrg` | `nico-group` | 业务分组 | 按10-K，BHRG 业务通过 NICO Group、General Re Group 与 TransRe Group 开展。 | 2025 Form 10-K Item 1 |
| `berkshire-hathaway` | `general-re` | 控股 | 列于官方子公司页与年报附录，并在10-K中作为 BHRG 成员描述。持股比例除并表子公司身份外尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `bhrg` | `general-re` | 业务分组 | 按10-K 归入 BHRG。 | 2025 Form 10-K Item 1 |
| `berkshire-hathaway` | `transre` | 控股 | 列于年报附录，并在10-K中作为 BHRG 成员描述。源于2022年 Alleghany 收购。持股比例除并表子公司身份外尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司 |
| `bhrg` | `transre` | 业务分组 | 按10-K 归入 BHRG。 | 2025 Form 10-K Item 1 |
| `berkshire-hathaway` | `alleghany` | 控股 | 列于官方子公司链接页。中间控股与下属公司的现时法律归属尚未按 Exhibit 21 逐层核实。 | 伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `biberk` | 控股 | 列于官方子公司链接页。与 BH Direct 的关系尚未单独核实。 | 伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `gateway-underwriters` | 控股 | 列于官方子公司链接页。未在附录A-2单独列示。 | 伯克希尔官方子公司链接页（检索于2026-12-02） |
| `nico-group` | `iag` | 再保险 | 20%成数分保协议，10-K 称其构成 NICO Group 年度再保险保费的相当部分；协议于2029-12-31到期。不是股权关系。 | 2025 Form 10-K Item 1 |

### 铁路与能源

| 从 | 到 | 关系类型 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `berkshire-hathaway` | `bnsf` | 控股 | 伯克希尔的货运铁路业务。列于官方子公司页与年报附录。10-K 未在 Item 1 使用「wholly-owned」字样，比例除并表子公司身份外尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `bhe` | 全资控股 | 2024-09-30，BHE 以29亿美元回购5.85%少数股东所持普通股；2024年9–10月，伯克希尔以2,291,631股B类股（估值10.45亿美元）收购余下2.12%。此后 BHE 成为全资子公司。优先股于2025年赎回。BHE 10-K：截至2026-01-31全部流通普通股由伯克希尔持有。 | 2025 Form 10-K 非控股权益收购叙述（约K-115）；2025 Form 10-K Item 7 MD&A；BHE Form 10-K，期间截至2025-12-31（截至2026-01-31的股权表述） |
| `bhe` | `pacificorp` | 控股 | 10-K / BHE 10-K 将此业务作为 BHE 的子公司或业务板块描述，并列入年报附录。除 MidAmerican 已写明间接全资链条外，其余精确股权比例如无「wholly owned」原文，标注尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；BHE Form 10-K，期间截至2025-12-31（截至2026-01-31的股权表述） |
| `bhe` | `midamerican-energy` | 控股 | BHE 10-K：MidAmerican Energy 普通股由 MHC Inc. 持有；MHC 是 MidAmerican Funding, LLC 的直接全资子公司；MidAmerican Funding 的成员权益全部由 BHE 持有。时点：截至2026-01-31。 | BHE Form 10-K，期间截至2025-12-31（截至2026-01-31的股权表述） |
| `bhe` | `nv-energy` | 控股 | 10-K / BHE 10-K 将此业务作为 BHE 的子公司或业务板块描述，并列入年报附录。除 MidAmerican 已写明间接全资链条外，其余精确股权比例如无「wholly owned」原文，标注尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；BHE Form 10-K，期间截至2025-12-31（截至2026-01-31的股权表述） |
| `bhe` | `northern-powergrid` | 控股 | 10-K / BHE 10-K 将此业务作为 BHE 的子公司或业务板块描述，并列入年报附录。除 MidAmerican 已写明间接全资链条外，其余精确股权比例如无「wholly owned」原文，标注尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；BHE Form 10-K，期间截至2025-12-31（截至2026-01-31的股权表述） |
| `bhe` | `bhe-renewables` | 控股 | 10-K / BHE 10-K 将此业务作为 BHE 的子公司或业务板块描述，并列入年报附录。除 MidAmerican 已写明间接全资链条外，其余精确股权比例如无「wholly owned」原文，标注尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；BHE Form 10-K，期间截至2025-12-31（截至2026-01-31的股权表述） |
| `bhe` | `homeservices` | 控股 | 10-K / BHE 10-K 将此业务作为 BHE 的子公司或业务板块描述，并列入年报附录。除 MidAmerican 已写明间接全资链条外，其余精确股权比例如无「wholly owned」原文，标注尚未单独核实。 | 2025 Form 10-K Item 1；2025年报附录A-2经营公司；BHE Form 10-K，期间截至2025-12-31（截至2026-01-31的股权表述） |
| `bhe` | `bhe-pipeline-group` | 业务分组 | BHE 的管道业务板块。 | 2025 Form 10-K Item 1 |
| `bhe` | `bhe-gts` | 控股 | BHE Pipeline Group 主要组成公司之一。 | 2025 Form 10-K Item 1 |
| `bhe` | `northern-natural-gas` | 控股 | BHE Pipeline Group 主要组成公司之一。 | 2025 Form 10-K Item 1 |
| `bhe` | `kern-river` | 控股 | BHE Pipeline Group 主要组成公司之一。 | 2025 Form 10-K Item 1 |
| `bhe-pipeline-group` | `bhe-gts` | 业务分组 | 按10-K 归入 BHE Pipeline Group。 | 2025 Form 10-K Item 1 |
| `bhe-pipeline-group` | `northern-natural-gas` | 业务分组 | 按10-K 归入 BHE Pipeline Group。 | 2025 Form 10-K Item 1 |
| `bhe-pipeline-group` | `kern-river` | 业务分组 | 按10-K 归入 BHE Pipeline Group。 | 2025 Form 10-K Item 1 |
| `bhe` | `bhe-transmission` | 业务分组 | BHE 的输电业务板块。 | 2025 Form 10-K Item 1 |
| `bhe` | `altalink` | 控股 | 经 BHE Canada / BHE Transmission 持有的加拿大输电业务。中间法律层级未完全展开。 | 2025 Form 10-K Item 1；2025 Form 10-K Exhibit 21（截至2025-12-31的法律子公司名单） |
| `bhe-transmission` | `altalink` | 业务分组 | 按10-K，BHE Transmission 包括 BHE Canada（主要为 AltaLink）。 | 2025 Form 10-K Item 1 |
| `bhe` | `cove-point` | 控股 | 经济权益75%（2023-09 以33亿美元再购50%有限合伙权益，由25%增至75%）；此前已持有100%普通合伙人权益并已并表。其余25%经济权益持有人尚未核实。 | 2025 Form 10-K Item 1；2025 Form 10-K 非控股权益收购叙述（约K-115） |

### 制造、服务与零售

| 从 | 到 | 关系类型 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `berkshire-hathaway` | `acme` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `bell-laboratories` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `benjamin-moore` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `brooks` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `clayton-homes` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `ctb` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `duracell` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `fechheimer` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `forest-river` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `fruit-of-the-loom` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `garan` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `hh-brown` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `imc` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `jazwares` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `johns-manville` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `larson-juhl` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `liquidpower` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `lubrizol` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `marmon` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `mitek` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `precision-castparts` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `richline` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `shaw` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `ww-afco-steel` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `scott-fetzer` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `justin-brands` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `oxychem` | 全资控股 | 2026-01-02完成对 Occidental 化学品业务的收购。10-K 对价约95亿美元（可调整）；2026年第二季度10-Q 记为约94亿美元（含交割后调整）。Occidental 保留既往环境负债。 | 2025 Form 10-K Item 1；2025 Form 10-K 附注2；Berkshire Form 10-Q，期间截至2026-06-30（2026-08-08签字）；Berkshire与Taylor Morrison交割新闻稿（2026-07-24） |
| `berkshire-hathaway` | `affordable-housing-partners` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `ben-bridge` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `bh-automotive` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `borsheims` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `business-wire` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `charter-brokerage` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `cort` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `dairy-queen` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `detlev-louis` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `flightsafety` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `helzberg` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `ips` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `jordans-furniture` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `mclane` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `nebraska-furniture-mart` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `netjets` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `oriental-trading` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `pampered-chef` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `pilot` | 全资控股 | 间接全资。2017年38.6% → 2023-01-31再购41.4%至80%并取得控制 → 2024-01-16收购余下20%（约26亿美元）。10-K：成为间接全资子公司。 | 2025 Form 10-K Item 1；2025 Form 10-K 附注2；2025 Form 10-K 非控股权益收购叙述（约K-115） |
| `berkshire-hathaway` | `rc-willey` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `sees-candies` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `star-furniture` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `tti` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `wplg` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `xtra` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `boatus` | 控股 | 列于2025年报经营公司附录及/或官方子公司链接页，作为并表经营子公司。官方如未写明「全资/100%/wholly-owned」，持股比例标注尚未单独核实。 | 2025年报附录A-2经营公司；伯克希尔官方子公司链接页（检索于2026-12-02） |
| `berkshire-hathaway` | `taylor-morrison` | 全资控股 | 2026-07-24交割的吸收合并：Taylor Morrison 作为存续公司成为伯克希尔全资子公司（并购协议与交割新闻稿、10-Q）。每股现金72.50美元，股权对价约68亿美元。 | 2025 Form 10-K Item 1；2025 Form 10-K 附注2；Berkshire Form 10-Q，期间截至2026-06-30（2026-08-08签字）；Berkshire与Taylor Morrison交割新闻稿（2026-07-24） |
| `clayton-homes` | `clayton-properties-group` | 业务分组 | 10-K 将 CPG 描述为 Clayton 的现场建造分部。时点：2025年。 | 2025 Form 10-K Item 1 |
| `taylor-morrison` | `clayton-properties-group` | 经营整合 | 2026-07-24交割新闻稿：Taylor Morrison 将继续由 CEO Sheryl Palmer 领导，并统筹其品牌与 Berkshire 旗下 Clayton Properties Group 的现场建造业务。这是交割后的经营安排，不是「Taylor Morrison 成为 Clayton 子公司」的股权表述。 | Berkshire与Taylor Morrison交割新闻稿（2026-07-24） |
| `lubrizol` | `oxychem` | 管理协作 | CEO信函：Lubrizol 团队参与收购，Lubrizol CEO 在 OxyChem CEO 之外同时承担对 OxyChem 的责任。不是股权关系。 | 2025年报CEO信函 |

### 公开持仓、权益法投资与其他金融关系

| 从 | 到 | 关系类型 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `berkshire-hathaway` | `equity-securities-portfolio` | 持有 | 截至2025-12-31，权益证券公允价值297,778百万美元（不含权益法普通股）。保险子公司持有其中很大一部分；浮存金约1,760亿美元。CEO对资本配置与投资活动负最终责任；Ted Weschler 管理约6%。 | 2025 Form 10-K 附注4；2025 Form 10-K Item 1；2025年报CEO信函 |
| `berkshire-hathaway` | `apple` | 持仓 | 持股1.6%，成本6,255百万美元，市值61,962百万美元（2025-12-31）。 | 2025年报CEO信函；2025 Form 10-K 附注4 |
| `equity-securities-portfolio` | `apple` | 组合构成 | CEO信函列为美国核心持股。四家合计市值158,617百万美元（2025-12-31）。 | 2025年报CEO信函 |
| `berkshire-hathaway` | `american-express` | 持仓 | 持股22.1%，151.6百万股，成本1,287百万美元，市值56,088百万美元（2025-12-31）。不以权益法核算，见表决约定边。 | 2025年报CEO信函；2025 Form 10-K 附注4 |
| `equity-securities-portfolio` | `american-express` | 组合构成 | CEO信函列为美国核心持股。四家合计市值158,617百万美元（2025-12-31）。 | 2025年报CEO信函 |
| `berkshire-hathaway` | `coca-cola` | 持仓 | 持股9.3%，成本1,299百万美元，市值27,964百万美元（2025-12-31）。 | 2025年报CEO信函；2025 Form 10-K 附注4 |
| `equity-securities-portfolio` | `coca-cola` | 组合构成 | CEO信函列为美国核心持股。四家合计市值158,617百万美元（2025-12-31）。 | 2025年报CEO信函 |
| `berkshire-hathaway` | `moodys` | 持仓 | 持股13.9%，成本248百万美元，市值12,603百万美元（2025-12-31）。 | 2025年报CEO信函；2025 Form 10-K 附注4 |
| `equity-securities-portfolio` | `moodys` | 组合构成 | CEO信函列为美国核心持股。四家合计市值158,617百万美元（2025-12-31）。 | 2025年报CEO信函 |
| `berkshire-hathaway` | `mitsubishi` | 持仓 | 持股10.8%，成本4,248百万美元，市值9,207百万美元（2025-12-31）。 | 2025年报CEO信函 |
| `equity-securities-portfolio` | `mitsubishi` | 组合构成 | CEO信函将五家日本商社与美国核心持仓并列。五家合计市值35,368百万美元（2025-12-31）。美日核心合计约1,940亿美元，占297,778百万美元组合的近三分之二。 | 2025年报CEO信函 |
| `berkshire-hathaway` | `itochu` | 持仓 | 持股10.1%，成本4,165百万美元，市值8,886百万美元（2025-12-31）。 | 2025年报CEO信函 |
| `equity-securities-portfolio` | `itochu` | 组合构成 | CEO信函将五家日本商社与美国核心持仓并列。五家合计市值35,368百万美元（2025-12-31）。美日核心合计约1,940亿美元，占297,778百万美元组合的近三分之二。 | 2025年报CEO信函 |
| `berkshire-hathaway` | `mitsui` | 持仓 | 持股10.4%，成本3,490百万美元，市值8,785百万美元（2025-12-31）。 | 2025年报CEO信函 |
| `equity-securities-portfolio` | `mitsui` | 组合构成 | CEO信函将五家日本商社与美国核心持仓并列。五家合计市值35,368百万美元（2025-12-31）。美日核心合计约1,940亿美元，占297,778百万美元组合的近三分之二。 | 2025年报CEO信函 |
| `berkshire-hathaway` | `marubeni` | 持仓 | 持股9.8%，成本1,572百万美元，市值4,468百万美元（2025-12-31）。 | 2025年报CEO信函 |
| `equity-securities-portfolio` | `marubeni` | 组合构成 | CEO信函将五家日本商社与美国核心持仓并列。五家合计市值35,368百万美元（2025-12-31）。美日核心合计约1,940亿美元，占297,778百万美元组合的近三分之二。 | 2025年报CEO信函 |
| `berkshire-hathaway` | `sumitomo` | 持仓 | 持股9.7%，成本1,907百万美元，市值4,022百万美元（2025-12-31）。 | 2025年报CEO信函 |
| `equity-securities-portfolio` | `sumitomo` | 组合构成 | CEO信函将五家日本商社与美国核心持仓并列。五家合计市值35,368百万美元（2025-12-31）。美日核心合计约1,940亿美元，占297,778百万美元组合的近三分之二。 | 2025年报CEO信函 |
| `berkshire-hathaway` | `bank-of-america` | 持仓 | 附注4列为五大持仓之一。13F（2025-12-31）：517,295,934股，申报价值28,451百万美元。持股比例尚未在年报核心表中披露，标注尚未核实。 | 2025 Form 10-K 附注4；Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `equity-securities-portfolio` | `bank-of-america` | 组合构成 | 五大持仓之一（2025-12-31）。 | 2025 Form 10-K 附注4 |
| `berkshire-hathaway` | `chevron` | 持仓 | 附注4列为五大持仓之一。13F（2025-12-31）：130,156,362股，申报价值19,837百万美元。持股比例尚未核实。 | 2025 Form 10-K 附注4；Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `equity-securities-portfolio` | `chevron` | 组合构成 | 五大持仓之一（2025-12-31）。 | 2025 Form 10-K 附注4 |
| `berkshire-hathaway` | `chubb` | 持仓 | 13F申报价值10,690百万美元，34,249,183股（2025-12-31）。持股比例尚未核实。非年报核心持股表或五大持仓点名公司。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `equity-securities-portfolio` | `chubb` | 组合构成 | 13F中申报价值不低于20亿美元的其他美国上市持仓（2025-12-31）。13F另有其余较小发行人，本图不逐一展开。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `berkshire-hathaway` | `alphabet` | 持仓 | 13F申报价值5,586百万美元，17,846,142股（2025-12-31）。持股比例尚未核实。非年报核心持股表或五大持仓点名公司。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `equity-securities-portfolio` | `alphabet` | 组合构成 | 13F中申报价值不低于20亿美元的其他美国上市持仓（2025-12-31）。13F另有其余较小发行人，本图不逐一展开。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `berkshire-hathaway` | `davita` | 持仓 | 13F申报价值3,608百万美元，31,759,065股（2025-12-31）。持股比例尚未核实。非年报核心持股表或五大持仓点名公司。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `equity-securities-portfolio` | `davita` | 组合构成 | 13F中申报价值不低于20亿美元的其他美国上市持仓（2025-12-31）。13F另有其余较小发行人，本图不逐一展开。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `berkshire-hathaway` | `kroger` | 持仓 | 13F申报价值3,124百万美元，50,000,000股（2025-12-31）。持股比例尚未核实。非年报核心持股表或五大持仓点名公司。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `equity-securities-portfolio` | `kroger` | 组合构成 | 13F中申报价值不低于20亿美元的其他美国上市持仓（2025-12-31）。13F另有其余较小发行人，本图不逐一展开。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `berkshire-hathaway` | `visa` | 持仓 | 13F申报价值2,910百万美元，8,297,460股（2025-12-31）。持股比例尚未核实。非年报核心持股表或五大持仓点名公司。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `equity-securities-portfolio` | `visa` | 组合构成 | 13F中申报价值不低于20亿美元的其他美国上市持仓（2025-12-31）。13F另有其余较小发行人，本图不逐一展开。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `berkshire-hathaway` | `sirius-xm` | 持仓 | 13F申报价值2,496百万美元，124,807,117股（2025-12-31）。持股比例尚未核实。非年报核心持股表或五大持仓点名公司。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `equity-securities-portfolio` | `sirius-xm` | 组合构成 | 13F中申报价值不低于20亿美元的其他美国上市持仓（2025-12-31）。13F另有其余较小发行人，本图不逐一展开。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `berkshire-hathaway` | `mastercard` | 持仓 | 13F申报价值2,276百万美元，3,986,648股（2025-12-31）。持股比例尚未核实。非年报核心持股表或五大持仓点名公司。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `equity-securities-portfolio` | `mastercard` | 组合构成 | 13F中申报价值不低于20亿美元的其他美国上市持仓（2025-12-31）。13F另有其余较小发行人，本图不逐一展开。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `berkshire-hathaway` | `verisign` | 持仓 | 13F申报价值2,184百万美元，8,989,880股（2025-12-31）。持股比例尚未核实。非年报核心持股表或五大持仓点名公司。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `equity-securities-portfolio` | `verisign` | 组合构成 | 13F中申报价值不低于20亿美元的其他美国上市持仓（2025-12-31）。13F另有其余较小发行人，本图不逐一展开。 | Form 13F-HR，报告日2025-12-31，2026-02-17申报 |
| `berkshire-hathaway` | `kraft-heinz` | 权益法投资 | 普通股27.5%（2025-12-31），账面价值8,634百万美元，公允价值7,897百万美元。2025-05-19董事会代表辞职后，自2025年第二季度起按滞后一个季度确认。 | 2025 Form 10-K 附注5 |
| `berkshire-hathaway` | `occidental` | 权益法投资 | 普通股26.9%（2025-12-31），账面价值与公允价值10,894百万美元。按滞后一个季度确认。10-K 称当时无意出售普通股。 | 2025 Form 10-K 附注5 |
| `berkshire-hathaway` | `occidental` | 持有优先股 | 累计永久优先股，年息8%；自2029年起可由发行人按清算价值105%赎回。2025-12-31清算价值合计约85亿美元。已因超额分配赎回约15亿美元清算价值。该优先股按公允价值计入权益证券，不按权益法。 | 2025 Form 10-K 附注4 |
| `berkshire-hathaway` | `occidental` | 持有认股权证 | 可按每股59.59美元购买最多8,390万股普通股；可行权至优先股全部赎回后一年。认股权证按公允价值计入权益证券，不按权益法。 | 2025 Form 10-K 附注4 |
| `berkshire-hathaway` | `berkadia` | 合资 | 持有50%权益（2025-12-31账面价值450百万美元）。 | 2025 Form 10-K 附注5 |
| `jefferies` | `berkadia` | 合资 | 持有另外50%权益。 | 2025 Form 10-K 附注5 |
| `berkshire-hathaway` | `berkadia` | 担保 | Berkadia 商业票据额度上限15亿美元，由伯克希尔保险子公司的保证保险支持；Jefferies 须赔偿该保单项下损失的一半。时点：2025 Form 10-K 附注5。 | 2025 Form 10-K 附注5 |
| `berkshire-hathaway` | `american-express` | 表决约定 | 自1995年起，同意将相当部分股份按美国运通董事会建议投票，并应美联储要求作出被动承诺，因而不以权益法核算（尽管持股22.1%）。时点：2025-12-31仍有效（10-K附注4）。 | 2025 Form 10-K 附注4 |

### 人物与历史持仓（第二轮补）

| 从 | 到 | 关系类型 | 说明 | 来源 |
| --- | --- | --- | --- | --- |
| `howard-g-buffett` | `berkshire-hathaway` | 任职 | 1993年起董事；2026-09-18起董事会主席。 | 1993年股东信；2026-09-18官方新闻稿（sep1826.pdf） |
| `charlie-munger` | `berkshire-hathaway` | 任职 | 副主席，至2023-11-28去世。 | 2023年股东信 |
| `todd-combs` | `berkshire-hathaway` | 任职 | 2010年起投资经理。 | 2010-10-25公告 |
| `lou-simpson` | `geico` | 任职 | 1979年起负责 GEICO 股票投资，2010年退休。 | 2010年股东信 |
| `rose-blumkin` | `nebraska-furniture-mart` | 任职 | 创办人（1937年），1983年把多数股权卖给伯克希尔后继续经营。 | 1983年股东信；1993年股东信 |
| `thomas-murphy` | `capital-cities-abc` | 任职 | 长期管理者（董事长/CEO，具体职衔逐年变化，本图不细分）。 | 1985年股东信 |
| `thomas-murphy` | `berkshire-hathaway` | 任职 | 2003年受邀出任董事。 | 2003年股东信 |
| `katharine-graham` | `washington-post` | 任职 | 长期管理者。 | 1985年股东信 |
| `warren-buffett` | `washington-post` | 任职 | 1973年以后任董事，1986年初因 Capital Cities 交易离任。 | 1985年股东信 |
| `warren-buffett` | `benjamin-graham` | 师承 | 1950–51年在哥伦比亚大学商学院（1995年信）；1954年起在 Graham-Newman 工作（1988年信：24岁时），1956年春离开（2001年信）。 | 1988年股东信；1995年股东信；2001年股东信 |
| `walter-schloss` | `benjamin-graham` | 任职 | 曾为格雷厄姆工作，选股方法来自这段经历。 | 2006年股东信 |
| `warren-buffett` | `bill-gates` | 捐赠承诺 | 2006-06-26致盖茨基金会函：承诺分年捐赠伯克希尔B股。 | 2006-06-26致比尔及梅琳达·盖茨基金会函 |
| `carol-loomis` | `berkshire-hathaway` | 公开交集 | 股东信列为年会问答的提问记者之一（例：2013年）。 | 2013年股东信 |
| `walter-scott-jr` | `berkshire-hathaway` | 任职 | 董事（1999年信写作时已任）。 | 1999年股东信；2025年Abel致股东信 |
| `walter-scott-jr` | `bhe` | 持有 | 与家族作为 MidAmerican/BHE 的合伙股东；2003年信写其持有控制性投票权（PUHCA 限制下伯克希尔投票权9.9%）；2019年信写伯克希尔持有91%。现时是否仍持股本图尚未核实（bhe 节点写明2024年后为全资子公司）。 | 2003年股东信；2019年股东信 |
| `don-keough` | `berkshire-hathaway` | 任职 | 2003年受邀出任董事；2006年信称其为伯克希尔董事。 | 2003年股东信；2006年股东信 |
| `don-keough` | `coca-cola` | 任职 | 1981年起与 Goizueta 一起改造可口可乐；1993年退休。 | 1989年股东信；1993年股东信 |
| `david-s-gottesman` | `berkshire-hathaway` | 任职 | 2003年受邀出任董事。 | 2003年股东信 |
| `susan-t-buffett` | `berkshire-hathaway` | 任职 | 1990年信写被提名接替 Ken Chace 出任董事；1993年信称「几年前」当选。 | 1990年股东信；1993年股东信 |
| `joe-rosenfield` | `warren-buffett` | 朋友 | 巴菲特称「my Midwestern friend」。 | 2019年股东信 |
| `walter-schloss` | `warren-buffett` | 朋友 | 巴菲特称「my long-time friend」。 | 2006年股东信 |
| `bill-ruane` | `warren-buffett` | 公开交集 | 巴菲特称六十年前就认定其能长期取得超额回报。 | 2016年股东信 |
| `berkshire-hathaway` | `washington-post` | 历史持仓 | 1973年买入，2013年以股换资产退出。 | 1985年股东信；2014年股东信 |
| `berkshire-hathaway` | `dexter-shoe` | 历史控股 | 1993年以伯克希尔股票收购；后价值归零。 | 2007年股东信；2014年股东信 |
| `berkshire-hathaway` | `wells-fargo` | 历史持仓 | 1989年买入；2022-03-31的13F已无持仓。 | 各年股东信；Form 13F-HR |
| `berkshire-hathaway` | `goldman-sachs` | 历史持有优先股 | 2008年10月买入50亿美元优先股及权证；2011-04-18优先股被赎回。 | 2008年股东信；Form 10-Q |
| `berkshire-hathaway` | `capital-cities-abc` | 历史持仓 | 1985–1986年大额投资；1996年初换成迪士尼股票。 | 1985年股东信；1996年股东信 |
| `berkshire-hathaway` | `gillette` | 历史持仓 | 1989年买入可转换优先股，1991年转为普通股，2005年随合并换成宝洁股票。 | 1989、1991、2005年股东信 |
| `gillette` | `procter-gamble` | 被并购 | 2005年吉列并入宝洁。 | 2005年股东信 |
| `berkshire-hathaway` | `procter-gamble` | 历史持仓 | 2005年起持有；2016年大部分用于交换 Duracell；13F 2023-09-30已无。 | 2014–2016年股东信；Form 13F-HR |
| `procter-gamble` | `duracell` | 交换 | 2016年伯克希尔以所持宝洁股票交换 Duracell。会计口径本图未展开。 | 2014年股东信；2016年股东信 |
| `berkshire-hathaway` | `ibm` | 历史持仓 | 2011年起买入，2018-03-31的13F已无持仓。 | 2011年股东信；Form 13F-HR |
| `berkshire-hathaway` | `us-airlines-portfolio` | 历史持仓 | 2016年起买入四家美国航空公司，2020年全部卖出；达美2026年重新出现在13F。 | 2016年股东信；Form 13F-HR；2020年股东大会实录 |
| `bhe` | `byd` | 持仓 | 225,000,000股（2009–2021年持股表；2021年信脚注称由BHE持有）。2021年后尚未核实。 | 2008年股东信；2021年股东信 |

## 机器可读文件

`network.json` 与上表同源，字段为：

- `meta`：主时点、期后事项时点、货币、说明
- `nodes[]`：`id`、`name`、`type`、`description`、`sources`
- `edges[]`：`from`、`to`、`relation`、`description`、`sources`

同一对节点之间可以有多条边（例如对 Occidental 同时有权益法普通股、优先股与认股权证）。画图时建议按 `relation` 分色，不要合并成一条无来源的「投资」边。

## 已知缺口

- **法律中间层**：Exhibit 21 中的控股公司链条（例如保险与 Marmon 内部的多层子公司）未展开；Alleghany 与 TransRe、RSUI 等的现时法律归属未逐层核对。
- **未写明的持股比例**：除 BHE、Pilot、Taylor Morrison、OxyChem（作为已收购业务）、Cove Point（75%经济权益）、以及年报已公布百分比的公开持仓/权益法投资外，多数经营子公司只确认「并表经营子公司」，不写成 100%。
- **Marmon、IMC 等**：历史收购中曾有少数股权，2025 年报未在本图所用章节给出当前剩余比例，故不沿用旧年的百分比。
- **美国银行、雪佛龙及其他 13F 持仓**：年报未公布占该公司总股本的比例，只提供 13F 股数与申报价值，或仅点名为「五大持仓」。
- **13F 与年报组合不可直接加总**：年报权益证券 297,778 百万美元含日本商社等、且排除权益法普通股；13F 总值 274,160 百万美元为美国 13F 可报告证券，并包括卡夫亨氏与西方石油普通股。
- **13F 中小于 20 亿美元的发行人**：本图未逐一建节点，留给投资档案。
- **待完成交易**：PacifiCorp 拟出售华盛顿州相关资产（2026-02-15 签约，预期 2027 上半年交割）尚未完成，不画成已剥离。
- **董事会完整名单**：2025 年报内封另有 Howard G. Buffett、Susan A. Buffett 等董事，人物细节归 `parts/people/`，本图只收与资本配置和经营职责直接相关的任职边。
- **第二轮补入的历史节点**：华盛顿邮报、德克斯特、富国银行、高盛、Capital Cities/ABC、吉列、宝洁、IBM、航空股汇总、比亚迪等节点来自投资档案，按「历史持仓」或注明时点画边；迪士尼（Capital Cities 换股后的持仓）未建节点，因退出时间尚未核实。人物节点只画股东信或官方公告写明的任职与关系。
- **组合时点**：公开持仓数字停在 2025-12-31；2026 年季度 13F 若有增减，需后续更新，不在本初稿用第三方汇总倒推。
