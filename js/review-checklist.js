/* Checklist demo. Fictional sample data; see README. */
{
const {$,esc,copy}=window.MM;
const stages=[['Prompt',['Answer is unique and verifiable','Every constraint is necessary','Scope and time frame are unambiguous','Fails at least one frontier model run']],['Golden answer',['Every claim cites a source','Primary sources used where available','Format matches the prompt','Rows are internally consistent']],['Rubric',['One item per checkable fact','Each item is atomic','No item rewards formatting alone','Partial-credit rules are stated']]];
const total=stages.reduce((a,s)=>a+s[1].length,0);
const start=['0-0','0-1','0-2','1-0','1-2'];
let done=new Set(start);
function ckRender(){
$('#ck').innerHTML=stages.map(([n,items],i)=>`<div class="stage"><h4><span>Stage ${i+1}: ${n}</span><span class="small" id="cs${i}"></span></h4>${items.map((t,j)=>`<label class="ck"><input type="checkbox" data-k="${i}-${j}"${done.has(i+'-'+j)?' checked':''}><span>${t}</span></label>`).join('')}</div>`).join('');
ckCount();
}
function ckCount(){
$('#ckp').style.width=(done.size/total*100)+'%';
$('#ckn').textContent=`${done.size} of ${total} checked`;
stages.forEach((s,i)=>{$('#cs'+i).textContent=s[1].filter((_,j)=>done.has(i+'-'+j)).length+' of '+s[1].length});
}
function remaining(){
const lines=[];
stages.forEach(([n,items],i)=>items.forEach((t,j)=>{if(!done.has(i+'-'+j))lines.push(`- ${n}: ${t}`)}));
return lines.length?'Still to check before approval:\n'+lines.join('\n'):'All checks complete.';
}
$('#ck').addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;e.target.checked?done.add(k):done.delete(k);ckCount();$('#ckout').textContent=remaining()});
$('#ckgo').addEventListener('click',e=>{const t=remaining();$('#ckout').textContent=t;copy(t,e.currentTarget)});
$('#ckrs').addEventListener('click',()=>{done=new Set(start);ckRender();$('#ckout').textContent=remaining()});
ckRender();
$('#ckout').textContent=remaining();
}
