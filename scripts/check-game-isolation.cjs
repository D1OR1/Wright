// Playwright regression for a local production build. No fault hooks are shipped in the app.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const origin=process.env.WRIGHT_TEST_ORIGIN||'http://127.0.0.1:3044';
if(new URL(origin).hostname!=='127.0.0.1') throw new Error('Run against a local build only.');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
for(const mode of ['control','unsupported','renderer']){
 const p=await b.newPage({viewport:{width:900,height:900}});const uncaught=[];p.on('pageerror',e=>uncaught.push(e.message));
 await p.addInitScript(mode=>{
   const orig=HTMLCanvasElement.prototype.getContext;const stats=window.__gameCheck={probe:0,passed:0,renderer:0,denied:0};
   HTMLCanvasElement.prototype.getContext=function(kind,...args){
     if(!['webgl2','webgl','experimental-webgl'].includes(kind))return orig.call(this,kind,...args);
     if(!this.isConnected&&kind==='webgl2'){
       stats.probe++;const ctx=mode==='unsupported'?null:orig.call(this,kind,...args);
       if(ctx)stats.passed++;return ctx;
     }
     if(this.closest('section[aria-label="NEON VOID"]')){
       stats.renderer++;if(mode==='renderer'){stats.denied++;return null;}
     }
     return orig.call(this,kind,...args);
   };
 },mode);
 const counts=()=>p.evaluate(()=>({...window.__gameCheck}));
 const game=p.getByRole('region',{name:'NEON VOID',exact:true});
 const fallback=game.getByText(/NEON VOID 暂时无法运行/);
 const unsupported=game.getByText(/当前浏览器无法启动 WebGL 2/);
 await p.goto(origin);
 assert.deepEqual(await counts(),{probe:0,passed:0,renderer:0,denied:0});
 await game.getByRole('button',{name:'加载游戏'}).click();
 if(mode==='control'){
   await game.locator('canvas').waitFor();await game.getByRole('button',{name:/START GAME/}).waitFor();
   await p.waitForFunction(() => window.__gameCheck.renderer > 0);
 }else if(mode==='unsupported'){await unsupported.waitFor();}
 else{await fallback.waitFor();assert.equal(await unsupported.count(),0);}
 const initial=await counts();assert.equal(initial.probe,1);
 if(mode==='unsupported')assert.deepEqual(initial,{probe:1,passed:0,renderer:0,denied:0});
 else {assert.equal(initial.passed,1);assert(initial.renderer>0);assert.equal(initial.denied,mode==='renderer'?initial.renderer:0);}
 await p.getByRole('button',{name:'所有文档',exact:true}).click();
 await p.getByRole('region',{name:'所有文档'}).getByText(/文档区正在维护/).waitFor();
 await p.getByRole('button',{name:'主页',exact:true}).click();
 await p.getByRole('heading',{name:/你好，我是/}).waitFor();
 if(mode==='renderer')await fallback.waitFor();
 const afterTabs=await counts();assert.equal(afterTabs.probe,1);
 if(mode==='renderer'){assert(afterTabs.denied>initial.denied);assert.equal(await unsupported.count(),0);}
 if(mode!=="control") assert(!await game.getByText(/正在装载/).isVisible());
 await p.getByRole('link',{name:/进入进化实验室/}).click();await p.getByRole('heading',{name:'进化实验室',exact:true}).waitFor();
 assert.deepEqual(uncaught,[]);console.log(JSON.stringify({mode,initial,afterTabs}));await p.close();
}
}finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
