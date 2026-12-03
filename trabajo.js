(() => {
    const body = document.body;
    const boton = document.createElement("button");
  
    boton.textContent = "NO TOCAR";
    // Evento al hacer clic
    boton.addEventListener("click", () => {
      body.animate(
        { rotate: "100000deg" },
        { duration: 10000 }
      );
    });
  
    body.appendChild(boton);
  })();
  