import { StyleSheet } from "react-native";
import { moderateScale, scale, verticalScale } from "../../res/scaling-utils";
import { ScrollView } from "react-native-gesture-handler";

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingTop: 14,
    backgroundColor: "#FFFFFF",
  },
  Outercontainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
  },
  ScrollView: {
    gap: moderateScale(10),
    backgroundColor: "#fff",
    paddingBottom: 20,
    borderWidth: 1,
  },
  FixedButtonContainer: {
    marginTop: scale(16),
    marginBottom: scale(16),
  },
});

export default styles;
