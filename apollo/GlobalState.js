import { makeVar } from "@apollo/client";

export const SessionIdState = makeVar("");
export const TokenState = makeVar("");
export const userVar = makeVar(null);
export const AgentCodeState = makeVar("");
export const filteredCartItemsVar = makeVar([]);

export const quotesFormDataVar = makeVar({
  agentCode: "",
  sumInsured: 500000,
  quoteData: {
    proposerPincode: "",
    proposerName: "",
    mobileNumber: "",
    proposerGender: "",
    typeOfBusiness: "NB",
    zoneValue: "",
    currentZone: "",
    upgradableZones: [],
    zone: "",
    isEmployee: false,
    sumInsured: 500000,
    numberOfInsuredMembers: null,
    familySize: "",
    memberPolicyType: "Family Floater",
    memberDobProposer: "",
    memberAgeProposer: null,
    isPortability: "No",
    isChronicCare: "N",
    insuredMembers: {},
    insuredMemberDetails: [],
  },
});
// export const loadingVar = makeVar(false);
export const KYCStatus = makeVar("false");
export const AgentCodeDataVar = makeVar({});
export const AgentPortabilityAndCategoryDetails = makeVar({});
export const LoginAgentCodeState = makeVar("");
export const modifiedInsuredMembersVar = makeVar([{}]);
export const coversOptionsVar = makeVar({});
export const removeCoversOptionsVar = makeVar([]);
export const OTPTimerVar = makeVar(0);
export const showDeclPdfVar = makeVar(false);
