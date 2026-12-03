let ok = 0, mal = 0;
const panel = document.getElementById('contenedor-panel');

if (panel) {
    panel.innerHTML = `
        <div class="marcador-box">
            <h3>Panel de Resultados</h3>
            <p>Correctas: <strong id="ok" style="color: green;">0</strong></p>
            <p>Incorrectas: <strong id="mal" style="color: red;">0</strong></p>
            <p>Errores: <strong id="porcentaje">0%</strong></p>
        </div>`;
}

function responder(num, esCorrecta, msj) {
    alert(esCorrecta ? "¡GENIO! " + msj : "Incorrecto. (" + msj + ")");
    esCorrecta ? ok++ : mal++;

    document.getElementById('ok').innerText = ok;
    document.getElementById('mal').innerText = mal;
    document.getElementById('porcentaje').innerText = ((mal / (ok + mal)) * 100).toFixed(1) + "%";

    // Acá reemplazamos el .forEach por el bucle for:
    const botones = document.querySelectorAll(`#p${num} button`);
    for (let i = 0; i < botones.length; i++) {
        botones[i].disabled = true;
}
}
function activarScreamer() {
    const s = document.getElementById('screamer'), ctx = new AudioContext(), osc = ctx.createOscillator(), t = ctx.currentTime;
    s.style.display = 'flex';
    document.documentElement.requestFullscreen?.().catch(() => {});

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(900, t);
    osc.frequency.exponentialRampToValueAtTime(1400, t + 0.1);
    osc.frequency.exponentialRampToValueAtTime(600, t + 0.5);
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(t + 1.8);

    setTimeout(() => {
        s.style.display = 'none';
        if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    }, 2000);
}

