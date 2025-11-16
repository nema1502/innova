# 🛠️ Comandos Útiles

## Desarrollo

```bash
# Iniciar servidor de desarrollo con Turbopack
npm run dev

# Iniciar en puerto específico
PORT=3001 npm run dev

# Limpiar cache y reiniciar
rm -rf .next
npm run dev
```

## Build & Deploy

```bash
# Build de producción
npm run build

# Iniciar servidor de producción
npm run start

# Linter
npm run lint

# Linter con auto-fix
npm run lint --fix
```

## Database (Supabase CLI)

```bash
# Instalar Supabase CLI
npm install -g supabase

# Login a Supabase
supabase login

# Link proyecto
supabase link --project-ref [tu-project-id]

# Ver status
supabase status

# Ejecutar migraciones
supabase db push

# Reset database (CUIDADO: Borra todo)
supabase db reset

# Crear nueva migración
supabase migration new nombre_migracion

# Ver logs
supabase functions logs
```

## Git & Deploy

```bash
# Inicializar repositorio
git init
git add .
git commit -m "Initial commit"

# Conectar a GitHub
git remote add origin [tu-repo-url]
git branch -M main
git push -u origin main

# Deploy a Vercel (desde CLI)
npm install -g vercel
vercel
vercel --prod
```

## Debugging

```bash
# Ver logs de Next.js
npm run dev -- --debug

# Analizar bundle
npm run build -- --profile

# TypeScript check
npx tsc --noEmit

# Ver errores de ESLint
npx eslint . --ext .ts,.tsx
```

## Database Queries (PostgreSQL)

```sql
-- Ver todas las tablas
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';

-- Ver políticas RLS
SELECT * FROM pg_policies;

-- Contar registros
SELECT 
  'campaigns' as table_name, COUNT(*) as count FROM campaigns
UNION ALL
SELECT 'influencers', COUNT(*) FROM influencers
UNION ALL
SELECT 'metrics', COUNT(*) FROM metrics
UNION ALL
SELECT 'users', COUNT(*) FROM users;

-- Ver métricas recientes
SELECT 
  m.*,
  c.name as campaign_name,
  i.name as influencer_name
FROM metrics m
LEFT JOIN campaigns c ON m.campaign_id = c.id
LEFT JOIN influencers i ON m.influencer_id = i.id
ORDER BY m.created_at DESC
LIMIT 10;

-- Engagement rate por campaña
SELECT 
  c.name,
  SUM(m.views) as total_views,
  SUM(m.likes) as total_likes,
  SUM(m.shares) as total_shares,
  ROUND(((SUM(m.likes) + SUM(m.shares))::numeric / NULLIF(SUM(m.views), 0) * 100), 2) as engagement_rate
FROM campaigns c
LEFT JOIN metrics m ON c.id = m.campaign_id
GROUP BY c.id, c.name
ORDER BY engagement_rate DESC;
```

## Limpieza & Mantenimiento

```bash
# Limpiar node_modules
rm -rf node_modules package-lock.json
npm install

# Limpiar .next
rm -rf .next

# Limpiar todo
rm -rf node_modules package-lock.json .next
npm install
npm run build

# Actualizar dependencias
npm update

# Ver dependencias desactualizadas
npm outdated

# Auditoría de seguridad
npm audit
npm audit fix
```

## Testing (Configuración futura)

```bash
# Instalar Jest + Testing Library
npm install -D jest @testing-library/react @testing-library/jest-dom

# Instalar Playwright para E2E
npm install -D @playwright/test

# Ejecutar tests (después de configurar)
npm test
npm run test:e2e
```

## Supabase Local (Desarrollo local)

```bash
# Iniciar Supabase local
supabase start

# Detener Supabase local
supabase stop

# Ver credenciales locales
supabase status

# Reset database local
supabase db reset --local
```

## Análisis de Performance

```bash
# Lighthouse CI
npm install -g @lhci/cli
lhci autorun

# Next.js bundle analyzer
npm install -D @next/bundle-analyzer
# Agregar a next.config.ts

# Ver tamaño de build
npm run build
ls -lh .next/static
```

## Variables de Entorno

```bash
# Desarrollo
cp .env.local.example .env.local
# Editar .env.local

# Producción (Vercel)
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY

# Ver variables en Vercel
vercel env ls
```

## Backup Database

```bash
# Export schema
supabase db dump -f schema.sql

# Export data
supabase db dump --data-only -f data.sql

# Import
psql -h [host] -U [user] -d [database] -f schema.sql
```

## Útiles para Desarrollo

```bash
# Ver puerto usado
lsof -i :3000

# Matar proceso en puerto 3000
kill -9 $(lsof -t -i:3000)

# Ver tamaño del proyecto
du -sh .

# Contar líneas de código
find . -name '*.tsx' -o -name '*.ts' | xargs wc -l

# Buscar en archivos
grep -r "searchterm" app/

# Ver versiones
node -v
npm -v
```

## Docker (Opcional)

```bash
# Crear Dockerfile
cat > Dockerfile << 'EOF'
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
EOF

# Build imagen
docker build -t takenos-crm .

# Run container
docker run -p 3000:3000 takenos-crm
```

## Troubleshooting Rápido

```bash
# Cache de Next.js
rm -rf .next

# Cache de npm
npm cache clean --force

# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install

# Verificar TypeScript
npx tsc --noEmit

# Verificar build
npm run build
```

## Productividad

```bash
# Alias útiles (agregar a .bashrc o .zshrc)
alias dev='npm run dev'
alias build='npm run build'
alias clean='rm -rf .next node_modules'

# Script de reset completo
cat > reset.sh << 'EOF'
#!/bin/bash
rm -rf .next node_modules package-lock.json
npm install
npm run build
EOF
chmod +x reset.sh
```

---

## 📝 Notas

- Siempre hacer `npm run build` antes de deploy
- Usar `.env.local` para desarrollo local
- Nunca commitear `.env.local` a git
- Hacer backup de database antes de cambios grandes
- Testear en local antes de deploy a producción

**Happy coding! 🚀**
