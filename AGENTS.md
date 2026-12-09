# Workspace Rules — Portfolio

## Adding New Projects
Whenever the user asks to add a new project to the portfolio:

1. **Newest-First Ordering (`src/data/portfolio-catalog.ts`):**
   - **Always prepend** the new `ProjectSpec` entry at **index `0`** of the `PROJECTS` array in `src/data/portfolio-catalog.ts` (never append at the end; `src/config/projects.ts` re-exports from there).
   - Assign an `aisleId` (`aisle-1` or `aisle-2`), a short `shelfLabel`, and a sequential `sku`.
   - Because Classic View `ProjectShowcase`, `src/features/hero/CodeCard.tsx`, and the 3D Concept Store all read `PROJECTS` in array order, prepending at index `0` automatically:
     - Places the latest project first in the **Selected work** grid and highlights it in the 3D Store.
     - Connects the **Latest live app** badge on the Hero `about.ts` card to the new project.

2. **Card Preview Styling (`src/features/project-sandboxes/ProjectShowcase.tsx`):**
   - Always add a matching entry for the new project's `id` in the `PREVIEW` map with a distinct Tailwind gradient and `lucide-react` icon.

3. **Verification & Git:**
   - Run `npm run typecheck` and `npm run build` before committing.
   - Always commit and push to the `master` branch.
