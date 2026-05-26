# Sistema de Visión Artificial Modular
**TensorFlow.js · ES6 Modules · Login Multinivel**

---

## Estructura del Proyecto

```
vision-modular/
├── index.html          ← Entrada principal (usa <script type="module">)
├── css/
│   └── styles.css      ← Estilos completos
├── js/
│   ├── app.js          ← Coordinador principal (ES6 module)
│   ├── auth.js         ← Autenticación doble nivel
│   ├── model.js        ← Carga y predicción TensorFlow.js
│   ├── webcam.js       ← Gestión de cámara
│   ├── ui.js           ← Manipulación del DOM
│   └── voice.js        ← Web Speech API (solo admin)
└── model/
    ├── model.json       ← (exportar desde Teachable Machine)
    ├── group1-shard1of1.bin
    └── metadata.json
```

---

## Requisitos: Solo necesitas Live Server

Este proyecto usa ES6 modules nativos del navegador.
**NO necesitas instalar npm, node ni nada más.**

### Opción A — VS Code + Live Server (recomendado, 0 instalaciones)
1. Abre VS Code
2. Instala la extensión **Live Server** (buscar en extensiones)
3. Clic derecho en `index.html` → **Open with Live Server**
4. Se abre en `http://127.0.0.1:5500`

### Opción B — Python (si ya lo tienes)
```bash
cd vision-modular
python -m http.server 8080
# Abre: http://localhost:8080
```

### Opción C — Node.js (si ya lo tienes)
```bash
cd vision-modular
npx serve .
```

> ⚠️ **NO abras index.html con doble clic.** Los ES6 modules no funcionan
> con protocolo `file://`. Siempre usa un servidor HTTP local.

---

## Colocar el modelo

1. Entra a [teachablemachine.withgoogle.com](https://teachablemachine.withgoogle.com)
2. Crea un **Proyecto de Imagen Estándar**
3. Define 3 clases (ej: Objeto A, Objeto B, Fondo/Vacío) con 100+ muestras cada una
4. Entrena → **Exportar modelo** → **TensorFlow.js** → **Descargar**
5. Descomprime el .zip descargado
6. Copia `model.json`, `group1-shard1of1.bin` y `metadata.json` en la carpeta `/model/`
7. Elimina el archivo `COLOCA_TU_MODELO_AQUI.txt`

---

## Credenciales de prueba

| Tipo         | Dato            |
|--------------|-----------------|
| Visitante    | Sin contraseña  |
| Administrador | `admin123`     |

---

## Roles y funcionalidades

| Función              | Visitante | Administrador |
|----------------------|-----------|---------------|
| Cámara activa        | ✅        | ✅            |
| Predicciones en vivo | ✅        | ✅            |
| Barras de confianza  | ✅        | ✅            |
| Filtro 85%           | ✅        | ✅            |
| Asistencia de voz    | ❌        | ✅            |

---

## Solución de problemas

| Error | Solución |
|---|---|
| `model.json not found` | Copia los archivos del modelo en `/model/` |
| Pantalla en blanco | Usa Live Server, no abras el .html directo |
| Cámara denegada | Habilita permisos de cámara en el navegador |
| Voz no funciona | Solo activa en modo Administrador; revisa volumen del sistema |
