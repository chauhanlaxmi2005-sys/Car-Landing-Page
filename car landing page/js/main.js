// =====================================================
// MAIN JAVASCRIPT FILE
// =====================================================

// =====================================================
// DOM ELEMENTS
// =====================================================
const vehiclesGrid = document.getElementById('vehiclesGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const featuredImage = document.getElementById('featured-image');
const car360Image = document.getElementById('car360Image');
const rotationSlider = document.getElementById('rotationSlider');
const rotationDegree = document.getElementById('rotationDegree');
const angleText = document.getElementById('angleText');
const customizerImage = document.getElementById('customizer-image');
const bookingForm = document.getElementById('bookingForm');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// =====================================================
// INITIALIZATION
// =====================================================
document.addEventListener('DOMContentLoaded', function() {
    initializeVehicles();
    initializeColorPalette();
    initializeWheels();
    initializeInterior();
    initializeComparator();
    initializeBookingForm();
    populateDealers();
    setupNavigationMenu();
    setupScrollAnimation();
    setup360View();
    initializeCalculator();
});

// =====================================================
// VEHICLE GRID
// =====================================================
function initializeVehicles() {
    displayVehicles('all');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filterType = this.getAttribute('data-filter');
            displayVehicles(filterType);
        });
    });
}

function displayVehicles(type) {
    const vehicles = getCarsByType(type);
    vehiclesGrid.innerHTML = '';
    
    vehicles.forEach((car, index) => {
        const vehicleCard = document.createElement('div');
        vehicleCard.classList.add('vehicle-card', 'stagger-item');
        vehicleCard.style.animationDelay = (index * 0.1) + 's';
        
        vehicleCard.innerHTML = `
            <div class="vehicle-image">
                <img src="${car.image}" alt="${car.name}">
            </div>
            <div class="vehicle-info">
                <div class="vehicle-name">${car.name}</div>
                <div class="vehicle-type">${car.type}</div>
                <div class="vehicle-price">${formatPrice(car.price)}</div>
                <div class="vehicle-specs">
                    <span>${car.power} HP</span>
                    <span>${car.acceleration}s</span>
                </div>
                <button class="vehicle-select-btn" onclick="selectVehicle(${car.id})">
                    View Details
                </button>
            </div>
        `;
        
        vehicleCard.addEventListener('click', () => selectVehicle(car.id));
        vehiclesGrid.appendChild(vehicleCard);
    });
}

// =====================================================
// VEHICLE SELECTION & FEATURED SECTION
// =====================================================
function selectVehicle(carId) {
    const car = getCarById(carId);
    if (!car) return;
    
    // Update featured section
    document.getElementById('featured-name').textContent = car.name;
    document.getElementById('featured-desc').textContent = car.description;
    document.getElementById('featured-engine').textContent = car.engine;
    document.getElementById('featured-power').textContent = car.power + ' HP';
    document.getElementById('featured-acceleration').textContent = car.acceleration;
    document.getElementById('featured-topspeed').textContent = car.topSpeed + ' km/h';
    document.getElementById('featured-image').src = car.image;
    
    // Store current car ID in localStorage
    localStorage.setItem('selectedCarId', carId);
    
    // Scroll to featured section
    document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
}

// =====================================================
// COLOR PALETTE
// =====================================================
function initializeColorPalette() {
    const colorPalette = document.getElementById('colorPalette');
    const colors = Object.entries(colorsData);
    
    colors.forEach(([key, color], index) => {
        const colorOption = document.createElement('div');
        colorOption.classList.add('color-option', 'stagger-item');
        colorOption.style.backgroundColor = color.hex;
        colorOption.style.animationDelay = (index * 0.1) + 's';
        colorOption.title = color.name;
        
        if (index === 0) colorOption.classList.add('active');
        
        colorOption.addEventListener('click', function() {
            document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            updateCustomizerPrice();
        });
        
        colorPalette.appendChild(colorOption);
    });
}

// =====================================================
// INTERIOR OPTIONS
// =====================================================
function initializeInterior() {
    const interiorOptions_container = document.getElementById('interiorOptions');
    
    interiorOptions.forEach((interior, index) => {
        const btn = document.createElement('button');
        btn.classList.add('variant-btn', 'stagger-item');
        btn.style.animationDelay = (index * 0.1) + 's';
        btn.textContent = interior.name;
        btn.setAttribute('data-id', interior.id);
        btn.setAttribute('data-price', interior.price);
        
        if (index === 0) btn.classList.add('active');
        
        btn.addEventListener('click', function() {
            document.querySelectorAll('#interiorOptions .variant-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            updateCustomizerPrice();
        });
        
        interiorOptions_container.appendChild(btn);
    });
}

// =====================================================
// WHEEL OPTIONS
// =====================================================
function initializeWheels() {
    const wheelOptions_container = document.getElementById('wheelOptions');
    
    wheelOptions.forEach((wheel, index) => {
        const btn = document.createElement('button');
        btn.classList.add('variant-btn', 'stagger-item');
        btn.style.animationDelay = (index * 0.1) + 's';
        btn.textContent = wheel.name;
        btn.setAttribute('data-id', wheel.id);
        btn.setAttribute('data-price', wheel.price);
        
        if (index === 0) btn.classList.add('active');
        
        btn.addEventListener('click', function() {
            document.querySelectorAll('#wheelOptions .variant-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            updateCustomizerPrice();
        });
        
        wheelOptions_container.appendChild(btn);
    });
}

// =====================================================
// CUSTOMIZER PRICING
// =====================================================
function updateCustomizerPrice() {
    const basePrice = 95000;
    let totalPrice = basePrice;
    
    // Add color price
    const activeColor = document.querySelector('.color-option.active');
    if (activeColor) {
        const colorName = activeColor.title;
        Object.entries(colorsData).forEach(([key, color]) => {
            if (color.name === colorName) {
                totalPrice += color.price;
            }
        });
    }
    
    // Add interior price
    const activeInterior = document.querySelector('#interiorOptions .variant-btn.active');
    if (activeInterior) {
        totalPrice += parseInt(activeInterior.getAttribute('data-price'));
    }
    
    // Add wheel price
    const activeWheel = document.querySelector('#wheelOptions .variant-btn.active');
    if (activeWheel) {
        totalPrice += parseInt(activeWheel.getAttribute('data-price'));
    }
    
    document.getElementById('customPrice').textContent = formatPrice(totalPrice);
    return totalPrice;
}

// =====================================================
// 360 CAR VIEW
// =====================================================
function setup360View() {
    rotationSlider.addEventListener('input', function() {
        const rotation = this.value;
        rotationDegree.textContent = rotation + '°';
        angleText.textContent = rotation + '°';
        updateCarRotation(rotation);
    });
    
    // Mouse drag support
    let isDragging = false;
    let startX = 0;
    let currentRotation = 0;
    
    car360Image.addEventListener('mousedown', function(e) {
        isDragging = true;
        startX = e.clientX;
    });
    
    document.addEventListener('mousemove', function(e) {
        if (!isDragging) return;
        
        const deltaX = e.clientX - startX;
        currentRotation = (currentRotation + deltaX * 0.5) % 360;
        
        if (currentRotation < 0) currentRotation += 360;
        
        rotationSlider.value = Math.floor(currentRotation);
        rotationDegree.textContent = rotationSlider.value + '°';
        angleText.textContent = rotationSlider.value + '°';
        updateCarRotation(rotationSlider.value);
        
        startX = e.clientX;
    });
    
    document.addEventListener('mouseup', function() {
        isDragging = false;
    });
}

function updateCarRotation(degree) {
    const imageIndex = Math.round((degree / 360) * 35) % 36;
    car360Image.src = `assets/images/360/view-${imageIndex}.jpg`;
}

// Auto rotate function
function rotateCarAuto() {
    let rotation = 0;
    const interval = setInterval(() => {
        rotation = (rotation + 5) % 360;
        rotationSlider.value = rotation;
        rotationDegree.textContent = rotation + '°';
        angleText.textContent = rotation + '°';
        updateCarRotation(rotation);
    }, 50);
    
    setTimeout(() => clearInterval(interval), 8000);
}

// =====================================================
// CONFIGURATOR
// =====================================================
let configuratorState = {
    model: null,
    engine: null,
    features: [],
    addons: []
};

// Initialize comparator
function initializeComparator() {
    const selects = [
        document.getElementById('compareCar1'),
        document.getElementById('compareCar2'),
        document.getElementById('compareCar3')
    ];
    
    selects.forEach(select => {
        carsData.forEach(car => {
            const option = document.createElement('option');
            option.value = car.id;
            option.textContent = car.name;
            select.appendChild(option);
        });
    });
}

function compareVehicles() {
    const car1Id = document.getElementById('compareCar1').value;
    const car2Id = document.getElementById('compareCar2').value;
    const car3Id = document.getElementById('compareCar3').value;
    
    if (!car1Id || !car2Id) {
        alert('Please select at least 2 cars to compare');
        return;
    }
    
    const cars = [];
    if (car1Id) cars.push(getCarById(parseInt(car1Id)));
    if (car2Id) cars.push(getCarById(parseInt(car2Id)));
    if (car3Id) cars.push(getCarById(parseInt(car3Id)));
    
    displayComparisonTable(cars);
}

function displayComparisonTable(cars) {
    const compareTable = document.getElementById('compareTable');
    let html = '<table><thead><tr><th>Specification</th>';
    
    cars.forEach(car => {
        html += `<th>${car.name}</th>`;
    });
    
    html += '</tr></thead><tbody>';
    
    const specs = ['price', 'engine', 'power', 'acceleration', 'topSpeed', 'fuelType', 'transmission', 'seating'];
    
    specs.forEach(spec => {
        html += `<tr><td>${spec.charAt(0).toUpperCase() + spec.slice(1)}</td>`;
        cars.forEach(car => {
            let value = car[spec];
            if (spec === 'price') value = formatPrice(value);
            html += `<td>${value}</td>`;
        });
        html += '</tr>';
    });
    
    html += '</tbody></table>';
    compareTable.innerHTML = html;
    
    compareTable.scrollIntoView({ behavior: 'smooth' });
}

// =====================================================
// EMI CALCULATOR
// =====================================================
function initializeCalculator() {
    const inputs = [
        'carPrice', 'carPriceRange',
        'downPayment', 'downPaymentRange',
        'tenure', 'tenureRange',
        'interestRate', 'interestRateRange'
    ];
    
    inputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', syncCalculatorInputs);
        }
    });
}

function syncCalculatorInputs(e) {
    const id = e.target.id;
    const value = e.target.value;
    
    if (id === 'carPrice') {
        document.getElementById('carPriceRange').value = value;
    } else if (id === 'carPriceRange') {
        document.getElementById('carPrice').value = value;
    } else if (id === 'downPayment') {
        document.getElementById('downPaymentRange').value = value;
    } else if (id === 'downPaymentRange') {
        document.getElementById('downPayment').value = value;
    } else if (id === 'tenure') {
        document.getElementById('tenureRange').value = value;
    } else if (id === 'tenureRange') {
        document.getElementById('tenure').value = value;
    } else if (id === 'interestRate') {
        document.getElementById('interestRateRange').value = value;
    } else if (id === 'interestRateRange') {
        document.getElementById('interestRate').value = value;
    }
}

function calculateEMI() {
    const principal = parseFloat(document.getElementById('carPrice').value);
    const downPayment = parseFloat(document.getElementById('downPayment').value);
    const months = parseInt(document.getElementById('tenure').value);
    const ratePerAnnum = parseFloat(document.getElementById('interestRate').value);
    
    const loanAmount = principal - downPayment;
    const monthlyRate = ratePerAnnum / 12 / 100;
    
    // EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
    let emi = 0;
    if (monthlyRate === 0) {
        emi = loanAmount / months;
    } else {
        emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
              (Math.pow(1 + monthlyRate, months) - 1);
    }
    
    const totalAmount = emi * months;
    const totalInterest = totalAmount - loanAmount;
    
    document.getElementById('emiResult').textContent = '₹ ' + formatNumber(Math.round(emi));
    document.getElementById('totalAmountResult').textContent = '₹ ' + formatNumber(Math.round(totalAmount));
    document.getElementById('interestResult').textContent = '₹ ' + formatNumber(Math.round(totalInterest));
}

// =====================================================
// BOOKING FORM
// =====================================================
function initializeBookingForm() {
    // Populate car models
    const bookingCarSelect = document.getElementById('bookingCar');
    carsData.forEach(car => {
        const option = document.createElement('option');
        option.value = car.id;
        option.textContent = car.name;
        bookingCarSelect.appendChild(option);
    });
    
    // Populate dealer locations
    const bookingLocationSelect = document.getElementById('bookingLocation');
    dealersData.forEach(dealer => {
        const option = document.createElement('option');
        option.value = dealer.id;
        option.textContent = dealer.city;
        bookingLocationSelect.appendChild(option);
    });
    
    // Form submission
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        console.log('Booking submitted:', data);
        alert('Thank you! Your test drive booking request has been submitted. We will contact you shortly!');
        this.reset();
    });
}

// =====================================================
// DEALERS
// =====================================================
function populateDealers() {
    const dealersList = document.getElementById('dealersList');
    
    dealersData.forEach(dealer => {
        const dealerCard = document.createElement('div');
        dealerCard.classList.add('dealer-card');
        
        const typeLabel = dealer.type === 'both' ? 'Showroom & Service' : 
                         dealer.type === 'showroom' ? 'Showroom' : 'Service Center';
        
        dealerCard.innerHTML = `
            <div class="dealer-name">${dealer.name}</div>
            <span class="dealer-type">${typeLabel}</span>
            <div class="dealer-info"><strong>📍</strong> ${dealer.address}</div>
            <div class="dealer-info"><strong>📞</strong> ${dealer.phone}</div>
            <div class="dealer-info"><strong>🕐</strong> ${dealer.hours}</div>
            <div class="dealer-distance">${dealer.distance}</div>
        `;
        
        dealersList.appendChild(dealerCard);
    });
    
    // Search functionality
    const dealerSearch = document.getElementById('dealerSearch');
    const dealerFilter = document.getElementById('dealerFilter');
    
    dealerSearch.addEventListener('input', filterDealers);
    dealerFilter.addEventListener('change', filterDealers);
}

function filterDealers() {
    const searchValue = document.getElementById('dealerSearch').value.toLowerCase();
    const typeValue = document.getElementById('dealerFilter').value;
    
    const dealerCards = document.querySelectorAll('.dealer-card');
    
    dealerCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        const typeLabel = card.querySelector('.dealer-type').textContent.toLowerCase();
        
        const matchesSearch = text.includes(searchValue);
        const matchesType = !typeValue || typeLabel.includes(typeValue);
        
        card.style.display = matchesSearch && matchesType ? 'block' : 'none';
    });
}

// =====================================================
// NAVIGATION
// =====================================================
function setupNavigationMenu() {
    hamburger.addEventListener('click', function() {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.style.display = 'none';
        });
    });
}

// =====================================================
// SCROLL ANIMATIONS
// =====================================================
function setupScrollAnimation() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.scroll-animate').forEach(el => {
        observer.observe(el);
    });
}

// =====================================================
// PARALLAX EFFECT
// =====================================================
window.addEventListener('scroll', function() {
    const parallaxElements = document.querySelectorAll('[data-speed]');
    const scrollY = window.pageYOffset;
    
    parallaxElements.forEach(el => {
        const speed = parseFloat(el.getAttribute('data-speed'));
        el.style.transform = `translateY(${scrollY * speed}px)`;
    });
});

// =====================================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// =====================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// =====================================================
// FEATURE SCROLL ANIMATIONS
// =====================================================
document.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset;
    const windowHeight = window.innerHeight;
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollTop + windowHeight > sectionTop + 200) {
            section.classList.add('active');
        }
    });
});
