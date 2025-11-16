# 🚀 Script de Despliegue Rápido - Takenos CRM (PowerShell)
# Ejecuta: .\deploy.ps1

Write-Host "🚀 Iniciando proceso de despliegue..." -ForegroundColor Cyan

# 1. Verificar que estamos en la carpeta correcta
if (-not (Test-Path "package.json")) {
    Write-Host "❌ Error: Ejecuta este script desde la raíz del proyecto" -ForegroundColor Red
    exit 1
}

# 2. Instalar dependencias
Write-Host "`n📦 Instalando dependencias..." -ForegroundColor Yellow
npm install

# 3. Verificar build
Write-Host "`n🏗️  Verificando build..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "`n❌ Error en el build. Revisa los errores arriba." -ForegroundColor Red
    exit 1
}

Write-Host "`n✅ Build exitoso!" -ForegroundColor Green

# 4. Inicializar git (si no existe)
if (-not (Test-Path ".git")) {
    Write-Host "`n📝 Inicializando repositorio Git..." -ForegroundColor Yellow
    git init
    git add .
    git commit -m "feat: Takenos CRM completo con analytics avanzado"
} else {
    Write-Host "`n📝 Agregando cambios a Git..." -ForegroundColor Yellow
    git add .
    git commit -m "feat: Preparando para deploy en Vercel"
}

Write-Host "`n✅ Proyecto listo para desplegar!" -ForegroundColor Green
Write-Host "`n📋 Próximos pasos:`n" -ForegroundColor Cyan

Write-Host "1. Sube tu código a GitHub:" -ForegroundColor White
Write-Host "   git remote add origin https://github.com/TU_USUARIO/takenos-crm.git"
Write-Host "   git branch -M main"
Write-Host "   git push -u origin main"

Write-Host "`n2. Ve a vercel.com e importa tu repositorio" -ForegroundColor White

Write-Host "`n3. Agrega estas variables de entorno en Vercel:" -ForegroundColor White
Write-Host "   NEXT_PUBLIC_SUPABASE_URL=https://wldeyonhbhzadqybmxyr.supabase.co"
Write-Host "   NEXT_PUBLIC_SUPABASE_ANON_KEY=[tu-anon-key]"

Write-Host "`n4. Haz click en Deploy" -ForegroundColor White

Write-Host "`n5. Configura las URLs en Supabase:" -ForegroundColor White
Write-Host "   - Site URL: https://tu-proyecto.vercel.app"
Write-Host "   - Redirect URLs: https://tu-proyecto.vercel.app/auth/callback"

Write-Host "`n🎉 ¡Listo! Tu CRM estará disponible en minutos.`n" -ForegroundColor Green
