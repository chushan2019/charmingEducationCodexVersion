# 项目工程架构设计

## 1. 架构目标

第一版工程架构要同时满足 4 件事：

1. 允许我们快速验证“错因诊断”方法论
2. 不把工程复杂度拉到过重
3. 给后续 Web App、API、概念库、提示词库留好位置
4. 支持从单题诊断逐步发展到学生长期画像

## 2. 当前推荐架构

采用单仓多包结构：

- `apps/web`
  - 承担家长端、老师端、学生端的统一前端入口
  - 当前先放静态原型，后续可迁移到 React / Next.js / TanStack Start
- `apps/api`
  - 承担 API 网关与诊断编排入口
  - 当前先放轻量 Node 原型，后续可迁移到 Hono / Nest / Nitro
- `packages/shared-types`
  - 统一领域模型、接口类型、诊断结果结构
- `packages/diagnosis-engine`
  - 错因假设、追问策略、评分与归因逻辑
- `packages/prompt-templates`
  - 提示词模板、角色约束、输出格式约束
- `packages/concept-library`
  - 教材概念卡、术语卡、易混点
- `workflows/openclaw`
  - OpenClaw 形式下的节点流转与状态约定

## 3. 分层设计

### 输入层

职责：

- 题目图片上传
- OCR 文本校正
- 学生答案与观察备注录入

对应目录：

- `apps/web`
- `apps/api`

### 认知层

职责：

- 题目结构化解析
- 知识点识别
- 概念卡召回
- 同类错题归并

对应目录：

- `packages/diagnosis-engine`
- `packages/concept-library`

### 诊断层

职责：

- 生成待验证错因假设
- 生成低压力追问
- 分析学生回答
- 输出主因、次因、证据链

对应目录：

- `packages/diagnosis-engine`
- `packages/prompt-templates`

### 干预层

职责：

- 输出学生建议
- 输出家长沟通建议
- 输出老师干预建议
- 输出复测计划

对应目录：

- `packages/diagnosis-engine`
- `apps/api`
- `apps/web`

## 4. 仓库目录示意

```text
CharmingEducation/
  apps/
    web/
    api/
  docs/
    product/
    engineering/
  packages/
    shared-types/
    diagnosis-engine/
    prompt-templates/
    concept-library/
  workflows/
    openclaw/
```

## 5. 建议的开发阶段

### Phase 1

- 完成数学几何单学科 MVP
- 支持单题录入到诊断报告闭环
- 用人工维护概念卡

### Phase 2

- 引入学生画像与趋势分析
- 增加同类错题聚类质量
- 支持语音转写和口语诊断

### Phase 3

- 增加多学科
- 引入教师侧批量分析
- 引入班级级别看板

## 6. 关键工程原则

1. 领域模型优先
   - 先把题目、概念、诊断、建议结构化，减少 UI 先行导致的返工
2. 诊断证据链优先
   - 所有判断都尽量保存来源与证据
3. 半自动优先
   - 第一版允许人工确认，而不是追求全自动
4. 可替换的 AI 层
   - 提示词、概念卡、归因逻辑应独立于前端和后端框架

## 7. 第一版最小技术建议

- 前端：静态原型或轻量 React
- 后端：Node 原生或轻量 HTTP 框架
- 数据库：PostgreSQL
- 图片存储：对象存储
- OCR 与 LLM：后续可通过独立 adapter 接入

## 8. 当前仓库中的落地状态

- 已创建文档目录，承载产品与工程说明
- 已创建前端原型目录
- 已创建 API scaffold 目录
- 已创建 shared types、diagnosis engine、prompt templates、concept library 目录
- 已创建 OpenClaw 工作流说明目录

