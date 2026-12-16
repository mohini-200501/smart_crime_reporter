// Hover and keyboard tooltips for the analytics dashboard.
// Bars, columns and segments carry data-tip-title / data-tip-value; the trend
// chart reads its points from a json_script block and shows a crosshair.
(function () {
    const tooltip = document.createElement('div');
    tooltip.className = 'viz-tooltip';
    tooltip.setAttribute('role', 'tooltip');
    tooltip.hidden = true;

    const format = new Intl.NumberFormat('en-IN');

    function show(title, value, x, y) {
        tooltip.innerHTML = '';
        const strong = document.createElement('strong');
        strong.textContent = title;
        tooltip.append(strong, document.createTextNode(value));
        tooltip.hidden = false;

        const { width, height } = tooltip.getBoundingClientRect();
        const left = Math.min(Math.max(8, x - width / 2), window.innerWidth - width - 8);
        const top = y - height - 12 < 8 ? y + 16 : y - height - 12;
        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${top}px`;
    }

    function hide() {
        tooltip.hidden = true;
    }

    function bindMarks() {
        document.querySelectorAll('[data-tip-title]').forEach((el) => {
            const open = (x, y) => show(el.dataset.tipTitle, el.dataset.tipValue, x, y);
            el.addEventListener('mousemove', (event) => open(event.clientX, event.clientY));
            el.addEventListener('focus', () => {
                const rect = el.getBoundingClientRect();
                open(rect.left + rect.width / 2, rect.top);
            });
            el.addEventListener('mouseleave', hide);
            el.addEventListener('blur', hide);
        });
    }

    function bindTrend(svg) {
        const source = document.getElementById(svg.dataset.trend);
        if (!source) return;
        const points = JSON.parse(source.textContent);
        const group = svg.querySelector('[data-crosshair]');
        const line = svg.querySelector('[data-crosshair-line]');
        const dot = svg.querySelector('[data-crosshair-dot]');
        const hit = svg.querySelector('[data-crosshair-hit]');

        function nearest(clientX) {
            const matrix = svg.getScreenCTM();
            if (!matrix) return null;
            const x = (clientX - matrix.e) / matrix.a;
            return points.reduce((best, p) => (Math.abs(p.x - x) < Math.abs(best.x - x) ? p : best));
        }

        hit.addEventListener('mousemove', (event) => {
            const point = nearest(event.clientX);
            if (!point) return;
            line.setAttribute('x1', point.x);
            line.setAttribute('x2', point.x);
            dot.setAttribute('cx', point.x);
            dot.setAttribute('cy', point.y);
            group.style.display = '';

            const matrix = svg.getScreenCTM();
            show(point.label, `${format.format(point.count)} reports`,
                matrix.a * point.x + matrix.e, matrix.d * point.y + matrix.f);
        });
        hit.addEventListener('mouseleave', () => {
            group.style.display = 'none';
            hide();
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        document.body.append(tooltip);
        bindMarks();
        document.querySelectorAll('svg[data-trend]').forEach(bindTrend);
    });
})();
