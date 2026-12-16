const panel = document.querySelector('.left-panel');
const indicator = document.querySelector('.hover-indicator');
const buttons = document.querySelectorAll('.left-panel-button');
buttons.forEach(button =>{
    button.addEventListener('mouseenter', () => {
        indicator.style.height = `${button.offsetHeight}px`;
        indicator.style.transform = `translateY(${button.offsetTop}px)`;
        indicator.style.opacity = '1';
    });
});
panel.addEventListener('mouseleave', () => {
    indicator.style.opacity = '0';
});