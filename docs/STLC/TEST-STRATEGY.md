# STLC — Test Strategy

## Levels
- Unit: isolated components and pure helpers.
- Integration: navigation, filtering and page composition.
- Responsive: 360px, 390px, 768px and 1440px viewports.
- Accessibility: keyboard-only navigation, visible focus, semantic landmarks, labels, contrast and reduced motion.
- Regression: rerun full suite and production build after fixes.

## Test design
Cover positive, negative, boundary and repeated interactions. Verify mobile menu open/close, active navigation, portfolio filter categories and empty states, contact target, image loading behavior and horizontal overflow.

## Exit criteria
Production build succeeds; automated tests pass; no open critical/high defects; manual visual review completed at target breakpoints; preview reviewed and approved.