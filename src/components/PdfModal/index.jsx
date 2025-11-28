import React, { useEffect, useState } from "react";
import { ActivityIndicator, Modal, View } from "react-native";
import { styles } from "./style";
import * as FileSystem from "expo-file-system";
import { Asset } from "expo-asset";
import Pdf from "react-native-pdf";
import { BlurView } from "expo-blur";
import GenericButton from "../ButtonsUIs/GenericButton";

const PdfModal = ({ showPdf, setShowPdf }) => {
  const [filePath, setFilePath] = useState(null);

  useEffect(() => {
    const loadPdf = async () => {
      try {
        const asset = Asset.fromModule(
          require("../../assets/DocumentChecklist.pdf")
        );
        await asset.downloadAsync();

        const dest = FileSystem.documentDirectory + "DocumentChecklist.pdf";

        await FileSystem.copyAsync({
          from: asset.localUri,
          to: dest,
        });

        setFilePath(dest);
      } catch (error) {
        console.error("Error loading PDF:", error);
      }
    };

    if (showPdf) loadPdf();
  }, [showPdf]);

  return (
    <Modal
      visible={showPdf}
      animationType="fade"
      transparent={true}
      onRequestClose={() => setShowPdf(false)}
    >
      {/* Background blur */}
      <BlurView intensity={40} tint="dark" style={styles.blurBackground} />

      {/* Popup Container */}
      <View style={styles.centeredView}>
        <View style={styles.modalContent}>
          {/* PDF */}
          {filePath ? (
            <Pdf
              source={{ uri: filePath }}
              style={styles.pdf}
              onError={(error) => {
                console.log("PDF load error:", error);
              }}
              renderActivityIndicator={() => <ActivityIndicator size="large" />}
              onLoadComplete={(numberOfPages) => {
                console.log(`PDF loaded with ${numberOfPages} pages`);
              }}
              fitPolicy={2}
              showsHorizontalScrollIndicator={false}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            <ActivityIndicator
              size="large"
              style={{ flex: 1 }}
              color={"#C7222A"}
            />
          )}
          <GenericButton title={"Ok"} onPress={() => setShowPdf(false)} />
        </View>
      </View>
    </Modal>
  );
};

export default PdfModal;
