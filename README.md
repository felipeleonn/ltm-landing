# LTM Landing Page

Una landing page moderna y accesible construida con Next.js 14, TypeScript y las mejores prácticas de desarrollo web.

## 🚀 Características

- **Next.js 14** con App Router y Server Components
- **TypeScript** para type safety completo
- **Tailwind CSS** para estilos modernos y responsivos
- **shadcn/ui** para componentes accesibles y bien diseñados
- **Framer Motion** para animaciones fluidas
- **React Hook Form + Zod** para validación de formularios
- **Lucide Icons** para iconografía consistente
- **Diseño mobile-first** y completamente responsivo
- **Accesibilidad (a11y)** siguiendo estándares WCAG
- **SEO optimizado** con metadatos completos
- **Fuentes de Google Fonts** (Inter + Poppins)

## 📁 Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
│   ├── globals.css        # Estilos globales y variables CSS
│   ├── layout.tsx         # Layout principal con metadatos SEO
│   └── page.tsx           # Página principal
├── components/
│   ├── sections/          # Componentes de secciones
│   │   ├── hero-section.tsx
│   │   ├── features-section.tsx
│   │   ├── how-it-works-section.tsx
│   │   ├── contact-section.tsx
│   │   └── footer-section.tsx
│   └── ui/               # Componentes de shadcn/ui
├── content/
│   └── landing.ts        # Contenido separado del layout
└── lib/
    ├── schemas.ts        # Esquemas de validación Zod
    └── utils.ts          # Utilidades de shadcn/ui
```

## 🛠️ Tecnologías Utilizadas

### Core

- **Next.js 14** - Framework React con App Router
- **TypeScript** - Type safety y mejor DX
- **Tailwind CSS** - Framework CSS utility-first

### UI/UX

- **shadcn/ui** - Componentes accesibles y bien diseñados
- **Framer Motion** - Animaciones y transiciones
- **Lucide Icons** - Iconografía moderna
- **Google Fonts** - Inter + Poppins

### Formularios

- **React Hook Form** - Gestión eficiente de formularios
- **Zod** - Validación de esquemas TypeScript

### Accesibilidad

- **WCAG 2.1** - Estándares de accesibilidad
- **ARIA labels** - Etiquetas semánticas
- **Keyboard navigation** - Navegación por teclado
- **Screen reader support** - Soporte para lectores de pantalla

## 🚀 Instalación y Uso

### Prerrequisitos

- Node.js 18+
- npm o yarn

### Instalación

1. **Clonar el repositorio**

   ```bash
   git clone <repository-url>
   cd ltm-landing
   ```

2. **Instalar dependencias**

   ```bash
   npm install
   ```

3. **Ejecutar en desarrollo**

   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

### Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run start        # Servidor de producción
npm run lint         # Linting con ESLint
npm run type-check   # Verificación de tipos TypeScript
```

## 📱 Responsive Design

La landing page está diseñada con un enfoque **mobile-first** y es completamente responsiva:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## ♿ Accesibilidad

### Características Implementadas

- **Semantic HTML** - Estructura semántica correcta
- **ARIA labels** - Etiquetas para tecnologías asistivas
- **Keyboard navigation** - Navegación completa por teclado
- **Color contrast** - Contraste adecuado (WCAG AA)
- **Focus indicators** - Indicadores de foco visibles
- **Screen reader support** - Compatible con lectores de pantalla

### Testing de Accesibilidad

Recomendamos usar las siguientes herramientas:

- **Lighthouse** - Auditoría de accesibilidad
- **axe DevTools** - Extension de navegador
- **NVDA/JAWS** - Lectores de pantalla para testing

## 🎨 Personalización

### Colores y Temas

Los colores se definen en `src/app/globals.css` usando variables CSS:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 96%;
  /* ... más variables */
}
```

### Contenido

El contenido se mantiene separado en `src/content/landing.ts` para facilitar la edición sin tocar el código.

### Componentes

Cada sección es un componente independiente que puede ser reutilizado o modificado fácilmente.

## 📈 SEO

### Metadatos Implementados

- **Title y Description** - Optimizados para buscadores
- **Open Graph** - Para redes sociales
- **Twitter Cards** - Para Twitter
- **Structured Data** - Datos estructurados
- **Sitemap** - Mapa del sitio (configurable)

### Performance

- **Next.js Image** - Optimización automática de imágenes
- **Code splitting** - División automática de código
- **Lazy loading** - Carga diferida de componentes
- **Bundle analyzer** - Análisis de bundle

## 🔧 Configuración Avanzada

### Variables de Entorno

Crear `.env.local` para configuraciones locales:

```env
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
NEXT_PUBLIC_ANALYTICS_ID=GA_MEASUREMENT_ID
```

### Deploy

#### Vercel (Recomendado)

```bash
npm run build
vercel --prod
```

#### Netlify

```bash
npm run build
# Subir carpeta .next a Netlify
```

## 🤝 Contribución

1. Fork el proyecto
2. Crear una rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit los cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 🙏 Agradecimientos

- [shadcn/ui](https://ui.shadcn.com/) por los componentes accesibles
- [Framer Motion](https://www.framer.com/motion/) por las animaciones
- [Tailwind CSS](https://tailwindcss.com/) por el framework CSS
- [Next.js](https://nextjs.org/) por el framework React

---

**Nota**: Esta landing page está diseñada como un punto de partida sólido que puede ser personalizado según las necesidades específicas del proyecto. Todas las decisiones de arquitectura y diseño están documentadas en el código para facilitar futuras modificaciones.
