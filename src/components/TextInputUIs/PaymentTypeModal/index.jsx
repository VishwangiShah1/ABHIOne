import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import CommonBottomSheet from "../../Modal/BottomSheetModal/BottomSheetModal";
import { styles } from "./style";
import PaymentType from "../../PaymentType";

export default function PaymentTypeModal(props) {
  const paymentTypeData = [
    { id: 1, name: "E-Nach" },
    { id: 2, name: "E-Mandate" },
    { id: 3, name: "Auto-Debit" },
  ];

  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    if (!props.openModal) {
      setSelectedId(null);
    }
  }, [props.openModal]);

  const handleSelect = (id, name) => {
    setSelectedId(id);
    props.setOpenModal(false);
    if (props.onPaymentTypeSelect) {
      props.onPaymentTypeSelect(name);
    }
  };

  return (
    <CommonBottomSheet props={{ ...props }}>
      <View style={styles.outerContainer}>
        <View>
          <Text style={styles.heading}>PAYMENT TYPE</Text>
        </View>
        <View style={{ gap: 14 }}>
          {paymentTypeData.map((item) => (
            <PaymentType
              key={item.id}
              title={item.name}
              id={item.id}
              isSelected={selectedId === item.id}
              onSelect={() => handleSelect(item.id, item.name)}
            />
          ))}
        </View>
      </View>
    </CommonBottomSheet>
  );
}
