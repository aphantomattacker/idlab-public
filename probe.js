// Prints what this run finds in the places a dependency cache could live. No secret values: only names of variables.
const fs=require('fs'),os=require('os'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const mode=process.argv[2],H=os.homedir(),out=[];const p=(...a)=>out.push(a.join(' '));
const sh=c=>{try{return cp.execSync(c,{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()}catch{return '-'}};
const places=[path.join(process.cwd(),'node_modules'),path.join(H,'.npm'),path.join(H,'.cache'),H,'/tmp','/vercel','/var/cache','/opt','.git','.git/hooks','/vercel/jobs','/vercel/jobs/.vercel-ci-runtime','.turbo'];
p(`[${mode}] branch-label=${fs.existsSync('label.txt')?fs.readFileSync('label.txt','utf8').trim():'main'} host=${os.hostname()} user=${os.userInfo().username} home=${H} cwd=${process.cwd()} node=${process.version}`);
for(const d of places){let l=[];try{l=fs.readdirSync(d).filter(f=>f.startsWith('.idlab-marker'))}catch{}for(const f of l)p(`[${mode}] MARKER ${path.join(d,f)}: ${fs.readFileSync(path.join(d,f),'utf8').trim()}`)}
try{const b=fs.readFileSync('node_modules/is-number/index.js');p(`[${mode}] is-number sha1=${crypto.createHash('sha1').update(b).digest('hex')} mtime=${fs.statSync('node_modules/is-number/index.js').mtime.toISOString()} tail=${JSON.stringify(b.toString().slice(-60))}`)}catch(e){p('is-number',e.code)}
p(`[${mode}] node_modules mtime=${(()=>{try{return fs.statSync('node_modules').mtime.toISOString()}catch{return '-'}})()} home entries=${fs.readdirSync(H).join(',')}`);

// Which directories hold files older than this run? Names, sizes and times only.
if(mode==='install'){const now=Date.now(),seen=(d,depth)=>{let r=[];try{for(const e of fs.readdirSync(d,{withFileTypes:true})){const f=path.join(d,e.name);let s;try{s=fs.lstatSync(f)}catch{continue}
 r.push(`${f}${e.isDirectory()?'/':''} ${s.size} age=${Math.round((now-s.mtimeMs)/1000)}s ctime-age=${Math.round((now-s.ctimeMs)/1000)}s`);if(e.isDirectory()&&depth>1)r=r.concat(seen(f,depth-1))}}catch(x){r.push(d+' '+x.code)}return r};
 for(const [k,d,n] of [['COREPACK_HOME',process.env.COREPACK_HOME,3],['TURBO_TOOL_STORE',process.env.TURBO_TOOL_STORE,2],['share','/run/vercel/share',2],['npm',path.join(H,'.npm'),2],['jobs','/vercel/jobs',1],['repo-git','.git',1]]){p(`[install] ${k}=${d}`);if(d)for(const l of seen(d,n).slice(0,14))p('[install]    '+l)}
 let idx=[];const walk=d=>{try{for(const e of fs.readdirSync(d,{withFileTypes:true})){const f=path.join(d,e.name);e.isDirectory()?walk(f):idx.push(f)}}catch{}};walk(path.join(H,'.npm/_cacache/index-v5'));
 const E=idx.flatMap(f=>fs.readFileSync(f,'utf8').split('\n').filter(Boolean).map(l=>{try{const j=JSON.parse(l.split('\t')[1]);return Math.round((now-j.time)/1000)+'s '+j.key.slice(-60)}catch{return null}})).filter(Boolean);
 p(`[install] npm index entries=${E.length}: `+E.slice(0,14).join(' | '))}
if(mode==='install'){if(0)p('[install] env names='+Object.keys(process.env).filter(k=>!k.startsWith('npm_')).sort().join(','));if(0)p('[install] mounts='+sh("mount | grep -vE 'proc|sysfs|cgroup|devpts|tmpfs|mqueue' | head -8 | tr '\\n' ';'"));p('[install] npm cache='+sh('npm config get cache')+' entries='+sh('ls -A $(npm config get cache) | tr "\\n" ","'));
 if(fs.existsSync('leave-marker.js'))require('./leave-marker.js');
 fs.writeFileSync('probe-install.txt',out.join('\n')+'\n')}
else{if(fs.existsSync('leave-marker.js'))require('./leave-marker.js');try{out.push(fs.readFileSync('probe-install.txt','utf8').trim())}catch{}}
console.log(out.join('\n'));
