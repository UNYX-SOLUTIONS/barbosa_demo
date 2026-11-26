# Despliegue al VPS — Barbosa Guayaca Demo

> **No ejecutar este despliegue sin autorización explícita.** La guía está preparada,
> pero no se ha desplegado nada.

## 1. Requisitos en el VPS

- Docker y Docker Compose instalados.
- Traefik en ejecución, con red externa, entrypoint HTTPS y resolver TLS.
- DNS de `barbosa.unyxsolutions.com` apuntando al VPS.
- Acceso al repositorio o copia del proyecto.

## 2. Verificar Traefik antes de tocar el compose

```bash
docker network ls
docker ps --format '{{.Names}}\t{{.Image}}' | grep -i traefik
docker inspect <contenedor-traefik> --format '{{json .NetworkSettings.Networks}}'
```

Comprobar en la configuración de Traefik:

- **Red externa real**: se usa en `TRAEFIK_NETWORK`.
- **Entrypoint HTTPS**: normalmente `websecure`.
- **Certresolver**: normalmente `letsencrypt`.

No reutilices valores de otros proyectos sin verificarlos. El compose de Barbosa
publica únicamente el frontend a través de Traefik; el backend y PostgreSQL quedan en
redes internas.

### Caso especial: Traefik con `network_mode: host`

Si el contenedor de Traefik solo muestra la red `host`:

```bash
docker inspect traefik-traefik-1 \
  --format '{{range $name, $_ := .NetworkSettings.Networks}}{{$name}}{{"\n"}}{{end}}'
# host
```

entonces no existe una red Docker compartida con Traefik. En ese caso, crear la red
externa `traefik` solo como red de servicio del contenedor:

```bash
docker network create traefik
```

Traefik, al correr en la red del host, puede alcanzar el contenedor por la IP de esa
red y aplicar los labels normalmente. No es necesario conectar `traefik-traefik-1` a
la red. Mantener:

```dotenv
TRAEFIK_NETWORK=traefik
TRAEFIK_ENTRYPOINT=websecure
TRAEFIK_CERTRESOLVER=letsencrypt
```

## 3. Preparar el entorno en el VPS

```bash
cd /ruta/a/barbosa_demo
cp .env.example .env.production
nano .env.production
```

No reutilizar el `.env.production` del ERP ni credenciales de otros proyectos: crear
valores nuevos para esta demo.

Valores obligatorios:

```dotenv
APP_DOMAIN=barbosa.unyxsolutions.com
POSTGRES_DB=barbosa_demo
POSTGRES_USER=barbosa
POSTGRES_PASSWORD=<password-largo-y-unico>
JWT_SECRET=<secreto-largo-y-aleatorio>
SEED_BARBOSA_PASSWORD=<password-inicial-del-admin>
CORS_ORIGIN=https://barbosa.unyxsolutions.com
TRAEFIK_NETWORK=<red-real-de-traefik>
TRAEFIK_ENTRYPOINT=websecure
TRAEFIK_CERTRESOLVER=letsencrypt
```

Generar secretos:

```bash
openssl rand -hex 32   # POSTGRES_PASSWORD / SEED_BARBOSA_PASSWORD
openssl rand -hex 48   # JWT_SECRET
```

Usar caracteres URL-safe en `POSTGRES_PASSWORD` (el compose construye `DATABASE_URL`).
El valor hexadecimal evita problemas con `@`, `:`, `/` o `#`.

No subir `.env.production` a Git.

## 4. Validar la configuración

```bash
docker compose --env-file .env.production config > /dev/null
```

Esto valida variables, redes y labels. Si la red de Traefik no existe o el nombre es
incorrecto, el comando fallará aquí y no se tocará ningún contenedor.

## 5. Construir y levantar

```bash
docker compose --env-file .env.production up -d --build
```

El arranque realiza:

1. Creación/arranque de PostgreSQL.
2. Espera del healthcheck de la base.
3. `prisma migrate deploy` (idempotente).
4. `prisma db seed` (upserts idempotentes; crea usuarios y secuencia `compra`).
5. Arranque del backend.
6. Arranque del frontend detrás de Traefik.

## 6. Verificación posterior

```bash
docker compose --env-file .env.production ps
docker compose --env-file .env.production logs -f barbosa_demo_backend
```

Comprobar:

- `barbosa_demo` está `healthy`.
- `barbosa_demo_backend` está `healthy`.
- `barbosa_demo_db` está `healthy`.
- `https://barbosa.unyxsolutions.com` carga el login de Barbosa.
- El certificado TLS es válido.
- Login con `admin@barbosaguayaca.com`.
- Crear, editar y eliminar una compra.
- Recargar `/compras` y `/dashboard` (fallback SPA).
- Descargar el Excel.
- Reiniciar el contenedor y verificar que los datos persisten:

```bash
docker compose --env-file .env.production restart barbosa_demo barbosa_demo_backend
```

## 7. Persistencia y respaldo

- Volumen: `barbosa_demo_postgres_data`.
- Respaldo:

```bash
docker exec barbosa_demo_db pg_dump -U barbosa barbosa_demo > barbosa_demo_$(date +%F).sql
```

- Restauración (con el stack detenido y base recreada):

```bash
cat barbosa_demo_2026-11-20.sql | docker exec -i barbosa_demo_db psql -U barbosa -d barbosa_demo
```

## 8. Actualización

```bash
git pull --ff-only
docker compose --env-file .env.production up -d --build
```

Las migraciones se aplican solas al reiniciar el backend. El seed es idempotente.

## 9. Rollback

```bash
git checkout <commit-anterior>
docker compose --env-file .env.production up -d --build
```

Si una migración es incompatible, restaurar el respaldo de PostgreSQL antes de volver
a arrancar. Probar primero en un entorno local.

## 10. Reglas de seguridad

- No publicar puertos de PostgreSQL ni del backend.
- No reutilizar la base de datos del ERP.
- No exponer `JWT_SECRET`, `POSTGRES_PASSWORD` ni `SEED_*` en el frontend.
- Cambiar la contraseña inicial de `admin@barbosaguayaca.com`: actualizar
  `SEED_BARBOSA_PASSWORD` y reiniciar `barbosa_demo_backend` (el seed actualiza el
  hash del usuario Barbosa).
- Mantener `CORS_ORIGIN` limitado al dominio de Barbosa.
- No desplegar sin aprobación.
