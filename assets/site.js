(function(){
var b=document.querySelector('.menubtn'),m=document.getElementById('mobmenu');
if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Close':'Menu';});}
var f=document.querySelector('.fabcall'),ft=document.querySelector('footer');
if(f&&ft&&'IntersectionObserver' in window){new IntersectionObserver(function(e){f.classList.toggle('hide',e[0].isIntersecting);}).observe(ft);}
})();
