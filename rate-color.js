document.addEventListener('DOMContentLoaded',function(){
const pane=document.getElementById('settingsPane');
if(!pane)return;

const label=document.createElement('label');
label.textContent='Rate Detail Colour ';
label.style.cssText='display:block;margin:12px 0;font-weight:bold';

const picker=document.createElement('input');
picker.type='color';
picker.value=localStorage.getItem('ajma_rate_color')||'#1565C0';

label.appendChild(picker);
pane.appendChild(label);

function applyColor(c){
document.querySelectorAll('.rate p').forEach(function(x){
x.style.setProperty('color',c,'important');
});
}

applyColor(picker.value);

picker.addEventListener('input',function(){
localStorage.setItem('ajma_rate_color',picker.value);
applyColor(picker.value);
});
});
