let clics = 0;
const btn = document.getElementById("btnSecreto");

btn.onclick = () => {
  btn.textContent = `Tocame (${++clics}/100)`;
  if (clics === 100) document.getElementById("sorpresa").style.display = "block";
};

