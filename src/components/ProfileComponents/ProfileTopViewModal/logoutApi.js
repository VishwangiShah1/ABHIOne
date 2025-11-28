import fetchWithEncryption from "../../../services/fetchWithEncryption";
import { apisUrls, method } from "../../../utils/constants";

export const logoutApi = async (sessionId, agentCode) => {
  try {
    const requestBody = {
      sessionId: sessionId,
      agentCode: agentCode,
    };

    const response = await fetchWithEncryption(apisUrls.LOGOUT_API, {
      method: method.POST,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    console.log("response", response);

    if (response) {
      console.log("Logout API success, status:", response.statusCode);
      return response;
    } else {
      console.error("Logout API failed, status:", response.statusCode);
      throw new Error(response?.data?.message || "Something went wrong");
    }
  } catch (error) {
    console.error("Error in logoutApi:", error);
    throw new Error("API doesn't log out the user!!");
  }
};
