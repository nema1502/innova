#!/bin/bash

# 🚀 Script de Despliegue Rápido - Takenos CRM
# Ejecuta este script para preparar y desplegar en Vercel

echo "🚀 Iniciando proceso de despliegue..."

# 1. Verificar que estamos en la carpeta correcta
if [ ! -f "package.json" ]; then
    echo "❌ Error: Ejecuta este script desde la raíz del proyecto"
    exit 1
fi

# 2. Instalar dependencias
echo "📦 Instalando dependencias..."
npm install

# 3. Verificar build
echo "🏗️  Verificando build..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Error en el build. Revisa los errores arriba."
    exit 1
fi

echo "✅ Build exitoso!"

# 4. Inicializar git (si no existe)
if [ ! -d ".git" ]; then
    echo "📝 Inicializando repositorio Git..."
    git init
    git add .
    git commit -m "feat: Takenos CRM completo con analytics avanzado"
else
    echo "📝 Agregando cambios a Git..."
    git add .
    git commit -m "feat: Preparando para deploy en Vercel"
fi

echo ""
echo "✅ Proyecto listo para desplegar!"
echo ""
echo "📋 Próximos pasos:"
echo ""
echo "1. Sube tu código a GitHub:"
echo "   git remote add origin https://github.com/TU_USUARIO/takenos-crm.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "2. Ve a vercel.com e importa tu repositorio"
echo ""
echo "3. Agrega estas variables de entorno en Vercel:"
echo "   NEXT_PUBLIC_SUPABASE_URL=https://wldeyonhbhzadqybmxyr.supabase.co"
echo "   NEXT_PUBLIC_SUPABASE_ANON_KEY=[tu-anon-key]"
echo ""
echo "4. Haz click en Deploy"
echo ""
echo "5. Configura las URLs en Supabase:"
echo "   - Site URL: https://tu-proyecto.vercel.app"
echo "   - Redirect URLs: https://tu-proyecto.vercel.app/auth/callback"
echo ""
echo "🎉 ¡Listo! Tu CRM estará disponible en minutos."
