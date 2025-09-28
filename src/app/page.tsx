"use client";

import { useState } from "react";

// Proper TypeScript interfaces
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

interface CropResult {
  success: boolean;
  recommended_crop: string;
  confidence: number;
  crop_info: CropInfo;
  input_conditions?: {
    soil_nutrients: any;
    weather: any;
  };
}

export default function CropRecommendationPage() {
  const [formData, setFormData] = useState({
    N: "",
    P: "",
    K: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: "",
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [result, setResult] = useState<CropResult | null>(null);
  const [error, setError] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Validate all fields
    const missingFields = Object.entries(formData).filter(
      ([_, value]) => !value
    );
    if (missingFields.length > 0) {
      setError("Please fill in all required fields");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/recommend-crop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          N: parseFloat(formData.N),
          P: parseFloat(formData.P),
          K: parseFloat(formData.K),
          temperature: parseFloat(formData.temperature),
          humidity: parseFloat(formData.humidity),
          ph: parseFloat(formData.ph),
          rainfall: parseFloat(formData.rainfall),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get recommendation");
      }

      const data: CropResult = await response.json();
      setResult(data);
    } catch (err) {
      setError(
        "Failed to get recommendation. Make sure your API is configured properly."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Global Styles */}
      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto",
            sans-serif;
          overflow-x: hidden;
        }
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.7;
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
            opacity: 1;
          }
        }
        @keyframes slideDown {
          from {
            transform: translateY(-50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes slideUp {
          from {
            transform: translateY(50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes fadeInUp {
          from {
            transform: translateY(30px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes pulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%)",
          backgroundSize: "400% 400%",
          animation: "gradientShift 15s ease infinite",
          position: "relative",
        }}
      >
        {/* Floating Background Elements */}
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "10%",
            fontSize: "4rem",
            animation: "float 6s ease-in-out infinite",
            zIndex: 1,
          }}
        >
          🌾
        </div>
        <div
          style={{
            position: "absolute",
            top: "20%",
            right: "15%",
            fontSize: "3rem",
            animation: "float 8s ease-in-out infinite 2s",
            zIndex: 1,
          }}
        >
          🌱
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "20%",
            left: "15%",
            fontSize: "3.5rem",
            animation: "float 7s ease-in-out infinite 4s",
            zIndex: 1,
          }}
        >
          🚜
        </div>

        {/* Main Content */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            padding: "2rem",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "1rem",
                background: "rgba(255, 255, 255, 0.25)",
                backdropFilter: "blur(15px)",
                borderRadius: "50px",
                padding: "1.5rem 3rem",
                marginBottom: "2rem",
                border: "2px solid rgba(255, 255, 255, 0.3)",
                boxShadow: "0 25px 70px rgba(0, 0, 0, 0.15)",
                animation: "slideDown 1s ease-out",
              }}
            >
              <span
                style={{
                  fontSize: "2.5rem",
                  animation: "pulse 2s ease-in-out infinite",
                }}
              >
                🌾
              </span>
              <span
                style={{
                  fontSize: "2rem",
                  fontWeight: "800",
                  background:
                    "linear-gradient(135deg, #10b981, #059669, #34d399)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Smart Crop Advisor
              </span>
              <span
                style={{
                  fontSize: "2rem",
                  animation: "pulse 2s ease-in-out infinite 1s",
                }}
              >
                ✨
              </span>
            </div>

            <h1
              style={{
                fontSize: "5rem",
                fontWeight: "900",
                color: "white",
                marginBottom: "1.5rem",
                textShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
                lineHeight: 1.1,
              }}
            >
              AI-Powered
              <br />
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #fbbf24, #f59e0b, #d97706)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Precision Agriculture
              </span>
            </h1>

            <p
              style={{
                fontSize: "1.4rem",
                color: "rgba(255, 255, 255, 0.95)",
                maxWidth: "700px",
                margin: "0 auto",
                lineHeight: 1.7,
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.2)",
              }}
            >
              Get personalized crop recommendations based on your soil nutrients
              and climate conditions.
            </p>
          </div>

          {/* Form Container */}
          <div
            style={{
              background: "rgba(255, 255, 255, 0.15)",
              backdropFilter: "blur(25px)",
              borderRadius: "2.5rem",
              padding: "3rem",
              border: "2px solid rgba(255, 255, 255, 0.2)",
              boxShadow: "0 40px 100px rgba(0, 0, 0, 0.2)",
              animation: "slideUp 1s ease-out 0.3s both",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                marginBottom: "3rem",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: "2.5rem" }}>📊</span>
              <h2
                style={{
                  fontSize: "2.5rem",
                  fontWeight: "bold",
                  color: "white",
                  textShadow: "0 5px 15px rgba(0, 0, 0, 0.3)",
                }}
              >
                Farm Parameter Analysis
              </h2>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Input Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                  gap: "2rem",
                  marginBottom: "3rem",
                }}
              >
                {[
                  {
                    id: "N",
                    label: "Nitrogen (N)",
                    unit: "mg/kg",
                    icon: "⚡",
                    placeholder: "90",
                    desc: "Essential for leaf growth",
                    color: "#3b82f6",
                  },
                  {
                    id: "P",
                    label: "Phosphorus (P)",
                    unit: "mg/kg",
                    icon: "💎",
                    placeholder: "42",
                    desc: "Critical for root development",
                    color: "#8b5cf6",
                  },
                  {
                    id: "K",
                    label: "Potassium (K)",
                    unit: "mg/kg",
                    icon: "🔥",
                    placeholder: "43",
                    desc: "Water regulation",
                    color: "#f59e0b",
                  },
                  {
                    id: "temperature",
                    label: "Temperature",
                    unit: "°C",
                    icon: "🌡️",
                    placeholder: "25.5",
                    desc: "Growing season temperature",
                    color: "#ef4444",
                  },
                  {
                    id: "humidity",
                    label: "Humidity",
                    unit: "%",
                    icon: "💧",
                    placeholder: "82.0",
                    desc: "Relative humidity",
                    color: "#06b6d4",
                  },
                  {
                    id: "ph",
                    label: "pH Level",
                    unit: "",
                    icon: "⚖️",
                    placeholder: "6.5",
                    desc: "Soil acidity level",
                    color: "#84cc16",
                  },
                  {
                    id: "rainfall",
                    label: "Rainfall",
                    unit: "mm",
                    icon: "🌧️",
                    placeholder: "202.9",
                    desc: "Annual rainfall",
                    color: "#6366f1",
                  },
                ].map((field, index) => (
                  <div
                    key={field.id}
                    style={{
                      animation: `fadeInUp 0.8s ease-out ${index * 0.1}s both`,
                    }}
                  >
                    <label style={{ display: "block" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.75rem",
                          marginBottom: "1rem",
                          padding: "0.5rem",
                          borderRadius: "0.75rem",
                          background: `linear-gradient(135deg, ${field.color}15, ${field.color}08)`,
                        }}
                      >
                        <span
                          style={{
                            fontSize: "1.5rem",
                            padding: "0.5rem",
                            background: field.color,
                            borderRadius: "0.5rem",
                            boxShadow: `0 4px 15px ${field.color}40`,
                          }}
                        >
                          {field.icon}
                        </span>
                        <div>
                          <div
                            style={{
                              fontWeight: "700",
                              color: "white",
                              fontSize: "1.1rem",
                            }}
                          >
                            {field.label} {field.unit && `(${field.unit})`}
                          </div>
                          <div
                            style={{
                              fontSize: "0.9rem",
                              color: "rgba(255, 255, 255, 0.8)",
                            }}
                          >
                            {field.desc}
                          </div>
                        </div>
                      </div>

                      <input
                        type="number"
                        value={formData[field.id as keyof typeof formData]}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            [field.id]: e.target.value,
                          }))
                        }
                        placeholder={field.placeholder}
                        step="0.1"
                        required
                        style={{
                          width: "100%",
                          padding: "1.2rem 1.5rem",
                          background: "rgba(255, 255, 255, 0.95)",
                          border: "3px solid rgba(255, 255, 255, 0.3)",
                          borderRadius: "1rem",
                          fontSize: "1.1rem",
                          fontWeight: "500",
                          transition: "all 0.3s ease",
                          outline: "none",
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = field.color;
                          e.target.style.boxShadow = `0 0 0 4px ${field.color}20`;
                          e.target.style.transform = "translateY(-2px)";
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor =
                            "rgba(255, 255, 255, 0.3)";
                          e.target.style.boxShadow = "none";
                          e.target.style.transform = "translateY(0)";
                        }}
                      />
                    </label>
                  </div>
                ))}
              </div>

              {/* Error Display */}
              {error && (
                <div
                  style={{
                    background: "linear-gradient(135deg, #fecaca, #fca5a5)",
                    color: "#991b1b",
                    padding: "1.5rem",
                    borderRadius: "1rem",
                    marginBottom: "2rem",
                    border: "2px solid #f87171",
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                  }}
                >
                  <span style={{ fontSize: "1.5rem" }}>⚠️</span>
                  <div>
                    <strong>Error:</strong> {error}
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                style={{
                  width: "100%",
                  background: isLoading
                    ? "linear-gradient(135deg, #9ca3af, #6b7280)"
                    : "linear-gradient(135deg, #10b981, #059669, #34d399)",
                  color: "white",
                  fontWeight: "800",
                  fontSize: "1.4rem",
                  padding: "1.5rem 3rem",
                  borderRadius: "1.5rem",
                  border: "none",
                  cursor: isLoading ? "not-allowed" : "pointer",
                  transition: "all 0.4s ease",
                  boxShadow: "0 15px 35px rgba(16, 185, 129, 0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "1rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
                onMouseEnter={(e) => {
                  if (!isLoading) {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow =
                      "0 20px 45px rgba(16, 185, 129, 0.5)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isLoading) {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 15px 35px rgba(16, 185, 129, 0.4)";
                  }
                }}
              >
                {isLoading ? (
                  <>
                    <div
                      style={{
                        width: "2rem",
                        height: "2rem",
                        border: "3px solid rgba(255, 255, 255, 0.3)",
                        borderTop: "3px solid white",
                        borderRadius: "50%",
                        animation: "spin 1s linear infinite",
                      }}
                    />
                    AI is analyzing...
                  </>
                ) : (
                  <>
                    <span style={{ fontSize: "1.5rem" }}>✨</span>
                    Get Crop Recommendation
                    <span style={{ fontSize: "1.5rem" }}>🌾</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Results Section - FIXED TypeScript */}
          {result && result.success && (
            <div
              style={{
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(25px)",
                borderRadius: "2.5rem",
                padding: "3rem",
                marginTop: "3rem",
                border: "2px solid rgba(255, 255, 255, 0.3)",
                boxShadow: "0 40px 100px rgba(0, 0, 0, 0.25)",
                animation: "slideUp 0.8s ease-out",
              }}
            >
              {/* Crop Result Header */}
              <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                <div
                  style={{
                    fontSize: "5rem",
                    marginBottom: "1rem",
                    animation: "pulse 2s ease-in-out infinite",
                  }}
                >
                  {result.crop_info.icon}
                </div>
                <h3
                  style={{
                    fontSize: "3.5rem",
                    fontWeight: "900",
                    color: "#1f2937",
                    marginBottom: "1rem",
                  }}
                >
                  Recommended: {result.crop_info.name}
                </h3>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    background: "linear-gradient(135deg, #dcfce7, #bbf7d0)",
                    color: "#166534",
                    padding: "1rem 2rem",
                    borderRadius: "2rem",
                    fontWeight: "700",
                    fontSize: "1.2rem",
                  }}
                >
                  <span style={{ fontSize: "1.5rem" }}>📈</span>
                  {(result.confidence * 100).toFixed(1)}% Confidence
                </div>
              </div>

              {/* Expert Tips - FIXED: No more 'any' type */}
              <div
                style={{
                  background: "linear-gradient(135deg, #ecfdf5, #d1fae5)",
                  border: "2px solid #10b981",
                  borderLeft: "6px solid #10b981",
                  padding: "2rem",
                  borderRadius: "1.5rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "start",
                    gap: "1rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "2.5rem",
                      padding: "0.5rem",
                      background: "#10b981",
                      borderRadius: "0.75rem",
                    }}
                  >
                    💡
                  </span>
                  <div>
                    <h4
                      style={{
                        fontWeight: "800",
                        color: "#166534",
                        marginBottom: "1rem",
                        fontSize: "1.5rem",
                      }}
                    >
                      Expert Farming Tips
                    </h4>
                    <p
                      style={{
                        color: "#166534",
                        lineHeight: 1.8,
                        fontSize: "1.1rem",
                      }}
                    >
                      {result.crop_info.tips}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
