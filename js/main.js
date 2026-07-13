lucide.createIcons();
window.addEventListener('load',()=>{setTimeout(()=>{document.getElementById('loader').classList.add('hide');document.body.classList.remove('loading');},2000)});
const header=document.getElementById('header');
window.addEventListener('scroll',()=>{header.classList.toggle('scrolled',window.scrollY>40);document.getElementById('scrollTop').classList.toggle('show',window.scrollY>400)});
document.getElementById('scrollTop').addEventListener('click',()=>{window.scrollTo({top:0,behavior:'smooth'})});
const toggle=document.getElementById('menuToggle'),mobileNav=document.getElementById('mobileNav');
toggle.addEventListener('click',()=>{mobileNav.classList.toggle('open');document.body.style.overflow=mobileNav.classList.contains('open')?'hidden':''});
document.querySelectorAll('.mobile-nav .nav-link').forEach(a=>{a.addEventListener('click',()=>{mobileNav.classList.remove('open');document.body.style.overflow=''})});
document.querySelectorAll('.faq-question').forEach(btn=>{btn.addEventListener('click',()=>{const item=btn.parentElement,isOpen=item.classList.contains('open');document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));if(!isOpen)item.classList.add('open');lucide.createIcons()})});
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');if(entry.target.classList.contains('timeline-item'))entry.target.classList.add('reveal-in')}})},{threshold:.14});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const target=document.querySelector(a.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'})}})});
function handleForm(e){e.preventDefault();const nome=e.target.querySelector('input[type="text"]').value,msg=encodeURIComponent('Olá! Meu nome é '+nome+' e gostaria de agendar um horário.');window.open('https://wa.me/5500000000000?text='+msg,'_blank')}