const box = document.querySelector('.box')
const coordinateX = document.querySelector('.coordinateX')
const coordinateY = document.querySelector('.coordinateY')


box.addEventListener('mousemove', function(e) {
    let x = e.clientX;
    let y = e.clientY;

    coordinateX.textContent = x;
    coordinateY.textContent = y;
})