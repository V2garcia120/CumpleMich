# CumpleMich

Página animada de cumpleaños para Michelle, construida con Vite + React.

## Desarrollo

```bash
npm install
npm run dev
```

## Producción

```bash
npm run build
```

## Deploy en Vercel

El proyecto ya incluye `vercel.json` con:

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

Opciones de deploy:

### 1) Desde GitHub (recomendado)

1. Sube este proyecto a un repositorio en GitHub.
2. En Vercel, pulsa **Add New Project** e importa el repositorio.
3. Vercel detectará la configuración y hará deploy automático.

### 2) Desde CLI

```bash
npm i -g vercel
vercel
```

Para producción:

```bash
vercel --prod
```
