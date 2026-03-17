const input = document.getElementById('nameInput');
const btn = document.getElementById('greetBtn');
const output = document.getElementById('greetingOutput');
const animationLayer = document.getElementById('animation-layer');

// Predefined vibrant colors for animations
const colors = ['#FF2A2A', '#00F2FE', '#4FACFE', '#FFDD00', '#0396FF', '#EA5455', '#7367F0', '#32CCBC', '#F093FB', '#F5576C'];

function clearAnimations() {
    animationLayer.innerHTML = '';
}

function runConfetti() {
    clearAnimations();
    const piecesCount = 100;
    for (let i = 0; i < piecesCount; i++) {
        const piece = document.createElement('div');
        piece.classList.add('confetti-piece');
        
        // Random starting horizontal position
        piece.style.left = Math.random() * 100 + 'vw';
        
        // Random color
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Randomize dimensions
        const bgWidth = Math.random() * 6 + 6;
        const bgHeight = Math.random() * 12 + 10;
        piece.style.width = bgWidth + 'px';
        piece.style.height = bgHeight + 'px';

        // Randomize timing
        const delay = Math.random() * 1.5;
        const duration = Math.random() * 2 + 2; // 2 to 4 seconds
        piece.style.animationDelay = delay + 's';
        piece.style.animationDuration = duration + 's';

        animationLayer.appendChild(piece);
    }
}

function runPartyPopper() {
    clearAnimations();
    const container = document.createElement('div');
    container.classList.add('popper-container');
    
    const piecesCount = 120;
    for (let i = 0; i < piecesCount; i++) {
        const piece = document.createElement('div');
        piece.classList.add('popper-piece');
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        // Randomize trajectory
        const angle = (Math.random() * Math.PI) - (Math.PI / 2); // -90 to +90 degrees (upwards)
        const velocity = Math.random() * 60 + 20; // Explosion force
        
        const tx = Math.sin(angle) * velocity;
        const ty = -Math.cos(angle) * velocity - 30; // Upward bias
        
        piece.style.setProperty('--tx', tx + 'vw');
        piece.style.setProperty('--ty', ty + 'vh');
        
        // Varying shapes (circles or squares)
        if (Math.random() > 0.5) {
            piece.style.borderRadius = '0'; // Square
        }
        
        const size = Math.random() * 8 + 4;
        piece.style.width = size + 'px';
        piece.style.height = size + 'px';

        // Varying speeds
        piece.style.animationDuration = (Math.random() * 0.8 + 0.8) + 's';

        container.appendChild(piece);
    }
    
    animationLayer.appendChild(container);
}

function runGlowingBurst() {
    clearAnimations();
    const burstCount = 3;
    
    for (let i=0; i<burstCount; i++) {
        const burst = document.createElement('div');
        burst.classList.add('glowing-burst');
        
        // Select random distinct hues
        const color1 = colors[Math.floor(Math.random() * colors.length)];
        const color2 = colors[Math.floor(Math.random() * colors.length)];
        
        burst.style.background = `radial-gradient(circle, ${color1} 0%, ${color2} 40%, transparent 70%)`;
        
        // Stagger bursts
        burst.style.animationDelay = (i * 0.2) + 's';
        
        animationLayer.appendChild(burst);
    }
}

// Handlers
btn.addEventListener('click', () => {
    const name = input.value.trim();
    if (name) {
        output.textContent = `Hello, ${name}!`;
    } else {
        output.textContent = "Hello!";
    }
    
    // Trigger display animation
    output.classList.remove('show');
    // Force DOM reflow to restart animation
    void output.offsetWidth;
    output.classList.add('show');

    // Trigger one random animation
    const animations = [runConfetti, runPartyPopper, runGlowingBurst];
    const trigger = animations[Math.floor(Math.random() * animations.length)];
    trigger();
});

// Allow triggering via Enter key
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        btn.click();
    }
});
