/* ===== Legal modals (accessibility + privacy) and plug-and-play GA4 module =====
   GA4 stays fully OFF while window.SITE_ANALYTICS.ga4MeasurementId is '' :
   no Google requests, no cookies, no cookie notice.
   To enable: set ga4MeasurementId to the client's ID, e.g. 'G-XXXXXXXXXX'. */
(function () {
  'use strict';

  var site = window.SITE_LEGAL || {};
  var analyticsCfg = window.SITE_ANALYTICS || {};
  var gaId = String(analyticsCfg.ga4MeasurementId || '').trim();
  var gaEnabled = /^G-[A-Z0-9]+$/i.test(gaId);
  var CONSENT_KEY = 'cookie_consent_' + (site.key || location.pathname);

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function contactBlock() {
    var rows = [];
    rows.push('<div><strong>שם העסק:</strong> <span>' + esc(site.name) + '</span></div>');
    if (site.address) rows.push('<div><strong>כתובת:</strong> <span>' + esc(site.address) + '</span></div>');
    if (site.phone) {
      rows.push('<div><strong>טלפון:</strong> <a href="tel:' + esc(site.tel) + '" dir="ltr">' + esc(site.phone) + '</a></div>');
      rows.push('<div><strong>וואטסאפ:</strong> <a href="https://wa.me/' + esc(site.wa) + '" target="_blank" rel="noopener noreferrer" dir="ltr">' + esc(site.phone) + '</a></div>');
    }
    if (site.email) rows.push('<div><strong>דוא״ל:</strong> <a href="mailto:' + esc(site.email) + '" dir="ltr">' + esc(site.email) + '</a></div>');
    return '<div class="lg-contact">' + rows.join('') + '</div>';
  }

  function accessibilityHtml() {
    return '' +
      '<p class="lg-lead">' + esc(site.name) + ' רואה חשיבות רבה במתן שירות שוויוני, מכבד ונגיש לכלל הגולשים והגולשות, לרבות אנשים עם מוגבלות.</p>' +
      '<h3>מחויבות לנגישות</h3>' +
      '<p>האתר נבנה בהתאם לעקרונות הנגישות של תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג־2013, לתקן הישראלי ת״י 5568 ולהנחיות הנגישות לתוכן אינטרנט WCAG 2.0 ברמה AA, כמיטב הפרקטיקה המקובלת.</p>' +
      '<h3>התאמות הנגישות באתר</h3>' +
      '<ul>' +
        '<li>מבנה HTML סמנטי ותקין, עם כותרות, אזורי ניווט ותוכן מוגדרים.</li>' +
        '<li>אפשרות ניווט והפעלה באמצעות מקלדת, כולל סימון ברור של הרכיב שבמיקוד.</li>' +
        '<li>ניגודיות צבעים גבוהה בין הטקסט לרקע.</li>' +
        '<li>טקסט חלופי (alt) לתמונות בעלות משמעות.</li>' +
        '<li>עיצוב רספונסיבי המותאם למובייל, לטאבלט ולמחשב, ותמיכה בהגדלת התצוגה בדפדפן.</li>' +
        '<li>כפתורים וקישורים ברורים עם תיאור נגיש לקוראי מסך.</li>' +
      '</ul>' +
      '<h3>נתקלתם בקושי? נשמח לעזור</h3>' +
      '<p>אם נתקלתם בבעיית נגישות באתר או שיש לכם בקשה להתאמה או לסיוע, ניתן לפנות אלינו ונשתדל לתת מענה בהקדם:</p>' +
      contactBlock() +
      '<p class="lg-updated">הצהרת הנגישות עודכנה לאחרונה: דצמבר 2026.</p>';
  }

  function privacyHtml() {
    var gaSection = gaEnabled
      ? '<p>באתר זה מופעל שירות Google Analytics 4 (GA4) של Google, לצורך קבלת נתונים סטטיסטיים על אופן השימוש באתר (למשל עמודים שנצפו ולחיצות על כפתורי יצירת קשר) ושיפור חוויית הגלישה. השירות עשוי להשתמש בעוגיות (Cookies) ובמידע טכני על המכשיר והדפדפן. כתובת ה־IP מועברת ל־Google לצורך הפעלת השירות. הנתונים משמשים לסטטיסטיקה בלבד.</p>' +
        '<p>לפני טעינת Google Analytics מוצגת הודעת עוגיות, וניתן לבחור <strong>״אישור״</strong> או <strong>״רק חיוניות״</strong>. אם בחרתם ״רק חיוניות״, Google Analytics לא ייטען. ניתן לשנות את הבחירה בכל עת באמצעות הכפתור בהמשך, וכן לחסום או למחוק עוגיות בהגדרות הדפדפן.</p>' +
        '<p><button type="button" class="lg-btn lg-btn-ghost" data-lg-cookie-reset>שינוי העדפות עוגיות</button></p>'
      : '<p>נכון לעכשיו האתר <strong>אינו</strong> משתמש ב־Google Analytics, בפיקסלים פרסומיים או בעוגיות מעקב.</p>' +
        '<p>אם בעל/ת האתר יחליט/תחליט בעתיד להפעיל את Google Analytics 4 (GA4), ייתכן שימוש בעוגיות ובנתוני שימוש סטטיסטיים לצורך שיפור האתר. במקרה כזה תוצג לגולשים הודעת עוגיות עם אפשרות לבחור ״אישור״ או ״רק חיוניות״, וניתן יהיה לחסום או למחוק עוגיות בהגדרות הדפדפן.</p>';
    return '' +
      '<p class="lg-lead">מדיניות זו מסבירה כיצד אתר ' + esc(site.name) + ' מתייחס למידע של גולשים, בהתאם לעקרונות חוק הגנת הפרטיות, התשמ״א־1981, לרבות עקרונות תיקון 13 לחוק.</p>' +
      '<h3>טופס יצירת הקשר ופנייה בוואטסאפ</h3>' +
      '<p>האתר <strong>אינו שומר את פרטי הטופס בשרת</strong> ואינו מנהל מאגר מידע. טופס יצירת הקשר החכם רק מרכיב הודעה ופותח את אפליקציית וואטסאפ <strong>במכשיר של הגולש/ת</strong>, עם הודעה מוכנה אל ' + esc(site.shortName || site.name) + '. ההודעה נשלחת רק אם הגולש/ת בוחר/ת לשלוח אותה.</p>' +
      '<p>מסירת פרטים (כגון שם, נושא הפנייה או פרטים נוספים) היא <strong>מרצון ובהסכמה בלבד</strong>. הפרטים שנשלחים בוואטסאפ משמשים למענה לפנייה ולתיאום בלבד, וחלים עליהם גם תנאי השימוש ומדיניות הפרטיות של וואטסאפ.</p>' +
      '<h3>שיחות טלפון וניווט</h3>' +
      '<p>לחיצה על כפתורי חיוג, וואטסאפ או ניווט (Waze / Google Maps) פותחת את האפליקציה או השירות המתאים במכשיר שלכם. השימוש באותם שירותים כפוף למדיניות הפרטיות שלהם.</p>' +
      '<h3>עוגיות ו־Google Analytics</h3>' +
      gaSection +
      '<h3>שירותים חיצוניים</h3>' +
      '<p>האתר טוען גופנים משירות Google Fonts. בעת הטעינה, כתובת ה־IP של הדפדפן מועברת לשרתי Google לצורך אספקת הקבצים.</p>' +
      '<h3>זכויות ופניות בנושא פרטיות</h3>' +
      '<p>ניתן לפנות אלינו בכל שאלה בנושא פרטיות, לעיון במידע שנמסר לנו או לבקשת תיקון או מחיקה שלו:</p>' +
      contactBlock() +
      '<p class="lg-updated">מדיניות הפרטיות עודכנה לאחרונה: דצמבר 2026.</p>';
  }

  /* ---------- modal engine ---------- */
  var overlay = null, dialog = null, titleEl = null, bodyEl = null, kickerEl = null;
  var lastFocus = null;
  var content = { accessibility: accessibilityHtml, privacy: privacyHtml };
  var titles = { accessibility: 'הצהרת נגישות', privacy: 'מדיניות פרטיות' };

  function buildModal() {
    overlay = document.createElement('div');
    overlay.className = 'lg-overlay';
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="lg-dialog" role="dialog" aria-modal="true" aria-labelledby="lg-title" tabindex="-1">' +
        '<div class="lg-head">' +
          '<div><span class="lg-kicker"></span><h2 class="lg-title" id="lg-title"></h2></div>' +
          '<button type="button" class="lg-close" aria-label="סגירה" data-lg-close>' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="lg-body" id="lg-body" tabindex="0"></div>' +
        '<div class="lg-foot"><button type="button" class="lg-btn lg-btn-primary" data-lg-close>סגירה</button></div>' +
      '</div>';
    document.body.appendChild(overlay);
    dialog = overlay.querySelector('.lg-dialog');
    titleEl = overlay.querySelector('.lg-title');
    bodyEl = overlay.querySelector('.lg-body');
    kickerEl = overlay.querySelector('.lg-kicker');

    overlay.addEventListener('mousedown', function (e) { if (e.target === overlay) closeModal(); });
    overlay.addEventListener('click', function (e) {
      if (e.target.closest('[data-lg-close]')) closeModal();
      if (e.target.closest('[data-lg-cookie-reset]')) { resetConsent(); }
    });
  }

  function focusables() {
    return Array.prototype.filter.call(
      dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      function (el) { return el.offsetParent !== null || el === bodyEl; }
    );
  }

  function openModal(kind, trigger) {
    if (!content[kind]) return;
    if (!overlay) buildModal();
    lastFocus = trigger || document.activeElement;
    titleEl.textContent = titles[kind];
    kickerEl.textContent = site.name || '';
    bodyEl.innerHTML = content[kind]();
    bodyEl.scrollTop = 0;
    overlay.hidden = false;
    document.documentElement.classList.add('lg-lock');
    requestAnimationFrame(function () { overlay.classList.add('is-open'); });
    dialog.focus({ preventScroll: true });
  }

  function closeModal() {
    if (!overlay || overlay.hidden) return;
    overlay.classList.remove('is-open');
    document.documentElement.classList.remove('lg-lock');
    var delay = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 200;
    setTimeout(function () { overlay.hidden = true; }, delay);
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
  }

  document.addEventListener('keydown', function (e) {
    if (!overlay || overlay.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key === 'Tab') {
      var f = focusables();
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      var active = document.activeElement;
      if (e.shiftKey && (active === first || active === dialog)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
      else if (!dialog.contains(active)) { e.preventDefault(); first.focus(); }
    }
  });

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-legal-open]');
    if (!t) return;
    e.preventDefault();
    openModal(t.getAttribute('data-legal-open'), t);
  });

  /* ---------- footer links ---------- */
  function addFooterLinks() {
    var footer = document.querySelector('.site-footer');
    if (!footer || footer.querySelector('.legal-footer-links')) return;
    var nav = document.createElement('nav');
    nav.className = 'legal-footer-links' + (site.centerFooter ? ' legal-center' : '');
    nav.setAttribute('aria-label', 'מידע משפטי ונגישות');
    nav.innerHTML =
      '<button type="button" data-legal-open="accessibility">הצהרת נגישות</button>' +
      '<span class="legal-footer-sep" aria-hidden="true">·</span>' +
      '<button type="button" data-legal-open="privacy">מדיניות פרטיות</button>';
    var bottom = footer.querySelector(site.footerAnchor || '.footer-inner') || footer;
    if (site.footerAnchor === '.footer-bottom') bottom.parentNode.insertBefore(nav, bottom);
    else bottom.appendChild(nav);
  }

  /* ---------- GA4 ---------- */
  var gaLoaded = false;
  function gtag() { window.dataLayer.push(arguments); }

  function loadGA() {
    if (!gaEnabled || gaLoaded) return;
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || gtag;
    window.gtag('consent', 'default', {
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted'
    });
    window.gtag('js', new Date());
    window.gtag('config', gaId, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
    document.head.appendChild(s);
  }

  function track(name, params) {
    if (!gaLoaded || typeof window.gtag !== 'function') return;
    window.gtag('event', name, params || {});
  }

  function bindTracking() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      if (overlay && overlay.contains(a)) return; // legal contact links are not conversions
      var href = a.getAttribute('href') || '';
      var label = (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80);
      var params = { link_url: href.split('?')[0], link_text: label, transport_type: 'beacon' };
      if (/^(https?:)?\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\//i.test(href) || /^whatsapp:/i.test(href)) {
        track('whatsapp_click', params);
      } else if (/^tel:/i.test(href)) {
        track('phone_click', params);
      } else if (/waze\.com|google\.[a-z.]+\/maps|maps\.google\.|maps\.app\.goo\.gl/i.test(href)) {
        track('navigation_click', Object.assign({ navigation_app: /waze/i.test(href) ? 'waze' : 'google_maps' }, params));
      }
    }, true);

    document.addEventListener('submit', function (e) {
      var f = e.target;
      if (!f || f.tagName !== 'FORM') return;
      track('whatsapp_form_submit', { form_id: f.id || 'whatsapp_form', transport_type: 'beacon' });
    }, true);
  }

  /* ---------- cookie notice ---------- */
  var notice = null;
  function hideNotice() { if (notice) { notice.remove(); notice = null; } }
  function showNotice() {
    if (!gaEnabled || notice) return;
    notice = document.createElement('div');
    notice.className = 'lg-cookie';
    notice.setAttribute('role', 'region');
    notice.setAttribute('aria-label', 'הודעת עוגיות');
    notice.innerHTML =
      '<p>האתר משתמש בעוגיות סטטיסטיות של Google Analytics לשיפור החוויה. ' +
      '<button type="button" class="lg-link" data-legal-open="privacy">מדיניות פרטיות</button></p>' +
      '<div class="lg-cookie-actions">' +
        '<button type="button" class="lg-btn lg-btn-primary" data-consent="granted">אישור</button>' +
        '<button type="button" class="lg-btn lg-btn-ghost" data-consent="denied">רק חיוניות</button>' +
      '</div>';
    notice.addEventListener('click', function (e) {
      var b = e.target.closest('[data-consent]');
      if (!b) return;
      var v = b.getAttribute('data-consent');
      lsSet(CONSENT_KEY, v);
      hideNotice();
      if (v === 'granted') loadGA();
    });
    document.body.appendChild(notice);
  }

  function resetConsent() {
    try { localStorage.removeItem(CONSENT_KEY); } catch (e) {}
    closeModal();
    if (gaLoaded) { location.reload(); return; }
    showNotice();
  }

  function initAnalytics() {
    if (!gaEnabled) return; // default: nothing loads, no banner
    bindTracking();
    var c = lsGet(CONSENT_KEY);
    if (c === 'granted') loadGA();
    else if (c !== 'denied') showNotice();
  }

  function init() { addFooterLinks(); initAnalytics(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
