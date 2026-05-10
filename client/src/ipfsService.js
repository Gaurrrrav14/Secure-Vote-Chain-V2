// ipfsService.js
// Demo-level IPFS integration module (safe, non-blocking)

import axios from "axios";

const PINATA_BASE_URL = "https://api.pinata.cloud/pinning";
const GATEWAY_URL = "https://gateway.pinata.cloud/ipfs/";

// Intentionally optional (no real key required for demo)
const PINATA_JWT = process.env.REACT_APP_PINATA_JWT || null;

/**
 * Upload JSON data to IPFS (demo mode supported)
 * @param {Object} jsonData
 * @returns {String} CID
 */
export const uploadJSONToIPFS = async (jsonData) => {
  try {
    // Demo fallback (no API key)
    if (!PINATA_JWT) {
      console.warn("Running in DEMO mode: returning mock CID");
      return generateMockCID(jsonData);
    }

    const response = await axios.post(
      `${PINATA_BASE_URL}/pinJSONToIPFS`,
      jsonData,
      {
        headers: {
          Authorization: `Bearer ${PINATA_JWT}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.IpfsHash;
  } catch (error) {
    console.error("IPFS Upload Error:", error.message);
    return null;
  }
};

/**
 * Generate gateway URL from CID
 */
export const getIPFSUrl = (cid) => {
  if (!cid) return null;
  return `${GATEWAY_URL}${cid}`;
};

/**
 * Mock CID generator (for demo/testing)
 * Makes it look realistic without actual upload
 */
const generateMockCID = (data) => {
  const base = btoa(JSON.stringify(data)).slice(0, 10);
  return `Qm${base}${Date.now().toString().slice(-6)}`;
};

/**
 * Example election metadata structure
 */
export const sampleElectionData = {
  electionName: "Demo Election 2026",
  candidates: ["Alice", "Bob"],
  description: "This data would be stored on IPFS",
};