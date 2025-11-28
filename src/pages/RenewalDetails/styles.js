import { StyleSheet } from "react-native";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";
import { Platform } from "react-native";
import { fontSize, fontWeight, lineHeight } from "../../res/theme/fonts";

export const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
  },

  safeScrollAreaView: {
    flex: 1,
    // paddingTop: Platform.OS === "ios" ? verticalScale(0) : verticalScale(14),
    marginHorizontal: scale(16),
  },
  headerWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: scale(16),
  },
  formProgressContainer: {
    marginBottom: verticalScale(5),
    paddingHorizontal: scale(16),
  },
  proposalMainView: {
    marginVertical: 0,
    backgroundColor: "white",
    borderRadius: moderateScale(0),
    gap: verticalScale(8),
  },
  memberDetailsCard: {
    gap: verticalScale(16),
  },
  SumInsuredContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  sumInsuredText: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    width: "50%",
    color: "#4C4C4C",
  },
  tab: {
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(16),
    borderRadius: moderateScale(24),
  },
  activeTab: {
    backgroundColor: "#C81429",
  },

  outerWrapper: {
    gap: verticalScale(16),
  },
  cardContainer: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(10),
    gap: scale(18),
    borderRadius: scale(14),
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E6E6E6",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 5,
  },
  box: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  boxHeading: {
    fontSize: 14,
    fontWeight: "400",
    color: "#888",
    marginBottom: 8,
    flexWrap: "wrap",
    borderWidth: 1,
    width: "50%",
  },
  boxSubHeading: {
    fontSize: 16,
    color: "#000",
    fontWeight: "500",
    flexWrap: "wrap",
  },
  cardContainerInsuredMember: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(18),
    gap: scale(16),
    borderRadius: scale(14),
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E6E6E6",
  },
  item: {
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(12),
    borderRadius: moderateScale(16),
    alignItems: "center",
    backgroundColor: "#F1F3F6",
    flexDirection: "row",
    gap: scale(8),
  },
  selectedItem: {
    backgroundColor: "#FFE7E5", // Green background for selected item
    borderWidth: 1,
    borderColor: "#C7222A",
  },
  title: {
    fontSize: 18,
    color: "#333",
  },
  selectedText: {
    color: "#fff", // White text for selected item
    fontWeight: "bold",
  },
  profileImage: {
    alignItems: "center",
    justifyContent: "center",
  },
  filterText: {
    fontSize: moderateScale(12),
    lineHeight: verticalScale(20),
    fontWeight: "600",
    color: "#000",
    alignItems: "center",
  },

  cardContainerBttomPlan: {
    marginTop: 15,
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(14),
    borderTopLeftRadius: scale(14),
    borderTopRightRadius: scale(14),
    borderWidth: 1,
    backgroundColor: "#fff",
  },
  cardContainerNominee: {
    marginTop: 0,
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(0),
    borderTopLeftRadius: scale(14),
    borderTopRightRadius: scale(14),
    backgroundColor: "#fff",
  },
  cardContainerNomineeChild: {
    marginTop: 0,
    marginBottom: 20,
    borderRadius: 0,
    backgroundColor: "#fff",
    rowGap: verticalScale(15),
  },
  panErrorText: {
    color: "#C7222A",
    marginTop: verticalScale(-16),
    fontSize: moderateScale(10),
    // borderWidth: 2,
    paddingHorizontal: scale(16),
  },
  updateAutodebitBtnView: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    marginTop: 10,
  },
  abhaBtnContainer: {
    borderRadius: moderateScale(20),
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(12),
    backgroundColor: "#C7222B",
    alignSelf: "center",
    width: "100%",
  },
  abhaIdButtonTxt: {
    fontSize: moderateScale(16),
    fontWeight: "400",
    textAlign: "center",
    color: "#FFFFFF",
  },
  btnNextGrayContainer: {
    borderRadius: moderateScale(20),
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(12),
    backgroundColor: "#AFB3C0",
    alignSelf: "center",
    width: "90%",
  },
  btnBackLightredContainer: {
    borderRadius: moderateScale(20),
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(12),
    backgroundColor: "#FFE7E5",
    alignSelf: "center",
    width: "90%",
  },
  txtRedBack: {
    fontSize: moderateScale(16),
    fontWeight: "400",
    textAlign: "center",
    color: "#C7222B",
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  boxSubTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 0,
    flexWrap: "wrap",
  },
  shareBtnContainer: {
    borderRadius: moderateScale(10),
    paddingVertical: verticalScale(10),
    //paddingHorizontal: scale(12),
    backgroundColor: "#C7222B",
    alignSelf: "center",
    width: "86%",
  },
  radioText: { fontSize: 16, fontWeight: "600" },
  outerCircle: {
    width: 20,
    height: 20,
    borderRadius: 12,
    marginRight: 10,
    borderWidth: 2,
    borderColor: "#333", // Gray color when unselected
    alignItems: "center",
    justifyContent: "center",
  },
  selectedOuterCircle: {
    borderColor: "#B92E2E", // Red color when selected
  },
  innerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#B92E2E", // Red fill
  },
  child1: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    // marginTop: 10,
  },
  descContainer: {
    gap: scale(6),
    width: "49%",
    // borderWidth: 2,
  },
  titleText: {
    fontSize: scale(11),
    fontWeight: "400",
    lineHeight: verticalScale(16),
    color: "#797979",
  },
  subtitleText: {
    fontSize: scale(13),
    fontWeight: "600",
    lineHeight: verticalScale(16),
    color: "#4C4C4C",
    flexWrap: "wrap",
  },
  radioButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 6,
    paddingRight: 15,
    paddingBottom: 4,
  },
  radioButtonsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  },

  //  Styles for PlanDetails

  collapseContainer: {
    paddingTop: verticalScale(10),
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#E6E6E6",
    borderTopRightRadius: moderateScale(25),
    borderTopLeftRadius: moderateScale(25),
    paddingHorizontal: scale(10),
    elevation: 10,
    paddingBottom: verticalScale(10),
  },

  cardContainerBttomPlan: {
    backgroundColor: "#fff",
    position: "relative",
  },
  arrowHandle: {
    position: "absolute",
    top: -24,
    left: "50%",
    transform: [{ translateX: scale(-16) }],
    paddingVertical: verticalScale(4),
    paddingHorizontal: scale(4),
    borderRadius: moderateScale(16),
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
    elevation: 2,
  },

  innerContainerBttomPlan: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(16),
    justifyContent: "space-between",
    // flex: 1,
    gap: verticalScale(10),
  },
  boxSubHeadingBttomPlan: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    color: "#222",
    marginBottom: verticalScale(4),
  },
  boxHeadingBttomPlan: {
    fontSize: moderateScale(14),
    color: "#777",
  },
  rowBttomPlan: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(10),
  },
  label: {
    fontSize: moderateScale(14),
    color: "#444",
  },
  value: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#C7222A",
  },

  buttonWrapper: {
    // paddingTop: verticalScale(10),
    // backgroundColor: "#fff",
    borderRadius: moderateScale(16),
    paddingVertical: verticalScale(6),
    // borderWidth: 1,
    // paddingHorizontal: scale(16),
    marginHorizontal: scale(16),
  },

  // PLAN DESCRIPTION STYLES

  planDescContainer: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    backgroundColor: "#fff",
    borderRadius: moderateScale(16),
    gap: verticalScale(10),
    borderWidth: 1,
    borderColor: "#E6E6E6",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(14),
  },
  planDescColumn: {
    width: "48%",
    gap: verticalScale(4),
  },
  planDescColumnRight: {
    width: "48%",
    gap: verticalScale(4),
    alignItems: "flex-end",
  },
  productNameText: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#c7222a",
    lineHeight: moderateScale(20),
    flexWrap: "wrap",
  },
  policyNumText: {
    fontSize: moderateScale(12),
    fontWeight: "400",
    color: "#4C4C4C",
    lineHeight: moderateScale(18),
  },
  totalPremiumText: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    lineHeight: moderateScale(20),
    color: "#2e2e2e",
  },
  gstText: {
    fontSize: moderateScale(11),
    fontWeight: "600",
    lineHeight: moderateScale(16),
    color: "#797979",
  },
  textForOneYear: {
    fontSize: 12,
    fontWeight: "400",
    color: "#797979",
    flexWrap: "wrap",
  },
});
