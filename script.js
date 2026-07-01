/**
 * AIFLOW AUTOMATION FRAMEWORK
 * High-fidelity interaction script matching precise recruitment criteria.
 */
document.addEventListener("DOMContentLoaded", () => {
    initializePremiumHeroChat();
    initializeScrollSpyAndReveal();
    initializeModelSelection();
    initializeDashboardAnimations();
    initializePricingEngine();
    initializeFaqAccordion();
    initializeNewsletterValidation();
    initializeRippleEffects();
    initializeMobileMenu();
});

/**
 * 1. HERO LIVE CHAT HIGH FIDELITY SIMULATOR (ChatGPT-Style Matrix)
 */
async function initializePremiumHeroChat() {
    const body = document.getElementById("heroChatBody");
    if (!body) return;

    const sleep = ms => new Promise(res => setTimeout(res, ms));

    const steps = [
        { type: 'user', text: 'Write Product Description' },
        { type: 'ai-status', text: 'Generating...' },
        { type: 'ai-progress', duration: 1500 },
        { type: 'ai-done', text: 'Done ✔' },
        { type: 'ai-result', text: '✨ **AIFlow Content Optimizer**\n\nTurn raw feature vectors into high-converting revenue streams instantly. Built for next-generation content operations and continuous integration modules.' }
    ];

    while (true) {
        body.innerHTML = "";
        await sleep(1000);

        // Step 1: User Text Ingestion
        const uMsg = document.createElement("div");
        uMsg.classList.add("chat-msg", "msg-user");
        uMsg.innerText = steps[0].text;
        body.appendChild(uMsg);
        await sleep(1200);

        // Step 2: AI status banner injection
        const aiMsg = document.createElement("div");
        aiMsg.classList.add("chat-msg", "msg-ai");
        
        const statusSpan = document.createElement("p");
        statusSpan.innerText = steps[1].text;
        statusSpan.style.fontWeight = "600";
        statusSpan.style.color = "#7c3aed";
        aiMsg.appendChild(statusSpan);

        // Progress bar container construction
        const pBarCont = document.createElement("div");
        pBarCont.classList.add("chat-progress-container");
        const pBarFill = document.createElement("div");
        pBarFill.classList.add("chat-progress-fill");
        pBarCont.appendChild(pBarFill);
        aiMsg.appendChild(pBarCont);

        body.appendChild(aiMsg);
        body.scrollTop = body.scrollHeight;

        // Progress Fill incremental step automation
        let progress = 0;
        const intervalTime = 50;
        const totalDuration = steps[2].duration;
        const stepsCount = totalDuration / intervalTime;
        const increment = 100 / stepsCount;

        for (let i = 0; i < stepsCount; i++) {
            progress += increment;
            pBarFill.style.width = `${Math.min(progress, 100)}%`;
            await sleep(intervalTime);
        }

        // Step 3: Done Status Render Swap
        statusSpan.innerText = steps[3].text;
        statusSpan.style.color = "#16a34a";
        await sleep(600);

        // Step 4: Final Text stream replacement
        pBarCont.remove();
        const resultParagraph = document.createElement("p");
        resultParagraph.style.marginTop = "0.5rem";
        resultParagraph.innerHTML = steps[4].text.replace(/\n/g, "<br>");
        aiMsg.appendChild(resultParagraph);
        body.scrollTop = body.scrollHeight;

        // Long dwell window cycle configuration
        await sleep(8000);
    }
}

/**
 * 2. SCROLL REVEAL STAGGER & NAVBAR SCROLL SPY CORE ARCHITECTURE
 */
function initializeScrollSpyAndReveal() {
    const header = document.getElementById("navbar");
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    const backToTop = document.getElementById("backToTop");

    // Scroll reveal intersection observer configuration
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active-reveal");
                
                // Staggered layout configuration for internal cards mapping
                if (entry.target.classList.contains("stagger-container")) {
                    const cards = entry.target.querySelectorAll(".reveal-card");
                    cards.forEach((card, idx) => {
                        setTimeout(() => {
                            card.classList.add("active-reveal");
                        }, idx * 100);
                    });
                }
            }
        });
    }, { threshold: 0.12 });

    // Node list stream registration
    document.querySelectorAll(".reveal-fade-up, .reveal-zoom, .stagger-container, .reveal-card").forEach(el => {
        revealObserver.observe(el);
    });

    // Window scroll event lifecycle listener
    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            header.style.boxShadow = "var(--shadow-md)";
            header.style.background = "rgba(255, 255, 255, 0.92)";
        } else {
            header.style.boxShadow = "none";
            header.style.background = "rgba(255, 255, 255, 0.85)";
        }

        // Active state context scroll spy parsing logic
        let currentActiveSectionId = "home";
        const scrollBuffer = window.scrollY + 120;

        sections.forEach(sec => {
            if (scrollBuffer >= sec.offsetTop && scrollBuffer < sec.offsetTop + sec.offsetHeight) {
                currentActiveSectionId = sec.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentActiveSectionId}`) {
                link.classList.add("active");
            }
        });

        if (window.scrollY > 600) backToTop.classList.add("active");
        else backToTop.classList.remove("active");
    });

    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/**
 * 3. AI MODELS SELECTION PARAMETER SWITCH CORES (Selected States)
 */
function initializeModelSelection() {
    const models = document.querySelectorAll(".model-card");
    models.forEach(card => {
        card.addEventListener("click", () => {
            models.forEach(c => c.classList.remove("active"));
            card.classList.add("active");
            showToast(`Selected Workspace Engine Context: ${card.querySelector("h3").innerText}`, "success");
        });
    });
}

/**
 * 4. INTERACTIVE DASHBOARD METRIC PIPELINES (Counters + Bars + Graph)
 */
function initializeDashboardAnimations() {
    const dashboardSection = document.getElementById("dashboard");
    if (!dashboardSection) return;

    const runDashboardAnimations = () => {
        // Counter logic
        document.querySelectorAll(".counter-metric").forEach(node => {
            const ceilingTarget = parseInt(node.getAttribute("data-target"), 10);
            let score = 0;
            const step = ceilingTarget / 60;
            
            const updateCounter = () => {
                score += step;
                if (score < ceilingTarget) {
                    node.innerText = Math.ceil(score).toLocaleString() + "+";
                    setTimeout(updateCounter, 20);
                } else {
                    node.innerText = ceilingTarget.toLocaleString() + "+";
                }
            };
            updateCounter();
        });

        // Progress bar expansion rule trigger
        document.querySelectorAll(".progress-bar-fill").forEach(bar => {
            bar.style.width = bar.getAttribute("data-width");
        });

        // Graph bar load allocation optimization metrics trigger
        document.querySelectorAll(".chart-bar-pillar").forEach(pillar => {
            pillar.style.height = pillar.getAttribute("data-height");
        });
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(ent => {
            if (ent.isIntersecting) {
                runDashboardAnimations();
                observer.unobserve(ent.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(dashboardSection);
}

/**
 * 5. PRICING ENGINE DYNAMIC TOGGLE INTERACTION CORE (Monthly vs Yearly)
 */
function initializePricingEngine() {
    const toggle = document.getElementById("pricingToggleInput");
    const labelMonthly = document.getElementById("label-monthly");
    const labelYearly = document.getElementById("label-yearly");
    
    const freeNode = document.getElementById("amt-free");
    const proNode = document.getElementById("amt-pro");
    const enterpriseNode = document.getElementById("amt-enterprise");

    if (!toggle) return;

    toggle.addEventListener("change", () => {
        const isYearly = toggle.checked;
        
        if (isYearly) {
            labelMonthly.classList.remove("active");
            labelYearly.classList.add("active");
            
            freeNode.innerHTML = `${freeNode.getAttribute("data-yearly")}<span>/mo</span>`;
            proNode.innerHTML = `${proNode.getAttribute("data-yearly")}<span>/mo</span>`;
            enterpriseNode.innerHTML = `${enterpriseNode.getAttribute("data-yearly")}<span>/mo</span>`;
        } else {
            labelYearly.classList.remove("active");
            labelMonthly.classList.add("active");
            
            freeNode.innerHTML = `${freeNode.getAttribute("data-monthly")}<span>/mo</span>`;
            proNode.innerHTML = `${proNode.getAttribute("data-monthly")}<span>/mo</span>`;
            enterpriseNode.innerHTML = `${enterpriseNode.getAttribute("data-monthly")}<span>/mo</span>`;
        }
        
        // Add subtle feedback punch scale animation parameter
        document.querySelectorAll(".price-amount").forEach(el => {
            el.style.transform = "scale(1.06)";
            setTimeout(() => el.style.transform = "scale(1)", 200);
        });
    });
}

/**
 * 6. FAQ HANDLER ENGINE (Smooth Max Height Accordion Transitions)
 */
function initializeFaqAccordion() {
    const nodes = document.querySelectorAll(".faq-node");
    
    nodes.forEach(node => {
        const trigger = node.querySelector(".faq-trigger");
        const panel = node.querySelector(".faq-panel");
        
        trigger.addEventListener("click", () => {
            const isOpened = node.classList.contains("active");
            
            // Close active parameters gracefully
            nodes.forEach(n => {
                n.classList.remove("active");
                n.querySelector(".faq-panel").style.maxHeight = null;
            });

            if (!isOpened) {
                node.classList.add("active");
                panel.style.maxHeight = panel.scrollHeight + "px";
            }
        });
    });
}

/**
 * 7. NEWSLETTER OPERATIONAL INTAKE AND VALIDATION (Toast Ingestion Matrix)
 */
function initializeNewsletterValidation() {
    const form = document.getElementById("newsletterForm");
    const emailInput = document.getElementById("newsletterEmail");

    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const value = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!value || !emailRegex.test(value)) {
            emailInput.classList.add("invalid-field");
            showToast("Operational email validation structural anomaly detected.", "error");
            
            // Shake UI response animation parameter logic
            emailInput.style.transform = "translateX(6px)";
            setTimeout(() => emailInput.style.transform = "translateX(-6px)", 80);
            setTimeout(() => emailInput.style.transform = "translateX(0)", 160);
        } else {
            emailInput.classList.remove("invalid-field");
            showToast("Distribution list synchronization cycle operational!", "success");
            form.reset();
        }
    });

    emailInput.addEventListener("input", () => {
        if (emailInput.classList.contains("invalid-field")) {
            emailInput.classList.remove("invalid-field");
        }
    });
}

/**
 * 8. LIVE TOAST NOTIFICATION CREATION FACTORY ENGINE
 */
function showToast(msg, type) {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const node = document.createElement("div");
    node.classList.add("custom-toast-node", type === "success" ? "success-toast" : "error-toast");
    
    const icon = type === "success" ? '<i class="fa-solid fa-circle-check" style="color:#10b981"></i>' : '<i class="fa-solid fa-circle-exclamation" style="color:#dc2626"></i>';
    node.innerHTML = `${icon} <span>${msg}</span>`;

    container.appendChild(node);

    // Fade out lifecycle rules setup
    setTimeout(() => {
        node.classList.add("toast-out");
        setTimeout(() => node.remove(), 400);
    }, 4000);
}

/**
 * 9. BUTTON RIPPLE DYNAMIC INSTANTIATOR
 */
function initializeRippleEffects() {
    document.querySelectorAll(".ripple").forEach(btn => {
        btn.addEventListener("click", function(e) {
            const box = this.getBoundingClientRect();
            const x = e.clientX - box.left;
            const y = e.clientY - box.top;

            const rf = document.createElement("span");
            rf.classList.add("ripple-effect");
            rf.style.left = `${x}px`;
            rf.style.top = `${y}px`;

            const dia = Math.max(box.width, box.height);
            rf.style.width = rf.style.height = `${dia}px`;

            this.appendChild(rf);
            setTimeout(() => rf.remove(), 600);
        });
    });
}

/**
 * 10. MOBILE MENU SYSTEM
 */
function initializeMobileMenu() {
    const burger = document.getElementById("hamburger");
    const menu = document.querySelector(".nav-menu-wrapper");
    if (!burger) return;

    burger.addEventListener("click", () => {
        menu.classList.toggle("active");
        burger.classList.toggle("open");
    });
    
    document.querySelectorAll(".nav-link").forEach(l => {
        l.addEventListener("click", () => {
            menu.classList.remove("active");
            burger.classList.remove("open");
        });
    });
}