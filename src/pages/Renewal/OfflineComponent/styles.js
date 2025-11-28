import { StyleSheet } from "react-native";
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from "../../../res/scaling-utils";

export const styles = StyleSheet.create({
  cardContainerNomineeChild: {
    marginTop: 0,
    marginBottom: 20,
    borderRadius: 0,
    backgroundColor: "#fff",
    rowGap: verticalScale(15),
  },
});
