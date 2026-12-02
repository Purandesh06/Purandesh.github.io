document.querySelectorAll('.rd').forEach(function(b){
  b.addEventListener('click',function(){
    b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');
  });
});
var views=[].slice.call(document.querySelectorAll('.view'));
var links=[].slice.call(document.querySelectorAll('.tabs a'));
function show(){
  var id=location.hash.slice(1);
  var isView=views.some(function(v){return v.id===id;});
  if(isView){current=id;}else if(id==='home'||id==='contact'){current='';}
  views.forEach(function(v){v.classList.toggle('active',v.id===current);});
  document.body.classList.toggle('tab-open',current!=='');
  var mark=(isView||id==='home'||id==='contact')?id:(current||'home');
  links.forEach(function(a){
    if(a.getAttribute('href')==='#'+mark){a.setAttribute('aria-current','page');}
    else{a.removeAttribute('aria-current');}
  });
  if(isView||id==='home'||id==='contact'){document.getElementById(id).scrollIntoView();}
}
var current='';
window.addEventListener('hashchange',show);
show();
var root=document.documentElement;
try{var saved=localStorage.getItem('theme');if(saved){root.dataset.theme=saved;}}catch(e){}
document.getElementById('theme').addEventListener('click',function(){
  var cur=root.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
  var next=cur==='dark'?'light':'dark';
  root.dataset.theme=next;
  try{localStorage.setItem('theme',next);}catch(e){}
});
