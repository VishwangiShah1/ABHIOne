import { StyleSheet } from "react-native";
import { scale, verticalScale, moderateScale } from "../../res/scaling-utils";

export const styles = StyleSheet.create({
  cardContainer: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(14),
    gap: scale(24),
    borderRadius: scale(14),
    // borderWidth: 1,
    backgroundColor: "#fff",
    // elevation: 0.5,
  },
  headingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // borderWidth: 1,
  },
  heading: {
    fontSize: scale(16),
    lineHeight: verticalScale(22),
    fontWeight: "600",
    color: "#2E2E2E",
    // borderWidth: 1,
  },
  subHeading: {
    fontWeight: "400",
    fontSize: scale(12),
    lineHeight: scale(12),
    paddingTop: scale(6),
    color: "#4C4C4C",
  },
  iconContainer: {
    flexDirection: "row",
    gap: scale(8),
  },
  iconBacground: {
    width: scale(20),
    height: verticalScale(20),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff7f5",
    borderRadius: 4,
  },
  iconBacgroundPortability: {
    width: 15,
    height: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff7f5",
    borderRadius: 4,
    padding: 0,
  },
  iconBacgroundGray: {
    width: scale(20),
    height: verticalScale(20),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F0EBEB",
    borderRadius: 4,
  },
  detailContainer: {
    flexDirection: "row",

    alignItems: "center",
  },
  childContainer: {
    gap: scale(14),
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
    color: "#4C4C4C",
  },
  subtitleText: {
    fontSize: scale(13),
    fontWeight: "600",
    lineHeight: verticalScale(16),
    color: "#4C4C4C",
    flexWrap: "wrap",
  },
  createDate: {
    fontSize: scale(10),
    fontWeight: "400",
    lineHeight: verticalScale(14),
    color: "#4C4C4C",
  },

  child1: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  premiumContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  premiumText: {
    lineHeight: verticalScale(10),
    fontSize: scale(10),
    color: "#4C4C4C",
  },
  modalContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.5)",
      },
      buttonContainer: {
          flexDirection: "row",
          marginTop: verticalScale(10),
          columnGap: scale(10),
        },
      button: {
          borderRadius: moderateScale(12),
          flex: 1,
          textAlign: "center",
          justifyContent: "center",
        },
      buttonLabel: {
          fontWeight: "500",
          fontSize: moderateScale(16),
          flex: 1,
        }, 
      modalContent: {
        width: "90%",
        backgroundColor: "white",
        padding: 20,
        borderRadius: 15,
        alignItems: "center",
      },
      title: {
          color:"#000",
        fontSize: 23,
        fontWeight: "bold",
        marginBottom: 10,
      },
      message: {
          color: "#C7222A",
        fontSize: 14,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
        marginLeft: 10,
        marginRight: 10,
      },
      buttonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
      },
});
