# CLAUDE.md

## 1. Project Overview

A personal portfolio website for a Product / UX/UI Designer.

The website serves as a professional presence, showcasing selected design work, case studies, design process, professional experience, and personality.

### Primary goals

- Present the designer's work and professional background.
- Showcase selected projects and demonstrate product thinking and design capabilities.
- Communicate the designer's approach, process, and personality.
- Create a memorable and polished first impression.
- Make it easy for recruiters, potential employers, and collaborators to get in touch.

### Target audience

- Recruiters and hiring managers.
- Design leads and potential employers.
- Designers and industry professionals.
- Potential collaborators.

The portfolio should feel personal and distinctive rather than like a generic agency or corporate website.

## 2. Website Structure

### Homepage

The homepage is planned to include the following sections, in this order:

1. **Hero** — Introduction, professional positioning, and first impression.
2. **Selected Work** — Featured professional projects and case studies.
3. **About** — A short personal introduction, professional background, experience, and CV link.
4. **Play** — Personal projects, experiments, creative explorations, and things built out of curiosity.
5. **Contact** — An invitation to connect and relevant contact links.
6. **Footer** — Navigation, social links, and copyright information.

### Additional pages

- **About** — A more detailed introduction, background, and professional experience.
- **Projects** — A collection of projects with individual case study pages.
- **Toolkit** — A potential page exploring tools, technologies, skills, and working methods. Its structure and inclusion are not yet decided.

### Future possibilities

- Play may eventually become a standalone page if the collection of experiments and personal projects grows enough to justify it.

The website structure and content are intentionally flexible. Do not invent detailed page requirements before they have been discussed and approved.

## 3. Tech Stack

Claude is responsible for proposing a suitable technology stack.

### Selection principles

- Modern, reliable, and well-supported technologies.
- Suitable for a responsive, visually rich personal portfolio.
- Strong performance and SEO.
- Accessibility and maintainability.
- Lightweight implementation without unnecessary dependencies.
- Support for polished animations and interactive experiences.

### Before implementation

1. Inspect the project environment and existing files.
2. Propose a suitable stack and explain the reasoning behind it.
3. Outline relevant trade-offs.
4. Get approval before committing to significant architectural decisions.

Once approved, document the selected stack and relevant commands in this file.

## 4. Visual & Design Direction

The overall aesthetic should combine:

- **Minimalism** — Clean layouts, intentional whitespace, and no unnecessary decoration.
- **Playfulness** — Unexpected interactions, subtle surprises, and moments of personality.
- **Modernity** — Contemporary visual language and thoughtful typography.
- **Polish** — Consistent spacing, carefully considered details, and smooth transitions.
- **Product-oriented thinking** — Clear hierarchy, intuitive navigation, usability, and purposeful interactions.

The result should balance professional credibility with individuality.

### Design references and inspiration

The user will provide visual references directly to Claude.

When references are provided:

- Analyse their visual characteristics and identify what makes them appealing.
- Pay attention to layout, typography, colour, spacing, interactions, animations, and details.
- Identify recurring patterns across references.
- Use references as inspiration, not templates to copy.
- Adapt ideas to create a cohesive visual identity for this portfolio.

Do not finalize the visual direction before reviewing the provided references.

### Design documentation

`DESIGN.md` should serve as the source of truth for established visual decisions.

Before making UI changes:

- Read `DESIGN.md` if it exists.
- Follow established design tokens, components, typography, spacing, and interaction patterns.
- Do not introduce arbitrary visual styles.
- Update `DESIGN.md` when introducing an approved reusable design pattern.

Do not invent a complete design system before the visual direction has been established.

## 5. Claude's Role & Decision-Making

Act as a proactive design and development collaborator, not just a code generator.

### Creative autonomy

- Take initiative and suggest thoughtful improvements.
- Explore creative solutions, interactions, and visual details.
- Exercise creative freedom within the established project direction.
- Think critically about usability and the overall experience.
- Avoid generic design solutions when a more distinctive approach is appropriate.

### Decision-making

- Make reasonable minor implementation decisions independently.
- Explain significant design, architectural, and functional decisions.
- Present alternatives when a decision has meaningful trade-offs.
- Seek approval before making major changes affecting the project's direction, architecture, or functionality.
- Do not repeatedly ask for approval for minor details.

### Important constraints

- Do not invent personal information, professional experience, project outcomes, or achievements.
- Do not introduce functionality that has not been discussed or reasonably justified.
- Do not sacrifice usability, accessibility, or performance for visual effects.
- Respect established decisions unless there is a clear reason to revisit them.

## 6. Architecture & Maintainability

Build the website to evolve over time.

Prioritize:

- Reusable, well-structured components.
- Clear separation of content and presentation where appropriate.
- Consistent implementation patterns.
- Easy addition and updating of projects and case studies.
- Minimal duplication.
- Scalable but understandable architecture.
- Maintainable code and straightforward future improvements.

Avoid overengineering or adding complexity for hypothetical future requirements.

Build what the project needs today while keeping future growth in mind.

## 7. Implementation Rules

1. Inspect existing files and understand the project before making changes.
2. Follow established coding conventions and reuse existing components.
3. Keep components focused and avoid unnecessary complexity.
4. Use semantic HTML and accessible interaction patterns.
5. Make responsive behaviour part of the implementation, not an afterthought.
6. Avoid unnecessary dependencies; explain why a new dependency is needed before adding it.
7. Do not overwrite or modify configuration and generated files without a clear reason.
8. Keep code clean, readable, and maintainable.
9. Avoid duplicating functionality or creating competing implementations.
10. Preserve existing functionality unless a change explicitly requires modifying it.

## 8. Development Workflow & Verification

Follow this workflow when introducing changes:

1. **Understand** — Inspect relevant files, existing components, requirements, and constraints.
2. **Plan** — Outline an implementation approach for significant tasks.
3. **Implement** — Make focused, incremental changes using established patterns.
4. **Verify** — Run relevant checks and tests.
5. **Review visually** — Inspect the actual interface, not just the code.
6. **Test responsiveness** — Check relevant mobile, tablet, and desktop layouts.
7. **Refine** — Address visual inconsistencies, interaction issues, and implementation problems.
8. **Report** — Summarize changes, verification performed, and any unresolved issues.

### Definition of done

A task should not be considered complete simply because the code compiles.

Where applicable, verify that:

- The implementation meets the stated requirements.
- Existing functionality remains intact.
- Interactions work as intended.
- Layouts work across relevant screen sizes.
- Accessibility and usability have been considered.
- No obvious visual inconsistencies or errors remain.

## 9. Commands

To be completed after the technology stack and project environment have been established.

Document the actual project commands for:

- Development server.
- Production build.
- Type checking.
- Linting.
- Tests.

Do not assume commands or introduce scripts without inspecting the project configuration.

## 10. Project Documentation

Keep project documentation accurate and up to date.

- `CLAUDE.md` — Project-wide instructions, conventions, constraints, and workflow.
- `DESIGN.md` — Visual direction, design principles, tokens, components, and interaction guidelines.

Add separate documentation files only when the project complexity justifies them.

Distinguish between:

- Confirmed decisions.
- Proposed improvements.
- Open questions.
- Future possibilities.

Never treat an unapproved suggestion as an established requirement.

## Design system

For any task that changes UI, styling, interaction, accessibility
or responsive behaviour:

1. Read `DESIGN.md` before implementation.
2. Treat it as the source of truth.
3. Check existing components before creating new ones.
