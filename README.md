# Comunicador CAA · Demo Institucional (Enfoque acerCAAr)

Aplicación web interactiva de Comunicación Aumentativa y Alternativa (CAA) optimizada para tablets en colegios (PIE) y centros terapéuticos, con soporte de vocabulario núcleo fijo + rutinas periféricas, voz en español (`es-CL` cuando está disponible en el dispositivo), grabación de audio con micrófono y controles de privacidad alineados con la Ley N° 21.719 de Chile.

> **Nota de demostración:** Este paquete está configurado para fines de presentación institucional con perfiles ficticios y seudonimizados (`EST-01`, `EST-02`, `EST-03`). No incluya datos reales de estudiantes, fotografías personales ni credenciales en el repositorio.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub y sube los archivos de esta carpeta.
2. En **Settings > Pages**, selecciona **GitHub Actions** como fuente (*Source*).
3. Agrega el workflow de despliegue para Vite o compila con `npm run build` y publica la carpeta `dist/`.

## Publicar en Vercel
1. Sube este proyecto a un repositorio de GitHub (público o privado).
2. En Vercel, haz clic en **Add New > Project**, importa el repositorio y confirma:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Vercel generará automáticamente el enlace `https://tu-proyecto.vercel.app` con `HTTPS` habilitado.

## Uso local
```bash
npm install
npm run dev
```
