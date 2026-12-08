# DESIGN.md

## 1. Design Direction

The portfolio should combine minimalism, playfulness, and a polished product-design sensibility.

It should feel like a personal creative space built by a designer who cares about both aesthetics and functionality.

The visual identity should balance professional credibility with individuality. It should be distinctive without becoming visually overwhelming or sacrificing clarity.

### Design priorities

1. Strong visual identity and personality.
2. Clear visual hierarchy and intuitive navigation.
3. Thoughtful typography and composition.
4. Purposeful interactions and playful details.
5. Consistency across pages and components.
6. Responsive behaviour and accessibility.
7. Performance and usability.

The website should communicate design quality through its execution, not through excessive decoration.

## 2. Visual Principles

### Minimalism with personality

- Use whitespace intentionally to establish hierarchy and rhythm.
- Keep layouts clean without making them feel empty or generic.
- Introduce personality through considered visual details and interactions.
- Avoid unnecessary decorative elements.

### Visual hierarchy

- Establish clear relationships between headings, supporting text, visuals, and actions.
- Make content easy to scan and understand.
- Give important content appropriate emphasis.
- Maintain a consistent visual rhythm across sections.

### Playfulness

- Explore unexpected but intuitive interactions.
- Use subtle visual surprises to make the experience memorable.
- Allow selected elements to have more expressive treatments.
- Ensure playful details support rather than interrupt the experience.

### Polish

- Pay attention to alignment, spacing, proportions, and consistency.
- Ensure transitions and interactions feel intentional.
- Avoid unfinished, generic, or template-like visual solutions.
- Treat small details as part of the overall experience.

### Product-oriented thinking

- Design with usability and clear navigation in mind.
- Make interactions intuitive and predictable.
- Ensure visual decisions support the content and its purpose.
- Balance creative expression with functional clarity.

## 3. Design Tokens

The visual system is not yet finalized.

Claude should analyse the visual references provided by the user before proposing the initial design tokens.

Once established, document the actual tokens in the project's design system and reference their source here.

The token system should cover:

- Colour roles and palette.
- Typography and type scale.
- Spacing scale.
- Border radii.
- Borders and shadows.
- Icon sizing and visual style.
- Content widths and layout constraints.
- Responsive breakpoints.
- Motion and transition values.

### Token usage rules

- Reuse established tokens rather than introducing arbitrary values.
- Maintain consistency across pages and components.
- Avoid duplicating the complete token definitions in this document.
- Update the source design tokens when an approved design decision changes.

Do not invent final token values before the visual direction has been established.

## 4. Layout & Composition

Think about the overall page composition before designing individual components.

### General principles

- Establish a clear and consistent layout system.
- Use whitespace, alignment, and proportions to create visual rhythm.
- Keep content readable and appropriately constrained.
- Create distinct sections without making every section look like a separate card.
- Balance text and visual content.
- Consider the relationship between adjacent sections, not just individual blocks.

### Homepage

The homepage should feel like a cohesive experience rather than a collection of unrelated sections.

The planned section order is:

1. Hero
2. Selected Work
3. About
4. Play
5. Contact
6. Footer

Each section should have its own purpose and visual identity while remaining part of the same design system.

### Project and case study layouts

- Prioritize storytelling and content hierarchy.
- Make project information easy to navigate and understand.
- Give visual work sufficient space to communicate design decisions.
- Use layouts appropriate to the content rather than forcing every project into an identical composition.

### Responsive layouts

- Design layouts intentionally for different screen sizes.
- Reconsider composition and hierarchy on mobile rather than simply shrinking desktop layouts.
- Preserve readability and usability.
- Avoid horizontal overflow.
- Adapt navigation and interactions to the available space.

## 5. Component Patterns

Build a consistent component library while allowing flexibility where the design requires it.

### General rules

- Reuse existing components where appropriate.
- Keep component behaviour and visual styling consistent.
- Avoid unnecessary component duplication.
- Build components that can accommodate future content.
- Do not introduce abstraction without a clear benefit.

### Navigation

- Keep navigation intuitive and easy to understand.
- Maintain consistent navigation behaviour across pages.
- Make the current location or active section clear where appropriate.

### Buttons and links

- Establish clear visual hierarchy between primary and secondary actions.
- Provide distinct hover, focus, active, and disabled states where applicable.
- Ensure interactive elements are recognisable and accessible.

### Project previews

- Give project imagery appropriate visual prominence.
- Maintain consistent information hierarchy.
- Make the entire interaction intuitive.
- Avoid repetitive or overly rigid card layouts.

### Typography

- Establish a consistent hierarchy for headings, body text, labels, and supporting information.
- Prioritize readability.
- Avoid arbitrary font sizes and weights.
- Treat typography as a fundamental part of the visual identity.

Detailed component specifications should be added as reusable patterns are established.

## 6. Interaction & Motion

Motion should contribute to the experience and reinforce the website's personality.

### Principles

- Use animation purposefully rather than decoratively.
- Explore subtle interactions, transitions, and unexpected details.
- Make hover and interaction states feel responsive and polished.
- Use motion to communicate relationships, feedback, and state changes.
- Keep interactions intuitive and avoid surprising users in ways that interfere with usability.
- Respect reduced-motion preferences.

### Performance

- Avoid unnecessarily heavy animations.
- Prioritize smooth performance across devices.
- Avoid animation patterns that delay access to content or navigation.
- Do not animate every element simply because animation is possible.

Specific motion styles and timing values will be established after reviewing visual references.

## 7. Responsive Behaviour

The portfolio must provide a thoughtful experience across desktop, tablet, and mobile.

### Principles

- Treat mobile as an intentional layout, not a compressed desktop version.
- Adapt navigation, content composition, and interactive elements to smaller screens.
- Preserve content hierarchy and readability.
- Ensure project imagery remains appropriately presented.
- Avoid unnecessary scrolling in unexpected directions.
- Test interactions on touch devices.
- Ensure all content and functionality remain accessible across screen sizes.

Define actual breakpoints based on the chosen implementation and layout requirements.

## 8. Accessibility

Accessibility is part of the design process, not a final implementation check.

- Use semantic HTML and appropriate document structure.
- Maintain WCAG 2.2 AA contrast requirements where applicable.
- Ensure keyboard accessibility for interactive elements.
- Provide visible and consistent focus states.
- Use descriptive labels for controls and links.
- Provide appropriate alternative text for meaningful images.
- Do not communicate meaning through colour alone.
- Respect reduced-motion preferences.
- Ensure text remains readable at different viewport sizes and zoom levels.

## 9. Anti-patterns

Avoid design decisions that conflict with the established visual direction.

- Generic AI-generated portfolio and landing-page aesthetics.
- Excessive gradients and decorative effects.
- Overusing rounded cards and container-based layouts.
- Unnecessary visual decoration.
- Making every section equally prominent.
- Animations without a clear purpose.
- Interactions that prioritise novelty over usability.
- Inconsistent typography, spacing, or component styling.
- Arbitrary colours and visual values outside the established system.
- Excessive use of shadows, blur, and glassmorphism.
- Emoji used as substitutes for designed interface icons.
- Copying inspiration references without adapting them to the portfolio's identity.
- Creating new components when an existing component can reasonably be reused.
- Sacrificing performance or accessibility for visual effects.

## 10. Design Evolution & Documentation

This design system should evolve as the portfolio develops.

When introducing a new reusable pattern:

1. Identify the design need.
2. Check whether an existing pattern can be reused.
3. Propose a solution consistent with the established visual direction.
4. Get approval for significant changes.
5. Document approved reusable patterns and update the relevant design tokens.

Keep this document focused on durable design decisions.

Distinguish between established design rules, proposed ideas, and unresolved visual decisions.

Do not treat temporary experiments or unapproved suggestions as permanent design rules.
