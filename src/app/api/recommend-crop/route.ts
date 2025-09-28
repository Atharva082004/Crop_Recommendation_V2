// src/app/api/recommend-crop/route.ts
import { NextRequest, NextResponse } from "next/server";
import axios, { AxiosError } from "axios";

interface CropRequest {
  N: number;
  P: number;
  K: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
}

interface CropInfo {
  name: string;
  season: string;
  water_requirement: string;
  soil_type: string;
  growth_period: string;
  yield_per_hectare: string;
  market_price: string;
  tips: string;
  icon: string;
}

interface WatsonMLResponse {
  predictions: Array<{
    values: Array<[string, number[]]>;
  }>;
}

// Get IBM Cloud access token
async function getIBMToken(): Promise<string> {
  try {
    const response = await axios.post(
      "https://iam.cloud.ibm.com/identity/token",
      `grant_type=urn:ibm:params:oauth:grant-type:apikey&apikey=${process.env.IBM_CLOUD_API_KEY}`,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
      }
    );
    return response.data.access_token;
  } catch (error) {
    const axiosError = error as AxiosError;
    console.error("❌ Token generation failed:", axiosError.message);
    throw new Error("Authentication failed");
  }
}

// Enhanced crop database
function getCropInformation(cropName: string): CropInfo {
  const cropDatabase: Record<string, CropInfo> = {
    rice: {
      name: "Rice",
      season: "Kharif (June-October)",
      water_requirement: "High (1200-1500mm)",
      soil_type: "Clay/Loamy, Well-drained",
      growth_period: "120-150 days",
      yield_per_hectare: "3-4 tons",
      market_price: "₹20-25 per kg",
      tips: "Ensure proper water management, pest control, and maintain 2-5cm standing water during growth",
      icon: "🌾",
    },
    wheat: {
      name: "Wheat",
      season: "Rabi (November-April)",
      water_requirement: "Medium (450-600mm)",
      soil_type: "Loamy, Well-drained",
      growth_period: "120-130 days",
      yield_per_hectare: "4-5 tons",
      market_price: "₹18-22 per kg",
      tips: "Plant after monsoon withdrawal, requires cool weather for tillering and grain development",
      icon: "🌾",
    },
    cotton: {
      name: "Cotton",
      season: "Kharif (May-October)",
      water_requirement: "Medium-High (700-1200mm)",
      soil_type: "Black Cotton/Deep Loamy",
      growth_period: "180-200 days",
      yield_per_hectare: "500-800 kg",
      market_price: "₹50-60 per kg",
      tips: "Requires warm weather, adequate rainfall, and proper spacing for better yield",
      icon: "🌕",
    },
    sugarcane: {
      name: "Sugarcane",
      season: "Year-round",
      water_requirement: "Very High (1800-2500mm)",
      soil_type: "Rich Loamy, High Organic Matter",
      growth_period: "12-18 months",
      yield_per_hectare: "60-80 tons",
      market_price: "₹300-350 per quintal",
      tips: "Requires continuous irrigation, fertile soil, and proper earthing up",
      icon: "🎋",
    },
    maize: {
      name: "Maize (Corn)",
      season: "Kharif/Rabi (Dual season)",
      water_requirement: "Medium (500-800mm)",
      soil_type: "Well-drained Loamy",
      growth_period: "90-120 days",
      yield_per_hectare: "6-8 tons",
      market_price: "₹15-20 per kg",
      tips: "Versatile crop, ensure proper spacing and timely weed management",
      icon: "🌽",
    },
    jute: {
      name: "Jute",
      season: "Kharif (April-July)",
      water_requirement: "High (1200-1500mm)",
      soil_type: "Alluvial, Clay Loam",
      growth_period: "120-150 days",
      yield_per_hectare: "2-3 tons",
      market_price: "₹40-50 per kg",
      tips: "Requires warm humid climate and well-distributed rainfall",
      icon: "🌿",
    },
    coconut: {
      name: "Coconut",
      season: "Perennial",
      water_requirement: "High (1200-2000mm)",
      soil_type: "Coastal Sandy/Red Loamy",
      growth_period: "5-6 years (to bearing)",
      yield_per_hectare: "8000-10000 nuts/year",
      market_price: "₹15-25 per nut",
      tips: "Requires tropical climate, regular irrigation, and proper fertilization",
      icon: "🥥",
    },
    papaya: {
      name: "Papaya",
      season: "Year-round",
      water_requirement: "Medium (1000-1200mm)",
      soil_type: "Well-drained, Rich Loamy",
      growth_period: "8-12 months",
      yield_per_hectare: "40-60 tons",
      market_price: "₹20-30 per kg",
      tips: "Requires warm climate, good drainage, and protection from strong winds",
      icon: "🧡",
    },
  };

  return (
    cropDatabase[cropName.toLowerCase()] || {
      name: cropName.charAt(0).toUpperCase() + cropName.slice(1),
      season: "Consult agricultural expert",
      water_requirement: "Variable based on variety",
      soil_type: "As per soil test recommendations",
      growth_period: "Variety dependent",
      yield_per_hectare: "Depends on conditions",
      market_price: "Check local market rates",
      tips: "Contact your nearest Krishi Vigyan Kendra (KVK) for detailed guidance",
      icon: "🌱",
    }
  );
}

export async function POST(request: NextRequest) {
  console.log("🌾 Crop recommendation API called");

  try {
    const body: CropRequest = await request.json();
    const { N, P, K, temperature, humidity, ph, rainfall } = body;

    // Validate input
    if (!N || !P || !K || !temperature || !humidity || !ph || !rainfall) {
      return NextResponse.json(
        {
          error: "All soil and weather parameters are required",
          missing: Object.entries(body)
            .filter(([_, value]) => !value)
            .map(([key, _]) => key),
        },
        { status: 400 }
      );
    }

    console.log("📊 Input parameters:", {
      N,
      P,
      K,
      temperature,
      humidity,
      ph,
      rainfall,
    });

    // Get IBM Cloud token
    const token = await getIBMToken();

    // Prepare payload for Watson ML
    const payload = {
      input_data: [
        {
          fields: ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"],
          values: [
            [
              parseFloat(N.toString()),
              parseFloat(P.toString()),
              parseFloat(K.toString()),
              parseFloat(temperature.toString()),
              parseFloat(humidity.toString()),
              parseFloat(ph.toString()),
              parseFloat(rainfall.toString()),
            ],
          ],
        },
      ],
    };

    console.log("🤖 Calling Watson ML API...");

    // Call Watson ML API
    const response = await axios.post<WatsonMLResponse>(
      process.env.WATSON_ML_URL!,
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        timeout: 30000,
      }
    );

    const prediction = response.data.predictions[0].values[0][0];
    const probability = response.data.predictions[0].values[0][1] || [0.85];

    console.log("✅ Recommendation generated:", prediction);

    // Get detailed crop information
    const cropInfo = getCropInformation(prediction);

    return NextResponse.json({
      success: true,
      recommended_crop: prediction,
      confidence: Math.max(...probability),
      crop_info: cropInfo,
      input_conditions: {
        soil_nutrients: {
          nitrogen: N,
          phosphorus: P,
          potassium: K,
          ph_level: ph,
        },
        weather: { temperature, humidity, rainfall },
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    const axiosError = error as AxiosError;
    console.error("❌ Crop recommendation failed:", axiosError.message);

    // Handle different types of errors
    if (axiosError.response) {
      // API responded with error status
      return NextResponse.json(
        {
          success: false,
          error: "Failed to generate crop recommendation",
          details: axiosError.response.data || axiosError.message,
          status: axiosError.response.status,
        },
        { status: 500 }
      );
    } else if (axiosError.request) {
      // Network error
      return NextResponse.json(
        {
          success: false,
          error: "Network error occurred",
          details: "Unable to reach the AI service. Please try again later.",
        },
        { status: 503 }
      );
    } else {
      // Other error
      return NextResponse.json(
        {
          success: false,
          error: "Unexpected error occurred",
          details: axiosError.message,
        },
        { status: 500 }
      );
    }
  }
}
