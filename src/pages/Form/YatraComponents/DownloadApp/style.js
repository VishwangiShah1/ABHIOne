import { StyleSheet } from "react-native";
import { moderateScale } from "../../../../res/scaling-utils";

export const styles = StyleSheet.create({
  DownloadAppMainView: {
    height: 400,
    marginVertical: 20,
    borderRadius: moderateScale(20),
  },
  Mobile_Banner_Image: {
    width: "100%",
    resizeMode: "contain",
    marginVertical: 10,
  },
  ButtonsOverlayContainer: {
    position: "absolute",
    bottom: "10%",
    left: 110,
    right: 110,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5EDEC",
  },
  StoreButton: {
    marginHorizontal: 5,
    padding: 10,
    borderRadius: 10,
  },
  StoreIcon: {
    width: 70,
    height: 70,
    resizeMode: "contain",
  },
});
