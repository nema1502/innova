#!/usr/bin/env node

/**
 * 🔍 Verificador Pre-Deploy - Takenos CRM
 * Ejecuta: node verify-deploy.js
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Verificando proyecto antes del deploy...\n');

const checks = [];

// 1. Verificar archivos esenciales
const essentialFiles = [
  'package.json',
  'next.config.ts',
  'tsconfig.json',
  'tailwind.config.ts',
  '.gitignore',
  '.env.local',
];

console.log('📁 Verificando archivos esenciales...');
essentialFiles.forEach(file => {
  const exists = fs.existsSync(path.join(process.cwd(), file));
  checks.push({ name: file, status: exists });
  console.log(exists ? `  ✅ ${file}` : `  ❌ ${file} FALTA`);
});

// 2. Verificar estructura de carpetas
const folders = [
  'app',
  'components',
  'lib',
  'supabase/migrations',
];

console.log('\n📂 Verificando estructura de carpetas...');
folders.forEach(folder => {
  const exists = fs.existsSync(path.join(process.cwd(), folder));
  checks.push({ name: folder, status: exists });
  console.log(exists ? `  ✅ ${folder}/` : `  ❌ ${folder}/ FALTA`);
});

// 3. Verificar package.json
console.log('\n📦 Verificando package.json...');
try {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  const requiredDeps = [
    'next',
    'react',
    'react-dom',
    '@supabase/ssr',
    'recharts',
    'react-day-picker',
    'zod',
  ];

  requiredDeps.forEach(dep => {
    const exists = pkg.dependencies && pkg.dependencies[dep];
    checks.push({ name: `dependency: ${dep}`, status: !!exists });
    console.log(exists ? `  ✅ ${dep}` : `  ❌ ${dep} NO INSTALADO`);
  });

  const requiredScripts = ['dev', 'build', 'start'];
  requiredScripts.forEach(script => {
    const exists = pkg.scripts && pkg.scripts[script];
    checks.push({ name: `script: ${script}`, status: !!exists });
    console.log(exists ? `  ✅ script "${script}"` : `  ❌ script "${script}" FALTA`);
  });
} catch (error) {
  console.log('  ❌ Error leyendo package.json');
  checks.push({ name: 'package.json válido', status: false });
}

// 4. Verificar variables de entorno
console.log('\n🔑 Verificando variables de entorno (.env.local)...');
if (fs.existsSync('.env.local')) {
  const envContent = fs.readFileSync('.env.local', 'utf8');
  const hasSupabaseUrl = envContent.includes('NEXT_PUBLIC_SUPABASE_URL');
  const hasSupabaseKey = envContent.includes('NEXT_PUBLIC_SUPABASE_ANON_KEY');
  
  checks.push({ name: 'NEXT_PUBLIC_SUPABASE_URL', status: hasSupabaseUrl });
  checks.push({ name: 'NEXT_PUBLIC_SUPABASE_ANON_KEY', status: hasSupabaseKey });
  
  console.log(hasSupabaseUrl ? '  ✅ NEXT_PUBLIC_SUPABASE_URL' : '  ❌ NEXT_PUBLIC_SUPABASE_URL FALTA');
  console.log(hasSupabaseKey ? '  ✅ NEXT_PUBLIC_SUPABASE_ANON_KEY' : '  ❌ NEXT_PUBLIC_SUPABASE_ANON_KEY FALTA');
} else {
  console.log('  ⚠️  .env.local no existe (normal, no se sube a Git)');
  console.log('  📝 Recuerda configurar las variables en Vercel');
}

// 5. Verificar páginas principales
console.log('\n📄 Verificando páginas principales...');
const pages = [
  'app/layout.tsx',
  'app/(auth)/login/page.tsx',
  'app/(dashboard)/dashboard/page.tsx',
  'app/(dashboard)/dashboard/analytics/page.tsx',
  'app/(dashboard)/dashboard/campaigns/page.tsx',
  'app/(dashboard)/dashboard/influencers/page.tsx',
  'app/(dashboard)/dashboard/metrics/page.tsx',
  'app/(dashboard)/dashboard/metrics/new/page.tsx',
];

pages.forEach(page => {
  const exists = fs.existsSync(path.join(process.cwd(), page));
  checks.push({ name: page, status: exists });
  console.log(exists ? `  ✅ ${page}` : `  ❌ ${page} FALTA`);
});

// 6. Verificar migraciones de Supabase
console.log('\n🗄️  Verificando migraciones de Supabase...');
const migrations = [
  'supabase/migrations/001_initial_schema.sql',
  'supabase/migrations/002_seed_data.sql',
];

migrations.forEach(migration => {
  const exists = fs.existsSync(path.join(process.cwd(), migration));
  checks.push({ name: migration, status: exists });
  console.log(exists ? `  ✅ ${migration}` : `  ❌ ${migration} FALTA`);
});

// Resumen
console.log('\n' + '='.repeat(60));
const passed = checks.filter(c => c.status).length;
const total = checks.length;
const percentage = ((passed / total) * 100).toFixed(1);

if (passed === total) {
  console.log(`✅ TODAS LAS VERIFICACIONES PASARON (${passed}/${total})`);
  console.log('\n🚀 Tu proyecto está listo para desplegar en Vercel!');
  console.log('\n📋 Próximos pasos:');
  console.log('   1. git add .');
  console.log('   2. git commit -m "feat: ready for deploy"');
  console.log('   3. git push');
  console.log('   4. Importa en vercel.com');
  console.log('\n📖 Ver guía completa: DEPLOY_AHORA.md');
} else {
  console.log(`⚠️  VERIFICACIÓN: ${passed}/${total} (${percentage}%)`);
  console.log(`\n❌ ${total - passed} problemas encontrados:`);
  checks.filter(c => !c.status).forEach(c => {
    console.log(`   • ${c.name}`);
  });
  console.log('\n🔧 Soluciona los problemas antes de desplegar');
}

console.log('='.repeat(60) + '\n');

// Exit code
process.exit(passed === total ? 0 : 1);
