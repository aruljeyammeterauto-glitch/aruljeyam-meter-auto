document.addEventListener('DOMContentLoaded',function(){
const lang=document.getElementById('lang');
if(!lang)return;

const translations={
'அருள்ஜெயம் மீட்டர் ஆட்டோ':'Aruljeyam Meter Auto',
'மதுரை மாவட்டம்':'Madurai District',
'பாதுகாப்பான பயணம்':'Safe Journey',
'தெளிவான கட்டணம்':'Transparent Fare',
'நேர்மையான சேவை':'Honest Service',
'பகல்':'DAY',
'இரவு':'NIGHT',
'காத்திருப்பு':'Waiting',
'ரத்து கட்டணம்':'Cancellation Fee',
'எங்கள் நிர்வாகம்':'Our Administration',
'படங்கள்':'Images',
'வீடியோக்கள்':'Videos',
'Phone பின்னர் சேர்க்கலாம்':'Phone can be added later',
'1 முதல் 5 Star வரை உங்கள் விருப்பப்படி தேர்வு செய்யுங்கள்':'Choose from 1 to 5 Stars',
'ஒரு Star-ஐத் தொடுங்கள்':'Tap a Star',
'Google Review செய்ய':'Submit Google Review',
'நன்றி':'Thank You'
};
const original=new Map();

function translatePage(toEnglish){
const walker=document.createTreeWalker(
document.body,
NodeFilter.SHOW_TEXT
);

let node;
while(node=walker.nextNode()){
const parent=node.parentElement;
if(!parent)continue;

if(['SCRIPT','STYLE','INPUT','TEXTAREA','OPTION'].includes(parent.tagName))continue;

if(!original.has(node))original.set(node,node.nodeValue);

const base=original.get(node);

if(toEnglish){
let text=base;
Object.keys(translations).forEach(function(ta){
text=text.split(ta).join(translations[ta]);
});
node.nodeValue=text;
}else{
node.nodeValue=base;
}
}
}
const savedLang=localStorage.getItem('ajma_language')||lang.value||'ta';
lang.value=savedLang;
document.documentElement.lang=savedLang;

translatePage(savedLang==='en');

lang.addEventListener('change',function(){
const selected=lang.value;
localStorage.setItem('ajma_language',selected);
document.documentElement.lang=selected;
translatePage(selected==='en');
});
});
document.addEventListener('DOMContentLoaded',function(){
const lang=document.getElementById('lang');
const title=document.querySelector('.name-main');
if(!lang||!title)return;

function fixBrand(){
if(lang.value==='en'){
title.childNodes[0].nodeValue='Aruljeyam Meter Auto';
title.classList.add('brand-en');
}else{
title.childNodes[0].nodeValue='அருள்ஜெயம் மீட்டர்';
title.classList.remove('brand-en');
}
}

fixBrand();
lang.addEventListener('change',fixBrand);
});
document.addEventListener('DOMContentLoaded',function(){
const lang=document.getElementById('lang');
const review=document.getElementById('reviewText');
if(!lang||!review)return;

function reviewLanguage(){
review.placeholder=lang.value==='en'
?'Write your review here...'
:'உங்கள் கருத்தை இங்கே எழுதுங்கள்...';
}

reviewLanguage();
lang.addEventListener('change',reviewLanguage);
});
