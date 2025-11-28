import CryptoJS from "crypto-js";
// import { AES_KEY, AES_IV, AXIS_KEY } from "@env";

class AesEncryptionService {
  constructor() {
    this.key = "0123456789abcdef0123456789abcdef";
    this.iv = "0123456789abcdef";
    this.axiskey = "5891233561234567";
  }

  getKeyAndIv() {
    return {
      key: CryptoJS.enc.Utf8.parse(this.key),
      iv: CryptoJS.enc.Utf8.parse(this.iv),
    };
  }

  getAxisKeyAndIv() {
    return {
      key: CryptoJS.enc.Utf8.parse(this.axiskey),
      iv: CryptoJS.enc.Utf8.parse(this.axiskey),
    };
  }

  // encrypt(payload) {
  //   const { key, iv } = this.getKeyAndIv();
  //   const encrypted = CryptoJS.AES.encrypt(JSON.stringify(payload), key, {
  //     iv: iv,
  //     mode: CryptoJS.mode.CBC,
  //     padding: CryptoJS.pad.Pkcs7,
  //   });
  //   return encrypted.toString();
  // }

  encrypt(payload) {
    const { key, iv } = this.getKeyAndIv();
    if (!key || !iv) throw new Error("Crypto keys not ready");
    if (payload === undefined) throw new Error("Nothing to encrypt");
    let text;
    try {
      text = typeof payload === "string" ? payload : JSON.stringify(payload);
    } catch {
      throw new Error("Payload not JSON-serializable");
    }
    const res = CryptoJS.AES.encrypt(text, key, {
      iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });
    const out = res && res.toString ? res.toString() : "";
    if (!out) throw new Error("Encryption failed: empty ciphertext");
    return out;
  }

  axisEncrypt(payload) {
    const { key, iv } = this.getAxisKeyAndIv();
    const encrypted = CryptoJS.AES.encrypt(JSON.stringify(payload), key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });
    return encrypted.toString();
  }

  // Decrypt data using the primary key and IV
  // decrypt(encryptedData) {
  //   const { key, iv } = this.getKeyAndIv();
  //   const decrypted = CryptoJS.AES.decrypt(encryptedData, key, {
  //     iv: iv,
  //     mode: CryptoJS.mode.CBC,
  //     padding: CryptoJS.pad.Pkcs7,
  //   });
  //   const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);
  //   return JSON.parse(decryptedText); // Return the decrypted object
  // }

  decrypt(encryptedData) {
    const { key, iv } = this.getKeyAndIv();
    if (typeof encryptedData !== "string" || !encryptedData.length) {
      throw new Error("No ciphertext provided for decryption");
    }
    const bytes = CryptoJS.AES.decrypt(encryptedData, key, {
      iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });
    const text = bytes.toString(CryptoJS.enc.Utf8);
    if (!text) throw new Error("Decryption failed or produced empty text");
    return JSON.parse(text);
  }

  // Axis-specific decryption (uses a different key)
  axisDecrypt(encryptedData) {
    const { key, iv } = this.getAxisKeyAndIv();
    const decrypted = CryptoJS.AES.decrypt(encryptedData, key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });
    const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);
    return JSON.parse(decryptedText); // Return the decrypted object
  }
}

export default new AesEncryptionService();
