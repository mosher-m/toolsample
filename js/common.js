/* Shared helpers for every demo on the page. */
window.MM=(()=>{
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function copy(text,btn){const o=btn.textContent;try{await navigator.clipboard.writeText(text);btn.textContent='Copied'}catch(e){btn.textContent='Select the text to copy'}setTimeout(()=>{btn.textContent=o},1600)}
return {$,esc,copy};
})();
