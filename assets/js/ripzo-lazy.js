// Lazy-load Vimeo preview iframes only when they approach the viewport.
// Keeps the initial page fast; previews still autoplay as soon as they are near.
(function () {
	var frames = document.querySelectorAll('iframe[data-src*="player.vimeo.com"]');
	if (!frames.length) return;

	function load(f) {
		if (!f.getAttribute("src")) f.setAttribute("src", f.getAttribute("data-src"));
	}

	if (!("IntersectionObserver" in window)) {
		frames.forEach(load);
		return;
	}

	var io = new IntersectionObserver(function (entries) {
		entries.forEach(function (e) {
			if (e.isIntersecting) {
				load(e.target);
				io.unobserve(e.target);
			}
		});
	}, { rootMargin: "600px" });

	frames.forEach(function (f) { io.observe(f); });
})();
