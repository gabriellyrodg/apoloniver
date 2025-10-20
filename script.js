// Função confete automático
function startConfetti(){
  for(let i=0;i<120;i++){
    const conf=document.createElement('div');
    conf.classList.add('confetti');
    conf.style.left=Math.random()*100+'vw';
    conf.style.background='hsl('+Math.random()*360+',100%,70%)';
    conf.style.animationDuration=(2+Math.random()*3)+'s';
    document.body.appendChild(conf);
    setTimeout(()=>conf.remove(),5000);
  }
}
window.addEventListener('load',startConfetti);

