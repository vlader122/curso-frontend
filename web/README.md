# SISBIBLIO web

Portal en React, TypeScript y Vite. Incluye el catálogo público, inicio de sesión y reservas propias.

## Desarrollo local en PowerShell

Usa Node.js 22.22 o posterior y las dependencias de Python indicadas en `api/requirements.txt`. En una terminal, desde la raíz del proyecto, prepara una base de demostración aparte:

```powershell
Set-Location api
# Si aún no existe el entorno virtual:
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt email-validator

$env:SISBIBLIO_DATABASE_URL = 'sqlite:///./sisbiblio-web-demo.db'
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe -m scripts.seed
.\.venv\Scripts\python.exe -m uvicorn src.interfaces.main:app --host 127.0.0.1 --port 8000
```

En esta base de demostración puedes usar la cuenta de lector `alumna@uni.edu` con la contraseña de prueba `secret123`. En una segunda terminal, desde la raíz:

```powershell
Set-Location web
npm.cmd ci
npm.cmd run dev
```

Abre la URL que muestra Vite. El proxy reenvía `/api` a `http://127.0.0.1:8000`. Si FastAPI escucha en otro puerto, define `SISBIBLIO_API_TARGET` antes de iniciar Vite o colócalo en `.env.local`.

## Componentes

`src/components/ui` contiene las primitivas de shadcn/ui adaptadas al portal. El archivo `components.json` configura su destino y las variables de tema viven en `src/index.css`. Con acceso al registro npm y al registro de shadcn se puede ejecutar `npm run ui -- add <componente>` desde `/web`.

## Build y despliegue

```powershell
npm.cmd run build
npm.cmd run preview
```

`preview` permite verificar el build con el mismo proxy de desarrollo. En producción sirve `dist/` con HTTPS y reenvía `/api` al backend desde el mismo origen. Configura el servidor estático para entregar `index.html` en las rutas del portal, con precedencia para el reenvío de `/api`.
