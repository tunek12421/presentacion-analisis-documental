# 🚀 Guía de Deploy - Presentación 3D

## Opción 1: Vercel (Recomendado - Más Rápido)

### Método A: Arrastra y Suelta
1. **Genera el build:**
   ```bash
   npm run build
   ```

2. **Sube a Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Inicia sesión con GitHub/Google
   - Arrastra la carpeta `dist/` a la pantalla
   - ¡Listo! Tendrás un link en 30 segundos

### Método B: CLI de Vercel
```bash
npm install -g vercel
vercel login
npm run build
vercel --prod
```

---

## Opción 2: Netlify

### Deploy Manual:
1. **Genera el build:**
   ```bash
   npm run build
   ```

2. **Sube a Netlify:**
   - Ve a [netlify.com/drop](https://app.netlify.com/drop)
   - Arrastra la carpeta `dist/`
   - Obtendrás un link instantáneo

### Deploy desde GitHub:
1. Sube tu código a GitHub
2. Conecta el repositorio en Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`

---

## ⚠️ Checklist Pre-Deploy

- [ ] Probaste `npm run build` sin errores
- [ ] Verificaste `npm run preview` localmente
- [ ] Los textos 3D se ven correctamente
- [ ] El scroll funciona suavemente
- [ ] Las geometrías cargan sin problemas

---

## 🎯 Para la Presentación del Lunes

### Plan A: Online (Deploy)
1. Abre el link de Vercel/Netlify en **modo incógnito** (Ctrl+Shift+N)
2. Presiona **F11** para pantalla completa
3. Activa **"No molestar"** en tu OS

### Plan B: Localhost (Respaldo)
Si falla el internet:
```bash
npm run dev
```
Abre: `http://localhost:5173`

---

## 📱 Tips para el Día de la Presentación

1. **Guarda el link en múltiples lugares:**
   - Nota en el celular
   - Email a ti mismo
   - Screenshot del QR de Vercel

2. **Navegación:**
   - TÚ controlas el scroll (no dejes que otros manejen)
   - Scroll lento y constante
   - Espera a que tus compañeros hablen antes de cambiar

3. **Configuración del navegador:**
   - Chrome/Edge en modo incógnito
   - Sin extensiones activas
   - Hardware acceleration activada

4. **Backup físico:**
   - Laptop con batería cargada
   - Servidor local listo (`npm run dev`)
   - HDMI/adaptadores verificados

---

## 🔧 Comandos Útiles

```bash
# Desarrollo local
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview

# Ver el tamaño del bundle
npm run build -- --mode production
```

---

## ✨ Frase para Impresionar al Docente

*"En lugar de PowerPoint, implementé una **web app 3D interactiva** con **React Three Fiber**, utilizando **WebGL** para renderizado acelerado por GPU, **ScrollControls** para navegación fluida, y materiales con emisión de luz para lograr la estética neón. Todo optimizado para funcionar en hardware básico."*

---

**¡Mucha suerte el lunes! 🔥**
