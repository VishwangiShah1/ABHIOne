// src/constants/endorsementFields.js
const endorsementFields = {
  "Aadhaar Card Update": [
    {
      key: "aadhaarNumber",
      placeholder: "Aadhaar Card Number",
      keyboardType: "numeric",
      maxLength: 12,
    },
  ],
  "Pancard Update": [
    {
      key: "pancardNumber",
      placeholder: "Pancard Number",
      keyboardType: "default",
      maxLength: 10,
    },
  ],
  "Change my Primary Registered Number": [
    {
      key: "primaryNumber",
      placeholder: "Primary Number",
      keyboardType: "phone-pad",
      maxLength: 10,
    },
  ],
  "Change my Alternate number": [
    {
      key: "alternateNumber",
      placeholder: "Alternate number",
      keyboardType: "phone-pad",
      maxLength: 10,
    },
  ],
  "Change in my Email ID": [
    {
      key: "emailId",
      placeholder: "Email ID",
      keyboardType: "email-address",
      maxLength: 50,
    },
  ],
  "Change my Alternate Email ID": [
    {
      key: "alternateEmailId",
      placeholder: "Alternate Email ID",
      keyboardType: "email-address",
      maxLength: 50,
    },
  ],
  "Change my Primary Registered Number- Member": [
    {
      key: "primaryRegisteredNumber",
      placeholder: "Primary Registered Number",
      keyboardType: "phone-pad",
      maxLength: 10,
    },
  ],
  "Change my Alternate number- member": [
    {
      key: "alternateNumberMember",
      placeholder: "Alternate number",
      keyboardType: "phone-pad",
      maxLength: 10,
    },
  ],
  "Change in my Email ID- member": [
    {
      key: "emailIdMember",
      placeholder: "Email ID",
      keyboardType: "email-address",
      maxLength: 50,
    },
  ],
  "Change my Alternate Email ID- member": [
    {
      key: "alternateEmailIdMember",
      placeholder: "Alternate Email Id",
      keyboardType: "email-address",
      maxLength: 50,
    },
  ],
  "Change in International Contact Number": [
    {
      key: "contactNumberInternation",
      placeholder: "Contact Number",
      keyboardType: "phone-pad",
      maxLength: 15,
    },
  ],
  "Change of Nominee": [
    {
      key: "nomineeName",
      placeholder: "Nominee Name",
      keyboardType: "default",
      maxLength: 50,
    },
    {
      key: "nomineeRelationship",
      placeholder: "Nominee Relationship",
      keyboardType: "default",
      maxLength: 30,
    },
    {
      key: "nomineeContact",
      placeholder: "Nominee Contact",
      keyboardType: "phone-pad",
      maxLength: 10,
    },
  ],
  "Change in Internation Address": [
    {
      key: "address1",
      placeholder: "Address 1",
      keyboardType: "default",
      maxLength: 100,
    },
    {
      key: "address2",
      placeholder: "Address 2",
      keyboardType: "default",
      maxLength: 100,
    },
    {
      key: "pincode",
      placeholder: "Pincode",
      keyboardType: "numeric",
      maxLength: 6,
    },
  ],
  default: [
    {
      key: "details",
      placeholder: "Enter details based on endorsement type",
      keyboardType: "default",
      maxLength: 200,
    },
  ],
};

export default endorsementFields;
