const GA='G-R3X258TVFT';
function analytics(){if(window.gtag)return;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
gtag('js',new Date());gtag('config',GA);const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.appendChild(s)}
const ck=document.getElementById('ck');let v=null;try{v=localStorage.getItem('cookies')}catch(e){}
if(v==='si')analytics();else if(v!=='no')ck.hidden=false;
function elegir(x){try{localStorage.setItem('cookies',x)}catch(e){}ck.hidden=true;
if(x==='si'){window['ga-disable-'+GA]=false;analytics()}else window['ga-disable-'+GA]=true}
document.getElementById('si').onclick=()=>elegir('si');document.getElementById('no').onclick=()=>elegir('no');
document.getElementById('pref').onclick=()=>ck.hidden=false;
const b=document.getElementById('c');
if(b){const pre=document.getElementById('p');b.onclick=async()=>{let ok=true;
try{await navigator.clipboard.writeText(pre.textContent)}catch(e){const r=document.createRange();r.selectNodeContents(pre);const s=getSelection();s.removeAllRanges();s.addRange(r);ok=document.execCommand('copy')}
b.textContent=ok?'¡Copiado!':'Texto seleccionado, cópialo';
if(ok&&window.gtag&&!window['ga-disable-'+GA])gtag('event','copiar_prompt',{prompt:b.dataset.id});
setTimeout(()=>b.textContent='Copiar',2500)}}
