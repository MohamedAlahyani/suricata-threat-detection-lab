import type { Environment } from "@/types";

export const mohamed = "Mohamed Alahyani";
export const mouad = "Mouad Hassari";

export const environments: Environment[] = [
  {
    author: mohamed, platform: "VMware Workstation", version: "7.0.3",
    nodes: [
      { label: "Kali client", interfaces: [{ name: null, address: "192.168.56.10/24" }] },
      { label: "Ubuntu sensor", interfaces: [{ name: "ens33", address: "192.168.56.20/24" }, { name: "ens37", address: "192.168.57.20/24" }] },
      { label: "Ubuntu victim", interfaces: [{ name: null, address: "192.168.57.30/24" }] },
    ],
  },
  { author: mouad, platform: "VMware Workstation", version: "8.0.3", nodes: [] },
];

export const segments = ["192.168.56.0/24", "192.168.57.0/24"];
export const marker = "LAB15-SUSPICIOUS";
export const markerSid = 1000015;
export const normalUri = "/?input=hello";
export const markerUri = "/?input=" + marker;
export const timeoutSeconds = 5;

export const alertRule = 'alert http $EXTERNAL_NET any -> $HOME_NET 80 (msg:"LAB12 Harmless HTTP Marker"; flow:established,to_server; http.uri; content:"MOHAMED-LAB12-TEST"; sid:1000012; rev:1;)';
export const dropRule = 'drop http $EXTERNAL_NET any -> $HOME_NET 80 (msg:"LAB15 Suspicious HTTP Pattern"; flow:established,to_server; http.uri; content:"' + marker + '"; sid:' + markerSid + '; rev:2;)';
