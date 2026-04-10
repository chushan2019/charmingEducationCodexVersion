const pageSections = [
  {
    title: "MVP Scope",
    body:
      "Start with the smallest loop that matters: intake one mistake, understand the concept gap, ask a few low-pressure questions, and return an evidence-based report.",
    items: [
      "Mistake intake and OCR correction",
      "Knowledge-point parsing",
      "Concept card retrieval",
      "Diagnostic question flow",
      "Student / parent / teacher reports",
      "Retest planning"
    ]
  },
  {
    title: "Diagnosis Flow",
    body:
      "The product should not jump straight to blame. It should move through a reasoning ladder that collects evidence before it names a cause.",
    steps: [
      "Collect the problem, student answer, and adult observations.",
      "Parse the question into knowledge points, expected steps, and error patterns.",
      "Retrieve concept cards and build up to three hypotheses.",
      "Ask low-pressure questions in a student-friendly order.",
      "Score the session and generate evidence-based recommendations."
    ]
  }
];

const reportBlocks = [
  {
    heading: "Student",
    points: [
      "Use your own words first.",
      "Mark equal sides before solving.",
      "Try three small retest questions, not a big worksheet."
    ]
  },
  {
    heading: "Parent",
    points: [
      "Do not reduce the mistake to carelessness too early.",
      "Listen before correcting.",
      "Replace blame with guided prompts."
    ]
  },
  {
    heading: "Teacher",
    points: [
      "Split definition, terms, and properties into separate checks.",
      "Use oral explanation before written solving.",
      "Retest the same concept at a lower difficulty first."
    ]
  }
];

const app = document.querySelector("#app");

app.innerHTML = `
  <section class="grid">
    <article class="card wide">
      <h2>${pageSections[0].title}</h2>
      <p>${pageSections[0].body}</p>
      <div class="chip-row">
        ${pageSections[0].items.map((item) => `<span class="chip">${item}</span>`).join("")}
      </div>
    </article>

    <aside class="card side">
      <h3>First target user group</h3>
      <p>Parents and tutors working with primary-school students who often hear "it was just carelessness".</p>
      <div class="tone-note">
        The product tone should stay supportive. We diagnose before we correct.
      </div>
    </aside>

    <article class="card full">
      <h2>${pageSections[1].title}</h2>
      <p>${pageSections[1].body}</p>
      <div class="step-list">
        ${pageSections[1].steps
          .map(
            (step, index) => `
              <div class="step">
                <strong>Step ${index + 1}</strong>
                <span>${step}</span>
              </div>
            `
          )
          .join("")}
      </div>
    </article>

    <article class="card full">
      <h2>Report Output</h2>
      <div class="report-columns">
        ${reportBlocks
          .map(
            (block) => `
              <section class="card">
                <h3>${block.heading}</h3>
                <ul>
                  ${block.points.map((point) => `<li>${point}</li>`).join("")}
                </ul>
              </section>
            `
          )
          .join("")}
      </div>
    </article>
  </section>
`;

