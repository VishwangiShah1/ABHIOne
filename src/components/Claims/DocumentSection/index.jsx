import { View, Text } from "react-native";
import React from "react";
import { styles } from "./styles";
import KYC_ID_ICON from "../../../assets/Claims/icon_ud_kycid.svg";
import HOSPITAL_INVOICE_ICON from "../../../assets/Claims/icon_ud_hospital_bill.svg";
import INVESTIGATION_REPORT_ICON from "../../../assets/Claims/icon_ud_consultation_form.svg";
import DOCTORS_REPORT_ICON from "../../../assets/Claims/icon_ud_doctor_prescription.svg";
import NEFT_ICON from "../../../assets/Claims/icon_ud_neft.svg";

export default function UploadFileInstruction() {
  return (
    <View style={styles.outerContainer}>
      <View style={styles.headingContainer}>
        <Text style={styles.uploadDocText}>Upload Documents</Text>
        <Text style={styles.instructionText}>
          Please upload the documents mentioned below followed by tagging them
          if necessary.{"\n"} {"\n"}The files should be in .png / .jpg / .pdf
          with less than 2 MB size per image.
        </Text>
      </View>
      <View style={{ gap: 10 }}>
        <View style={styles.row}>
          <View style={styles.itemContainer}>
            <KYC_ID_ICON />
            <Text style={styles.titleText}>Any govt/KYC ID</Text>
          </View>
          <View style={styles.itemContainer}>
            <HOSPITAL_INVOICE_ICON />
            <Text style={styles.titleText}>Hospital bill invoice</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.itemContainer}>
            <INVESTIGATION_REPORT_ICON />
            <Text style={styles.titleText}>Investigation report</Text>
          </View>
          <View style={styles.itemContainer}>
            <DOCTORS_REPORT_ICON />
            <Text style={styles.titleText}>Doctor’s Prescription</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.itemContainer}>
            <NEFT_ICON />
            <Text style={styles.titleText}>
              NEFT/ Cancelled cheque/ Passbook
            </Text>
          </View>
          <View style={styles.itemContainer}>
            <INVESTIGATION_REPORT_ICON />
            <Text style={styles.titleText}>Hospital discharge form</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.itemContainer}>
            <INVESTIGATION_REPORT_ICON />
            <Text style={styles.titleText}>Consultation form</Text>
          </View>
          <View style={styles.itemContainer}>
            <INVESTIGATION_REPORT_ICON />
            <Text style={styles.titleText}>Claim</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
