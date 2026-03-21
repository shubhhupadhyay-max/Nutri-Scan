import axios from 'axios';

export const fetchProductByEAN = async (ean) => {
  try {
    const response = await axios.get(`https://world.openfoodfacts.org/api/v0/product/${ean}.json`);
    if (response.data.status === 1) {
      return response.data.product;
    }
    throw new Error('Product not found in OpenFoodFacts database.');
  } catch (error) {
    console.error("OpenFoodFacts API Error:", error);
    throw error;
  }
};

export const getAIRecommendation = async (profile, product) => {
  // Simulating an API call latency for the analysis
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  if (!profile || !product) {
    return { summary: "Insufficient data to provide an analysis.", score: 0, isRecommended: false };
  }

  const { goal, age } = profile;
  const calories = product.nutriments?.['energy-kcal_100g'] || 0;
  const sugar = product.nutriments?.sugars_100g || 0;
  const protein = product.nutriments?.proteins_100g || 0;
  const sodium = (product.nutriments?.sodium_100g || 0) * 1000; 

  let score = 80;
  let warnings = [];

  // ==========================================
  // 1. AGE & CLINICAL METRICS
  // ==========================================
  if (age > 50) {
    if (sugar > 10) {
      warnings.push(`High level of refined sugar detected (${Math.round(sugar)}g/100g). For individuals over 50, exceeding the daily recommended sugar allowance introduces elevated risks for insulin resistance and metabolic disorders.`);
      score -= 30;
    }
    if (sodium > 400) {
      warnings.push(`Elevated sodium level (${Math.round(sodium)}mg/100g). Regular intake of high-sodium foods is a primary contributor to hypertension and cardiovascular stress in senior demographics.`);
      score -= 25;
    }
    if (protein > 10) {
      warnings.push(`Optimal protein density. Adequate protein intake is essential for retaining lean body mass and combating age-related sarcopenia.`);
      score += 10;
    }
  } else if (age < 18) {
    if (sugar > 15) {
      warnings.push(`Excessive sugar concentration. High glucose loads can cause severe energy fluctuations and negatively impact cognitive focus during developmental stages.`);
      score -= 20;
    }
    if (protein > 15) {
      warnings.push(`Substantial amino acid profile present, which actively supports structural growth and physical development.`);
      score += 15;
    }
  }

  // ==========================================
  // 2. DIETARY GOAL METRICS
  // ==========================================
  if (goal === 'lose') {
    if (calories > 350) {
      warnings.push(`Caloric density evaluates extremely high (${Math.round(calories)} kcal/100g). Integrating this into a controlled deficit requires stringent portion sizing.`);
      score -= 25;
    } else if (protein > 10 && calories < 250) {
      warnings.push(`Favorable macronutrient ratio detected. High satiety to calorie ratio supports effective weight reduction protocols.`);
      score += 15;
    }
  } else if (goal === 'gain') {
    if (protein < 5) {
      warnings.push(`Insufficient protein availability. Does not meet the required threshold for anabolically sustainable muscle synthesis.`);
      score -= 15;
    } else if (calories > 250 && protein > 15) {
      warnings.push(`Ideal biometric profile for hypertrophy. Provides both the caloric surplus baseline and the protein structure required for tissue generation.`);
      score += 20;
    }
  } else {
    if (sugar > 20 || product.nutriscore_grade === 'e') {
      warnings.push(`Poor systemic composition. Frequent ingestion will likely disrupt metabolic homeostasis and fat maintenance goals.`);
      score -= 20;
    }
  }

  let recommendation = "";
  if (warnings.length > 0) {
    recommendation = warnings.join(" ");
  } else {
    recommendation = "Clinical profile evaluation approved. This item aligns coherently with the targeted demographic parameters and health objectives setup in the user profile. No conflicting metabolic indicators found.";
    score += 10;
  }

  score = Math.max(0, Math.min(100, score));
  if (product.nutriscore_grade === 'e') score = Math.max(0, score - 15);
  if (product.nutriscore_grade === 'a') score = Math.min(100, score + 10);

  return {
    summary: recommendation,
    score: Math.round(score),
    isRecommended: score > 50,
  };
};
