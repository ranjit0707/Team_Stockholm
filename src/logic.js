
export const SOIL_TYPES = [
    { id: 'black', label: 'Black Soil', icon: 'aaa' },
    { id: 'red', label: 'Red Soil', icon: 'aaa' },
    { id: 'sandy', label: 'Sandy Soil', icon: 'aaa' },
    { id: 'loamy', label: 'Loamy Soil', icon: 'aaa' },
    { id: 'clay_loam', label: 'Clay-Loam (Mixed)', icon: 'aaa' },
    { id: 'sandy_loam', label: 'Sandy-Loam (Mixed)', icon: 'aaa' },
];

export const SEASONS = [
    { id: 'kharif', label: 'Kharif (Monsoon)' },
    { id: 'rabi', label: 'Rabi (Winter)' },
    { id: 'summer', label: 'Summer (Zaid)' },
];

export const RAINFALL_LEVELS = [
    { id: 'low', label: 'Low (<500mm)' },
    { id: 'medium', label: 'Medium (500-1000mm)' },
    { id: 'high', label: 'High (>1000mm)' },
];

export const BUDGET_OPTIONS = [
    { id: 'normal', label: 'Normal Budget' },
    { id: 'low', label: 'Low Budget (Small Farmer)' },
];

export const LOCATION_DATA = {
    "Maharashtra": {
        "Pune": ["Haveli", "Baramati", "Khed", "Maval", "Mulshi"],
        "Nashik": ["Niphad", "Sinnar", "Yeola", "Malegaon"],
        "Nagpur": ["Ramtek", "Umred", "Katol", "Saoner"],
        "Satara": ["Karad", "Phaltan", "Wai", "Koregaon"]
    },
    "Karnataka": {
        "Belagavi": ["Athani", "Chikodi", "Gokak"],
        "Dharwad": ["Hubballi", "Kalghatgi", "Navalgund"],
        "Mysuru": ["Hunsur", "Nanjangud", "Periyapatna"]
    },
    "Madhya Pradesh": {
        "Indore": ["Mhow", "Sanwer", "Depalpur"],
        "Bhopal": ["Huzur", "Berasia"],
        "Ujjain": ["Nagda", "Mahidpur", "Tarana"]
    },
    "Gujarat": {
        "Ahmedabad": ["Sanand", "Dholka", "Dhandhuka"],
        "Surat": ["Olpad", "Bardoli", "Mahuva"],
        "Vadodara": ["Padra", "Waghodia", "Savli"]
    }
};

export const MARKET_RATES = [
    { crop: 'Tomato', price: '₹18/kg', trend: 'down' },
    { crop: 'Onion', price: '₹25/kg', trend: 'stable' },
    { crop: 'Potato', price: '₹20/kg', trend: 'down' },
    { crop: 'Wheat', price: '₹24/kg', trend: 'up' },
    { crop: 'Rice', price: '₹30/kg', trend: 'stable' },
    { crop: 'Cotton', price: '₹6200/qt', trend: 'up' }, // MSP approx
];

export const MOCK_WEATHER = {
    kharif: { temp: '28°C', condition: 'Humid & Cloudy', chanceOfRain: '80%' },
    rabi: { temp: '18°C', condition: 'Sunny & Cool', chanceOfRain: '10%' },
    summer: { temp: '35°C', condition: 'Hot & Dry', chanceOfRain: '5%' },
};

// Simple rule-based engine
export function getAdvice(soil, season, rainfall, budget = 'normal', location = {}) {
    let recommendations = [];
    const isLowCost = budget === 'low';
    const { state, district } = location;

    // Helper to standard explanations w/ Regional context
    const getExplanation = (s, se, r, regionalNote = "") => ({
        soil: s,
        season: se,
        rainfall: r,
        regional: regionalNote ? `💡 ${regionalNote}` : (state ? `Based on typical conditions in ${state}.` : '')
    });

    // Helper for Timeline
    const getTimeline = (crop, season) => {
        const base = [
            { week: 1, title: 'Soil Preparation', task: isLowCost ? 'Deep ploughing + Apply Cow Dung' : 'Deep ploughing + Apply Basal Fertilizer' },
            { week: 2, title: 'Sowing / Transplanting', task: `Sow ${crop} seeds with proper spacing.` },
            { week: 3, title: 'Nourishment', task: isLowCost ? 'Apply Jeevamrut (Soil drenching)' : 'Apply Urea first dose.' },
            { week: 4, title: 'Protection & Care', task: 'Monitor for early pest signs. Weed manually.' }
        ];
        return base;
    };

    // Helper for Risks
    const getRisks = (crop, rainfall, season, soil) => {
        let pest = 'low';
        let water = 'low';
        let yieldRisk = 'low';

        // General Rules
        if (rainfall === 'high' && season === 'kharif') pest = 'high';
        if (rainfall === 'low' && crop === 'Rice') { water = 'high'; yieldRisk = 'high'; }
        if (rainfall === 'high' && crop === 'Cotton') { water = 'medium'; }
        if (soil === 'sandy' && crop === 'Rice') { water = 'high'; yieldRisk = 'high'; }

        // Regional Risk Adjustments
        if (state === 'Maharashtra' && district === 'Nagpur' && crop === 'Cotton') {
            pest = 'high'; // Pink Bollworm hotspot
        }
        if (state === 'Karnataka' && rainfall === 'low') {
            water = 'medium'; // Generally drier zones
        }

        return { pest, water, yield: yieldRisk };
    };

    // 1. Black Soil Logic
    if (soil === 'black') {
        if (season === 'kharif') {
            recommendations.push({
                crop: 'Cotton',
                confidence: (state === 'Maharashtra' || state === 'Gujarat') ? 98 : 95,
                explanation: getExplanation(
                    "Black soil retains deep moisture, essential for deep-rooted Cotton.",
                    "Kharif season provides the warm days needed for vegetative growth.",
                    "Rainfall is sufficient, but good drainage is key.",
                    state === 'Maharashtra' ? "Maharashtra is a leading Cotton producer (White Gold)." : ""
                ),
                water: 'Moderate. Avoid waterlogging at flowering.',
                fertilizer: isLowCost
                    ? 'Farm Yard Manure (2 tons) + Jeevamrut spray.'
                    : 'NPK 4:2:1. Add Zinc if deficient.',
                pest: isLowCost
                    ? 'Neem Oil (3%) spray + Pheromone traps.'
                    : 'Pink Bollworm risk. Use chemical traps.',
                pestColor: 'red',
                isLowCost,
                timeline: getTimeline('Cotton', 'kharif'),
                risks: getRisks('Cotton', rainfall, season, soil)
            });
            if (rainfall === 'high') {
                recommendations.push({
                    crop: 'Soybean',
                    confidence: (state === 'Madhya Pradesh' || state === 'Maharashtra') ? 90 : 85,
                    explanation: getExplanation(
                        "Rich organic black soil supports high-yielding Soybean.",
                        "Kharif matches the photoperiod requirement.",
                        "High rainfall is utilised well, provided there's no stagnation.",
                        state === 'Madhya Pradesh' ? "Standard crop for MP's black soil belt." : ""
                    ),
                    water: 'Critical at pod filling stage.',
                    fertilizer: isLowCost
                        ? 'Organic compost + Rhizobium culture.'
                        : 'DAP 50kg/acre + Sulphur.',
                    pest: isLowCost
                        ? 'Dashparni Ark spray.'
                        : 'Monitor for Stem Fly. Spray insecticide if needed.',
                    pestColor: 'yellow',
                    isLowCost,
                    timeline: getTimeline('Soybean', 'kharif'),
                    risks: getRisks('Soybean', rainfall, season, soil)
                });
            } else if (rainfall === 'low') {
                // New Low Rainfall Dummy Data
                recommendations.push({
                    crop: 'Sunflower',
                    confidence: 80,
                    explanation: getExplanation(
                        "Sunflower is drought-tolerant and fits deep black soil.",
                        "Can survive with minimal moisture in Kharif.",
                        "Low rainfall reduces fungal disease risk."
                    ),
                    water: 'Protective irrigation if leaves droop.',
                    fertilizer: isLowCost ? 'FYM + Sulphur.' : 'NPK 60:40:30.',
                    pest: 'Head borer.',
                    pestColor: 'yellow',
                    isLowCost,
                    timeline: getTimeline('Sunflower', 'kharif'),
                    risks: getRisks('Sunflower', rainfall, season, soil)
                });
            }
        } else if (season === 'rabi') {
            recommendations.push({
                crop: 'Wheat',
                confidence: 90,
                explanation: getExplanation(
                    "Moisture-retentive black soil reduces irrigation needs.",
                    "Cool Rabi temperatures promote grain filling.",
                    "Low winter rainfall is supplemented by stored soil moisture."
                ),
                water: '4-5 irrigations (CRI stage most critical).',
                fertilizer: isLowCost
                    ? 'Vermicompost + Cow Urine spray.'
                    : 'Urea top dressing split doses.',
                pest: 'Termites possible in dry patches.',
                pestColor: 'green',
                isLowCost,
                timeline: getTimeline('Wheat', 'rabi'),
                risks: getRisks('Wheat', rainfall, season, soil)
            });
        }
    }

    // 2. Red Soil Logic
    if (soil === 'red') {
        if (season === 'kharif') {
            recommendations.push({
                crop: 'Groundnut',
                confidence: (state === 'Gujarat') ? 95 : 90,
                explanation: getExplanation(
                    "Loose, friable red soil allows easy peg penetration.",
                    "Kharif warmth aids rapid germination.",
                    "Moderate rainfall prevents pod rot.",
                    state === 'Gujarat' ? "Ideal for Gujarat's groundnut belt." : ""
                ),
                water: 'Sprinkler irrigation recommended.',
                fertilizer: isLowCost
                    ? 'Ash + Poultry Manure.'
                    : 'Gypsum 200kg/acre for pod filling.',
                pest: isLowCost
                    ? 'Light traps for insects.'
                    : 'White Grubs alert. Apply chemicals.',
                pestColor: 'red',
                isLowCost,
                timeline: getTimeline('Groundnut', 'kharif'),
                risks: getRisks('Groundnut', rainfall, season, soil)
            });
            recommendations.push({
                crop: 'Maize',
                confidence: 80,
                explanation: getExplanation(
                    "Well-drained red soil prevents waterlogging which Maize hates.",
                    "Kharif provides the necessary sunlight duration.",
                    "Consistent rainfall ensures cob development."
                ),
                water: 'Ensure moisture at tasseling.',
                fertilizer: isLowCost
                    ? 'Compost + Azospirillum.'
                    : 'Zinc Sulphate is beneficial.',
                pest: isLowCost
                    ? 'Intercropping with pulses.'
                    : 'Fall Armyworm risk. Aggressive control needed.',
                pestColor: 'yellow',
                isLowCost,
                timeline: getTimeline('Maize', 'kharif'),
                risks: getRisks('Maize', rainfall, season, soil)
            });
        }
    }

    // 3. Sandy Soil Logic
    if (soil === 'sandy') {
        if (season === 'summer') {
            recommendations.push({
                crop: 'Watermelon',
                confidence: 95,
                explanation: getExplanation(
                    "Sandy soil warms up fast, boosting sugar development.",
                    "Hot Summer days trigger rapid fruit maturing.",
                    "Low rainfall is perfect; controls fungal diseases."
                ),
                water: 'Drip irrigation recommended to save water.',
                fertilizer: isLowCost
                    ? 'Goat Manure + Fish Amino Acid.'
                    : 'Potash rich fertilizer for fruit sweetness.',
                pest: isLowCost
                    ? 'Yellow sticky traps.'
                    : 'Fruit fly risk. Chemical bait.',
                pestColor: 'yellow',
                isLowCost,
                timeline: getTimeline('Watermelon', 'summer'),
                risks: getRisks('Watermelon', rainfall, season, soil)
            });
        }
        if (rainfall === 'low') {
            recommendations.push({
                crop: 'Bajra (Pearl Millet)',
                confidence: (state === 'Rajasthan' || state === 'Gujarat') ? 90 : 85,
                explanation: getExplanation(
                    "Sandy soil offers little resistance to hardy roots.",
                    "Can withstand extreme heat variation.",
                    "Thrives even in low rainfall conditions."
                ),
                water: 'Rainfed mostly.',
                fertilizer: isLowCost
                    ? 'No specific requirement. Mulching helps.'
                    : 'Low requirement.',
                pest: 'Low pest incidence.',
                pestColor: 'green',
                isLowCost,
                timeline: getTimeline('Bajra', 'kharif'),
                risks: getRisks('Bajra', rainfall, season, soil)
            });
        }
    }

    // 4. Loamy Logic (The best)
    if (soil === 'loamy') {
        recommendations.push({
            crop: 'Vegetables (Tomato/Chilli)',
            confidence: 92,
            explanation: getExplanation(
                "Loamy soil provides perfect water-nutrient balance.",
                "Suitable for most seasons with care.",
                "Requires regular water, regardless of rain."
            ),
            water: 'Regular light irrigation.',
            fertilizer: isLowCost
                ? 'Kitchen waste compost + Sour buttermilk spray.'
                : 'Farm Yard Manure + NPK.',
            pest: isLowCost
                ? 'Tobacco decoction spray.'
                : 'Thrips/Mites common. Chemical spray.',
            pestColor: 'yellow',
            isLowCost,
            timeline: getTimeline('Vegetables', 'any'),
            risks: getRisks('Vegetables', rainfall, season, soil)
        });
        if (season === 'rabi') {
            recommendations.push({
                crop: 'Mustard',
                confidence: 88,
                explanation: getExplanation(
                    "Loamy soil supports the deep taproot system.",
                    "Rabi cold is essential for oil accumulation.",
                    "Low rainfall is fine if soil moisture is good."
                ),
                water: 'One irrigation at flowering.',
                fertilizer: isLowCost
                    ? 'Oil cake manure.'
                    : 'Sulphur beneficial for oil content.',
                pest: isLowCost
                    ? 'Neem oil.'
                    : 'Aphids attack likely.',
                pestColor: 'yellow',
                isLowCost,
                timeline: getTimeline('Mustard', 'rabi'),
                risks: getRisks('Mustard', rainfall, season, soil)
            });
        }
    }

    // 5. Mixed - Clay-Loam
    if (soil === 'clay_loam') {
        if (season === 'kharif' && (rainfall === 'high' || rainfall === 'medium')) {
            recommendations.push({
                crop: 'Rice',
                confidence: 98,
                explanation: getExplanation(
                    "Clay content holds standing water needed for paddy.",
                    "Kharif humidity reduces water evaporation.",
                    "High rainfall significantly cuts irrigation costs."
                ),
                water: 'Standing water of 2-5cm.',
                fertilizer: isLowCost
                    ? 'Green manure (Dhaincha) + Blue Green Algae.'
                    : 'DAP + Urea + Zinc.',
                pest: isLowCost
                    ? 'Bird perches to attract predator birds.'
                    : 'Stem Borer & Leaf Blast.',
                pestColor: 'red',
                isLowCost,
                timeline: getTimeline('Rice', 'kharif'),
                risks: getRisks('Rice', rainfall, season, soil)
            });
        }
        recommendations.push({
            crop: 'Sugarcane',
            confidence: 90,
            explanation: getExplanation(
                "Rich mixed soil supports 12-month growth cycle.",
                "Requires warm humid climate throughout.",
                "High water input is mandatory."
            ),
            water: 'High requirement, furrow method.',
            fertilizer: isLowCost
                ? 'Press mud + Trash mulching.'
                : 'High NPK requirement.',
            pest: 'Early Shoot Borer.',
            pestColor: 'yellow',
            isLowCost,
            timeline: getTimeline('Sugarcane', 'any'),
            risks: getRisks('Sugarcane', rainfall, season, soil)
        });
    }

    // 6. Mixed - Sandy-Loam
    if (soil === 'sandy_loam') {
        recommendations.push({
            crop: 'Green Gram (Pulses)',
            confidence: 85,
            explanation: getExplanation(
                "Good drainage prevents root rot common in pulses.",
                "Short duration fit for between-seasons.",
                "Moderate rainfall is sufficient."
            ),
            water: 'Critical at pod formation.',
            fertilizer: 'DAP minimal.',
            pest: 'Pod Borer.',
            pestColor: 'yellow',
            isLowCost,
            timeline: getTimeline('Green Gram', 'kharif'),
            risks: getRisks('Green Gram', rainfall, season, soil)
        });
        if (season === 'rabi') {
            recommendations.push({
                crop: 'Potato',
                confidence: 92,
                explanation: getExplanation(
                    "Loose structure allows uniform tuber expansion.",
                    "Rabi cold induces tuberization.",
                    "Requires consistent moisture, not heavy rain."
                ),
                water: 'Frequent light irrigation.',
                fertilizer: isLowCost
                    ? 'Wood ash + Vermicompost.'
                    : 'Potash is key.',
                pest: isLowCost
                    ? 'Crop rotation.'
                    : 'Late Blight risk.',
                pestColor: 'red',
                isLowCost,
                timeline: getTimeline('Potato', 'rabi'),
                risks: getRisks('Potato', rainfall, season, soil)
            });
        }
    }

    // Fallback if no specific match
    if (recommendations.length === 0) {
        recommendations.push({
            crop: 'Millets (Ragi/Jowar)',
            confidence: 60,
            explanation: getExplanation(
                "Adaptable to poor soil conditions.",
                "Flexible season tolerance.",
                "Survives on minimal rainfall."
            ),
            water: 'Minimal.',
            fertilizer: 'Organic compost.',
            pest: 'Low.',
            pestColor: 'green',
            isLowCost,
            timeline: getTimeline('Millets', 'any'),
            risks: getRisks('Millets', rainfall, season, soil)
        });
    }

    return recommendations;
}
