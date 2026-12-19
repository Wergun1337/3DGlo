import timer from './modules/timer.js';
import menu from './modules/menu.js';
import modal from './modules/modal.js';
import validation from './modules/validation.js';
import tabs from './modules/tabs.js';
import slider from './modules/slider.js';
import calculator from './modules/calculator.js';
import sendForm from './modules/sendForm.js';

timer('2027-01-01T00:00:00');
menu();
modal();
validation();
tabs();
slider();
calculator();
sendForm({
    formID: 'form1'
});