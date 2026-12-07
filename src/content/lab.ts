import type { PublicationStatus } from "./research";

export type LabCategory =
  | "Network Fundamentals"
  | "Routing & Switching"
  | "Network Services"
  | "Network Security"
  | "Monitoring & Troubleshooting"
  | "Infrastructure & Automation";

export type LabDifficulty = "Foundational" | "Intermediate" | "Advanced";

export type LabCompletionStatus = "planned" | "in-progress" | "completed";

export interface LabTroubleshootingIncident {
  issue: string;
  symptoms: string;
  diagnosticCommands: string[];
  rootCause: string;
  resolution: string;
  verification: string;
}

export interface LabDeviceItem {
  device: string;
  model: string;
  role: string;
}

export interface LabVlanAssignment {
  vlan: string;
  name: string;
  subnet: string;
  gateway: string;
  ports: string;
}

export interface LabExercise {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: LabCategory;
  difficulty: LabDifficulty;
  completionStatus: LabCompletionStatus;
  publicationStatus: PublicationStatus;
  completedAt?: string;
  revisedAt?: string;
  technologies?: string[];
  learningObjectives?: string[];
  certificationObjectives?: string[];
  environment?: string;
  equipmentAndSoftware?: string[];
  deviceInventory?: LabDeviceItem[];
  vlanAddressing?: LabVlanAssignment[];
  topologyDescription?: string;
  topologyImage?: string;
  topologyCaption?: string;
  addressingPlan?: string;
  implementationSteps?: string[];
  configurationExamples?: string;
  validationMethodology?: string;
  observedResults?: string[];
  troubleshootingIncidents?: LabTroubleshootingIncident[];
  troubleshootingNotes?: string[];
  securityConsiderations?: string[];
  lessonsLearned?: string[];
  limitations?: string[];
  references?: string[];
  links?: {
    repo?: string;
    readme?: string;
    verification?: string;
    troubleshooting?: string;
    pkt?: string;
    topology?: string;
  };
  relatedInitiativeIds?: string[];
  relatedProjectSlugs?: string[];
}

export const LAB_CATEGORIES: LabCategory[] = [
  "Network Fundamentals",
  "Routing & Switching",
  "Network Services",
  "Network Security",
  "Monitoring & Troubleshooting",
  "Infrastructure & Automation",
];

export const LAB_EXERCISES: LabExercise[] = [
  {
    id: "LAB-002",
    slug: "vlan-segmentation-inter-vlan-routing",
    title: "VLAN Segmentation & Inter-VLAN Routing",
    summary:
      "Simulated Cisco Packet Tracer home lab implementing departmental VLAN segmentation (VLAN 10 IT, VLAN 20 HR), IEEE 802.1Q trunking with Native VLAN 99, and Layer 3 inter-VLAN routing via Switch Virtual Interfaces (SVIs) on a Cisco 3560 multilayer switch.",
    category: "Routing & Switching",
    difficulty: "Intermediate",
    completionStatus: "completed",
    publicationStatus: "published",
    completedAt: "December 7, 2026",
    environment: "Cisco Packet Tracer (Simulated Home Lab)",
    technologies: [
      "Cisco IOS",
      "VLANs",
      "IEEE 802.1Q",
      "SVIs",
      "CDP",
      "STP",
      "IPv4",
      "ICMP",
    ],
    learningObjectives: [
      "Segment a simulated campus network into isolated departmental broadcast domains (VLAN 10 IT and VLAN 20 HR).",
      "Configure IEEE 802.1Q trunking between a Cisco 3560 multilayer switch and a Cisco 2960 access switch using Native VLAN 99.",
      "Enable Layer 3 inter-VLAN routing using Switch Virtual Interfaces (SVIs) and ip routing.",
      "Verify intra-VLAN connectivity, pre-routing inter-VLAN isolation, and post-routing bidirectional communication.",
      "Diagnose and resolve VLAN database, CDP native VLAN mismatch, and STP forwarding state issues.",
    ],
    deviceInventory: [
      {
        device: "CORE-SW",
        model: "Cisco Catalyst 3560-24PS (Multilayer Switch)",
        role: "Layer 2/3 core switch hosting SVIs (VLAN 10 & VLAN 20) and inter-VLAN routing",
      },
      {
        device: "ACCESS-SW",
        model: "Cisco Catalyst 2960-24TT (Access Switch)",
        role: "Layer 2 access switch connecting four departmental end devices",
      },
      {
        device: "PC-IT-1, PC-IT-2",
        model: "End Devices (2x)",
        role: "Simulated IT department workstations in VLAN 10",
      },
      {
        device: "PC-HR-1, PC-HR-2",
        model: "End Devices (2x)",
        role: "Simulated HR department workstations in VLAN 20",
      },
    ],
    vlanAddressing: [
      {
        vlan: "VLAN 10",
        name: "IT",
        subnet: "192.168.10.0/24",
        gateway: "192.168.10.1 (SVI Vlan10)",
        ports: "Access ports assigned to IT hosts",
      },
      {
        vlan: "VLAN 20",
        name: "HR",
        subnet: "192.168.20.0/24",
        gateway: "192.168.20.1 (SVI Vlan20)",
        ports: "Access ports assigned to HR hosts",
      },
      {
        vlan: "VLAN 99",
        name: "NATIVE",
        subnet: "N/A (Trunk Native VLAN)",
        gateway: "N/A",
        ports: "802.1Q trunk between CORE-SW and ACCESS-SW",
      },
    ],
    topologyDescription:
      "A two-tier simulated topology in Cisco Packet Tracer consisting of one Cisco 3560 multilayer switch (CORE-SW) connected via an IEEE 802.1Q trunk (Native VLAN 99) to one Cisco 2960 access switch (ACCESS-SW), serving four end devices across two departmental VLANs.",
    topologyImage: "/media/lab-002-topology.png",
    topologyCaption:
      "Cisco Packet Tracer topology for LAB-002 showing CORE-SW (3560), ACCESS-SW (2960), 802.1Q trunk (Native VLAN 99), and four end devices in VLAN 10 (IT) and VLAN 20 (HR).",
    implementationSteps: [
      "Created VLAN 10 (IT), VLAN 20 (HR), and VLAN 99 (NATIVE) in the VLAN database on both ACCESS-SW and CORE-SW.",
      "Assigned access switchports on ACCESS-SW to VLAN 10 and VLAN 20 for the four end devices.",
      "Configured the inter-switch link as an IEEE 802.1Q trunk with Native VLAN 99 on both switches.",
      "Configured SVI interfaces (interface Vlan10 and interface Vlan20) on CORE-SW as default gateways for the two directly connected IPv4 subnets.",
      "Verified Layer 2 isolation between VLAN 10 and VLAN 20 prior to enabling Layer 3 routing, then enabled ip routing on CORE-SW.",
    ],
    observedResults: [
      "Two departmental VLANs (VLAN 10 IT, VLAN 20 HR) and Native VLAN 99 active across CORE-SW (Cisco 3560) and ACCESS-SW (Cisco 2960) with four end devices.",
      "Two directly connected IPv4 subnets configured on CORE-SW SVIs.",
      "Successful intra-VLAN ICMP connectivity within VLAN 10 and within VLAN 20.",
      "Verified inter-VLAN isolation before enabling ip routing on CORE-SW.",
      "Successful bidirectional inter-VLAN communication after enabling ip routing.",
      "Observed ICMP TTL decrement from 128 to 127 across the Layer 3 routed boundary.",
      "Initial transient packet loss was observed on first-packet tests; the exact root cause was not independently verified (not attributed to ARP without packet-capture evidence).",
    ],
    troubleshootingIncidents: [
      {
        issue: "Missing VLAN database entries on CORE-SW",
        symptoms: "SVIs on CORE-SW remained down/down and trunking did not forward expected VLAN traffic.",
        diagnosticCommands: ["show vlan brief", "show interfaces trunk"],
        rootCause: "VLAN 10, VLAN 20, and VLAN 99 were not yet created in CORE-SW's local VLAN database.",
        resolution: "Created VLAN 10, VLAN 20, and VLAN 99 on CORE-SW.",
        verification: "Confirmed all three VLANs appeared as active in show vlan brief.",
      },
      {
        issue: "CDP native VLAN mismatch",
        symptoms: "CDP console warnings reporting a native VLAN mismatch on the inter-switch trunk.",
        diagnosticCommands: ["show interfaces trunk", "show cdp neighbors detail"],
        rootCause: "One side of the 802.1Q trunk defaulted to Native VLAN 1 while the peer used Native VLAN 99.",
        resolution: "Configured switchport trunk native vlan 99 consistently on both ends of the trunk.",
        verification: "Confirmed Native VLAN 99 on both switches with no further CDP mismatch warnings.",
      },
      {
        issue: "Initially empty STP forwarding state",
        symptoms: "Trunk ports were not immediately forwarding traffic for the newly added VLANs.",
        diagnosticCommands: ["show spanning-tree", "show interfaces trunk"],
        rootCause: "Spanning Tree Protocol had not yet converged or VLANs were missing from the active forwarding topology.",
        resolution: "Verified VLAN creation and allowed STP to transition the trunk port to forwarding.",
        verification: "Confirmed FWD state in show spanning-tree for VLAN 10 and VLAN 20.",
      },
      {
        issue: "Initial cross-VLAN connectivity failures",
        symptoms: "Pings between VLAN 10 and VLAN 20 failed after SVI creation.",
        diagnosticCommands: ["show ip route", "show ip interface brief"],
        rootCause: "Layer 3 routing (ip routing) was not yet enabled on CORE-SW, and initial transient packet loss occurred during first-packet tests.",
        resolution: "Enabled ip routing globally on CORE-SW and re-tested bidirectional ICMP.",
        verification: "Confirmed two directly connected subnets in show ip route and bidirectional ping with TTL=127.",
      },
    ],
    securityConsiderations: [
      "Changed the 802.1Q trunk native VLAN away from default VLAN 1 to dedicated VLAN 99 to reduce VLAN hopping exposure.",
      "Segmented IT and HR broadcast domains at Layer 2; note that without ACLs, enabling inter-VLAN routing permits all IP traffic between subnets.",
      "All configurations and addressing belong strictly to a simulated Cisco Packet Tracer environment.",
    ],
    lessonsLearned: [
      "SVIs remain down until the corresponding VLAN exists in the switch's VLAN database and at least one access or trunk port is active.",
      "Consistent native VLAN configuration across both ends of an 802.1Q trunk prevents CDP mismatch alerts and unintended traffic leaking.",
      "Observing TTL decrement (128 → 127) provides concrete verification that packets traversed a Layer 3 routed boundary rather than Layer 2 switching.",
    ],
    links: {
      repo: "https://github.com/Tmalone1250/network_plus",
      readme: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-002-VLAN-Segmentation/README.md",
      verification: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-002-VLAN-Segmentation/evidence/verification.md",
      troubleshooting: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-002-VLAN-Segmentation/troubleshooting.md",
      pkt: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-002-VLAN-Segmentation/LAB-002_GitHub_Artifacts/labs/LAB-002-VLAN-Segmentation/LAB-002_VLAN_Segmentation_InterVLAN_Routing.pkt",
      topology: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-002-VLAN-Segmentation/LAB-002_GitHub_Artifacts/labs/LAB-002-VLAN-Segmentation/topology.png",
    },
  },
];
