import type { ConceptCard } from "@charming-education/shared-types";

export const conceptCards: ConceptCard[] = [
  {
    id: "math-geo-isosceles-triangle",
    subject: "math",
    gradeBand: "primary",
    name: "Isosceles Triangle",
    definition: "A triangle with two equal sides.",
    keywords: ["equal sides", "vertex angle", "base angles"],
    properties: ["The two base angles are equal."],
    relatedTerms: ["interior angle", "vertex angle", "base angle"],
    commonConfusions: [
      "Mistaking the definition for two equal angles",
      "Confusing the vertex angle with a base angle"
    ],
    miniExamples: [
      "If AB = AC in triangle ABC, then angle B equals angle C."
    ]
  }
];

export function findConceptCardByName(name: string): ConceptCard | undefined {
  return conceptCards.find((card) => card.name === name);
}

