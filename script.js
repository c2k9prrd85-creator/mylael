// PAGE NAVIGATION
function nextPage(number) {
    document.querySelectorAll('.screen').forEach(page => {
        page.classList.remove('active');
    });

    document.getElementById('page' + number).classList.add('active');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// YES BUTTON
function answerYes() {
    document.getElementById('finalMessage').style.display = 'block';
    document.querySelector('.choice').style.display = 'none';
}

// SECOND BUTTON
function moveNo() {
    const button = document.getElementById('noBtn');
    button.innerText = 'ARE YOU SURE?';
}
