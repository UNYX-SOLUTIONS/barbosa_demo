# Barbosa Guayaca — Transformación Digital y Compras

Aplicación independiente construida a partir del workspace de UNYX ERP. Incluye:

- **Landing comercial interactiva** (`/`) — pública, sin login.
- **Presentación completa de 28 diapositivas** (`/propuesta-comercial`) — para exposiciones en vivo.
- **Demo operativa protegida**: **Dashboard** (`/dashboard`) y **Compras** (`/compras`).

Arquitectura de esta demo:

```text
Navegador (React 19 + Vite + Tailwind)
        │  /api
        ▼
Nginx (contenedor barbosa_demo)
        │  proxy interno
        ▼
Backend Express 5 + Prisma (barbosa_demo_backend)
        │
        ▼
PostgreSQL 16 (barbosa_demo_db)
```

No se utiliza Firebase. El backend copiado del ERP se reutiliza con una **base de datos
nueva y exclusiva** (`barbosa_demo`); no se leen ni migran datos del ERP original.

## Presentación comercial

La landing comercial está en `/` y no requiere autenticación. Es una página de scroll
con navegación sticky, hero, soluciones, demos interactivas, comparador, calculadora de
inversión y condiciones comerciales.

La presentación completa de 28 diapositivas se conserva en `/propuesta-comercial`, con
navegación por teclado/touch, índice, pantalla completa e impresión/PDF de una diapositiva
por página.

IA + Kommo CRM ofrece tres volúmenes de conversaciones centralizados en la configuración:
Esencial (1.500), Restaurante (4.000, recomendado) y Alto volumen (8.000). El límite se
mide en conversaciones atendidas por IA, no en mensajes individuales.

- Configuración editable: `apps/frontend/src/modules/commercial-proposal/config/barbosaCommercialProposal.json`
- Landing: `apps/frontend/src/modules/commercial-proposal/pages/CommercialLandingPage.tsx`
- Presentación: `apps/frontend/src/modules/commercial-proposal/pages/CommercialPresentationPage.tsx`
- Salida PDF: abrir `/propuesta-comercial` y usar **Guardar como PDF**.
- El acceso operativo sigue en `/login`; `/dashboard` y `/compras` mantienen su protección.
## Requisitos

- Node.js 22 o superior
- pnpm 10
- Docker y Docker Compose (para PostgreSQL o para el stack completo)

## Instalación local

1. Crear el archivo de entorno:

   ```bash
   cp .env.example .env
   ```

   Completa `POSTGRES_PASSWORD`, `JWT_SECRET`, `SEED_BARBOSA_PASSWORD` y, si aplica,
   `TRAEFIK_NETWORK`.

2. Instalar dependencias y compilar paquetes compartidos:

   ```bash
   pnpm install
   pnpm --filter @unyx/shared-schemas --filter @unyx/shared-types build
   pnpm --filter @unyx/backend prisma:generate
   ```

3. Levantar PostgreSQL (solo la base) con el override local:

   ```bash
   docker compose -f docker-compose.yml -f docker-compose.local.yml up -d barbosa_demo_db
   ```

   El override publica PostgreSQL únicamente en `127.0.0.1:5432` para poder ejecutar
   migraciones y el backend desde el host. Si Docker exige la red externa de Traefik,
   créala una vez:

   ```bash
   docker network create traefik
   ```

4. Aplicar migraciones y seed (usa la contraseña definida en `.env`):

   ```bash
   $env:DATABASE_URL="postgresql://barbosa:TU_POSTGRES_PASSWORD@localhost:5432/barbosa_demo"
   pnpm --filter @unyx/backend prisma:deploy
   pnpm --filter @unyx/backend prisma:seed
   ```

5. Ejecutar frontend y backend en desarrollo:

   ```bash
   pnpm dev:backend   # http://localhost:3000
   pnpm dev:frontend  # http://localhost:5173 (proxy /api → 3000)
   ```

   > El archivo `apps/backend/.env` debe apuntar a la base local. Puedes ajustarlo a
   > partir de `apps/backend/.env.example`.

6. Iniciar sesión:

   - Usuario: `admin@barbosaguayaca.com`
   - Contraseña inicial: valor de `SEED_BARBOSA_PASSWORD` (por defecto `Barbosa123!`
     si no se define).

   Cambia esta contraseña antes de cualquier uso real: actualiza
   `SEED_BARBOSA_PASSWORD` y reinicia `barbosa_demo_backend`. El seed actualiza el
   hash del usuario Barbosa en cada arranque.

## Stack completo con Docker

```bash
docker compose up -d --build
```

Servicios:

| Servicio | Contenedor | Acceso |
|---|---|---|
| Frontend/Nginx | `barbosa_demo` | Solo a través de Traefik (`barbosa.unyxsolutions.com`) |
| Backend | `barbosa_demo_backend` | Red interna `barbosa_demo_front` |
| PostgreSQL | `barbosa_demo_db` | Red interna `barbosa_demo_back` |

El backend aplica migraciones y ejecuta el seed idempotente al iniciar. No se publican
puertos al host en el compose de producción.

### Ver la demo en el equipo local

El compose principal no publica puertos (para producción). Para probar en local:

```bash
docker compose -f docker-compose.yml -f docker-compose.local.yml up -d --build
```

Abrir `http://localhost:8080`. El override `docker-compose.local.yml` solo publica el
puerto en `127.0.0.1`; no debe usarse en el VPS.

## Modelo de datos

Tabla `Compra`:

| Campo | Tipo | Notas |
|---|---|---|
| `codigo` | texto único | `COMP-00001`; generado por secuencia PostgreSQL |
| `fecha` | timestamp | Fecha de la compra |
| `origen` | texto | `manual` o `whatsapp` |
| `responsable` | texto opcional | Usuario que registra (manual) |
| `proveedor` | texto opcional | No se inventa si falta |
| `estado` | texto | Por defecto `registrada` |
| `whatsappMessageId` | texto único opcional | Idempotencia para n8n |
| `createdAt` / `updatedAt` | timestamp | Generados por el servidor |
| `deletedAt` | timestamp | Borrado lógico |

Tabla `CompraProducto`:

| Campo | Tipo | Notas |
|---|---|---|
| `nombre` | texto | Obligatorio |
| `cantidad` | decimal | Debe ser mayor que 0 |
| `unidad` | texto | Por defecto `unidad` |
| `precioUnitario` | decimal opcional | Si falta, queda vacío (no se inventa) |
| `orden` | entero | Orden de captura |

La secuencia `Sequence(key = "compra")` garantiza códigos únicos sin contadores locales.
Si n8n envía un `codigo`, se respeta y se valida su unicidad.

## API de compras

Todas las rutas requieren JWT (`Authorization: Bearer <token>`).

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/compras` | Lista con filtros (`search`, `desde`, `hasta`, `proveedor`, `origen`, `estado`) |
| `GET` | `/api/compras/estadisticas` | Totales del dashboard |
| `GET` | `/api/compras/:id` | Detalle por `id` o `codigo` |
| `POST` | `/api/compras` | Crear compra |
| `PUT` | `/api/compras/:id` | Editar compra |
| `DELETE` | `/api/compras/:id` | Borrado lógico |

### Integración con n8n

n8n no se modifica desde este proyecto y el frontend no expone webhooks. El workflow
`BARBOSA_COMPRAS` debe autenticarse contra el backend y crear la compra por API:

```http
POST /api/compras
Content-Type: application/json
Authorization: Bearer <token>

{
  "fecha": "2026-11-18",
  "origen": "whatsapp",
  "responsable": "n8n",
  "proveedor": null,
  "estado": "registrada",
  "whatsappMessageId": "wamid.XXXX",
  "productos": [
    { "nombre": "Atún", "cantidad": 3, "unidad": "unidad", "precioUnitario": null },
    { "nombre": "Leche", "cantidad": 2, "unidad": "litro", "precioUnitario": null }
  ]
}
```

`whatsappMessageId` es idempotente: si el workflow reintenta el mismo mensaje, el
backend devuelve la compra existente en lugar de duplicarla. El frontend refresca el
listado automáticamente cada 15 segundos.

## Exportación Excel

El botón **Exportar Excel** genera `Barbosa_Compras_YYYY-MM-DD.xlsx` en el navegador
con ExcelJS:

- Una fila por producto.
- Código de compra repetido en cada fila.
- Respeta los filtros activos.
- Fechas `DD/MM/YYYY`, precios y subtotales con formato monetario.
- Precios faltantes quedan vacíos.
- Autofiltro, encabezado fijo y anchos ajustados.

## Comandos de verificación

```bash
pnpm --filter @unyx/frontend type-check
pnpm --filter @unyx/frontend lint
pnpm --filter @unyx/frontend test
pnpm --filter @unyx/frontend build

pnpm --filter @unyx/backend type-check
pnpm --filter @unyx/backend test
```

## Documentación adicional

- [Guía de despliegue al VPS](DEPLOY.md)
- [Resumen de archivos creados y modificados](CAMBIOS.md)
- `README_ERP.md`: documentación original del workspace UNYX (conservada)
- `docker-compose.erp.yml`: compose original del ERP (conservado, no se usa en esta demo)

## Alcance y restricciones

- Solo se modifica este directorio (`barbosa_demo`).
- No se modifica `unyx_erp` ni `integracion_IA`.
- No se reutiliza la base de datos del ERP.
- No se exponen secretos en el frontend.
- No se despliega sin autorización explícita.
