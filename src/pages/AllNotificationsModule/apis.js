import { AgentCodeState } from "../../../apollo/GlobalState";
import fetchWithEncryption from "../../services/fetchWithEncryption";
import { apisUrls, method } from "../../utils/constants";

export const fetchNotificationList = async () => {
  try {
    const response = await fetchWithEncryption(
      `${apisUrls.NOTIFICATION_LIST}?agentCode=${AgentCodeState()}`,
      {
        method: method.POST,
      }
    );

    const parsedResponse =
      typeof response === "string" ? JSON.parse(response) : response;

    if (parsedResponse?.data) {
      //   console.log("Notification List:", parsedResponse.data);
      return parsedResponse.data;
    } else {
      console.error(
        "Error fetching notifications:",
        parsedResponse?.message || "Unexpected response structure"
      );
    }
  } catch (error) {
    console.error("Error fetching notifications:", error.message);
  }
};

export async function markAllNotificationsAsRead() {
  try {
    const response = await fetchWithEncryption(
      `${apisUrls.MARK_ALL_READ}?agentCode=${AgentCodeState()}`,
      {
        method: method.POST,
      }
    );

    const parsedResponse =
      typeof response === "string" ? JSON.parse(response) : response;

    if (parsedResponse) {
      //   console.log("All notifications marked as read", parsedResponse);
      return parsedResponse;
    } else {
      console.error(
        "Error marking notifications as read:",
        parsedResponse?.message || "Unexpected response structure"
      );
    }
  } catch (error) {
    console.error("API Error:", error.message);
  }
}
