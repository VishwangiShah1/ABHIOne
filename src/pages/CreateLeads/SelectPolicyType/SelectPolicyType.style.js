import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  mainContainer: {
    gap: 16,
    // borderWidth: 1,
  },
  Mainheading: {
    fontSize: 14,
    lineHeight: 16.8,
    fontWeight: "600",
    color: "#0A6A34",
  },
  outerContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    borderWidth: 2,
    borderRadius: 24,
    borderColor: "#F1F3F6",
    marginBottom: 4,
    gap: 4,
    marginTop: 8,
  },
  headingContainer: {
    gap: 16,
    flexDirection: "row",
    alignItems: "center",
    // borderWidth: 2,
    // width: "60%",
  },

  heading: {
    fontSize: 14,
    lineHeight: 16.8,
    fontWeight: "600",
    color: "#C7222A",
  },
  description: {
    fontSize: 14,
    lineHeight: 14.4,
    fontWeight: "400",
    color: "#2E2E2E",
  },
  selectedImage: {
    position: "absolute",
    top: -38,
    right: -14,
    // borderWidth: 1,
  },
});
