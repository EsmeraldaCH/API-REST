# FYTTSA - API Firebird (solo lectura)

## Requisitos
- Node.js 14+ (preferible 16+)
- Base Firebird disponible y accesible (host/port/database)
- (Opcional) DBeaver / Beekeeper para explorar la DB

## Instalación
1. Copiar `.env.example` a `.env` y ajustar los valores:
   - FB_HOST, FB_PORT, FB_DB, FB_USER, FB_PASSWORD, PORT

2. Instalar dependencias:
   ```bash
   cd backend
   npm install
   ```

## Ejecutar (desarrollo)
```bash
npm run dev   # requiere nodemon (instalado en devDependencies)
# o
npm start
```

La API quedará en: http://localhost:4000  
Swagger UI: http://localhost:4000/docs

## Endpoints
- GET /v1/public/articulos?q=&limit=&offset=
- GET /v1/public/articulos/:id
- GET /v1/public/articulos/:id/claves?q=
- GET /v1/public/claves/:clave

## Ejemplos
Listar artículos (primeros 20):
```
curl "http://localhost:4000/v1/public/articulos?limit=20"
```

Obtener artículo por id:
```
curl "http://localhost:4000/v1/public/articulos/123"
```

Obtener claves del artículo:
```
curl "http://localhost:4000/v1/public/articulos/123/claves"
```

Buscar por clave:
```
curl "http://localhost:4000/v1/public/claves/ABC123"
```

## Notas
- Solo lectura. No hay autenticación.
- Si su Firebird no soporta `ROWS m TO n`, ajustar las consultas a `SELECT FIRST <limit> SKIP <offset>` y usar parámetros validados.
- Para explorar la base localmente recomendamos DBeaver o Beekeeper.
