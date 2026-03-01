export function calculateResult(vehicleType, mileage, year, engineVol, ratio) {
    if (!vehicleType || !mileage || !year || !engineVol || !ratio) {
        return null;
    }

    const basePrice = 20;
    const typeCoeff = (vehicleType === 'suv') ? 1.3 : 1.0;
    const ageCoeff = (new Date().getFullYear() - year > 10) ? 1.2 : 1.0;

    let total = (basePrice * typeCoeff * ratio * ageCoeff) + (engineVol * 5);
    
    return Math.round(total);
}

function calc() {
    const result = document.querySelector('.calculating__result span');

    let vehicleType, mileage, year, engineVol, ratio;

    if (localStorage.getItem('vehicleType')) {
        vehicleType = localStorage.getItem('vehicleType');
    } else {
        vehicleType = 'passenger';
        localStorage.setItem('vehicleType', 'passenger');
    }

    if (localStorage.getItem('ratio')) {
        ratio = localStorage.getItem('ratio');
    } else {
        ratio = 1.2;
        localStorage.setItem('ratio', 1.2);
    }

    function calcTotal() {
        const total = calculateResult(vehicleType, mileage, year, engineVol, ratio);
        
        if (total === null) {
            result.textContent = '____';
            return;
        }

        result.textContent = total;
    }

    calcTotal();

    function initLocalSettings(selector, activeClass) {
        const elements = document.querySelectorAll(selector);

        elements.forEach(elem => {
            elem.classList.remove(activeClass);
            if (elem.getAttribute('id') === localStorage.getItem('vehicleType')) {
                elem.classList.add(activeClass);
            }
            if (elem.getAttribute('data-ratio') === localStorage.getItem('ratio')) {
                elem.classList.add(activeClass);
            }
        });
    }

    initLocalSettings('#gender div', 'calculating__choose-item_active');
    initLocalSettings('.calculating__choose_big div', 'calculating__choose-item_active');

    function getStaticInformation(selector, activeClass) {
        const elements = document.querySelectorAll(selector);

        elements.forEach(elem => {
            elem.addEventListener('click', (e) => {
                if (e.target.getAttribute('data-ratio')) {
                    ratio = +e.target.getAttribute('data-ratio');
                    localStorage.setItem('ratio', +e.target.getAttribute('data-ratio'));
                } else {
                    vehicleType = e.target.getAttribute('id');
                    localStorage.setItem('vehicleType', e.target.getAttribute('id'));
                }

                elements.forEach(elem => {
                    elem.classList.remove(activeClass);
                });

                e.target.classList.add(activeClass);

                calcTotal();
            });
        });
    }

    getStaticInformation('#gender div', 'calculating__choose-item_active');
    getStaticInformation('.calculating__choose_big div', 'calculating__choose-item_active');

    function getDynamicInformation(selector) {
        const input = document.querySelector(selector);

        input.addEventListener('input', () => {
            if (input.value.match(/\D/g) && selector !== '#engine') { // Для объема разрешим точку
                 if (!input.value.match(/^\d*\.?\d*$/)) {
                    input.style.border = "1px solid red";
                 } else {
                    input.style.border = "none";
                 }
            } else {
                input.style.border = "none";
            }

            const val = parseFloat(input.value);

            switch(input.getAttribute('id')) {
                case "mileage":
                    mileage = val;
                    break;
                case "year":
                    year = val;
                    break;
                case "engine":
                    engineVol = val;
                    break;
            }

            calcTotal();
        });
    }

    getDynamicInformation('#mileage');
    getDynamicInformation('#year');
    getDynamicInformation('#engine');

}

export default calc;