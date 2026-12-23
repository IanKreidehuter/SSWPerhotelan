let off=[];
export function stop(){off.forEach(f=>f());off=[]}
export async function start(root){
 stop();if(document.documentElement.classList.contains('no-anim')||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 try{
  const [{gsap},{ScrollTrigger},m,{default:Lenis}]=await Promise.all([import('gsap'),import('gsap/ScrollTrigger'),import('motion'),import('lenis')]);
  if(!root.isConnected)return;stop();
  gsap.registerPlugin(ScrollTrigger);
  const lenis=new Lenis(),tick=t=>lenis.raf(t*1000);lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);
  off.push(()=>{gsap.ticker.remove(tick);lenis.destroy()});
  const ctx=gsap.context(()=>root.querySelectorAll('h1,h2').forEach(h=>gsap.from(split(h),{opacity:0,y:14,stagger:.05,scrollTrigger:{trigger:h,start:'top 90%',once:true}})),root);
  off.push(()=>ctx.revert());
  root.querySelectorAll('.card').forEach((c,i)=>off.push(m.inView(c,()=>{m.animate(c,{opacity:[0,1],y:[16,0]},{delay:Math.min(i,4)*.06})})));
  const sel=root.querySelectorAll('.card');
  if(matchMedia('(hover:hover)').matches)off.push(m.hover(sel,e=>{m.animate(e,{scale:1.01});return()=>m.animate(e,{scale:1})}));
  off.push(m.press(sel,e=>{m.animate(e,{scale:.99});return()=>m.animate(e,{scale:1})}));
 }catch(e){console.warn('Animasi tidak aktif',e.message)}
}
function split(h){
 const c=h.cloneNode(true);c.querySelectorAll('rt').forEach(r=>r.remove());h.setAttribute('aria-label',c.textContent);
 const out=[],span=x=>{const s=document.createElement('span');s.style.display='inline-block';s.setAttribute('aria-hidden','true');s.append(x);out.push(s);return s};
 const seg=new Intl.Segmenter('ja',{granularity:'word'});
 [...h.childNodes].forEach(n=>{
  if(n.nodeType!==3){const s=span(n.cloneNode(true));n.replaceWith(s);return}
  const parts=h.lang==='ja'?[...seg.segment(n.data)].map(x=>x.segment):n.data.split(/(\s+)/);
  n.replaceWith(...parts.map(p=>/^\s*$/.test(p)?p:span(p)));
 });return out;
}
