const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export interface PredictResponse {
  disease: string;
  medicines: any[];
  disclaimer: string;
}

export interface MedicineDetails {
  name: string;
  priceRupee?: number;
  manufacturerName?: string;
  type?: string;
  packSize?: string;
  substitutes?: string[];
  sideEffects?: string[];
  chemicalClass?: string;
  therapeuticClass?: string;
  imageUrl?: string;
  composition?: string;
  uses?: string;
}

// ---- Predict symptoms ----
export async function predictSymptoms(symptoms: string): Promise<PredictResponse> {
  const response = await fetch(`${BASE_URL}/search-medicine`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ symptoms }),
  });

  if (!response.ok) {
    throw new Error("Failed to predict symptoms");
  }

  const data = await response.json();

  // Process medicines array to ensure sideEffects is always an array
  if (data.medicines && Array.isArray(data.medicines)) {
    data.medicines = data.medicines.map((medicine: any) => ({
      ...medicine,
      sideEffects:
        typeof medicine.sideEffects === "string"
          ? medicine.sideEffects.split(",").map((s: string) => s.trim())
          : Array.isArray(medicine.sideEffects)
          ? medicine.sideEffects
          : [],
    }));
  }

  return data;
}

// ---- Search by name ----
export async function searchMedicineByName(
  name: string
): Promise<SearchMedicineResponse> {
  const formData = new FormData();
  formData.append("name", name);

  const response = await fetch(`${BASE_URL}/api/search-medicine`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Medicine not found");
  }

  const data = await response.json();

  return {
    medicine: {
      ...data,
      sideEffects:
        typeof data.sideEffects === "string"
          ? data.sideEffects.split(",").map(s => s.trim())
          : data.sideEffects ?? [],
    },
  };
}


// ---- Search by image ----
export async function searchMedicineByImage(
  image: File
): Promise<SearchMedicineResponse> {
  const formData = new FormData();
  formData.append("image", image);

  const response = await fetch(`${BASE_URL}/api/search-medicine`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to search medicine by image");
  }

  const data = await response.json();

  return {
    medicine: {
      ...data,
      sideEffects:
        typeof data.sideEffects === "string"
          ? data.sideEffects.split(",").map(s => s.trim())
          : data.sideEffects ?? [],
    },
    ocrResult: data.ocrResult,
  };
}

//         --Output of seraching medicine by name--
export interface SearchMedicineResponse {
  medicine: MedicineDetails;
  ocrResult?: string;
}
