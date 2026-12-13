/* Catther-Doortable: CSS do site. Sem fontes nem recursos externos. */
:root {
  --fundo: #f3f3f3; --texto: #1d1d1f; --mudo: #55555b; --linha: #cfcfd3;
  --cartao: #ffffff; --codigo: #e8e8ec; --link: #0b5fb3;
  --escuro: #1e1f22; --escuro-2: #2a2b2f; --texto-escuro: #f2f2f3; --mudo-escuro: #b4b4ba;
  --lima: #b6ee3a; --lima-texto: #14210a; --verde: #2b7a14;
}
:root { --verde-hover: #226410; }
@media (prefers-color-scheme: dark) {
  :root {
    --fundo: #19191c; --texto: #ececee; --mudo: #a9a9b0; --linha: #3a3b40;
    --cartao: #242529; --codigo: #2e2f34; --link: #86bbff;
  }
}
* { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; scroll-behavior: smooth; }
body {
  margin: 0; background: var(--fundo); color: var(--texto);
  font-family: system-ui, -apple-system, "Segoe UI", Ubuntu, "Noto Sans", Roboto, "Helvetica Neue", Arial, sans-serif;
  font-size: 1.0625rem; line-height: 1.6;
}
.wrap { width: 100%; max-width: 68rem; margin: 0 auto; padding: 0 1.25rem; }
a { color: var(--link); }
a:focus-visible, summary:focus-visible, .btn:focus-visible { outline: 3px solid var(--lima); outline-offset: 3px; }
.skip { position: absolute; left: -999px; top: 0; background: var(--lima); color: var(--lima-texto); padding: .6rem 1rem; z-index: 10; }
.skip:focus { left: 0; }
h1, h2, h3 { font-weight: 300; line-height: 1.15; margin: 0 0 1rem; }
h2 { font-size: clamp(1.9rem, 6vw, 2.6rem); }
h3 { font-size: 1.35rem; font-weight: 400; }
p { margin: 0 0 1rem; }
hr, .linha { border: 0; border-top: 1px solid var(--linha); margin: 2.5rem 0; }

/* topo */
.topo { background: var(--escuro); color: var(--texto-escuro); border-bottom: 1px solid #000; }
.topo a { color: var(--texto-escuro); text-decoration: none; }
.topo-in { display: flex; align-items: center; justify-content: space-between; min-height: 4rem; gap: 1rem; }
.marca { display: flex; align-items: center; gap: .7rem; font-size: 1.25rem; font-weight: 300; }
.marca img { display: block; width: 2rem; height: 2rem; }
.nav-desktop { display: none; }
.nav-desktop ul, .menu ul { list-style: none; margin: 0; padding: 0; }
.nav-desktop ul { display: flex; gap: 1.6rem; }
.nav-desktop a { padding: .4rem 0; border-bottom: 2px solid transparent; }
.nav-desktop a[aria-current="page"], .nav-desktop a:hover { border-bottom-color: var(--lima); }
.menu summary { list-style: none; cursor: pointer; padding: .5rem .2rem; font-size: 1.1rem; }
.menu summary::-webkit-details-marker { display: none; }
.menu[open] summary { color: var(--lima); }
.menu ul { position: absolute; left: 0; right: 0; background: var(--escuro-2); border-top: 1px solid #000; padding: .5rem 1.25rem 1rem; z-index: 5; }
.menu li a { display: block; padding: .7rem 0; border-bottom: 1px solid #3a3b40; font-size: 1.1rem; }
.topo { position: relative; }
@media (min-width: 52rem) { .menu { display: none; } .nav-desktop { display: block; } }

/* herói */
.hero { background: var(--escuro); color: var(--texto-escuro); padding: 3.5rem 0 4rem; }
.hero h1 { font-size: clamp(3rem, 14vw, 6.5rem); font-weight: 300; line-height: 1.02; letter-spacing: -.01em; margin: 0 0 1.75rem; }
.hero .lead { font-size: 1.2rem; max-width: 40rem; color: #dcdce0; margin-bottom: 2rem; }
.acoes { display: flex; flex-wrap: wrap; gap: .9rem; align-items: center; }

/* botões */
.btn { display: inline-block; padding: .85rem 1.5rem; border: 2px solid transparent; font: inherit; font-size: 1.1rem; line-height: 1.25; text-decoration: none; cursor: pointer; }
.btn-cta { background: var(--lima); color: var(--lima-texto); }
.btn-cta:hover { background: #c8f55c; }
.btn-baixar { background: var(--verde); color: #fff; }
.btn-baixar:hover { background: var(--verde-hover); }
.btn-contorno { border-color: var(--texto); color: var(--texto); background: transparent; }
.btn-contorno:hover { background: var(--codigo); }
.btn-contorno-claro { border-color: #f2f2f3; color: #f2f2f3; background: transparent; }
.btn-contorno-claro:hover { background: rgba(255,255,255,.12); }
.btn-desativado { border-color: var(--linha); color: var(--mudo); background: transparent; cursor: not-allowed; }
.tamanho { color: var(--mudo); margin-left: 1.1rem; font-size: 1.15rem; white-space: nowrap; }

/* seções */
main { display: block; }
.secao { padding: 3rem 0; }
.pilula { display: inline-block; background: var(--codigo); color: var(--texto); border-radius: 1rem; padding: .15rem .9rem; font-size: .95rem; margin-bottom: 1.4rem; }
.grade { display: grid; gap: 1.25rem; grid-template-columns: 1fr; }
@media (min-width: 40rem) { .grade { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 62rem) { .grade.tres { grid-template-columns: repeat(3, 1fr); } .grade.quatro { grid-template-columns: repeat(4, 1fr); } }
.cartao { background: var(--cartao); border: 1px solid var(--linha); padding: 1.4rem; }
.cartao h3 { margin-bottom: .6rem; }
.cartao p:last-child { margin-bottom: 0; }
.etiqueta { display: inline-block; font-size: .85rem; padding: .05rem .6rem; border: 1px solid var(--linha); border-radius: .8rem; margin-left: .6rem; vertical-align: middle; color: var(--mudo); }
.etiqueta.destaque { background: var(--lima); color: var(--lima-texto); border-color: var(--lima); }
.etiqueta.aviso { border-color: #c77d00; color: #c77d00; }

/* downloads */
.titulo-pagina { padding: 2.5rem 0 .5rem; }
.titulo-pagina h1 { font-size: clamp(2.2rem, 9vw, 3.6rem); font-weight: 300; margin-bottom: .75rem; }
.edicao { padding: 2rem 0; border-top: 1px solid var(--linha); }
.edicao h2 { margin-bottom: .5rem; }
.edicao .base { color: var(--mudo); margin-bottom: 1.2rem; }
.arq { margin: 1.6rem 0 1rem; }
.arq h3 { margin-bottom: 1rem; }
details.verificar { margin: 1rem 0 0; }
details.verificar summary, .faq summary { cursor: pointer; padding: .4rem 0; }
code, pre { font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace; font-size: .95rem; }
code { background: var(--codigo); padding: .1rem .35rem; }
pre { background: var(--codigo); padding: .9rem 1rem; overflow-x: auto; margin: .6rem 0 1rem; }
.sel { user-select: all; -webkit-user-select: all; }

/* passos e FAQ */
.passos { counter-reset: p; list-style: none; margin: 1.5rem 0; padding: 0; }
.passos > li { counter-increment: p; position: relative; padding: 0 0 1.6rem 3.4rem; }
.passos > li::before { content: counter(p); position: absolute; left: 0; top: 0; width: 2.3rem; height: 2.3rem; border: 2px solid var(--texto); border-radius: 50%; display: grid; place-items: center; font-weight: 600; }
.passos h3 { margin: 0 0 .4rem; }
.aviso-caixa { border-left: 4px solid #c77d00; background: var(--cartao); padding: 1rem 1.2rem; margin: 1.2rem 0; }
.faq details { border-top: 1px solid var(--linha); padding: .5rem 0; }
.faq details:last-child { border-bottom: 1px solid var(--linha); }
.faq summary { font-size: 1.15rem; }

.lista { margin: 1.2rem 0 2rem; padding-left: 1.2rem; }
.lista li { margin-bottom: 1rem; }
.base { margin-top: 0; }
.aviso-caixa a { font-weight: 600; }

/* faixa final e rodapé */
.faixa { background: var(--escuro); color: var(--texto-escuro); padding: 3rem 0; }
.faixa h2 { color: var(--texto-escuro); }
.rodape { background: var(--escuro); color: var(--mudo-escuro); padding: 2rem 0 2.5rem; font-size: .95rem; border-top: 1px solid #000; }
.rodape a { color: var(--texto-escuro); }
.rodape ul { list-style: none; margin: 0 0 1rem; padding: 0; display: flex; flex-wrap: wrap; gap: .6rem 1.4rem; }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
