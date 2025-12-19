document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('abrir-carta').addEventListener('click', function() {
    const cartaInicial = document.getElementById('carta-inicial');
    const contenidoPrincipal = document.getElementById('contenido-principal');

    this.style.transform = 'scale(0.9)';
    cartaInicial.style.opacity = '0';

    setTimeout(() => {
      cartaInicial.style.display = 'none';
      contenidoPrincipal.style.display = 'block';
      iniciarCorazones();
      animarFotos();
    }, 1000);
  });
});

function iniciarCorazones() {
  setInterval(crearCorazon, 500);
}

function crearCorazon() {
  const corazon = document.createElement('div');
  corazon.classList.add('corazon');
  const corazones = ['💖', '💘', '💝', '💗', '💓', '💞'];
  corazon.innerHTML = corazones[Math.floor(Math.random() * corazones.length)];
  corazon.style.left = Math.random() * 100 + 'vw';
  corazon.style.animationDuration = (3 + Math.random() * 4) + 's';
  corazon.style.fontSize = (18 + Math.random() * 20) + 'px';
  corazon.style.opacity = (0.6 + Math.random() * 0.4);
  document.body.appendChild(corazon);

  setTimeout(() => { if(corazon.parentNode) corazon.parentNode.removeChild(corazon); }, 7000);
}

function animarFotos() {
  const contenedores = document.querySelectorAll('.foto-container');
  contenedores.forEach((contenedor, index) => {
    contenedor.style.animation = `flotar ${8 + Math.random()*4}s infinite ease-in-out`;
    contenedor.style.animationDelay = `${index*0.2}s`;
    setInterval(() => {
      contenedor.style.filter='brightness(1.1)';
      setTimeout(() => contenedor.style.filter='brightness(1)',1000);
    }, 5000 + Math.random()*5000);
  });
}

document.addEventListener('click', function(e){
  if(document.getElementById('contenido-principal').style.display==='block'){
    crearExplosionCorazones(e.clientX,e.clientY);
  }
});

function crearExplosionCorazones(x,y){
  for(let i=0;i<8;i++){
    setTimeout(()=>{
      const corazon=document.createElement('div');
      corazon.classList.add('corazon');
      corazon.innerHTML='💖';
      corazon.style.left=x+'px';
      corazon.style.top=y+'px';
      corazon.style.animationDuration='2s';
      corazon.style.fontSize='25px';
      document.body.appendChild(corazon);
      setTimeout(()=>{if(corazon.parentNode) corazon.parentNode.removeChild(corazon);},2000);
    }, i*100);
  }
}
