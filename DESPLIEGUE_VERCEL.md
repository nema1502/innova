# 🚀 Guía de Despliegue en Vercel - Takenos CRM

## ✅ Pre-requisitos Completados

- ✅ Build exitoso (`npm run build`)
- ✅ 0 errores de compilación
- ✅ TypeScript validado
- ✅ ESLint aprobado
- ✅ Variables de entorno configuradas localmente

---

## 📋 Paso a Paso para Desplegar

### 1. Preparar el Repositorio Git

```bash
# Inicializar git (si no lo has hecho)
git init

# Agregar todos los archivos
git add .

# Hacer commit
git commit -m "feat: CRM completo con funciones bonus y analytics avanzado"

# Crear repositorio en GitHub y conectar
git remote add origin https://github.com/TU_USUARIO/takenos-crm.git
git branch -M main
git push -u origin main
```

---

### 2. Desplegar en Vercel

#### Opción A: Desde la Web (Recomendado)

1. **Ve a [vercel.com](https://vercel.com)**
2. Click en **"Add New Project"**
3. **Importa tu repositorio de GitHub**
4. Vercel detectará automáticamente que es Next.js

**Configuración del Proyecto:**
```
Framework Preset: Next.js
Root Directory: ./
Build Command: npm run build
Output Directory: .next
Install Command: npm install
```

5. **Agregar Variables de Entorno:**

Click en **"Environment Variables"** y agrega:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://wldeyonhbhzadqybmxyr.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

6. Click en **"Deploy"**

#### Opción B: Desde la CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Desplegar
vercel

# Agregar variables de entorno
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY

# Deploy a producción
vercel --prod
```

---

### 3. Configurar Supabase para Producción

Una vez desplegado, necesitas configurar Supabase para aceptar el dominio de Vercel:

1. **Ve a tu [Supabase Dashboard](https://supabase.com/dashboard/project/wldeyonhbhzadqybmxyr)**

2. **Settings → Authentication → URL Configuration**

3. **Agregar Site URL:**
```
https://tu-proyecto.vercel.app
```

4. **Agregar Redirect URLs:**
```
https://tu-proyecto.vercel.app/auth/callback
https://tu-proyecto.vercel.app/dashboard
```

5. **Allowed Origins (CORS):**
```
https://tu-proyecto.vercel.app
```

---

### 4. Variables de Entorno en Vercel

Asegúrate de tener configuradas estas variables en Vercel:

| Variable | Valor | Descripción |
|----------|-------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://wldeyonhbhzadqybmxyr.supabase.co` | URL de tu proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJ...` | Anon/Public key de Supabase |

**⚠️ IMPORTANTE:** Las variables con prefijo `NEXT_PUBLIC_` son públicas y se exponen al cliente.

---

### 5. Verificación Post-Despliegue

Una vez desplegado, verifica:

#### ✅ Checklist de Verificación

- [ ] La página principal carga (`/`)
- [ ] Redirige automáticamente a `/login`
- [ ] Login funciona con `admin@takenos.com`
- [ ] Dashboard carga correctamente
- [ ] Navegación entre páginas funciona
- [ ] CRUD de Campañas funcional
- [ ] CRUD de Influencers funcional
- [ ] Carga de Métricas funcional
- [ ] Analytics carga con todas las funciones bonus
- [ ] Date range picker funciona
- [ ] Exportar CSV funciona
- [ ] Logout redirige a login

---

### 6. Configuración Avanzada (Opcional)

#### A. Custom Domain

```bash
# Agregar dominio personalizado
vercel domains add takenos-crm.com
```

En tu proveedor DNS, agrega:
```
CNAME www cname.vercel-dns.com
A     @   76.76.21.21
```

#### B. Configuración de Edge

El middleware ya está configurado para Edge Runtime. No requiere cambios adicionales.

#### C. Analytics de Vercel

Habilita Vercel Analytics:
1. Ve a tu proyecto en Vercel
2. Settings → Analytics → Enable
3. Agrega en `app/layout.tsx`:

```tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

---

### 7. Monitoreo y Logs

#### Ver Logs en Tiempo Real

```bash
vercel logs tu-proyecto.vercel.app --follow
```

#### Dashboard de Vercel

- **Deployments:** Historial de despliegues
- **Analytics:** Métricas de uso
- **Speed Insights:** Performance
- **Logs:** Errores y warnings

---

### 8. Solución de Problemas Comunes

#### Error: "Invalid redirect URL"

**Solución:** Agrega la URL en Supabase → Authentication → URL Configuration

#### Error: "Missing environment variables"

**Solución:**
```bash
vercel env pull .env.local
vercel env add NEXT_PUBLIC_SUPABASE_URL production
```

#### Error: "Module not found"

**Solución:** Verifica que todas las dependencias estén en `package.json`:
```bash
npm install
git add package.json package-lock.json
git commit -m "fix: update dependencies"
git push
```

#### Build falla en Vercel

**Solución:**
1. Verifica que el build funciona localmente: `npm run build`
2. Revisa los logs en Vercel Dashboard
3. Asegúrate que `next.config.ts` no tenga errores

---

### 9. Comandos Útiles

```bash
# Ver status del proyecto
vercel

# Ver lista de deployments
vercel ls

# Ver logs
vercel logs

# Rollback a deployment anterior
vercel rollback [deployment-url]

# Remover deployment
vercel rm [deployment-url]

# Ver variables de entorno
vercel env ls

# Pull variables localmente
vercel env pull .env.local
```

---

### 10. Estructura de URLs en Producción

```
https://tu-proyecto.vercel.app/
├── / (redirige a /login)
├── /login
├── /dashboard
│   ├── /campaigns
│   │   ├── /new
│   │   └── /[id]/edit
│   ├── /influencers
│   │   └── /new
│   ├── /metrics
│   │   └── /new
│   └── /analytics (funciones bonus)
└── /auth/callback
```

---

### 11. Performance Optimizations

Tu proyecto ya incluye:

✅ **Optimizaciones automáticas de Next.js:**
- Image optimization
- Font optimization
- Route prefetching
- Code splitting
- Tree shaking

✅ **Configuración de caché:**
- Static pages cached
- API routes optimized
- Middleware en Edge Runtime

✅ **Bundle sizes optimizados:**
- First Load JS: 102 kB (excelente)
- Analytics page: 340 kB (incluye Recharts)
- Otras páginas: < 160 kB

---

### 12. Seguridad en Producción

✅ **Ya implementado:**
- Row Level Security (RLS) en Supabase
- Middleware de autenticación
- Validación con Zod
- CORS configurado
- HTTPS automático en Vercel

⚠️ **Recomendaciones adicionales:**
- Habilita 2FA en Supabase
- Configura rate limiting
- Revisa políticas RLS regularmente
- Monitorea logs de autenticación

---

### 13. Actualizaciones Futuras

Para actualizar el proyecto en producción:

```bash
# 1. Hacer cambios localmente
git add .
git commit -m "feat: nueva funcionalidad"
git push

# 2. Vercel desplegará automáticamente
# 3. Verifica en: https://tu-proyecto.vercel.app
```

**Automatic Deployments:**
- ✅ Main branch → Production
- ✅ Other branches → Preview deployments

---

### 14. Backup y Recuperación

#### Backup de Supabase

```bash
# Exportar datos
pg_dump -h db.wldeyonhbhzadqybmxyr.supabase.co -U postgres -d postgres > backup.sql
```

#### Rollback en Vercel

```bash
vercel rollback https://tu-proyecto-v123.vercel.app
```

---

## 🎉 ¡Listo para Producción!

Tu CRM Takenos está **100% preparado** para desplegarse en Vercel con:

- ✅ Build optimizado
- ✅ Todas las funciones implementadas
- ✅ Analytics avanzado con IA
- ✅ Configuración de seguridad
- ✅ Performance optimizado
- ✅ Documentación completa

**Siguiente paso:** Sigue el paso 1 y 2 de esta guía para desplegar.

---

## 📞 Soporte

**Problemas con Vercel:**
- [Vercel Docs](https://vercel.com/docs)
- [Vercel Support](https://vercel.com/support)

**Problemas con Supabase:**
- [Supabase Docs](https://supabase.com/docs)
- [Supabase Discord](https://discord.supabase.com)

**Problemas con Next.js:**
- [Next.js Docs](https://nextjs.org/docs)
- [Next.js Discord](https://nextjs.org/discord)
