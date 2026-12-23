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
  version?: string;
  initiative?: string;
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
  physicalTopologyImage?: string;
  physicalTopologyCaption?: string;
  baselineMetrics?: { label: string; value: string }[];
  auditFindings?: { id: string; finding: string; classification: string; notes: string }[];
  roadmap?: { version: string; title: string; status: "baseline" | "verified" | "in-progress" | "planned" }[];
  securityDisclosure?: string;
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
    audit?: string;
    roadmap?: string;
    security?: string;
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
    id: "LAB-001",
    slug: "alchemy-guild-corporate-campus-network",
    title: "Alchemy Guild Corporate Campus Network",
    version: "v0.1.0",
    initiative: "The Mission",
    summary:
      "An evolving enterprise campus network simulation designed to develop practical skills in network architecture, switching, routing, infrastructure services, security hardening, and defensive AI research. Originally created before formal Network+ coursework, the project now serves as a documented engineering baseline for continuous improvement.",
    category: "Routing & Switching",
    difficulty: "Intermediate",
    completionStatus: "in-progress",
    publicationStatus: "published",
    environment: "Cisco Packet Tracer (Fictional Educational Simulation)",
    technologies: [
      "Cisco IOS",
      "VLANs",
      "IEEE 802.1Q",
      "SVIs",
      "OSPF",
      "PVST+",
      "IPv4",
      "DNS",
    ],
    baselineMetrics: [
      { label: "Primary Campus Buildings", value: "3" },
      { label: "Campus Core Switches", value: "2" },
      { label: "Main HQ Departmental Access Switches", value: "5" },
      { label: "Addressed Main HQ SVIs", value: "5" },
      { label: "Active Main HQ Trunk Links", value: "5" },
      { label: "Baseline Functional Checks Passed", value: "9 of 10" },
      { label: "Documented Technical Audit Findings", value: "12" },
      { label: "Established OSPF Neighbor Adjacencies", value: "0" },
    ],
    topologyDescription:
      "Three-building simulated campus topology: Main HQ (partially implemented with 5 departmental access switches, 5 addressed SVIs, and 5 active 802.1Q trunks) alongside unfinished Admin Building and Tech Annex segments.",
    topologyImage: "/media/lab-001-logical-topology.png",
    topologyCaption:
      "Logical topology of the Alchemy Guild Corporate Campus Network (v0.1.0 baseline) in Cisco Packet Tracer.",
    physicalTopologyImage: "/media/lab-001-physical-topology.png",
    physicalTopologyCaption:
      "Physical campus layout showing Main HQ, Admin Building, and Tech Annex.",
    observedResults: [
      "Main HQ departmental VLANs, 5 addressed SVIs, and 5 active 802.1Q trunk links operational at baseline.",
      "9 of 10 distinct functional checks passed (limited baseline; does not represent comprehensive campus validation).",
      "Admin Building and Tech Annex remain unfinished in v0.1.0.",
      "0 OSPF neighbor adjacencies established due to confirmed network statement mismatch (CAN-001).",
    ],
    auditFindings: [
      { id: "CAN-001", finding: "OSPF network 10.0.1.0/30 does not match routed interface 10.0.1.5/30", classification: "Confirmed Defect", notes: "Use 10.0.1.4/30 statement in future revision; verify peer configuration and adjacency." },
      { id: "CAN-002", finding: "Gi1/0/7 secondary campus link is access VLAN1", classification: "Incomplete Functionality", notes: "Incomplete routed redundancy; design and validate second uplink." },
      { id: "CAN-003", finding: "Trunks allow VLANs 1–1005", classification: "Configuration Observation", notes: "Review and restrict allowed VLANs according to design." },
      { id: "CAN-004", finding: "Native VLAN1", classification: "Configuration Observation", notes: "Review dedicated native VLAN and peer consistency." },
      { id: "CAN-005", finding: "VLAN29 has no documented purpose or IP", classification: "Configuration Observation", notes: "Investigate; not inherently a fault." },
      { id: "CAN-006", finding: "PVST roots vary with default priorities", classification: "Proposed Design Improvement", notes: "Define intentional root placement; validate convergence." },
      { id: "CAN-007", finding: "No inter-VLAN ACLs in supplied Main HQ config", classification: "Proposed Design Improvement", notes: "Design least-privilege policies; validate permitted and denied flows." },
      { id: "CAN-008", finding: "Original Type 5 enable secret", classification: "Security Hygiene", notes: "Removed from public running/startup configs; original hash omitted." },
      { id: "CAN-009", finding: "Marketing trunk retains access VLAN20 setting", classification: "Configuration Observation", notes: "Review redundant setting; trunk currently operational." },
      { id: "CAN-010", finding: "No DHCP relay on SVIs", classification: "Incomplete Functionality", notes: "Future requirement only if DHCP server is off-subnet." },
      { id: "CAN-011", finding: "DNS A record resolves to unreachable .205", classification: "Confirmed Defect", notes: "Confirmed symptom; likely stale/wrong record, intended .250 not conclusively established." },
      { id: "CAN-012", finding: "Security PC has no configured DNS resolver", classification: "Confirmed Defect", notes: "Confirmed configuration gap; configure appropriate resolver in future services phase." },
    ],
    roadmap: [
      { version: "v0.1.0", title: "Historical baseline", status: "baseline" },
      { version: "v0.2.0", title: "Main HQ remediation", status: "planned" },
      { version: "v0.3.0", title: "Admin Building and Tech Annex", status: "planned" },
      { version: "v0.4.0", title: "Campus OSPF", status: "planned" },
      { version: "v0.5.0", title: "DHCP and DNS services", status: "planned" },
      { version: "v0.6.0", title: "Redundancy and failover", status: "planned" },
      { version: "v0.7.0", title: "Security hardening", status: "planned" },
      { version: "v0.8.0", title: "Network monitoring", status: "planned" },
      { version: "v0.9.0", title: "Defensive AI research", status: "planned" },
      { version: "v1.0.0", title: "Validated campus simulation", status: "planned" },
    ],
    securityDisclosure:
      "Fictional educational simulation under The Mission. Personally configured credentials were removed through manual review and default Cisco simulation credentials were retained; no independent binary credential inspection is claimed. Cisco Packet Tracer does not natively support proposed AI research or all future monitoring requirements.",
    links: {
      repo: "https://github.com/Tmalone1250/network_plus/tree/main/labs/LAB-001-Alchemy-Guild-Campus",
      readme: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-001-Alchemy-Guild-Campus/README.md",
      verification: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-001-Alchemy-Guild-Campus/evidence/baseline-verification.md",
      audit: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-001-Alchemy-Guild-Campus/audits/baseline-technical-audit.md",
      roadmap: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-001-Alchemy-Guild-Campus/ROADMAP.md",
      security: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-001-Alchemy-Guild-Campus/SECURITY.md",
      pkt: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-001-Alchemy-Guild-Campus/packet-tracer/LAB-001_Campus_v0.1.0_Public.pkt",
    },
  },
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
    topologyImage: "/labs/002.png",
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
  {
    id: "LAB-003",
    slug: "ospf-fundamentals-dynamic-routing",
    title: "OSPF Fundamentals & Dynamic Routing",
    initiative: "The Mission",
    summary:
      "Simulated Cisco Packet Tracer lab implementing single-area OSPFv2 (Process 1, Area 0) across two Cisco 2911 routers, two Cisco 2960 access switches, and two endpoint workstations, establishing dynamic routing without static routes and providing a practical foundation for the planned OSPF remediation in LAB-001.",
    category: "Routing & Switching",
    difficulty: "Intermediate",
    completionStatus: "completed",
    publicationStatus: "published",
    completedAt: "December 8, 2026",
    environment: "Cisco Packet Tracer — Educational Simulation",
    technologies: [
      "Cisco IOS",
      "OSPFv2",
      "Area 0",
      "IPv4",
      "ICMP",
      "Traceroute",
      "2911 Routers",
      "2960 Switches",
    ],
    learningObjectives: [
      "Configure single-area OSPFv2 (process 1, Area 0) with explicit router IDs (1.1.1.1 and 2.2.2.2) and wildcard masks.",
      "Suppress unnecessary OSPF hello traffic on LAN-facing interfaces using passive-interface GigabitEthernet0/0.",
      "Verify DR/BDR election (Router1 elected DR; Router2 elected BDR) and FULL neighbor adjacency.",
      "Confirm dynamic route learning (AD 110, cost 2) without any static routes configured.",
      "Build a practical foundation for the planned OSPF remediation in LAB-001 (note: LAB-001 has not yet been remediated).",
    ],
    deviceInventory: [
      {
        device: "Router1",
        model: "Cisco 2911 Router",
        role: "OSPF Router ID 1.1.1.1 (elected DR), gateway for LAN 1 (192.168.10.0/24)",
      },
      {
        device: "Router2",
        model: "Cisco 2911 Router",
        role: "OSPF Router ID 2.2.2.2 (elected BDR), gateway for LAN 2 (192.168.20.0/24)",
      },
      {
        device: "Switch1, Switch2",
        model: "Cisco 2960 Access Switches (2x)",
        role: "Layer 2 access switches connecting endpoint workstations to Router1 and Router2",
      },
      {
        device: "PC1, PC2",
        model: "Endpoint Workstations (2x)",
        role: "Simulated hosts in LAN 1 (192.168.10.0/24) and LAN 2 (192.168.20.0/24)",
      },
    ],
    topologyDescription:
      "Point-to-point /30 transit network (10.0.0.0/30) connecting two Cisco 2911 routers (Router1 and Router2), each serving a dedicated LAN segment via a Cisco 2960 access switch and one endpoint workstation.",
    topologyImage: "/media/lab-003-topology.png",
    topologyCaption:
      "Cisco Packet Tracer topology for LAB-003 showing Router1 (1.1.1.1, DR), Router2 (2.2.2.2, BDR), 10.0.0.0/30 transit link, and LAN 1 / LAN 2 segments.",
    addressingPlan: `LAN 1:    192.168.10.0/24  (Router1 Gi0/0, passive-interface)
LAN 2:    192.168.20.0/24  (Router2 Gi0/0, passive-interface)
Transit:  10.0.0.0/30      (Router1 <-> Router2 OSPF Area 0)`,
    configurationExamples: `! Router1 (Router ID 1.1.1.1 — DR)
router ospf 1
 router-id 1.1.1.1
 passive-interface GigabitEthernet0/0
 network 192.168.10.0 0.0.0.255 area 0
 network 10.0.0.0 0.0.0.3 area 0

! Router2 (Router ID 2.2.2.2 — BDR)
router ospf 1
 router-id 2.2.2.2
 passive-interface GigabitEthernet0/0
 network 192.168.20.0 0.0.0.255 area 0
 network 10.0.0.0 0.0.0.3 area 0`,
    implementationSteps: [
      "Configured IPv4 addressing on Router1 and Router2 for LAN 1 (192.168.10.0/24), LAN 2 (192.168.20.0/24), and the 10.0.0.0/30 transit link.",
      "Verified pre-OSPF cross-LAN connectivity failed (0/8 successful echo requests) with no static routes configured.",
      "Enabled OSPF process 1 on both routers with explicit router IDs (1.1.1.1 and 2.2.2.2) and Area 0 network statements.",
      "Configured passive-interface GigabitEthernet0/0 on both routers to prevent OSPF neighbor formation on LAN segments.",
      "Verified FULL neighbor adjacency, DR/BDR election, dynamic route installation (AD 110, cost 2), and bidirectional ICMP/traceroute.",
    ],
    observedResults: [
      "Pre-OSPF cross-LAN connectivity: 0/8 successful echo requests (no static routes configured).",
      "Post-OSPF cross-LAN connectivity: 8/8 successful echo requests.",
      "Router1 (1.1.1.1) elected DR; Router2 (2.2.2.2) elected BDR with FULL neighbor adjacency on both routers.",
      "Dynamically learned remote LAN routes installed with administrative distance 110 and OSPF cost 2.",
      "Successful bidirectional traceroute through both routers.",
    ],
    troubleshootingIncidents: [
      {
        issue: "OSPF-001: Initial /24 transit subnet corrected to /30",
        symptoms: "Transit link initially configured with a /24 mask instead of a point-to-point /30.",
        diagnosticCommands: ["show ip interface brief", "show running-config"],
        rootCause: "Initial transit subnetting used /24 rather than /30.",
        resolution: "Corrected transit subnet to 10.0.0.0/30 and aligned OSPF wildcard mask (0.0.0.3). Resolved.",
        verification: "Confirmed /30 addressing and OSPF Area 0 adjacency.",
      },
      {
        issue: "OSPF-002: OSPF interface brief reports 0/0 neighbors despite FULL adjacency",
        symptoms: "show ip ospf interface brief displayed 0/0 neighbors while show ip ospf neighbor showed FULL adjacency.",
        diagnosticCommands: ["show ip ospf interface brief", "show ip ospf neighbor", "show ip route ospf"],
        rootCause: "Unresolved simulator display discrepancy (not claimed as a confirmed simulator defect).",
        resolution: "Unresolved, nonblocking — dynamic routing and FULL adjacency functioned normally.",
        verification: "Confirmed 8/8 cross-LAN echo requests and dynamic OSPF routes (AD 110, cost 2).",
      },
      {
        issue: "OSPF-003: CEF disabled on Router1 and enabled on Router2",
        symptoms: "Cisco Express Forwarding state differed between Router1 and Router2.",
        diagnosticCommands: ["show ip cef"],
        rootCause: "Informational observation; no performance comparison was conducted.",
        resolution: "Documented as informational; no configuration change required.",
        verification: "N/A",
      },
    ],
    limitations: [
      "Simulated in Cisco Packet Tracer — Educational Simulation; not production hardware.",
      "LAB-003 provides a practical foundation for the planned OSPF remediation in LAB-001, but LAB-001 has not yet been remediated.",
    ],
    lessonsLearned: [
      "Explicit router IDs (1.1.1.1, 2.2.2.2) and matching /30 wildcard masks (0.0.0.3) keep single-area OSPF predictable.",
      "Using passive-interface on LAN-facing ports prevents unnecessary OSPF hello advertisements toward end-user switches.",
    ],
    links: {
      repo: "https://github.com/Tmalone1250/network_plus/tree/main/labs/LAB-003-OSPF-Fundamentals",
      readme: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-003-OSPF-Fundamentals/README.md",
      verification: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-003-OSPF-Fundamentals/evidence/verification.md",
      troubleshooting: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-003-OSPF-Fundamentals/troubleshooting.md",
      pkt: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-003-OSPF-Fundamentals/packet-tracer/LAB-003_OSPF_Fundamentals.pkt",
      topology: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-003-OSPF-Fundamentals/evidence/topology.png",
    },
  },
  {
    id: "LAB-004",
    slug: "extended-acls-network-access-control",
    title: "Extended ACLs & Network Access Control",
    initiative: "The Mission",
    summary:
      "Cisco Packet Tracer network security lab implementing departmental VLAN segmentation (VLAN 10 IT, VLAN 20 HR, VLAN 30 Servers, Native VLAN 99), restricted 802.1Q trunk allowed lists, SVI inter-VLAN routing, and stateless extended IPv4 ACLs for protocol-specific HTTP and ICMP filtering. Completed with functional validation and documented persistence limitations.",
    category: "Network Security",
    difficulty: "Intermediate",
    completionStatus: "completed",
    publicationStatus: "published",
    completedAt: "December 9, 2026",
    environment: "Cisco Packet Tracer — Educational Simulation",
    technologies: [
      "Cisco IOS",
      "Extended IPv4 ACLs",
      "VLANs",
      "IEEE 802.1Q",
      "SVIs",
      "HTTP",
      "ICMP",
    ],
    learningObjectives: [
      "Segment a simulated enterprise network into VLAN 10 (IT), VLAN 20 (HR), VLAN 30 (Servers), and Native VLAN 99.",
      "Restrict IEEE 802.1Q trunk allowed VLAN lists across three Cisco 2960-24TT access switches and one Cisco 3560-24PS core switch.",
      "Implement stateless extended IPv4 ACLs for protocol-specific HTTP and ICMP filtering.",
      "Validate before-and-after security policy enforcement and observe stateless ACL behavior on return traffic.",
    ],
    deviceInventory: [
      {
        device: "CORE-SW",
        model: "Cisco Catalyst 3560-24PS (Multilayer Switch)",
        role: "Layer 2/3 core hosting SVIs for VLAN 10, VLAN 20, VLAN 30, inter-VLAN routing, and extended ACL enforcement",
      },
      {
        device: "ACCESS-SW-1, ACCESS-SW-2, ACCESS-SW-3",
        model: "Cisco Catalyst 2960-24TT Access Switches (3x)",
        role: "Layer 2 access switches connected via restricted 802.1Q trunks (Native VLAN 99)",
      },
    ],
    vlanAddressing: [
      {
        vlan: "VLAN 10",
        name: "IT",
        subnet: "192.168.10.0/24",
        gateway: "SVI Vlan10",
        ports: "IT departmental access ports",
      },
      {
        vlan: "VLAN 20",
        name: "HR",
        subnet: "192.168.20.0/24",
        gateway: "SVI Vlan20",
        ports: "HR departmental access ports",
      },
      {
        vlan: "VLAN 30",
        name: "Servers",
        subnet: "192.168.30.0/24",
        gateway: "SVI Vlan30",
        ports: "Server segment access ports",
      },
      {
        vlan: "VLAN 99",
        name: "Native",
        subnet: "N/A (Trunk Native VLAN)",
        gateway: "N/A",
        ports: "Restricted 802.1Q trunks",
      },
    ],
    topologyDescription:
      "Simulated campus topology with one Cisco 3560-24PS multilayer core switch connected via restricted 802.1Q trunks (Native VLAN 99) to three Cisco 2960-24TT access switches serving VLAN 10 (IT), VLAN 20 (HR), and VLAN 30 (Servers).",
    topologyImage: "/media/lab-004-topology.png",
    topologyCaption:
      "Cisco Packet Tracer topology for LAB-004 showing the Cisco 3560-24PS core switch, three Cisco 2960-24TT access switches, and VLAN 10/20/30 segments.",
    implementationSteps: [
      "Configured VLAN 10 (IT), VLAN 20 (HR), VLAN 30 (Servers), and Native VLAN 99 across the core and three access switches.",
      "Restricted 802.1Q trunk allowed VLAN lists and verified baseline inter-VLAN connectivity (11/11 tests passed).",
      "Implemented extended IPv4 ACLs (numbered ACL 100 and named ACL definitions) for protocol-specific HTTP and ICMP filtering.",
      "Validated post-ACL security policy enforcement (9/9 tests passed; 20/20 total functional tests) and inspected ACL match counters.",
    ],
    observedResults: [
      "Operator-reported and CLI-supported baseline connectivity: 11/11 tests passed.",
      "Operator-reported and CLI-supported post-ACL security validation: 9/9 tests passed (20/20 total functional tests).",
      "Latest numbered ACL 100 counters: 25 cumulative matches (9 permit-rule matches, 16 deny-rule matches).",
      "Demonstrated stateless extended ACL behavior, including blocked return traffic when asymmetric rules were tested.",
    ],
    troubleshootingIncidents: [
      {
        issue: "ACL-001: Interface ACL reporting & startup-config binding discrepancy",
        symptoms: "Interface reporting did not display the inbound ACL attachment, and while both named and numbered ACL definitions were present in startup-config, the interface binding was absent.",
        diagnosticCommands: ["show access-lists", "show ip interface", "show startup-config"],
        rootCause: "A simulator reporting or configuration representation inconsistency is plausible, but the root cause remains unresolved.",
        resolution: "Numbered ACL 100 nevertheless demonstrated functional enforcement through traffic tests and match counters (25 cumulative matches). Named ACL enforcement was not independently established, and device reboot persistence remains unverified.",
        verification: "Confirmed 9/9 post-ACL security validation tests passed with numbered ACL 100 counters incrementing.",
      },
    ],
    limitations: [
      "Simulated in Cisco Packet Tracer — Educational Simulation; not production-grade security validation or stateful firewall functionality.",
      "Device reboot persistence remains unverified (ACL-001).",
      "Named ACL enforcement was not independently established.",
    ],
    lessonsLearned: [
      "Extended IPv4 ACLs are stateless and evaluate every packet independently, requiring explicit consideration of return-traffic paths.",
      "Restricting 802.1Q trunk allowed VLAN lists reduces unnecessary broadcast propagation across access switches.",
    ],
    links: {
      repo: "https://github.com/Tmalone1250/network_plus/tree/main/labs/LAB-004-Extended-ACLs",
      readme: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-004-Extended-ACLs/README.md",
      verification: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-004-Extended-ACLs/evidence/verification.md",
      troubleshooting: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-004-Extended-ACLs/troubleshooting.md",
      pkt: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-004-Extended-ACLs/packet-tracer/LAB-004-Extended_ALCs_and_NACs.pkt",
      topology: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-004-Extended-ACLs/evidence/topology.png",
    },
  },
  {
    id: "LAB-005",
    slug: "wireless-networking-and-security",
    title: "Wireless Networking & Security",
    initiative: "The Mission",
    summary:
      "Cisco Packet Tracer wireless segmentation and security lab implementing separate Corporate (AG-Corporate, VLAN 10) and Guest (AG-Guest, VLAN 20) SSIDs on 2.4 GHz WPA2-PSK AES, local DHCP pools with .1–.49 exclusions, and stateless extended IPv4 ACL 110 restricting guest access to corporate resources. Completed with documented simulator limitations.",
    category: "Network Security",
    difficulty: "Intermediate",
    completionStatus: "completed",
    publicationStatus: "published",
    completedAt: "December 10, 2026",
    environment: "Cisco Packet Tracer — Educational Simulation",
    technologies: [
      "Cisco IOS",
      "WPA2-PSK AES",
      "2.4 GHz",
      "VLANs",
      "SVIs",
      "DHCP",
      "Extended IPv4 ACL 110",
    ],
    learningObjectives: [
      "Segment wireless corporate (AG-Corporate, channel 1, VLAN 10) and guest (AG-Guest, channel 11, VLAN 20) traffic using WPA2-PSK AES.",
      "Configure local DHCP pools on SW-CORE with .1–.49 address exclusions and verify automatic .50 leases.",
      "Implement stateless extended IPv4 ACL 110 inbound on VLAN 20 to preserve DHCP and restrict guest access to corporate resources.",
      "Distinguish observed CLI evidence from user-reported validation results and document simulator reporting discrepancies.",
    ],
    deviceInventory: [
      {
        device: "SW-CORE",
        model: "Cisco Catalyst 3560-24PS (Multilayer Switch)",
        role: "Core switch hosting VLAN 10/20 SVIs, local DHCP pools, and extended IPv4 ACL 110",
      },
      {
        device: "AP-CORP",
        model: "AccessPoint-PT",
        role: "Corporate wireless access point (AG-Corporate, 2.4 GHz, channel 1, WPA2-PSK AES) on Fa0/1 (VLAN 10)",
      },
      {
        device: "AP-GUEST",
        model: "AccessPoint-PT",
        role: "Guest wireless access point (AG-Guest, 2.4 GHz, channel 11, WPA2-PSK AES) on Fa0/2 (VLAN 20)",
      },
      {
        device: "Laptop-CORP, Laptop-GUEST",
        model: "Wireless Laptops (2x)",
        role: "Simulated corporate and guest wireless endpoints",
      },
    ],
    vlanAddressing: [
      {
        vlan: "VLAN 10",
        name: "Corporate (AG-Corporate)",
        subnet: "192.168.10.0/24",
        gateway: "192.168.10.1 (SVI Vlan10)",
        ports: "Fa0/1 (access VLAN 10) -> AP-CORP; DHCP pool excludes .1–.49",
      },
      {
        vlan: "VLAN 20",
        name: "Guest (AG-Guest)",
        subnet: "192.168.20.0/24",
        gateway: "192.168.20.1 (SVI Vlan20)",
        ports: "Fa0/2 (access VLAN 20) -> AP-GUEST; DHCP pool excludes .1–.49; ACL 110 inbound",
      },
    ],
    topologyDescription:
      "One Cisco 3560-24PS multilayer switch (SW-CORE) connected to two AccessPoint-PT devices (AP-CORP on Fa0/1 in VLAN 10, AP-GUEST on Fa0/2 in VLAN 20) serving two wireless laptops (Laptop-CORP and Laptop-GUEST).",
    topologyImage: "/media/lab-005-topology.png",
    topologyCaption:
      "Cisco Packet Tracer topology for LAB-005 showing SW-CORE, AP-CORP (AG-Corporate, ch 1), AP-GUEST (AG-Guest, ch 11), and wireless clients.",
    implementationSteps: [
      "Configured VLAN 10 (Corporate) on Fa0/1 and VLAN 20 (Guest) on Fa0/2 with SVI gateways 192.168.10.1 and 192.168.20.1 on SW-CORE.",
      "Configured AP-CORP (AG-Corporate, channel 1) and AP-GUEST (AG-Guest, channel 11) using 2.4 GHz WPA2-PSK AES.",
      "Configured local DHCP pools on SW-CORE with .1–.49 excluded per subnet and verified automatic .50 leases (192.168.10.50 and 192.168.20.50).",
      "Applied stateless extended IPv4 ACL 110 inbound on VLAN 20 to permit DHCP and deny guest-to-corporate traffic.",
    ],
    observedResults: [
      "Observed CLI evidence: Two automatic DHCP leases (192.168.10.50 and 192.168.20.50) and matching 2,035-byte running and startup configurations.",
      "Observed CLI evidence: 19 displayed ACL 110 matches (3 DHCP permits, 12 guest-to-corporate denies, 4 remaining guest traffic permits).",
      "User-reported results: 6 baseline connectivity tests passed, 5 post-ACL test outcomes supported by functional observations and ACL counters, and 4 project reopen validation checks confirmed.",
      "Stateless ACL behavior: Corporate-initiated pings to guest clients also fail when guest replies are denied.",
    ],
    troubleshootingIncidents: [
      {
        issue: "WLAN-001: DHCP pool reporting displays 2 excluded addresses instead of 49",
        symptoms: "DHCP pool reporting displayed two excluded addresses instead of the configured 49 per subnet.",
        diagnosticCommands: ["show ip dhcp pool", "show running-config"],
        rootCause: "Reporting discrepancy remains open (not classified as a confirmed physical Cisco IOS defect).",
        resolution: "Initial .50 leases support the intended .1–.49 exclusions, though exhaustive exclusion testing was not performed.",
        verification: "Observed 192.168.10.50 and 192.168.20.50 leases.",
      },
      {
        issue: "WLAN-002: Initial corporate DHCP pool output displayed guest subnet",
        symptoms: "Initial corporate DHCP pool output displayed the guest subnet.",
        diagnosticCommands: ["show ip dhcp pool", "show running-config"],
        rootCause: "Cause unconfirmed.",
        resolution: "Subsequent pool output and running configuration confirmed correct separate subnets. Resolved.",
        verification: "Verified separate 192.168.10.0/24 and 192.168.20.0/24 pools.",
      },
      {
        issue: "WLAN-003: ACL interface binding absent from displayed running/startup configs",
        symptoms: "ACL 110 interface binding is absent from displayed 2,035-byte running/startup configurations despite functional enforcement.",
        diagnosticCommands: ["show running-config", "show startup-config", "show access-lists"],
        rootCause: "Root cause and actual device reboot persistence remain unverified.",
        resolution: "Four project reopen checks passed according to user confirmation.",
        verification: "19 displayed ACL 110 matches (3 permits, 12 denies, 4 remaining permits).",
      },
    ],
    limitations: [
      "Simulated in Cisco Packet Tracer — Educational Simulation; not a stateful firewall.",
      "No external network, internet access, DNS service, physical RF performance, or enterprise wireless authentication (e.g., 802.1X/RADIUS) was tested.",
      "Actual device reboot persistence remains unverified (WLAN-003).",
    ],
    lessonsLearned: [
      "Stateless extended ACLs evaluate return traffic independently, so denying guest-to-corporate traffic also blocks corporate-initiated ICMP echo replies.",
      "Separating corporate and guest SSIDs onto distinct non-overlapping 2.4 GHz channels (1 and 11) and VLANs cleanly isolates broadcast domains.",
    ],
    links: {
      repo: "https://github.com/Tmalone1250/network_plus/tree/main/labs/LAB-005-Wireless-Networking",
      readme: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-005-Wireless-Networking/README.md",
      verification: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-005-Wireless-Networking/evidence/verification.md",
      troubleshooting: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-005-Wireless-Networking/troubleshooting.md",
      pkt: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-005-Wireless-Networking/packet-tracer/LAB-005_Wireless_Networking_and_Security.pkt",
      topology: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-005-Wireless-Networking/evidence/topology.png",
    },
  },
  {
    id: "LAB-006",
    slug: "dhcp-relay-centralized-network-services",
    title: "DHCP Relay & Centralized Network Services",
    initiative: "The Mission",
    summary:
      "Cisco Packet Tracer lab implementing centralized DHCP relay (ip helper-address) on VLAN 10 and VLAN 20 SVIs, centralized DNS resolution (infra.ag.lan) on a dedicated infrastructure server (192.168.30.250), IEEE 802.1Q trunking, and inter-VLAN routing. Completed — Functionally Validated.",
    category: "Network Services",
    difficulty: "Intermediate",
    completionStatus: "completed",
    publicationStatus: "published",
    completedAt: "December 12, 2026",
    environment: "Cisco Packet Tracer — Educational Simulation",
    technologies: [
      "Cisco IOS",
      "DHCP Relay",
      "ip helper-address",
      "DNS",
      "IEEE 802.1Q",
      "VLANs",
      "SVIs",
      "DHCP DORA",
    ],
    learningObjectives: [
      "Migrate from local switch-based DHCP pools to a centralized DHCP and DNS server (192.168.30.250) in VLAN 30 (SERVERS).",
      "Configure ip helper-address on VLAN 10 (IT) and VLAN 20 (HR) SVIs to forward DHCP messages across Layer 3 boundaries.",
      "Resolve Cisco IOS command hierarchy, syntax, and subnet mask versus wildcard mask errors independently.",
      "Validate centralized DNS resolution (infra.ag.lan), configuration persistence, and DHCP renewal.",
    ],
    deviceInventory: [
      {
        device: "SW-CORE",
        model: "Cisco Catalyst 3560-24PS (Multilayer Switch)",
        role: "Layer 2/3 core hosting VLAN 10/20/30 SVIs, 802.1Q trunks, and ip helper-address relay",
      },
      {
        device: "SW-IT, SW-HR, SW-SRV",
        model: "Cisco Catalyst 2960-24TT Access Switches (3x)",
        role: "Layer 2 access switches connected via 802.1Q trunks (Native VLAN 99)",
      },
      {
        device: "SRV-INFRA",
        model: "Dedicated Infrastructure Server",
        role: "Centralized DHCP and DNS server at 192.168.30.250 (VLAN 30) serving infra.ag.lan",
      },
      {
        device: "PC-IT, PC-HR",
        model: "DHCP-Enabled Client PCs (2x)",
        role: "Simulated client workstations in VLAN 10 (IT) and VLAN 20 (HR)",
      },
    ],
    vlanAddressing: [
      {
        vlan: "VLAN 10",
        name: "IT",
        subnet: "192.168.10.0/24",
        gateway: "192.168.10.1 (SVI Vlan10)",
        ports: "ip helper-address 192.168.30.250",
      },
      {
        vlan: "VLAN 20",
        name: "HR",
        subnet: "192.168.20.0/24",
        gateway: "192.168.20.1 (SVI Vlan20)",
        ports: "ip helper-address 192.168.30.250",
      },
      {
        vlan: "VLAN 30",
        name: "SERVERS",
        subnet: "192.168.30.0/24",
        gateway: "192.168.30.1 (SVI Vlan30)",
        ports: "Dedicated infrastructure server at 192.168.30.250",
      },
      {
        vlan: "VLAN 99",
        name: "Native",
        subnet: "N/A (Trunk Native VLAN)",
        gateway: "N/A",
        ports: "802.1Q trunks across SW-CORE and access switches",
      },
    ],
    topologyDescription:
      "One Cisco 3560-24PS multilayer switch (SW-CORE) connected via three operational 802.1Q trunks (Native VLAN 99) to three Cisco 2960-24TT access switches serving two DHCP-enabled client PCs (VLAN 10 IT, VLAN 20 HR) and one dedicated infrastructure server (192.168.30.250 in VLAN 30 SERVERS).",
    topologyImage: "/media/lab-006-topology.png",
    topologyCaption:
      "Cisco Packet Tracer topology for LAB-006 showing SW-CORE (3560-24PS), three 2960-24TT access switches, client PCs, and the centralized DHCP/DNS server (192.168.30.250).",
    implementationSteps: [
      "Configured VLAN 10 (IT), VLAN 20 (HR), VLAN 30 (SERVERS), and Native VLAN 99 with three operational 802.1Q trunks and three routed SVIs.",
      "Recorded learner-reported pre-relay DHCP failure (0/2 successful) prior to relay implementation.",
      "Configured ip helper-address 192.168.30.250 on SVI Vlan10 and SVI Vlan20, and removed residual local DHCP exclusions.",
      "Validated centralized DHCP allocation (2/2 successful), client gateway/DNS assignments, and internal DNS resolution for infra.ag.lan.",
    ],
    observedResults: [
      "Direct CLI evidence: Three operational 802.1Q trunk connections, three operational routed VLAN interfaces, and three directly connected networks.",
      "Learner-reported outcome: Pre-relay DHCP requests 0/2 successful. Screenshot-supported outcome: Post-relay DHCP requests 2/2 successful with correct client gateway and DNS assignments.",
      "Learner-reported outcomes: Five DNS acceptance checks (infra.ag.lan) and save/reopen + DHCP renewal checks reported successful.",
      "Six documented troubleshooting findings covering local-to-centralized DHCP migration, IOS syntax, mask correction, and residual exclusion cleanup.",
    ],
    troubleshootingIncidents: [
      {
        issue: "Initial local DHCP configuration on SW-CORE",
        symptoms: "DHCP was initially configured locally on SW-CORE rather than on the centralized server.",
        diagnosticCommands: ["show running-config", "show ip dhcp pool"],
        rootCause: "Architectural mismatch with centralized network services design.",
        resolution: "Removed local DHCP pools on SW-CORE and migrated DHCP service to 192.168.30.250 with ip helper-address.",
        verification: "Confirmed 2/2 post-relay DHCP leases from the centralized server.",
      },
      {
        issue: "IOS command hierarchy, syntax, and subnet vs. wildcard mask correction",
        symptoms: "IOS rejected commands entered in the wrong configuration mode or with wildcard masks where subnet masks were required.",
        diagnosticCommands: ["show running-config"],
        rootCause: "Command hierarchy and mask syntax errors during initial configuration.",
        resolution: "Corrected configuration mode context and replaced wildcard masks with proper subnet masks.",
        verification: "Commands accepted cleanly in running-config.",
      },
      {
        issue: "Residual local DHCP exclusions & simulator artifacts",
        symptoms: "Residual local DHCP exclusions remained after removing local pools, and an excluded-address counter discrepancy / unused default serverPool artifact was observed.",
        diagnosticCommands: ["show ip dhcp pool", "show running-config"],
        rootCause: "Residual exclusion lines from prior local DHCP setup; excluded-address counter discrepancy remains unexplained.",
        resolution: "Removed residual local DHCP exclusions; retained default serverPool as an unused simulator artifact.",
        verification: "Save/reopen and DHCP renewal checks reported successful.",
      },
    ],
    limitations: [
      "Cisco Packet Tracer simulation rather than production deployment or physical hardware validation.",
      "No independent execution of the published Packet Tracer binary, and no independently captured giaddr or complete DORA packet fields.",
      "Excluded-address counter discrepancy remains unexplained, and default serverPool is retained as an unused simulator artifact (version-specific restrictions remain unverified).",
      "No independent device reboot validation, DHCP snooping, ACL enforcement, or redundancy testing.",
    ],
    lessonsLearned: [
      "DHCPDISCOVER broadcasts do not cross Layer 3 boundaries without ip helper-address configured on each client-facing SVI.",
      "Removing local DHCP pools requires also cleaning up residual ip dhcp excluded-address statements to keep configurations auditable.",
    ],
    links: {
      repo: "https://github.com/Tmalone1250/network_plus/tree/main/labs/LAB-006_DHCP_Relay_and_Centralized_Network_Services",
      readme: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-006_DHCP_Relay_and_Centralized_Network_Services/README.md",
      verification: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-006_DHCP_Relay_and_Centralized_Network_Services/evidence/verification.md",
      troubleshooting: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-006_DHCP_Relay_and_Centralized_Network_Services/troubleshooting.md",
      pkt: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-006_DHCP_Relay_and_Centralized_Network_Services/packet-tracer/LAB-006_DHCP_Relay_and_Centralized_Network_Services.pkt",
      topology: "https://github.com/Tmalone1250/network_plus/blob/main/labs/LAB-006_DHCP_Relay_and_Centralized_Network_Services/evidence/topology.png",
    },
  },
];
