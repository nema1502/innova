# 🚀 Quick Start - Takenos CRM

## ⚡ Setup en 5 Minutos

### 1. Instalar Dependencias (1 min)
```bash
cd proyectoowos
npm install
```

### 2. Configurar Supabase (2 min)

1. Crear proyecto en [supabase.com](https://supabase.com)
2. Copiar credenciales (Settings > API)
3. Crear `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
```

### 3. Base de Datos (1 min)

En Supabase Dashboard > SQL Editor:

1. Ejecutar `supabase/migrations/001_initial_schema.sql`
2. Ejecutar `supabase/migrations/002_seed_data.sql`

### 4. Crear Usuario Admin (30 seg)

Supabase Dashboard > Authentication > Users > Add User:
- Email: `admin@takenos.com`
- Password: `Admin123!`

Luego en SQL Editor:
```sql
INSERT INTO public.users (id, email, role)
VALUES (
  (SELECT id FROM auth.users WHERE email = 'admin@takenos.com'),
  'admin@takenos.com',
  'admin'
);
```

### 5. ¡Listo! (30 seg)

```bash
npm run dev
```

Abre http://localhost:3000 y login:
- Email: `admin@takenos.com`
- Password: `Admin123!`

---

## 📦 Deploy a Vercel (Opcional)

```bash
# Push a GitHub
git init
git add .
git commit -m "Initial commit"
git push

# En vercel.com
- Import Repository
- Add Environment Variables:
  * NEXT_PUBLIC_SUPABASE_URL
  * NEXT_PUBLIC_SUPABASE_ANON_KEY
- Deploy
```

---

## 🎯 Características Principales

- ✅ Dashboard con KPIs
- ✅ CRUD Campañas
- ✅ CRUD Influencers
- ✅ Analytics con gráficos
- ✅ Exportar CSV
- ✅ Autenticación segura

## 📚 Documentación Completa

- `README.md` - Documentación completa
- `SUPABASE_SETUP.md` - Guía detallada Supabase
- `.github/copilot-instructions.md` - Estado del proyecto

## 🆘 Ayuda Rápida

**Error de login:**
- Verifica que el usuario exista en Supabase Auth
- Verifica las variables de entorno

**Error de base de datos:**
- Ejecuta las migraciones SQL
- Verifica que RLS esté habilitado

**Error de build:**
```bash
rm -rf node_modules .next
npm install
npm run build
```

---

**¿Dudas?** Consulta `README.md` o `SUPABASE_SETUP.md`
