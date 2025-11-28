import { AgentCodeState } from "../../../../apollo/GlobalState";
import fetchWithEncryption from "../../../services/fetchWithEncryption";
import { apisUrls } from "../../../utils/constants";
import Toast from "react-native-toast-message";

export const getEventLeadList = async () => {
  const payload = {
    agentCode: AgentCodeState(),
  };

  try {
    console.log("Calling getEventLeadList() API....");
    const response = await fetchWithEncryption(apisUrls.GET_EVENT_LEAD_LIST, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response?.data || [];
  } catch (error) {
    console.error("Error in getEventLeadList():", error.message);
    return [];
  } finally {
    console.log("getEventLeadList() API call executed!!");
  }
};

export const getEventProposalList = async () => {
  const payload = {
    agentCode: AgentCodeState(),
  };

  try {
    console.log("Calling getEventProposalList() API....");
    const response = await fetchWithEncryption(
      apisUrls.GET_EVENT_PROPOSAL_LIST,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
    return response?.data || [];
  } catch (error) {
    console.error("Error in getEventProposalList():", error.message);
    return [];
  } finally {
    console.log("getEventProposalList() API call executed!!");
  }
};

export const insertEvent = async (eventData) => {
  const payload = {
    agentCode: AgentCodeState(),
    id: 0,
    eventType: eventData.eventType,
    eventNumber: eventData.eventNumber,
    customerName: eventData.customerName,
    mobileNumber: eventData.mobileNumber,
    activityTitle: eventData.activityTitle,
    activityType: eventData.activityType,
    startDate: eventData.startDate,
    endDate: eventData.endDate,
    startTime: eventData.startTime + ":00",
    endTime: eventData.endTime + ":00",
    note: eventData.note,
    eventSchedule: eventData.eventSchedule,
  };

  try {
    console.log("Calling insertEvent() API....", payload);
    const response = await fetchWithEncryption(apisUrls.INSERT_EVENT, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response || [];
  } catch (error) {
    console.error("Error in insertEvent():", error.message);
    return [];
  } finally {
    console.log("insertEvent() API call executed!!");
  }
};

export const getEventListApi = async () => {
  const payload = {
    agentCode: AgentCodeState(),
    startDate: null,
    endDate: null,
    eventType: "",
    eventNumber: "",
    customerName: "",
    mobileNumber: "",
    pageNumber: 1,
    pageSize: 10,
  };

  try {
    console.log("Calling getEventListApi() API....");
    const response = await fetchWithEncryption(apisUrls.GET_EVENT_LIST, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response?.data || [];
  } catch (error) {
    console.error("Error in getEventListApi():", error.message);
    Toast.show({
      position: "bottom",
      type: "error",
      text1: "Events don't exist for this Login ID",
      text2: "No Events Found",
      visibilityTime: 3000,
      bottomOffset: 120,
      swipeable: false,
    });
    return [];
  } finally {
    console.log("getEventListApi() API call executed!!");
  }
};
