import { StyleSheet, Platform } from "react-native";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    justifyContent: "center",
  },
  container: {
    paddingTop: verticalScale(24),
    paddingBottom: verticalScale(24),
    gap: verticalScale(16),
  },
  row: {
    flexDirection: "row",
    paddingTop: verticalScale(9.4),
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(4),
  },
  tab: {
    alignItems: "center",
    gap: verticalScale(8),
    width: scale(82),
  },
  iconContainer: {
    width: scale(24),
    height: verticalScale(24),
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontSize: moderateScale(13),
    fontWeight: "500",
    lineHeight: verticalScale(14.3),
    letterSpacing: moderateScale(0.01),
    textAlign: "center",
  },
});

export default styles;
