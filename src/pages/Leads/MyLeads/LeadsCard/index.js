import { View, Text, TouchableOpacity, Alert } from "react-native";
import React, { useState } from "react";
import { styles } from "./style";
import { MaterialIcons } from "@expo/vector-icons";
import ASSIGN_ICON from "../../../../assets/MyLeads/icon_profile.svg";
import UPDATESTATUS_ICON from "../../../../assets/MyLeads/edit.svg";
import ADDNOTE_ICON from "../../../../assets/MyLeads/icon_add_notes.svg";
import QUICKQUOTE_ICON from "../../../../assets/MyLeads/icon_savenew_subquote.svg";
import DOWNLOAD_ICON from "../../../../assets/BottomTab/icon_download.svg";
import AssignBottonsheet from "../AssignBottomsheet";
import { useNavigation } from "@react-navigation/native";
import { fetchProposalNum } from "../../../../utils/apis/global/globalAPI";
import { createLeads, getLeadByLeadNumber } from "../../UpdateLeads/apis";
import { scale } from "../../../../res/scaling-utils";

export default function LeadsCard({
  leadData,
  handleAssigneLeads,
  handleDownload,
  interestedProductItem,
  options,
}) {
  const {
    firstName,
    middleName,
    lastName,
    phoneNumber,
    interestedProductName,
    email,
    createdon,
    leadStatus,
    leadNumber,
    leadAssignee,
  } = leadData;

  const navigation = useNavigation();
  const [openAssignModal, setOpenAssignModal] = useState(false);

  const handleAssignLeads = () => {
    setOpenAssignModal(true);
    console.log("leadNumber when assign is clicked-->", leadNumber);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-GB").format(date);
  };

  const handleUpdateLeads = () => {
    console.log("Sending Lead Number via routes from MyLeads : ", leadNumber);
    const sourcePage = "MyLeads-Update";
    navigation.navigate("UpdateLeads", {
      leadNumber,
      sourcePage,
    });
  };

  const handleNotes = () => {
    console.log("Sending Lead Number via routes from MyLeads : ", leadNumber);
    const sourcePage = "MyLeads-Notes";
    navigation.navigate("UpdateLeads", {
      leadNumber,
      sourcePage,
    });
  };

  const generateProposalNumber = async () => {
    try {
      const proposalNum = await fetchProposalNum();
      return proposalNum;
    } catch (error) {
      console.error("Error generating proposal number:", error.message);
      throw error;
    }
  };

  const createLeadWithProposalNumber = async (lead) => {
    try {
      const leadDetails = await getLeadByLeadNumber(lead.leadNumber);
      const leadData = leadDetails[0];
      if (leadData) {
        const payload = {
          ...leadData,
          isUpdate: 1,
          proposalNumber: lead.proposalNumber,
        };
        await createLeads(payload);
      }
    } catch (error) {
      console.error("Error creating lead with proposal number:", error.message);
      throw error;
    }
  };

  const redirectProducts = async (lead) => {
    try {
      if (interestedProductItem) {
        if (
          lead.proposalNumber &&
          lead.proposalNumber !== "" &&
          lead.proposalNumber !== undefined
        ) {
          console.log("Proposal number already exists:", lead.proposalNumber);
          navigation.navigate("ProposalJourney", {
            productId: interestedProductItem.productId,
            formId: lead.formId,
            proposalNumber: lead.proposalNumber,
            isLead: true,
            currentFormSequence: lead.formSequence,
            leadId: lead.leadNumber,
            sourcePage: { name: "MyLeads", flag: lead.leadStatus },
          });
        } else {
          console.log("Generating new proposal number as it does not exist.");
          const newProposalNumber = await generateProposalNumber();
          // console.log("New proposal number generated:", newProposalNumber);
          await createLeadWithProposalNumber({
            ...lead,
            proposalNumber: newProposalNumber,
          });
          navigation.navigate("ProposalJourney", {
            productId: interestedProductItem.productId,
            formId: lead.formId,
            proposalNumber: newProposalNumber,
            isLead: true,
            currentFormSequence: lead.formSequence,
            leadId: lead.leadNumber,
            sourcePage: { name: "MyLeads", flag: lead.leadStatus },
          });
        }
      } else {
        console.log("No interestedProductItem:", interestedProductItem);
        navigation.navigate("ProductList", {
          partnerId: null,
          productId: null,
          formId: lead.formId,
          proposalNumber: null,
          isLead: true,
          currentFormSequence: lead.formSequence,
          leadId: lead.leadNumber,
          sourcePage: { name: "MyLeads", flag: lead.leadStatus },
        });
      }
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const handleQuickQuote = () => {
    redirectProducts(leadData);
  };

  return (
    <View style={styles.cardContainer}>
      <View style={styles.headingContainer}>
        <View style={{ width: "57%", paddingRight: scale(5) }}>
          <Text style={styles.heading}>
            {firstName} {middleName} {lastName}
          </Text>
        </View>
        <View style={styles.iconContainer}>
          <TouchableOpacity
            style={styles.iconBacground}
            onPress={handleAssignLeads}
          >
            <ASSIGN_ICON />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconBacground}
            onPress={handleUpdateLeads}
          >
            <UPDATESTATUS_ICON />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBacground} onPress={handleNotes}>
            <ADDNOTE_ICON />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconBacground}
            onPress={handleQuickQuote}
          >
            <QUICKQUOTE_ICON />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconBacground}
            onPress={handleDownload}
          >
            <DOWNLOAD_ICON />
          </TouchableOpacity>
        </View>
        {openAssignModal && (
          <AssignBottonsheet
            openModal={openAssignModal}
            setOpenModal={setOpenAssignModal}
            isGoBackButton={true}
            leadNumber={leadNumber}
            handleAssigneLeads={handleAssigneLeads}
            options={options}
          />
        )}
      </View>
      <View style={styles.detailContainer}>
        <View style={styles.childContainer}>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Contact Info</Text>
              <Text style={styles.subtitleText}>{phoneNumber || "-"}</Text>
              <Text style={styles.subtitleText}>{email || "-"}</Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Assigned To</Text>
              <Text style={styles.subtitleText}>{leadAssignee || "-"}</Text>
            </View>
          </View>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Product Name</Text>
              <Text style={styles.subtitleText}>
                {interestedProductName || "-"}
              </Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Created Date</Text>
              <Text style={styles.subtitleText}>
                {createdon ? formatDate(createdon) : "-"}
              </Text>
            </View>
          </View>
          <View style={styles.child1}>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Lead ID</Text>
              <Text style={styles.subtitleText}>{leadNumber || "-"}</Text>
            </View>
            <View style={styles.descContainer}>
              <Text style={styles.titleText}>Lead Status</Text>
              <Text style={styles.subtitleText}>{leadStatus || "-"}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
