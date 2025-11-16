# Takenos Influencer CRM

> Plataforma de análisis y gestión de influencers construida con Next.js 15, React 19, TypeScript, Supabase y Tailwind CSS

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-SSR-green)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)](https://tailwindcss.com/)

## ✨ Características

- 🔐 **Autenticación** con Supabase SSR
- 📊 **Dashboard** con KPIs y métricas en tiempo real
- 🎯 **CRUD Completo** de Campañas e Influencers
- 📈 **Analytics** con gráficos interactivos (Recharts)
- 📤 **Exportar CSV** de reportes
- 🔒 **Row Level Security (RLS)** habilitado
- ⚡ **Turbopack** para desarrollo ultra-rápido
- 🎨 **shadcn/ui** componentes modernos
- 📱 **Responsive** y mobile-friendly

## 🚀 Stack Tecnológico

- **Framework:** Next.js 15 (App Router)
- **UI:** React 19
- **Lenguaje:** TypeScript
- **Base de Datos:** Supabase (PostgreSQL)
- **Autenticación:** @supabase/ssr
- **Estilos:** Tailwind CSS
- **Componentes:** shadcn/ui + Radix UI
- **Gráficos:** Recharts
- **Validación:** Zod
- **Notificaciones:** Sonner

## 📋 Requisitos Previos

- Node.js 18+ 
- npm, yarn, pnpm o bun
- Cuenta de Supabase (gratis)

## ⚙️ Instalación

### 1. Clonar el repositorio

```bash
git clone <your-repo-url>
cd proyectoowos
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Supabase

1. Crea un proyecto en [Supabase](https://supabase.com)
2. Copia tus credenciales (Settings > API)
3. Crea el archivo `.env.local`:

```bash
cp .env.local.example .env.local
```

4. Edita `.env.local` con tus credenciales:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
```

### 4. Configurar la Base de Datos

#### Opción A: SQL Editor en Supabase Dashboard

1. Ve a **SQL Editor** en tu proyecto Supabase
2. Ejecuta el contenido de `supabase/migrations/001_initial_schema.sql`
3. Ejecuta el contenido de `supabase/migrations/002_seed_data.sql`

#### Opción B: Supabase CLI (Opcional)

```bash
npx supabase db push
```

### 5. Crear Usuario Admin

En Supabase Dashboard > Authentication > Users > Add User:

- Email: `admin@takenos.com`
- Password: `Admin123!`

Luego ejecuta en SQL Editor:

```sql
INSERT INTO public.users (id, email, role)
VALUES (
  (SELECT id FROM auth.users WHERE email = 'admin@takenos.com'),
  'admin@takenos.com',
  'admin'
);
```

### 6. Ejecutar en Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## 🔑 Credenciales de Acceso

```
Email: admin@takenos.com
Password: Admin123!
```

## 📁 Estructura del Proyecto

```
proyectoowos/
├── app/
│   ├── (auth)/
│   │   ├── login/          # Página de login
│   │   └── actions.ts      # Server actions de auth
│   ├── (dashboard)/
│   │   ├── layout.tsx      # Layout con sidebar
│   │   └── dashboard/
│   │       ├── page.tsx           # Dashboard principal
│   │       ├── campaigns/         # CRUD Campañas
│   │       ├── influencers/       # CRUD Influencers
│   │       ├── metrics/           # Vista de métricas
│   │       └── analytics/         # Analytics con gráficos
│   ├── auth/callback/      # Callback de Supabase
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Redirect a login
│   └── globals.css         # Estilos globales
├── components/
│   ├── ui/                 # Componentes shadcn/ui
│   └── sidebar.tsx         # Sidebar navigation
├── lib/
│   ├── supabase/
│   │   ├── server.ts       # Cliente server
│   │   ├── client.ts       # Cliente browser
│   │   └── middleware.ts   # Middleware helper
│   └── utils.ts            # Utilidades
├── types/
│   └── database.ts         # Tipos TypeScript
├── supabase/
│   └── migrations/         # Migraciones SQL
├── middleware.ts           # Next.js middleware
├── next.config.ts          # Configuración Next.js
├── tailwind.config.ts      # Configuración Tailwind
└── package.json
```

## 🔐 Base de Datos

### Tablas

- **users**: Usuarios del sistema (extiende auth.users)
- **campaigns**: Campañas de marketing
- **influencers**: Influencers registrados
- **metrics**: Métricas por campaña/influencer/plataforma

### Row Level Security (RLS)

Todas las tablas tienen RLS habilitado con políticas para:
- ✅ Usuarios autenticados pueden leer
- ✅ Usuarios pueden crear/actualizar/eliminar sus propios datos
- ✅ Admin tiene acceso completo

## 📊 Funcionalidades

### 1. Dashboard
- KPIs principales (vistas, likes, shares, engagement rate)
- Resumen de campañas activas
- Total de influencers

### 2. Campañas
- Crear, editar, eliminar campañas
- Filtrar por estado (draft, active, completed, paused)
- Gestión de fechas y descripciones

### 3. Influencers
- Registro de influencers
- Categorización
- Gestión de contactos

### 4. Métricas
- Registro manual de métricas
- Por plataforma (Facebook, Instagram, TikTok)
- Validación con Zod

### 5. Analytics
- Filtros dinámicos (campaña, influencer, plataforma, fechas)
- 4 tipos de gráficos:
  - Barras: Vistas por plataforma
  - Pie: Distribución por plataforma
  - Línea: Tendencia temporal
  - Tabla de datos
- Cálculo automático de engagement rate
- Exportar a CSV

## 📤 Exportar Datos

Click en el botón de descarga en Analytics para exportar:
- Datos filtrados a CSV
- Incluye todas las métricas
- Engagement rate calculado

## 🚢 Deploy en Vercel

### Deploy Automático

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Deploy Manual

1. Push a GitHub:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

2. Importa en Vercel:
   - Ve a [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Selecciona tu repositorio
   - Agrega variables de entorno:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Click "Deploy"

3. ¡Listo! Tu app estará en `https://tu-proyecto.vercel.app`

## 🛠️ Scripts

```bash
npm run dev      # Desarrollo con Turbopack
npm run build    # Build de producción
npm run start    # Iniciar servidor de producción
npm run lint     # Linter
```

## 🎨 Personalización

### Colores

Edita `app/globals.css` para cambiar el tema:

```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --secondary: 210 40% 96.1%;
  /* ... más variables */
}
```

### Componentes

Todos los componentes UI están en `components/ui/` y son personalizables.

## 📝 Notas Importantes

### Middleware Asíncrono
Este proyecto usa Next.js 15 con middleware asíncrono:

```typescript
export async function middleware(request: NextRequest) {
  return await updateSession(request);
}
```

### @supabase/ssr
Usamos `@supabase/ssr` (NO `@supabase/auth-helpers-nextjs`):

```typescript
import { createServerClient } from '@supabase/ssr';
const cookieStore = await cookies();
```

### Server Actions
Todos los formularios usan Server Actions:

```typescript
'use server';
export async function createCampaign(formData: FormData) {
  // ...
}
```

## 🐛 Troubleshooting

### Error: Cannot find module 'react'
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: Supabase auth
Verifica que:
1. Las variables de entorno sean correctas
2. El usuario admin exista en Supabase
3. RLS esté configurado correctamente

### Error: Hydration
Asegúrate de que todos los componentes cliente tengan `'use client'`

## 📚 Recursos

- [Documentación Next.js](https://nextjs.org/docs)
- [Documentación Supabase](https://supabase.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [Recharts](https://recharts.org/)

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

MIT License - ver `LICENSE` para más detalles

## 👤 Autor

**Takenos Team**

---

⭐ Si este proyecto te ayudó, considera darle una estrella!

**Hecho con ❤️ usando Next.js 15 y Supabase**
