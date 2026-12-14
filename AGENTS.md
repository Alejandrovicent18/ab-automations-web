AGENTS.md — ab-automations-web

Web de AB Automations (abautomationsbusiness.com). Este archivo es público: no añadas aquí secretos ni detalles de infraestructura.

Proyecto

• Landing en HTML puro (sin framework ni build). Los archivos estáticos viven en public/ (index.html, sitemap.xml, robots.txt, og-image, páginas del blog).
• En la raíz: wrangler.json y src/worker.js. Es un Worker de Cloudflare (no Pages).
• El Worker recibe el formulario en /api/auditoria y lo reenvía a un webhook usando secretos de Cloudflare (env.*).
• Cada push a main despliega automáticamente con npx wrangler deploy.
• Portal de clientes en `/portal/`, con endpoints en el Worker y base de datos D1 (binding en `wrangler.json`). Las métricas se protegen con token: nunca lo imprimas ni lo hardcodees. No ejecutes comandos contra D1 remota (`wrangler d1 ... --remote`) sin preguntarme.

Reglas de seguridad (obligatorias)

• NUNCA hagas push a main ni force push. Trabaja siempre en una rama (fix/... o feat/...) y yo hago el merge.
• NUNCA leas, imprimas, loguees ni hardcodees secretos, tokens ni archivos .env. En el código solo se referencian como env.NOMBRE.
• Trabaja solo dentro de esta carpeta. No toques nada fuera del repo (home, ~/.ssh, Docker, n8n, Qdrant, configuración del servidor).
• No uses sudo ni docker. No ejecutes npx wrangler deploy real.
• No añadas dependencias, scripts ni fuentes externas (CDN) sin preguntarme antes.
• Antes de ejecutar un comando destructivo (rm -rf, git reset --hard, etc.), pregúntame.

Cómo verificar

• Validar sin desplegar: npx wrangler deploy --dry-run.
• Revisa que el HTML siga siendo válido y que los enlaces internos no se rompan.
• Si añades o quitas una página pública, actualiza public/sitemap.xml.

Estilo y contenido de la web

• Paleta "B": carbón y bronce con banda grafito. Bronce oscuro #9A6428 para texto y botones, bronce claro #C58C54 para detalles y fondos oscuros, crema en una o dos secciones. Texto de cuerpo en peso 400.
• Web ligera: el contenido secundario va en paneles laterales, no en secciones largas.
• Textos legales sin nombrar un país específico (atendemos clientes en el extranjero).
• No mencionar Make ni Tally en la página.
• Mantén canonical, Open Graph y lang en cada página pública nueva.

Cómo trabajar y reportar

• Cambios pequeños y commits claros en español.
• Si un error persiste tras 2 intentos, detente y repórtalo en vez de seguir probando.
• Al terminar, entrega un resumen de máximo 10 líneas: qué cambiaste, archivos tocados, cómo lo verificaste y qué queda pendiente. No pegues archivos completos.
