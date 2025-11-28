import { View, Text } from "react-native";
import React from "react";
import HospitalCovers from "./HospitalCovers";
import APPOLOHOSPITAL_ICON from "../../../assets/PlanDetail/AppoloHospital_Icon.svg";
import RELIANCE_ICON from "../../../assets/PlanDetail/Reliance_Icon.svg";
import WHITETICK_ICON from "../../../assets/PlanDetail/whiteBGTickMark.svg";

export default function CashlessHospitalPage() {
  const hospitalData = [
    {
      id: 1,
      hospitalIcon: <APPOLOHOSPITAL_ICON />,
      hospitalName: "Apollo Hospitals",
      hospitalAddress: "26B, Dadar, Mumbai - 444401",
      features: [
        {
          tickIcon: <WHITETICK_ICON />,
          desc: "5X Coverage of Base Sum",
        },
        {
          tickIcon: <WHITETICK_ICON />,
          desc: "Health Assessment  ",
        },
        {
          tickIcon: <WHITETICK_ICON />,
          desc: "Cover Home-based Treatments",
        },
      ],
    },
    {
      id: 2,
      hospitalIcon: <RELIANCE_ICON />,
      hospitalName: "Global Health Clinic",
      hospitalAddress: "26B, Dadar, Mumbai - 444401",
      features: [
        {
          tickIcon: <WHITETICK_ICON />,
          desc: "5X Coverage of Base Sum",
        },
        {
          tickIcon: <WHITETICK_ICON />,
          desc: "Health Assessment  ",
        },
        {
          tickIcon: <WHITETICK_ICON />,
          desc: "Cover Home-based Treatments",
        },
      ],
    },
    {
      id: 3,
      hospitalIcon: <APPOLOHOSPITAL_ICON />,
      hospitalName: "Apollo Hospitals",
      hospitalAddress: "26B, Dadar, Mumbai - 444401",
      features: [
        {
          tickIcon: <WHITETICK_ICON />,
          desc: "5X Coverage of Base Sum",
        },
        {
          tickIcon: <WHITETICK_ICON />,
          desc: "Health Assessment  ",
        },
        {
          tickIcon: <WHITETICK_ICON />,
          desc: "Cover Home-based Treatments",
        },
      ],
    },
  ];

  return (
    <View style={{ gap: 16 }}>
      {hospitalData.map((hospital) => (
        <HospitalCovers
          key={hospital.id}
          hospitalIcon={hospital.hospitalIcon}
          heading={hospital.hospitalName}
          headingAddress={hospital.hospitalAddress}
          features={hospital.features}
        />
      ))}
    </View>
  );
}
