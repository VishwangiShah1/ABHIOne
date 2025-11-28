import { AgentCodeState } from "../../../../apollo/GlobalState";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import { apisUrls, method } from "../../../utils/constants";

export const createLeads = async (payload) => {
  try {
    console.log("Calling createLeads() API...");

    const response = await fetchWithEncryption(apisUrls.CREATE_LEAD, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    if (response?.data?.leadnumber) {
      console.log(
        "Lead created successfully with Lead Number:",
        response?.data?.leadnumber
      );
    } else {
      console.warn(
        "Lead created but no lead number returned in the response:",
        response
      );
    }
    console.log("Executed createLeads() API...");
  } catch (error) {
    console.error(
      "Error occurred while creating lead:",
      error.message || error
    );
    throw new Error("Failed to create lead. Please try again later.");
  }
};

export const getProductList = async (payload) => {
  try {
    console.log("Calling getProductList() API...");

    const response = await fetchWithEncryption(apisUrls.PRODUCT_LIST, {
      method: method.POST,
      body: JSON.stringify(payload),
    });

    console.log("Product List fetched successfully !!");
    return response?.data;
  } catch (error) {
    console.error(
      "Error occurred while fetching product list:",
      error.message || error
    );
    throw new Error("Failed to fetch product list. Please try again later.");
  }
};

export const getProposerOccupation = async () => {
  const payload = { agentCode: AgentCodeState() };
  try {
    console.log("Calling getProposerOccupation() API...");

    const response = await fetchWithEncryption(apisUrls.PROPOSER_OCCUPATION, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    console.log("Proposer Occupation fetched successfully !!");
    return response?.data;
  } catch (error) {
    console.error(
      "Error occurred while fetching proposer occupation details:",
      error.message || error
    );
    throw new Error(
      "Failed to fetch proposer occupation details. Please try again later."
    );
  }
};

export const getLeadByLeadNumber = async (leadNumber) => {
  const url = apisUrls.LEAD_BY_LEADNUMBER(leadNumber);

  try {
    console.log("Calling getLeadByLeadNumber() API...");

    const response = await fetchWithEncryption(url, {
      method: method.GET,
    });

    if (response?.data?.leadList) {
      console.log("Lead data fetched successfully !!");
      return response.data.leadList;
    } else {
      console.warn("No lead data returned:", response);
    }
    console.log("Executed getLeadByLeadNumber() API...");
  } catch (error) {
    console.error(
      "Error occurred while retrieving lead by lead number:",
      error.message || error
    );
    throw new Error("Failed to retrieve lead. Please try again later.");
  }
};

export const getNoteListByLeadNumber = async (leadNumber) => {
  const url = apisUrls.NOTELIST_BY_LEADNUMBER(leadNumber);

  try {
    console.log("Calling getNoteListByLeadNumber() API...", leadNumber);

    const response = await fetchWithEncryption(url, {
      method: method.POST,
      body: JSON.stringify(leadNumber),
    });

    if (response?.data) {
      console.log("Note data fetched successfully!");
      return response.data;
    } else {
      console.warn("No note data returned:", response);
      return []; // Return an empty array if no notes are found
    }
  } catch (error) {
    console.error(
      "Error occurred while retrieving notes by lead number:",
      error.message || error
    );
    throw new Error("Failed to retrieve notes. Please try again later.");
  }
};

export const addNotes = async (payload) => {
  try {
    console.log("Calling addNotes() API...");

    const response = await fetchWithEncryption(apisUrls.ADD_NOTES, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    console.log("Note added successfully!");
    return true;
  } catch (error) {
    console.error("Error occurred while adding note:", error.message || error);
    throw new Error("Failed to add note. Please try again later.");
  }
};

export const fetchactivitytype = async (payload) => {
  try {
    console.log("Calling fetchactivitytype() API...");

    const response = await fetchWithEncryption(apisUrls.FETCH_ACTIVITY_TYPE, {
      method: method.POST,
      body: JSON.stringify(payload),
    });
    console.log("Activity type fetched successfully!");
    return response?.data;
  } catch (error) {
    console.error(
      "Error occurred while feching activity type:",
      error.message || error
    );
    throw new Error("Failed to fetch activity type. Please try again later.");
  }
};
