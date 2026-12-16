'use strict';
const by=id=>document.getElementById(id);
let open='default', busy=false;
const status=s=>{by('status').textContent=s};
async function api(path,body){
 const r=await fetch('/api/'+path,body===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
 let data;try{data=await r.json()}catch{throw Error('Local backend not available. Run python3 brain_server.py.')}
 if(!r.ok)throw Error(data.error||'Request failed');return data;
}
async function load(id){
 const data=await api('memory?project='+encodeURIComponent(id));
 open=id;by('project').value=id;
 by('notes').replaceChildren(...data.notes.map(x=>{const li=document.createElement('li');li.textContent=x;return li}));
 status('Open project: '+open);
}
const act=(id,fn)=>by(id).onclick=()=>Promise.resolve().then(fn).catch(e=>status(e.message));
act('load',async()=>{if(busy)return;await load(by('project').value);by('task').value='';by('note').value='';by('result').textContent='';by('consent').checked=false;by('copy').disabled=true;});
act('save',async()=>{await api('memory',{project:open,notes:[by('note').value]});by('note').value='';await load(open);status('Saved to '+open)});
act('export',async()=>{const data=await api('memory?project='+encodeURIComponent(open));const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download=open+'-memory.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)});
by('import').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>50000)throw Error('File exceeds 50 KB');const data=JSON.parse(await f.text());if(data.version!==1)throw Error('Unsupported memory file');await api('memory',{project:open,notes:data.notes});await load(open);status('Imported into '+open);}catch(err){status(err.message)}finally{e.target.value=''}};
act('run',async()=>{if(busy)return;if(!by('consent').checked)throw Error('Approve sending this task and its project notes first.');
 busy=true;by('run').disabled=true;by('copy').disabled=true;const project=open;
 try{const x=await api('review',{project,task:by('task').value,consent:true});by('result').textContent=x.review;status('Review completed for '+project+'. Nothing was saved.');by('copy').disabled=false;}
 finally{busy=false;by('run').disabled=false;by('consent').checked=false;}
});
act('copy',()=>{by('note').value=by('result').textContent.slice(0,2000);by('note').focus();status('Draft only. Edit it and press Save to project.');});
load(open).then(()=>{by('memory').disabled=false;by('review').disabled=false}).catch(e=>status(e.message));
