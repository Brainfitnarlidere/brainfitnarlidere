// Çerez uyarısı ve tercihi. Her sayfanın <head> bölümünde, izleme kodlarından ÖNCE yüklenmelidir.
(function (w, d) {
  var KEY = 'bf_cookie_choice_v1'; // 'accepted' | 'rejected'
  var GA_ID = 'G-8DGCSQKH13';

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function googleConsent(mode, state) {
    w.dataLayer = w.dataLayer || [];
    (function () { w.dataLayer.push(arguments); })('consent', mode, {
      ad_storage: state, ad_user_data: state, ad_personalization: state, analytics_storage: state
    });
  }

  // Daha önce reddedildiyse: Meta ve OpenAI pixelleri hiç yüklenmez, Google çerez yazmaz.
  // (Pixel kodları fbq/oaiq zaten tanımlıysa kendilerini yüklemez.)
  var blocked = read() === 'rejected';
  if (blocked) {
    w.fbq = function () {};
    w.oaiq = function () {};
    w['ga-disable-' + GA_ID] = true;
    googleConsent('default', 'denied');
  }

  function clearCookies() {
    var host = location.hostname.replace(/^www\./, '');
    d.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^(_fbp|_fbc|_ga|_gid|_gcl|__oppref|__obref)/.test(name)) return;
      ['', '; domain=' + host, '; domain=.' + host].forEach(function (dom) {
        d.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + dom;
      });
    });
  }

  function reject() {
    save('rejected');
    if (!blocked) {
      if (w.fbq) w.fbq('consent', 'revoke');
      if (w.oaiq) w.oaiq('consent', false);
      w['ga-disable-' + GA_ID] = true;
      googleConsent('update', 'denied');
    }
    clearCookies();
    hide();
  }

  function accept() {
    save('accepted');
    hide();
    if (blocked) location.reload(); // engellenen kodların yüklenmesi için
  }

  function hide() {
    var b = d.getElementById('cookieBar');
    if (b) b.remove();
    d.documentElement.style.removeProperty('--cookie-bar-h');
  }

  function show() {
    if (d.getElementById('cookieBar')) return;
    var b = d.createElement('div');
    b.id = 'cookieBar';
    b.className = 'cookie-bar';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Çerez uyarısı');
    b.innerHTML =
      '<p>Sitemizde ziyaretleri analiz etmek ve reklamlarımızı ölçmek için Google, Meta ve OpenAI çerezleri kullanıyoruz. ' +
      'Reddederseniz bu çerezler durdurulur. <a href="cerez-politikasi.html">Çerez Politikası</a></p>' +
      '<div class="cookie-actions"><button type="button" data-choice="reject">Reddet</button>' +
      '<button type="button" data-choice="accept">Kabul Et</button></div>';
    b.querySelector('[data-choice="reject"]').onclick = reject;
    b.querySelector('[data-choice="accept"]').onclick = accept;
    d.body.appendChild(b);
    // Telefon ve WhatsApp düğmeleri uyarının altında kalmasın
    function fit() { if (b.isConnected) d.documentElement.style.setProperty('--cookie-bar-h', b.offsetHeight + 'px'); }
    fit();
    w.addEventListener('resize', fit);
    w.addEventListener('load', fit);
  }

  function init() {
    var choice = read();
    // OpenAI reddi kendi saklar; sonradan kabul edilirse yeniden açılmalı
    if (choice === 'accepted' && w.oaiq) w.oaiq('consent', true);
    if (!choice) show();
    var btn = d.getElementById('cookieSettings');
    if (btn) btn.onclick = show;
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})(window, document);
