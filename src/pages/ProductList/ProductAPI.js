import { AgentCodeState } from "../../../apollo/GlobalState";
import fetchWithEncryption from "../../services/fetchWithEncryption";
import { apisUrls, method } from "../../utils/constants";

export const fetchProductList = async () => {
  const payloadData = { agentCode: AgentCodeState() };

  try {
    const response = await fetchWithEncryption(apisUrls.PRODUCT_LIST, {
      method: "POST",
      body: JSON.stringify(payloadData),
    });

    if (response?.data) {
      return response.data;
    } else {
      console.log("Unexpected response structure");
      return null;
    }
  } catch (error) {
    console.error("Error fetching data:", error.message);
    throw error;
  }
};

export const fetchProductsDetails = async (productId) => {
  const payloadData = { productId: productId, agentCode: AgentCodeState() };

  try {
    const response = await fetchWithEncryption(
      apisUrls.GETPRODUCT_DETAILS_SAND_FEATURES,
      {
        method: "POST",
        body: JSON.stringify(payloadData),
      }
    );

    if (response?.data) {
      return response.data;
    } else {
      console.log("Unexpected response structure");
      return null;
    }
  } catch (error) {
    console.error("Error fetching data:", error.message);
    throw error;
  }
};
