// Smooth Scroll
document.querySelectorAll('.nav-link').forEach(link => {

link.addEventListener('click', e => {

const target = document.querySelector(
link.getAttribute('href')
);

if(target){

e.preventDefault();

target.scrollIntoView({
behavior:'smooth'
});

}

});

});

// Dark Mode

const toggleButton =
document.getElementById('themeToggle');

const theme =
localStorage.getItem('theme');

if(theme === 'dark'){

document.body.classList.add('dark-mode');

toggleButton.innerHTML =
'<i class="bi bi-sun-fill"></i>';

}

toggleButton.addEventListener('click', () => {

document.body.classList.toggle('dark-mode');

if(document.body.classList.contains('dark-mode')){

localStorage.setItem('theme','dark');

toggleButton.innerHTML =
'<i class="bi bi-sun-fill"></i>';

}else{

localStorage.setItem('theme','light');

toggleButton.innerHTML =
'<i class="bi bi-moon-fill"></i>';

}

});

const navLinks =
document.querySelectorAll('.nav-link');

const menu =
document.querySelector('.navbar-collapse');

navLinks.forEach(link => {

link.addEventListener('click', () => {

if(window.innerWidth < 992){

new bootstrap.Collapse(
menu,
{
toggle:false
}
).hide();

}

});

});