'use client';
import {useEffect} from 'react';

// All original content is rendered and visible by default. Only intersecting
// nodes receive finite Web Animations; no stylesheet ever hides pending nodes.
const cards='.package-card,.home-package:not(.home-skeleton),.home-step,.home-reason,.home-time-card,.home-occasion-list a,.journey-package,.journey-service,.home-reviews blockquote,.info-card,.dashboard-kpi,.dashboard-panel:not(.chart-skeleton),.workspace-table-wrap,.dashboard-content .rounded-card,.package-detail-primary,.package-detail-panel,.auth-scene-wrap>.mx-auto,.home-stats>*,.contact-form-layout>.info-glass';
const headings='main h1:not(.sr-only),main h2:not(.sr-only)';
const frames='.journey-photos figure,.info-story figure,.package-detail-primary img,.home-package-image img,.package-card img';
const direction='.info-story>div:first-child,.info-story>figure,.contact-form-layout>*,.journey-copy,.journey-photos,.package-detail-copy,.packages-hero,.info-hero,.overview-header,.package-detail-hero';
const details='.home-kicker,.info-kicker,.eyebrow,.home-intro,.home-aside,.home-hero-description,.home-section-top>p,.info-heading>p:not(.info-kicker),.info-story>div>p:not(.info-kicker),.info-hero>p:not(.info-kicker),.home-actions>a,.info-actions>a,.journey-buttons>a,.info-button,.home-partner>a,.auth-scene-wrap form>button,.home-step-top .icon-action,.home-reason-top .icon-action,.info-card>.info-icon,.footer-column';
const selector=[cards,headings,frames,direction,details,'[data-reveal]'].join(',');
const easing='cubic-bezier(.22,1,.36,1)';

/** Hook shared by public pages and workspaces, including asynchronously added cards. */
export function useScrollReveal(){useEffect(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)');if(motion.matches||!('IntersectionObserver' in window)||!Element.prototype.animate)return;
 let disposed=false,scanFrame=0;const observed=new WeakSet<Element>(),seen=new WeakSet<Element>();const active=new Set<Animation>();const cleanups=new Set<()=>void>();const timers=new Set<ReturnType<typeof setTimeout>>();
 const initialLoader=document.documentElement.classList.contains('site-loader-running');const initialHero=initialLoader?document.querySelector('.home-hero'):null;
 const later=(fn:()=>void,ms:number)=>{const t=setTimeout(()=>{timers.delete(t);if(!disposed)fn()},ms);timers.add(t)};
 const animate=(el:Element,keyframes:Keyframe[],options:KeyframeAnimationOptions)=>{try{const animation=el.animate(keyframes,options);active.add(animation);const done=()=>{active.delete(animation);animation.cancel()};animation.onfinish=done;animation.oncancel=()=>active.delete(animation);later(()=>{if(active.has(animation))done()},1900);return animation}catch{return undefined}};
 // Overlay words are isolated from React's DOM and aria-hidden; original heading
 // remains in the document and in the accessibility tree throughout the effect.
 const words=(heading:HTMLElement,lines=false)=>{
  if(heading.closest('.dashboard-shell,.home-hero')||heading.querySelector('button,a,input,svg,[aria-hidden="true"]'))return false;
  const rect=heading.getBoundingClientRect();if(!rect.width||!rect.height||rect.bottom<0)return false;
  const walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);let pieces:{text:string;rect:DOMRect;style:CSSStyleDeclaration}[]=[];let node:Node|null;const maxPieces=lines?60:22;
  while((node=walker.nextNode())&&pieces.length<maxPieces){const text=node.textContent||'';const parent=node.parentElement;if(!parent||parent.closest('.sr-only,[aria-hidden=true]'))continue;const style=getComputedStyle(parent);for(const m of text.matchAll(/\S+/g)){const range=document.createRange();range.setStart(node,m.index!);range.setEnd(node,m.index!+m[0].length);const box=range.getBoundingClientRect();if(box.width&&box.height)pieces.push({text:m[0],rect:box,style});if(pieces.length>=maxPieces)break}}
  if(pieces.length<2||pieces.length>=maxPieces)return false;
  if(lines){const grouped:typeof pieces=[];for(const piece of pieces){const previous=grouped[grouped.length-1];if(previous&&Math.abs(previous.rect.top-piece.rect.top)<2&&previous.style.font===piece.style.font&&previous.style.color===piece.style.color){previous.text+=' '+piece.text;previous.rect=DOMRect.fromRect({x:previous.rect.x,y:previous.rect.y,width:piece.rect.right-previous.rect.left,height:Math.max(previous.rect.height,piece.rect.height)})}else grouped.push({...piece})}pieces=grouped;if(pieces.length<2)return false}
  const layer=document.createElement('div');layer.dataset.scrollRevealOverlay='';layer.setAttribute('aria-hidden','true');layer.style.cssText='position:fixed;inset:0;z-index:40;pointer-events:none;overflow:hidden';document.body.appendChild(layer);
  const headingAnim=animate(heading,[{opacity:0,offset:0},{opacity:0,offset:.88},{opacity:1,offset:1}],{duration:850,easing:'linear'});if(!headingAnim){layer.remove();return false}
  pieces.forEach((piece,i)=>{const outer=document.createElement('span'),inner=document.createElement('span');const r=piece.rect,s=piece.style;outer.style.cssText=`position:fixed;display:block;overflow:hidden;left:${r.left-2}px;top:${r.top-3}px;width:${r.width+5}px;height:${r.height+6}px;`;inner.textContent=piece.text;inner.style.cssText=`display:block;white-space:nowrap;font-family:${s.fontFamily};font-size:${s.fontSize};font-weight:${s.fontWeight};font-style:${s.fontStyle};font-stretch:${s.fontStretch};line-height:${s.lineHeight};letter-spacing:${s.letterSpacing};text-transform:${s.textTransform};color:${s.color};`;outer.appendChild(inner);layer.appendChild(outer);animate(inner,[{transform:lines?'translateY(16px)':'translateY(105%)',opacity:0},{transform:'translateY(0)',opacity:1}],{duration:550,delay:Math.min(i*(lines?100:45),270),easing,fill:'backwards'})});
  let removed=false;const cleanup=()=>{if(removed)return;removed=true;cleanups.delete(cleanup);window.removeEventListener('scroll',cleanup,true);window.removeEventListener('resize',cleanup);headingAnim.cancel();layer.remove()};cleanups.add(cleanup);window.addEventListener('scroll',cleanup,{capture:true,passive:true,once:true});window.addEventListener('resize',cleanup,{once:true});later(cleanup,850);return true;
 };
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;const el=entry.target as HTMLElement;observer.unobserve(el);if(seen.has(el))continue;seen.add(el);if(!el.isConnected||el.getBoundingClientRect().bottom<0||el.getClientRects().length===0)continue;
  if(initialHero?.contains(el)||el.closest('.home-hero'))continue;
  const reduceMobile=matchMedia('(max-width:767px), (pointer:coarse)').matches;const siblings=el.parentElement?Array.from(el.parentElement.children).filter(x=>x.matches(cards)||x.matches('.footer-column')||x.matches('.info-actions>a,.home-actions>a,.journey-buttons>a')):[];const index=Math.max(0,siblings.indexOf(el));const delay=Math.min(index,4)*100;
  el.dataset.revealed='true';
  if(el.matches(headings)){if(!words(el))animate(el,[{opacity:0,clipPath:'inset(0 100% 0 0)',transform:'translateY(12px)'},{opacity:1,clipPath:'inset(0 0% 0 0)',transform:'translateY(0)'}],{duration:700,easing});continue}
  if(el.matches(cards)){animate(el,[{opacity:0,transform:`translateY(${reduceMobile?26:48}px) scale(.88)`},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:700,delay,easing,fill:'backwards'});continue}
  if(el.matches(frames)){animate(el,[{opacity:0,clipPath:'inset(100% 0 0 0)',transform:'scale(1.08)'},{opacity:1,clipPath:'inset(0 0 0 0)',transform:'scale(1)'}],{duration:800,easing});continue}
  if(el.matches(direction)){const isTop=el.matches('.info-hero,.packages-hero,.overview-header,.package-detail-hero');const right=el.matches('.info-story>figure,.journey-photos,.contact-form-layout>*:nth-child(2),.package-detail-copy');const d=reduceMobile?24:60;animate(el,[{opacity:0,transform:isTop?`translateY(-${reduceMobile?22:40}px)`:`translateX(${right?d:-d}px)`},{opacity:1,transform:'translate(0,0)'}],{duration:700,easing});continue}
  if(el.tagName==='P'&&!el.matches('.home-kicker,.info-kicker,.eyebrow')&&words(el,true))continue;
  const label=el.matches('.home-kicker,.info-kicker,.eyebrow');animate(el,label?[{opacity:0,clipPath:'inset(0 100% 0 0)',transform:'translateY(10px)'},{opacity:1,clipPath:'inset(0 0 0 0)',transform:'translateY(0)'}]:[{opacity:0,transform:`translateY(${reduceMobile?20:25}px)`},{opacity:1,transform:'translateY(0)'}],{duration:label?650:600,delay,easing,fill:'backwards'});
 }},{rootMargin:'0px 0px 8% 0px',threshold:0});
 const scan=()=>{scanFrame=0;if(disposed)return;document.querySelectorAll<HTMLElement>(selector).forEach(el=>{if(observed.has(el)||(document.documentElement.classList.contains('dashboard-intro-running')&&el.closest('.dashboard-shell'))||el.closest('[data-scroll-reveal-overlay],.site-loading-screen,.dashboard-intro-skip')||el.closest('[hidden],[aria-hidden="true"]'))return;observed.add(el);observer.observe(el)})};
 const queue=()=>{if(!scanFrame)scanFrame=requestAnimationFrame(scan)};
 const mutations=new MutationObserver(records=>{if(records.some(r=>r.target instanceof Element&&!r.target.closest('[data-scroll-reveal-overlay]')&&Array.from(r.addedNodes).some(n=>n.nodeType===1)))queue()});mutations.observe(document.body,{childList:true,subtree:true});
 window.addEventListener('dashboard-intro-end',queue);
 const start=()=>{window.removeEventListener('caternest-site-loader-end',start);queue()};
 if(initialLoader){window.addEventListener('caternest-site-loader-end',start,{once:true});later(start,8500)}else queue();
 const change=()=>{if(motion.matches){observer.disconnect();mutations.disconnect();active.forEach(a=>a.cancel());cleanups.forEach(fn=>fn());document.querySelectorAll('[data-scroll-reveal-overlay]').forEach(e=>e.remove())}};motion.addEventListener('change',change);
 return()=>{disposed=true;window.removeEventListener('dashboard-intro-end',queue);window.removeEventListener('caternest-site-loader-end',start);motion.removeEventListener('change',change);observer.disconnect();mutations.disconnect();cancelAnimationFrame(scanFrame);timers.forEach(clearTimeout);active.forEach(a=>a.cancel());cleanups.forEach(fn=>fn());document.querySelectorAll('[data-scroll-reveal-overlay]').forEach(e=>e.remove())};
 },[])}
export function ScrollReveal(){useScrollReveal();return null}
