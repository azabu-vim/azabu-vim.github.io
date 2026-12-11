/* Accessible, seamless footer partner marquee; original logos stay keyboard-accessible. */
(function(){
"use strict";
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
document.querySelectorAll(".partner-marquee").forEach(section=>{
  const viewport=section.querySelector(".partner-marquee-window");
  const track=section.querySelector(".partner-marquee-track");
  const group=section.querySelector(".partner-marquee-group");
  const toggle=section.querySelector(".partner-marquee-toggle");
  if(!viewport||!track||!group||!toggle||!group.children.length)return;
  const duplicate=group.cloneNode(true);
  duplicate.setAttribute("aria-hidden","true");
  duplicate.querySelectorAll("a,button,[tabindex]").forEach(el=>el.setAttribute("tabindex","-1"));
  let paused=false;
  function resize(){section.style.setProperty("--partner-window-width",viewport.clientWidth+"px");}
  function updateMotion(){
    if(reduced.matches){duplicate.remove();section.classList.remove("is-moving");toggle.hidden=true;}
    else{resize();if(!duplicate.parentNode)track.append(duplicate);section.classList.add("is-moving");toggle.hidden=false;}
  }
  toggle.addEventListener("click",()=>{
    paused=!paused;
    section.classList.toggle("is-paused",paused);
    toggle.setAttribute("aria-pressed",String(paused));
    toggle.textContent=paused?"▶":"Ⅱ";
    toggle.setAttribute("aria-label",paused?"バナーの自動移動を再開 / Resume partner banners":"バナーの自動移動を停止 / Pause partner banners");
    toggle.title=paused?"Resume / 再開":"Pause / 停止";
  });
  if(window.ResizeObserver)new ResizeObserver(resize).observe(viewport);
  else window.addEventListener("resize",resize);
  if(reduced.addEventListener)reduced.addEventListener("change",updateMotion);
  else if(reduced.addListener)reduced.addListener(updateMotion);
  updateMotion();
});
})();
