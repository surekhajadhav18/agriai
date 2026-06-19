export const diseaseKnowledge = {
  Healthy: {
    symptoms: 'Uniform leaf color, firm stems, and no lesion spread.',
    causes: 'Balanced nutrition and low pathogen pressure.',
    prevention: 'Keep scouting weekly and rotate crops after each season.',
    treatment: 'No treatment required. Maintain irrigation discipline.',
    fertilizers: 'Compost, NPK 10-10-10, seaweed extract',
    pesticides: 'None',
  },
  'Early Blight': {
    symptoms: 'Brown concentric leaf spots, yellowing margins, and lower-leaf defoliation.',
    causes: 'Alternaria spores, humid weather, and infected crop residue.',
    prevention: 'Mulch, prune lower foliage, rotate solanaceous crops, and avoid overhead watering.',
    treatment: 'Remove infected leaves and apply copper or chlorothalonil according to label guidance.',
    fertilizers: 'Balanced NPK, calcium nitrate, compost tea',
    pesticides: 'Copper fungicide, chlorothalonil',
  },
  'Late Blight': {
    symptoms: 'Water-soaked lesions, pale mold on leaf underside, and rapid canopy collapse.',
    causes: 'Phytophthora infestans favored by cool wet conditions.',
    prevention: 'Use resistant cultivars, destroy volunteers, and improve airflow.',
    treatment: 'Isolate plants, remove severely infected tissue, and apply approved fungicide promptly.',
    fertilizers: 'Potassium sulfate, micronutrient foliar feed',
    pesticides: 'Mancozeb, metalaxyl mixtures where approved',
  },
  Rust: {
    symptoms: 'Orange to brown pustules on leaves and reduced photosynthetic area.',
    causes: 'Windborne rust fungi under moderate temperature and leaf wetness.',
    prevention: 'Plant resistant varieties and remove alternate hosts.',
    treatment: 'Apply triazole or strobilurin fungicide at early infection.',
    fertilizers: 'Low-nitrogen balanced feed, potassium',
    pesticides: 'Propiconazole, azoxystrobin',
  },
  'Leaf Spot': {
    symptoms: 'Circular necrotic spots with yellow halos and premature leaf drop.',
    causes: 'Fungal or bacterial infection spread by splashing water.',
    prevention: 'Sanitize tools, space plants, and water at soil level.',
    treatment: 'Remove infected leaves and apply copper-based products if disease progresses.',
    fertilizers: 'Compost, balanced NPK, magnesium sulfate',
    pesticides: 'Copper oxychloride, neem oil',
  },
  'Bacterial Wilt': {
    symptoms: 'Sudden wilting, vascular browning, and poor recovery after watering.',
    causes: 'Soilborne Ralstonia bacteria entering through roots.',
    prevention: 'Use disease-free seedlings, raised beds, and long rotations.',
    treatment: 'Remove affected plants and solarize or biofumigate soil.',
    fertilizers: 'Organic matter, gypsum, beneficial microbes',
    pesticides: 'No curative pesticide; use sanitation and soil treatment',
  },
};

export const chartData = [
  { month: 'Jan', predictions: 18, healthy: 7 },
  { month: 'Feb', predictions: 24, healthy: 11 },
  { month: 'Mar', predictions: 38, healthy: 16 },
  { month: 'Apr', predictions: 52, healthy: 20 },
  { month: 'May', predictions: 71, healthy: 29 },
  { month: 'Jun', predictions: 64, healthy: 33 },
];

export const diseaseDistribution = [
  { name: 'Healthy', value: 38 },
  { name: 'Early Blight', value: 22 },
  { name: 'Late Blight', value: 14 },
  { name: 'Rust', value: 16 },
  { name: 'Leaf Spot', value: 10 },
];
