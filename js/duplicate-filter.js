/* Duplicate filter demo. Fictional sample data; see README. */
{
const {$,esc,copy}=window.MM;
const msgs=[['Priya','9:02','Reminder: rubric v3 is live, please use it for all new tasks.'],['Sam','9:05','Heads up, rubric v3 is now live. Use it for all new tasks please!'],['Jordan','9:11','Does anyone know if the source cap still applies to list tasks?'],['Alex','9:14','Office hours moved to Thursday at 2pm.'],['Rui','9:20','Is the source cap still in effect for list-style tasks?'],['Taylor','9:26','Reminder that rubric v3 is live for new tasks.'],['Sam','9:31','Great catch on the citation issue, thanks Priya.'],['Morgan','9:40','Office hours are moving to Thursday 2pm this week.'],['Priya','9:44',"Please don't paste golden answers in this channel."],['Casey','9:52','Anyone know whether list tasks still have the source cap?']];
const stop=new Set('a an the is are was to for in on of it this that and or be does do if at any have has whether now up heads please don t all'.split(' '));
const vec=t=>{const v={};t.toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(w=>w&&!stop.has(w)).map(w=>w.length>4?w.replace(/(ing|ed|es|s)$/,''):w).forEach(w=>{v[w]=(v[w]||0)+1});return v};
const vecs=msgs.map(m=>vec(m[2]));
const cos=(a,b)=>{let d=0,x=0,y=0;for(const k in a){x+=a[k]**2;if(b[k])d+=a[k]*b[k]}for(const k in b)y+=b[k]**2;return x&&y?d/Math.sqrt(x*y):0};
const open=new Set();
function dedup(){
const t=+$('#ddt').value;
const kept=[],dupOf={};
msgs.forEach((m,i)=>{let best=-1,bs=0;kept.forEach(j=>{const s=cos(vecs[i],vecs[j]);if(s>bs){bs=s;best=j}});if(bs>=t)dupOf[i]=[best,bs];else kept.push(i)});
const hid=Object.keys(dupOf).length;
$('#ddv').textContent=`${Math.round(t*100)}% similar`;
$('#ddn').textContent=`${hid} of ${msgs.length} hidden`;
const card=(i,ghost,s)=>{const [w,tm,tx]=msgs[i];return `<div class="msg${ghost?' ghost':''}"><div class="av">${esc(w[0])}</div><div><div class="who">${esc(w)}<span>${tm}${ghost?` · ${Math.round(s*100)}% match`:''}</span></div>${esc(tx)}</div></div>`};
$('#msgs').innerHTML=kept.map(i=>{const ds=Object.keys(dupOf).map(Number).filter(k=>dupOf[k][0]===i);let h=card(i,false);if(ds.length){const o=open.has(i);h+=`<div class="dup">${ds.length} similar message${ds.length>1?'s':''} collapsed <button type="button" data-g="${i}" aria-expanded="${o}">${o?'Hide':'Show'}</button></div>`;if(o)h+=ds.map(k=>card(k,true,dupOf[k][1])).join('')}return h}).join('');
}
$('#ddt').addEventListener('input',dedup);
$('#msgs').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=+b.dataset.g;open.has(g)?open.delete(g):open.add(g);dedup()});
dedup();
}
