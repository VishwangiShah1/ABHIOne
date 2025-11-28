import { Alert } from "react-native";
import fetchWithEncryption from "../../services/fetchWithEncryption";
import { apisUrls } from "../../utils/constants";
import { AgentCodeDataVar, AgentCodeState } from "../../../apollo/GlobalState";

export const getcontactdetailsbyagentcode = async () => {
  const payload = { userId: AgentCodeState() };
  try {
    const response = await fetchWithEncryption(apisUrls.AGENT_CONTACT_DETAILS, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response;
  } catch (error) {
    // console.error("Erroer mssg", error.message);
    return error.message;
  }
};

export const sendOtp = async (mobileNumber, eMailId) => {
  const payload = {
    agentCode: AgentCodeState(),
    mobileNumber: mobileNumber,
    eMailId: eMailId,
  };
  try {
    const response = await fetchWithEncryption(apisUrls.SEND_OTP, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response;
  } catch (error) {
    // console.error("Error: ", error);
    Alert.alert("Error", error.message || "Something went wrong!");
  }
};

export const validateOtp = async (
  mobileNumber,
  eMailId,
  otpNumber,
  requestId
) => {
  const payload = {
    agentCode: AgentCodeState(),
    eventName: "",
    requestId: requestId,
    otpNumber: otpNumber,
    mobileNumber: "",
    eMailId: "",
  };
  try {
    const response = await fetchWithEncryption(apisUrls.VALIDATE_OTP, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    AgentCodeDataVar(response?.data);
    return response;
  } catch (error) {
    // console.error("Error: ", error);
    return error.message;
  }
};

export const resetPassword = async (userName) => {
  const payload = { userName: userName.trim() };

  try {
    const response = await fetchWithEncryption(apisUrls.RESET_PASSWORD, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (response.data && response.isSuccess && response.statusCode === 200) {
      return response.data.redirectUrl;
    } else {
      throw new Error("Invalid response from server.");
    }
  } catch (error) {
    throw new Error(
      error.message || "Reset Password failed. Please try again."
    );
  }
};

export const login = async (userName) => {
  const payload = { userName: userName.trim() };

  try {
    const response = await fetchWithEncryption(apisUrls.LOGIN, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (response?.data?.redirectUrl) {
      return response.data.redirectUrl;
    } else {
      throw new Error("Invalid response from server.");
    }
  } catch (error) {
    throw new Error(error.message || "Login failed. Please try again.");
  }
};

export const checkADFSLogin = async (idToken, userName) => {
  const payload = {
    Idtoken: idToken,
    username: userName,
  };
  try {
    const response = await fetchWithEncryption(
      apisUrls.VALIDATE_ADFS_TOKEN(idToken, userName),
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
    return response;
  } catch (error) {
    console.error("Login Error:", error);
  }
};

export const checkCyberArkLogin = async (idToken, userName) => {
  const payload = {
    Idtoken: idToken,
    username: userName,
  };
  try {
    const response = await fetchWithEncryption(
      apisUrls.VALIDATE_CYBER_ARK_TOKEN(idToken, userName),
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
    return response;
  } catch (error) {
    console.error("Login Error:", error);
  }
};
