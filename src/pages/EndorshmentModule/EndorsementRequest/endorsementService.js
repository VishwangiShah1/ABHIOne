import Toast from "react-native-toast-message";
import { AgentCodeState } from "../../../../apollo/GlobalState";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import { apisUrls, method } from "../../../utils/constants";
import { verticalScale } from "../../../res/scaling-utils";

export const fetchPolicyNumbers = async (agentCode) => {
  try {
    const bodyData = { agentCode };
    let response = await fetchWithEncryption(apisUrls.POLICY_NUMBER, {
      method: method.POST,
      body: JSON.stringify(bodyData),
    });

    response = typeof response === "string" ? JSON.parse(response) : response;
    if (response && response.data?.getPolicyDetails) {
      return response.data.getPolicyDetails.map((policy) => ({
        value: policy.policyNumber,
        name: policy.policyNumber,
      }));
    } else {
      console.error(
        "Error fetching policy numbers:",
        response?.message || "Unexpected response structure",
        response
      );
      return [];
    }
  } catch (error) {
    console.error("API Error:", error.message);
    return [];
  }
};

export const fetchPolicyMembers = async (policyNumber) => {
  try {
    const bodyData = {
      policyNumber: policyNumber,
      agentCode: AgentCodeState(),
    };
    let response = await fetchWithEncryption(apisUrls.POLICY_MEMBER, {
      method: method.POST,
      body: JSON.stringify(bodyData),
    });
    console.log("payloads", bodyData);
    response = typeof response === "string" ? JSON.parse(response) : response;

    if (response && response.data?.policyMembersList) {
      return response.data.policyMembersList.map((member) => ({
        memberId: member.memberId,
        memberName: member.memberName,
        relationWithProposer: member.relationWithProposer,
      }));
    } else {
      console.error(
        "Error fetching policy members:",
        response?.message || "Unexpected response structure",
        response
      );
      return [];
    }
  } catch (error) {
    // console.error("API Error:", error.message);
    Toast.show({
      type: "error",
      position: "bottom",
      text1: error.message,
      visibilityTime: 3000,
      bottomOffset: verticalScale(100),
      swipeable: false,
    });
    return [];
  }
};

export const fetchPolicyDetails = async (policyNumber, memberId) => {
  try {
    const bodyData = { policyNumber, MemberId: memberId };
    let response = await fetchWithEncryption(apisUrls.POLICY_INFO_DETAILS, {
      method: method.POST,
      body: JSON.stringify(bodyData),
    });
    response = typeof response === "string" ? JSON.parse(response) : response;
    const policyData = response;

    if (!policyData || policyData.length === 0) {
      return "No policy data available";
    }
    return policyData;
  } catch (error) {
    console.error("Error fetching current details:", error.message);
    return "No policy data available";
  }
};
