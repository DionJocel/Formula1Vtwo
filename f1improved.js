const roles = [
    "Dead",
    "Found the Body",
    "Suspect 1",
    "Suspect 2",
    "Jailed",
    "Who Did It"
];

const roleButtonText = {
    "Dead": "Reveal Who Died",
    "Found the Body": "Reveal Who Found the Body", 
    "Suspect 1": "Reveal First Suspect",
    "Suspect 2": "Reveal Second Suspect",
    "Jailed": "Reveal Who Got Jailed",
    "Who Did It": "Reveal The Culprit"
};

const teams = {
    mercedes: {
        fullName: "Mercedes-AMG Petronas F1 Team",
        logo: "images/mercedes.png",
        primaryColor: "#00D2BE",
        carImage: "images/mercedes-car.webp",
        powerUnit: "Mercedes",
        chassis: "W16",
        teamPrincipal: "Toto Wolff",
        drivers: ["George Russell", "Kimi Antonelli"]
    },
    redbull: {
        fullName: "Oracle Red Bull Racing",
        logo: "images/redbull.png",
        primaryColor: "#3671C6",
        carImage: "images/redbull-car.webp",
        powerUnit: "Honda RBPT",
        chassis: "RB21",
        teamPrincipal: "Christian Horner",
        drivers: ["Max Verstappen", "Yuki Tsunoda"]
    },
    ferrari: {
        fullName: "Scuderia Ferrari",
        logo: "images/ferrari.png",
        primaryColor: "#DC0000",
        carImage: "images/ferrari-car.webp",
        powerUnit: "Ferrari",
        chassis: "SF-25",
        teamPrincipal: "Frédéric Vasseur",
        drivers: ["Charles Leclerc", "Lewis Hamilton"]
    },
    mclaren: {
        fullName: "McLaren F1 Team",
        logo: "images/mclaren.png",
        primaryColor: "#FF8000",
        carImage: "images/mclaren-car.webp",
        powerUnit: "Mercedes",
        chassis: "MCL60",
        teamPrincipal: "Andrea Stella",
        drivers: ["Lando Norris", "Oscar Piastri"]
    },
    alpine: {
        fullName: "BWT Alpine F1 Team",
        logo: "images/alpine.png",
        primaryColor: "#0090FF",
        carImage: "images/alpine-car.webp",
        powerUnit: "Renault",
        chassis: "A525",
        teamPrincipal: "Bruno Famin",
        drivers: ["Pierre Gasly", "Franco Colapinto"]
    },
    astonmartin: {
        fullName: "Aston Martin F1 Team",
        logo: "images/astonmartin.png",
        primaryColor: "#006F62",
        carImage: "images/astonmartin-car.webp",
        powerUnit: "Mercedes",
        chassis: "AMR25",
        teamPrincipal: "Mike Krack",
        drivers: ["Fernando Alonso", "Lance Stroll"]
    },
    williams: {
        fullName: "Williams Racing",
        logo: "images/williams.png",
        primaryColor: "#005AFF",
        carImage: "images/williams-car.webp",
        powerUnit: "Mercedes",
        chassis: "FW47",
        teamPrincipal: "James Vowles",
        drivers: ["Carlos Sainz", "Alexander Albon"]
    },
    rb: {
        fullName: "Racing Bulls F1 Team",
        logo: "images/rb.png",
        primaryColor: "#6692FF",
        carImage: "images/rb-car.webp",
        powerUnit: "Honda RBPT",
        chassis: "VCARB02",
        teamPrincipal: "Laurent Mekies",
        drivers: ["Liam Lawson", "Isack Hadjar"]
    },
    sauber: {
        fullName: "Stake F1 Team Kick Sauber",
        logo: "images/kick.webp",
        primaryColor: "#52E252",
        carImage: "images/kick-car.webp",
        powerUnit: "Ferrari",
        chassis: "C45",
        teamPrincipal: "Alessandro Alunni Bravi",
        drivers: ["Gabriel Bortoleto", "Nico Hulkenberg"]
    },
    haas: {
        fullName: "Haas F1 Team",
        logo: "images/haas.png",
        primaryColor: "#B6BABD",
        carImage: "images/haas-car.webp",
        powerUnit: "Ferrari",
        chassis: "VF-25",
        teamPrincipal: "Ayao Komatsu",
        drivers: ["Oliver Bearman", "Esteban Ocon"]
    }
};

const drivers = [
    { name: "Lando Norris", team: "mclaren", number: "4", photo: "images/norris.webp" },
    { name: "Oscar Piastri", team: "mclaren", number: "81", photo: "images/piastri.webp" },
    { name: "Max Verstappen", team: "redbull", number: "1", photo: "images/verstappen.webp" },
    { name: "Yuki Tsunoda", team: "redbull", number: "22", photo: "images/tsunoda.webp" },
    { name: "George Russell", team: "mercedes", number: "63", photo: "images/russell.webp" },
    { name: "Kimi Antonelli", team: "mercedes", number: "47", photo: "images/antonelli.webp" },
    { name: "Charles Leclerc", team: "ferrari", number: "16", photo: "images/leclerc.webp" },
    { name: "Lewis Hamilton", team: "ferrari", number: "44", photo: "images/hamilton.webp" },
    { name: "Carlos Sainz", team: "williams", number: "55", photo: "images/sainz.webp" },
    { name: "Alexander Albon", team: "williams", number: "23", photo: "images/albon.webp" },
    { name: "Oliver Bearman", team: "haas", number: "87", photo: "images/bearman.webp" },
    { name: "Esteban Ocon", team: "haas", number: "31", photo: "images/ocon.webp" },
    { name: "Fernando Alonso", team: "astonmartin", number: "14", photo: "images/alonso.webp" },
    { name: "Lance Stroll", team: "astonmartin", number: "18", photo: "images/stroll.webp" },
    { name: "Liam Lawson", team: "rb", number: "40", photo: "images/lawson.webp" },
    { name: "Isack Hadjar", team: "rb", number: "37", photo: "images/hadjar.webp" },
    { name: "Gabriel Bortoleto", team: "sauber", number: "99", photo: "images/bortoleto.webp" },
    { name: "Nico Hulkenberg", team: "sauber", number: "27", photo: "images/hulkenberg.webp" },
    { name: "Pierre Gasly", team: "alpine", number: "10", photo: "images/gasly.webp" },
    { name: "Franco Colapinto", team: "alpine", number: "12", photo: "images/colapinto.webp" }
];

const circuits = [
    {
        name: "Bahrain Grand Prix",
        location: "Sakhir",
        country: "Bahrain",
        photo: "images/bahrain.jpg"
    },
    {
        name: "Saudi Arabian Grand Prix",
        location: "Jeddah",
        country: "Saudi Arabia",
        photo: "images/jeddah.webp"
    },
    {
        name: "Australian Grand Prix",
        location: "Melbourne",
        country: "Australia",
        photo: "images/melbourne.jpg"
    },
    {
        name: "Japanese Grand Prix",
        location: "Suzuka",
        country: "Japan",
        photo: "images/suzuka.avif"
    },
    {
        name: "Chinese Grand Prix",
        location: "Shanghai",
        country: "China",
        photo: "images/shanghai.jpg"
    },
    {
        name: "Miami Grand Prix",
        location: "Miami",
        country: "USA",
        photo: "images/miami.webp"
    },
    {
        name: "Emilia Romagna Grand Prix",
        location: "Imola",
        country: "Italy",
        photo: "images/imola.jpg"
    },
    {
        name: "Monaco Grand Prix",
        location: "Monte Carlo",
        country: "Monaco",
        photo: "images/monaco.webp"
    },
    {
        name: "Spanish Grand Prix",
        location: "Barcelona",
        country: "Spain",
        photo: "images/barcelona.png"
    },
    {
        name: "Canadian Grand Prix",
        location: "Montreal",
        country: "Canada",
        photo: "images/montreal.jpg"
    },
    {
        name: "Austrian Grand Prix",
        location: "Spielberg",
        country: "Austria",
        photo: "images/spielberg.jpg"
    },
    {
        name: "British Grand Prix",
        location: "Silverstone",
        country: "UK",
        photo: "images/silverstone.jpg"
    },
    {
        name: "Hungarian Grand Prix",
        location: "Budapest",
        country: "Hungary",
        photo: "images/budapest.avif"
    },
    {
        name: "Belgian Grand Prix",
        location: "Spa-Francorchamps",
        country: "Belgium",
        photo: "images/spa.jpg"
    },
    {
        name: "Dutch Grand Prix",
        location: "Zandvoort",
        country: "Netherlands",
        photo: "images/zandvoort.avif"
    },
    {
        name: "Italian Grand Prix",
        location: "Monza",
        country: "Italy",
        photo: "images/monza.jpg"
    },
    {
        name: "Azerbaijan Grand Prix",
        location: "Baku",
        country: "Azerbaijan",
        photo: "images/baku.png"
    },
    {
        name: "Singapore Grand Prix",
        location: "Singapore",
        country: "Singapore",
        photo: "images/singapore.avif"
    },
    {
        name: "United States Grand Prix",
        location: "Austin",
        country: "USA",
        photo: "images/austin.avif"
    },
    {
        name: "Mexico City Grand Prix",
        location: "Mexico City",
        country: "Mexico",
        photo: "images/mexico.jpg"
    },
    {
        name: "São Paulo Grand Prix",
        location: "São Paulo",
        country: "Brazil",
        photo: "images/interlagos.jpg"
    },
    {
        name: "Las Vegas Grand Prix",
        location: "Las Vegas",
        country: "USA",
        photo: "images/vegas.jpg"
    },
    {
        name: "Qatar Grand Prix",
        location: "Lusail",
        country: "Qatar",
        photo: "images/qatar.avif"
    },
    {
        name: "Abu Dhabi Grand Prix",
        location: "Yas Marina",
        country: "UAE",
        photo: "images/abudhabi.jpg"
    }
];

let currentStep = 0;
let assignedRoles = {};
let deadDriver = null;
let selectedCircuit = null;

const circuitSelection = document.getElementById('circuitSelection');
const mainContent = document.getElementById('mainContent');
const subtitle = document.getElementById('subtitle');
const circuitsGrid = document.getElementById('circuitsGrid');
const revealedDrivers = document.getElementById('revealedDrivers');
const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const resetBtn = document.getElementById('resetBtn');
const driversGrid = document.getElementById('driversGrid');
const carsGallery = document.getElementById('carsGallery');
const carsGrid = document.getElementById('carsGrid');
const floatingCarsBtn = document.getElementById('floatingCarsBtn');
const closeGalleryBtn = document.getElementById('closeGalleryBtn');
const loadingScreen = document.getElementById('loadingScreen');
const loadingCircuitName = document.getElementById('loadingCircuitName');

function initGame() {
    currentStep = 0;
    assignedRoles = {};
    deadDriver = null;
    selectedCircuit = null;
    
    circuitSelection.style.display = 'block';
    mainContent.style.display = 'none';
    if (carsGallery) carsGallery.classList.remove('active');
    if (loadingScreen) loadingScreen.classList.remove('active');
    subtitle.textContent = 'Formula 1 2025';
    
    revealedDrivers.innerHTML = '';
    startBtn.disabled = false;
    nextBtn.disabled = true;
    
    startBtn.textContent = 'Reveal Who Died';
    nextBtn.textContent = 'Reveal Who Found the Body';
    
    renderCircuitsGrid();
    renderDriversGrid();
}

function renderCarsGallery() {
    if (!carsGrid) return;
    
    carsGrid.innerHTML = '';
    
    Object.entries(teams).forEach(([teamKey, team]) => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.setAttribute('data-team', teamKey);
        carCard.innerHTML = `
            <div class="car-image-container">
                <img class="car-image" src="${team.carImage}" alt="${team.fullName} 2025 Car">
            </div>
            <div class="team-info-large">
                <img class="team-logo-large" src="${team.logo}" alt="${team.fullName}">
                <div class="team-name-large">${team.fullName}</div>
            </div>
            <div class="car-specs">
                <div class="spec-item">
                    <div class="spec-label">Power Unit</div>
                    <div class="spec-value">${team.powerUnit}</div>
                </div>
                <div class="spec-item">
                    <div class="spec-label">Chassis</div>
                    <div class="spec-value">${team.chassis}</div>
                </div>
                <div class="spec-item">
                    <div class="spec-label">Team Principal</div>
                    <div class="spec-value">${team.teamPrincipal}</div>
                </div>
                <div class="spec-item">
                    <div class="spec-label">Base</div>
                    <div class="spec-value">${getTeamBase(teamKey)}</div>
                </div>
            </div>
            <div class="drivers-list">
                ${team.drivers.map(driver => {
                    const driverData = drivers.find(d => d.name === driver);
                    return `
                        <div class="driver-item">
                            <div class="driver-name-small">${driver}</div>
                            <div class="driver-number-small">#${driverData ? driverData.number : '?'}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
        
        carCard.style.borderColor = team.primaryColor;
        carCard.style.background = `linear-gradient(135deg, #2d2d2d 0%, ${team.primaryColor}15 100%)`;
        
        const driverNumberElements = carCard.querySelectorAll('.driver-number-small');
        driverNumberElements.forEach(numberElement => {
            numberElement.style.color = team.primaryColor;
            numberElement.style.borderColor = team.primaryColor;
            numberElement.style.background = `${team.primaryColor}20`;
        });
        
        carsGrid.appendChild(carCard);
    });
}

function getTeamBase(teamKey) {
    const bases = {
        mercedes: "Brackley, UK",
        redbull: "Milton Keynes, UK",
        ferrari: "Maranello, Italy",
        mclaren: "Woking, UK",
        alpine: "Enstone, UK",
        astonmartin: "Silverstone, UK",
        williams: "Grove, UK",
        rb: "Faenza, Italy",
        sauber: "Hinwil, Switzerland",
        haas: "Kannapolis, USA"
    };
    return bases[teamKey] || "Unknown";
}

function showCarsGallery() {
    if (!carsGallery) return;
    
    carsGallery.classList.add('active');
    renderCarsGallery();
    document.body.style.overflow = 'hidden';
}

function hideCarsGallery() {
    if (!carsGallery) return;
    
    carsGallery.classList.remove('active');
    document.body.style.overflow = '';
}

function showLoadingScreen(circuitName) {
    if (!loadingScreen || !loadingCircuitName) return;
    
    loadingCircuitName.textContent = circuitName;
    loadingScreen.classList.add('active');
    
    setTimeout(() => {
        hideLoadingScreen();
    }, 3000);
}

function hideLoadingScreen() {
    if (!loadingScreen) return;
    
    loadingScreen.classList.remove('active');
    circuitSelection.style.display = 'none';
    mainContent.style.display = 'grid';
}

function renderCircuitsGrid() {
    if (!circuitsGrid) return;
    
    circuitsGrid.innerHTML = '';
    
    circuits.forEach(circuit => {
        const card = document.createElement('div');
        card.className = 'circuit-card';
        card.innerHTML = `
            <div class="circuit-photo-container">
                <img class="circuit-photo" src="${circuit.photo}" alt="${circuit.name}">
            </div>
            <div class="circuit-name">${circuit.name}</div>
            <div class="circuit-location">${circuit.location}</div>
            <div class="circuit-country">${circuit.country}</div>
        `;
        
        card.addEventListener('click', () => selectCircuit(circuit, card));
        circuitsGrid.appendChild(card);
    });
}

function selectCircuit(circuit, cardElement) {
    document.querySelectorAll('.circuit-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    cardElement.classList.add('selected');
    selectedCircuit = circuit;
    subtitle.textContent = `Formula 1 2025 ${circuit.name}`;
    
    showLoadingScreen(circuit.name);
}

function startGame() {
    if (!selectedCircuit) return;
    
    currentStep = 0;
    startBtn.disabled = true;
    nextBtn.disabled = false;
    updateNextButtonText();
    
    revealRole();
}

function getRandomDriver() {
    let availableDrivers = [...drivers];
    
    if (deadDriver) {
        availableDrivers = availableDrivers.filter(driver => driver.name !== deadDriver.name);
    }
    
    return availableDrivers[Math.floor(Math.random() * availableDrivers.length)];
}

function applyTeamColors(photoContainer, numberElement, team) {
    const teamData = teams[team];
    if (teamData) {
        photoContainer.style.background = teamData.primaryColor;
        numberElement.style.color = teamData.primaryColor;
        numberElement.style.borderColor = teamData.primaryColor;
    }
}

function updateNextButtonText() {
    if (currentStep < roles.length) {
        nextBtn.textContent = roleButtonText[roles[currentStep]];
    } else {
        nextBtn.textContent = 'Case Solved!';
    }
}

function revealRole() {
    if (currentStep >= roles.length) {
        nextBtn.disabled = true;
        nextBtn.textContent = 'Case Solved!';
        return;
    }
    
    const role = roles[currentStep];
    let driver;
    
    if (role === "Dead") {
        driver = drivers[Math.floor(Math.random() * drivers.length)];
        deadDriver = driver;
    } else {
        driver = getRandomDriver();
    }
    
    assignedRoles[role] = driver;
    const driverReveal = document.createElement('div');
    driverReveal.className = `driver-reveal ${getRoleClass(role)}`;
    
    driverReveal.innerHTML = `
        <div class="role-title">${role}:</div>
        <div class="driver-info">
            <div class="driver-photo-container">
                <img class="driver-photo" src="${driver.photo}" alt="${driver.name}">
            </div>
            <div class="driver-details">
                <div class="driver-name-number">
                    <div class="driver-name">${driver.name}</div>
                    <div class="driver-number">${driver.number}</div>
                </div>
                <div class="team-info">
                    <img class="team-logo" src="${teams[driver.team].logo}" alt="${teams[driver.team].fullName}">
                    <span class="team-name">${teams[driver.team].fullName}</span>
                </div>
            </div>
        </div>
    `;
    
    const photoContainer = driverReveal.querySelector('.driver-photo-container');
    const numberElement = driverReveal.querySelector('.driver-number');
    applyTeamColors(photoContainer, numberElement, driver.team);
    
    revealedDrivers.appendChild(driverReveal);
    revealedDrivers.scrollTop = revealedDrivers.scrollHeight;
    renderDriversGrid();
    
    currentStep++;
    updateNextButtonText();
    
    if (currentStep >= roles.length) {
        nextBtn.disabled = true;
        nextBtn.textContent = 'Case Solved!';
    }
}

function getRoleClass(role) {
    switch(role) {
        case "Dead": return "dead";
        case "Found the Body": return "found-body";
        case "Suspect 1":
        case "Suspect 2": return "suspect";
        case "Jailed": return "jailed";
        case "Who Did It": return "culprit";
        default: return "";
    }
}

function renderDriversGrid() {
    if (!driversGrid) return;
    
    driversGrid.innerHTML = '';
    
    drivers.forEach(driver => {
        const card = document.createElement('div');
        card.className = 'driver-card';
        let role = '';
        let isDead = false;
        
        for (const [r, d] of Object.entries(assignedRoles)) {
            if (d.name === driver.name) {
                role = r;
                card.classList.add('assigned');
                if (r === "Dead") {
                    card.classList.add('dead');
                    isDead = true;
                }
                break;
            }
        }
        
        card.innerHTML = `
            <div class="driver-photo-container-small">
                <img class="driver-photo-small" src="${driver.photo}" alt="${driver.name}">
            </div>
            <div class="driver-name-number-small">
                <div class="driver-name-small">${driver.name}</div>
                <div class="driver-number-small">${driver.number}</div>
            </div>
            <div class="team-info-small">
                <img class="team-logo-small" src="${teams[driver.team].logo}" alt="${teams[driver.team].fullName}">
                <span class="team-name-small">${teams[driver.team].fullName}</span>
            </div>
            <div class="driver-role">${role || ''}</div>
        `;
        
        const photoContainer = card.querySelector('.driver-photo-container-small');
        const numberElement = card.querySelector('.driver-number-small');
        applyTeamColors(photoContainer, numberElement, driver.team);
        
        driversGrid.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initGame();
    
    if (startBtn) startBtn.addEventListener('click', startGame);
    if (nextBtn) nextBtn.addEventListener('click', revealRole);
    if (resetBtn) resetBtn.addEventListener('click', initGame);
    if (floatingCarsBtn) floatingCarsBtn.addEventListener('click', showCarsGallery);
    if (closeGalleryBtn) closeGalleryBtn.addEventListener('click', hideCarsGallery);
    
    if (carsGallery) {
        carsGallery.addEventListener('click', function(e) {
            if (e.target === this) {
                hideCarsGallery();
            }
        });
    }
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && carsGallery && carsGallery.classList.contains('active')) {
            hideCarsGallery();
        }
    });
});