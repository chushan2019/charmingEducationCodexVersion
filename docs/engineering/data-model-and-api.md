# 第一版数据库表设计 / JSON Schema / API 草案

## 1. 数据建模原则

1. 把题目、概念、学生、诊断、建议分开建模
2. 每一次诊断都必须保留证据链
3. 支持以后从单题诊断扩展到学生长期画像
4. 先支持半自动流程，允许老师或家长二次确认

## 2. 核心实体

### student_profiles

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 学生主键 |
| display_name | string | 显示名称 |
| grade | string | 年级 |
| primary_subjects | string[] | 当前关注学科 |
| traits_observed | string[] | 性格与行为观察 |
| study_habits | string[] | 学习习惯观察 |
| interaction_notes | string[] | 家长或老师补充 |
| created_at | datetime | 创建时间 |
| updated_at | datetime | 更新时间 |

### error_cases

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 错题主键 |
| student_id | string | 所属学生 |
| subject | string | 学科 |
| grade | string | 年级 |
| source | string | 来源，如作业、考试 |
| question_text | text | 题干文本 |
| question_image_url | string nullable | 题目图片 |
| student_answer | text | 学生答案 |
| correct_answer | text | 正确答案 |
| student_working | text | 学生过程或草稿摘要 |
| observation_notes | text | 家长或老师观察 |
| emotion_tags | string[] | 情绪或状态标签 |
| created_at | datetime | 创建时间 |

### error_case_structures

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| error_case_id | string | 错题外键 |
| knowledge_points | string[] | 知识点 |
| question_type | string | 题型 |
| expected_solution_path | string[] | 正确步骤 |
| observed_error_patterns | string[] | 当前错误模式 |
| difficulty_level | string | 难度 |
| parsed_by | string | 系统或人工 |
| created_at | datetime | 创建时间 |

### concept_cards

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 概念卡主键 |
| subject | string | 学科 |
| grade_band | string | 学段 |
| name | string | 概念名称 |
| definition | text | 定义 |
| keywords | string[] | 关键词 |
| properties | string[] | 性质 |
| related_terms | string[] | 相关术语 |
| common_confusions | string[] | 常见混淆点 |
| mini_examples | string[] | 最小例题 |
| source_reference | string nullable | 教材来源 |

### diagnosis_sessions

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 诊断会话主键 |
| error_case_id | string | 关联错题 |
| status | string | pending, in_progress, completed |
| hypothesis_snapshot | json | 初始假设快照 |
| created_at | datetime | 创建时间 |
| completed_at | datetime nullable | 完成时间 |

### diagnostic_questions

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 问题主键 |
| session_id | string | 诊断会话 |
| dimension | string | 维度，如 concept_expression |
| question_text | text | 问题文本 |
| verifies | string[] | 对应假设标签 |
| sequence_no | int | 提问顺序 |

### diagnostic_answers

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 回答主键 |
| question_id | string | 问题外键 |
| answer_text | text | 学生回答 |
| behavior_signals | string[] | 犹豫、沉默、回避等 |
| captured_by | string | text, voice_transcript, teacher_note |
| created_at | datetime | 创建时间 |

### diagnosis_results

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| session_id | string | 会话主键 |
| primary_causes | json | 主因 |
| secondary_causes | json | 次因 |
| ruled_out | string[] | 排除项 |
| evidence_chain | string[] | 证据链 |
| scores | json | 各维度评分 |
| generated_at | datetime | 生成时间 |

### recommendation_plans

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| session_id | string | 会话主键 |
| student_version | string[] | 学生建议 |
| parent_version | string[] | 家长建议 |
| teacher_version | string[] | 老师建议 |
| retest_plan | string[] | 复测计划 |
| created_at | datetime | 创建时间 |

## 3. 推荐的 JSON Schema 草案

### DiagnosisResult

```json
{
  "session_id": "diag_001",
  "primary_causes": [
    {
      "code": "concept_boundary_unclear",
      "label": "概念边界不清",
      "confidence": 0.86
    }
  ],
  "secondary_causes": [
    {
      "code": "expression_anxiety",
      "label": "表达焦虑",
      "confidence": 0.58
    }
  ],
  "ruled_out": [
    "单纯计算粗心",
    "题目明显超阶"
  ],
  "evidence_chain": [
    "把定义说成两个角相等",
    "无法稳定识别顶角",
    "回答时反复说怕说错"
  ],
  "scores": {
    "concept_expression": 2,
    "term_recognition": 2,
    "property_retrieval": 1,
    "solution_organization": 2,
    "emotional_safety": 2
  }
}
```

## 4. API 草案

### 4.1 错题录入

`POST /api/error-cases`

请求体：

```json
{
  "studentId": "stu_001",
  "subject": "math",
  "grade": "grade_5",
  "source": "homework",
  "questionText": "已知等腰三角形ABC中，AB=AC，∠A=40°，求∠B和∠C。",
  "studentAnswer": "∠B=40°，∠C=100°",
  "correctAnswer": "∠B=70°，∠C=70°",
  "studentWorking": "把A角当成底角处理",
  "observationNotes": "做题快，不愿解释",
  "emotionTags": ["anxious", "avoid_explaining"]
}
```

### 4.2 结构化解析

`POST /api/error-cases/:id/parse`

输出：

```json
{
  "errorCaseId": "err_001",
  "knowledgePoints": [
    "等腰三角形定义",
    "顶角与底角",
    "三角形内角和"
  ],
  "questionType": "geometry_basic",
  "observedErrorPatterns": [
    "顶角识别错误",
    "性质调用失败"
  ]
}
```

### 4.3 生成初始假设

`POST /api/diagnosis-sessions`

请求体：

```json
{
  "errorCaseId": "err_001"
}
```

输出：

```json
{
  "sessionId": "diag_001",
  "hypotheses": [
    {
      "code": "concept_boundary_unclear",
      "confidenceInit": 0.74
    },
    {
      "code": "expression_anxiety",
      "confidenceInit": 0.41
    }
  ]
}
```

### 4.4 获取诊断问题

`GET /api/diagnosis-sessions/:id/questions`

### 4.5 提交学生回答

`POST /api/diagnosis-sessions/:id/answers`

请求体：

```json
{
  "answers": [
    {
      "questionId": "q1",
      "answerText": "就是两个角一样的三角形",
      "behaviorSignals": ["hesitation"]
    }
  ]
}
```

### 4.6 生成诊断报告

`POST /api/diagnosis-sessions/:id/complete`

输出：

```json
{
  "diagnosisResult": {
    "primaryCauses": [
      {
        "code": "concept_boundary_unclear",
        "confidence": 0.86
      }
    ]
  },
  "recommendationPlan": {
    "studentVersion": [
      "先用自己的话说概念",
      "先标相等边，再找顶角"
    ]
  }
}
```

### 4.7 获取学生画像

`GET /api/students/:id/profile-summary`

返回聚合后的高频知识点、高频错因、最近复测结果。

## 5. 第一版后端服务边界

- `ingestion-service`
  - 错题录入、OCR 结果接收、原始数据保存
- `diagnosis-service`
  - 结构化解析、假设生成、问答判断、诊断结果
- `concept-service`
  - 概念卡查询与版本管理
- `report-service`
  - 学生版、家长版、老师版报告生成

## 6. 第一版存储建议

- 结构化主数据：PostgreSQL
- 文本型长报告：PostgreSQL JSONB
- 图片资源：对象存储
- 搜索与相似题聚类：先用数据库加标签即可，后续再引入向量检索

