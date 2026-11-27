# Resumen de archivos creados y modificados

> Nota de alcance: la arquitectura solicitada inicialmente con Firebase fue reemplazada
> por indicación del cliente por **backend interno + PostgreSQL**. No se creó ningún
> archivo de Firebase ni se modificó el proyecto `unyx_erp`.

## Backend

### Creados

| Archivo | Propósito |
|---|---|
| `apps/backend/src/modules/compras/compras.validation.ts` | Esquemas Zod de creación, edición y consulta |
| `apps/backend/src/modules/compras/compras.service.ts` | CRUD, secuencia `COMP-00001`, estadísticas, idempotencia WhatsApp |
| `apps/backend/src/modules/compras/compras.controller.ts` | Handlers HTTP |
| `apps/backend/src/modules/compras/compras.routes.ts` | Rutas protegidas por JWT |
| `apps/backend/prisma/migrations/20261120120000_compras/migration.sql` | Tablas `Compra` y `CompraProducto` |
| `apps/backend/tests/compras.validation.test.ts` | Pruebas de validación |
| `apps/backend/tests/compras.service.test.ts` | Pruebas de servicio, secuencia, idempotencia y borrado lógico |

### Modificados

| Archivo | Cambio |
|---|---|
| `apps/backend/prisma/schema.prisma` | Modelos `Compra`, `CompraProducto` y relación con `User` |
| `apps/backend/prisma/seed.ts` | Usuario `admin@barbosaguayaca.com` y secuencia `compra` |
| `apps/backend/src/app.ts` | Montaje de `/api/compras` |
| `apps/backend/Dockerfile` | Copia de paquetes workspace necesarios para instalar |
| `apps/backend/.env.example` | Variables de la demo y base `barbosa_demo` |

## Frontend

### Creados

| Archivo | Propósito |
|---|---|
| `apps/frontend/src/modules/compras/types.ts` | Tipos de compras, productos, filtros y estadísticas |
| `apps/frontend/src/modules/compras/services/comprasService.ts` | Cliente CRUD, estadísticas y `subscribeCompras` (polling) |
| `apps/frontend/src/modules/compras/hooks/useCompras.ts` | Carga, actualización periódica y refresco manual |
| `apps/frontend/src/modules/compras/pages/ComprasDashboardPage.tsx` | Dashboard de 4 tarjetas y últimas compras |
| `apps/frontend/src/modules/compras/pages/ComprasPage.tsx` | Tabla, filtros, CRUD, exportación y confirmaciones |
| `apps/frontend/src/modules/compras/components/CompraForm.tsx` | Formulario con múltiples productos |
| `apps/frontend/src/modules/compras/components/CompraDetailModal.tsx` | Detalle de compra |
| `apps/frontend/src/modules/compras/components/CompraFilters.tsx` | Filtros por producto, fecha, proveedor y origen |
| `apps/frontend/src/modules/compras/components/CompraBadges.tsx` | Badges de estado y origen |
| `apps/frontend/src/modules/compras/utils/comprasUtils.ts` | Fechas, moneda, totales y errores de API |
| `apps/frontend/src/modules/compras/utils/comprasFilters.ts` | Filtrado en memoria y filtros activos |
| `apps/frontend/src/modules/compras/utils/exportComprasExcel.ts` | Exportación ExcelJS, filas y formato |
| `apps/frontend/src/modules/compras/utils/compras.test.ts` | Pruebas de filtros, filas Excel y nombre de archivo |
| `apps/frontend/src/components/common/SelectField.tsx` | Select reutilizable con el estilo del ERP |
| `apps/frontend/public/barbosa.svg` | Favicon/monograma de Barbosa |

### Modificados

| Archivo | Cambio |
|---|---|
| `apps/frontend/src/app/router.tsx` | Solo `/login`, `/dashboard`, `/compras` y 404 |
| `apps/frontend/src/app/navigation.ts` | Menú limitado a Dashboard y Compras |
| `apps/frontend/src/components/layout/Sidebar.tsx` | Marca Barbosa; sin Configuración/Soporte |
| `apps/frontend/src/components/layout/UserMenu.tsx` | Sin enlace a configuración; tema y logout |
| `apps/frontend/src/components/layout/WelcomeUser.tsx` | Nombre real del usuario y resumen de compras |
| `apps/frontend/src/layouts/MainLayout.tsx` | Footer Barbosa / UNYX |
| `apps/frontend/src/modules/autenticacion/pages/LoginPage.tsx` | Login Barbosa con backend JWT |
| `apps/frontend/src/contexts/AuthContext.tsx` | Token `barbosa_token` |
| `apps/frontend/src/config/api.ts` | Token `barbosa_token` en interceptor |
| `apps/frontend/src/config/env.ts` | Nombre de app Barbosa |
| `apps/frontend/src/modules/errors/pages/NotFoundPage.tsx` | 404 con marca Barbosa |
| `apps/frontend/src/components/common/index.ts` | Exportación de `SelectField` |
| `apps/frontend/index.html` | Título, descripción y favicon |
| `apps/frontend/vite.config.ts` | Chunk diferido de ExcelJS |
| `apps/frontend/package.json` | Dependencia `exceljs` |
| `apps/frontend/Dockerfile` | Args de build y paquetes workspace |
| `apps/frontend/nginx.conf` | Proxy `/api` al backend interno de Barbosa |
| `apps/frontend/.env.example` | Variables de la demo |

## Presentación comercial (nueva)

| Archivo | Propósito |
|---|---|
| `apps/frontend/src/modules/commercial-proposal/config/barbosaCommercialProposal.json` | Textos, precios, propuestas, comparador, condiciones y calculadora centralizados |
| `apps/frontend/src/modules/commercial-proposal/pages/CommercialPresentationPage.tsx` | Navegación de 28 diapositivas, teclado, touch, índice, fullscreen e impresión |
| `apps/frontend/src/modules/commercial-proposal/components/` | Slides, simuladores, comparador, calculadora, dashboard y diagramas |
| `apps/frontend/src/modules/commercial-proposal/commercial-proposal.css` | Estilos de presentación y reglas de impresión/PDF |
| `apps/frontend/src/modules/commercial-proposal/utils/calculator.ts` | Fórmulas comerciales y formato de moneda |
| `apps/frontend/src/modules/commercial-proposal/utils/calculator.test.ts` | Pruebas de cálculos y ahorro integral |
| `apps/frontend/src/app/router.tsx` | `/` y `/propuesta-comercial` públicas; dashboard/compras protegidos |

La presentación no requiere login. El demo de compras continúa protegido en `/login`,
`/dashboard` y `/compras`.
### Landing comercial

| Archivo | Propósito |
|---|---|
| `apps/frontend/src/modules/commercial-proposal/pages/CommercialLandingPage.tsx` | Landing pública de scroll con header sticky, CTAs y secciones |
| `apps/frontend/src/modules/commercial-proposal/components/landing/LandingSections.tsx` | Hero, soluciones, POS, compras IA, inventario y pricing |
| `apps/frontend/src/modules/commercial-proposal/components/landing/LandingClosing.tsx` | CRM, solución integral, comparador, calculadora, condiciones y cierre |
| `apps/frontend/src/modules/commercial-proposal/components/landing/Reveal.tsx` | Animaciones de aparición y activación de demos en viewport |
| `apps/frontend/src/modules/commercial-proposal/commercial-proposal.css` | Estilos de landing, presentación e impresión |
| `apps/frontend/src/app/router.tsx` | `/` landing pública; `/propuesta-comercial` presentación; demo protegido |

La presentación de 28 diapositivas se mantiene como modo exposición. El demo operativo
continúa en `/login`, `/dashboard` y `/compras`.
## Workspace, Docker y documentación

| Archivo | Cambio |
|---|---|
| `packages/shared-schemas/src/index.ts` | Esquemas/tipos de compras compartidos |
| `pnpm-lock.yaml` | Dependencias de ExcelJS |
| `docker-compose.yml` | Nuevo compose Barbosa (frontend + backend + PostgreSQL + Traefik) |
| `docker-compose.local.yml` | Override local para publicar `127.0.0.1:8080` |
| `docker-compose.erp.yml` | Copia preservada del compose original del ERP |
| `.env.example` | Variables de la demo, Postgres, JWT y Traefik |
| `README.md` | Instalación, arquitectura, API, n8n y verificación |
| `DEPLOY.md` | Guía de despliegue al VPS |
| `README_ERP.md` | README original del ERP, preservado |
| `CAMBIOS.md` | Este resumen |

## Archivos preservados sin eliminar

- Todos los módulos frontend originales (`proformas`, `clientes`, `productos`,
  `mantenimientos`, `configuracion`, `dashboard` antiguo).
- Todos los módulos backend originales.
- Componentes compartidos del ERP.
- `README_ERP.md` y `docker-compose.erp.yml`.
