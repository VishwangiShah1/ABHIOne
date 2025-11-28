import { StyleSheet } from "react-native";
import { moderateScale, verticalScale } from "../../../res/scaling-utils";

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingHorizontal: moderateScale(16),
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: moderateScale(20),
    paddingHorizontal: moderateScale(20),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
    marginVertical: verticalScale(10),
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: verticalScale(12),
  },
  divider: {
    height: 1,
    backgroundColor: "#E0E0E0",
    marginVertical: verticalScale(10),
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(14),
  },
  column: {
    flex: 1,
    paddingHorizontal: moderateScale(8),
  },
  label: {
    fontSize: 12,
    color: "#555",
    marginBottom: 4,
  },
  value: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  active: {
    color: "#333",
    // color: "#4CAF50",
    fontWeight: "700",
  },
});

export default styles;
