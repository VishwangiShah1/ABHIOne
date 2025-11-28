import { StyleSheet } from "react-native";
import { scale, verticalScale } from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  outerMostContainer: {
    marginBottom: 16,
    borderRadius: 24,
    backgroundColor: "#fff",
  },
  outerContainer: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    borderRadius: 24,
  },

  innerContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  contentContainer: {
    padding: 16,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    borderRadius: 24,
  },
  productTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    marginBottom: 8,
  },

  keyFeaturesView: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 4,
    alignItems: "center",
  },
  iconContainer: {
    marginRight: 8,
  },
  keyFeatureText: {
    flex: 1,
    textAlign: "left",
    fontSize: 12,
  },
  upDownIcon: {
    alignSelf: "center",
  },
});
