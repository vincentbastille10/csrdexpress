# Pre-flight report

- **Module system** : CommonJS
- **Router** : App Router
- **Langage** : TypeScript
- **Tailwind** : non (CSS pur — autoprefixer Next intégré)

## Erreurs potentielles trouvées
- aucune

## Corrections appliquées
- ✓ Supprimé config parasite parente postcss.config.mjs (empoisonnait tous les projets)
- ✓ Supprimé config parasite parente tailwind.config.ts (empoisonnait tous les projets)
- ✓ Supprimé config parasite parente tailwind.config.js (empoisonnait tous les projets)
- ✓ JSON-LD inline retiré de app/page.tsx (évite 'Unexpected token')

## Statut
✅ PRE-FLIGHT OK — prêt pour le build
