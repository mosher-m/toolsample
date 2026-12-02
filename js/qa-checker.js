/* Qa checker demo. Fictional sample data; see README. */
{
const {$,esc,copy}=window.MM;
const rub=[['R1',"Harbor & Pine allows convenience termination on 60 days' notice",'pass','Matches §14.2.'],['R2','Quillfeather permits termination for cause only','fail','Response claims convenience termination on 30 days; §9.1 allows termination for cause only.'],['R3',"Brightwater requires 90 days' notice",'pass','Matches the agreement.'],['R4','Brightwater fee is 15% of the remaining annual minimum','flag','Response says 15% of contract value, so the base amount is wrong.'],['R5','Every row cites its section','fail','The Brightwater row has no citation.']];
const vlab={pass:'Pass',fail:'Fail',flag:'Partial'};
const wait=(ms,inst)=>inst?Promise.resolve():new Promise(r=>setTimeout(r,ms));
let running=false;
async function run(inst){
if(running)return;running=true;$('#mbgo').disabled=true;
const size=+$('#mbsz').value;
const pace=Math.min(2000,Math.max(200,+$('#mbpace').value||800));
const log=[];const t0=performance.now();
const L=m=>{const t=inst?'':((performance.now()-t0)/1000).toFixed(1).padStart(5)+'s  ';log.push(t+m);$('#mblog').textContent=log.join('\n');$('#mblog').scrollTop=1e6};
const S=i=>document.querySelectorAll('.st').forEach((e,j)=>{e.className='st'+(j<i?' done':j===i?' on':'')});
if(!inst)$('#mbres').innerHTML='<p class="small">Waiting for verdicts.</p>';
S(0);L(`Loaded rubric: ${rub.length} items`);await wait(pace/2,inst);
S(1);const b=[];for(let i=0;i<rub.length;i+=size)b.push(rub.slice(i,i+size));
L(`Split into ${b.length} batches of up to ${size} to fit the context window`);await wait(pace/2,inst);
S(2);
for(let i=0;i<b.length;i++){
const ids=b[i].map(r=>r[0]).join(', ');
L(`-> Provider A  batch ${i+1}/${b.length} (${ids})`);await wait(pace,inst);
if(i===1){L('<- 429 rate limited by Provider A');L(`   waiting ${pace} ms, retrying on Provider B`);await wait(pace,inst);L(`-> Provider B  batch ${i+1}/${b.length} (${ids})`);await wait(pace,inst)}
L(`<- 200 OK  ${b[i].length} verdict${b[i].length>1?'s':''}`);
if(i<b.length-1){L(`   pacing ${pace} ms`);await wait(pace,inst)}
}
S(3);L('Merged verdicts; every rubric item scored once');await wait(pace/2,inst);
const sc=rub.reduce((a,r)=>a+(r[2]==='pass'?1:r[2]==='flag'?.5:0),0);
L(`Report ready: ${sc} / ${rub.length}, sent for human review`);
document.querySelectorAll('.st').forEach(e=>{e.className='st done'});
$('#mbres').innerHTML=`<p style="margin:0 0 8px"><b>${sc} / ${rub.length}</b> <span class="small">before human review</span></p><div class="scroll"><table><thead><tr><th>Rubric item</th><th>Verdict</th><th>Reason</th></tr></thead><tbody>${rub.map(r=>`<tr><td><b>${r[0]}</b> ${esc(r[1])}</td><td><span class="chip ${r[2]}">${vlab[r[2]]}</span></td><td>${esc(r[3])}</td></tr>`).join('')}</tbody></table></div>`;
running=false;$('#mbgo').disabled=false;
}
$('#mbgo').addEventListener('click',()=>run(false));
run(true);
}
