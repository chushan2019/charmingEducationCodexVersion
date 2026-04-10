import type {
  ConceptCard,
  DiagnosisResult,
  DiagnosisScores,
  DiagnosticQuestion,
  DiagnosticSession,
  ErrorCaseStructured,
  Hypothesis,
  HypothesisCode,
  HypothesisSet,
  RecommendationPlan
} from "@charming-education/shared-types";

const labels: Record<HypothesisCode, string> = {
  definition_forget: "Definition forgotten",
  concept_boundary_unclear: "Concept boundary unclear",
  term_confusion: "Term confusion",
  property_retrieval_failure: "Property retrieval failure",
  transfer_weak: "Transfer weakness",
  process_execution_weak: "Process execution weakness",
  expression_anxiety: "Expression anxiety",
  difficulty_above_level: "Difficulty above level"
};

function buildHypothesis(
  code: HypothesisCode,
  confidenceInit: number,
  evidence: string[]
): Hypothesis {
  return {
    code,
    label: labels[code],
    confidenceInit,
    evidence
  };
}

export function buildInitialHypotheses(
  structured: ErrorCaseStructured,
  conceptCards: ConceptCard[],
  observationNotes = ""
): HypothesisSet {
  const hypotheses: Hypothesis[] = [];
  const patternText = structured.observedErrorPatterns.join(" ").toLowerCase();
  const conceptText = conceptCards
    .flatMap((card) => card.commonConfusions)
    .join(" ")
    .toLowerCase();
  const noteText = observationNotes.toLowerCase();

  if (patternText.includes("顶角") || conceptText.includes("vertex")) {
    hypotheses.push(
      buildHypothesis("term_confusion", 0.72, [
        "Observed pattern suggests confusion around angle naming."
      ])
    );
  }

  if (
    patternText.includes("性质") ||
    patternText.includes("调用失败") ||
    structured.knowledgePoints.some((point) => point.includes("定义"))
  ) {
    hypotheses.push(
      buildHypothesis("concept_boundary_unclear", 0.76, [
        "The expected solution depends on concept retrieval and stable terminology."
      ])
    );
  }

  if (noteText.includes("不愿解释") || noteText.includes("怕")) {
    hypotheses.push(
      buildHypothesis("expression_anxiety", 0.48, [
        "Adult notes suggest the student may be withholding partial knowledge."
      ])
    );
  }

  return {
    errorCaseId: structured.errorCaseId,
    hypotheses: hypotheses.slice(0, 3)
  };
}

export function generateQuestionPlan(hypothesisSet: HypothesisSet): DiagnosticQuestion[] {
  const verifies = hypothesisSet.hypotheses.map((item) => item.code);

  return [
    {
      id: "q1",
      dimension: "concept_expression",
      text: "Without using the textbook sentence, how would you explain this idea in your own words?",
      verifies
    },
    {
      id: "q2",
      dimension: "term_recognition",
      text: "Which angle is the vertex angle here, and why do you think so?",
      verifies
    },
    {
      id: "q3",
      dimension: "property_retrieval",
      text: "When you see two equal sides, what fact or property comes to mind first?",
      verifies
    },
    {
      id: "q4",
      dimension: "solution_organization",
      text: "If you had to solve it again step by step, what would be your first step?",
      verifies
    },
    {
      id: "q5",
      dimension: "emotional_safety",
      text: "When you first saw the question, was it more like not knowing, feeling rushed, or worrying about being wrong?",
      verifies
    }
  ];
}

function baseScores(): DiagnosisScores {
  return {
    conceptExpression: 3,
    termRecognition: 3,
    propertyRetrieval: 3,
    solutionOrganization: 3,
    emotionalSafety: 3
  };
}

export function summarizeSession(session: DiagnosticSession): DiagnosisResult {
  const scores = baseScores();
  const evidenceChain: string[] = [];
  let primaryCode: HypothesisCode = "concept_boundary_unclear";
  let secondaryCode: HypothesisCode = "process_execution_weak";

  for (const answer of session.answers) {
    const text = answer.studentAnswer.toLowerCase();
    const behavior = answer.behaviorSignals.join(" ").toLowerCase();

    if (text.includes("two angles") || text.includes("两个角")) {
      scores.conceptExpression = 2;
      evidenceChain.push("Student confused the definition with equal angles.");
      primaryCode = "concept_boundary_unclear";
    }

    if (text.includes("don't know") || text.includes("不知道")) {
      scores.propertyRetrieval = Math.min(scores.propertyRetrieval, 2);
      evidenceChain.push("Student could not retrieve the target property.");
      primaryCode = "property_retrieval_failure";
    }

    if (behavior.includes("hesitation") || behavior.includes("沉默") || behavior.includes("回避")) {
      scores.emotionalSafety = 2;
      evidenceChain.push("Student showed hesitation or avoidance during explanation.");
      secondaryCode = "expression_anxiety";
    }
  }

  return {
    sessionId: session.id,
    primaryCauses: [
      {
        code: primaryCode,
        label: labels[primaryCode],
        confidence: 0.84
      }
    ],
    secondaryCauses: [
      {
        code: secondaryCode,
        label: labels[secondaryCode],
        confidence: 0.58
      }
    ],
    ruledOut: ["Pure carelessness", "High question difficulty"],
    evidenceChain,
    scores
  };
}

export function buildRecommendationPlan(result: DiagnosisResult): RecommendationPlan {
  const primaryCode = result.primaryCauses[0]?.code;

  if (primaryCode === "concept_boundary_unclear") {
    return {
      studentVersion: [
        "Explain the concept in your own words before solving.",
        "Mark the equal sides and name the angles on the diagram.",
        "Retry three small questions of the same type."
      ],
      parentVersion: [
        "Ask the child to explain before correcting the answer.",
        "Avoid reducing the mistake to carelessness too early.",
        "Use guided prompts instead of blame."
      ],
      teacherVersion: [
        "Check definition, terms, and properties separately.",
        "Use oral explanation before written calculation.",
        "Retest the same concept at a lower difficulty first."
      ],
      retestPlan: [
        "One definition check",
        "One term-identification check",
        "One basic application problem"
      ]
    };
  }

  return {
    studentVersion: ["Retry the problem slowly and explain each step aloud."],
    parentVersion: ["Listen to the full reasoning before giving correction."],
    teacherVersion: ["Probe the first broken step in the student's reasoning chain."],
    retestPlan: ["One small retest question"]
  };
}

