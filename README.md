# ComunicaT

Sitio web educativo sobre **comunicación efectiva y asertiva**. Explica ambos conceptos, muestra sus diferencias y beneficios, y ofrece un buscador de consejos y un quiz interactivo para poner a prueba lo aprendido.

**Demo:** _agrega aquí el enlace una vez publicado (ver sección [Despliegue](#-despliegue))_

---

## Vista previa

| Sección | Descripción |
|---|---|
| Hero | Introducción con llamado a la acción |
| Efectiva / Asertiva | Teoría y características de cada tipo de comunicación |
| Diferencias | Tabla comparativa |
| Beneficios | Grid de ventajas de comunicarte bien |
| Buscador | Filtro en tiempo real sobre una lista de consejos |
| Quiz | 5 preguntas de opción múltiple con resultado final |
| Contacto | Formulario con validación en el cliente |

---

## Características

- **100% HTML, CSS y JavaScript puro** (sin frameworks ni dependencias de build).
- **Diseño responsive**, con menú tipo hamburguesa para móvil.
- **Buscador en tiempo real** que filtra y resalta (`<mark>`) coincidencias en la lista de consejos.
- **Quiz interactivo** con barra de progreso, navegación entre preguntas y cálculo automático de resultado.
- **Formulario de contacto** con validación de campos (nombre, correo, mensaje) y mensajes de error/éxito.
- **Animaciones al hacer scroll** (`IntersectionObserver`) y resaltado del enlace activo en el menú.
- Accesibilidad básica: `aria-label`, `aria-expanded` en el menú móvil y soporte para `prefers-reduced-motion`.

---

##  Tecnologías

- **HTML5** semántico
- **CSS3** (variables/custom properties, Flexbox, Grid, animaciones)
- **JavaScript (Vanilla ES6+)**
- Fuentes: [Google Fonts](https://fonts.google.com/) — *Sora* (títulos) y *Poppins* (texto)

No requiere `npm install` ni build: es HTML/CSS/JS plano.

---

##  Estructura del proyecto

```
comunicat/
├── index.html          # Estructura y contenido de la página
├── css/
│   └── estilos.css     # Paleta de colores, layout y animaciones
├── js/
│   └── script.js       # Buscador, quiz, formulario y comportamiento del menú
└── README.md
```

---

## Cómo ejecutarlo localmente

No necesitas instalar nada. Tienes dos opciones:

**Opción 1 — Abrir directamente**
1. Descarga o clona el repositorio.
2. Haz doble clic en `index.html` para abrirlo en tu navegador.

**Opción 2 — Con servidor local (recomendado)**
Usar un servidor local evita problemas de rutas y es necesario si luego agregas peticiones `fetch`.

```bash
# Con la extensión "Live Server" de VS Code
# clic derecho sobre index.html → "Open with Live Server"

# O con Python
python -m http.server 5500
# luego abre http://localhost:5500
```


## Roadmap / próximas mejoras

- [ ] Conectar el formulario de contacto a un servicio real (Formspree o EmailJS) para el envío de correos.
- [ ] Agregar más preguntas al quiz y guardar el mejor puntaje en `localStorage`.
- [ ] Modo oscuro.
- [ ] Pruebas de accesibilidad (contraste, navegación por teclado).

---

## Autor
Cinthya Cristal Calderón Campos.