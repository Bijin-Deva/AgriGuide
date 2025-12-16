// ==========================================
// 1. COMMON PROBLEMS DATABASE
// ==========================================
const commonProblemsDB = {
    "Rice": [
        { title: "Blast Disease", symptom: "Spindle-shaped spots on leaves with gray centers.", solution: "Spray Tricyclazole 75 WP." },
        { title: "Stem Borer", symptom: "Dead hearts in vegetative stage or white ears.", solution: "Apply Cartap Hydrochloride or Chlorantraniliprole." },
        { title: "Brown Plant Hopper", symptom: "Hopper burn (drying of circular patches).", solution: "Spray Buprofezin or Imidacloprid. Drain water." }
    ],
    "Wheat": [
        { title: "Yellow Rust", symptom: "Yellow stripes of powder on leaves.", solution: "Spray Propiconazole (Tilt) or Tebuconazole." },
        { title: "Loose Smut", symptom: "Black powder in place of grains.", solution: "Seed treatment with Carboxin." },
        { title: "Termites", symptom: "Plants dry up and can be pulled out easily.", solution: "Chlorpyriphos in irrigation water." }
    ],
    "Cotton": [
        { title: "Pink Bollworm", symptom: "Rosette flowers, larvae inside bolls.", solution: "Use Pheromone traps. Spray Profenofos." },
        { title: "Whitefly", symptom: "Sucks sap, spreads Leaf Curl Virus.", solution: "Spray Diafenthiuron or Flonicamid." },
        { title: "Leaf Curl Virus", symptom: "Curling/thickening of leaves.", solution: "Control Whitefly. Use resistant hybrids." }
    ],
    "Sugarcane": [
        { title: "Red Rot", symptom: "Reddening of internal tissues, alcohol smell.", solution: "Use disease-free setts. Crop rotation." },
        { title: "Early Shoot Borer", symptom: "Dead hearts in young crop.", solution: "Chlorantraniliprole drenching." },
        { title: "Woolly Aphid", symptom: "White woolly coating on leaves.", solution: "Spray Acephate or Dimethoate." }
    ],
    "Maize": [
        { title: "Fall Armyworm", symptom: "Large Ragged holes in leaves, sawdust excreta.", solution: "Spray Spinetoram or Emamectin Benzoate." },
        { title: "Turcicum Leaf Blight", symptom: "Long boat-shaped gray lesions.", solution: "Spray Mancozeb." }
    ],
    "Potato": [
        { title: "Late Blight", symptom: "Water soaked black spots on leaves.", solution: "Spray Mancozeb or Cymoxanil." },
        { title: "Potato Scab", symptom: "Rough, corky spots on tubers.", solution: "Seed treatment. Avoid alkaline soil." }
    ],
    "Tomato": [
        { title: "Leaf Curl", symptom: "Leaves curl upwards, stunted growth.", solution: "Control Whitefly. Use resistant varieties." },
        { title: "Fruit Borer", symptom: "Holes in fruits.", solution: "Spray Indoxacarb." }
    ],
    "Chilli": [
        { title: "Leaf Curl (Murda)", symptom: "Leaves curl downwards (Mites) or upwards (Thrips).", solution: "Fipronil (Thrips) or Spiromesifen (Mites)." },
        { title: "Fruit Rot", symptom: "Dieback of branches, fruit rotting.", solution: "Spray Copper Oxychloride." }
    ],
    "Groundnut": [
        { title: "Tikka Disease", symptom: "Dark brown spots with yellow halo.", solution: "Spray Mancozeb." },
        { title: "White Grubs", symptom: "Roots eaten, plants die.", solution: "Soil application of Chlorpyriphos." }
    ],
    "Mustard": [
        { title: "Painted Bug", symptom: "Sucks sap from leaves and pods.", solution: "Spray Imidacloprid." },
        { title: "White Rust", symptom: "White pustules on leaves.", solution: "Spray Mancozeb." }
    ],
    "Pulses": [ // Generic for Gram, Tur, Urad, Moong
        { title: "Pod Borer", symptom: "Larvae feeding on pods.", solution: "Spray Emamectin Benzoate." },
        { title: "Wilt", symptom: "Sudden drying of plants.", solution: "Seed treatment with Trichoderma." }
    ],
    "Vegetables": [ // Generic
        { title: "Damping Off", symptom: "Seedlings collapse at ground level.", solution: "Soil drench with Copper Oxychloride." },
        { title: "Sucking Pests", symptom: "Curled leaves, sticky residue.", solution: "Neem Oil or Imidacloprid." }
    ],
    "Tea": [
        { title: "Red Spider Mite", symptom: "Reddish brown discoloration.", solution: "Spray Dicofol." },
        { title: "Tea Mosquito Bug", symptom: "Punctures on leaves.", solution: "Spray Thiamethoxam." }
    ]
};

// ==========================================
// 2. CROP TIMELINE TEMPLATES (Granular)
// ==========================================
const cropTemplates = {
    "Rice": {
        description: "Major staple food crop requiring flooded conditions.",
        timeline: [
            { day: "Day 0", title: "Nursery Sowing", description: "Prepare raised beds. Sow seeds thin." },
            { day: "Day 15", title: "Seedling Care", description: "Apply small dose of Nitrogen." },
            { day: "Day 30", title: "Transplanting", description: "Move seedlings to main field. Maintain 2cm water." },
            { day: "Day 45", title: "Rooting Stage", description: "Apply Zinc Sulphate. Check for weeds." },
            { day: "Day 60", title: "Tillering", description: "Top dress Urea.", condition: "Stem Borer", remedy: "Cartap" },
            { day: "Day 80", title: "Panicle Initiation", description: "Critical water stage. Do not drain.", condition: "Blast", remedy: "Tricyclazole" },
            { day: "Day 100", title: "Flowering", description: "Keep field moist." },
            { day: "Day 120", title: "Harvest", description: "Drain water 10 days prior." }
        ],
        fertilizers: ["Urea", "DAP", "Zinc"],
        typeKey: "Rice"
    },
    "Wheat": {
        description: "Principal rabi cereal crop.",
        timeline: [
            { day: "Day 0", title: "Sowing", description: "Sow seeds at 5cm depth." },
            { day: "Day 21", title: "CRI Stage", description: "First Irrigation (Most Critical).", condition: "Termites", remedy: "Chlorpyriphos" },
            { day: "Day 40", title: "Tillering", description: "Apply Urea. Weed control." },
            { day: "Day 60", title: "Late Jointing", description: "Second Irrigation." },
            { day: "Day 80", title: "Boot Stage", description: "Check for yellow rust.", condition: "Yellow Rust", remedy: "Propiconazole" },
            { day: "Day 100", title: "Heading", description: "Third Irrigation." },
            { day: "Day 125", title: "Milking", description: "Grain formation starts." },
            { day: "Day 145", title: "Harvest", description: "Harvest when golden brown." }
        ],
        fertilizers: ["DAP", "Urea"],
        typeKey: "Wheat"
    },
    "Maize": {
        description: "Queen of cereals.",
        timeline: [
            { day: "Day 0", title: "Sowing", description: "Sow on ridges." },
            { day: "Day 20", title: "Seedling", description: "Weed control." },
            { day: "Day 40", title: "Knee High", description: "Top dress Urea.", condition: "Fall Armyworm", remedy: "Spinetoram" },
            { day: "Day 60", title: "Tasseling", description: "Critical for water." },
            { day: "Day 80", title: "Silking", description: "Cob formation starts." },
            { day: "Day 100", title: "Harvest", description: "Harvest cobs." }
        ],
        fertilizers: ["NPK", "Zinc"],
        typeKey: "Maize"
    },
    "Cotton": {
        description: "Major commercial fibre crop.",
        timeline: [
            { day: "Day 0", title: "Sowing", description: "Sow Bt seeds." },
            { day: "Day 30", title: "Vegetative", description: "Gap filling & thinning.", condition: "Sucking Pests", remedy: "Imidacloprid" },
            { day: "Day 60", title: "Square Formation", description: "Monitor pests." },
            { day: "Day 90", title: "Flowering", description: "Apply Magnesium Sulphate." },
            { day: "Day 120", title: "Boll Formation", description: "Monitor bollworm.", condition: "Pink Bollworm", remedy: "Profenofos" },
            { day: "Day 150", title: "Picking", description: "Pick burst bolls." }
        ],
        fertilizers: ["Complex", "Urea"],
        typeKey: "Cotton"
    },
    "Pulses": { // Generic template for Tur, Gram, Urad, Moong, Lentil
        description: "Protein-rich leguminous crop.",
        timeline: [
            { day: "Day 0", title: "Sowing", description: "Seed treatment with Rhizobium." },
            { day: "Day 20", title: "Vegetative", description: "Weeding." },
            { day: "Day 40", title: "Branching", description: "Monitor for leaf eaters.", condition: "Pod Borer", remedy: "Emamectin" },
            { day: "Day 60", title: "Flowering", description: "Critical irrigation." },
            { day: "Day 80", title: "Pod Formation", description: "Protect pods." },
            { day: "Day 100", title: "Harvest", description: "Harvest when pods dry." }
        ],
        fertilizers: ["DAP", "Sulphur"],
        typeKey: "Pulses"
    },
    "Oilseeds": { // Generic for Groundnut, Mustard, Soybean, Sesame, Sunflower
        description: "Essential oil-yielding crop.",
        timeline: [
            { day: "Day 0", title: "Sowing", description: "Adequate moisture needed." },
            { day: "Day 25", title: "Vegetative", description: "Hoeing." },
            { day: "Day 45", title: "Flowering", description: "Critical stage. Apply Sulphur.", condition: "Aphids/Sucking", remedy: "Imidacloprid" },
            { day: "Day 65", title: "Pod/Seed Setting", description: "Irrigate if needed." },
            { day: "Day 90", title: "Maturity", description: "Leaves yellowing." },
            { day: "Day 110", title: "Harvest", description: "Harvest immediately." }
        ],
        fertilizers: ["SSP", "Gypsum"],
        typeKey: "Mustard" // Maps to closest Generic if key missing
    },
    "Vegetables": { // Generic for Tomato, Potato, Onion, etc
        description: "Short duration horticultural crop.",
        timeline: [
            { day: "Day 0", title: "Sowing/Planting", description: "Nursery or direct sowing." },
            { day: "Day 20", title: "Growth", description: "Weeding and Earthing up." },
            { day: "Day 40", title: "Flowering/Tuber", description: "Spray micronutrients.", condition: "Blight/Rot", remedy: "Mancozeb" },
            { day: "Day 60", title: "Fruiting", description: "Monitor borers." },
            { day: "Day 80", title: "Harvest", description: "Pick mature produce." }
        ],
        fertilizers: ["NPK", "FYM"],
        typeKey: "Vegetables"
    },
    "Plantation": { // Tea, Coffee, Rubber, Coconut
        description: "Perennial commercial crop.",
        timeline: [
            { day: "Jan-Mar", title: "Maintenance", description: "Pruning and fertilizer application." },
            { day: "Apr-Jun", title: "Pre-Monsoon", description: "Pest control.", condition: "Mites/Bugs", remedy: "Specific Acaricide" },
            { day: "Jul-Sep", title: "Monsoon", description: "Drainage management." },
            { day: "Oct-Dec", title: "Post-Monsoon", description: "Harvesting/Picking." }
        ],
        fertilizers: ["Complex NPK"],
        typeKey: "Tea" // Generic fallback
    },
    "Spices": { // Chilli, Turmeric, Ginger, Cardamom
        description: "High-value spice crop.",
        timeline: [
            { day: "Day 0", title: "Sowing/Planting", description: "Sow seeds or plant rhizomes." },
            { day: "Day 30", title: "Vegetative", description: "Weeding and Earthing up." },
            { day: "Day 60", title: "Rhizome/Fruit Dev", description: "Apply bio-fertilizers." },
            { day: "Day 90", title: "Maturation", description: "Monitor leaf spots.", condition: "Rot/Wilt", remedy: "Copper Oxychloride" },
            { day: "Day 120", title: "Harvest", description: "Harvest when leaves yellow/dry." }
        ],
        fertilizers: ["NPK", "Organic Manure"],
        typeKey: "Chilli"
    }
};

// ==========================================
// 3. STATE CONFIGURATION (User Provided)
// ==========================================
const stateConfig = {
    "Andhra Pradesh": {
        "Kharif": ["Rice", "Maize", "Cotton", "Groundnut", "Red Gram"],
        "Rabi": ["Tobacco", "Maize", "Jowar", "Black Gram", "Bengal Gram"],
        "Zaid": ["Watermelon", "Muskmelon", "Sesame", "Vegetables"]
    },
    "Arunachal Pradesh": {
        "Kharif": ["Rice", "Maize", "Millet", "Ginger", "Turmeric"],
        "Rabi": ["Wheat", "Mustard", "Barley", "Potato", "Pulses"],
        "Zaid": ["Vegetables"]
    },
    "Assam": {
        "Kharif": ["Rice", "Jute", "Tea", "Maize", "Cotton"],
        "Rabi": ["Rice", "Mustard", "Potato", "Lentil", "Wheat"],
        "Zaid": ["Rice", "Jute", "Vegetables"]
    },
    "Bihar": {
        "Kharif": ["Rice", "Maize", "Jute", "Tur", "Bajra"],
        "Rabi": ["Wheat", "Maize", "Gram", "Mustard", "Lentil"],
        "Zaid": ["Moong", "Urad", "Watermelon", "Sunflower"]
    },
    "Chhattisgarh": {
        "Kharif": ["Rice", "Maize", "Groundnut", "Soybean", "Tur"],
        "Rabi": ["Wheat", "Gram", "Linseed", "Mustard", "Lentil"],
        "Zaid": ["Groundnut", "Sunflower", "Moong"]
    },
    "Goa": {
        "Kharif": ["Rice", "Ragi", "Cashew", "Coconut", "Arecanut"],
        "Rabi": ["Pulses", "Groundnut", "Vegetables", "Sweet Potato"],
        "Zaid": ["Watermelon", "Vegetables"]
    },
    "Gujarat": {
        "Kharif": ["Cotton", "Groundnut", "Castor", "Bajra", "Maize"],
        "Rabi": ["Wheat", "Mustard", "Cumin", "Gram", "Fennel"],
        "Zaid": ["Groundnut", "Bajra", "Vegetables"]
    },
    "Haryana": {
        "Kharif": ["Rice", "Bajra", "Cotton", "Sugarcane", "Maize"],
        "Rabi": ["Wheat", "Mustard", "Barley", "Gram", "Sunflower"],
        "Zaid": ["Sunflower", "Muskmelon", "Watermelon", "Vegetables"]
    },
    "Himachal Pradesh": {
        "Kharif": ["Maize", "Rice", "Kidney Beans", "Potato", "Apple"],
        "Rabi": ["Wheat", "Barley", "Mustard", "Gram", "Peas"],
        "Zaid": ["Vegetables"]
    },
    "Jharkhand": {
        "Kharif": ["Rice", "Maize", "Tur", "Urad", "Groundnut"],
        "Rabi": ["Wheat", "Gram", "Mustard", "Linseed", "Potato"],
        "Zaid": ["Vegetables"]
    },
    "Karnataka": {
        "Kharif": ["Rice", "Maize", "Ragi", "Tur", "Sugarcane"],
        "Rabi": ["Jowar", "Bengal Gram", "Sunflower", "Safflower", "Wheat"],
        "Zaid": ["Groundnut", "Sunflower", "Sesame"]
    },
    "Kerala": {
        "Kharif": ["Rice", "Tapioca", "Coconut", "Rubber", "Pepper"],
        "Rabi": ["Rice", "Cowpea", "Sesame", "Vegetables", "Banana"],
        "Zaid": ["Rice", "Vegetables"]
    },
    "Madhya Pradesh": {
        "Kharif": ["Soybean", "Rice", "Maize", "Tur", "Urad"],
        "Rabi": ["Wheat", "Gram", "Mustard", "Lentil", "Pea"],
        "Zaid": ["Moong", "Urad", "Soybean"]
    },
    "Maharashtra": {
        "Kharif": ["Cotton", "Soybean", "Rice", "Tur", "Bajra"],
        "Rabi": ["Jowar", "Wheat", "Gram", "Safflower", "Sunflower"],
        "Zaid": ["Groundnut", "Vegetables", "Fodder"]
    },
    "Manipur": {
        "Kharif": ["Rice", "Maize", "Soybean", "Turmeric", "Ginger"],
        "Rabi": ["Mustard", "Rapeseed", "Pea", "Potato", "Wheat"],
        "Zaid": ["Watermelon", "Cucumber"]
    },
    "Meghalaya": {
        "Kharif": ["Rice", "Maize", "Turmeric", "Ginger", "Potato"],
        "Rabi": ["Wheat", "Mustard", "Potato", "Pea", "Lentil"],
        "Zaid": ["Vegetables"]
    },
    "Mizoram": {
        "Kharif": ["Rice", "Maize", "Ginger", "Turmeric", "Chilli"],
        "Rabi": ["Mustard", "Rapeseed", "Pea", "Potato"],
        "Zaid": ["Vegetables"]
    },
    "Nagaland": {
        "Kharif": ["Rice", "Maize", "Job’s Tears", "Soybean", "Chilli"],
        "Rabi": ["Mustard", "Linseed", "Potato", "Wheat", "Pea"],
        "Zaid": ["Vegetables"]
    },
    "Odisha": {
        "Kharif": ["Rice", "Maize", "Ragi", "Tur", "Cotton"],
        "Rabi": ["Moong", "Black Gram", "Groundnut", "Mustard", "Potato"],
        "Zaid": ["Groundnut", "Sesame", "Vegetables"]
    },
    "Punjab": {
        "Kharif": ["Rice", "Cotton", "Maize", "Sugarcane", "Bajra"],
        "Rabi": ["Wheat", "Mustard", "Potato", "Barley", "Gram"],
        "Zaid": ["Sunflower", "Moong", "Maize", "Mentha"]
    },
    "Rajasthan": {
        "Kharif": ["Bajra", "Jowar", "Maize", "Groundnut", "Guar"],
        "Rabi": ["Wheat", "Mustard", "Barley", "Gram", "Cumin"],
        "Zaid": ["Watermelon", "Muskmelon", "Fodder"]
    },
    "Sikkim": {
        "Kharif": ["Rice", "Maize", "Finger Millet", "Cardamom", "Ginger"],
        "Rabi": ["Wheat", "Buckwheat", "Barley", "Mustard", "Potato"],
        "Zaid": ["Vegetables"]
    },
    "Tamil Nadu": {
        "Kharif": ["Rice", "Groundnut", "Sesame", "Cotton", "Maize"],
        "Rabi": ["Rice", "Black Gram", "Green Gram", "Maize", "Sorghum"],
        "Zaid": ["Rice", "Cotton", "Sesame"]
    },
    "Telangana": {
        "Kharif": ["Rice", "Cotton", "Maize", "Soybean", "Red Gram"],
        "Rabi": ["Rice", "Maize", "Groundnut", "Bengal Gram", "Sunflower"],
        "Zaid": ["Sesame", "Watermelon", "Vegetables"]
    },
    "Tripura": {
        "Kharif": ["Rice", "Maize", "Jute", "Pineapple", "Rubber"],
        "Rabi": ["Rice", "Potato", "Pulses", "Mustard", "Wheat"],
        "Zaid": ["Vegetables"]
    },
    "Uttar Pradesh": {
        "Kharif": ["Rice", "Maize", "Sugarcane", "Bajra", "Tur"],
        "Rabi": ["Wheat", "Potato", "Mustard", "Gram", "Peas"],
        "Zaid": ["Mentha", "Urad", "Moong", "Vegetables"]
    },
    "Uttarakhand": {
        "Kharif": ["Rice", "Mandua", "Sanwa", "Maize", "Soybean"],
        "Rabi": ["Wheat", "Barley", "Lentil", "Mustard", "Potato"],
        "Zaid": ["Vegetables"]
    },
    "West Bengal": {
        "Kharif": ["Rice", "Jute", "Maize", "Tea", "Vegetables"],
        "Rabi": ["Rice", "Potato", "Wheat", "Mustard", "Lentil"],
        "Zaid": ["Sesame", "Groundnut", "Watermelon"]
    }
};

// ==========================================
// 4. DATA GENERATION LOGIC
// ==========================================
function getCropTemplate(cropName) {
    // 1. Direct Match (e.g., "Rice" matches "Rice")
    if (cropTemplates[cropName]) return cropTemplates[cropName];

    // 2. Keyword Match (e.g., "Basmati Rice" -> "Rice")
    for (const key of Object.keys(cropTemplates)) {
        if (cropName.includes(key)) return cropTemplates[key];
    }

    // 3. Category Mapping (Fallback logic)
    const nameLower = cropName.toLowerCase();
    if (nameLower.includes("gram") || nameLower.includes("moong") || nameLower.includes("urad") || nameLower.includes("lentil") || nameLower.includes("pea") || nameLower.includes("tur") || nameLower.includes("arhar") || nameLower.includes("kidney beans")) return cropTemplates["Pulses"];
    if (nameLower.includes("soybean") || nameLower.includes("sesame") || nameLower.includes("sunflower") || nameLower.includes("mustard") || nameLower.includes("groundnut") || nameLower.includes("linseed") || nameLower.includes("castor") || nameLower.includes("safflower")) return cropTemplates["Oilseeds"];
    if (nameLower.includes("jowar") || nameLower.includes("bajra") || nameLower.includes("ragi") || nameLower.includes("millet") || nameLower.includes("barley") || nameLower.includes("sorghum")) return cropTemplates["Maize"]; // Close enough cereal
    if (nameLower.includes("tobacco") || nameLower.includes("guar") || nameLower.includes("jute")) return cropTemplates["Cotton"]; // Cash crop generic
    if (nameLower.includes("coconut") || nameLower.includes("arecanut") || nameLower.includes("cashew") || nameLower.includes("rubber") || nameLower.includes("pepper") || nameLower.includes("cardamom") || nameLower.includes("pineapple") || nameLower.includes("apple") || nameLower.includes("banana")) return cropTemplates["Plantation"];
    if (nameLower.includes("chill") || nameLower.includes("turmeric") || nameLower.includes("ginger") || nameLower.includes("cumin") || nameLower.includes("fennel") || nameLower.includes("cardamom")) return cropTemplates["Spices"]; // Spice generic

    // 4. Ultimate Fallback
    return cropTemplates["Vegetables"] || cropTemplates["Rice"]; // Extra safety
}

const cropData = {};

Object.keys(stateConfig).forEach(state => {
    cropData[state] = [];
    const seasons = stateConfig[state];

    Object.keys(seasons).forEach(season => {
        const cropList = seasons[season];
        cropList.forEach(cropName => {
            const template = getCropTemplate(cropName);

            // Create a Deep Copy to avoid reference issues
            const cropEntry = JSON.parse(JSON.stringify(template));

            // Custom Overrides
            cropEntry.name = cropName;
            cropEntry.season = season;

            // Add to State Data
            cropData[state].push(cropEntry);
        });
    });
});


// ==========================================
// 5. UI RENDERING LOGIC (Preserved)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const stateSelect = document.getElementById('state-select');
    const seasonSelect = document.getElementById('season-select');
    const resultsArea = document.getElementById('results-area');
    const stateTitle = document.getElementById('state-title');
    const cropsContainer = document.getElementById('crops-container');
    const emptyState = document.getElementById('empty-state');

    // Populate Select Options - Sort Alphabetically
    const states = Object.keys(cropData).sort();
    states.forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
    });

    function updateDisplay() {
        const selectedState = stateSelect.value;
        const selectedSeason = seasonSelect.value;

        if (selectedState && cropData[selectedState]) {
            let crops = cropData[selectedState];

            // Filter by Season
            if (selectedSeason !== 'All') {
                crops = crops.filter(crop => crop.season === selectedSeason);
            }

            renderCrops(selectedState, crops, selectedSeason);
            resultsArea.classList.remove('hidden');
            emptyState.classList.add('hidden');
        } else {
            resultsArea.classList.add('hidden');
            emptyState.classList.remove('hidden');
        }
    }

    stateSelect.addEventListener('change', updateDisplay);
    seasonSelect.addEventListener('change', updateDisplay);

    function renderCrops(state, crops, seasonFilter) {
        stateTitle.textContent = `Major Crops in ${state} ${seasonFilter !== 'All' ? '(' + seasonFilter + ')' : ''}`;
        cropsContainer.innerHTML = '';

        if (crops.length === 0) {
            cropsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; font-size: 1.2rem; color: var(--text-secondary);">No crops found for this season.</p>';
            return;
        }

        crops.forEach((crop, index) => {
            const card = document.createElement('div');
            card.className = 'crop-card';
            card.style.animation = `fadeIn 0.5s ease-out forwards ${index * 0.1}s`;
            card.style.opacity = '0';

            let timelineHTML = '';
            // Guard clause for timeline
            if (crop.timeline) {
                crop.timeline.forEach(step => {
                    let alertHTML = '';
                    if (step.condition) {
                        alertHTML = `
                            <div class="timeline-alert">
                                <strong>Monitor: ${step.condition}</strong>
                                <span>Action: ${step.remedy}</span>
                            </div>
                        `;
                    }

                    timelineHTML += `
                        <div class="timeline-item">
                            <div class="timeline-dot"></div>
                            <span class="timeline-day">${step.day}</span>
                            <div class="timeline-title">${step.title}</div>
                            <div class="timeline-desc">${step.description}</div>
                            ${alertHTML}
                        </div>
                    `;
                });
            }

            // Problem Section Logic
            let problemsHTML = '';
            // 1. Try generic match from commonProblemsDB using the crop template key or name
            let problems = [];

            // Try matching by name parts
            const dbKeys = Object.keys(commonProblemsDB);
            // exact or partial match
            const matchedKey = dbKeys.find(key => crop.name.includes(key)) || dbKeys.find(key => crop.typeKey === key) || "Vegetables"; // Default

            problems = commonProblemsDB[matchedKey] || [];

            if (problems && problems.length > 0) {
                const problemsList = problems.map(p => `
                    <div class="problem-item">
                        <div class="problem-header">
                            <span class="problem-icon">🐛</span>
                            <span class="problem-title">${p.title}</span>
                        </div>
                        <div class="problem-detail">${p.symptom}</div>
                        <div class="solution-box">
                            <span>Rx:</span> ${p.solution}
                        </div>
                    </div>
                `).join('');

                problemsHTML = `
                    <div class="crop-section">
                        <h4>⚠️ Common Problems</h4>
                        <div class="problems-grid">
                            ${problemsList}
                        </div>
                    </div>
                `;
            }

            const fertilizersHTML = (crop.fertilizers || []).map(f => `<span class="tag">${f}</span>`).join('');

            card.innerHTML = `
                <div class="crop-header">
                    <h3>${crop.name} <span style="font-size: 0.8em; opacity: 0.8; font-weight: normal;">(${crop.season})</span></h3>
                </div>
                <div class="crop-content">
                    <div class="crop-section">
                        <p>${crop.description}</p>
                    </div>
                    
                    <div class="crop-section">
                        <h4>Timeline & Care</h4>
                        <div class="timeline">
                            ${timelineHTML}
                        </div>
                    </div>

                    ${problemsHTML}

                    <div class="crop-section">
                        <h4>Common Fertilizers</h4>
                        <div class="tags-wrapper">
                            ${fertilizersHTML}
                        </div>
                    </div>
                </div>
            `;

            // Add click event for navigation
            card.addEventListener('click', () => {
                const query = encodeURIComponent(`${crop.name} cultivation farming details in ${state} India`);
                window.open(`https://www.google.com/search?q=${query}`, '_blank');
            });

            cropsContainer.appendChild(card);
        });
    }
});
