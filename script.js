const textarea = document.querySelector('textarea');
const total = document.getElementById('total');
const remain = document.getElementById('remain');

function updatecounter() {
    total.textContent = textarea.value.length;
    remain.textContent = textarea.getAttribute('maxlength') - textarea.value.length;
}

textarea.addEventListener('keyup', updatecounter);


updatecounter();