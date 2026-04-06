
function mostrarImagem(event){
  document.getElementById("imagem").src = URL.createObjectURL(event.target.files[0]);
}
