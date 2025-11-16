# Configuración de Supabase

## Paso 1: Crear Proyecto Supabase

1. Ve a [supabase.com](https://supabase.com)
2. Click en "New Project"
3. Elige un nombre: `takenos-influencer-crm`
4. Genera una contraseña segura para la base de datos
5. Selecciona la región más cercana
6. Click "Create project"

## Paso 2: Obtener Credenciales

1. Ve a `Settings` > `API`
2. Copia:
   - **Project URL**: `https://xxxxxxxxxx.supabase.co`
   - **anon/public key**: `eyJhbGciOi...`
3. Pega estos valores en `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
```

## Paso 3: Ejecutar Migraciones

### Opción A: SQL Editor (Recomendado)

1. Ve a `SQL Editor` en Supabase Dashboard
2. Click en "New Query"
3. Copia y pega el contenido de `supabase/migrations/001_initial_schema.sql`
4. Click "Run"
5. Repite con `supabase/migrations/002_seed_data.sql`

### Opción B: Supabase CLI

```bash
# Instalar CLI
npm install -g supabase

# Login
supabase login

# Link proyecto
supabase link --project-ref tu-project-id

# Ejecutar migraciones
supabase db push
```

## Paso 4: Crear Usuario Admin

### Método 1: Auth Dashboard

1. Ve a `Authentication` > `Users`
2. Click "Add User"
3. Email: `admin@takenos.com`
4. Password: `Admin123!`
5. Click "Create User"

### Método 2: SQL (después de crear el usuario)

```sql
-- Ejecutar en SQL Editor
INSERT INTO public.users (id, email, role)
VALUES (
  (SELECT id FROM auth.users WHERE email = 'admin@takenos.com'),
  'admin@takenos.com',
  'admin'
)
ON CONFLICT (id) DO NOTHING;
```

## Paso 5: Verificar RLS

1. Ve a `Database` > `Tables`
2. Verifica que todas las tablas tienen RLS habilitado:
   - users ✓
   - campaigns ✓
   - influencers ✓
   - metrics ✓

## Paso 6: Probar Conexión

1. Ejecuta el proyecto: `npm run dev`
2. Ve a `http://localhost:3000`
3. Login con:
   - Email: `admin@takenos.com`
   - Password: `Admin123!`

## Estructura de Tablas

### users
- id: UUID (FK a auth.users)
- email: TEXT
- role: TEXT
- created_at: TIMESTAMP

### campaigns
- id: UUID
- name: TEXT
- description: TEXT
- start_date: DATE
- end_date: DATE
- status: TEXT (draft/active/completed/paused)
- created_by: UUID (FK a users)
- created_at: TIMESTAMP

### influencers
- id: UUID
- name: TEXT
- email: TEXT
- category: TEXT
- created_at: TIMESTAMP

### metrics
- id: UUID
- campaign_id: UUID (FK a campaigns)
- influencer_id: UUID (FK a influencers)
- platform: TEXT (facebook/instagram/tiktok)
- views: INTEGER
- likes: INTEGER
- shares: INTEGER
- date: DATE
- created_at: TIMESTAMP

## Políticas RLS

### campaigns
- SELECT: Usuarios autenticados
- INSERT: Usuarios autenticados
- UPDATE: Propietario de la campaña
- DELETE: Propietario de la campaña

### influencers & metrics
- SELECT: Usuarios autenticados
- INSERT/UPDATE/DELETE: Usuarios autenticados

## Troubleshooting

### Error: "relation public.users does not exist"
- Ejecuta las migraciones SQL manualmente

### Error: "row-level security policy"
- Verifica que RLS esté habilitado en todas las tablas
- Verifica que las políticas estén creadas correctamente

### Error: Authentication failed
- Verifica que el usuario exista en Authentication > Users
- Verifica que las credenciales sean correctas
- Verifica que las variables de entorno estén correctas

### Error: "Cannot connect to Supabase"
- Verifica que `NEXT_PUBLIC_SUPABASE_URL` sea correcto
- Verifica que `NEXT_PUBLIC_SUPABASE_ANON_KEY` sea correcto
- Reinicia el servidor de desarrollo

## Datos de Prueba

Las migraciones incluyen datos de ejemplo:
- 3 campañas
- 5 influencers
- ~45 métricas distribuidas en diferentes plataformas

Para limpiar y volver a empezar:

```sql
-- CUIDADO: Esto borra todos los datos
TRUNCATE TABLE metrics CASCADE;
TRUNCATE TABLE influencers CASCADE;
TRUNCATE TABLE campaigns CASCADE;
TRUNCATE TABLE users CASCADE;
```

Luego vuelve a ejecutar `002_seed_data.sql`.

## Verificación Final

✅ Usuario admin creado
✅ Tablas creadas
✅ RLS habilitado
✅ Políticas configuradas
✅ Datos de prueba cargados
✅ Login funcional
✅ Dashboard visible
