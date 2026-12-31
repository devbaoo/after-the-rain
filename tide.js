const tide = document.getElementById('tide');
const plate = document.querySelector('.registered');
function develop() {
  const level = tide.valueAsNumber;
  const words = level === 0 ? 'Pale' : level < 35 ? 'Faint blue' : level < 72 ? 'Rising blue' : 'Saturated blue';
  plate.style.setProperty('--amount', level / 100);
  tide.style.setProperty('--extent', level + '%');
  tide.setAttribute('aria-valuetext', `${words}, ${level}% of colour range`);
}
tide.addEventListener('input', develop);
develop();
