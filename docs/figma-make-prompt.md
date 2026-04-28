# Figma Make — Prompt: Integra TCPR

## Context

You are designing a new version of **Integra**, an internal audit management system used by the Court of Auditors of the State of Paraná, Brazil (TCPR/CAUD). The system manages fiscal oversight processes across 399 municipalities in Paraná state.

I will send you **screenshots of the current system** as reference. Use them to understand existing patterns, terminology, and user flows — then improve upon them. The goal is not a pixel-perfect recreation but a cleaner, more modern, and more usable version that addresses real pain points identified through user research.

---

## What the System Does

Integra organizes all stages and documents involved in audit (fiscalização) processes — from planning through closure. **This prototype covers only the planning phase.**

The planning phase follows these steps (not strictly sequential — artifacts are built in parallel):

1. **Estudos Preliminares** — team researches the audit theme (legislation, academic work, benchmarks from other courts)
2. **Levantamento de Riscos** — brainstorming session to identify potential risks
3. **Avaliação de Riscos** — scoring each risk by probability × impact to prioritize
4. **Questões de Auditoria** — formulating the key audit questions derived from prioritized risks
5. **Itens de Verificação** — defining what documents, data, and interviews are needed to answer each question
6. **Matriz de Planejamento** — the formal planning matrix consolidating all of the above
7. **Formulário de Fiscalização** — detailed field verification checklist

---

## Domain Objects (Key Terminology)

| Term | Definition |
|---|---|
| **PAF** | Biennial strategic plan defining which audit themes the court will prioritize |
| **Diretriz de Fiscalização** | A specific audit theme within a PAF (e.g., primary healthcare, education evaluation). Classified as priority or supplementary. |
| **Demanda** | The origin/request that triggers an audit — can come from PAF directives, complaints, or national coordination |
| **Auditoria** | A specific audit process. Can be generic (before municipalities are defined) or replicated (adapted from a previous cycle) |
| **Município** | One of 399 Paraná municipalities being audited. Its governance maturity and demographics inform risk assessment |
| **Risco** | A potential adverse condition in the municipality, scored by probability and impact |
| **Critério de Auditoria** | The standard/benchmark against which a situation is judged (legislation, good practices, prior audits) |
| **Questão de Auditoria** | The macro-level question the audit aims to answer |
| **Item de Verificação (IV)** | Sub-question defining a specific document, data point, or interview needed |
| **Matriz de Planejamento** | Formal document linking risks → questions → verification items |
| **Formulário de Fiscalização** | Field checklist derived from the verification items |

---

## AI-Assisted Planning (Core Feature)

This is not just a document management system. The new version includes **AI assistance throughout the planning phase** to reduce subjectivity and improve quality — without replacing auditor judgment.

The AI layer should:

- **Suggest risks** based on preliminary study documents already uploaded to the system
- **Identify similar municipalities** based on relevant indicators (population, governance maturity score, theme-specific data)
- **Surface relevant criteria** from legislation, prior audits, and academic references stored in the system
- **Flag inconsistencies** between verification items, audit questions, and criteria
- **Draft formal documents** (planning matrix, field form) from structured inputs
- **Summarize long documents** from the preliminary studies
- **Generate audit question drafts** from risk descriptions
- **Standardize form responses** across municipalities for comparability
- **Support interview script generation** and physical inspection checklists

AI suggestions must always be transparent (source visible), editable, and subject to human review. The system should build confidence through explainability, not black-box outputs.

---

## Pages to Design

### 1. Login
Institutional login screen. Clean, minimal. Shows the Integra name and TCPR logo area. Email + password fields.

### 2. Dashboard / Home
Overview of active audits and pending planning tasks. Shows alerts (e.g., "3 plannings without risk assessment", "2 municipalities not yet assigned"). Quick access to recent work.

### 3. PAF — Lista de Planos de Fiscalização
List of biennial fiscal oversight plans. Each plan shows: year range, status (active/closed), number of directives, number of linked audits.

### 4. PAF — Detalhe
Single plan view. Lists directives grouped by government function (education, health, infrastructure, etc.). Each directive shows its classification (priority/supplementary) and linked audits count.

### 5. Auditorias — Lista
List of audits. Filterable by municipality, directive, status, and year. Shows: audit title, directive, assigned municipalities, planning status, coordinator.

### 6. Auditoria — Planejamento (main screen)
The most complex page. A single audit's planning workspace. Shows the full planning pipeline as a visual flow or tabbed structure:
- Estudos Preliminares (uploaded documents + AI summaries)
- Riscos (list with probability/impact matrix, AI suggestions panel)
- Questões de Auditoria (linked to risks, with criteria)
- Critérios de Auditoria (linkable standards — legislation, benchmarks, prior audits — attached to questions and verification items)
- Itens de Verificação (linked to questions)
- Matriz de Planejamento (consolidated view, exportable)
- Formulário de Fiscalização (field checklist preview)

**Generic vs. per-municipality flow:** An audit can start as **generic** (defined before municipalities are assigned). Once municipalities are known, the coordinator can **replicate** the generic audit and customize the planning for each specific municipality — adjusting risk probability based on local indicators. The interface should make this distinction visible: show whether the current audit is generic or a replication, and allow navigating between the generic baseline and its municipality-specific variants.

The AI panel should be contextual — showing suggestions relevant to the current step. For the **Critérios** step, AI suggestions are especially valuable: auditors struggle to find objective criteria, particularly for emerging policy themes. The AI should surface relevant legislation, academic references, and benchmarks from prior audits, with each suggestion showing its source so auditors can verify it.

### 7. Município — Ficha
Profile of a municipality. Shows: population, governance maturity indicator, active audits, historical audit results, key socioeconomic indicators. Used as context when customizing a generic audit for a specific municipality.

### 8. Demandas — Lista
List of audit requests/origins. Shows status (pending review, converted to audit, dismissed) and source.

---

## Design Tone & Constraints

- **Language:** Brazilian Portuguese throughout
- **Users:** Professional auditors — not the general public. Dense information is expected and appropriate.
- **Tone:** Institutional, clean, trustworthy. No decorative elements. No illustrations.
- **Layout:** Sidebar navigation. Data-dense tables with clear hierarchy. Status badges (Em andamento, Concluído, Planejado, Aguardando).
- **Color:** Neutral base (white/light gray). One institutional accent color. Use color sparingly and purposefully (status indicators, alerts, AI suggestion highlights).
- **AI elements:** Distinguish AI-generated content visually from human-authored content (e.g., subtle background, icon indicator). Always show source and allow dismissal.
- **Accessibility:** High contrast text. Clear focus states.
- **No dark mode required** for this prototype.
