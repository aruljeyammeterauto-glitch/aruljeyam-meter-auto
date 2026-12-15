document.addEventListener('DOMContentLoaded',function(){
const box=document.querySelector('.admins');
if(!box)return;
const cards=box.querySelectorAll('.admin');

cards.forEach(function(card,i){
const n=i+1;
const key='ajma_admin_photo_'+n;

const img=document.createElement('img');
img.alt='Admin '+n;
img.style.cssText='width:120px;height:120px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 6px;border:2px solid #d4af37';

const saved=localStorage.getItem(key);
if(saved)img.src=saved;

const input=document.createElement('input');
input.type='file';
input.accept='image/*';
input.style.cssText='display:block;width:100%;margin:6px auto';

input.onchange=function(){
const file=input.files&&input.files[0];
if(!file)return;
const reader=new FileReader();
reader

.onload=function(e){
img.src=e.target.result;
localStorage.setItem(key,e.target.result);
};
reader.readAsDataURL(file);
};

card.insertBefore(input,card.firstChild);
card.insertBefore(img,card.firstChild);
});
});
