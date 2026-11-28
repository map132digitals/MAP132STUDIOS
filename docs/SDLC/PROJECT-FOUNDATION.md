# SDLC — Project Foundation

## Objective
Build an original premium portfolio website for MAP132 STUDIOS, combining cinematic storytelling, editorial composition and modern usability under an Obsidian Gold identity.

## Scope
Responsive Hero, Point of View, Work, Services, Studio, Contact and Footer sections. Each major section is an independent React module. Baseline interactions include mobile navigation and portfolio filtering.

## Architecture
React + Vite. Section components live under src/modules/<module>. Global tokens and layout styles live in src/styles.css initially; extract shared tokens/components as the system grows. Keep module boundaries clear and avoid unnecessary dependencies.

## Lifecycle
1. Discover and baseline requirements.
2. Design system and responsive prototype.
3. Implement isolated modules.
4. Verify unit, integration, responsive and accessibility behavior.
5. Fix root causes and run regression.
6. Share isolated preview for owner approval.
7. Deploy only after explicit approval.

## Non-functional targets
Mobile-first; semantic HTML; keyboard support and visible focus; reduced-motion support. Target Core Web Vitals at the 75th percentile: LCP <= 2.5s, INP <= 200ms, CLS <= 0.1. Avoid paid runtime services.