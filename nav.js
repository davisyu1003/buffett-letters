function toggle(id){
var el=document.getElementById(id),t=el.previousElementSibling;
el.classList.toggle('open');t.classList.toggle('open');
}
document.querySelector('.main').addEventListener('click',function(){
document.getElementById('sidebar').classList.remove('open');
});
