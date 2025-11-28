// Determine the environment dynamically, fallback to 'dev' if not specified.
//export const env = "uat";
export const env = process.env.REACT_APP_ENV || "prod";

//import { REACT_APP_ENV } from '@env';


//export const env = REACT_APP_ENV || "prod";

const config = {
  dev: {
    baseUrl: "https://usp.monocept.ai/api",
    keyValue: "0123456789abcdef0123456789abcdef",
    ivValue: "0123456789abcdef",
  },
  uat: {
    baseUrl: "https://upuat.adityabirlahealth.com/api",
    keyValue: "0123456789abcdef0123456789abcdef",
    ivValue: "0123456789abcdef",
  },
  prod: {
    baseUrl: "https://abhioneapp.adityabirlahealth.com/api",
  },
};

// Select the current configuration based on the environment.
const currentConfig = config[env];
if (!currentConfig) {
  throw new Error(
    `Invalid environment: ${env}. Please check your configuration.`
  );
}

// Export selected configuration.
export const baseUrl = currentConfig.baseUrl;
export const keyValue = currentConfig.keyValue;
export const ivValue = currentConfig.ivValue;
export const xApiKey = currentConfig.xApiKey || "";


console.log("Base URL:", baseUrl);

// Define API URLs using the base URL.
export const apisUrls = {
  VALIDATE_OTP: `${baseUrl}/auth/validateotp`,
  AGENT_CONTACT_DETAILS: `${baseUrl}/auth/getcontactdetailsbyagentcode`,
  SEND_OTP: `${baseUrl}/auth/sendotp`,
  SAVE_UPDATE_FORM_DATA: `${baseUrl}/yatra/insertorupdateformdata`,
  NOTIFICATION_LIST: `${baseUrl}/quote/notificationlist`,
  UPDATE_NOTIFICATION: (id) => `${baseUrl}/quote/notificationbyid?id=${id}`,
  MARK_ALL_READ: `${baseUrl}/quote/readall`,
  ENDORSEMENT_LIST: `${baseUrl}/claims/endorsementdetails`,
  ENDORSEMENT_DOWNLOAD: `${baseUrl}/claims/endorsementdownload`,
  POLICY_NUMBER: `${baseUrl}/claims/getactivepolicynumbers`,
  POLICY_MEMBER: `${baseUrl}/claims/getpolicymembers`,
  POLICY_INFO_DETAILS: `${baseUrl}/claims/getpolicyinfodetails`,
  PROPOSAL_NUM: `${baseUrl}/yatra/getproposalnumber`,
  LEAD_LIST: `${baseUrl}/yatra/getLeadList`,
  LEAD_ASSIGNE: `${baseUrl}/yatra/LeadAssigne`,
  CREATE_LEAD: `${baseUrl}/yatra/createlead`,
  LEAD_BY_LEADNUMBER: (leadNumber) =>
    `${baseUrl}/yatra/leadbyleadnumber?leadNumber=${leadNumber}`,
  PRODUCT_LIST: `${baseUrl}/yatra/getproductlist`,
  PROPOSER_OCCUPATION: `${baseUrl}/yatra/getproposeroccupation`,
  PIN_CODE: `${baseUrl}/yatra/getpincodedetails`,
  UPLOAD_DOCUMENT: `${baseUrl}/yatra/uploaddocument`,
  INSERT_PROPOSER_DOCUMENT_ID: `${baseUrl}/yatra/insertproposerdocumentid`,
  JUSPAY_ORDER: `${baseUrl}/yatra/Payment/JuspayOrder`,
  SHARE_PAYMENT_LINK: `${baseUrl}/yatra/sharepaymentlink`,
  INSERT_FULL_QUOTE_JSON: `${baseUrl}/yatra/insertfullquotejson`,
  GET_FULL_QUOTE_VIA_OFFLINE_PAYMENT: `${baseUrl}/yatra/getfullquoteviaofflinepayment`,
  GET_HALF_QUOTE: `${baseUrl}/yatra/gethalfquote`,
  SEND_OTP_ENDORSEMENT: `${baseUrl}/claims/endorsementsendotp`,
  VALIDATE_OTP_ENDORSEMENT: `${baseUrl}/claims/endorsementvalidateotp`,
  CREATE_ENDORSEMENT: `${baseUrl}/claims/endorsementcreaterequest`,
  ENDORSEMENT_PRODUCT: `${baseUrl}/claims/getcasedetailsbycaseid`,
  FORMSEQUENCE: `${baseUrl}/yatra/getformsequence`,
  AGENT_PROFILE_DETAILS: `${baseUrl}/auth/GetAgentProfileDetails`,
  RESET_PASSWORD: `${baseUrl}/auth/resetpassword`,
  UPDATE_AGENT_LANGUAGE_PREFERENCE: `${baseUrl}/yatra/updateagentlanguagepreference`,
  GET_PERFORMANCE_DETAILS: `${baseUrl}/yatra/getPerformanceDetails`,
  GET_ESCALATION_MATRIX_DETAILS: `${baseUrl}/yatra/GetEscalationMatrixDetails`,
  GET_TOP_SELLING_PRODUCTS: `${baseUrl}/quote/getquotefortopsellingproducts`,
  GET_PINCODE_DETAILS: `${baseUrl}/yatra/getpincodedetails`,
  GETPRODUCT_DETAILS_SAND_FEATURES: `${baseUrl}/yatra/getproductdetailsandfeatures`,
  CREAT_BULK_LEAD: `${baseUrl}/yatra/createbulklead`,
  SHARE_KYC: `${baseUrl}/quote/sharekyclink`,
  GET_KYC_URL: `${baseUrl}/quote/getkycURL`,
  FORCED_KYC_UPDATE: `${baseUrl}/quote/forcedkycupdate`,
  GET_KYC_STATUS: `${baseUrl}/quote/getkycstatusviaproposalnum`,
  EXPORT_LEAD: `${baseUrl}/yatra/exportleadAll`,
  GET_REPORTING_USERS: `${baseUrl}/yatra/getmyreportingusers`,
  GET_QUOTE_FOR_SINGLE_PRODUCT: `${baseUrl}/quote/getquoteforsingleproduct`,
  DOCUMENTSEARCH: `${baseUrl}/renewal/DocumentSearch`,
  DOCUMENT_DOWNLOAD: `${baseUrl}/renewal/DocumentDownload`,
  GET_RENEWAL_PRODUCTLIST: `${baseUrl}/renewal/getrenewalProductslist`,
  INSERT_UPDATE_AGENT_CART_DETAILS: `${baseUrl}/quote/insertorupdateagentcartdetails`,
  GET_AGENT_CART_DETAILS: `${baseUrl}/quote/getagentcartdetails`,
  DELETE_AGENT_CART_ITEMS: `${baseUrl}/quote/deleteagentcartitems`,
  GET_CUSTOMER_POLICY_DETAILS_VIA_POLICY_NUM: `${baseUrl}/yatra/getcustomerpolicydetailsviapolicynum`,
  GET_CUSTOMER_POLICY_DETAILS_FROM_POLICY_DOCUMENT: `${baseUrl}/yatra/getcustomerpolicydetailsfrompolicydocument`,
  GET_NATURE_OF_DUTY: `${baseUrl}/yatra/getnatureofduty`,
  GET_OCCUPATION: `${baseUrl}/yatra/getoccupation`,
  GET_NOMINEE_RELATIONSHIP: `${baseUrl}/yatra/getnomineerelationship`,
  GET_PROPOSER_RELATIONSHIPS: `${baseUrl}/yatra/getproposerrelationships`,
  GET_FORM: `${baseUrl}/yatra/getform`,
  GET_KYC_DETAILS: `${baseUrl}/quote/getkycdetails`,
  GET_BANK_NAMES: `${baseUrl}/yatra/getbanknames`,
  GET_BANK_CITY_DETAILS: `${baseUrl}/yatra/getbankcitydetails`,
  GET_BANK_BRANCH_DETAILS: `${baseUrl}/yatra/getbankbranchdetails`,
  GET_PROPOSALS_LIST: `${baseUrl}/yatra/getproposallist`,
  GET_QUOTES_LIST: `${baseUrl}/quote/getcartlist`,
  GENERATE_PDF: `${baseUrl}/yatra/GeneratePDF`,
  SHARE_PROPOSAL: `${baseUrl}/yatra/shareproposal`,
  FILE_UPLOAD_OMNI_DOCS: `${baseUrl}/claims/endorsementfileuploadtoomnidocs`,
  //CLAIMS
  GET_CLAIM_LIST: `${baseUrl}/claims/getclaimlist`,
  CLAIM_DOWNLOAD: `${baseUrl}/claims/claimdownload`,
  GET_CLAIM_DETAILS: `${baseUrl}/claims/getclaimdetails`,
  GET_CLAIM_TRACKER: `${baseUrl}/claims/getclaimtracker`,
  GET_CLAIM_HISTORY: `${baseUrl}/claims/getclaimhistory`,
  GET_CLAIM_DOCUMENT: `${baseUrl}/claims/getclaimsdocument`,
  GET_CLAIM_STATUS: `${baseUrl}/claims/getclaimstatus`,
  SAVE_UPLOADFILE_DETAILS: `${baseUrl}/claims/saveuploadfiledetails`,
  UPDATE_CLAIM_DOCUMENT: `${baseUrl}/claims/updateclaimdocument`,
  DELETE_CLAIM_DOCUMENT: `${baseUrl}/claims/deleteclaimdocument`,
  SEND_DECLARATION_OTP: `${baseUrl}/yatra/declarationotp`,
  SEND_CIS_LINK: `${baseUrl}/yatra/sendcislink`,
  DECLARATION_VALIDATE_OTP: `${baseUrl}/yatra/declarationvalidateotp`,
  EMAIL_LINK: `${baseUrl}/yatra/emaillink`,
  VERIFY_LINK: `${baseUrl}/yatra/verifylink`,
  INSERT_PROPOSER_DOCUMENTS: `${baseUrl}/yatra/insertproposerdocuments`,
  PENNY_DROP_VERIFICATION_VIA_OCR: `${baseUrl}/yatra/pennydropverificationviaocr`,
  PENNY_DROP_VERIFICATION: `${baseUrl}/yatra/pennydropverification`,
  GET_BANK_DETAILS_VIA_IFSC: `${baseUrl}/yatra/getbankdetailsviaifsccode`,
  NOTELIST_BY_LEADNUMBER: (leadNumber) =>
    `${baseUrl}/yatra/notelist?leadNumber=${leadNumber}`,
  ADD_NOTES: `${baseUrl}/yatra/addnotes`,
  FETCH_ACTIVITY_TYPE: `${baseUrl}/yatra/fetchactivitytype`,
  DOWNLOAD_QUOTE: `${baseUrl}/yatra/downloadquote`,
  //Renewals
  RENEWAL_LIST: `${baseUrl}/renewal/getrenewallist`,
  RENEWAL_REDIRECTION: `${baseUrl}/renewal/cp-redirection`,
  RENEWAL_INFO: `${baseUrl}/renewal/renewalinfo`,
  PAYMENT_DETAILS_BYPOLICYNO: `${baseUrl}/yatra/getpaymentdetailsbypolicyno`,
  GET_PAYMENT_DETAILS: `${baseUrl}/yatra/getpaymentdetails`,
  SEARCH_DOCUMENTS: `${baseUrl}/yatra/searchdocument`,
  SEND_RENEWAL_SMS: `${baseUrl}/renewal/sendrenewalsms`,
  UPDATE_GHD_DETAILS: `${baseUrl}/renewal/updateghddetails`,
  SEND_RENEWAL_WHATSAPP_SMS: `${baseUrl}/renewal/sendrenewalwhatappsms`,
  SEND_RENEWAL_EMAIL: `${baseUrl}/renewal/sendrenewalnotice`,
  UPLOAD_AGENCY_PERFORMANCE: `${baseUrl}/yatra/UploadAgencyPerformance`,
  GET_STATE_NAME: `${baseUrl}/claims/getstatename`,
  GET_CITY_NAME: `${baseUrl}/claims/getcityname`,
  GET_HOSPITAL_DETAILS: `${baseUrl}/claims/FetchHospitalDetails`,
  GET_MEMBER_COVERS: `${baseUrl}/claims/GetMemberCovers`,
  SAVE_CLAIM: `${baseUrl}/claims/saveclaim`,
  GET_CUSTOMER_LIST: `${baseUrl}/yatra/getCustomerList`,
  QUOTE_RELATIONSHIP_VIA_POLICYTYPE: `${baseUrl}/quote/getquoterelationsviapolicytype`,
  FEEDBACK: `${baseUrl}/yatra/feedback`,
  GET_POLICY_BASIC_DETAILS: `${baseUrl}/yatra/GetPolicyBasicDetails`,
  CUSTOMER_MEMBER: `${baseUrl}/yatra/customermember`,
  GET_CUSTOMERS_CLAIM_DETAILS: `${baseUrl}/yatra/getclaimdetails`,
  CUSTOMER_SERVICE: `${baseUrl}/yatra/customerservice`,
  SHARE_POLICY_KIT: `${baseUrl}/yatra/sharepolicykit`,
  DOWNNLOAD_POLICY_KIT: `${baseUrl}/yatra/download`,
  SAVE_ACTION_AUDIT_DATA: `${baseUrl}/renewal/SaveActionAuditData`,
  GET_PAYMENT_DETAILS_BY_PROPOSAL_NO: `${baseUrl}/yatra/getpaymentdetailsbyproposalno`,
  LOGIN: `${baseUrl}/auth/login`,
  VALIDATE_ADFS_TOKEN: (Idtoken, userName) =>
    `${baseUrl}/auth/validateadfstoken?Idtoken=${Idtoken}&username=${userName}`,
  VALIDATE_CYBER_ARK_TOKEN: (Idtoken, userName) =>
    `${baseUrl}/auth/validatecyberarktoken?Idtoken=${Idtoken}&username=${userName}`,
  GET_PINCODE_AND_SI_DETAILS: `${baseUrl}/yatra/getpincodeandSIdetails`,
  GET_HALF_QUOTE_RENEWAL: `${baseUrl}/renewal/generatehalfqoute`,
  RENEWAL_OFFLINE_PAYMENT: `${baseUrl}/yatra/offlinePayment`,
  GET_EVENT_LEAD_LIST: `${baseUrl}/yatra/eventlead`,
  GET_EVENT_PROPOSAL_LIST: `${baseUrl}/yatra/eventproposal`,
  INSERT_EVENT: `${baseUrl}/yatra/insertevent`,
  GET_EVENT_LIST: `${baseUrl}/yatra/eventlist`,
  GET_WIDGET_DATA: `${baseUrl}/quote/GetWidgetData`,
  GET_SEARCH_POLICY_CLAIM: `${baseUrl}/quote/SearchLeadPolicyClaim`,
  GET_DASHBOARD_TOP_SELLING_PRODUCT: `${baseUrl}/quote/GetTopSellingProduct`,
  GET_DUE_RENEWALS: `${baseUrl}/quote/GetDueRenewals`,
  GET_PERSISTENCY_PERCENTAGE: `${baseUrl}/quote/GetPersistencyPercentage`,
  GET_AGENT_CATEGORY_DETAILS: `${baseUrl}/auth/getagentportabilityandcategorydetails`,
  UPDATE_PEP: `${baseUrl}/renewal/updatepepstatus`,
  GET_SUM_INSURED_LIST: `${baseUrl}/yatra/getactivesecuresidetails`,
  GET_PRODUCT_FEATURES_FORM_DATA: `${baseUrl}/yatra/getproductfeaturesformdataforgetquote`,
  GET_CUSTOMERS_BIRTHDAYS: `${baseUrl}/yatra/getcustomersbirthdays`,
  SEND_BIRTHDAY_WISHES: `${baseUrl}/yatra/sendwishes`,
  SEND_BIRTHDAY_WISHES_ALL: `${baseUrl}/yatra/sendwishesall`,
  VERIFYPAN: `${baseUrl}/quote/verifypan`,
  GET_QUOTES_SI: `${baseUrl}/quote/getquotesuminsured`,
  GET_PARENTCODE_VIA_AGENTID: `${baseUrl}/yatra/getflsagents`,
  CHECK_PAYMENT_STATUS: `${baseUrl}/yatra/checkpaymentstatus`,
  LOGOUT_API: `${baseUrl}/auth/logout`,
  GET_QUOTE_FORM_SEQUENCE: `${baseUrl}/yatra/getquoteformsequence`,
  GET_QUOTE_FORM: `${baseUrl}/yatra/getquoteform`,
};

// Define HTTP methods for easy reference.
export const method = {
  GET: "GET",
  POST: "POST",
};
