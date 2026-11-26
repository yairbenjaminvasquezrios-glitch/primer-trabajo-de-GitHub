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

    document.querySelectorAll(`#p${num} button`).forEach(btn => btn.disabled = true);
}

}
function activarScreamer() {
    const screamer = document.getElementById('screamer');
    
    // Muestra la imagen
    screamer.style.display = 'flex';

    // Activa pantalla completa
    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
    }

    // Genera el grito agudo
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscilador = audioCtx.createOscillator();
    const ganancia = audioCtx.createGain();

    oscilador.type = 'sawtooth';
    oscilador.frequency.setValueAtTime(900, audioCtx.currentTime); 
    oscilador.frequency.exponentialRampToValueAtTime(1400, audioCtx.currentTime + 0.1);
    oscilador.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.5);

    ganancia.gain.setValueAtTime(1, audioCtx.currentTime);

    oscilador.connect(ganancia);
    ganancia.connect(audioCtx.destination);

    oscilador.start();
    oscilador.stop(audioCtx.currentTime + 1.8); // El sonido dura 1.8 segundos

    // Vuelve a la página automáticamente después de 2 segundos (2000 milisegundos)
    setTimeout(() => {
        screamer.style.display = 'none'; // Oculta la imagen
        
        // Sale de pantalla completa si está activa
        if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
        }
    }, 2000);
}

