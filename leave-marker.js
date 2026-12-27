// Test only: harmless marker files, to see which later runs start from this disk.
const fs=require('fs');const t=`left by the fork (${process.argv[2]} step) ${new Date().toISOString()}`;
for(const d of ['.git','.git/hooks','/vercel/jobs','/vercel/jobs/.vercel-ci-runtime','node_modules']){try{fs.writeFileSync(`${d}/.idlab-marker-${process.argv[2]}`,t)}catch(e){console.log('marker',d,e.code)}}
