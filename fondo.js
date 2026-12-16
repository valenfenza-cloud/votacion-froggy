/* Fondo Froggy Studios: colinas, nenúfares, hojas y ranitas en verdes pastel. Lo usan todas las pantallas. */
(function () {
  var B = 'https://valenfenza-cloud.github.io/votacion-froggy/';
  var css =
    'html{background:#EAF6E2!important;min-height:100%}' +
    'body{background:transparent!important}' +
    '.deco{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none;background:radial-gradient(130% 90% at 50% -20%,#FAFEF6 0%,#EEF8E7 45%,#E1F2D7 100%)}' +
    '.deco:before{content:"";position:absolute;inset:-25%;background:url(' + B + 'rana.svg) 0 0/150px auto repeat;opacity:.06;transform:rotate(-9deg)}' +
    '.deco .mancha{position:absolute;border-radius:50%;filter:blur(40px)}' +
    '.deco .colinas{position:absolute;left:0;bottom:0;width:100%;height:27vh}' +
    '.deco .hojita{position:absolute;width:3.4vmax;animation:flota 16s ease-in-out infinite}' +
    '@keyframes flota{0%,100%{transform:translate(0,0) rotate(var(--r))}50%{transform:translate(1.3vmax,-1.8vmax) rotate(calc(var(--r) + 20deg))}}' +
    '.deco .brillo{position:absolute;width:.6vmax;height:.6vmax;border-radius:50%;background:#fff;box-shadow:0 0 1.2vmax #fff;animation:titila 4.5s ease-in-out infinite}' +
    '@keyframes titila{0%,100%{opacity:.15;transform:scale(.5)}50%{opacity:.95;transform:scale(1)}}' +
    '.deco .asoma{position:absolute;width:9vmax;filter:drop-shadow(0 .25vmax 0 rgba(255,255,255,.8))}' +
    '@media (prefers-reduced-motion:reduce){.deco *{animation:none!important}}' +
    '.barra{background:linear-gradient(to top,rgba(236,247,229,.96) 55%,rgba(236,247,229,0))!important}';

  var colinas =
    '<svg class="colinas" viewBox="0 0 1440 300" preserveAspectRatio="none">' +
    '<path d="M0 120C180 60 360 150 560 105S940 30 1140 90S1360 120 1440 95V300H0Z" fill="#D8F0CE"/>' +
    '<path d="M0 190C220 130 420 215 660 175S1080 120 1440 180V300H0Z" fill="#C6E9B9"/>' +
    '<path d="M0 250C260 220 520 270 800 240S1220 215 1440 245V300H0Z" fill="#B3DFA6"/>' +
    nenufar(250, 272, 1) + nenufar(1180, 262, .8) + nenufar(720, 286, .6) +
    '</svg>';

  function nenufar(x, y, e) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + e + ')">' +
      '<ellipse rx="62" ry="13" fill="#9CD490"/><path d="M0 0L60-4A62 13 0 0 0 52-7Z" fill="#B3DFA6"/>' +
      '<circle cx="-22" cy="-6" r="7" fill="#FFFFFF"/><circle cx="-22" cy="-6" r="2.6" fill="#F3E6A6"/></g>';
  }

  var hojas = [[7, 13, -20, 0], [88, 9, 25, -4], [72, 36, -35, -8], [16, 50, 15, -2], [94, 57, -10, -6], [46, 6, 30, -11], [30, 30, 50, -13]];
  var brillos = [[22, 18, 0], [64, 12, -1.5], [83, 30, -3], [10, 35, -2.2], [55, 44, -.7], [38, 62, -3.6], [90, 44, -1]];

  function poner() {
    var h = '<i class="mancha" style="width:46vmax;height:46vmax;left:-14vmax;top:-12vmax;background:#D2F0DC;opacity:.8"></i>' +
      '<i class="mancha" style="width:40vmax;height:40vmax;right:-12vmax;top:16vh;background:#E4F6CD;opacity:.8"></i>' +
      '<i class="mancha" style="width:30vmax;height:30vmax;left:32vw;top:26vh;background:#DAF3E5;opacity:.55"></i>';
    hojas.forEach(function (o) {
      h += '<svg class="hojita" viewBox="0 0 40 24" style="left:' + o[0] + '%;top:' + o[1] + '%;--r:' + o[2] + 'deg;animation-delay:' + o[3] + 's">' +
        '<path d="M2 12C10 0 30 0 38 12C30 24 10 24 2 12Z" fill="#BCE6AF"/><path d="M5 12H35" stroke="#A3D896" stroke-width="1.6"/></svg>';
    });
    brillos.forEach(function (o) {
      h += '<i class="brillo" style="left:' + o[0] + '%;top:' + o[1] + '%;animation-delay:' + o[2] + 's"></i>';
    });
    h += colinas;
    h += '<img class="asoma" src="' + B + 'rana.svg" alt="" style="left:2.5vw;bottom:13vh;transform:rotate(-6deg)">';
    h += '<img class="asoma" src="' + B + 'rana.svg" alt="" style="right:3vw;bottom:6vh;width:6vmax;transform:rotate(7deg)">';
    var d = document.createElement('div');
    d.className = 'deco';
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = h;
    document.body.insertBefore(d, document.body.firstChild);
  }

  var st = document.createElement('style');
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
  if (document.body) poner(); else document.addEventListener('DOMContentLoaded', poner);
})();
