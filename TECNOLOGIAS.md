# Billing Portal — tecnologías y cómo ejecutarlo

Frontend independiente de facturas abiertas. No tiene backend propio: los datos son sintéticos. También se monta dentro de maX Portal como microfrontend.

## Tecnologías

| Capa           | Tecnología                                                           | Versión (package.json) |
| -------------- | -------------------------------------------------------------------- | ---------------------- |
| Lenguaje       | TypeScript                                                           | ~5.6.2                 |
| UI             | React                                                                | 18.3.1                 |
| DOM            | react-dom                                                            | 18.3.1                 |
| Enrutado       | React Router                                                         | ^6.27.0                |
| Estado y datos | Redux Toolkit (RTK Query)                                            | ^2.3.0                 |
| Binding React  | react-redux                                                          | ^9.1.2                 |
| Bundler        | Vite                                                                 | ^5.4.10                |
| JSX            | @vitejs/plugin-react-swc                                             | ^3.5.0                 |
| Pruebas        | Vitest + Testing Library + jsdom                                     | 0.34 / 16 / 25         |
| Estilos        | Tailwind CSS 3, PostCSS, Autoprefixer, y `src/styles/app.css`        | 3.4 / 8                |
| UI compartida  | Headless UI, `clsx`, `src/components/Table`                          | —                      |
| Textos         | Diccionarios `src/locales` (`en` y `es`). El idioma activo es inglés | —                      |
| Paquetes       | npm                                                                  | lockfile incluido      |

No usa Next.js ni un framework de backend. `postcss.config.js` carga Tailwind y Autoprefixer.

### Qué hace cada pieza

- **Vite** sirve la app en el puerto 4174, genera el build y, en desarrollo, responde `/assets/remoteEntry.js` reexportando `src/remote/remoteEntry.ts`.
- **React Router** vive en `src/Routes.tsx`. `/` redirige a `/invoices/open`. Las pantallas están en `src/app/views`.
- **Redux Toolkit / RTK Query** cachea facturas. El endpoint usa `fakeBaseQuery` y llama a `MockBillingApi`.
- **Tailwind** aporta la paleta y las utilidades de maX (`src/styles/tailwind.css`). Open Invoices sigue usando el CSS de `src/styles/app.css` para no mezclar dos sistemas de tabla. `src/components/Table` queda para vistas nuevas.
- **Locales** guardan el copy en inglés y español. `t()` lee inglés hasta que el locale del host elija el idioma.

### Arquitectura

- App sola y, a la vez, microfrontend que maX puede montar.
- Contrato remoto versión `1` en `src/remote/`: `init` y `get("./mount")`. Crea su propio root de React y su propio store, y devuelve `update()` y `unmount()`.
- El límite del API está en `src/api/BillingApi.ts`. Hoy lo implementa `MockBillingApi`.
- El dinero va en unidades menores enteras. Fechas y timestamps van en ISO.

## Cómo ejecutarlo

Node.js LTS y npm. No hace falta base de datos, backend ni Docker.

```sh
npm install
npm run dev
```

Abrir [http://localhost:4174/invoices/open](http://localhost:4174/invoices/open).

| Comando            | Qué hace                        |
| ------------------ | ------------------------------- |
| `npm test`         | Vitest una vez                  |
| `npm run build`    | `tsc -b` y build de Vite        |
| `npm run preview`  | Sirve `dist/` en el puerto 4174 |
| `npm run lint`     | ESLint                          |
| `npm run prettier` | Revisa el formato               |

El query `scenario` cambia el mock: vacío (`empty`), error (`error`) o carga permanente (`loading`).

`VITE_MAX_PORTAL_URL` es opcional. Si no está, el enlace de regreso es `http://localhost:3000/invoices`.

## Integración con maX

Arrancar este repo y maX por separado. maX en `/invoices/open` carga `http://localhost:4174/assets/remoteEntry.js` y monta esta app dentro de la ruta. Esta app sigue disponible sola en el puerto 4174.

## Qué no incluye

Pagos, disputas, notas, descargas, exportaciones, detalle de pedido, analítica, selector de idioma, autenticación ni el API Java real.
