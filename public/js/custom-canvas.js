const items = document.querySelectorAll('.accordion button');
function toggleAccordion() {
    const itemToggle = this.getAttribute('aria-expanded');

    for (i = 0; i < items.length; i++) {
        items[i].setAttribute('aria-expanded', 'false');
    }

    if (itemToggle == 'false') {
        this.setAttribute('aria-expanded', 'true');
    }
}
items.forEach((item) => item.addEventListener('click', toggleAccordion));


// start canvas js
const canvas = document.getElementById("stars");
if (canvas) {
  var ctx = canvas.getContext("2d");
}
let screen, stars, params = { speed: 2, number: 900, extinction: 3 };

setupStars();
updateStars();

function Star() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.z = Math.random() * canvas.width;

    this.move = function () {
        this.z -= params.speed;
        if (this.z <= 0) {
            this.z = canvas.width;
        }
    };

    this.show = function () {
        let x, y, rad, opacity;
        x = (this.x - screen.c[0]) * (canvas.width / this.z);
        x = x + screen.c[0];
        y = (this.y - screen.c[1]) * (canvas.width / this.z);
        y = y + screen.c[1];
        rad = canvas.width / this.z;
        opacity = (rad > params.extinction) ? 1.5 * (2 - rad / params.extinction) : 1;

        ctx.beginPath();
        ctx.fillStyle = "rgba(255, 209, 0, " + opacity + ")";
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
    }
}

// setup <canvas>, create all the starts
function setupStars() {
    screen = {
        w: window.innerWidth,
        h: window.innerHeight,
        c: [window.innerWidth * 0.5, window.innerHeight * 0.5]
    };
    window.cancelAnimationFrame(updateStars);
    canvas.width = screen.w;
    canvas.height = screen.h;
    stars = [];
    for (let i = 0; i < params.number; i++) {
        stars[i] = new Star();
    }
}

function updateStars() {
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    stars.forEach(function (s) {
        s.show();
        s.move();
    });
    window.requestAnimationFrame(updateStars);
}


// acordian

document.addEventListener('DOMContentLoaded', function () {
    const contentContainers = document.querySelectorAll('.accordion');

    contentContainers.forEach((content, index) => {
        const showMoreButton = document.createElement('div');
        showMoreButton.classList.add('show-more');
        showMoreButton.innerHTML = 'Show more &#9660';
        content.parentNode.insertBefore(showMoreButton, content.nextSibling);

        showMoreButton.addEventListener('click', function () {
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
                showMoreButton.innerHTML = 'Show more &#9660'; // Use &#9650; for chevron-up
            } else {
                content.style.maxHeight = content.scrollHeight + 'px';
                showMoreButton.innerHTML = 'Show less &#9650'; // Use &#9660; for chevron-down
            }
        });
    });
});