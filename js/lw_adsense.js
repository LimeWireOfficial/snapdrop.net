

(function () {
	'use strict';

	var CLIENT = 'ca-pub-6060266381293509';
	var SLOT = '4229675880';
	var HEIGHT = 280;
	var LOAD_MARGIN = '600px 0px';

	var inner = document.querySelector('.lw-seo-inner');
	if (!inner || !('IntersectionObserver' in window)) return;

	var headings = inner.querySelectorAll(':scope > h2');
	var anchor = headings.length > 1 ? headings[1] : null;

	var box = document.createElement('div');
	box.className = 'lw-adsense';
	box.style.cssText = 'margin:2rem auto;width:100%;height:' + HEIGHT + 'px;overflow:hidden';

	var unit = document.createElement('ins');
	unit.className = 'adsbygoogle';
	unit.style.cssText = 'display:block;width:100%;height:' + HEIGHT + 'px';
	unit.setAttribute('data-ad-client', CLIENT);
	unit.setAttribute('data-ad-slot', SLOT);
	box.appendChild(unit);

	

	var target = anchor || inner.lastElementChild;
	if (!target || target.getBoundingClientRect().top < window.innerHeight) return;
	if (anchor) inner.insertBefore(box, anchor); else inner.appendChild(box);

	function load() {
		var s = document.createElement('script');
		s.async = true;
		s.crossOrigin = 'anonymous';
		s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + CLIENT;
		document.head.appendChild(s);
		(window.adsbygoogle = window.adsbygoogle || []).push({});
	}

	

	new MutationObserver(function () {
		if (unit.getAttribute('data-ad-status') !== 'unfilled') return;
		if (box.getBoundingClientRect().top > window.innerHeight) box.style.display = 'none';
	}).observe(unit, { attributes: true, attributeFilter: ['data-ad-status'] });

	var io = new IntersectionObserver(function (entries) {
		if (!entries.some(function (e) { return e.isIntersecting; })) return;
		io.disconnect();
		load();
	}, { rootMargin: LOAD_MARGIN });
	io.observe(box);
})();
