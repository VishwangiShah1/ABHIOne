import { differenceInDays, differenceInYears, parse } from "date-fns";

export function maskPhoneNumber(number) {
  const phoneStr = String(number);
  return phoneStr.slice(0, 2) + "******" + phoneStr.slice(-2);
}
// export function maskEmail(email) {
//   let separatedEmail = email?.split("@");
//   const maskedPart = "*".repeat(separatedEmail[0].length - 2);
//   const maskedEmail =
//     separatedEmail[0].slice(0, 2) + maskedPart + "@" + separatedEmail[1];
//   return maskedEmail ? maskedEmail : email;
// }

export function maskEmail(email) {
  if (!email || typeof email !== "string") return email;

  let separatedEmail = email.split("@");
  if (separatedEmail.length !== 2) return email;

  const localPart = separatedEmail[0];
  const domain = separatedEmail[1];

  if (localPart.length <= 2) {
    return email;
  }

  const maskedPart = "*".repeat(localPart.length - 2);
  const maskedEmail = localPart.slice(0, 2) + maskedPart + "@" + domain;

  return maskedEmail;
}

export const calculateAge = (dob) => {
  const birthDate = parse(dob, "yyyy-MM-dd", new Date());
  const age = differenceInYears(new Date(), birthDate);

  if (age < 1) {
    const days = differenceInDays(new Date(), birthDate);
    return days > 0 ? `${days}days` : 0;
  }

  return age;
};

// Function to parse User name
export function parseFullName(name) {
  if (!name) return;
  const nameParts = name.split(" ");

  let parsedName = {
    firstName: "",
    middleName: "",
    lastName: "",
  };

  if (nameParts.length === 1) {
    parsedName.firstName = nameParts[0];
  } else if (nameParts.length === 2) {
    parsedName.firstName = nameParts[0];
    parsedName.lastName = nameParts[1];
  } else if (nameParts.length >= 3) {
    parsedName.firstName = nameParts[0];
    parsedName.middleName = nameParts.slice(1, nameParts.length - 1).join(" ");
    parsedName.lastName = nameParts[nameParts.length - 1];
  }

  return parsedName;
}

export function jsonParse(string, extract) {
  // console.log("Json parse:::: ", string);
  if (isJsonObject(string)) {
    // console.log("Json parse:::: ", string);
    const value = JSON.parse(string);
    return value[extract];
  } else if (typeof string === "object") {
    // ! This condition is added to handle the case when the value is already parsed and is an object.
    return string[extract];
  } else {
    return string;
  }
}

export function isJsonObject(str) {
  try {
    const parsed = JSON.parse(str);
    return parsed !== null && typeof parsed === "object";
  } catch (e) {
    return false;
  }
}

export function modifyFileName(fileName) {
  const fileExtension = fileName.split(".").pop();

  let baseName = fileName.replace(`.${fileExtension}`, "");

  baseName = baseName.replace(/[^a-zA-Z0-9]/g, "_");
  baseName = baseName.replace(/^_+|_+$/g, "");

  return `${baseName}.${fileExtension}`;
}

export function extractValuesByKeys(jsonData, keysToFind = [], unique = true) {
  const result = {};

  // Initialize result object with empty arrays for each key
  keysToFind.forEach((key) => {
    result[key] = [];
  });

  function traverse(node) {
    if (Array.isArray(node)) {
      // Traverse each element in the array
      for (const item of node) {
        traverse(item);
      }
    } else if (node && typeof node === "object") {
      // Traverse each key in the object
      for (const key in node) {
        if (keysToFind.includes(key)) {
          result[key].push(node[key]);
        }
        // Recursively traverse the value of the current key
        traverse(node[key]);
      }
    }
  }

  traverse(jsonData);

  // Return unique values if required
  if (unique) {
    for (const key of keysToFind) {
      result[key] = Array.from(new Set(result[key]));
    }
  }

  return result;
}
