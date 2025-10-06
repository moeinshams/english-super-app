module.exports = {
  apps: [
    {
      name: 'lingimo',
      cwd: '/root/english-super-app', // your app directory
      script: 'node_modules/next/dist/bin/next',
      args: 'start',
      env: {
        NODE_ENV: 'production',
        PORT: '3000',   // 👈 Add this so Next.js binds to port 3000
        NEXTAUTH_SECRET: 'FfxPc54Zr/9z4b6ylzgfkP9mZcG8zgpmMZAtYv8KGw0=',
        NEXTAUTH_URL: 'https://lingimo.com',
        NEXTAUTH_DEBUG: 'true',
        DATABASE_URL: 'postgresql://lingimo_user:LingimoSecurePassword123!@193.141.64.244:5432/lingimo_db'
      }
    }
  ]
};
