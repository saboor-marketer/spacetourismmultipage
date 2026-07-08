// Data for destinations, crew, and technology
const data = {
    destinations: [
        {
            name: "Moon",
            image: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=500&h=500&fit=crop",
            description: "See our planet as you've never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you're there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
            distance: "384,400 KM",
            travel: "3 DAYS"
        },
        {
            name: "Mars",
            image: "https://images.unsplash.com/photo-1614728853970-9e21c13e5c3e?w=500&h=500&fit=crop",
            description: "Don't forget your hiking boots. You'll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It's two and a half times the size of Everest!",
            distance: "225 MIL. KM",
            travel: "9 MONTHS"
        },
        {
            name: "Europa",
            image: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?w=500&h=500&fit=crop",
            description: "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover's dream. With an icy surface, it's perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.",
            distance: "628 MIL. KM",
            travel: "3 YEARS"
        },
        {
            name: "Titan",
            image: "https://images.unsplash.com/photo-1614730341194-75c60740a2d3?w=500&h=500&fit=crop",
            description: "The only moon is our solar system with a dense atmosphere. Titan is a world of lakes and rivers. But don't bring your fishing gear - the liquid is methane. Still, the view is spectacular.",
            distance: "1.6 BIL. KM",
            travel: "7 YEARS"
        }
    ],
    crew: [
        {
            name: "Douglas Hurley",
            role: "Commander",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop",
            bio: "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2."
        },
        {
            name: "Mark Shuttleworth",
            role: "Mission Specialist",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&h=600&fit=crop",
            bio: "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist."
        },
        {
            name: "Victor Glover",
            role: "Pilot",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=600&fit=crop",
            bio: "Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18.He was a crew member of Expedition 64, and served as a flight engineer on the ISS."
        },
        {
            name: "Anousheh Ansari",
            role: "Flight Engineer",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&h=600&fit=crop",
            bio: "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space."
        }
    ],
    technology: [
        {
            name: "Launch Vehicle",
            image: "https://images.unsplash.com/photo-1517976487492-5750f3195933?w=500&h=500&fit=crop",
            description: "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad."
        },
        {
            name: "Spaceport",
            image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500&h=500&fit=crop",
            description: "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth's rotation for launch."
        },
        {
            name: "Space Capsule",
            image: "https://images.unsplash.com/photo-1586325194227-3826b46b958a?w=500&h=500&fit=crop",
            description: "A space capsule is an often-manned spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained."
        }
    ]
};

// Navigation functionality
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.nav');

// Page navigation
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetPage = link.getAttribute('data-page');
        
        // Update active nav link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        // Show target page
        pages.forEach(page => {
            page.classList.remove('active');
            if (page.id === targetPage) {
                page.classList.add('active');
            }
        });

        // Close mobile menu
        nav.classList.remove('open');
    });
});

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
});

// Explore button functionality
const exploreBtn = document.querySelector('.explore-btn');
if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
        const destinationsLink = document.querySelector('[data-page="destinations"]');
        destinationsLink.click();
    });
}

// Destination tabs
const destinationTabs = document.querySelectorAll('#destinations .tab');
destinationTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const index = parseInt(tab.getAttribute('data-destination'));
        const destination = data.destinations[index];
        
        // Update active tab
        destinationTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Update content
        const nameEl = document.querySelector('.destination-name');
        const descEl = document.querySelector('.destination-description');
        const imageEl = document.querySelector('.destination-image');
        const distanceEl = document.querySelector('.destination-stats .stat:nth-child(1) .stat-value');
        const travelEl = document.querySelector('.destination-stats .stat:nth-child(2) .stat-value');
        
        nameEl.textContent = destination.name;
        descEl.textContent = destination.description;
        imageEl.src = destination.image;
        distanceEl.textContent = destination.distance;
        travelEl.textContent = destination.travel;
    });
});

// Crew tabs
const crewTabs = document.querySelectorAll('#crew .tab');
crewTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const index = parseInt(tab.getAttribute('data-crew'));
        const crew = data.crew[index];
        
        // Update active tab
        crewTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Update content
        const roleEl = document.querySelector('.crew-role');
        const nameEl = document.querySelector('.crew-name');
        const bioEl = document.querySelector('.crew-bio');
        const imageEl = document.querySelector('.crew-image');
        
        roleEl.textContent = crew.role;
        nameEl.textContent = crew.name;
        bioEl.textContent = crew.bio;
        imageEl.src = crew.image;
    });
});

// Technology tabs
const technologyTabs = document.querySelectorAll('#technology .tab');
technologyTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const index = parseInt(tab.getAttribute('data-technology'));
        const technology = data.technology[index];
        
        // Update active tab
        technologyTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Update content
        const nameEl = document.querySelector('.technology-name');
        const descEl = document.querySelector('.technology-description');
        const imageEl = document.querySelector('.technology-image');
        
        nameEl.textContent = technology.name;
        descEl.textContent = technology.description;
        imageEl.src = technology.image;
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
        nav.classList.remove('open');
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
    }
});
