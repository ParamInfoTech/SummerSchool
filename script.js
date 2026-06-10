/* ==========================================================================
   1. ORGANIC ECO-SYSTEM/LEAF-VEIN PARTICLE CANVAS SIMULATION
   ========================================================================== */

const canvas = document.getElementById('ecoNetCanvas');
const ctx = canvas.getContext('2d');

let particlesArray = [];
const maxDistance = 120; // Connection line max distance

// Set full-screen canvas size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Particle Definition
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.4; // Soft organic movement speed
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 2.5 + 1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(157, 187, 148, 0.45)'; // Soft Sage Green
        ctx.fill();
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
    }
}

// Populate Particle Array based on screen size
function initParticles() {
    particlesArray = [];
    const particleCount = Math.floor((canvas.width * canvas.height) / 11000);
    for (let i = 0; i < Math.min(particleCount, 120); i++) {
        particlesArray.push(new Particle());
    }
}
initParticles();
window.addEventListener('resize', initParticles);

// Render Particles and connect lines (neural net / leaf-vein structure)
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();

        // Draw connections
        for (let j = i + 1; j < particlesArray.length; j++) {
            const dx = particlesArray[i].x - particlesArray[j].x;
            const dy = particlesArray[i].y - particlesArray[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < maxDistance) {
                // Line opacity scales based on distance
                const alpha = (1 - dist / maxDistance) * 0.18;
                ctx.beginPath();
                ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                ctx.strokeStyle = `rgba(157, 187, 148, ${alpha})`;
                ctx.lineWidth = 0.8;
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animateParticles);
}
animateParticles();


/* ==========================================================================
   2. INTERACTIVE COMMAND TERMINAL
   ========================================================================== */

const terminalBody = document.getElementById('terminalBody');
const terminalInput = document.getElementById('terminalInput');
const presets = document.querySelectorAll('.preset-btn');

// Command database
const commands = {
    help: `
Available commands:
  help                     Show this helper guide
  sql skills               Execute SQL query to pull technical toolbelt
  python predict_impact.py Run carbon forecast prediction model (BU-AI-01)
  cat education.md         Display academic profile and courses at BU
  clear                    Clear screen log
`,
    education: `
## ACADEMIC PROFILE (education.md)
=======================================
[INSTITUTION] Bennett University, Greater Noida, India
[DEGREE]      B.Tech in Artificial Intelligence
[TIMELINE]    2025 - Present
[COURSES]     Python Programming, Calculus & Linear Algebra,
              Data Analysis Foundations, Environmental Studies,
              Discrete Mathematics, Algorithms.

[SCHOOLING]   Central Board of Secondary Education (CBSE)
              Physics, Chemistry, Mathematics & Computer Science
=======================================
`,
    skills: `
+------------------------------------+---------------+
| Skill Area                         | Level         |
+------------------------------------+---------------+
| Python (Pandas/NumPy/Scikit-Learn) | Intermediate  |
| SQL (Data Extraction/Aggregations) | Intermediate  |
| Tableau Dashboard Development      | Advanced      |
| Exploratory Data Analysis (EDA)    | Strong        |
| Machine Learning & Modeling        | Concept-Ready |
| Environmental Analytics Concepts   | Enthusiast    |
+------------------------------------+---------------+
`
};

// Handle Input Command Execution
function executeCommand(cmdText) {
    const cleanCmd = cmdText.trim().toLowerCase();
    
    // Create prompt line in log
    const line = document.createElement('div');
    line.className = 'terminal-input-line';
    line.innerHTML = `<span class="terminal-prompt">katkar@bu-ai:~$</span> <span>${cmdText}</span>`;
    
    const outputContainer = terminalBody.querySelector('.terminal-output');
    outputContainer.appendChild(line);

    const result = document.createElement('div');
    result.style.marginTop = '0.5rem';
    result.style.marginBottom = '1rem';

    if (cleanCmd === '') {
        // Empty command
    } else if (cleanCmd === 'clear') {
        outputContainer.innerHTML = `
            <p class="text-green">Welcome to the Eco-Data terminal interface [v1.0.4]</p>
            <p class="text-muted">Type 'help' to view all available commands, or click the quick-run keys below.</p>
            <p>&nbsp;</p>
        `;
        terminalBody.scrollTop = 0;
        return;
    } else if (cleanCmd === 'help') {
        result.innerHTML = `<pre>${commands.help}</pre>`;
    } else if (cleanCmd === 'cat education.md') {
        result.innerHTML = `<pre>${commands.education}</pre>`;
    } else if (cleanCmd === 'sql skills' || cleanCmd === 'sql select * from skills' || cleanCmd === 'sql') {
        result.innerHTML = `<pre>${commands.skills}</pre>`;
    } else if (cleanCmd === 'python predict_impact.py' || cleanCmd === 'python' || cleanCmd === 'predict') {
        runPredictSim(result);
    } else {
        result.innerHTML = `<p class="text-muted" style="color: #f87171 !important;">Command not found: '${cmdText}'. Type 'help' to view valid commands.</p>`;
    }

    outputContainer.appendChild(result);
    // Scroll terminal to bottom
    setTimeout(() => {
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }, 50);
}

// Simulated Python predictive execution pipeline
function runPredictSim(element) {
    element.innerHTML = `<p class="text-muted">[INFO] Initializing Bennett Environmental Optimizer model (v1.0)...</p>`;
    
    let logs = [
        "[INFO] Connection secure. Pulling historical weather and HVAC logs...",
        "[INFO] Processing 87,600 energy time-series records...",
        "[MODEL] Loading XGBoost Regressor (MAPE: 6.2%, R²: 0.942)...",
        "[MODEL] Simulating 350kW Solar Array offset arrays...",
        "[PREDICTION] Projected Annual Grid Energy Offset: 52.5 MWh",
        "[PREDICTION] Estimated Carbon Savings: 22.5 Tons CO₂/year",
        "[STATUS] Model calculation completed. Optimization matrix exported successfully."
    ];

    let delay = 350;
    logs.forEach((log, index) => {
        setTimeout(() => {
            const logLine = document.createElement('p');
            if (log.includes('PREDICTION')) {
                logLine.className = 'text-green';
                logLine.style.fontWeight = 'bold';
            } else if (log.includes('STATUS')) {
                logLine.style.color = 'var(--accent-gold)';
                logLine.style.fontWeight = 'bold';
            } else {
                logLine.className = 'text-muted';
            }
            logLine.textContent = log;
            element.appendChild(logLine);
            terminalBody.scrollTop = terminalBody.scrollHeight;
        }, delay * (index + 1));
    });
}

// Keypress listener for Terminal Input
terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        executeCommand(terminalInput.value);
        terminalInput.value = '';
    }
});

// Presets click events
presets.forEach(btn => {
    btn.addEventListener('click', () => {
        const cmd = btn.getAttribute('data-cmd');
        if (cmd === 'clear') {
            executeCommand('clear');
        } else {
            executeCommand(cmd);
        }
    });
});


/* ==========================================================================
   3. DEFORESTATION SLIDER COMPARISON (U-NET SEGMENTATION OVERLAY)
   ========================================================================== */

const canopySlider = document.getElementById('canopySlider');
const segmentMaskImg = document.querySelector('.segment-mask-img');
const sliderBar = document.querySelector('.slider-bar');

if (canopySlider) {
    canopySlider.addEventListener('input', (e) => {
        const val = e.target.value;
        segmentMaskImg.style.width = `${val}%`;
        sliderBar.style.left = `${val}%`;
    });
}


/* ==========================================================================
   4. CHART.JS INTEGRATIONS (INTERACTIVE PROJECTS DATA VIZ)
   ========================================================================== */

let stockChartInstance = null;
let carbonChartInstance = null;

// Initialize stock ESG scatter plot
function initStockChart() {
    const ctxStock = document.getElementById('chartStockESG');
    if (!ctxStock) return;

    // Scatter Data: [Volatility (%), ESG Score (0-100)]
    const esgData = [
        { x: 12, y: 88, label: 'TCS (AAA)' },
        { x: 14, y: 84, label: 'Infosys (AA)' },
        { x: 15, y: 79, label: 'Wipro (AA)' },
        { x: 19, y: 64, label: 'Reliance (A)' },
        { x: 25, y: 48, label: 'Adani Ent (BB)' },
        { x: 22, y: 55, label: 'Tata Steel (BBB)' },
        { x: 13, y: 82, label: 'HDFC Bank (AA)' },
        { x: 18, y: 61, label: 'ICICI Bank (A)' },
        { x: 28, y: 42, label: 'High Volatility Stock (B)' }
    ];

    stockChartInstance = new Chart(ctxStock, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Stocks Analyzed',
                data: esgData,
                backgroundColor: esgData.map(d => d.y >= 75 ? '#9dbb94' : '#d4a373'), // Sage green for high ESG, Gold for others
                borderColor: '#1e251c',
                borderWidth: 1.5,
                pointRadius: 8,
                pointHoverRadius: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const p = context.raw;
                            return `${p.label}: Volatility: ${p.x}%, ESG: ${p.y}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: { display: true, text: 'Annual Volatility (%)', color: '#839082' },
                    grid: { color: 'rgba(157, 187, 148, 0.05)' },
                    ticks: { color: '#839082' }
                },
                y: {
                    title: { display: true, text: 'ESG Index Score', color: '#839082' },
                    grid: { color: 'rgba(157, 187, 148, 0.05)' },
                    ticks: { color: '#839082' },
                    min: 30,
                    max: 100
                }
            }
        }
    });
}

// Hourly baseline power load at Bennett campus (kW)
const baselineLoad = [280, 260, 250, 240, 245, 270, 320, 380, 420, 480, 520, 540, 550, 530, 510, 490, 470, 430, 400, 380, 360, 340, 310, 295];
// Simulated solar generation factor by hour (0 to 1) representing standard daily sun curve
const solarSunCurve = [0, 0, 0, 0, 0, 0.05, 0.15, 0.35, 0.60, 0.82, 0.95, 1.0, 0.98, 0.88, 0.70, 0.45, 0.20, 0.05, 0, 0, 0, 0, 0, 0];

// Initialize Carbon Prediction / Solar Offset Chart
function initCarbonChart() {
    const ctxCarbon = document.getElementById('chartCarbonPrediction');
    if (!ctxCarbon) return;

    const hoursLabel = Array.from({length: 24}, (_, i) => `${i}:00`);

    // Initial capacity set at 150kW
    const currentCapacity = 150;
    const optimizedLoad = calculateOptimizedLoad(currentCapacity);

    carbonChartInstance = new Chart(ctxCarbon, {
        type: 'line',
        data: {
            labels: hoursLabel,
            datasets: [
                {
                    label: 'Grid Load Baseline (kW)',
                    data: baselineLoad,
                    borderColor: '#d4a373', // Gold
                    backgroundColor: 'rgba(212, 163, 115, 0.04)',
                    borderWidth: 2,
                    tension: 0.3,
                    fill: true
                },
                {
                    label: 'Optimized Load with Solar (kW)',
                    data: optimizedLoad,
                    borderColor: '#9dbb94', // Sage Green
                    backgroundColor: 'rgba(157, 187, 148, 0.06)',
                    borderWidth: 2.5,
                    tension: 0.3,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#ecefe9', font: { family: 'Outfit' } }
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.02)' },
                    ticks: { color: '#839082' }
                },
                y: {
                    title: { display: true, text: 'Power Load (kW)', color: '#839082' },
                    grid: { color: 'rgba(157, 187, 148, 0.05)' },
                    ticks: { color: '#839082' },
                    min: 0
                }
            }
        }
    });
}

// Helper to calculate load minus solar offset
function calculateOptimizedLoad(solarCapacity) {
    return baselineLoad.map((load, hour) => {
        const generation = solarCapacity * solarSunCurve[hour];
        // Ensure load doesn't go negative (feeding grid back is possible but capped for simple display)
        return Math.max(load - generation, 0);
    });
}

// Live interactive logic connecting Solar Slider to Chart.js
const solarRange = document.getElementById('solarRange');
const solarVal = document.getElementById('solarVal');
const carbonOffsetVal = document.getElementById('carbonOffsetVal');

if (solarRange) {
    solarRange.addEventListener('input', (e) => {
        const capacity = parseInt(e.target.value);
        
        // Update labels
        solarVal.textContent = capacity;
        // Mock equation: 1 kW of solar capacity offsets ~0.15 Tons of CO2 annually in region
        const carbonOffset = (capacity * 0.15).toFixed(1);
        carbonOffsetVal.textContent = carbonOffset;

        // Recalculate optimized line data & redraw
        if (carbonChartInstance) {
            carbonChartInstance.data.datasets[1].data = calculateOptimizedLoad(capacity);
            carbonChartInstance.update('none'); // Update without full transition stutter
        }
    });
}


/* ==========================================================================
   5. TAB-SWITCHER LOGIC FOR PROJECTS
   ========================================================================== */

const tabButtons = document.querySelectorAll('.tab-btn');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const projectCard = button.closest('.project-card');
        const targetTabId = button.getAttribute('data-tab');

        // Deactivate all tab buttons in this project card
        projectCard.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        // Hide all tab contents in this project card
        projectCard.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

        // Activate clicked button and target tab
        button.classList.add('active');
        const targetContent = document.getElementById(targetTabId);
        if (targetContent) {
            targetContent.classList.add('active');
        }

        // Initialize or recalculate charts if the charts tab is shown
        if (targetTabId === 'visual-p1') {
            if (!stockChartInstance) {
                initStockChart();
            } else {
                stockChartInstance.resize();
            }
        } else if (targetTabId === 'visual-p3') {
            if (!carbonChartInstance) {
                initCarbonChart();
            } else {
                carbonChartInstance.resize();
            }
        }
    });
});


/* ==========================================================================
   6. SCROLL REVEAL & ACTIVE HEADER HIGHLIGHT
   ========================================================================== */

const sections = document.querySelectorAll('.reveal');
const navLinks = document.querySelectorAll('.nav-links a');

// Intersection Observer for scroll animation fades
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Skill progress bars animation trigger
            if (entry.target.id === 'skills') {
                const fills = entry.target.querySelectorAll('.progress-fill');
                fills.forEach(fill => {
                    const widthVal = fill.style.width;
                    // Reset to 0 then animate to target
                    fill.style.width = '0';
                    setTimeout(() => {
                        fill.style.width = widthVal;
                        fill.style.transition = 'width 1.5s cubic-bezier(0.16, 1, 0.3, 1)';
                    }, 100);
                });
            }
        }
    });
}, { threshold: 0.15 });

sections.forEach(section => {
    revealObserver.observe(section);
});

// Highlight active navbar items
window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 150;

    document.querySelectorAll('header, section').forEach(sec => {
        const sectionTop = sec.offsetTop;
        const sectionHeight = sec.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
            currentSectionId = sec.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
            link.classList.add('active');
        }
    });
});


/* ==========================================================================
   7. MOBILE HAMBURGER NAVIGATION TOGGLE
   ========================================================================== */

const navToggle = document.querySelector('.nav-toggle');
const navLinksContainer = document.querySelector('.nav-links');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
        });
    });
}


/* ==========================================================================
   8. CONTACT FORM SIMULATION
   ========================================================================== */

const contactForm = document.getElementById('contactForm');
const formSubmitBtn = document.getElementById('formSubmitBtn');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // UI Loading State
        formSubmitBtn.disabled = true;
        const originalText = formSubmitBtn.querySelector('span').textContent;
        formSubmitBtn.querySelector('span').textContent = 'Analyzing and Sending...';
        formStatus.style.display = 'none';

        // Get form inputs for validation checks
        const name = document.getElementById('formName').value;
        const email = document.getElementById('formEmail').value;
        const subject = document.getElementById('formSubject').value;
        const message = document.getElementById('formMessage').value;

        // Mock 1.5 seconds server dispatch delay
        setTimeout(() => {
            if (name && email && subject && message) {
                // Success output
                formStatus.className = 'form-status-message success';
                formStatus.textContent = `Thank you, ${name}! Your environmental query and internship request have been successfully simulation-posted to my inbox.`;
                
                // Clear fields
                contactForm.reset();
            } else {
                // Error output
                formStatus.className = 'form-status-message error';
                formStatus.textContent = 'Oops! There was an issue processing your query. Please check that all inputs are correctly filled.';
            }

            formSubmitBtn.disabled = false;
            formSubmitBtn.querySelector('span').textContent = originalText;
        }, 1500);
    });
}

// Proactive trigger to load charts on scroll reveal of projects if already on that viewport
window.addEventListener('DOMContentLoaded', () => {
    // If the window is already scrolled to projects, init stock chart early
    const projRect = document.getElementById('projects')?.getBoundingClientRect();
    if (projRect && projRect.top < window.innerHeight) {
        initStockChart();
        initCarbonChart();
    }
});
