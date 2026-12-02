/* Audit desk demo. Fictional sample data; see README. */
{
const {$,esc,copy}=window.MM;
const dims=['Accuracy','Sourcing','Difficulty','Verifiability','Spec alignment','Clarity','Formatting'];
const rate=[4,2,4,4,3,4,5];
const tax=[['A','Factual error'],['B','Unsupported claim'],['C','Weak source'],['D','Ambiguous prompt'],['E','Spec violation'],['F','Rubric gap'],['G','Formatting']];
const fl={B:'Brightwater fee has no section citation.',F:'No rubric item checks the Quillfeather cure period.'};
const ad=$('#ad');
ad.innerHTML='<div class="ph">Quality ratings</div>'+dims.map((d,i)=>`<div class="dim"><span>${d}</span><div class="seg" data-i="${i}">${[1,2,3,4,5].map(n=>`<button type="button" aria-label="${d} ${n}" aria-pressed="${rate[i]===n}">${n}</button>`).join('')}</div></div>`).join('')+
'<div class="ph">Error flags</div>'+tax.map(([k,n])=>`<div class="fl"><label><input type="checkbox" id="f${k}"${fl[k]?' checked':''}><span><b>${k}</b> ${n}</span></label><input type="text" id="n${k}" aria-label="Note for ${n}" placeholder="Note for the writer" value="${esc(fl[k]||'')}"${fl[k]?'':' hidden'}></div>`).join('')+
'<div class="row" style="margin-top:10px"><button class="btn pri" id="adgo" type="button">Compile feedback</button><button class="btn" id="adcp" type="button">Copy</button></div><pre id="adout" style="margin-top:10px"></pre>';
function compile(){
const lo=Math.min(...rate);
const avg=(rate.reduce((a,b)=>a+b,0)/rate.length).toFixed(1);
const on=tax.filter(([k])=>$('#f'+k).checked);
let t=`Task audit: Supplier termination terms\nOverall ${avg} / 5. Focus first on ${dims[rate.indexOf(lo)].toLowerCase()} (${lo}/5).\n\n`+dims.map((d,i)=>`${d.padEnd(15)}${'■'.repeat(rate[i])}${'□'.repeat(5-rate[i])}  ${rate[i]}`).join('\n');
t+='\n\nFlags\n'+(on.length?on.map(([k,n])=>`[${k}] ${n}: ${$('#n'+k).value.trim()||'add a note'}`).join('\n'):'None');
$('#adout').textContent=t;
}
ad.addEventListener('click',e=>{const b=e.target.closest('.seg button');if(!b)return;const seg=b.parentElement;rate[+seg.dataset.i]=+b.textContent;seg.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));compile()});
ad.addEventListener('change',e=>{if(e.target.type==='checkbox'){const k=e.target.id.slice(1);$('#n'+k).hidden=!e.target.checked;compile()}});
ad.addEventListener('input',e=>{if(e.target.type==='text')compile()});
$('#adgo').addEventListener('click',compile);
$('#adcp').addEventListener('click',e=>copy($('#adout').textContent,e.currentTarget));
compile();
}
