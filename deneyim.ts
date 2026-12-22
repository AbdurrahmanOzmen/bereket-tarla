// Ana oyun betiğindeki genel değişkenler
interface Ekin { k: string; t: number }
interface Hayvan { k: string; t: number; h?: number }
declare const S: { para: number; alan: (Ekin | null)[]; hay: Hayvan[]; son?: number };
declare const ses: { al(): void; para(): void };
declare function islem(i: number, mod: 'bic'): void;
declare function besle(i: number): void;
declare function ui(): void;
declare function lvl(): number;
declare function konfeti(e?: string): void;

(() => {
  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, css: string, html = ''): HTMLElementTagNameMap[K] => {
    const e = document.createElement(tag);
    e.style.cssText = css;
    e.innerHTML = html;
    return e;
  };

  // Açılış ekranı ve yokluk ödülü (dakikada 2, en çok 300)
  const dakika = S.son ? Math.floor((Date.now() - S.son) / 60000) : 0;
  const odul = Math.min(300, dakika * 2);
  const ekran = el('div', 'position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;gap:10px;align-items:center;justify-content:center;color:#fff;text-align:center;background:linear-gradient(#8fd0ff,#6db44a 60%,#6b4121)',
    `<div style="font-size:42px;font-weight:800;text-shadow:0 3px 8px #0008">🌻 Bereket Çiftliği</div>
     <div>⭐ Seviye ${lvl()} · 💰 ${S.para}</div>${odul ? `<div>🎁 Sen yokken çiftlik ${odul}💰 kazandı</div>` : ''}`);
  const oyna = el('button', 'font-size:22px;padding:10px 46px', '▶ Oyna');
  oyna.onclick = () => {
    S.para += odul;
    ekran.remove();
    if (odul) { konfeti('💰'); ses.para(); }
    ui();
  };
  ekran.appendChild(oyna);
  document.body.appendChild(ekran);

  // Hazır olanları tek dokunuşla topla
  const hazirEkin = (): number[] => S.alan.map((p, i) => (p && p.t <= Date.now() ? i : -1)).filter(i => i >= 0);
  const hazirHayvan = (): number[] => S.hay.map((a, i) => (a.t && !a.h && a.t <= Date.now() ? i : -1)).filter(i => i >= 0);
  const topla = el('button', 'position:absolute;left:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:4;display:none');
  topla.onclick = () => {
    hazirEkin().forEach(i => islem(i, 'bic'));
    hazirHayvan().forEach(i => besle(i));
    navigator.vibrate?.(30);
    ui();
  };
  document.body.appendChild(topla);

  setInterval(() => {
    const n = hazirEkin().length + hazirHayvan().length;
    topla.style.display = n > 2 ? 'block' : 'none';
    topla.textContent = `🧺 Hepsini topla (${n})`;
    if (!ekran.isConnected) S.son = Date.now();
  }, 500);
})();


// Kayıt biçimi sürümlüdür; anahtar eski sürümle uyumlu kalır.
interface KayitZarfi<T> {
  version: 2;
  updatedAt: number;
  payload: T;
}

/** Hazır ekinleri ve hayvan ürünlerini tek kullanıcı eyleminde toplar. */
function hazirlariTopla(): number {
  const ekinler = S.alan
    .map((p, i) => p && p.t <= Date.now() ? i : -1)
    .filter(i => i >= 0);
  const hayvanlar = S.hay
    .map((a, i) => a.t && !a.h && a.t <= Date.now() ? i : -1)
    .filter(i => i >= 0);
  ekinler.forEach(i => islem(i, 'bic'));
  hayvanlar.forEach(i => besle(i));
  return ekinler.length + hayvanlar.length;
}
