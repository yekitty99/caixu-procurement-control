const fs=require('node:fs');
const path=require('node:path');
const root=__dirname;
fs.mkdirSync(path.join(root,'design-demos'),{recursive:true});
const tabler=fs.readFileSync(path.join(root,'node_modules/@tabler/core/dist/css/tabler.min.css'),'utf8').replace(/\/\*# sourceMappingURL=.*?\*\//g,'');
const css=fs.readFileSync(path.join(root,'assets/dashboard.css'),'utf8');
const js=fs.readFileSync(path.join(root,'assets/dashboard.js'),'utf8');
const license=fs.readFileSync(path.join(root,'assets/Tabler-LICENSE.txt'),'utf8');
const variants=[['workspace','日常采购工作台','左侧导航与订单台账，适合日常采购演示。'],['command','采购运营大屏','深色全景与横向履约链路，适合运营展示。'],['executive','经营决策总览','横向导航与开放式版面，适合经营汇报。']];
variants.forEach((v,i)=>{
 const html='<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>采序 · '+v[1]+'</title><style>'+tabler+'</style><style>'+css+'</style></head><body class="'+v[0]+'"><div id="app"></div><script>'+js+'</script></body></html>';
 fs.writeFileSync(path.join(root,'design-demos/dir-'+(i+1)+'.html'),'<!-- Tabler license: '+license+' -->'+html);
});
const backup=[['采购经营简报','细线分区与经营条目，适合定期汇报。','paper'],['履约流程看板','按执行阶段分栏，适合项目采购。','flow'],['极简预算台账','预算数字与部门对照，适合支出核查。','minimal']];
const mini=[
 '<div class="mini paper"><span>采购经营简报 / 2026年11月</span><h2>支出有序，交付可见。</h2><div class="mini-metrics"><strong>128.64<small> 万元支出</small></strong><strong>12<small> 单待审</small></strong></div><p>采购支出　　预算执行　　供应商表现</p><hr><p>金属材料 39.7%　　电子元件 26.1%</p></div>',
 '<div class="mini flow"><h2>采购履约看板</h2><p>每一个订单，都有下一步。</p><div class="columns">'+['待审批','待下单','执行中','已完成'].map((n,j)=>'<div><b>'+n+'</b><article>PO-112'+j+'<br><br>¥ 86,400</article></div>').join('')+'</div></div>',
 '<div class="mini minimal"><span>采序 / 预算台账</span><h2>预算使用 64.3%</h2><div class="budget-mini"><i></i></div>'+['生产一部　　¥ 512,400','研发中心　　¥ 336,400','设备工程部　¥ 213,600','行政运营部　¥ 224,000'].map(n=>'<p>'+n+'</p>').join('')+'</div>'
];
const galleryCSS='*{box-sizing:border-box}body{margin:0;padding:34px;background:#edf1ef;color:#203a32;font:14px Segoe UI,Microsoft YaHei,sans-serif}h1{font-size:28px;margin:0 0 14px}body>p{color:#566b62;margin-bottom:26px}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.tile{overflow:hidden;background:white;border-radius:10px;border:1px solid #d8e2db}.preview{height:278px;overflow:hidden;background:#fff;pointer-events:none}iframe{width:1440px;height:1050px;border:0;transform:scale(.30);transform-origin:top left}.info{padding:19px}.info h2{font-size:17px;margin:0 0 10px}.info p{color:#526a60;line-height:1.7;font-size:13px;min-height:44px}a{color:#206348;display:inline-block;padding:9px 0;min-height:44px;font-weight:600}.mini{height:100%;padding:25px;font-size:12px}.mini h2{font-size:29px;font-weight:500}.paper{background:#f7f5ee;color:#363a2d;font-family:Georgia,Microsoft YaHei,serif}.paper h2{font-size:32px;border-bottom:2px solid;padding-bottom:15px}.mini-metrics{display:flex;gap:40px}.mini-metrics strong{font-size:28px}.mini-metrics small{font-size:11px;font-weight:400}.flow{background:#142d34;color:#e4f3ee}.flow h2{font-size:22px}.flow p{color:#a9d0c5}.columns{display:flex;gap:9px;margin-top:24px}.columns>div{background:#22424b;flex:1;padding:10px;border-top:3px solid #5dc5a6}.columns article{padding:12px 2px;margin-top:14px;background:#31545c;font-size:11px}.minimal h2{font-size:31px}.budget-mini{height:11px;background:#eee}.budget-mini i{display:block;width:64.3%;height:100%;background:#39546e}.minimal p{border-bottom:1px solid #ddd;padding:8px 0;font-size:12px;margin:0}.note{color:#64776e;font-size:12px;margin-top:25px}@media(max-width:1000px){.grid{grid-template-columns:1fr 1fr}}@media(max-width:650px){body{padding:22px 16px}.grid{grid-template-columns:1fr}h1{font-size:24px}}';
function gallery(prefix){return '<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>采序 · 采购中控设计方向</title><style>'+galleryCSS+'</style></head><body><h1>采购中控，从哪种视图开始？</h1><p>前三个为完整可交互初稿，后三个为备选缩略探索。所有数据均为虚构演示数据。</p><div class="grid">'+[...variants,...backup].map((v,i)=>'<article class="tile"><div class="preview">'+(i<3?'<iframe tabindex="-1" title="'+v[1]+'" src="'+prefix+'dir-'+(i+1)+'.html"></iframe>':mini[i-3])+'</div><div class="info"><h2>'+(i<3?'方向 '+String.fromCharCode(65+i)+' · '+v[1]:'备选 '+(i-2)+' · '+v[0])+'</h2><p>'+(i<3?v[2]:v[1])+'</p>'+(i<3?'<a href="'+prefix+'dir-'+(i+1)+'.html">打开完整初稿</a>':'<span>缩略探索，可进一步展开</span>')+'</div></article>').join('')+'</div><p class="note">页面基于 Tabler 开源 UI 组件制作，样式已内嵌，完整初稿可离线打开。</p></body></html>';}
fs.writeFileSync(path.join(root,'design-demos/thumbs.html'),gallery(''));
fs.copyFileSync(path.join(root,'design-demos/dir-1.html'),path.join(root,'index.html'));
fs.mkdirSync(path.join(root,'publish'),{recursive:true});
fs.copyFileSync(path.join(root,'index.html'),path.join(root,'publish/index.html'));
console.log('Built approved direction A as index.html; alternatives remain in design-demos/.');
