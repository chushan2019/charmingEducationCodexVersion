export type Subject = "math" | "chinese" | "english";

export type HypothesisCode =
  | "definition_forget"
  | "concept_boundary_unclear"
  | "term_confusion"
  | "property_retrieval_failure"
  | "transfer_weak"
  | "process_execution_weak"
  | "expression_anxiety"
  | "difficulty_above_level";

export interface StudentProfile {
  id: string;
  displayName: string;
  grade: string;
  primarySubjects: Subject[];
  traitsObserved: string[];
  studyHabits: string[];
  interactionNotes: string[];
}

export interface ErrorCase {
  id: string;
  studentId: string;
  subject: Subject;
  grade: string;
  source: string;
  questionText: string;
  studentAnswer: string;
  correctAnswer: string;
  studentWorking?: string;
  observationNotes?: string;
  emotionTags?: string[];
  createdAt: string;
}

export interface ErrorCaseStructured {
  errorCaseId: string;
  knowledgePoints: string[];
  questionType: string;
  expectedSolutionPath: string[];
  observedErrorPatterns: string[];
  difficultyLevel: "basic" | "medium" | "advanced";
  notes?: string[];
}

export interface ConceptCard {
  id: string;
  subject: Subject;
  gradeBand: string;
  name: string;
  definition: string;
  keywords: string[];
  properties: string[];
  relatedTerms: string[];
  commonConfusions: string[];
  miniExamples: string[];
}

export interface Hypothesis {
  code: HypothesisCode;
  label: string;
  confidenceInit: number;
  evidence: string[];
}

export interface HypothesisSet {
  errorCaseId: string;
  hypotheses: Hypothesis[];
}

export interface DiagnosticQuestion {
  id: string;
  dimension:
    | "concept_expression"
    | "term_recognition"
    | "property_retrieval"
    | "solution_organization"
    | "emotional_safety";
  text: string;
  verifies: HypothesisCode[];
}

export interface DiagnosticAnswer {
  questionId: string;
  studentAnswer: string;
  behaviorSignals: string[];
}

export interface DiagnosticSession {
  id: string;
  errorCaseId: string;
  questions: DiagnosticQuestion[];
  answers: DiagnosticAnswer[];
}

export interface CauseScore {
  code: HypothesisCode;
  label: string;
  confidence: number;
}

export interface DiagnosisScores {
  conceptExpression: number;
  termRecognition: number;
  propertyRetrieval: number;
  solutionOrganization: number;
  emotionalSafety: number;
}

export interface DiagnosisResult {
  sessionId: string;
  primaryCauses: CauseScore[];
  secondaryCauses: CauseScore[];
  ruledOut: string[];
  evidenceChain: string[];
  scores: DiagnosisScores;
}

export interface RecommendationPlan {
  studentVersion: string[];
  parentVersion: string[];
  teacherVersion: string[];
  retestPlan: string[];
}

