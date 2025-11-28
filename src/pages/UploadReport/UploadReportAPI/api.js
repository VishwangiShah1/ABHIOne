import AsyncStorage from "@react-native-async-storage/async-storage";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import { apisUrls, method } from "../../../utils/constants";
import { Alert } from "react-native";

export const fetchUploadDoc = async (formData) => {
  // console.log("🚀 Final FormData Before Upload:");
  // for (let [key, value] of formData._parts) {
  //   if (typeof value === "object") {
  //     console.log(`${key}:`, JSON.stringify(value, null, 2)); // Log objects properly
  //   } else {
  //     console.log(`${key}:`, value);
  //   }
  // }

  const token = await AsyncStorage.getItem("token");

  const headers = {
    Authorization: token ? `Bearer ${token}` : "",
    "Content-Type": "multipart/form-data",
  };

  try {
    const response = await fetchWithEncryption(
      apisUrls.UPLOAD_AGENCY_PERFORMANCE,
      {
        method: "POST",
        body: formData,
        headers,
      }
    );
    // console.log("response ----<><<< ", response);
    return response;
  } catch (error) {
    console.error("Upload error:", error.message);
    Alert.alert("Error", error.message || "An unexpected error occurred.");
    throw error;
  }
};
