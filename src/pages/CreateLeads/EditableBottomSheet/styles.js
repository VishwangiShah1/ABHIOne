import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  mainContainer: {
    paddingBottom: 32,
    paddingHorizontal: 16,
    gap: 24,
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40,
    backgroundColor: "#FFF",
    // borderWidth:1,
  },
  headingContainer: {
    gap: 16,
    alignSelf: "center",
  },
  titleText: {
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 16.8,
    color: "#202428",
  },
  dropDownContainer: {
    gap: 16,
    // borderWidth:1,
  },
  sliderComponent: {
    paddingTop: 12,
    paddingBottom: 27,
    paddingLeft: 12,
    paddingRight: 12,
    borderRadius: 12,
    gap: 4,
    backgroundColor: "#F7F7F7",
    // borderWidth:1
  },
  title: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "300",
  },
  sumInsuredText: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600",
    color: "#000",
  },
  twodropdownContaineer: {
    flexDirection: "row",
    gap: 16,
  },
  cancelbtn: {
    alignSelf: "center",
  },
  cancelText: {
    fontSize: 16,
    lineHeight: 19.2,
    fontWeight: "600",
    color: "#C7222A",
  },
  title: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "300",
  },
  portingText: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "500",
  },
  Portingcontainer: {
    flex: 1,
    padding: 12,
    gap: 4,
    borderRadius: 14,
    backgroundColor: "#F7F7F7",
  },
  arrowContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
  arrow: {
    flexDirection: "row",
    //  borderWidth:1,
    gap: 4,
    width: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
  },
});
