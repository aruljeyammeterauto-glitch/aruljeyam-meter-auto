document.addEventListener('DOMContentLoaded',function(){
const cards=document.querySelectorAll('.admins .admin');

cards.forEach(function(card,i){
const n=i+1;
const nameKey='ajma_admin_name_'+n;
const phoneKey='ajma_admin_phone_'+n;

const nameInput=document.createElement('input');
nameInput.type='text';
nameInput.placeholder='Admin Name';
nameInput.value=localStorage.getItem(nameKey)||'';

const phoneInput=document.createElement('input');
phoneInput.type='tel';
phoneInput.placeholder='Phone Number';
phoneInput.value=localStorage.getItem(phoneKey)||'';

nameInput.style.cssText='display:block;width:90%;margin:6px auto;padding:8px';
phoneInput.style.cssText='display:block;width:90%;margin:6px auto;padding:8px';
const save=document.createElement('button');
save.type='button';
save.textContent='Save';

save.onclick=function(){
localStorage.setItem(nameKey,nameInput.value.trim());
localStorage.setItem(phoneKey,phoneInput.value.trim());
alert('Admin '+n+' saved');
};

card.appendChild(nameInput);
card.appendChild(phoneInput);
card.appendChild(save);
});
});
