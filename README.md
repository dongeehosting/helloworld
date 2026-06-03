# Dongee Hola Mundo — Node.js + Express

Aplicación mínima de Node.js + Express. Sin build, sin compilación, sin Vite. Editas, subes, funciona.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)

## ¿Qué incluye?

- **`app.js`** — Servidor Express
- **`/api/saludo`** — Endpoint de ejemplo que responde JSON
- **`/api/health`** — Health check
- **Frontend** — HTML + CSS + JS vanilla con botón para probar la API

## Estructura

```
├── app.js
├── public/
│   ├── index.html
│   ├── css/style.css
│   └── js/app.js
└── package.json
```

## Desarrollo local

```bash
git clone https://github.com/dongeehosting/helloworld.git
cd helloworld
npm install
npm run dev
```

## ¿Por qué Express y no solo HTML?

Si tu app es solo frontend estático, puedes servir los archivos con cualquier servidor web. Express es necesario cuando quieres:

- Endpoints de API (como `/api/saludo`)
- Autenticación server-side
- Conexión a base de datos
- Server-side rendering
- Websockets
- Cualquier lógica de backend

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor con auto-restart (`--watch`) |
| `npm start` | Servidor en modo producción |

## Licencia

MIT — [Dongee](https://www.dongee.com)