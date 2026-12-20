

(function () {
  'use strict';
  var KEY = 'lw_origin';
  var TTL = 90 * 864e5;
  var AI = ['chatgpt.com', 'chat.openai.com', 'openai.com', 'perplexity.ai', 'gemini.google.com', 'bard.google.com',
    'copilot.microsoft.com', 'claude.ai', 'chat.deepseek.com', 'chat.mistral.ai', 'grok.com', 'meta.ai', 'you.com',
    'phind.com'];
  var SEARCH = /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|yahoo\.[a-z.]+|yandex\.[a-z.]+|ecosia\.org|seznam\.cz|naver\.com|baidu\.com|search\.brave\.com|qwant\.com|startpage\.com)$/;
  var FLAGSHIP = /(^|\.)limewire\.com$/;
  var CODES = { 'snapdrop.net': 'tlza455s3j', 'sharedrop.io': 'lj66prqm1u', 'file.io': 'pq7i8xx7p2',
    'filetransfer.io': '48k1433kko', 'easyupload.io': 'cwnprhcil4', 'sendbig.com': 'nvqqvdywex',
    'posilej.cz': 'brwd7zbmc3', 'pdfupload.io': 'ylxkayjap8' };
  
  
  var UNTAGGED = /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?(?:terms|privacy|support|dmca|help|d)(?:\/|$)/;
  var OWN_SITE = /(^|\.)(sendbig\.com|filetransfer\.io)$/;

  function bare(host) { return String(host || '').toLowerCase().replace(/^www\./, ''); }
  function own(host) {
    var self = bare(location.hostname).replace(/^staging\./, '');
    return host === self || host.slice(-self.length - 1) === '.' + self;
  }
  function medium(host) {
    for (var i = 0; i < AI.length; i++) {
      if (host === AI[i] || host.slice(-AI[i].length - 1) === '.' + AI[i]) return 'ai';
    }
    return SEARCH.test(host) ? 'organic' : 'referral';
  }
  function clip(v) { return String(v).replace(/[^\w.\-\/]/g, '').slice(0, 80); }

  function arrival() {
    var q = new URLSearchParams(location.search);
    var s = q.get('utm_source');
    if (s) {
      var m = q.get('utm_medium') || (medium(bare(s)) === 'ai' ? 'ai' : 'referral');
      return bare(s) + '/' + m;
    }
    if (q.has('gclid')) return 'google/cpc';
    if (q.has('msclkid')) return 'bing/cpc';
    var host;
    try { host = bare(new URL(document.referrer).hostname); } catch (e) { return null; }
    if (!host || own(host)) return null;
    return host + '/' + medium(host);
  }

  function read() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || 'null');
      return o && o.v && Date.now() - o.at < TTL ? o.v : null;
    } catch (e) { return null; }
  }

  var origin = read();
  if (!origin) {
    var a = arrival();
    if (a) {
      origin = clip(a);
      try { localStorage.setItem(KEY, JSON.stringify({ v: origin, at: Date.now() })); } catch (e) {   }
    }
  }
  var term = origin || 'direct/none';

  
  
  
  
  if (origin && OWN_SITE.test(location.hostname)) {
    document.cookie = KEY + '=' + origin + '; path=/; max-age=' + TTL / 1000 + '; samesite=lax' +
      (location.protocol === 'https:' ? '; secure' : '');
  }

  function place(path) {
    var p = path.replace(/\/+$/, '').split('/').slice(1);
    if (p.length && p[0].length === 2) p = p.slice(1);
    if (!p.length || !p[0]) return 'home';
    return { auth: 'signup', pricing: 'pricing', tools: 'tools', mcp: 'mcp', u: 'account' }[p[0]] || 'site';
  }

  function label(u, campaign, code) {
    var q = u.searchParams;
    var self = bare(location.hostname).replace(/^staging\./, '');
    q.set('utm_source', self);
    q.set('utm_medium', 'satellite');
    q.set('utm_campaign', campaign);
    q.set('utm_content', location.pathname);
    if (code && CODES[self] && !q.has('referrer')) q.set('referrer', CODES[self]);
  }

  
  
  var PARTNER = { 'a2a.global': 'a2a_docs' };
  function partner(u) {
    var host = bare(u.hostname);
    if (!PARTNER[host] || u.searchParams.has('utm_source')) return false;
    var self = bare(location.hostname).replace(/^staging\./, '');
    var q = u.searchParams;
    q.set('utm_source', (self === 'file.io' ? 'fileio' : self.replace(/\.[a-z]+$/, '')) + '_blog');
    q.set('utm_medium', 'blog');
    q.set('utm_campaign', PARTNER[host]);
    q.set('utm_content', location.pathname.replace(/\/+$/, '').split('/').pop() || 'home');
    return true;
  }

  function tag(href, el) {
    try {
      var u = new URL(href, location.href);
      var q = u.searchParams;
      if (partner(u)) return u.toString();
      if (!FLAGSHIP.test(u.hostname) || q.has('utm_term')) return href;
      if (!q.has('utm_source') && !q.has('referrer')) {
        
        if (!el || UNTAGGED.test(u.pathname)) return href;
        label(u, el.getAttribute('data-ga') || place(u.pathname), true);
      }
      q.set('utm_term', term);
      return u.toString();
    } catch (e) { return href; }
  }

  function onPointer(ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (el) {
      
      var forced = el.getAttribute('data-lw-tag');
      if (forced && ev.type === 'contextmenu') return;
      var next = forced ? window.lwTag(el.href, forced) : tag(el.href, el);
      if (next !== el.href) el.setAttribute('href', next);
    }
  }
  ['mousedown', 'touchstart', 'keydown', 'click', 'auxclick', 'contextmenu'].forEach(function (t) {
    document.addEventListener(t, onPointer, { capture: true, passive: true });
  });

  var open = window.open;
  if (typeof open === 'function') {
    window.open = function (url) {
      var args = Array.prototype.slice.call(arguments);
      if (typeof url === 'string') args[0] = tag(url);
      return open.apply(window, args);
    };
  }

  window.lwOrigin = term;
  
  
  
  window.lwTag = function (href, campaign, code) {
    try {
      var u = new URL(href, location.href);
      
      if (!FLAGSHIP.test(u.hostname)) return href;
      if (!u.searchParams.has('utm_source')) label(u, campaign, code);
      if (!u.searchParams.has('utm_term')) u.searchParams.set('utm_term', term);
      return u.toString();
    } catch (e) { return href; }
  };
})();
