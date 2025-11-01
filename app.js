const nextBtn = document.querySelector('.nextbtn');
const previousbtn = document.querySelector('.previousbtn');
const progress = document.querySelector('.progress');
const steps = document.querySelectorAll('.circle');

let stepProgress = 1;

nextBtn.addEventListener('click' , () => {
    stepProgress ++;
    if(stepProgress > steps.length) stepProgress = 4;
    updateStep()
})

previousbtn.addEventListener('click' , () => {
    stepProgress --;
    if(stepProgress < 1) stepProgress = 1;
    updateStep()
})

function updateStep() {
    steps.forEach((step , index) => index < stepProgress ? step.classList.add('active') : step.classList.remove('active'))
    if(stepProgress == 1) {
        nextBtn.style.disabled = true;
    }


    const activeSteps = document.querySelectorAll('.active');

    progress.style.width = ((activeSteps.length - 1) / (steps.length - 1)) * 100 + '%';

    if(stepProgress == 1) {
        previousbtn.disabled = true;
    }else if (stepProgress == 4){
        nextBtn.disabled = true
    }else {
        nextBtn.disabled = false;
        previousbtn.disabled = false;
    }
}
