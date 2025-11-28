import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  cardMainContainer: {
    borderRadius: 16,
    height: 72,
    width: "100%",
    marginTop: 14,
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 20,
  },

  cardLogoContainer: {
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    width: 40,
    height: 40,
  },

  cardDescContainer: {
    flex: 1,
    justifyContent: "center",
    gap: 6,
  },

  titleText: {
    color: "#2E2E2E",
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 22,
  },

  dateText: {
    color: "#4C4C4C",
    fontSize: 12,
    fontWeight: "400",
    lineHeight: 12,
  },
});

export default styles;
