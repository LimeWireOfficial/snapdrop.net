 

Events.on('load', () => {
    let c = document.createElement('canvas');
    document.body.appendChild(c);
    let style = c.style;
    style.width = '100%';
    style.height = '100%';
    

    style.position = 'fixed';
    style.zIndex = -1;
    style.top = 0;
    style.left = 0;
    style.pointerEvents = 'none';
    let ctx = c.getContext('2d');
    let x0, y0, w, h, dw;

    function init() {
        w = window.innerWidth;
        h = window.innerHeight;
        c.width = w;
        c.height = h;
        let offset = h > 380 ? 100 : 65;
        offset = h > 800 ? 116 : offset;
        x0 = w / 2;
        y0 = h - offset;
        dw = Math.max(w, h, 1000) / 13;
        drawCircles();
    }
    window.onresize = init;

    function drawCircle(radius) {
        ctx.beginPath();
        let color = Math.round(197 * (1 - radius / Math.max(w, h)));
        ctx.strokeStyle = 'rgba(' + color + ',' + color + ',' + color + ',0.1)';
        ctx.arc(x0, y0, radius, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.lineWidth = 2;
    }

    let step = 0;

    function drawCircles() {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < 8; i++) {
            drawCircle(dw * i + step % dw);
        }
        step += 1;
    }

    let loading = true;
    let running = false;
    
    
    
    
    const shown = () => c.getClientRects().length > 0 && document.visibilityState === 'visible';

    function animate() {
        if (running) return;
        if (!shown() || !(loading || step % dw < dw - 5)) return;
        running = true;
        requestAnimationFrame(function() {
            running = false;
            drawCircles();
            animate();
        });
    }
    window.animateBackground = function(l) {
        loading = l;
        animate();
    };
    document.addEventListener('visibilitychange', animate);
    init();
    animate();
    setTimeout(function() { window.animateBackground(false); }, 10000);
});


document.addEventListener("DOMContentLoaded", function() {
	
	setTimeout(function(){

	  const tooltip = document.createElement("div");
	  tooltip.className = "tooltip";
	  document.body.appendChild(tooltip);

	  document.querySelectorAll("[data-tooltip]").forEach(elem => {
		elem.addEventListener("mouseenter", function() {
		  tooltip.textContent = this.dataset.tooltip;
		  const rect = this.getBoundingClientRect();
		  tooltip.style.left = rect.left + window.scrollX + "px";
		  tooltip.style.top = rect.bottom + window.scrollY + "px";
		  tooltip.style.display = "block";
		});

		elem.addEventListener("mouseleave", function() {
		  tooltip.style.display = "none";
		});
	  });

	},0);
	
}); 