console.log('¡El archivo de JS esta funcionando!');

const boton = document.getElementById('boton');
const texto = document.getElementById('mensaje'); 

boton.addEventListener('click', () => {
    console.log('El boton ha sido pulsado correctamente');
    texto.textContent = 'Este mensaje ha sido generado por arte me magia';

});