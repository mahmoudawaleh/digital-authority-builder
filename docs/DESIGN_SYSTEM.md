# Existing design system and remediation rules

Preserve the current green/gold identity and Cormorant Garamond headings with Outfit body text. Global light/dark semantic tokens live in `src/styles.css`; use background/foreground, primary, muted, border, destructive and focus roles rather than hardcoded colors. Existing component primitives live under `src/components/ui`.

Use the existing Button for actions, labeled inputs/selects for values, tabs/segmented controls for modes, familiar tool icons with accessible names, and the reusable score-evidence dialog. Do not create separate evidence calculations in individual pages. Repeated items may be framed; sections and the primary task should not be nested decorative cards.

Remediation targets: visible keyboard focus, associated form labels, live loading/error messages, reduced-motion support, stable icon/control dimensions, readable numerical data and no negative letter spacing. Test phone widths 320/390, tablet 768/1024 and desktop 1280/1600. Never use styling to conceal unavailable actions or unsupported business claims.

Existing styling is not yet WCAG 2.2 AA verified. Contrast, touch targets, dark theme and screen-reader behavior require independent checks; token presence alone is not evidence of compliance.