let currentPlayingId = null;

// Esta función se llama al hacer clic en un cuadro
function selectTile(numero, elElemTile) {
    const player = document.getElementById('global-player');

    // 1. Si ya estamos reproduciendo, pausar
    player.pause();

    // 2. Si se hace clic en el MISMO cuadro que está sonando, solo pausar y salir
    if (currentPlayingId === numero) {
        removeActiveStates();
        currentPlayingId = null;
        return;
    }

    // 3. Limpiar cualquier estado activo anterior
    removeActiveStates();

    // 4. Actualizar rutas y reproducir
    const rutaMusica = `musica/cancion${numero}.mp3`;
    player.src = rutaMusica;

    // 5. Activar el estado visual en el cuadro
    elElemTile.classList.add('active'); // Esto activa la imagen y oculta el número
    currentPlayingId = numero;

    // Reproducir
    player.play();

    console.log(`Reproduciendo pista ${numero}`);
}

// Función auxiliar para quitar la clase 'active' de todos los cuadros
function removeActiveStates() {
    const allTiles = document.querySelectorAll('.tile');
    allTiles.forEach(tile => {
        tile.classList.remove('active');
    });
}