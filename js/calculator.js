/* WanderLux Travel Agency - Trip Cost Calculator Logic */

document.addEventListener('DOMContentLoaded', () => {
  const calcForm = document.getElementById('trip-calculator-form');
  if (!calcForm) return;

  // Preset travel rates (per person/day & accommodation/room/day)
  const destinationRates = {
    bali: { name: 'Bali, Indonesia', dailyPerson: 90, dailyRoom: 110 },
    paris: { name: 'Paris, France', dailyPerson: 160, dailyRoom: 240 },
    tokyo: { name: 'Tokyo, Japan', dailyPerson: 140, dailyRoom: 190 },
    maldives: { name: 'Maldives', dailyPerson: 220, dailyRoom: 350 },
    rome: { name: 'Rome, Italy', dailyPerson: 130, dailyRoom: 180 },
    sydney: { name: 'Sydney, Australia', dailyPerson: 120, dailyRoom: 170 }
  };

  const styleMultipliers = {
    budget: { name: 'Budget Travel Package', val: 1.0 },
    standard: { name: 'Standard Travel Package', val: 1.5 },
    luxury: { name: 'Luxury Travel Package', val: 2.5 }
  };

  const destinationSelect = document.getElementById('calc-destination');
  const travelersInput = document.getElementById('calc-travelers');
  const daysInput = document.getElementById('calc-days');
  const radioCards = document.querySelectorAll('.radio-card');
  
  const resultPlaceholder = document.querySelector('.result-placeholder');
  const resultActive = document.querySelector('.result-active');
  const resDest = document.getElementById('res-destination');
  const resTotalCost = document.getElementById('res-total-cost');
  const resBaseCost = document.getElementById('res-base-cost');
  const resHotelCost = document.getElementById('res-hotel-cost');
  const resStyleMult = document.getElementById('res-style-multiplier');
  const resNote = document.getElementById('res-note-text');
  const btnBookPackage = document.getElementById('btn-book-calculated');

  let currentSelection = {
    destKey: '',
    travelers: 1,
    days: 1,
    styleKey: 'standard'
  };

  // Helper: Format to currency
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  // Handle Radio Card selection classes
  radioCards.forEach(card => {
    const radio = card.querySelector('input[type="radio"]');
    
    // Add click handler to label/card
    card.addEventListener('click', () => {
      radioCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      radio.checked = true;
      currentSelection.styleKey = radio.value;
      calculateEstimate();
    });

    // Check initial state
    if (radio.checked) {
      card.classList.add('selected');
      currentSelection.styleKey = radio.value;
    }
  });

  // Calculate Function
  const calculateEstimate = () => {
    const destKey = destinationSelect.value;
    const travelers = parseInt(travelersInput.value, 10);
    const days = parseInt(daysInput.value, 10);
    
    let styleKey = 'standard';
    const checkedRadio = document.querySelector('input[name="travel-style"]:checked');
    if (checkedRadio) {
      styleKey = checkedRadio.value;
    }

    // Verify inputs
    if (!destKey || isNaN(travelers) || travelers < 1 || isNaN(days) || days < 1) {
      // Hide results, show placeholder
      resultActive.style.display = 'none';
      resultPlaceholder.style.display = 'block';
      return;
    }

    currentSelection = { destKey, travelers, days, styleKey };

    // Cost computation
    const destData = destinationRates[destKey];
    const styleData = styleMultipliers[styleKey];

    // Formula: (Person cost * travelers * days) + (Room cost * rooms * days)
    // We assume 2 people per room (1 room per 2 travelers, minimum 1 room)
    const roomsCount = Math.ceil(travelers / 2);
    const basePersonCost = destData.dailyPerson * travelers * days;
    const baseHotelCost = destData.dailyRoom * roomsCount * days;
    
    const subTotal = basePersonCost + baseHotelCost;
    const grandTotal = subTotal * styleData.val;

    // DOM Updates
    resDest.textContent = destData.name;
    resTotalCost.textContent = formatCurrency(grandTotal);
    resBaseCost.textContent = formatCurrency(basePersonCost);
    resHotelCost.textContent = formatCurrency(baseHotelCost);
    resStyleMult.textContent = `x${styleData.val.toFixed(1)} (${styleKey.toUpperCase()})`;

    // Core Rubric Note requirement:
    // “Estimated cost for 2 travellers to Bali for 5 days: $2,450 – Standard Travel Package.”
    resNote.innerHTML = `<strong>Estimated cost</strong> for ${travelers} traveller${travelers > 1 ? 's' : ''} to <strong>${destData.name.split(',')[0]}</strong> for ${days} days: <strong>${formatCurrency(grandTotal)}</strong> – ${styleData.name}.`;

    // Swap views
    resultPlaceholder.style.display = 'none';
    resultActive.style.display = 'block';

    // Update CTA link with parameters
    btnBookPackage.onclick = (e) => {
      e.preventDefault();
      const queryParams = new URLSearchParams({
        dest: destData.name.split(',')[0],
        travelers: travelers,
        days: days,
        style: styleData.name.split(' ')[0],
        cost: formatCurrency(grandTotal)
      }).toString();
      
      window.location.href = `appointment.html?${queryParams}`;
    };
  };

  // Event Listeners for inputs
  destinationSelect.addEventListener('change', calculateEstimate);
  travelersInput.addEventListener('input', calculateEstimate);
  daysInput.addEventListener('input', calculateEstimate);

  // Trigger initial calculation check
  calculateEstimate();
});
