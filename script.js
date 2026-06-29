// ICC LUXURY LANDING PAGE - INTERACTIVE CORE ENGINE

// 1. FABRIC & FIT QUIZ DATA & LOGIC
const quizQuestions = [
    {
        id: 1,
        title: "What is your primary wearing environment?",
        sub: "Determines fabric density and breathability coefficients.",
        options: [
            { label: "High-Stakes Boardroom & Air-Conditioned Suites", val: "boardroom", desc: "Requires structured 140s 2-ply cotton with crisp wrinkle resilience." },
            { label: "Black-Tie Galas & Evening Ceremonies", val: "gala", desc: " Demands high-luster Giza silk-cotton blend with subtle natural sheen." },
            { label: "Tropical / Warm-Climate Business Travel", val: "climate", desc: "Requires open-weave 180s linen-cotton hybrid with ultra-breathability." },
            { label: "Formal Evening Dinners & Private Clubs", val: "social", desc: "Demands soft tactile Royal Oxford with fluid architectural drape." }
        ]
    },
    {
        id: 2,
        title: "Select your preferred collar silhouette",
        sub: "Framing your facial structure for effortless presence.",
        options: [
            { label: "The Sovereign Cutaway", val: "cutaway", desc: "Modern, wide spread designed for bold Windsor knots or open-collar elegance." },
            { label: "The Atelier Spread", val: "spread", desc: "Versatile medium spread; perfectly balanced for standard silk neckwear." },
            { label: "The Imperial Point", val: "point", desc: "Classic elongated points that elongate the neck and complement slim tailoring." },
            { label: "The Grandmaster Tuxedo Wing", val: "wing", desc: "Traditional winged collar crafted specifically for silk bowties." }
        ]
    },
    {
        id: 3,
        title: "What tactile sensation do you prioritize?",
        sub: "How the fabric interacts with your skin throughout the day.",
        options: [
            { label: "Crisp & Architectural", val: "crisp", desc: "Holds a sharp crease all day with firm chest structure." },
            { label: "Silky & Fluid", val: "silky", desc: "Caresses the skin with cool, effortless gliding comfort." },
            { label: "Textured & Dimensional", val: "textured", desc: "Rich weave character that catches subtle evening light." },
            { label: "Featherweight Lightness", val: "light", desc: "Feels virtually weightless under heavy bespoke jackets." }
        ]
    },
    {
        id: 4,
        title: "Your preferred cuff architecture",
        sub: "The understated frame at your wrist.",
        options: [
            { label: "Double French Cuff (Cufflinks)", val: "french", desc: "Formal double-fold for precious metal cuff accents." },
            { label: "2-Button Mitred Executive Cuff", val: "mitred", desc: "Angled corner cut for crisp, adjustable wrist fit." },
            { label: "Single Convertible Atelier Cuff", val: "convertible", desc: "Seamless transition between button closing and cufflinks." }
        ]
    }
];

let currentQuizStep = 0;
let userQuizAnswers = {};

function renderQuizStep() {
    const container = document.getElementById('quizStepContent');
    const progressBar = document.getElementById('quizProgress');
    
    if (currentQuizStep < quizQuestions.length) {
        const q = quizQuestions[currentQuizStep];
        progressBar.style.width = `${((currentQuizStep + 1) / quizQuestions.length) * 100}%`;
        
        let optionsHtml = q.options.map((opt, idx) => `
            <button class="quiz-opt-btn" onclick="selectQuizOption('${q.id}', '${opt.val}')">
                <strong>${opt.label}</strong>
                <span>${opt.desc}</span>
            </button>
        `).join('');

        container.innerHTML = `
            <div class="quiz-q-title">0${q.id}. ${q.title}</div>
            <div class="quiz-q-sub">${q.sub}</div>
            <div class="quiz-options">${optionsHtml}</div>
        `;
    } else {
        // Render Results
        progressBar.style.width = '100%';
        renderQuizResults(container);
    }
}

function selectQuizOption(qId, val) {
    userQuizAnswers[qId] = val;
    currentQuizStep++;
    renderQuizStep();
}

function renderQuizResults(container) {
    let recCategory = "The Boardroom Sovereign & Sovereign Cutaway";
    let feelNotes = "Crisp structural drape, cool touch, zero translucent opacity, and self-recovering crease resistance.";
    
    if (userQuizAnswers[1] === 'gala') {
        recCategory = "The Black-Tie Grandmaster Tuxedo & Royal Oxford";
        feelNotes = "Ultra-fluid silk luster, regal firmness around collar and bib, weighted drape.";
    } else if (userQuizAnswers[1] === 'climate') {
        recCategory = "The Riviera Zephyr Linen-Silk Blend";
        feelNotes = "Featherweight breathability, natural moisture regulation, supple texture.";
    }

    container.innerHTML = `
        <div class="quiz-result-box">
            <span class="rec-badge">BESPOKE MATCH GENERATED</span>
            <h3 style="font-size:2.2rem; margin-bottom:1rem; color:#fff;">Your Match: ${recCategory}</h3>
            <p style="color:var(--text-dim); max-width:600px; margin:0 auto;">Based on your choices, our algorithm recommends Ink & Cotton Club 2-Ply 140s Egyptian Giza weave with hand-stitched floating canvas.</p>
            
            <div class="feel-notes-card">
                <h4>ESTIMATED TACTILE FEEL NOTES</h4>
                <p style="color:var(--text-light); font-size:0.95rem;">"${feelNotes}"</p>
            </div>
            
            <div style="display:flex; gap:1rem; justify-content:center; flex-wrap:wrap;">
                <button class="btn btn-primary" onclick="openPrefModalFunc()">Save Matches To Your Profile</button>
                <button class="btn btn-outline" onclick="resetQuiz()">Retake Selector</button>
            </div>
        </div>
    `;
}

function resetQuiz() {
    currentQuizStep = 0;
    userQuizAnswers = {};
    renderQuizStep();
}

// 2. LOOKBOOK GALLERY DATA
const lookbookItems = [
    {
        id: 1,
        title: "The Sovereign White",
        occasion: "Galas & Boardrooms",
        why: "Crisp 140s Egyptian Giza poplin with cutaway collar. Matches dark navy and tuxedo cloth effortlessly.",
        imgUrl: "images/shirt_white.png",
        collar: "Sovereign Cutaway",
        yarn: "2-Ply 140s Giza 87",
        buttons: "Australian White Mother-of-Pearl"
    },
    {
        id: 2,
        title: "Imperial Midnight Blue",
        occasion: "Evening Receptions & Private Clubs",
        why: "Deep indigo silk-cotton twill with subtle sheen under evening illumination.",
        imgUrl: "images/shirt_midnight.png",
        collar: "Atelier Medium Spread",
        yarn: "2-Ply 160s Silk Hybrid",
        buttons: "Dark Smoky Shell"
    },
    {
        id: 3,
        title: "The Riviera Zephyr Linen",
        occasion: "Yachting & Warm Climate Summits",
        why: "Breathable French flax and Giza cotton blend. Prevents creasing while maintaining cool drape.",
        imgUrl: "images/shirt_linen.png",
        collar: "Relaxed Italian Spread",
        yarn: "Linen-Silk 120s Weave",
        buttons: "Carved Trochus Shell"
    },
    {
        id: 4,
        title: "Grandmaster Marcella Tuxedo",
        occasion: "Strict Black-Tie Events",
        why: "Architectural honeycomb Marcella pique bib with floating wing collar.",
        imgUrl: "images/shirt_tuxedo.png",
        collar: "Grandmaster Wing",
        yarn: "2-Ply 180s Superfine Cotton",
        buttons: "Stud-Ready Convertible"
    },
    {
        id: 5,
        title: "Charcoal Micro-Pinstripe",
        occasion: "Executive Presentations",
        why: "Subtle 1mm tonal pinstripe engineered to slim torso profile without commanding loud attention.",
        imgUrl: "images/shirt_charcoal.png",
        collar: "Imperial Point",
        yarn: "2-Ply 140s Compact Yarn",
        buttons: "White Mother-of-Pearl"
    },
    {
        id: 6,
        title: "Champagne Silk-Cotton",
        occasion: "Milestone Celebrations & Galas",
        why: "Warm ivory-tinted silk blend designed for candlelight warmth and anniversary toasts.",
        imgUrl: "images/shirt_champagne.png",
        collar: "Atelier Spread",
        yarn: "50% Mulberry Silk / 50% Giza",
        buttons: "Golden Tinted MOP"
    },
    {
        id: 7,
        title: "Royal Herringbone White",
        occasion: "State Dinners & Ceremonies",
        why: "Intricate textured herringbone weave catching high dimension under camera flash.",
        imgUrl: "images/shirt_herringbone.png",
        collar: "Sovereign Cutaway",
        yarn: "2-Ply 160s Jacquard Weave",
        buttons: "Thick 4mm Australian MOP"
    },
    {
        id: 8,
        title: "Sky Blue Pinpoint Oxford",
        occasion: "Daily High-Command Business",
        why: "Durable yet silky pinpoint weave that naturally resists wrinkling during transatlantic flights.",
        imgUrl: "images/shirt_skyblue.png",
        collar: "Button-Down Executive",
        yarn: "2-Ply 120s Pinpoint",
        buttons: "White Pearl Shank"
    }
];

function renderLookbook() {
    const grid = document.getElementById('lookbookGrid');
    grid.innerHTML = lookbookItems.map(item => `
        <div class="lookbook-card" onclick="openLookbookDetail(${item.id})">
            <div class="lookbook-img-box" style="background-image: url('${item.imgUrl}')">
                <div class="lookbook-img-overlay"></div>
                <div class="lookbook-card-info">
                    <span class="badge-micro">${item.occasion}</span>
                    <h3>${item.title}</h3>
                    <p>${item.why.substring(0, 75)}...</p>
                    <div class="tap-reveal">✦ Tap for specs</div>
                </div>
            </div>
        </div>
    `).join('');
}

function openLookbookDetail(id) {
    const item = lookbookItems.find(x => x.id === id);
    if (!item) return;
    
    const modalContent = document.getElementById('lookbookModalContent');
    modalContent.innerHTML = `
        <div style="background-image: url('${item.imgUrl}'); background-size:cover; background-position:center; min-height:350px; padding:3rem; display:flex; flex-direction:column; justify-content:flex-end; border:1px solid var(--border-dark); position:relative;">
            <div style="position:absolute; inset:0; background:linear-gradient(to top, rgba(11,12,14,0.95) 0%, rgba(11,12,14,0.3) 100%);"></div>
            <div style="position:relative; z-index:2;">
                <span class="subtitle" style="color:var(--gold)">EDITORIAL SPECIFICATION</span>
                <h2 style="font-size:2.5rem; color:#fff;">${item.title}</h2>
                <p style="color:var(--text-dim); font-size:1.1rem; margin-top:0.5rem;">${item.occasion}</p>
            </div>
        </div>
        <div style="padding:1rem 0;">
            <h3 style="margin-bottom:1rem; color:var(--gold)">Why It Works</h3>
            <p style="margin-bottom:2rem; font-size:1.05rem; line-height:1.7;">${item.why}</p>
            
            <div style="border-top:1px solid var(--border-dark); padding-top:1.5rem;">
                <div style="margin-bottom:1rem;"><strong>Collar Architecture:</strong> <span style="color:var(--text-dim);">${item.collar}</span></div>
                <div style="margin-bottom:1rem;"><strong>Textile Composition:</strong> <span style="color:var(--text-dim);">${item.yarn}</span></div>
                <div style="margin-bottom:1.5rem;"><strong>Button Finish:</strong> <span style="color:var(--text-dim);">${item.buttons}</span></div>
            </div>
            
            <button class="btn btn-primary btn-block" onclick="closeLookbookModalFunc(); openPrefModalFunc();">Request In Your Profile</button>
        </div>
    `;
    
    document.getElementById('lookbookModal').classList.add('active');
}

function closeLookbookModalFunc() {
    document.getElementById('lookbookModal').classList.remove('active');
}

// 3. SOCIAL PROOF & REVIEWS DATA
const reviewsData = [
    {
        name: "Sir Harrison Vance",
        role: "Managing Partner, Vance & Co.",
        stars: "★★★★★",
        text: "“The shoulder pitch on the Sovereign Cutaway is unlike anything off-the-rack. It wears like bespoke tailoring straight out of the box.”",
        verified: "Verified Fit: Contemporary 15.5",
        occasion: "Occasion: Boardroom 5/5"
    },
    {
        name: "Marcus Thorne",
        role: "Creative Director & Collector",
        stars: "★★★★★",
        text: "“In 15 years of attending black-tie galas, ICC's Marcella Tuxedo shirt is the first to maintain crisp collar roll from 7 PM to midnight.”",
        verified: "Verified Fit: Slim 16.0",
        occasion: "Occasion: Gala 5/5"
    },
    {
        name: "Dr. Alexander Sterling",
        role: "Neurosurgeon & Philanthropist",
        stars: "★★★★★",
        text: "“The 22 stitches per inch finish is remarkable. The fabric feels weightless under heavy suits while holding a blade-sharp sleeve crease.”",
        verified: "Verified Fit: Classic 16.5",
        occasion: "Occasion: Formal Dinners 5/5"
    },
    {
        name: "Julian De La Cruz",
        role: "Architectural Principal",
        stars: "★★★★★",
        text: "“Minimalist luxury executed flawlessly. The mother-of-pearl buttons have substantial heft and the hand-turned seams never rub.”",
        verified: "Verified Fit: Slim 15.0",
        occasion: "Occasion: Design Summits 5/5"
    },
    {
        name: "Henrik Lindqvist",
        role: "Private Equity Chairman",
        stars: "★★★★★",
        text: "“The fabric feel selector recommended the Riviera Zephyr for my Dubai meetings. Astounding breathability in 35°C heat.”",
        verified: "Verified Fit: Contemporary 16.0",
        occasion: "Occasion: Travel 5/5"
    },
    {
        name: "Charles Montgomery",
        role: "Concert Violinist",
        stars: "★★★★★",
        text: "“Unrestricted arm mobility is essential when performing. ICC armhole placement gives full arm extension without pulling the waist.”",
        verified: "Verified Fit: Contemporary 15.5",
        occasion: "Occasion: Stage 5/5"
    }
];

function renderReviews() {
    const grid = document.getElementById('reviewsGrid');
    grid.innerHTML = reviewsData.map(r => `
        <div class="review-card">
            <div>
                <div class="stars">${r.stars}</div>
                <p class="review-text">${r.text}</p>
            </div>
            <div class="reviewer-meta">
                <div class="reviewer-name">${r.name}</div>
                <div class="reviewer-role">${r.role}</div>
                <div class="tag-ratings">
                    <span class="badge-micro">${r.verified}</span>
                    <span class="badge-micro">${r.occasion}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// 4. FAQ ACCORDION DATA
const faqItems = [
    { q: "How does Ink & Cotton Club guarantee a bespoke fit online?", a: "We utilize our proprietary 4-point anatomical sizing matrix combined with laser-measured shoulder pitches. Additionally, every first order includes our $50 Bespoke Alteration Guarantee so your local tailor can fine-tune your fit if required." },
    { q: "What makes Egyptian Giza 87 cotton superior?", a: "Giza 87 is grown exclusively in the fertile Nile Delta. Its extra-long staple fibers produce smooth, strong yarns that resist pilling and gain natural softness with each wash without losing structural crispness." },
    { q: "What is the significance of 22 Stitches Per Inch (SPI)?", a: "Standard luxury shirts use 14–16 stitches per inch. Ink & Cotton Club employs 22 SPI using superfine silk-blend threads. This creates almost invisible, ultra-durable seams that lay completely flat against your suit canvas." },
    { q: "How should I care for and launder my Ink & Cotton Club shirt?", a: "We recommend gentle machine washing at 30°C using mild organic detergent, followed by line drying on a shaped cedar hanger. Iron while slightly damp on medium-high heat for an effortless mirror-smooth finish." },
    { q: "What is your global delivery timeline?", a: "All orders are dispatched from our Zurich distribution hub via complimentary DHL Express courier service. Delivery takes 2–3 business days to North America and Europe, and 3–4 business days worldwide." },
    { q: "What is your concierge return policy?", a: "We offer 60 days of complimentary concierge returns. If your shirt is unworn and unaltered, contact our concierge and we will arrange a white-glove courier pickup from your home or office at zero expense." },
    { q: "Can I customize monogramming and collar stays?", a: "Yes. Every Ink & Cotton Club shirt includes complimentary tonal hand-embroidered monogramming on the left cuff or rib cage, as well as solid brass removable collar stays." }
];

function renderFAQ() {
    const accordion = document.getElementById('faqAccordion');
    accordion.innerHTML = faqItems.map((item, idx) => `
        <div class="faq-item" id="faq-item-${idx}">
            <button class="faq-header" onclick="toggleFaq(${idx})">
                <span>${item.q}</span>
                <span class="faq-icon">+</span>
            </button>
            <div class="faq-body">
                <p>${item.a}</p>
            </div>
        </div>
    `).join('');
}

function toggleFaq(idx) {
    const item = document.getElementById(`faq-item-${idx}`);
    const isActive = item.classList.contains('active');
    
    // Close all
    document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));
    
    if (!isActive) {
        item.classList.add('active');
    }
}

// 5. SHOP PRODUCTS DATA & PURCHASING
const productsData = [
    {
        id: 1,
        title: "The Sovereign White Poplin",
        price: "$245 USD",
        badge: "Most Requested",
        desc: "Crisp 140s Egyptian Giza poplin engineered for high-stakes boardrooms and evening engagements.",
        imgUrl: "images/shirt_white.png",
        collar: "Sovereign Cutaway",
        yarn: "2-Ply 140s Egyptian Giza 87",
        stitching: "22 Stitches Per Inch"
    },
    {
        id: 2,
        title: "Imperial Midnight Silk-Twill",
        price: "$295 USD",
        badge: "Atelier Signature",
        desc: "Deep indigo silk-cotton twill offering an ultra-fluid drape under evening candlelight.",
        imgUrl: "images/shirt_midnight.png",
        collar: "Atelier Medium Spread",
        yarn: "160s Mulberry Silk Blend",
        stitching: "Smoky Mother-of-Pearl"
    },
    {
        id: 3,
        title: "The Riviera Zephyr Linen-Silk",
        price: "$265 USD",
        badge: "Summer Riviera",
        desc: "Breathable French flax and long-staple cotton hybrid for warm-climate executive travel.",
        imgUrl: "images/shirt_linen.png",
        collar: "Relaxed Italian Spread",
        yarn: "Linen-Silk 120s Weave",
        stitching: "Self-Thermal Weave"
    },
    {
        id: 4,
        title: "Grandmaster Marcella Tuxedo",
        price: "$385 USD",
        badge: "Black-Tie Royalty",
        desc: "Architectural honeycomb Marcella pique bib with floating wing collar for state galas.",
        imgUrl: "images/shirt_tuxedo.png",
        collar: "Grandmaster Wing",
        yarn: "2-Ply 180s Superfine Cotton",
        stitching: "Stud Convertible Cuff"
    }
];

function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    grid.innerHTML = productsData.map(p => `
        <div class="product-card ${p.id === 1 ? 'featured-prod' : ''}">
            <div class="product-visual" style="background-image: url('${p.imgUrl}'); background-size: cover; background-position: center;">
                <div class="product-overlay"></div>
                <span class="product-badge-tag">${p.badge}</span>
                <div class="product-price-tag">${p.price}</div>
            </div>
            <div class="product-info">
                <div>
                    <h3 class="product-title">${p.title}</h3>
                    <p class="product-desc">${p.desc}</p>
                    <ul class="product-specs-list">
                        <li>Collar: <span>${p.collar}</span></li>
                        <li>Textile: <span>${p.yarn}</span></li>
                        <li>Finish: <span>${p.stitching}</span></li>
                    </ul>
                </div>
                <button class="btn btn-primary btn-block" onclick="openBuyModalFunc('${p.title}', '${p.price}')">Acquire Shirt — ${p.price}</button>
            </div>
        </div>
    `).join('');
}

function openBuyModalFunc(title, price) {
    document.getElementById('buyModalTitle').innerText = title;
    document.getElementById('buyModalPrice').innerText = price;
    document.getElementById('buyForm').classList.remove('hidden');
    document.getElementById('buySuccess').classList.add('hidden');
    document.getElementById('buyModal').classList.add('active');
}

function closeBuyModalFunc() {
    document.getElementById('buyModal').classList.remove('active');
}

function handleBuySubmit() {
    document.getElementById('buyForm').classList.add('hidden');
    document.getElementById('buySuccess').classList.remove('hidden');
    document.getElementById('buyOrderRef').innerText = '#ICC-ORD-' + Math.floor(1000 + Math.random() * 9000);
}

// 6. MODAL & EVENT HANDLERS
function openPrefModalFunc() {
    document.getElementById('prefModal').classList.add('active');
}

function closePrefModalFunc() {
    document.getElementById('prefModal').classList.remove('active');
}

function openFitModalFunc() {
    document.getElementById('fitModal').classList.add('active');
}

function closeFitModalFunc() {
    document.getElementById('fitModal').classList.remove('active');
}

function handlePrefSubmit() {
    const form = document.getElementById('prefForm');
    const success = document.getElementById('prefSuccess');
    
    // Hide form, show success
    form.classList.add('hidden');
    success.classList.remove('hidden');
    
    // Set random profile ID
    const randomId = '#ICC-' + Math.floor(1000 + Math.random() * 9000);
    document.getElementById('userProfileId').innerText = randomId;
}

// STICKY CTA SCROLL MONITOR
window.addEventListener('scroll', () => {
    const stickyBar = document.getElementById('stickyCtaBar');
    if (window.scrollY > 600) {
        stickyBar.classList.add('visible');
    } else {
        stickyBar.classList.remove('visible');
    }
});

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    renderQuizStep();
    renderLookbook();
    renderReviews();
    renderFAQ();
    renderProducts();
    
    // Modal trigger buttons
    document.getElementById('openFitModalBrand')?.addEventListener('click', openFitModalFunc);
    document.getElementById('openFitModalNav')?.addEventListener('click', openFitModalFunc);
    document.getElementById('openFitModalHero')?.addEventListener('click', openFitModalFunc);
    document.getElementById('openPrefModalPricing')?.addEventListener('click', openPrefModalFunc);
    document.getElementById('openPrefModalFooter')?.addEventListener('click', openPrefModalFunc);
    document.getElementById('openPrefModalSticky')?.addEventListener('click', openPrefModalFunc);
    
    document.getElementById('closePrefModal')?.addEventListener('click', closePrefModalFunc);
    document.getElementById('closeLookbookModal')?.addEventListener('click', closeLookbookModalFunc);
    document.getElementById('closeFitModal')?.addEventListener('click', closeFitModalFunc);
    document.getElementById('closeBuyModal')?.addEventListener('click', closeBuyModalFunc);
});
