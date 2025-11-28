export const generateSummary = (quoteData) => {
  const memberKeys = Object.keys(quoteData?.insuredMembers || {});
  const insuredMembers = [];
  let kidsCount = 0;

  memberKeys.forEach((member) => {
    if (
      member.toLowerCase().includes("son") ||
      member.toLowerCase().includes("daughter")
    ) {
      if (quoteData?.insuredMembers[member]) kidsCount++;
    } else if (quoteData?.insuredMembers[member]) {
      insuredMembers.push(member);
    }
  });

  if (kidsCount > 0) {
    insuredMembers.push(`${kidsCount} Kids`);
  }

  const sumInsuredLakhs = `₹${quoteData?.sumInsured / 100000} Lakhs`;

  return `${insuredMembers.join(", ")}, ${
    quoteData?.memberPolicyType
  }, S.I. ${sumInsuredLakhs}`;
};
