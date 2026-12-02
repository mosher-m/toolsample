/* Screening parser demo. Fictional sample data; see README. */
{
const {$,esc,copy}=window.MM;
const cands=[{n:'Dana Whitfield',y:8,e:true,d:'JD',s:'Negotiated supplier MSAs for a regional distributor.'},{n:'Marcus Oyelaran',y:4,e:true,d:'JD',s:'In-house counsel at a software company.'},{n:'Lena Sorensen',y:11,e:false,d:'LL.M.',s:'Between roles since June; previously procurement counsel.'},{n:'Arjun Mehta',y:6,e:true,d:'LL.B.',s:'Manufacturing contracts lead.'}];
function parse(spec){
const out=[];
spec.split(/(?<=[.!?])\s+|\n+/).map(s=>s.trim()).filter(Boolean).forEach(s=>{let m;
if(/\b(preferred|ideally|should|able to|nice to have)\b/i.test(s))out.push({k:'judge',t:s});
else if((m=s.match(/(\d+)\+?\s*years?/i)))out.push({k:'years',n:+m[1],t:`At least ${m[1]} years of relevant experience`});
else if(/currently employed/i.test(s))out.push({k:'emp',t:'Currently employed'});
else if(/\b(JD|J\.D\.)/.test(s)){const eq=/equivalent/i.test(s);out.push({k:'deg',eq,t:'JD'+(eq?' or equivalent':'')})}
else out.push({k:'judge',t:s});
});
return out;
}
function check(c,r){
if(r.k==='years')return c.y>=r.n?['pass',`${c.y} yrs`]:['fail',`${c.y} yrs, needs ${r.n}`];
if(r.k==='emp')return c.e?['pass','Employed']:['fail','Not employed'];
if(r.k==='deg')return c.d==='JD'?['pass','JD']:(r.eq&&c.d?['flag',`${c.d}: equivalent?`]:['fail',c.d||'No degree']);
return null;
}
function screen(){
const rs=parse($('#spec').value);
const auto=rs.filter(r=>r.k!=='judge'),judge=rs.filter(r=>r.k==='judge');
$('#rules').innerHTML=`<div><p class="ph">Checked automatically</p><ul>${auto.map(r=>`<li>${esc(r.t)}</li>`).join('')||'<li>None found</li>'}</ul></div><div><p class="ph">Left for a reviewer</p><ul>${judge.map(r=>`<li>${esc(r.t)}</li>`).join('')||'<li>None</li>'}</ul></div>`;
$('#cands').innerHTML=cands.map(c=>{
const res=auto.map(r=>check(c,r));
const out=res.some(x=>x[0]==='fail')?['fail','Screen out']:res.some(x=>x[0]==='flag')?['flag','Reviewer confirms flag']:['pass','Advance to reviewer'];
return `<tr><td><b>${esc(c.n)}</b><br><span class="small">${esc(c.s)}</span></td><td>${res.map(x=>`<span class="chip ${x[0]}">${esc(x[1])}</span>`).join('')||'<span class="small">No automatic checks</span>'}</td><td><span class="chip ${out[0]}">${out[1]}</span></td></tr>`;
}).join('');
}
$('#scgo').addEventListener('click',screen);
screen();
}
