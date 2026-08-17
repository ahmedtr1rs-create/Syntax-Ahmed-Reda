const circle = document.getElementById('bar-circle');
const bar = document.getElementById('container-navbar');


circle.onclick = () => {
    circle.classList.toggle('active');
    bar.classList.toggle('active');
}

document.addEventListener('click' , (e) => {
    if (!bar.contains(event.target) && !circle.contains(event.target)) {
        circle.classList.remove('active');
        bar.classList.remove('active');
    }
})

window.addEventListener('load' , () => {
    const intro = document.getElementById('intro');
    const txt = document.getElementById('txt-intro');

    setTimeout(() => {
            txt.classList.add('apper');
        } , 300)

    setTimeout(() => {
        intro.classList.add('hidden');
    } , 1500)
})


const nextb = document.getElementById('next-btn');
const prevb = document.getElementById('prev-btn');
const slider = document.getElementById('objs');

nextb.addEventListener('click' , () => {
    slider.scrollLeft += 200;
});
prevb.addEventListener('click' , () => {
    slider.scrollLeft -= 200;
});

const btn_up = document.getElementById('btn-up');

window.addEventListener('scroll' , function() {
    if (scrollY >= 300) {
        btn_up.style.display = 'block';
    }else {btn_up.style.display = 'none';}
})

btn_up.onclick = () => {
    window.scrollTo({
        top : 0,
        behavior: 'smooth'
    })
    
}


const dar_li = document.getElementById('light');

dar_li.addEventListener('click', function() {
    document.body.classList.toggle('light-mode');
    if (document.body.classList.contains('light-mode')) {
        dar_li.textContent = 'الوضع الليلي'
    } else {dar_li.textContent = 'الوضع النهاري'}
})