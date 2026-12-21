<div align="center">
  <img src="assets/banner.svg" alt="InfraAtlas — AI Infrastructure Architect Interview Studio" width="100%">
  <p>
    <img alt="Static site" src="https://img.shields.io/badge/site-static-6448e8">
    <img alt="HTML CSS JavaScript" src="https://img.shields.io/badge/stack-HTML%20%2F%20CSS%20%2F%20JS-30265e">
    <img alt="Offline ready" src="https://img.shields.io/badge/study-offline%20ready-16755d">
  </p>
  <p><strong>A practical, progressive study studio for AI infrastructure architect interviews.</strong></p>
  <p><a href="https://gauravsingh112.github.io/infra-atlas/">Study site via GitHub Pages</a> · Available after Pages is enabled</p>
  <p><a href="#get-started">Get started</a> · <a href="#curriculum">Curriculum</a> · <a href="#study-tools">Study tools</a> · <a href="#development">Development</a></p>
</div>

## Overview

InfraAtlas brings prerequisite learning, architecture lessons and interview rehearsal into one responsive website. It is designed for candidates preparing for enterprise AI infrastructure roles, including the advisory responsibilities described in a public Accenture India architect posting.

The site runs entirely in the browser. Lessons include explanations, examples, exercises, questions and follow-ups. Progress is saved in local browser storage when available.

## Get started

### Open locally

Clone or download the repository, then open **index.html** in a modern browser. Keep the project files together. No package installation or build step is required.

For a local HTTP address, run the following from the project directory with Python installed.

~~~bash
python -m http.server 8000
~~~

Visit [http://localhost:8000](http://localhost:8000).

### Recommended study order

1. Open **Prerequisites** and take the diagnostic.
2. Work through the foundation lessons suggested by your results.
3. Continue through **Learning path**, from compute basics to enterprise design.
4. Solve **Design cases** before opening the worked solutions.
5. Use the **Q&A library**, **Knowledge test** and **Mock interview** to rehearse.
6. Finish with the **Interview playbook** and **Study planner**.

## Curriculum

| Track | Topics |
| --- | --- |
| Foundations | CPU and GPU basics, memory, units, processes, APIs, storage, vectors, statistics, Python, cloud, containers, Kubernetes, ML and LLM concepts |
| Infrastructure | GPU sizing, scheduling, distributed training, interconnects, memory calculations, NVIDIA systems and hybrid capacity |
| Serving | Inference architecture, prefill and decode, latency, batching, routing, caching and cost |
| Retrieval and agents | RAG pipelines, hybrid search, retrieval evaluation, GraphRAG, orchestration and durable state |
| Platform delivery | Cloud choices, MLOps, infrastructure as code, observability, reliability and release planning |
| Architecture advisory | System design, capacity economics, executive decisions, roadmaps and ownership |

The current collection contains **15 prerequisite lessons**, **24 core and advanced modules**, **117 Q&A sets with follow-ups**, **8 design cases**, a **15-question diagnostic** and a **16-question knowledge test**.

## Study tools

| Tool | What to do |
| --- | --- |
| Prerequisite diagnostic | Identify foundations to review |
| Quick checks | Test understanding after each lesson |
| Q&A library | Search and filter questions by topic |
| Design cases | Practice requirements, architecture, sizing and tradeoffs |
| Mock interview | Reveal answer guides and self-rate your responses |
| Capacity calculator | Estimate replicas and GPU-hour cost from benchmark assumptions |
| Resources and glossary | Find linked technical documentation and definitions |
| Study planner | Track a suggested sequence of study sessions |

## Project structure

~~~text
.
├── index.html          # Static entry point
├── style.css           # Responsive layout and visual system
├── app.js              # Navigation, rendering and interactive tools
├── prerequisites.js    # Foundation lessons and diagnostic questions
├── content.js          # Core curriculum and reference links
├── deepdives.js        # Advanced workshops and worked calculations
├── specialties.js      # GraphRAG, NVIDIA, agent state and hybrid topics
├── practice.js         # Design cases, quiz and glossary
├── playbook.js         # Cross-question drills and leadership prompts
├── smoke-test.cjs      # Node.js smoke tests
└── assets/banner.svg   # Project artwork
~~~

The app uses plain HTML, CSS and JavaScript. Hash-based navigation allows direct links to lessons on static hosting. All lesson content is included locally. External reading links require internet access.

## Development

### Run checks

With Node.js installed, run

~~~bash
node smoke-test.cjs
~~~

The smoke test checks route rendering, curriculum references and calculator arithmetic using a minimal DOM stub. It does not replace visual or accessibility testing in a browser.

### Add a lesson

1. Add a lesson object to the relevant curriculum file with a unique ID, concept, example, tradeoff, references and Q&A.
2. Add its flow and quick check in the corresponding data file.
3. Include additional examples and update the smoke test counts when needed.
4. Run the checks and review the lesson in a browser.

### Publish with GitHub Pages

The site can be hosted directly from the repository root. In **Settings → Pages**, select **Deploy from a branch**, choose the main branch and root folder, then save. GitHub will show the published URL after deployment.

## Content and scope

Questions and solutions are original practice material. Actual interview topics vary by employer, team and seniority. The public Accenture posting is linked in the resource shelf. The exact referred job description was not supplied.

Technical reading links point to documentation from Microsoft, AWS, Google Cloud, NVIDIA, Kubernetes, HashiCorp and other project maintainers. Prices in exercises are illustrative. Verify current regional availability, quotas and commercial terms before making decisions.

The curriculum focuses on infrastructure architecture, performance, delivery and advisory. Security-focused preparation is outside the current scope.

## Contributing

Improvements to explanations, examples, accessibility and references are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow.
