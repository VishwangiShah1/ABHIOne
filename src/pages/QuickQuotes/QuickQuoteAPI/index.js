// GET_QUOTE_FORM_SEQUENCE
// GET_QUOTE_FORM

import fetchWithEncryption from "../../../services/fetchWithEncryption";
import { apisUrls } from "../../../utils/constants";

export const fetchQuoteFormSequence = async (payload) => {
  console.log("Fetching Quote Form Sequence with payload:", payload);
  try {
    const response = await fetchWithEncryption(
      apisUrls.GET_QUOTE_FORM_SEQUENCE,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
    return response?.data;
  } catch (error) {
    console.error(
      "Error in fetchQuoteFormSequence API call:",
      error.message || error
    );
  }
};

export const fetchQuoteForm = async (payload) => {
  console.log("Fetching Quote Form with payload--------->>>>>:", payload);
  try {
    const response = await fetchWithEncryption(apisUrls.GET_QUOTE_FORM, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response?.data;
  } catch (error) {
    console.error("Error in fetchQuoteForm API call:", error.message || error);
  }
};

// GET_PROPOSER_RELATIONSHIPS
