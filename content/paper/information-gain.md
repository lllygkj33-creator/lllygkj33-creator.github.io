---
title: "信息增益"
description: "基于 CN121764975B，以 Divoom 真实文章为案例，逐步复刻信息增益检测与发布门控流程。"
order: 0
updated: "2026-12-30"
---

**SEO 内容信息增益：从专利复现到商业落地**

**参考专利：** [CN121764975B](https://patentimages.storage.googleapis.com/d7/c8/d9/0e34a45fec4529/CN121764975B.pdf)

**主案例：** [Do Digital Photo Frames Need Wi-Fi?](https://divoom.com/blogs/about-divoom-2/do-digital-photo-frames-need-wifi)

## S1 共识建模

<a id="step-01"></a>

### Step 01 · 目标查询与 SERP 数据采集

**相关知识点：**

- [目标查询与搜索意图](/paper/s1/search-query/)
- [SERP 与 Top-N 文档](/paper/s1/serp/)
- [候选文档与 SERP 对照集](/paper/s1/candidate-document/)
- [集合、元素、下标与集合运算](/paper/s1/set-notation/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-02"></a>

### Step 02 · 网页清洗与逻辑段落分割

**相关知识点：**

- [DOM 与 HTML 标签树](/paper/s1/dom/)
- [跨页面模板去重](/paper/s1/template-deduplication/)
- [Readability 正文抽取](/paper/s1/readability/)
- [BERT 段落分类（可选）](/paper/s1/bert-paragraph-classification/)
- [文本清洗与编码归一化](/paper/s1/text-normalization/)
- [逻辑段落分割](/paper/s1/paragraph-segmentation/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-03"></a>

### Step 03 · 段落级观点句分解

**相关知识点：**

- [观点句（Claim）与事实断言](/paper/s1/claim/)
- [指令微调与约束生成](/paper/s1/llm-instruction-tuning/)
- [JSON 结构化输出](/paper/s1/json-structured-output/)
- [依存句法分析](/paper/s1/dependency-parsing/)
- [指示函数与合法性判定](/paper/s1/indicator-function/)
- [自然语言推理（NLI）](/paper/s1/natural-language-inference/)
- [蕴含分数与语义忠实度](/paper/s1/entailment-fidelity/)
- [阈值与规则判断](/paper/s1/threshold/)
- [观点句集合与并集](/paper/s1/claim-union/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-04"></a>

### Step 04 · 观点句语义向量化

**相关知识点：**

- [预训练模型、推理与训练](/paper/s1/pretrained-model/)
- [Transformer](/paper/s1/transformer/)
- [Embedding 与句子嵌入](/paper/s1/embedding/)
- [Sentence-BERT](/paper/s1/sentence-bert/)
- [标量、向量、矩阵与向量空间](/paper/s1/vector-matrix/)
- [向量点积、模长与归一化](/paper/s1/dot-product-norm/)
- [余弦相似度](/paper/s1/cosine-similarity/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-05"></a>

### Step 05 · 语义概念空间与文档概率分布

**相关知识点：**

- [语义概念空间与概念向量](/paper/s1/semantic-concept-space/)
- [聚类算法与聚类中心](/paper/s1/clustering/)
- [LDA 主题模型（可选）](/paper/s1/lda/)
- [BERTopic 主题模型（可选）](/paper/s1/bertopic/)
- [概率、频率与离散概率分布](/paper/s1/probability-distribution/)
- [指数、对数与自然常数](/paper/s1/exponential-logarithm/)
- [Softmax 函数](/paper/s1/softmax/)
- [温度参数](/paper/s1/temperature/)
- [语义概念软分配 Q(v)](/paper/s1/soft-assignment/)
- [平均池化与算术平均](/paper/s1/mean-pooling/)
- [段落位置权重](/paper/s1/paragraph-weight/)
- [加权求和与加权平均](/paper/s1/weighted-average/)
- [归一化与归一化常数](/paper/s1/normalization/)
- [概率分布平滑](/paper/s1/distribution-smoothing/)
- [文档语义概念分布](/paper/s1/document-distribution/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-06"></a>

### Step 06 · 排名加权与共识语义场

**相关知识点：**

- [SERP 排名衰减权重](/paper/s1/rank-decay/)
- [加权求和与加权平均](/paper/s1/weighted-average/)
- [归一化与归一化常数](/paper/s1/normalization/)
- [宏观共识语义分布](/paper/s1/consensus-distribution/)
- [微观共识观点句库](/paper/s1/consensus-claim-bank/)
- [共识观点句权重](/paper/s1/claim-weight/)
- [共识语义场](/paper/s1/consensus-semantic-field/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

## S2 增益与证据验证

<a id="step-07"></a>

### Step 07 · 搜索意图相关性过滤

**相关知识点：**

- [目标查询与搜索意图](/paper/s1/search-query/)
- [余弦相似度](/paper/s1/cosine-similarity/)
- [查询与观点句意图相关度](/paper/s2/intent-relevance/)
- [阈值与规则判断](/paper/s1/threshold/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-08"></a>

### Step 08 · 语义对齐、冗余分类与残差新颖性

**相关知识点：**

- [语义对齐](/paper/s2/semantic-alignment/)
- [最大值 Max 与 Argmax](/paper/s2/argmax-max/)
- [冗余观点](/paper/s2/redundancy/)
- [冲突候选与新增候选](/paper/s2/conflict-candidate/)
- [残差新颖性 Δ(v)](/paper/s2/residual-novelty/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-09"></a>

### Step 09 · 多源证据检索

**相关知识点：**

- [多源证据检索与 RAG](/paper/s2/multi-source-retrieval/)
- [布尔检索与自然语言查询](/paper/s2/boolean-query/)
- [Top-K 排序与筛选](/paper/s2/top-k/)
- [证据时间戳与有效期](/paper/s2/evidence-freshness/)
- [独立信源与证据去重（应用补充）](/paper/s2/evidence-independence/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-10"></a>

### Step 10 · NLI 证据验证与权重聚合

**相关知识点：**

- [自然语言推理（NLI）](/paper/s1/natural-language-inference/)
- [RoBERTa（NLI 可选模型）](/paper/s2/roberta/)
- [DeBERTa（NLI 可选模型）](/paper/s2/deberta/)
- [NLI 三分类概率](/paper/s2/nli-probabilities/)
- [证据来源权威等级](/paper/s2/source-authority/)
- [时效衰减因子](/paper/s2/time-decay/)
- [证据语义相关性](/paper/s2/evidence-relevance/)
- [证据原始权重与综合权重](/paper/s2/evidence-weight/)
- [证据聚合支持度 Sup(v)](/paper/s2/support-score/)
- [证据聚合冲突度 Con(v)](/paper/s2/contradiction-score/)
- [高置信证据覆盖率](/paper/s2/evidence-coverage/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-11"></a>

### Step 11 · 生成不确定性与语义熵

**相关知识点：**

- [随机变量、随机采样与经验概率](/paper/s2/random-sampling/)
- [LLM 解码参数与随机种子](/paper/s2/llm-decoding/)
- [语义等价与语义簇](/paper/s2/semantic-equivalence/)
- [信息论、信息量与信息增益](/paper/s2/information-theory/)
- [香农信息熵](/paper/s2/shannon-entropy/)
- [归一化语义熵](/paper/s2/semantic-entropy/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-12"></a>

### Step 12 · 观点句可靠性评分

**相关知识点：**

- [Sigmoid 函数](/paper/s2/sigmoid/)
- [缩放因子与可配置权重](/paper/s2/score-scale/)
- [证据聚合支持度 Sup(v)](/paper/s2/support-score/)
- [证据聚合冲突度 Con(v)](/paper/s2/contradiction-score/)
- [高置信证据覆盖率](/paper/s2/evidence-coverage/)
- [归一化语义熵](/paper/s2/semantic-entropy/)
- [观点句可靠性 R(v)](/paper/s2/reliability-score/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-13"></a>

### Step 13 · 有效新增观点与宏观 EC-JSD

**相关知识点：**

- [硬冲突规则](/paper/s2/hard-conflict/)
- [有效新增观点句集合](/paper/s2/valid-novel-claims/)
- [证据条件化候选语义分布](/paper/s2/conditional-distribution/)
- [Kullback–Leibler 散度（KL）](/paper/s2/kl-divergence/)
- [Jensen-Shannon 散度（JSD）](/paper/s2/js-divergence/)
- [证据条件化 JSD（EC-JSD）](/paper/s2/ec-js-divergence/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

## S3 知识图谱与结构洞

<a id="step-14"></a>

### Step 14 · 实体识别、关系抽取与三元组

**相关知识点：**

- [实体、属性与关系](/paper/s3/entity/)
- [命名实体识别（NER）](/paper/s3/named-entity-recognition/)
- [开放域关系抽取](/paper/s3/relation-extraction/)
- [知识三元组 (h,r,t)](/paper/s3/triple/)
- [实体消歧与实体链接](/paper/s3/entity-disambiguation/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-15"></a>

### Step 15 · 构建共识知识图谱

**相关知识点：**

- [图论、节点、边与邻接矩阵](/paper/s3/graph-theory/)
- [知识图谱（Knowledge Graph）](/paper/s3/knowledge-graph/)
- [共识知识图谱及边权重](/paper/s3/consensus-graph/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-16"></a>

### Step 16 · 图表示学习与链接预测

**相关知识点：**

- [图表示学习与节点嵌入](/paper/s3/graph-representation/)
- [图神经网络（GNN，可选）](/paper/s3/gnn/)
- [知识图谱嵌入（KGE，可选）](/paper/s3/kg-embedding/)
- [向量距离与关系向量](/paper/s3/vector-distance/)
- [链接预测与评分 s(u,v)](/paper/s3/link-prediction/)
- [基于距离的链接预测评分](/paper/s3/distance-link-score/)
- [双线性形式与参数矩阵](/paper/s3/bilinear-form/)
- [双线性链接预测评分](/paper/s3/bilinear-link-score/)
- [向量拼接（Concat）](/paper/s3/vector-concatenation/)
- [多层感知机（MLP）](/paper/s3/mlp/)
- [神经网络链接预测评分](/paper/s3/neural-link-score/)
- [结构洞与候选结构洞集合](/paper/s3/structural-hole/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-17"></a>

### Step 17 · 结构洞权重与价值排序

**相关知识点：**

- [图中心性与节点重要性](/paper/s3/graph-centrality/)
- [逆文档频率（IDF）](/paper/s3/inverse-document-frequency/)
- [节点对逆共现频率（IDFpair）](/paper/s3/pair-idf/)
- [节点对与目标查询的相关性](/paper/s3/pair-query-relevance/)
- [结构洞权重](/paper/s3/structural-hole-weight/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-18"></a>

### Step 18 · 结构洞填补及增益计算

**相关知识点：**

- [结构洞关系匹配](/paper/s3/relation-matching/)
- [证据支持的有效填补](/paper/s3/evidence-backed-filling/)
- [有效填补指示函数](/paper/s3/filling-indicator/)
- [基础结构洞增益](/paper/s3/structural-hole-gain/)
- [归一化结构洞增益](/paper/s3/normalized-hole-gain/)
- [Top-K 结构洞增益](/paper/s3/top-k-hole-gain/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

## S4 评分与发布门控

<a id="step-19"></a>

### Step 19 · 计算观点句与文档的有效信息增益

**相关知识点：**

- [残差新颖性 Δ(v)](/paper/s2/residual-novelty/)
- [观点句可靠性 R(v)](/paper/s2/reliability-score/)
- [指示函数与合法性判定](/paper/s1/indicator-function/)
- [单条观点句有效信息增益](/paper/s4/effective-gain/)
- [文档平均有效信息增益](/paper/s4/average-effective-gain/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-20"></a>

### Step 20 · 综合评分计算

**相关知识点：**

- [基础结构洞增益](/paper/s3/structural-hole-gain/)
- [证据条件化 JSD（EC-JSD）](/paper/s2/ec-js-divergence/)
- [文档平均有效信息增益](/paper/s4/average-effective-gain/)
- [归一化语义熵](/paper/s2/semantic-entropy/)
- [信息增益联合评分](/paper/s4/joint-score/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-21"></a>

### Step 21 · 阈值设置与发布决策

**相关知识点：**

- [阈值与规则判断](/paper/s1/threshold/)
- [硬冲突规则](/paper/s2/hard-conflict/)
- [阈值校准与权重选择（应用补充）](/paper/s4/threshold-calibration/)
- [发布门控规则](/paper/s4/release-gate/)
- [PASS / REWRITE / REJECT](/paper/s4/gate-decisions/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

<a id="step-22"></a>

### Step 22 · 结构化证据包及最终输出

**相关知识点：**

- [结构化证据包](/paper/s4/evidence-package/)
- [可解释性、可追溯性与审核记录](/paper/s4/audit-trail/)

#### 输入数据

#### 专利流程与计算过程

#### Divoom 真实案例

#### 代码复现

#### 输出结果与验证

## 完整流程复跑

### 最终信息增益报告

### 人工审核与对照验证

### 商业接入与成本记录

## 参考资料
