import { useNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { Linking, View } from "react-native";
import Toast from "react-native-toast-message";
import BottomNavigation from "../../../src/components/BottomNavigation";
import AllQuotes from "../../../src/pages/AllQuotes";
import UserQuotesScreen from "../../../src/pages/AllQuotes/UserQuotes/UserQuotesScreen";
import CartSummary from "../../../src/pages/CartSummary/index";
import ComparePlansPage from "../../../src/pages/CreateLeads/ComparePlanPage";
import PlanFeatures from "../../../src/pages/CreateLeads/PlanFeatures";
import ProductDetails from "../../../src/pages/CreateLeads/ProductDetails/ProductDetails";
import EndorsementDocuments from "../../../src/pages/EndorshmentModule/EndorsementDocuments";
import EndorsementProduct from "../../../src/pages/EndorshmentModule/EndorsementProduct";
import EndorsementRequest from "../../../src/pages/EndorshmentModule/EndorsementRequest";
import ProposalJourney from "../../../src/pages/Form/ProposalJourney";
import MyLeads from "../../../src/pages/Leads/MyLeads";
import UpdateLeads from "../../../src/pages/Leads/UpdateLeads";
import PaymentDetails from "../../../src/pages/PaymentDetails/index";
import PolicyConfirmationPage from "../../../src/pages/PolicyConfirmationFlow/PolicyConfirmationPage/index";
import PolicySummaryPage from "../../../src/pages/PolicyConfirmationFlow/PolicySummaryPage/index";
import ProductsDetails from "../../../src/pages/ProductsDetails";
import CustomerProfile from "../../../src/pages/Profile";
import RaiseTicket from "../../../src/pages/RaiseTicket";
import UploadLead from "../../../src/pages/UploadLead";
import NotificationPage from "../../pages/AllNotificationsModule/NotificationMain/index";
import AllNotifications from "../../pages/AllNotificationsModule/ViewAllNotifications";
import Kyc from "../../pages/Form/Kyc";
import ProductList from "../../pages/ProductList";
import GetQuotes from "../../pages/Quotes/GetQuotes";
import QuoteProducts from "../../pages/Quotes/QuoteProducts";
// import Reports from "../../../src/pages/Reports";
import MyCalendar from "../../pages/CalendarEvents/CalenderModule/index";
import RaiseClaim from "../../pages/Claims/RaiseClaim";
import ViewClaims from "../../pages/Claims/ViewClaims";
import CustomerPolicyDetail from "../../pages/Customers/CustomerPolicyDetail";
import PaymentComponent from "../../pages/Form/PaymentComponent";
import KYCWebView from "../../pages/Form/YatraComponents/KYCWebView/index";
import Login from "../../pages/Login";
import AarambhWebViewScreen from "../../pages/RedirectingBSTabs/AarambhWebViewScreen";
import MISWebViewScreen from "../../pages/RedirectingBSTabs/MISWebViewScreen";
import MarketingHubMainPage from "../../pages/RedirectingBSTabs/MarketingHubMainPage";
import ABCLearningWVS from "../../pages/RedirectingBSTabs/MarketingHubMainPage/ABCLearning";
import ABHIDeepWVS from "../../pages/RedirectingBSTabs/MarketingHubMainPage/ABHIDeep";
import ApplicationTrackerWVS from "../../pages/RedirectingBSTabs/MarketingHubMainPage/ApplicationTracker";
import ContentHubPortalWVS from "../../pages/RedirectingBSTabs/MarketingHubMainPage/ContentHubPortal";
import CustomerTestimonialsWVS from "../../pages/RedirectingBSTabs/MarketingHubMainPage/CustomerTestimonials";
import KMSWVS from "../../pages/RedirectingBSTabs/MarketingHubMainPage/KMS";
import LearningAppWVS from "../../pages/RedirectingBSTabs/MarketingHubMainPage/LearningApp";
import SalesProWebViewScreen from "../../pages/RedirectingBSTabs/SalesProWebViewScreen/index";
import ServiceRequestWebViewScreen from "../../pages/RedirectingBSTabs/ServiceRequestWebViewScreen";
import toastConfig from "../../utils/toastConfiguration";
import RenewalDetails from "../../pages/RenewalDetails";
import ModifyWebviewModel from "../Modal/ModifyWebviewModel";
import RenewalPolicySummaryPage from "../../../src/pages/RenewalPolicyConfirmationFlow/RenewalPolicySummaryPage/index";
import RenewalPolciyConfirmationPage from "../../pages/RenewalPolicyConfirmationFlow/RenewalPolicyConfirmationPage";
import RenewalPaymentCompleted from "../../pages/RenewalPolicyConfirmationFlow/RenewalPaymentCompleted";
import RenewalPolicyPaymentSuccessPage from "../Renewal/RenewalPolicypaymentSuccessPage";
import { Portal } from "react-native-paper";
import DashboardSearch from "../../pages/Dashboard/DashboardSearch";
import BirthdayReminder from "../../pages/BirthdayReminder";
import MyClaims from "../../pages/Claims/MyClaims";
import Customers from "../../pages/Customers";
import ProposalsQuotesToggle from "../../pages/Proposals/ProposalsQuotesToggle";
import FaqPage from "../../pages/Dashboard/FAQs";
import SplashScreen from "../../pages/SplashScreen";
import AppEntry from "../../pages/AppEntry";
import QuickQuoteJourney from "../../pages/QuickQuotes/QuickQuoteJourney";
// import { Portal } from "react-native-portalize";

const Navigation = () => {
  const navigation = useNavigation();
  const Stack = createNativeStackNavigator();

  useEffect(() => {
    Linking.getInitialURL().then((url) => {
      if (url) {
        handleDeepLink(url);
      }
    });

    const linkingListener = Linking.addEventListener("url", ({ url }) => {
      handleDeepLink(url);
    });

    return () => {
      linkingListener.remove();
    };
  }, []);

  const handleDeepLink = async (url) => {
    // Alert.alert("deep link: ", path, queryParams);
    // console.log("innnnnnnnnnnnnnnnnnnn handle deep link");
    // await WebBrowser.dismissBrowser();
    try {
      const parsedUrl = new URL(url);

      const queryParams = {};
      parsedUrl.searchParams.forEach((value, key) => {
        queryParams[key] = value;
      });
      // console.log("Query Params:", queryParams);

      if (url.startsWith("abhi://")) {
        const pathAndParams = url.replace("abhi://", "");

        const path = pathAndParams.split("?")[0];
        // console.log("Path:", path);
        if (path === "kyc") {
          navigation.navigate("Kyc", {
            queryParams,
          });
        } else if (path === "payment") {
          navigation.navigate("Payment", {
            queryParams,
          });
        }
      }
    } catch (e) {
      console.error("Error parsing URL:", e);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F1F3F6" }}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="AppEntry"
          component={AppEntry}
          options={{ animation: "none" }}
        />
        <Stack.Screen
          name="SplashScreen"
          component={SplashScreen}
          options={{ animation: "fade" }}
        />
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ animation: "none" }}
        />
        <Stack.Screen name="Home" component={AllNotifications} />
        <Stack.Screen name="BottomTabs" component={BottomNavigation} />
        <Stack.Screen name="AllQuotes" component={AllQuotes} />
        <Stack.Screen name="GetQuotes" component={GetQuotes} />
        <Stack.Screen name="QuoteProducts" component={QuoteProducts} />
        <Stack.Screen name="ProductDetails" component={ProductDetails} />
        <Stack.Screen name="PlanFeatures" component={PlanFeatures} />
        <Stack.Screen name="ComparePlans" component={ComparePlansPage} />
        <Stack.Screen name="ProposalJourney" component={ProposalJourney} />
        <Stack.Screen name="QuickQuoteJourney" component={QuickQuoteJourney} />
        <Stack.Screen name="UserQuotesScreen" component={UserQuotesScreen} />
        <Stack.Screen
          name="PolicyConfirmationPage"
          component={PolicyConfirmationPage}
        />
        <Stack.Screen name="PolicySummaryPage" component={PolicySummaryPage} />
        <Stack.Screen name="CartSummary" component={CartSummary} />
        <Stack.Screen name="PaymentDetails" component={PaymentDetails} />
        <Stack.Screen name="CustomerProfile" component={CustomerProfile} />
        <Stack.Screen name="ProductsDetails" component={ProductsDetails} />
        <Stack.Screen name="NotificationPage" component={NotificationPage} />
        <Stack.Screen name="RaiseTicket" component={RaiseTicket} />
        <Stack.Screen name="UploadLead" component={UploadLead} />
        <Stack.Screen name="UpdateLeads" component={UpdateLeads} />
        <Stack.Screen name="MyLeads" component={MyLeads} />
        <Stack.Screen name="ClaimsScreen" component={MyClaims} />

        <Stack.Screen name="CustomersScreen" component={Customers} />

        <Stack.Screen
          name="PurposalsScreen"
          component={ProposalsQuotesToggle}
        />
        <Stack.Screen
          name="EndorsementRequest"
          component={EndorsementRequest}
        />
        <Stack.Screen
          name="EndorsementDocuments"
          component={EndorsementDocuments}
        />
        <Stack.Screen
          name="EndorsementProduct"
          component={EndorsementProduct}
        />
        <Stack.Screen name="ProductList" component={ProductList} />
        <Stack.Screen name="Kyc" component={Kyc} />
        <Stack.Screen name="Payment" component={PaymentComponent} />
        <Stack.Screen name="RaiseClaim" component={RaiseClaim} />
        <Stack.Screen name="ViewClaims" component={ViewClaims} />
        <Stack.Screen
          name="CustomerPolicyDetail"
          component={CustomerPolicyDetail}
        />
        <Stack.Screen name="RenewalDetails" component={RenewalDetails} />
        <Stack.Screen
          name="ModifyWebviewModel"
          component={ModifyWebviewModel}
        />
        <Stack.Screen name="Sales Pro" component={SalesProWebViewScreen} />
        <Stack.Screen name="MIS" component={MISWebViewScreen} />
        <Stack.Screen name="Aarambh" component={AarambhWebViewScreen} />
        <Stack.Screen
          name="Service Request"
          component={ServiceRequestWebViewScreen}
        />
        <Stack.Screen name="Marketing Hub" component={MarketingHubMainPage} />
        <Stack.Screen
          name="ContentHubPortalWVS"
          component={ContentHubPortalWVS}
        />
        <Stack.Screen name="LearningAppWVS" component={LearningAppWVS} />
        <Stack.Screen name="ABCLearningWVS" component={ABCLearningWVS} />
        <Stack.Screen name="ABHIDeepWVS" component={ABHIDeepWVS} />
        <Stack.Screen
          name="CustomerTestimonialsWVS"
          component={CustomerTestimonialsWVS}
        />
        <Stack.Screen
          name="ApplicationTrackerWVS"
          component={ApplicationTrackerWVS}
        />
        <Stack.Screen name="KMSWVS" component={KMSWVS} />
        <Stack.Screen name="KYCWebView" component={KYCWebView} />
        <Stack.Screen
          name="RenewalPolicySummaryPage"
          component={RenewalPolicySummaryPage}
        />
        <Stack.Screen
          name="RenewalPolicyConfirmationPage"
          component={RenewalPolciyConfirmationPage}
        />
        <Stack.Screen
          name="RenewalPaymentCompleted"
          component={RenewalPaymentCompleted}
        />
        <Stack.Screen
          name="RenewalPolicyPaymentSuccessPage"
          component={RenewalPolicyPaymentSuccessPage}
        />

        <Stack.Screen name="MyCalendar" component={MyCalendar} />
        <Stack.Screen name="DashBoardSearch" component={DashboardSearch} />
        <Stack.Screen name="BirthdayReminder" component={BirthdayReminder} />
        <Stack.Screen name="FaqPage" component={FaqPage} />
      </Stack.Navigator>
      {/* <Portal> */}
      <Portal>
        <Toast config={toastConfig} />
      </Portal>
      {/* </Portal> */}
    </View>
  );
};
export default Navigation;
