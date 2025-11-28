import { LinearGradient } from "expo-linear-gradient";
import { Text } from "react-native";

const commonStyles = {
  width: "auto",
  justifyContent: "center",
  alignItems: "center",
  borderRadius: 14,
  shadowColor: "#888",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.2,
  shadowRadius: 4,
  elevation: 5,
  // borderWidth: 1,
  // borderColor: "#fff",
  paddingHorizontal: 16,
  paddingVertical: 12,
  maxWidth: "90%",
};

const textStyle = {
  color: "#fff",
  fontSize: 12,
  fontWeight: "bold",
  textAlign: "center",
};

const toastConfig = {
  success: (internalState) => (
    <LinearGradient
      colors={["rgba(34, 34, 34, 0.7)", "rgba(0, 0, 0, 0.7)"]}
      style={commonStyles}
    >
      <Text style={textStyle}>{internalState.text1}</Text>
    </LinearGradient>
  ),
  error: (internalState) => (
    <LinearGradient
      colors={["rgba(34, 34, 34, 0.7)", "rgba(0, 0, 0, 0.7)"]}
      style={commonStyles}
    >
      <Text style={textStyle}>{internalState.text1}</Text>
    </LinearGradient>
  ),
  info: (internalState) => (
    <LinearGradient
      colors={["rgba(34, 34, 34, 0.7)", "rgba(0, 0, 0, 0.7)"]}
      style={commonStyles}
    >
      <Text style={textStyle}>{internalState.text1}</Text>
    </LinearGradient>
  ),
};

export default toastConfig;
