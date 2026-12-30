# React + Vite

## Analytics demo

Run `npm install` and `npm run dev`, then open `/analytics-demo`. The figures are example data, not store analytics. The component is in `src/components/ui/analytics-bento.tsx`; its props supply all chart data, and it needs no provider or image assets. The demo uses local React state for its controls.

The project uses Vite, Tailwind CSS, and TypeScript for this component. Shared UI components live in `src/components/ui` so they have a predictable location for reuse and shadcn tooling. The analytics theme is in `src/analytics.css`; existing storefront styles remain in `src/index.css` and `src/styles`.

The shadcn CLI is not initialized. If additional shadcn components are needed, run `npx shadcn@latest init` from `frontend` and select the existing Vite project, `src/analytics.css` for styles, and `src/components/ui` for UI components. Configure the `@` alias in Vite and TypeScript if selected by the CLI. No shadcn component library is required by this demo.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
