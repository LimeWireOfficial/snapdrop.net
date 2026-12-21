

(function () {
	'use strict';
	var root = document.documentElement;
	

	var ADS_ON = true;
	function dropStripRoom() { root.classList.remove('lw-adm', 'lw-adm-l'); }
	if (!ADS_ON) { dropStripRoom(); return; }

	var CLIENT = 'ca-pub-6060266381293509';
	

	var SLOTS = {
		text: '5386176003',
		text_near: '9092560683',
		rail_left: '3122653948',
		rail_right: '7988288612',
		strip_728: '9983896564',
		strip_320: '5497535841'
	};
	var HEIGHT = 280;
	var LOAD_MARGIN = '600px 0px';
	

	var NEAR_MARGIN = '150px 0px';
	function textArm() {
		var m = /(^|[#&])adtext=(far|near)\b/.exec(location.hash);
		try {
			var arm = m ? m[2] : localStorage.getItem('lwAdText');
			if (arm !== 'far' && arm !== 'near') arm = Math.random() < 0.5 ? 'far' : 'near';
			localStorage.setItem('lwAdText', arm);
			return arm;
		} catch (e) { return m ? m[2] : 'far'; }
	}
	var KEEP_OUT = 418;
	var EDGE = 16;
	var RAIL_SIZES = [[300, 600], [160, 600], [300, 250], [250, 250]];

	var scriptAdded = false;
	var onBlocked = [];
	function request(ins) {
		if (!scriptAdded) {
			scriptAdded = true;
			var s = document.createElement('script');
			s.async = true;
			 
			s.onerror = function () { onBlocked.forEach(function (f) { f(); }); };
			s.crossOrigin = 'anonymous';
			s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + CLIENT;
			document.head.appendChild(s);
		}
		(window.adsbygoogle = window.adsbygoogle || []).push({});
	}

	

	var ADTEST = false;
	try {
		if (/(^|[#&])adtest\b/.test(location.hash)) sessionStorage.setItem('lwAdtest', '1');
		ADTEST = sessionStorage.getItem('lwAdtest') === '1';
	} catch (e) { ADTEST = /(^|[#&])adtest\b/.test(location.hash); }

	

	var STRIP_AB = {
		a: { slot: '3596646291', size: [320, 50], place: 'strip_ab_a' },
		b: { slot: '7052996375', size: [320, 100], place: 'strip_ab_b' }
	};
	function stripArm() {
		var m = /(^|[#&])adarm=([ab])\b/.exec(location.hash);
		try {
			var arm = m ? m[2] : localStorage.getItem('lwAdArm');
			if (arm !== 'a' && arm !== 'b') arm = Math.random() < 0.5 ? 'a' : 'b';
			localStorage.setItem('lwAdArm', arm);
			return arm;
		} catch (e) { return m ? m[2] : 'b'; }
	}

	function makeIns(style, place, slot) {
		var ins = document.createElement('ins');
		ins.className = 'adsbygoogle';
		ins.style.cssText = style;
		ins.setAttribute('data-ad-client', CLIENT);
		ins.setAttribute('data-ad-slot', slot || SLOTS[place]);
		ins.setAttribute('data-lw-place', place);
		if (ADTEST) ins.setAttribute('data-adtest', 'on');
		new MutationObserver(function () {
			if (ins.getAttribute('data-ad-status') === 'filled' && !ins.lwShownAt) ins.lwShownAt = Date.now();
		}).observe(ins, { attributes: true, attributeFilter: ['data-ad-status'] });
		return ins;
	}

	

	function shownBucket(ms) {
		if (ms == null) return 'unknown';
		return ms < 1000 ? 'lt1s' : ms < 3000 ? '1_3s' : ms < 10000 ? '3_10s' : ms < 60000 ? '10_60s' : 'gt60s';
	}
	var clicked = false;
	

	var LEAVE_MS = 3000;
	var lastClick = null;
	function send(name, params) {
		try {
			if (typeof window.gtag === 'function') window.gtag('event', ADTEST ? name + '_test' : name, params);
		} catch (e) {   }
	}
	function onHidden(e) {
		if (e.type === 'visibilitychange' && document.visibilityState !== 'hidden') return;
		var c = lastClick;
		lastClick = null;
		if (!c || Date.now() - c.at > LEAVE_MS) return;
		c.params.ad_ms_to_leave = Date.now() - c.at;
		send('ad_leave', c.params);
	}
	document.addEventListener('visibilitychange', onHidden);
	window.addEventListener('pagehide', onHidden);
	window.addEventListener('blur', function () {
		setTimeout(function () {
			var f = document.activeElement;
			if (clicked || !f || f.tagName !== 'IFRAME') return;
			var ins = f.closest && f.closest('ins[data-lw-place]');
			if (!ins) return;
			clicked = true;
			var ms = ins.lwShownAt ? Date.now() - ins.lwShownAt : null;
			var params = {
				site: location.hostname,
				ad_placement: ins.getAttribute('data-lw-place'),
				ad_slot: ins.getAttribute('data-ad-slot'),
				ad_shown: shownBucket(ms),
				ad_ms_shown: ms == null ? -1 : ms
			};
			send('ad_click', params);
			lastClick = { at: Date.now(), params: {
				site: params.site, ad_placement: params.ad_placement, ad_slot: params.ad_slot, ad_shown: params.ad_shown
			} };
		}, 0);
	});
	window.addEventListener('focus', function () { clicked = false; });

	 
	(function () {
		var inner = document.querySelector('.lw-seo-inner');
		if (!inner || !('IntersectionObserver' in window)) return;
		var headings = inner.querySelectorAll(':scope > h2');
		var anchor = headings.length > 1 ? headings[1] : null;
		

		var target = anchor || inner.lastElementChild;
		if (!target || target.getBoundingClientRect().top < window.innerHeight) return;

		var box = document.createElement('div');
		box.className = 'lw-adsense';
		box.style.cssText = 'margin:2rem auto;width:100%;height:' + HEIGHT + 'px;overflow:hidden';
		if (anchor) inner.insertBefore(box, anchor); else inner.appendChild(box);

		var near = textArm() === 'near';
		var io = new IntersectionObserver(function (entries) {
			if (!entries.some(function (e) { return e.isIntersecting; })) return;
			io.disconnect();
			var unit = makeIns('display:block;width:100%;height:' + HEIGHT + 'px', near ? 'text_near' : 'text');
			

			new MutationObserver(function () {
				if (unit.getAttribute('data-ad-status') !== 'unfilled') return;
				if (box.getBoundingClientRect().top > window.innerHeight) box.style.display = 'none';
			}).observe(unit, { attributes: true, attributeFilter: ['data-ad-status'] });
			box.appendChild(unit);
			request(unit);
		}, { rootMargin: near ? NEAR_MARGIN : LOAD_MARGIN });
		

		window.addEventListener('scroll', function () { io.observe(box); }, { once: true, passive: true });
	})();

	 
	function pick(w, h) {
		for (var i = 0; i < RAIL_SIZES.length; i++) {
			if (RAIL_SIZES[i][0] <= w && RAIL_SIZES[i][1] <= h) return RAIL_SIZES[i];
		}
		return null;
	}

	 
	function zones() {
		var W = document.documentElement.clientWidth;
		var H = window.innerHeight;
		var header = document.querySelector('header');
		var top = Math.max(header ? header.getBoundingClientRect().bottom : 0, 0) + EDGE;
		var mid = W / 2;
		var out = { top: top };
		out.left = { l: EDGE, r: mid - KEEP_OUT, h: H - top - EDGE };
		out.right = { l: mid + KEEP_OUT, r: W - EDGE, h: H - top - EDGE };
		return out;
	}

	

	var APP = '.lw-p2p-cards > *, .lw-lp__hint, .lw-p2p-peer';
	var ads = [];
	function guard() {
		var els = document.querySelectorAll(APP), rects = [];
		for (var i = 0; i < els.length; i++) {
			var r = els[i].getBoundingClientRect();
			if (r.width && r.height && getComputedStyle(els[i]).visibility !== 'hidden') rects.push(r);
		}
		ads.forEach(function (box) {
			var a = box.getBoundingClientRect(), hit = false;
			for (var k = 0; k < rects.length && !hit; k++) {
				var c = rects[k];
				hit = a.left < c.right + EDGE && a.right > c.left - EDGE && a.top < c.bottom + EDGE && a.bottom > c.top - EDGE;
			}
			box.style.visibility = hit ? 'hidden' : '';
		});
	}
	var queued = false;
	function guardSoon() {
		if (queued) return;
		queued = true;
		requestAnimationFrame(function () { queued = false; guard(); });
	}
	function watchApp() {
		new MutationObserver(guardSoon).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
		 
		document.addEventListener('animationend', guardSoon, true);
		document.addEventListener('transitionend', guardSoon, true);
		window.addEventListener('scroll', guardSoon, { passive: true });
		window.addEventListener('resize', guardSoon);
		guardSoon();
	}

	var rails = [];
	function placeRails() {
		var z = zones();
		['left', 'right'].forEach(function (side) {
			var zone = z[side];
			var size = pick(zone.r - zone.l, zone.h);
			if (!size) return;
			var box = document.createElement('div');
			box.className = 'lw-adsense-rail lw-adsense-rail-' + side;
			box.style.cssText = 'position:absolute;z-index:1002;overflow:hidden;'
				+ 'top:' + Math.round(z.top + window.scrollY) + 'px;'
				+ 'left:' + Math.round(zone.l + (zone.r - zone.l - size[0]) / 2) + 'px;'
				+ 'width:' + size[0] + 'px;height:' + size[1] + 'px';
			var ins = makeIns('display:inline-block;width:' + size[0] + 'px;height:' + size[1] + 'px', 'rail_' + side);
			new MutationObserver(function () {
				if (ins.getAttribute('data-ad-status') === 'unfilled') box.style.display = 'none';
			}).observe(ins, { attributes: true, attributeFilter: ['data-ad-status'] });
			box.appendChild(ins);
			document.body.appendChild(box);
			rails.push({ box: box, side: side, w: size[0], h: size[1] });
			ads.push(box);
			request(ins);
		});
	}

	

	function recheck() {
		if (!rails.length) return;
		var z = zones();
		rails = rails.filter(function (r) {
			var zone = z[r.side];
			var left = parseFloat(r.box.style.left);
			var fits = left >= zone.l - 0.5 && left + r.w <= zone.r + 0.5 && r.h <= zone.h + 0.5;
			if (!fits) { r.box.remove(); ads.splice(ads.indexOf(r.box), 1); }
			return fits;
		});
	}

	

	function placeStrip() {
		var big = root.classList.contains('lw-adm-l');
		if (!big && !root.classList.contains('lw-adm')) return;
		var stage = document.querySelector('.lw-p2p-stage');
		var bar = document.querySelector('.lw-p2p-bar');
		if (!stage || !bar) { dropStripRoom(); return; }
		var tall = !big && window.matchMedia && window.matchMedia('(max-width: 767px) and (min-height: 780px)').matches;
		var arm = tall ? STRIP_AB[stripArm()] : null;
		var size = big ? [728, 90] : arm ? arm.size : [320, 50];
		var box = document.createElement('div');
		box.className = 'lw-adsense-strip';
		box.style.cssText = 'position:absolute;z-index:1002;overflow:hidden;width:' + size[0] + 'px;height:' + size[1] + 'px';
		var ins = makeIns('display:inline-block;width:' + size[0] + 'px;height:' + size[1] + 'px',
			big ? 'strip_728' : arm ? arm.place : 'strip_320', arm && arm.slot);
		box.appendChild(ins);
		var gone = false;
		

		function drop() {
			if (gone) return;
			gone = true;
			box.style.display = 'none';
		}
		function place() {
			if (gone) return;
			var s = stage.getBoundingClientRect();
			var b = bar.getBoundingClientRect();
			var room = b.top - s.bottom;
			if (room < size[1] || root.classList.contains('lw-p2p-carded')) { box.style.display = 'none'; return; }
			box.style.display = '';
			box.style.top = Math.round(s.bottom + (room - size[1]) / 2 + window.scrollY) + 'px';
			box.style.left = Math.round((document.documentElement.clientWidth - size[0]) / 2 + window.scrollX) + 'px';
		}
		new MutationObserver(function () {
			if (ins.getAttribute('data-ad-status') === 'unfilled') drop();
		}).observe(ins, { attributes: true, attributeFilter: ['data-ad-status'] });
		onBlocked.push(drop);
		document.body.appendChild(box);
		ads.push(box);
		place();
		if (window.ResizeObserver) {
			var ro = new ResizeObserver(place);
			ro.observe(stage);
			ro.observe(bar);
		}
		new MutationObserver(place).observe(root, { attributes: true, attributeFilter: ['class'] });
		window.addEventListener('resize', place);
		request(ins);
	}

	var wide = window.matchMedia && window.matchMedia('(pointer: fine) and (min-width: 1200px)');

	function start() {
		if (!root.classList.contains('lw-p2p-fx')) { dropStripRoom(); return; }
		placeStrip();
		if (wide && wide.matches) {
			placeRails();
			var t;
			window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { recheck(); guardSoon(); }, 150); });
		}
		if (ads.length) watchApp();
	}
	function whenIdle() {
		if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 3000 });
		else setTimeout(start, 1500);
	}
	if (document.readyState === 'complete') whenIdle();
	else window.addEventListener('load', whenIdle);
})();
