

(function () {
	

	var ADS_ON = false;
	if (!ADS_ON) return;
	'use strict';

	var CLIENT = 'ca-pub-6060266381293509';
	var SLOT = '4229675880';
	var HEIGHT = 280;
	var LOAD_MARGIN = '600px 0px';
	var KEEP_OUT = 418;
	var EDGE = 16;
	var RAIL_SIZES = [[300, 600], [160, 600], [300, 250], [250, 250]];

	var scriptAdded = false;
	function request(ins) {
		if (!scriptAdded) {
			scriptAdded = true;
			var s = document.createElement('script');
			s.async = true;
			s.crossOrigin = 'anonymous';
			s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + CLIENT;
			document.head.appendChild(s);
		}
		(window.adsbygoogle = window.adsbygoogle || []).push({});
	}

	function makeIns(style) {
		var ins = document.createElement('ins');
		ins.className = 'adsbygoogle';
		ins.style.cssText = style;
		ins.setAttribute('data-ad-client', CLIENT);
		ins.setAttribute('data-ad-slot', SLOT);
		return ins;
	}

	 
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

		var io = new IntersectionObserver(function (entries) {
			if (!entries.some(function (e) { return e.isIntersecting; })) return;
			io.disconnect();
			var unit = makeIns('display:block;width:100%;height:' + HEIGHT + 'px');
			

			new MutationObserver(function () {
				if (unit.getAttribute('data-ad-status') !== 'unfilled') return;
				if (box.getBoundingClientRect().top > window.innerHeight) box.style.display = 'none';
			}).observe(unit, { attributes: true, attributeFilter: ['data-ad-status'] });
			box.appendChild(unit);
			request(unit);
		}, { rootMargin: LOAD_MARGIN });
		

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
		var cards = document.querySelector('.lw-p2p-cards');
		var cardsLeft = W - EDGE;
		if (cards) {
			var kids = cards.children;
			var c = cards.getBoundingClientRect();
			cardsLeft = c.left + (parseFloat(getComputedStyle(cards).paddingLeft) || 0);
			for (var i = 0; i < kids.length; i++) cardsLeft = Math.min(cardsLeft, kids[i].getBoundingClientRect().left);
		}
		out.right = { l: mid + KEEP_OUT, r: cardsLeft - EDGE, h: H - top - EDGE };
		return out;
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
			var ins = makeIns('display:inline-block;width:' + size[0] + 'px;height:' + size[1] + 'px');
			new MutationObserver(function () {
				if (ins.getAttribute('data-ad-status') === 'unfilled') box.style.display = 'none';
			}).observe(ins, { attributes: true, attributeFilter: ['data-ad-status'] });
			box.appendChild(ins);
			document.body.appendChild(box);
			rails.push({ box: box, side: side, w: size[0], h: size[1] });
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
			if (!fits) r.box.remove();
			return fits;
		});
	}

	var wide = window.matchMedia && window.matchMedia('(pointer: fine) and (min-width: 1200px)');
	if (!wide || !wide.matches) return;

	function start() {
		if (!document.documentElement.classList.contains('lw-p2p-fx')) return;
		placeRails();
		var t;
		window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(recheck, 150); });
	}
	function whenIdle() {
		if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 3000 });
		else setTimeout(start, 1500);
	}
	if (document.readyState === 'complete') whenIdle();
	else window.addEventListener('load', whenIdle);
})();
