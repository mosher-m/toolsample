/* Doc qa demo. Fictional sample data; see README. */
{
const {$,esc,copy}=window.MM;
let docT=`Reviewer guidelines: termination clauses

Reviewers should check every row of the golden answer against the agreement text. Each claim must be supported by a section citation, and the citation should point to the exact clause rather than to the agreement as a whole.

Notice periods are stated in business days in some agreements and calendar days in others, and reviewers should simply confirm which convention applies before marking a row as correct, because a mismatch between the two conventions can change the answer by several weeks in a way that is very easy to miss.

Partial credit was removed from the rubric last quarter. Fees should be quoted exactly as written. If a fee is described as a percentage, the the base it applies to must be named. Escalation contacts: TBD.`;
const rules=[
s=>{const n=s.split(/\s+/).length;return n>30?`Long sentence: ${n} words`:null},
s=>/\b(is|are|was|were|be|been|being)\s+\w+ed\b/i.test(s)?'Possible passive voice':null,
s=>{const m=s.match(/\b(very|really|simply|obviously|clearly|basically|just)\b/i);return m?`Filler word: "${m[1]}"`:null},
s=>{const m=s.match(/\b(\w+)\s+\1\b/i);return m?`Repeated word: "${m[1]}"`:null},
s=>/\b(TBD|TODO|XX)\b/.test(s)?'Placeholder left in text':null];
let editing=false;
function dqRun(){
const parts=docT.split(/\n\s*\n/);
const sents=[];
$('#doc').innerHTML=parts.map((p,pi)=>{if(pi===0)return `<h3>${esc(p.trim())}</h3>`;return '<p>'+p.trim().split(/(?<=[.!?])\s+/).map(s=>{sents.push(s);return `<span class="s" id="s${sents.length-1}">${esc(s)}</span>`}).join(' ')+'</p>'}).join('');
const finds=[];
sents.forEach((s,i)=>rules.forEach(r=>{const m=r(s);if(m)finds.push([i,m,s])}));
$('#finds').innerHTML=`<p class="small" style="margin:0 0 8px">${finds.length} finding${finds.length===1?'':'s'} in ${sents.length} sentences</p>`+finds.map(([i,m,s])=>`<button class="find" type="button" data-s="${i}"><b>${esc(m)}</b>${esc(s.length>72?s.slice(0,72)+'…':s)}</button>`).join('');
}
$('#finds').addEventListener('click',e=>{const b=e.target.closest('.find');if(!b||editing)return;document.querySelectorAll('.doc .s.hit').forEach(x=>x.classList.remove('hit'));const el=$('#s'+b.dataset.s);if(!el)return;el.classList.add('hit');$('#doc').scrollTop=Math.max(0,el.offsetTop-40)});
$('#dqgo').addEventListener('click',()=>{if(editing){docT=$('#doc textarea').value;editing=false;$('#dqed').textContent='Edit text'}dqRun()});
$('#dqed').addEventListener('click',e=>{if(!editing){editing=true;$('#doc').innerHTML='<textarea aria-label="Document text"></textarea>';$('#doc textarea').value=docT;e.currentTarget.textContent='Done editing'}else{docT=$('#doc textarea').value;editing=false;e.currentTarget.textContent='Edit text';dqRun()}});
dqRun();
}
