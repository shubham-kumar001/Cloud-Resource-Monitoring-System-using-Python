async function loadMetrics() {
    const res = await fetch("/api/metrics");
    const data = await res.json();

    updateMeter("cpu", data.cpu, "#e74c3c");
    updateMeter("ram", data.ram, "#f39c12");
    updateMeter("disk", data.disk, "#27ae60");

    document.getElementById("hostname").innerText = data.hostname;
    document.getElementById("os").innerText = data.os;
}

function updateMeter(id, value, color) {
    const circle = document.querySelector(`.${id}`);
    const text = document.getElementById(id);

    const degree = value * 3.6;

    circle.style.background = `
        conic-gradient(${color} ${degree}deg, #e0e0e0 ${degree}deg)
    `;
    text.innerText = value + "%";
}

setInterval(loadMetrics, 5000);
window.onload = loadMetrics;
