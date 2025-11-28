import fetchWithEncryption from "../../../services/fetchWithEncryption";
import { apisUrls, method } from "../../constants";

export const fetchProposalNum = async () => {
  try {
    const response = await fetchWithEncryption(apisUrls.PROPOSAL_NUM, {
      method: method.GET,
    });
    console.log(
      "Response from fetchProposalNum",
      response?.data?.proposalNumber
    );
    return response?.data?.proposalNumber;
  } catch (error) {
    console.error("Error in fetchProposalNum:", error);
    throw new Error("API doesn't give Proposer Num!!");
  }
};

export const getPincodeDetails = async (pincode) => {
  const bodyData = {
    pinCode: pincode,
  };

  try {
    // console.log("Sending Pincode Details API Request with Payload:", pincode);

    const response = await fetchWithEncryption(apisUrls.PIN_CODE, {
      method: method.POST,
      body: JSON.stringify(bodyData),
    });

    // console.log("Pincode details retrieved successfully:", response?.data);
    return response?.data;
  } catch (error) {
    throw error;
  }
};

export const getPincodeAndSIDetails = async (payload) => {
  try {
    const response = await fetchWithEncryption(
      apisUrls.GET_PINCODE_AND_SI_DETAILS,
      {
        method: method.POST,
        body: JSON.stringify(payload),
      }
    );

    return response?.data;
  } catch (error) {
    console.error(
      "Error occurred while fetching pincode and SI details:",
      error.message || error
    );
    throw new Error(error?.message);
  }
};

export const getKycDetailsApi = async (payload) => {
  try {
    const response = await fetchWithEncryption(apisUrls.GET_KYC_DETAILS, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    // console.log("response: ", response?.data);
    return response;
  } catch (error) {
    console.error(
      "Error occurred while fetching GET_KYC_DETAILS:",
      error.message || error
    );
    throw new Error("Failed to fetch Kyc Details: ", error.message);
  }
};

export const getNatureOfDuty = async () => {
  try {
    const response = await fetchWithEncryption(apisUrls.GET_NATURE_OF_DUTY, {
      method: method.GET,
    });

    return response?.data;
  } catch (error) {
    console.error(
      "Error occurred while fetching GET_NATURE_OF_DUTY:",
      error.message || error
    );
    throw new Error(
      "Failed to fetch GET_NATURE_OF_DUTY. Please try again later.",
      error.message
    );
  }
};

export const getSumInsuredList = async (payload) => {
  try {
    const response = await fetchWithEncryption(apisUrls.GET_SUM_INSURED_LIST, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    return response;
  } catch (error) {
    console.error("Error in getSumInsuredList", error?.message);
    throw new Error(error?.message);
  }
};

// export const makeApiRequest = async ({
//   url,
//   method = "GET",
//   payload = null,
//   onSuccess = (response) => console.log("Request successful:", response),
//   onError = (error) => console.error("Request failed:", error),
// }) => {
//   try {
//     console.log(
//       `Sending API Request to ${url} with Method: ${method}`,
//       payload
//     );

//     const options = {
//       method,
//       headers: { "Content-Type": "application/json" },
//       ...(payload && { body: JSON.stringify(payload) }),
//     };

//     const response = await fetchWithEncryption(url, options);

//     if (response?.data) {
//       onSuccess(response);
//     } else {
//       console.warn(
//         "API Request succeeded but no valid data returned:",
//         response
//       );
//     }
//   } catch (error) {
//     console.error("Error occurred during API request:", error.message || error);
//     onError(error);
//     throw new Error("API request failed. Please try again later.");
//   }
// };
