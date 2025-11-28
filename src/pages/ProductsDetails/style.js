import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  mainContainer: {
    // paddingVertical: 32,
  },
  safeAreaView: {
    flex: 1,
    paddingTop: 14,
    marginHorizontal: 16,
  },
  outerContainer: {
    gap: 20,
    // borderWidth: 1,
    paddingBottom: 32,
  },
  subheading: {
    fontWeight: "400",
    fontSize: 14,
    lineHeight: 16.8,
    color: "#797979",
  },
  headingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    // borderWidth: 1,
  },
  headingTitle: {
    fontSize: 20,
    lineHeight: 24,
    fontWeight: "600",
  },
  subheading: {
    fontWeight: "400",
    fontSize: 14,
    lineHeight: 16.8,
    color: "#797979",
  },
  desc: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 18,
    color: "#2E2E2E",
    textAlign: "justify",
  },
  btnContainer: {
    flexDirection: "row",
    // justifyContent: "space-between",
    gap: 18,
  },
  btnContainer: {
    flexDirection: "row",
    gap: 18,
  },
  buybtn: {
    flexDirection: "row",
    alignItems: "center",
    // backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
    gap: 4,
  },
  selectedBuybtn: {
    backgroundColor: "#C7222A",
  },
  text: {
    color: "#000",
    fontSize: 14,
    lineHeight: 24,
    fontWeight: "500",
  },
  selectedText: {
    color: "#fff",
  },
});
