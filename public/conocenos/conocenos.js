(function(){
  var v = document.getElementById("promo"), b = document.getElementById("snd"), w = document.getElementById("vw");
  var on = false;
  v.controls = false; w.classList.add("js"); b.hidden = false;
  function activar(e){
    if (on) return; on = true;
    if (e) { e.preventDefault(); e.stopPropagation(); }
    b.hidden = true; w.classList.add("on");
    try { v.muted = false; v.removeAttribute("muted"); v.volume = 1; } catch(_){}
    try { v.currentTime = 0; } catch(_){}
    try { var p = v.play(); if (p && p.catch) p.catch(function(){}); } catch(_){}
    v.controls = true;
  }
  b.addEventListener("click", activar);
  b.addEventListener("touchend", activar, {passive:false});
  w.addEventListener("click", activar);   // tocar en cualquier parte del video también activa el sonido
})();
