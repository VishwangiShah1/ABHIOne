import AsyncStorage from "@react-native-async-storage/async-storage";
import { AgentCodeState } from "../../../apollo/GlobalState";
import fetchWithEncryption from "../../services/fetchWithEncryption";
import { apisUrls, method } from "../../utils/constants";
import AesEncryptionService from "../../services/AesEncryptionService";

export const getClaimsList = async (claimDataPayload) => {
  const payload = {
    agentCode: AgentCodeState(),
    endDate: claimDataPayload?.endDate,
    filterType: claimDataPayload?.filterType,
    memberId: claimDataPayload?.memberId,
    memberName: claimDataPayload?.memberName,
    mobileNumber: claimDataPayload?.mobileNumber,
    pageNumber: claimDataPayload?.pageNumber,
    pageSize: claimDataPayload?.pageSize,
    policyNumber: claimDataPayload?.policyNumber,
    productVarientName: claimDataPayload?.productVarientName,
    requestId: claimDataPayload?.requestId,
    claimType: claimDataPayload?.requestType,
    startDate: claimDataPayload?.startDate,
  };

  // console.log("payload for claimList-->", payload);

  try {
    const response = await fetchWithEncryption(apisUrls.GET_CLAIM_LIST, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response?.data || [];
  } catch (error) {
    console.error("Error in getClaimsList():", error.message);
    return [];
  } finally {
    console.log("getClaimsList() API call executed!!");
  }
};

export const getClaimDetails = async (payload) => {
  try {
    const response = await fetchWithEncryption(apisUrls.GET_CLAIM_DETAILS, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (response?.data) {
      return response?.data || [];
    } else {
      console.log("Unexpeceted Response Structure");
    }
  } catch (error) {
    console.log("Error Fetching Data:", error.message);
  }
};
export const getClaimTracker = async (payload) => {
  try {
    const response = await fetchWithEncryption(apisUrls.GET_CLAIM_TRACKER, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (response?.data) {
      return response?.data || [];
    } else {
      console.log("Unexpeceted Response Structure");
    }
  } catch (error) {
    console.log("Error Fetching Data:", error.message);
  }
};
export const getClaimStatus = async (payload) => {
  try {
    const response = await fetchWithEncryption(apisUrls.GET_CLAIM_STATUS, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (response?.data) {
      return response?.data || [];
    } else {
      console.log("Unexpeceted Response Structure");
    }
  } catch (error) {
    console.log("Error Fetching Data:", error.message);
  }
};

export const getClaimHistory = async (payload) => {
  try {
    const url = `${
      apisUrls.GET_CLAIM_HISTORY
    }?policynumber=${encodeURIComponent(payload.policyNumber)}`;
    const response = await fetchWithEncryption(url, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (response?.data) {
      return response?.data || [];
    } else {
      console.error("Unexpected Response Structure");
      return [];
    }
  } catch (error) {
    console.error("Error Fetching Data:", error.message);
    return [];
  }
};

export const getClaimDocument = async (payload) => {
  try {
    const response = await fetchWithEncryption(apisUrls.GET_CLAIM_DOCUMENT, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (response?.data) {
      return response?.data || [];
    } else {
      console.log("Unexpeceted Response Structure");
    }
  } catch (error) {
    console.log("Error Fetching Data:", error.message);
  }
};

export const saveUploadFileDetails = async (payload) => {
  try {
    const token = await AsyncStorage.getItem("token");

    // Make the API request
    const response = await fetch(apisUrls.SAVE_UPLOADFILE_DETAILS, {
      method: "POST",
      body: payload,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(
        `Server responded with a status: ${response.status} (${response.statusText})`
      );
    }

    const responseData = await response.json();
    const decriptedData = AesEncryptionService.decrypt(responseData?.data);
    // console.log("API Response Data:", decriptedData);
    return decriptedData;
  } catch (error) {
    console.error("Error Fetching Data:", error.message);
    throw error;
  }
};

export const deleteClaimDocument = async (payload) => {
  try {
    const response = await fetchWithEncryption(apisUrls.DELETE_CLAIM_DOCUMENT, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (response?.data) {
      return response?.data || [];
    } else {
      console.log("Unexpeceted Response Structure");
    }
  } catch (error) {
    console.log("Error Fetching Data:", error.message);
  }
};

export const UpddateClaimDocument = async (payload) => {
  try {
    const response = await fetchWithEncryption(apisUrls.UPDATE_CLAIM_DOCUMENT, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (response) {
      return response;
    } else {
      console.log("Unexpeceted Response Structure");
    }
  } catch (error) {
    console.log("Error Fetching UpddateClaimDocument data:", error.message);
  }
};

export const getStateName = async () => {
  const payload = { agentId: 0, agentCode: AgentCodeState() };
  try {
    const response = await fetchWithEncryption(apisUrls.GET_STATE_NAME, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response?.data?.response || [];
  } catch (error) {
    console.log("Error Fetching Data:", error.message);
  }
};

export const getCityName = async (stateID) => {
  const payload = { agentId: 0, agentCode: AgentCodeState(), stateID: stateID };
  try {
    const response = await fetchWithEncryption(apisUrls.GET_CITY_NAME, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response?.data?.cityList ? response?.data?.cityList : [];
  } catch (error) {
    console.log("Error Fetching Data:", error.message);
  }
};

export const fetchHospitalDetails = async (cityName, stateName) => {
  const payload = { city: cityName, state: stateName };
  try {
    const response = await fetchWithEncryption(apisUrls.GET_HOSPITAL_DETAILS, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response?.data?.partyLists || [];
  } catch (error) {
    console.log("Error Fetching Data:", error.message);
  }
};

export const getMemberCovers = async (memberId, policyNumber) => {
  const payload = {
    memberId: memberId,
    policyNumber: policyNumber,
    familyID: "",
    agentCode: AgentCodeState(),
  };
  try {
    console.log("Calling getMemberCovers() API ");
    const response = await fetchWithEncryption(apisUrls.GET_MEMBER_COVERS, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response?.data?.coverDetails || [];
  } catch (error) {
    console.log("Error Fetching Cover Name Data:", error.message);
  } finally {
    console.log("getMemberCovers() API executed...");
  }
};

export const saveClaim = async (raiseClaimPayload) => {
  const currentDate = new Date();
  const month = currentDate.getMonth() + 1;
  const day = currentDate.getDate();
  const year = currentDate.getFullYear();
  const formattedDate = `${month < 10 ? "0" + month : month}/${
    day < 10 ? "0" + day : day
  }/${year}`;

  const payload = {
    //Currently handled for Cashless
    admissionDate: raiseClaimPayload?.admissionDate
      ? raiseClaimPayload?.admissionDate
      : formattedDate,
    admissionTime: raiseClaimPayload?.admissionTime
      ? raiseClaimPayload?.admissionTime
      : "6:00",
    AgentCode: AgentCodeState(),
    ailmentDescription: raiseClaimPayload?.ailmentDescription,
    billsArray:
      raiseClaimPayload?.billsArray?.length === 0
        ? [
            {
              billAmount: "",
              billDate: "",
              billNo: "",
            },
          ]
        : raiseClaimPayload?.billsArray,
    city: raiseClaimPayload?.city?.toString()
      ? raiseClaimPayload?.city?.toString()
      : "",
    claimedAmount: (raiseClaimPayload?.claimedAmount).toString(),
    claimStatus: "",
    claimType: raiseClaimPayload?.claimType,
    coverCode: raiseClaimPayload?.coverCode ?? "",
    coverName: raiseClaimPayload?.coverName,
    customHospitalName: "",
    dischargeDate: raiseClaimPayload?.dischargeDate
      ? raiseClaimPayload?.dischargeDate
      : formattedDate,
    dischargeTime: raiseClaimPayload?.dischargeTime
      ? raiseClaimPayload?.dischargeTime
      : "7:00",
    documentName: "",
    documentsArray:
      raiseClaimPayload?.claimType === "Cashless"
        ? []
        : [
            {
              documentId: raiseClaimPayload?.documentsArray[0]?.documentId,
              documentName: raiseClaimPayload?.documentsArray[0]?.documentName,
              labelName: "any govt/KYC ID",
              status: raiseClaimPayload?.documentsArray[0]?.status,
            },
            {
              documentId: raiseClaimPayload?.documentsArray[1]?.documentId,
              documentName: raiseClaimPayload?.documentsArray[1]?.documentName,
              labelName: "hospital bill invoice",
              status: raiseClaimPayload?.documentsArray[1]?.status,
            },
            {
              documentId: raiseClaimPayload?.documentsArray[2]?.documentId,
              documentName: raiseClaimPayload?.documentsArray[2]?.documentName,
              labelName: "investigation report",
              status: raiseClaimPayload?.documentsArray[2]?.status,
            },
            {
              documentId: raiseClaimPayload?.documentsArray[3]?.documentId,
              documentName: raiseClaimPayload?.documentsArray[3]?.documentName,
              labelName: "doctor’s Prescription",
              status: raiseClaimPayload?.documentsArray[3]?.status,
            },
            {
              documentId: raiseClaimPayload?.documentsArray[4]?.documentId,
              documentName: raiseClaimPayload?.documentsArray[4]?.documentName,
              labelName: "NEFT/ Cancelled cheque/ Passbook",
              status: raiseClaimPayload?.documentsArray[4]?.status,
            },
            {
              documentId: raiseClaimPayload?.documentsArray[5]?.documentId,
              documentName: raiseClaimPayload?.documentsArray[5]?.documentName,
              labelName: "hospital discharge form",
              status: raiseClaimPayload?.documentsArray[5]?.status,
            },
            {
              documentId: raiseClaimPayload?.documentsArray[6]?.documentId,
              documentName: raiseClaimPayload?.documentsArray[6]?.documentName,
              labelName: "consultation form",
              status: raiseClaimPayload?.documentsArray[6]?.status,
            },
            {
              documentId: raiseClaimPayload?.documentsArray[7]?.documentId,
              documentName: raiseClaimPayload?.documentsArray[7]?.documentName,
              labelName: "claim form",
              status: raiseClaimPayload?.documentsArray[7]?.status,
            },
          ],
    fullName: "",
    hospitalAddress: raiseClaimPayload?.hospitalAddress
      ? raiseClaimPayload?.hospitalAddress
      : "",
    hospitalCode: raiseClaimPayload?.hospitalCode ?? "",
    hospitalName: raiseClaimPayload?.hospitalName
      ? raiseClaimPayload?.hospitalCode === "others"
        ? raiseClaimPayload?.otherHospitalName
        : raiseClaimPayload?.hospitalName
      : "",
    id: AgentCodeState(),
    isFileUploadRequired:
      raiseClaimPayload?.claimType === "Cashless" ? false : true,
    labelName: "",
    memberId: raiseClaimPayload?.memberId,
    memberName: raiseClaimPayload?.memberName,
    memberRelation: "",
    notes: raiseClaimPayload?.notes,
    policyNumber: raiseClaimPayload?.policyNumber,
    productName: "",
    proposalNumber: "",
    proposerName: "",
    raisedBy: "",
    raisedDate: "",
    reasonForCoPay: "",
    requestType: "",
    state: raiseClaimPayload?.state?.toString()
      ? raiseClaimPayload?.state?.toString()
      : "",
    status: "",
  };
  try {
    // console.log("Formdata payload", payload);
    const response = await fetchWithEncryption(apisUrls.SAVE_CLAIM, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response?.data || [];
  } catch (error) {
    console.error("Error Fetching Data:", error.message);
  }
};

export const exportLead = async (claimDataPayload) => {
  console.log("payloadData", claimDataPayload);
  const payload = {
    agentCode: AgentCodeState(),
    endDate: claimDataPayload?.endDate,
    filterType: claimDataPayload?.filterType,
    memberId: claimDataPayload?.memberId,
    memberName: claimDataPayload?.memberName,
    mobileNumber: claimDataPayload?.mobileNumber,
    pageNumber: claimDataPayload?.pageNumber,
    pageSize: claimDataPayload?.pageSize,
    policyNumber: claimDataPayload?.policyNumber,
    productVarientName: claimDataPayload?.productVarientName,
    requestId: claimDataPayload?.requestId,
    claimType: claimDataPayload?.requestType,
    startDate: claimDataPayload?.startDate,
  };
  try {
    const response = await fetchWithEncryption(apisUrls.CLAIM_DOWNLOAD, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    if (response) {
      return response;
    } else {
      console.log("Unexpected response structure");
      return null;
    }
  } catch (error) {
    console.log("Error Fetching data:", error.message);
    throw error;
  }
};
