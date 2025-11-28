import { StyleSheet } from "react-native";
import { scale, moderateScale, verticalScale } from "react-native-size-matters";

const styles = StyleSheet.create({
  container: {
    borderRadius: moderateScale(6),
    backgroundColor: "#FFFFFF",
    paddingBottom: verticalScale(16),
    // borderWidth: 1,
  },
  qrCodeWrapper: {
    padding: moderateScale(10),
    borderRadius: moderateScale(8),
    // marginVertical: verticalScale(16),
    alignSelf: "center",
    borderWidth: scale(10),
  },
  title: {
    fontSize: scale(16),
    fontWeight: "600",
    color: "#2E2E2E",
    marginBottom: verticalScale(4),
  },
  subtitle: {
    fontSize: scale(12),
    color: "#4C4C4C",
    fontWeight: "400",
  },
  textWrapper: {
    marginBottom: verticalScale(16),
    marginTop: verticalScale(8),
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(4),
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(8),
    borderColor: "#E0E0E0", // Subtle border color
  },
  input: {
    flex: 1,
    fontSize: scale(12),
    fontWeight: "500",
    maxWidth: "80%",
    color: "#000000",
  },
  iconButton: {
    backgroundColor: "#fff",
    marginLeft: moderateScale(8),
    padding: moderateScale(4),
    borderRadius: moderateScale(4),
  },
  iconWrapper: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginLeft: moderateScale(16),
  },
  icon: {
    fontSize: scale(18),
    color: "#6B7280",
  },
});

export default styles;
