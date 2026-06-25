// On Load
window.onload = function () {

    setTimeout(() => {

        const hash = window.location.hash.substring(1);

        if (hash) {
            showTab(hash);
        }

    }, 100);

}

function showTab(event, tabId) {

    // hide all contents
    const contents = document.querySelectorAll('.tab-content');

    contents.forEach(content => {
        content.classList.remove('active');
    });

    // remove active from buttons
    const buttons = document.querySelectorAll('.tab-btn');

    buttons.forEach(button => {
        button.classList.remove('active');
    });

    // show selected content
    document.getElementById(tabId).classList.add('active');

    // activate clicked button
    event.currentTarget.classList.add('active');
}


// COUNTER

let valueDisplays = document.querySelectorAll(".num");
let interval = 5000;

valueDisplays.forEach((valueDisplay) => {
    let startValue = 0;
    let endValue = parseInt(valueDisplay.getAttribute("data-val"));
    let duration = Math.floor(interval / endValue);
    let counter = setInterval(function () {
        startValue += 1;
        valueDisplay.textContent = startValue;
        if (startValue == endValue) {
            clearInterval(counter);
        }
    }, duration);
})

// PROGRAM
function showProgram(id) {
    document.querySelectorAll('.program-section')
        .forEach(section => {
            section.classList.remove('active');
        });

    const target = document.getElementById(id);

    if (target) {
        target.classList.add('active');
    }
}

window.addEventListener('load', () => {
    const hash = window.location.hash.substring(1);

    if (hash) {
        showProgram(hash);
    } else {
        showProgram('sosial');
    }
});

