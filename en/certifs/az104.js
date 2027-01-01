/**
 * Version anglaise de certifs/az104/index.html.
 *
 * Seuls les textes sont ici. Le niveau, le type et l'indice de la bonne réponse viennent
 * de la page française : `choices` et `steps` gardent donc le même ordre qu'elle.
 * `code` et `cli` ne sont donnés que si le code français contient des mots français.
 * `accept` s'ajoute aux réponses françaises, qui restent acceptées ; sa première valeur
 * est celle affichée dans la correction.
 * tools/anglais.js arrête le build si une question manque ou ne correspond plus.
 */
module.exports = {
  /* Textes propres à cette page ; les textes communs sont dans en/interface.js. */
  page: {
    "Tape ta réponse pour la plupart des questions — comme si c'était le jour J, sans filet. 5 domaines officiels, 3 niveaux, examen blanc pondéré.":
      "Type your answer for most questions — as on exam day, without a safety net. 5 official domains, 3 levels, weighted mock exam.",
    ">Identités &amp; gouvernance</button>": ">Identities &amp; governance</button>",
    ">Stockage</button>": ">Storage</button>",
    ">Réseau</button>": ">Networking</button>",
    ">Supervision</button>": ">Monitoring</button>",
    "iden:\"Identités & gouvernance\", stor:\"Stockage\"": "iden:\"Identities & governance\", stor:\"Storage\"",
    "net:\"Réseau\", mon:\"Supervision\"": "net:\"Networking\", mon:\"Monitoring\"",
    "Tenant, scope, SKU, redondance, sigles — le socle indispensable":
      "Tenant, scope, SKU, redundancy, acronyms — the essential foundation",
    "az CLI, PowerShell, Bicep/ARM, KQL, JSON de rôle — le format exact de l'examen":
      "az CLI, PowerShell, Bicep/ARM, KQL, role JSON — the exact exam format",
    "≈ 45 questions pondérées sur les 5 domaines officiels, études de cas en fin — comme le jour J":
      "≈ 45 questions weighted across the 5 official domains, case studies at the end — as on exam day",
    "10 labs sur ton abonnement Azure, commandes az fournies": "10 labs on your Azure subscription, az commands provided",
    "Labs guidés — sur ton abonnement Azure": "Guided labs — on your Azure subscription",
    "Chaque lab se termine par la suppression du resource group (<code>az group delete</code>) pour ne rien payer inutilement. Remplace <code>&lt;unique&gt;</code> par un suffixe à toi (les noms de webapp/registry sont mondiaux). Utilise le Cloud Shell du portail ou <code>az login</code> en local.":
      "Each lab ends by deleting the resource group (<code>az group delete</code>) so that you pay nothing unnecessarily. Replace <code>&lt;unique&gt;</code> with a suffix of your own (webapp/registry names are global). Use the portal's Cloud Shell or <code>az login</code> on your machine."
  },

  domaines: {
    "Gouvernance": "Governance",
    "Identités": "Identities",
    "Identités hybrides": "Hybrid identities",
    "Coûts": "Costs",
    "Compte de stockage": "Storage account",
    "Redondance": "Redundancy",
    "Sécurité stockage": "Storage security",
    "Outils": "Tools",
    "Chiffrement": "Encryption",
    "Haute disponibilité": "High availability",
    "Disques": "Disks",
    "Conteneurs": "Containers",
    "Sécurité réseau": "Network security",
    "Connectivité": "Connectivity",
    "Connectivité hybride": "Hybrid connectivity",
    "Routage": "Routing",
    "Répartition de charge": "Load balancing",
    "Accès": "Access",
    "Sortie Internet": "Internet egress",
    "Accès privé": "Private access",
    "Diagnostic": "Diagnostics",
    "Alertes": "Alerts",
    "Logs de plateforme": "Platform logs",
    "Sauvegarde": "Backup",
    "Continuité": "Continuity",
    "Bonnes pratiques": "Best practices",
    "Réplication": "Replication",
    "Métriques": "Metrics",
    "Santé": "Health",
    "Visualisation": "Visualization",
    "Choix de service": "Choosing a service",
    "Conformité": "Compliance",
    "Cycle de vie": "Lifecycle",
    "Dépannage": "Troubleshooting",
    "Choix d'architecture": "Architecture choice",
    "Élasticité": "Elasticity",
    "Supervision": "Monitoring"
  },

  questions: {
    /* ---------- LEVEL 1 ---------- */
    "n1-tenant": {
      q: "Dedicated Microsoft Entra ID directory instance that an organization receives when it signs up for a Microsoft cloud service. What is the term?",
      explain: "The tenant is the identity boundary. A subscription is always attached to exactly ONE tenant, but a tenant can hold several subscriptions." },
    "n1-sub": {
      q: "Billing unit and resource container, attached to a tenant, in which all the resource groups live. What is the term?",
      explain: "Full hierarchy: Management group, then Subscription, then Resource group, then Resource. Each level accepts RBAC roles, Policy and locks, inherited downwards." },
    "n1-mg": {
      q: "Container ABOVE subscriptions that lets you apply a policy or a role to several subscriptions at once. What is it called?",
      explain: "The root management group (Tenant Root Group) is created automatically. Maximum depth: 6 levels, not counting the root or the subscriptions." },
    "n1-rg": {
      q: "Which statement is true of an Azure resource group?",
      choices: ["Each resource belongs to a single resource group", "A resource can belong to several resource groups", "A group only accepts resources from its own region", "A group can be renamed as long as it is empty"],
      explain: "<b>Full answer:</b> A resource belongs to exactly one resource group, and deleting the group deletes everything in it. An RG does have a region (it stores the metadata) but it can contain resources from other regions. An RG can never be renamed. Many resources can be moved from one RG to another, but not all of them." },
    "n1-rbac": {
      q: "Azure authorization model that answers “WHO can do WHAT on WHICH scope”. What is the acronym?",
      explain: "A role assignment brings together three mandatory parts: security principal, role definition and scope." },
    "n1-scope": {
      q: "Term for the boundary to which a role assignment applies (management group, subscription, RG or resource). What is the word?",
      explain: "The 4 RBAC scopes, from broadest to narrowest: management group, subscription, resource group, resource. Inheritance always goes from top to bottom." },
    "n1-owner": {
      q: "What is the difference between the Owner role and the Contributor role?",
      choices: ["Owner can assign roles, Contributor cannot", "Contributor is read-only, Owner can write", "Contributor can assign roles, Owner cannot", "Owner manages billing, Contributor the resources"],
      explain: "<b>Full answer:</b> Owner can delegate access (create role assignments); Contributor manages everything EXCEPT access. Core trio: Reader (read), Contributor (everything except RBAC), Owner (everything plus RBAC). User Access Administrator manages access without being able to manage resources." },
    "n1-uaa": {
      q: "Built-in role that lets you manage other users' access WITHOUT being able to manage the resources themselves. What is its exact name?",
      explain: "Useful for delegating access administration without giving any power over the resources. Owner = Contributor plus User Access Administrator." },
    "n1-mi": {
      q: "Identity created and managed by Azure for a resource (VM, App Service…), which lets it authenticate WITHOUT storing a secret. What is it called?",
      explain: "Two types: system-assigned (tied to the resource's lifecycle, one to one) and user-assigned (a standalone resource, reusable by several resources)." },
    "n1-sp": {
      q: "Identity of an application in an Entra ID tenant, used by scripts and pipelines to authenticate. What is the term?",
      explain: "The app registration is the global object of the application; the service principal is its local instance in a tenant. A managed identity is a service principal managed automatically." },
    "n1-policy": {
      q: "Azure service that enforces rules such as “deny any resource outside West Europe” or “require the CostCenter tag”. What is it called?",
      explain: "Don't mix them up: RBAC says WHO is allowed to act; Azure Policy says WHAT configuration is allowed, even for an Owner." },
    "n1-initiative": {
      q: "Group of several Azure Policy definitions that you assign as a single block. What is the term?",
      explain: "An initiative simplifies assignment and compliance tracking: a single assignment covers dozens of rules from the same framework." },
    "n1-lock": {
      q: "What are the two levels of Azure resource lock?",
      choices: ["CanNotDelete and ReadOnly", "SoftDelete and HardDelete", "CanNotCreate and ReadOnly", "DenyWrite and DenyDelete"],
      explain: "CanNotDelete: you can read and modify, but not delete. ReadOnly: read access only, more restrictive — it even blocks some management operations you would not expect. Locks are inherited downwards." },
    "n1-tag": {
      q: "What is true of Azure tags?",
      choices: ["Resources do not inherit their group's tags", "Resources inherit their group's tags", "Tags are limited to 5 per resource", "Tags replace groups for RBAC"],
      explain: "<b>Full answer:</b> They are name/value pairs that are NOT automatically inherited by child resources. Classic exam point: no automatic inheritance. You enforce inheritance with an Azure Policy using the Modify effect, plus a remediation task for existing resources." },
    "n1-entra-vs-ad": {
      q: "Which statement correctly distinguishes Microsoft Entra ID from Active Directory Domain Services?",
      choices: ["Entra ID is an HTTP directory, without OUs or GPOs", "Entra ID is an AD DS hosted and managed by Microsoft", "Entra ID uses Kerberos and LDAP, like AD DS", "Entra ID manages devices, AD DS cloud identities"],
      explain: "<b>Full answer:</b> Entra ID is a cloud directory based on REST/HTTP, without OUs or GPOs; AD DS uses LDAP and Kerberos with OUs and GPOs. Entra ID has neither organizational units nor group policies. For managed LDAP/Kerberos in Azure, you need Microsoft Entra Domain Services." },
    "n1-connect": {
      q: "Solution based on lightweight agents that synchronizes an on-premises AD to Entra ID, without a dedicated sync server. What is it called?",
      explain: "Cloud Sync: lightweight agents, multi-forest, built-in high availability. Connect Sync (the classic one) is still required for advanced scenarios such as device writeback." },
    "n1-sspr": {
      q: "Feature that lets users reset their password on their own, without calling the help desk. What is the acronym?",
      explain: "SSPR requires an Entra ID P1 license for users (free for cloud-only administrators) and prior registration of authentication methods." },
    "n1-guest": {
      q: "What do you call inviting an external user into your tenant to collaborate on your resources?",
      choices: ["Entra ID B2B", "Entra ID B2C", "Entra Domain Services", "Entra Connect Sync"],
      explain: "B2B = collaboration with partners (Guest accounts in YOUR tenant). B2C = a separate tenant for your consumer customers, with its own user flows." },
    "n1-dyngroup": {
      q: "What is a dynamic group in Entra ID?",
      choices: ["A group whose members come from a rule on their attributes", "A group whose members change roles depending on the time", "A group continuously synchronized from the on-premises AD", "A group whose members choose to join by themselves"],
      explain: "<b>Full answer:</b> A group whose members are continuously recalculated from a rule on attributes, for example department eq Sales. Dynamic membership requires an Entra ID P1 license. A group synchronized from the on-premises AD, on the other hand, can NOT be modified in Entra ID." },
    "n1-au": {
      q: "Entra ID container that lets you delegate the administration of a subset of users, for example the Lyon branch, to a local admin. What is it called?",
      explain: "Administrative units are the conceptual equivalent of AD DS OUs, but only for delegation — never for applying policies." },
    "n1-mfa": {
      q: "Which mechanism enforces an MFA requirement based on conditions such as location, device or target application?",
      choices: ["Conditional Access", "Azure Policy", "Identity Governance", "Privileged Identity Management"],
      explain: "Conditional Access requires Entra ID P1. Security Defaults are free but all or nothing: MFA for everyone, with no fine-tuning." },
    "n1-cost": {
      q: "Cost Management feature that triggers an alert when spending crosses a threshold defined on a scope. What is it called?",
      explain: "A budget alerts, it does not block: Azure never shuts resources down by itself. To act automatically, connect an action group to the alert." },
    "n1-sa": {
      q: "Which services are provided by a StorageV2 Azure storage account?",
      choices: ["Blob, File, Queue and Table", "Blob and SQL Database", "File and Cosmos DB", "Blob, Disk and Cosmos DB"],
      explain: "These are the 4 services of a StorageV2 account. VM managed disks do NOT live in a visible storage account: Azure manages them for you." },
    "n1-container": {
      q: "Grouping unit for blobs in a storage account, equivalent to a root folder. What is the term?",
      explain: "The URL of a blob always follows this pattern: https://account.blob.core.windows.net/container/blob-name" },
    "n1-lrs": {
      q: "What does LRS redundancy guarantee?",
      choices: ["3 copies in a single datacenter of one region", "3 copies spread across 3 availability zones", "6 copies across 2 regions", "1 single copy"],
      explain: "LRS = Locally Redundant Storage: 3 copies in a single datacenter. The cheapest, but it does not survive the loss of the building." },
    "n1-zrs": {
      q: "Redundancy option that spreads 3 synchronous copies across 3 availability zones of the same region. What is the acronym?",
      explain: "ZRS survives the loss of an entire datacenter in the region. GZRS = ZRS in the primary region plus an asynchronous LRS copy in the secondary region." },
    "n1-grs": {
      q: "What is the difference between GRS and RA-GRS?",
      choices: ["RA-GRS lets you read the secondary copy", "RA-GRS lets you write to the secondary copy", "RA-GRS replicates to three regions instead of two", "RA-GRS replicates synchronously, GRS asynchronously"],
      explain: "<b>Full answer:</b> RA-GRS adds READ access to the secondary copy, without waiting for a failover. With GRS, the secondary copy is unreachable until a failover happens. RA-GRS exposes a read endpoint with the -secondary suffix. You NEVER write to the secondary." },
    "n1-tiers": {
      q: "What is the correct order of the blob access tiers, from the highest STORAGE cost to the lowest?",
      choices: ["Hot, Cool, Cold, Archive", "Archive, Cold, Cool, Hot", "Hot, Archive, Cool, Cold", "Cool, Hot, Cold, Archive"],
      explain: "Storage cost goes down from Hot to Archive, but ACCESS cost goes up in the same direction. Archive is offline: you must rehydrate before reading." },
    "n1-archive": {
      q: "Operation required before you can read a blob in the Archive tier. What is the term?",
      accept: ["rehydration", "rehydrate", "rehydrating"],
      explain: "Rehydration with Standard priority (up to 15 h) or High priority (less than one hour for blobs smaller than 10 GB). The Archive tier only exists at blob level, never at account level." },
    "n1-sas": {
      q: "Token added to a storage URL to give access limited in time and permissions, without sharing the account key. What is the acronym?",
      explain: "Three forms: service SAS (one resource), account SAS (several services), and user delegation SAS, signed by Entra ID and therefore the safest." },
    "n1-key": {
      q: "How many access keys does a storage account have, and why?",
      choices: ["Two, to renew one without downtime", "Two, one for reading and one for writing", "Only one, to regenerate if it leaks", "Four, one per storage service"],
      explain: "<b>Full answer:</b> Two, key1 and key2, to allow rotation without service interruption. Rotation pattern: switch the applications to key2, regenerate key1, then the other way round. Any SAS signed by a regenerated key is invalidated immediately." },
    "n1-files": {
      q: "Which protocols does Azure Files expose?",
      choices: ["SMB and NFS", "SMB and iSCSI", "NFS and FTP", "SFTP and WebDAV"],
      explain: "<b>Full answer:</b> SMB and NFS, the latter reserved for the Premium tier. SMB works on Standard and Premium. NFS 4.1 requires the Premium tier (FileStorage type). SFTP exists on the Blob side with Data Lake Gen2, not on the Files side." },
    "n1-filesync": {
      q: "Service that turns an on-premises Windows server into a cache of an Azure Files share, with cloud tiering of cold files. What is it called?",
      explain: "Cloud tiering: rarely used files keep only a local pointer. Components: Storage Sync Service, sync group, cloud endpoint, server endpoint, agent." },
    "n1-azcopy": {
      q: "Command-line utility dedicated to fast bulk copies of data to or from Azure storage. What is it called?",
      explain: "AzCopy for bulk transfers with resume and parallelism; Storage Explorer for graphical browsing; Azure Data Box for terabytes shipped physically." },
    "n1-softdelete": {
      q: "What does soft delete do on a storage account?",
      choices: ["It keeps deleted data for a given period", "It copies deleted data to another region", "It blocks any deletion without an approval", "It keeps every version of a modified file"],
      explain: "<b>Full answer:</b> It keeps deleted data for a configurable retention period, during which you can restore it. It exists for blobs, containers and file shares, each configured separately, with a retention of 1 to 365 days." },
    "n1-versioning": {
      q: "Blob feature that automatically keeps a version of the object on every write or delete. What is the term?",
      explain: "Protection trio to know: soft delete (restore window), versioning (full history), snapshots (one-off manual copies)." },
    "n1-lifecycle": {
      q: "Mechanism of automatic rules that moves a blob to Cool or Archive, or deletes it, after N days without modification. What is it called?",
      explain: "The rules are written in JSON, target prefixes or index tags, and run once a day — it is never instantaneous." },
    "n1-immut": {
      q: "What is an immutability policy (immutable storage) for on a blob container?",
      choices: ["Blocking changes and deletions for a set period", "Keeping a copy of every modified version", "Preventing any change of access tier", "Encrypting the blobs with a customer key"],
      explain: "<b>Full answer:</b> Preventing any modification or deletion for a defined period — the WORM model for compliance. Two forms: time-based retention (fixed duration) and legal hold (until explicitly lifted). WORM means Write Once, Read Many." },
    "n1-sse": {
      q: "What is true of encryption at rest on an Azure storage account?",
      choices: ["It is always on and cannot be disabled", "It is enabled account by account, at creation", "It only covers blobs, not files", "It requires a customer key in Key Vault"],
      explain: "<b>Full answer:</b> It is enabled by default, cannot be disabled, and uses AES-256, with a choice between Microsoft-managed keys and customer keys in Key Vault. Storage Service Encryption is always active. The only choice is who owns the key: Microsoft-managed keys or customer-managed keys." },
    "n1-vmsize": {
      q: "What does the series of a VM size (D, E, F, B, M, N…) indicate?",
      choices: ["Its usage profile", "Its deployment region", "Its redundancy level", "Its hardware generation"],
      explain: "<b>Full answer:</b> Its usage profile: general purpose, memory, compute, burstable, very large memory, GPU. D = general purpose, E = memory optimized, F = compute optimized, B = burstable with CPU credits, M = massive memory, N = GPU, L = storage." },
    "n1-avset": {
      q: "What do the update domains and fault domains of an availability set protect against, respectively?",
      choices: ["Update: planned maintenance; fault: hardware failure", "Update: hardware failure; fault: planned maintenance", "Update: zone outage; fault: region outage", "Update: OS patches; fault: application errors"],
      explain: "<b>Full answer:</b> Update domain: planned maintenance reboots. Fault domain: hardware failures of a rack, power supply or network. By default 5 update domains (up to 20) and 2 fault domains (up to 3). SLA of an availability set: 99.95%." },
    "n1-az": {
      q: "Physically separate datacenter within an Azure region, with independent power, cooling and networking. What is the term?",
      explain: "A supported region has at least 3 of them. SLA of a VM spread across 2 or more zones: 99.99%, versus 99.95% for an availability set." },
    "n1-vmss": {
      q: "Service that deploys and manages a group of identical VMs, with autoscaling. What is the name or acronym?",
      explain: "Two orchestration modes: Uniform (identical VMs from a single model) and Flexible (recommended, mixed VMs spread across fault domains)." },
    "n1-disk": {
      q: "What is special about the temporary disk of an Azure VM?",
      choices: ["Its data disappears on deallocation", "Its data is replicated across three disks", "Its data is included in Azure Backup", "Its data follows the VM when it is resized"],
      explain: "<b>Full answer:</b> Its data is lost on resize, on deallocation or during host maintenance. The temp disk (often D: on Windows, /dev/sdb on Linux) is for the page file or cache, never for data you need to keep." },
    "n1-disktype": {
      q: "Rank the managed disk types from slowest to fastest.",
      choices: ["Standard HDD, Standard SSD, Premium SSD, Premium SSD v2, Ultra Disk", "Standard HDD, Premium SSD, Standard SSD, Ultra Disk, Premium SSD v2", "Standard SSD, Standard HDD, Premium SSD v2, Premium SSD, Ultra Disk", "Standard HDD, Standard SSD, Ultra Disk, Premium SSD, Premium SSD v2"],
      explain: "Ultra Disk and Premium SSD v2 let you set IOPS and throughput INDEPENDENTLY of the size — that is their main benefit." },
    "n1-snapshot": {
      q: "Read-only, point-in-time copy of a managed disk, usable to create a new disk. What is the term?",
      explain: "Snapshot = one disk at time T. Image = a complete VM template, generalized or specialized, used to deploy others." },
    "n1-gallery": {
      q: "Azure service that stores, versions and replicates VM images across regions, with sharing between subscriptions. What is its current name?",
      explain: "Azure Compute Gallery, formerly Shared Image Gallery: Gallery, Image definition, Image version hierarchy, with multi-region and zone-redundant replication." },
    "n1-sysprep": {
      q: "Why generalize a VM (Sysprep on Windows, waagent -deprovision on Linux) before making an image of it?",
      choices: ["To remove the machine-specific identifiers", "To shrink the disk before copying it", "To install the Azure agent on future VMs", "To convert the disk to Premium SSD"],
      explain: "<b>Full answer:</b> To remove the machine identifiers and local accounts, so that each deployed VM is unique. A generalized VM no longer starts: the operation is irreversible. A specialized image keeps the state and the accounts, but is only suitable for identical cloning." },
    "n1-bicep": {
      q: "Azure declarative language with a simplified syntax, which compiles to ARM JSON. What is it called?",
      explain: "Bicep is a transpiler: bicep build produces an ARM template, bicep decompile does the opposite. No state file to manage, unlike Terraform." },
    "n1-appservice": {
      q: "What do you actually pay for in App Service?",
      choices: ["The App Service plan", "Each hosted web app", "The number of HTTP requests", "The CPU time consumed"],
      explain: "<b>Full answer:</b> The App Service plan, that is, the underlying VMs, not the number of web apps it hosts. Several web apps can share the same plan — they then share CPU and RAM. Deployment slots require the Standard tier or higher." },
    "n1-aci": {
      q: "What is the typical use case for Azure Container Instances?",
      choices: ["Running an isolated container, without an orchestrator", "Orchestrating hundreds of containers with autoscaling", "Hosting a private image registry", "Running event-triggered functions"],
      explain: "<b>Full answer:</b> Running an isolated container, quickly and without an orchestrator, billed per second. ACI = one container, done fast. AKS = full Kubernetes orchestration. Container Apps is the serverless middle ground with scale-to-zero and KEDA." },
    "n1-acr": {
      q: "Azure private registry service for container images. What is the acronym?",
      explain: "Three SKUs: Basic, Standard, Premium. Geo-replication, private link and content trust require the Premium SKU." },
    "n1-ext": {
      q: "Small agent you can install on an Azure VM to run a post-deployment script or install an antivirus. What is the term?",
      explain: "Examples: Custom Script Extension, Azure Monitor Agent, DSC, Antimalware. Every extension requires the Azure guest agent to be running in the VM." },
    "n1-spot": {
      q: "What is a Spot VM?",
      choices: ["A cheap VM that Azure can evict at any time", "A cheap VM in exchange for a 3-year commitment", "A VM isolated on a dedicated physical server", "A VM that stops by itself when it is idle"],
      explain: "<b>Full answer:</b> A VM at a heavily reduced price that Azure can evict with 30 seconds' notice when it needs the capacity. Spot suits workloads that tolerate interruption: batch, testing, rendering. No SLA. Eviction policy Deallocate or Delete, with a configurable maximum price." },
    "n1-aks-nodepool": {
      q: "Group of nodes with the same size and configuration within an AKS cluster. What is the term?",
      explain: "The system node pool hosts the system pods and cannot go down to zero nodes; user node pools run the applications and can scale down to zero." },
    "n1-vnet": {
      q: "Which statement is true of an Azure virtual network?",
      choices: ["It is limited to a single region", "It spans all the regions of a subscription", "It contains only one subnet per zone", "It is limited to one availability zone"],
      explain: "<b>Full answer:</b> It is limited to a single region and a single subscription, but can contain several subnets. To connect two VNets, even in different regions or subscriptions, you use peering." },
    "n1-subres": {
      q: "How many IP addresses does Azure reserve in EACH subnet?",
      choices: ["5", "3", "4", "2"],
      explain: "<b>Full answer:</b> 5: the first for the network, three for the gateway and DNS, and the last for broadcast. A /24 therefore offers 251 usable addresses, not 254. The smallest accepted subnet is a /29; /28 is the recommended minimum." },
    "n1-nsg": {
      q: "At which levels can you associate a Network Security Group?",
      choices: ["A subnet and a network interface", "A VNet and a resource group", "A VM and a subnet", "A subscription and a VNet"],
      explain: "If both are present, inbound traffic first goes through the subnet NSG, then the NIC one: both must allow the flow." },
    "n1-asg": {
      q: "Object that groups network interfaces under a logical name, for example WebServers, usable as source or destination in an NSG rule. What is the acronym?",
      explain: "ASGs save you from maintaining IP lists in the rules: you think in terms of application roles. Source and destination must belong to the same VNet." },
    "n1-pip": {
      q: "What is the difference between a Basic and a Standard public IP?",
      choices: ["Standard is closed by default, an NSG must open it", "Standard is open by default, an NSG must close it", "Basic supports zones, Standard does not", "Basic is always static, Standard dynamic"],
      explain: "<b>Full answer:</b> Standard is always static, can be zone-redundant and is CLOSED by default: an NSG must allow the traffic. The Basic SKU is being retired. Golden rule: a Standard IP without an NSG allowing the flow receives NOTHING." },
    "n1-peering": {
      q: "What is true of VNet peering?",
      choices: ["It is not transitive", "It requires a VPN gateway", "It is limited to one region", "It encrypts traffic with IPsec"],
      explain: "<b>Full answer:</b> It is not transitive: if A peers with B and B peers with C, A cannot talk to C. To make transit possible: enable Allow gateway transit on the hub side and Use remote gateways on the spoke side, or go through an NVA or Azure Firewall with UDRs." },
    "n1-vpngw": {
      q: "What is the main difference between a site-to-site VPN and ExpressRoute?",
      choices: ["VPN goes over the Internet, ExpressRoute over a private circuit", "VPN goes over a private circuit, ExpressRoute over the Internet", "VPN offers more bandwidth, ExpressRoute less latency", "VPN connects devices, ExpressRoute connects sites"],
      explain: "<b>Full answer:</b> The S2S VPN goes over the Internet, encrypted with IPsec; ExpressRoute is a dedicated private link that does not cross the public Internet. ExpressRoute brings stable latency, guaranteed bandwidth and a high SLA. It is often paired with an S2S VPN as a backup." },
    "n1-p2s": {
      q: "Type of VPN that connects A SINGLE client device to a VNet, with no network equipment on the local side. What is the term or acronym?",
      explain: "P2S supports OpenVPN, SSTP (Windows only) and IKEv2, with certificate, RADIUS or Entra ID authentication — the latter with OpenVPN only." },
    "n1-udr": {
      q: "Custom route defined in a route table and associated with a subnet to force traffic to an appliance. What is the acronym?",
      explain: "Azure routing priority order: custom route first, then BGP, then system routes. At equal priority, the most specific route wins." },
    "n1-lb": {
      q: "At which OSI layer does Azure Load Balancer operate?",
      choices: ["Layer 4, TCP and UDP", "Layer 7, HTTP and HTTPS", "Layer 3 only", "Layer 2"],
      explain: "Load Balancer = L4. Application Gateway = regional L7 with URL-based routing and WAF. Front Door = global L7. Traffic Manager = DNS." },
    "n1-waf": {
      q: "Application firewall that integrates with Application Gateway or Front Door to block OWASP attacks. What is the acronym?",
      explain: "The WAF relies on the OWASP Core Rule Set, in Detection mode (logging only) or Prevention mode (actual blocking)." },
    "n1-tm": {
      q: "How does Traffic Manager route traffic?",
      choices: ["Through DNS, without seeing the traffic", "Through an HTTP reverse proxy, at layer 7", "Through BGP anycast, closest to the client", "Through an HTTP 302 redirect to the endpoint"],
      explain: "<b>Full answer:</b> Through DNS: it returns the address of the chosen endpoint, and the traffic never goes through it. Important consequence: Traffic Manager failover depends on the clients' DNS TTL. Front Door, on the other hand, is a real L7 proxy on the Microsoft edge network." },
    "n1-dnszone": {
      q: "What is an Azure private DNS zone for?",
      choices: ["Resolving internal names in the linked VNets", "Hosting a domain bought from a registrar", "Encrypting DNS queries sent to the Internet", "Filtering domain names forbidden to the VMs"],
      explain: "<b>Full answer:</b> Resolving internal names within one or more linked VNets, without public exposure. A private DNS zone is linked to VNets through virtual network links. A link with auto-registration automatically registers the VNet's VMs." },
    "n1-bastion": {
      q: "What does Azure Bastion provide?",
      choices: ["RDP and SSH access without a public IP on the VM", "RDP and SSH access filtered by source address", "A point-to-site VPN managed by Microsoft", "A layer 7 firewall in front of the VMs"],
      explain: "<b>Full answer:</b> RDP and SSH access through the portal over HTTPS, without exposing a public IP or opening port 3389 or 22 to the Internet. Bastion requires a subnet named EXACTLY AzureBastionSubnet, /26 or larger (/27 minimum for the Basic SKU)." },
    "n1-natgw": {
      q: "Service that gives a subnet predictable, scalable outbound Internet access, with dedicated public IPs. What is it called?",
      explain: "NAT Gateway removes SNAT port exhaustion and gives a fixed outbound IP, useful for partner allow lists. It takes precedence over all other SNAT methods." },
    "n1-svcep": {
      q: "What is the difference between a service endpoint and a private endpoint?",
      choices: ["The private endpoint gives the service a private IP", "The service endpoint gives the service a private IP", "The private endpoint keeps the service's public IP", "The service endpoint is reachable from on-premises"],
      explain: "<b>Full answer:</b> The service endpoint keeps the service's public IP but restricts access to the VNet; the private endpoint gives the service a PRIVATE IP in your subnet. The private endpoint also works from the on-premises network through VPN or ExpressRoute. The service endpoint does not: it only applies from the VNet." },
    "n1-nw": {
      q: "Set of Azure tools that includes IP flow verify, Next hop, Connection troubleshoot and NSG flow logs. What is the service called?",
      explain: "Network Watcher is regional: you need one instance per region where you want to diagnose. It is enabled automatically when the first VNet of a region is created." },
    "n1-fw": {
      q: "What does Azure Firewall offer that an NSG does not?",
      choices: ["FQDN filtering and centralized logging", "Filtering per network card, closest to the VM", "Layer 2 filtering, before routing", "Stateless filtering, therefore faster"],
      explain: "<b>Full answer:</b> A managed stateful firewall, with FQDN filtering, threat intelligence, DNAT and centralized logging. The NSG filters by IP, port and protocol at subnet or NIC level. Azure Firewall is a central appliance, in its own AzureFirewallSubnet subnet." },
    "n1-monitor": {
      q: "What are the two main types of data collected by Azure Monitor?",
      choices: ["Metrics and logs", "Traces and alerts", "Events and costs", "Probes and reports"],
      explain: "<b>Full answer:</b> Metrics, numeric time series, and logs, structured records queried in KQL. Platform metrics are kept for 93 days and are free; logs go to a Log Analytics workspace and are billed on ingestion, then on retention." },
    "n1-law": {
      q: "Azure resource that stores the logs collected by Azure Monitor and lets you query them. What is it called?",
      explain: "A workspace has a region and a retention: 30 days included, up to 730 days interactive, and up to 12 years archived." },
    "n1-kql": {
      q: "Query language for logs in Azure Monitor and Microsoft Sentinel. What is the acronym?",
      explain: "Basic syntax: Table, then where, then summarize by, then project, then order by. The pipe chains the operators." },
    "n1-actiongroup": {
      q: "Azure Monitor object that defines WHO is notified and WHAT is triggered when an alert fires. What is it called?",
      explain: "An action group combines notifications (email, SMS, push, voice) and actions (webhook, Logic App, Function, runbook, ITSM). It can be reused by several alerts." },
    "n1-activitylog": {
      q: "What does a subscription's Activity Log contain?",
      choices: ["Management plane operations", "The application logs of the VMs", "Performance metrics", "Entra ID user sign-ins"],
      explain: "<b>Full answer:</b> Management plane operations: who created, modified or deleted which resource, when and from where. Built-in retention of 90 days. To go further, export it through a diagnostic setting to a workspace, a storage account or an Event Hub." },
    "n1-diagsetting": {
      q: "Configuration to create on a resource to send its logs and metrics to Log Analytics, a storage account or an Event Hub. What is it called?",
      explain: "Without a diagnostic setting, resource logs are NOWHERE: they are not collected by default, unlike the Activity Log and platform metrics." },
    "n1-ama": {
      q: "The current single agent for collecting logs and metrics in Azure, hybrid and Arc VMs, driven by collection rules. What is it called?",
      explain: "AMA replaces the old Log Analytics Agent, retired since August 2024. It is configured exclusively through Data Collection Rules." },
    "n1-dcr": {
      q: "Object that describes WHAT to collect and WHERE to send it for the Azure Monitor Agent. What is the acronym?",
      explain: "A DCR is associated with resources. The same VM can receive several DCRs: their collections add up." },
    "n1-rsv": {
      q: "Azure resource that stores Azure Backup recovery points for VMs and workloads. What is it called?",
      explain: "The Recovery Services vault covers VMs, SQL in VMs, Azure Files and Site Recovery. The Backup vault, more recent, covers disks, blobs, PostgreSQL and Kubernetes." },
    "n1-rpo": {
      q: "What do RPO and RTO mean?",
      choices: ["RPO: data loss; RTO: outage duration", "RPO: outage duration; RTO: data loss", "RPO: test frequency; RTO: test duration", "RPO: recovery cost; RTO: detection time"],
      explain: "<b>Full answer:</b> RPO = the amount of data you accept to lose; RTO = the acceptable time before the service is back. RPO drives the frequency of backups or replication; RTO drives the restore or failover strategy." },
    "n1-asr": {
      q: "Azure service that continuously replicates VMs to another region to allow a failover in case of disaster. What is it called?",
      explain: "ASR is for business continuity, with an RPO of a few seconds. Azure Backup is for point-in-time restores, with an RPO of a few hours. The two complement each other." },
    "n1-updmgr": {
      q: "Current service that assesses and deploys OS patches on Azure and Arc VMs, with scheduled maintenance windows. What is it called?",
      explain: "Azure Update Manager replaces Azure Automation's Update Management, retired in August 2024. It no longer depends on a Log Analytics workspace." },
    "n1-advisor": {
      q: "In which categories does Azure Advisor make recommendations?",
      choices: ["Reliability, security, performance, operations, cost", "Compliance, identity, network, storage, compute", "Availability, latency, errors, saturation, traffic", "Cost, quotas, billing, reservations, licenses"],
      explain: "These are the five pillars of the Well-Architected Framework. Advisor is free and reads the actual configuration of your resources." },

    /* ---------- LEVEL 2 ---------- */
    "n2-rbac-deny": {
      q: "A user has the Contributor role on the subscription and a Deny assignment from an Azure Blueprint on an RG. What happens in that RG?",
      choices: ["The deny wins", "The role wins, since its scope is broader", "The more recent of the two wins", "Access is reduced to read-only"],
      explain: "<b>Full answer:</b> The deny wins: deny assignments always come before role assignments. Azure evaluation order: deny assignment first, then the sum of the role assignments. RBAC is additive — there is no “deny” that you could write yourself in a regular role." },
    "n2-rbac-notactions": {
      q: "In a custom role definition, what is NotActions for?",
      choices: ["Subtracting operations from the Actions list", "Denying an action, even if another role grants it", "Listing the data plane operations", "Declaring the scopes where the role is forbidden"],
      explain: "<b>Full answer:</b> Subtracting operations from the Actions list — it is NOT a deny that overrides another role. NotActions removes permissions INSIDE this role. If another role grants the action, the user gets it anyway: RBAC is additive." },
    "n2-custom-role-scope": {
      q: "Where is a custom role definition stored, and where can it be assigned?",
      choices: ["In the tenant, assignable only to AssignableScopes", "In the tenant, assignable anywhere without limits", "In the subscription, assignable only to its groups", "In the resource group where it was created"],
      explain: "<b>Full answer:</b> It is stored in the Entra ID tenant and can only be assigned in the scopes listed in AssignableScopes. AssignableScopes defines where the role can be used. Limit: 5000 custom roles per tenant (2000 for Azure China 21Vianet)." },
    "n2-role-limit": {
      q: "What is the maximum number of Azure role assignments per subscription? Give the number.",
      accept: ["4000", "4,000"],
      explain: "Limit of 4000 role assignments per subscription (2000 per management group). The trick to get around it: assign to groups, not to individual users." },
    "n2-policy-effects": {
      q: "Which Azure Policy effect ADDS or MODIFIES a property of the resource instead of simply blocking?",
      choices: ["Append and Modify", "Deny", "Audit", "EnforceOPAConstraint"],
      explain: "Append adds fields at creation; Modify adds, updates or removes properties or tags and supports remediation of existing resources; DeployIfNotExists deploys a related resource." },
    "n2-policy-remediation": {
      q: "Which policy effects need a remediation task AND a managed identity on the assignment?",
      choices: ["DeployIfNotExists and Modify", "Deny and Append", "AuditIfNotExists and Audit", "Append and DenyAction"],
      explain: "Both effects modify resources: Azure needs an identity to act on your behalf, with the right roles on the remediation scope." },
    "n2-policy-eval": {
      q: "When does a new policy assignment evaluate resources that ALREADY exist?",
      choices: ["At the next compliance cycle, about every 24 h", "Immediately, as soon as the assignment is saved", "Never: only new resources are evaluated", "The next time each resource is modified"],
      explain: "<b>Full answer:</b> During the compliance evaluation cycle, about every 24 hours — or immediately if you trigger a manual scan. The Deny effect does not break existing resources retroactively: it blocks future creations and updates, while existing resources simply show up as non-compliant." },
    "n2-policy-exclusion": {
      q: "What is the difference between a scope exclusion and an exemption in Azure Policy?",
      choices: ["An exclusion removes the scope, an exemption waives it", "An exclusion is temporary, an exemption permanent", "An exclusion targets a user, an exemption a resource", "An exclusion disables the policy, an exemption deletes it"],
      explain: "<b>Full answer:</b> An exclusion removes the scope from the assignment; an exemption keeps the scope but waives it, with an expiration date and a justification. An exemption is traceable and expires — it is the one auditors expect. Two categories: Waiver (you accept the risk) and Mitigated (the risk is handled another way)." },
    "n2-mg-limit": {
      q: "What is the maximum depth of the management group hierarchy, not counting the root level? Give the number.",
      accept: ["6", "6 levels", "six"],
      explain: "6 levels deep, not counting the Tenant Root Group or the subscription level. Global limit: 10,000 management groups per tenant." },
    "n2-move-sub": {
      q: "What should you check before moving a resource to another subscription?",
      choices: ["That both subscriptions are in the same tenant", "That both subscriptions are in the same region", "That the resource is stopped during the move", "That the target subscription contains no resources"],
      explain: "<b>Full answer:</b> That the resource type supports the move, that source and target are in the SAME tenant, and that no lock is blocking it. During the move, the source resource group AND the target group are locked for writes. To change tenants, you must transfer the entire subscription." },
    "n2-tag-limit": {
      q: "What is the maximum number of tags on an Azure resource? Give the number.",
      explain: "50 tags per resource or resource group. Name: 512 characters maximum; value: 256 characters. Tag names are not case-sensitive." },
    "n2-lock-inherit": {
      q: "A subscription has a ReadOnly lock. What happens if you try to create a VM in one of its resource groups?",
      choices: ["The creation fails", "The creation succeeds with a warning", "The creation succeeds for an Owner", "The creation succeeds, but no later change is possible"],
      explain: "<b>Full answer:</b> The creation fails: locks are inherited downwards and the most restrictive one applies. An inherited lock cannot be cancelled by a child scope. Only a user with Microsoft.Authorization/locks/delete (Owner or UAA) can remove it." },
    "n2-sspr-methods": {
      q: "How many authentication methods does Entra ID require by default for SSPR, and which ones?",
      choices: ["Only one, configurable up to two", "Two, with no change possible", "Three, including a mobile app", "None, a simple email is enough"],
      explain: "<b>Full answer:</b> By default one required method, configurable up to two, among email, mobile, office phone, security questions and Authenticator. Security questions can only be used by end users, never by administrators. Administrator roles require at least two strong methods." },
    "n2-entra-editions": {
      q: "Which feature requires at least Entra ID P2 (and not P1)?",
      choices: ["Privileged Identity Management", "Location-based Conditional Access", "Dynamic membership groups", "Password writeback"],
      explain: "<b>Full answer:</b> Privileged Identity Management and the Identity Protection risk policies. P1: Conditional Access, dynamic groups, SSPR with writeback, Entra Connect Health. P2 adds PIM, Identity Protection and access reviews." },
    "n2-pim": {
      q: "Entra ID P2 feature that makes an administrator role “eligible” rather than permanent, with time-limited activation and a justification. What is the acronym?",
      explain: "PIM applies the just-in-time principle: the role is active only during the requested window, with optional approval and MFA, and everything is logged." },
    "n2-guest-invite": {
      q: "Which built-in role is enough to invite Guest users without being able to manage the other directory objects?",
      choices: ["Guest Inviter", "User Administrator", "Global Administrator", "Directory Readers"],
      explain: "By default, all members can invite guests. You can restrict this behavior in the external collaboration settings, down to reserving invitations for the Guest Inviter role." },
    "n2-selfservice-group": {
      q: "Which types of Entra ID groups exist and what are they for?",
      choices: ["Security for permissions, Microsoft 365 for collaboration", "Security for collaboration, Microsoft 365 for permissions", "Security for VMs, Distribution for RBAC", "Security for the cloud, Microsoft 365 for on-premises AD"],
      explain: "<b>Full answer:</b> Security (permissions and RBAC) and Microsoft 365 (collaboration: shared mailbox, SharePoint, Teams). Microsoft 365 groups can also carry permissions, but security groups are preferred for RBAC. Only security groups can be role-assignable." },
    "n2-cost-scope": {
      q: "Which actions really reduce the bill of a stable production Azure VM running 24/7?",
      choices: ["A reservation, with the Azure Hybrid Benefit", "A switch to Spot, with an eviction policy", "A CostCenter tag and a budget with an alert", "A shutdown from the OS every night"],
      explain: "<b>Full answer:</b> A 1- or 3-year reservation, plus the Azure Hybrid Benefit if you have Windows Server licenses with Software Assurance. Reservations and savings plans commit you for a period in exchange for a discount. Hybrid Benefit reuses Windows Server or SQL Server licenses you already pay for." },
    "n2-budget-action": {
      q: "An Azure budget reaches 100% of its threshold. What does Azure do automatically?",
      choices: ["It only sends the configured notifications", "It stops the VMs of the subscription", "It blocks the creation of new resources", "It downsizes the most expensive resources"],
      explain: "<b>Full answer:</b> Nothing more than sending the configured notifications — the resources keep running. Classic trap. To act, connect the budget alert to an action group that calls an Automation runbook or a Logic App." },
    "n2-resource-provider": {
      q: "A resource creation fails with “The subscription is not registered to use namespace Microsoft.ContainerService”. What should you do?",
      choices: ["Register the resource provider on the subscription", "Request a quota increase for this service", "Get the Owner role on the subscription", "Choose a region where the service exists"],
      explain: "Command: az provider register --namespace Microsoft.ContainerService. Registration is at subscription level and can take a few minutes." },
    "n2-arm-mode": {
      q: "What is the difference between an ARM deployment in Incremental mode and in Complete mode?",
      choices: ["Complete deletes what is not in the template", "Incremental deletes what is not in the template", "Complete recreates every resource in the template", "Incremental ignores resources already created"],
      explain: "<b>Full answer:</b> Incremental leaves resources missing from the template untouched; Complete DELETES from the resource group everything that is not in it. Incremental is the default mode. Complete is dangerous: it makes the resource group an exact mirror of the template." },
    "n2-sa-name": {
      q: "What are the naming constraints of an Azure storage account?",
      choices: ["3 to 24 characters, lowercase letters and digits", "3 to 63 characters, lowercase letters, digits and hyphens", "1 to 15 characters, letters and digits", "3 to 24 characters, lowercase letters and hyphens"],
      explain: "<b>Full answer:</b> 3 to 24 characters, lowercase letters and digits only, unique worldwide. The name becomes a public DNS subdomain: account.blob.core.windows.net. Hence the worldwide uniqueness and the absence of uppercase letters and hyphens." },
    "n2-sa-limit": {
      q: "What is the maximum capacity of a standard Azure storage account? Give the number in PiB (pebibytes).",
      accept: ["5", "5 PiB", "5 PB"],
      explain: "5 PiB per standard storage account, with a maximum of 20,000 IOPS. Beyond that, you must spread the data across several accounts." },
    "n2-blob-types": {
      q: "Which blob type do you use for logs to which lines are continuously added?",
      choices: ["Append blob", "Block blob", "Page blob", "Sparse blob"],
      explain: "Block blob: regular files and objects (default). Append blob: added at the end, ideal for logs. Page blob: random access, used by unmanaged VM disks." },
    "n2-access-level": {
      q: "What are the possible public access levels on a blob container?",
      choices: ["Private, Blob and Container", "Private, Public and Shared", "Read, List and Write", "Anonymous, SAS and RBAC"],
      explain: "<b>Full answer:</b> Private (no anonymous access), Blob (anonymous read of blobs), Container (anonymous read of blobs AND listing of the container). For some time now, anonymous access has been disabled at account level by default (allowBlobPublicAccess set to false): you must allow it at account level BEFORE setting the container." },
    "n2-sas-revoke": {
      q: "How do you immediately revoke a service SAS that has already been handed out, without waiting for it to expire?",
      choices: ["Regenerate the key that signed it", "Change the tier of the blob", "Remove its user's RBAC role", "Rename the target container"],
      explain: "<b>Full answer:</b> Regenerate the account key that signed it, or delete the stored access policy it is linked to. That is why you link a service SAS to a stored access policy: it becomes revocable and modifiable without touching the account keys." },
    "n2-sas-udel": {
      q: "What is the main advantage of a user delegation SAS?",
      choices: ["It is signed by an Entra ID identity, without an account key", "It is signed by the account key, but never expires", "It covers all the services of the account with a single URL", "It stays valid even if the user's role is removed"],
      explain: "<b>Full answer:</b> It is signed with Entra ID credentials and not with the account key, so it is traceable and can be revoked by removing the role. It requires the Storage Blob Data Contributor role (or equivalent) and the generateUserDelegationKey permission. Maximum duration: 7 days." },
    "n2-firewall-sa": {
      q: "You enable the firewall of a storage account and allow only one VNet. What happens to a valid SAS used from the Internet?",
      choices: ["Access is denied", "Access is granted, as the SAS overrides the firewall", "Access is granted as read-only", "Access is denied and the SAS is revoked"],
      explain: "<b>Full answer:</b> Access is denied: the network firewall is evaluated BEFORE SAS or RBAC authorizations. Evaluation order: network firewall, then authorization (key, SAS or RBAC). Don't forget the “Allow trusted Microsoft services” exception for Backup or Monitor." },
    "n2-tier-change": {
      q: "Which billing rule applies when you move a blob from Hot down to Cool before the minimum retention period?",
      choices: ["Early deletion fees apply", "No fee, changing tiers is free", "The change is refused until the period ends", "The Hot rate still applies for 180 days"],
      explain: "<b>Full answer:</b> Early deletion fees are charged: 30 days minimum for Cool, 90 for Cold, 180 for Archive. Numbers to remember: Cool 30 days, Cold 90 days, Archive 180 days. That is what makes an overly aggressive lifecycle policy counterproductive." },
    "n2-file-quota": {
      q: "What is the maximum size of an Azure Files share, and under what condition?",
      choices: ["100 TiB, with large file shares enabled", "5 TiB, whatever the configuration", "100 TiB, only with GRS redundancy", "1 PiB, with a Premium account"],
      explain: "<b>Full answer:</b> 100 TiB, provided you enable large file shares on a Standard account (LRS or ZRS only); Premium supports it natively. Without large file shares, the limit stays at 5 TiB. Careful: the option is not available on GRS or GZRS accounts." },
    "n2-file-auth": {
      q: "Which authentication methods does Azure Files support for SMB?",
      choices: ["The account key and Kerberos", "The account key and OAuth 2.0", "A client certificate and a SAS", "A SAS and the server's SSH key"],
      explain: "<b>Full answer:</b> The storage account key, on-premises AD DS, Microsoft Entra Domain Services, and Entra Kerberos for Entra-joined devices. With an AD identity, NTFS permissions apply at file level, and RBAC manages the share level: the two layers add up." },
    "n2-file-port": {
      q: "Which TCP port must be open for outbound traffic to mount an Azure Files share over SMB? Give the number.",
      explain: "Port 445 is very often blocked by ISPs and corporate firewalls — it is THE no. 1 cause of mount failures. Alternatives: VPN, ExpressRoute or a private endpoint." },
    "n2-filesync-tier": {
      q: "How do you configure cloud tiering in Azure File Sync?",
      choices: ["With a free space percentage and a date rule", "With a maximum cache size in gigabytes", "With a quota assigned to each user", "With a list of file extensions to exclude"],
      explain: "<b>Full answer:</b> With a percentage of free space to maintain on the volume and/or a date policy on files not accessed for N days. Tiered files become pointers (reparse points). Never run an antivirus that scans the whole volume: it would recall everything from the cloud." },
    "n2-azcopy-sync": {
      q: "What is the difference between azcopy copy and azcopy sync?",
      choices: ["sync only transfers the differences", "sync transfers in both directions", "sync does not support blobs", "sync moves files instead of copying them"],
      explain: "<b>Full answer:</b> copy transfers the files; sync compares source and destination and only transfers the differences, with a deletion option. azcopy sync is similar to rsync. For a one-off bulk transfer, copy with --recursive is more direct." },
    "n2-blob-restore": {
      q: "What are the prerequisites for using point-in-time restore on block blobs?",
      choices: ["Soft delete, versioning and the change feed", "Soft delete, GRS and a Recovery Services vault", "Versioning, immutability and a Premium account", "The change feed, snapshots and a backup vault"],
      explain: "<b>Full answer:</b> Soft delete, versioning and the change feed must be enabled on the account. The change feed is the ordered log of changes that makes reconstruction possible. Point-in-time restore only works on the block blobs of a standard GPv2 account." },
    "n2-object-repl": {
      q: "What does object replication between two storage accounts let you do?",
      choices: ["Copy block blobs to another account, asynchronously", "Synchronize two accounts in both directions, continuously", "Replicate file shares between two regions", "Fail over automatically to the target account in an outage"],
      explain: "<b>Full answer:</b> Asynchronously copy block blobs from a source container to a target container, possibly in another region, with rules by prefix. Prerequisites: versioning and change feed on the source account, versioning on the target. Useful to bring data closer to readers or to separate processing and archiving." },
    "n2-sftp-blob": {
      q: "What is the prerequisite for enabling SFTP on an Azure storage account?",
      choices: ["The hierarchical namespace enabled", "A Premium FileStorage account", "GZRS redundancy", "A dedicated private endpoint"],
      explain: "<b>Full answer:</b> The hierarchical namespace (Data Lake Storage Gen2) must be enabled on the account. The hierarchical namespace is enabled when the account is CREATED and can no longer be removed afterwards. It brings real directories and POSIX ACLs." },
    "n2-storage-rbac": {
      q: "A user has the Contributor role on a storage account. Can they read the content of the blobs through Entra ID?",
      choices: ["No: this role does not cover the data plane", "Yes: this role also covers the data plane", "Yes, but only from the portal", "No: only the Owner role reads blobs"],
      explain: "<b>Full answer:</b> No: Contributor gives the management plane, not the data plane. You need a Storage Blob Data Reader or Contributor role. The management plane / data plane distinction is tested a lot. Contributor can however read the account KEYS and access the data that way — hence the value of disabling key authentication." },
    "n2-vm-resize": {
      q: "You want to resize a VM to a size that is not in the proposed list. What should you do?",
      choices: ["Deallocate the VM", "Recreate the VM in another region", "Increase the vCPU quota", "Convert the disks to Ultra"],
      explain: "<b>Full answer:</b> Deallocate the VM: the target size may not be available on the current hardware cluster, and deallocating lets Azure place it elsewhere. A running VM can only be resized within the size family of its host cluster. After deallocation, the region's whole catalog becomes available." },
    "n2-vm-stop": {
      q: "What is the difference between shutting down a VM from the OS and “Stop (Deallocate)” from the portal?",
      choices: ["Only deallocation stops compute billing", "Only an OS shutdown stops compute billing", "Deallocation deletes the OS disk and the private IP", "An OS shutdown frees the hardware, without delay"],
      explain: "<b>Full answer:</b> An OS shutdown leaves the VM allocated and therefore billed; Deallocate frees the hardware and stops compute billing. In both cases, managed disks are still billed. A dynamic public IP is lost on deallocation, a static IP is kept." },
    "n2-vm-avset-move": {
      q: "Can you add an existing VM to an availability set after it has been created?",
      choices: ["No: you must recreate the VM from its disks", "Yes, after deallocating it", "Yes, while it runs, if the size is available", "No: you must first convert the VM to a scale set"],
      explain: "<b>Full answer:</b> No: availability set membership is decided at creation. You must recreate the VM from its disks. Same logic for availability zones: the zone is set at creation. You recreate the VM from a snapshot or from the existing OS disk." },
    "n2-vm-quota": {
      q: "A VM deployment fails with “Operation could not be completed as it results in exceeding approved quota”. What should you do?",
      choices: ["Request a quota increase for that family", "Delete the VMs already deallocated", "Re-register the Compute resource provider", "Choose a smaller OS disk"],
      explain: "<b>Full answer:</b> Request a vCPU quota increase for that size family in that region, through a support request. vCPU quotas are per region AND per size family (for example Standard DSv3 Family). A VM that is stopped but not deallocated still consumes its quota." },
    "n2-vmss-orchestration": {
      q: "What is the main difference between Uniform and Flexible orchestration of a scale set?",
      choices: ["Uniform: identical VMs; Flexible: individual VMs", "Uniform: individual VMs; Flexible: identical VMs", "Uniform: Linux only; Flexible: Windows and Linux", "Uniform: no autoscale; Flexible: with autoscale"],
      explain: "<b>Full answer:</b> Uniform manages identical VMs from a single model; Flexible manages individual VMs, possibly of different sizes, spread across fault domains. Flexible is the recommended mode today: the instances are real VMs that you manage individually, which lets you mix Spot and on-demand." },
    "n2-vmss-scalein": {
      q: "What is the default scale-in policy of a VMSS, and what does it do?",
      choices: ["Default: balances the zones, then removes the highest ID", "OldestVM: removes the oldest, without balancing the zones", "NewestVM: removes the newest, without balancing the zones", "Default: removes the VM with the lowest CPU"],
      explain: "<b>Full answer:</b> Default: it first balances across zones, then across fault domains, and deletes the VM with the highest ID. Three policies: Default, NewestVM and OldestVM. To protect a specific instance, use scale-in protection." },
    "n2-autoscale-cooldown": {
      q: "What is the cool-down period for in an autoscale rule?",
      choices: ["Waiting for the effect of the previous scaling", "Letting the instance finish its current requests", "Delaying the start of the application", "Smoothing the metric over a longer period"],
      explain: "<b>Full answer:</b> Preventing a new trigger for N minutes, while the metric catches up with the effect of the previous scaling. Without a cool-down, you get flapping: the metric has not had time to come back down and autoscale keeps adding instances. Default value: 5 minutes." },
    "n2-disk-cache": {
      q: "Which cache setting does Azure recommend for a data disk hosting the log files of a write-intensive database?",
      choices: ["None", "ReadOnly", "ReadWrite", "WriteThrough"],
      explain: "<b>Full answer:</b> None: the read cache does not help and the write cache adds a risk on intensive sequential writes. Usual rule: OS disk in ReadWrite, database data disk in ReadOnly (data files) and None (log files)." },
    "n2-disk-expand": {
      q: "What is true of resizing an Azure managed disk?",
      choices: ["You can expand it, never shrink it", "You can expand and shrink it live", "You can only resize a Premium SSD", "You must create a new disk each time"],
      explain: "<b>Full answer:</b> You can only EXPAND it, never shrink it, and you usually have to deallocate the VM for an OS disk. After expanding it on the Azure side, you still have to extend the partition in the OS (diskpart / Disk Management on Windows, resize2fs or xfs_growfs on Linux)." },
    "n2-disk-shared": {
      q: "How do you attach the same managed disk to several VMs at the same time?",
      choices: ["By enabling shared disks (maxShares > 1)", "By mounting the same snapshot on each VM", "By placing the VMs in an availability set", "By setting the disk cache to ReadWrite"],
      explain: "<b>Full answer:</b> Enable shared disks (maxShares greater than 1), available on Premium SSD, Premium SSD v2 and Ultra, for clusters with a cluster manager. Shared disks are for failover clusters (Windows Server Failover Cluster, SQL Server FCI) that handle SCSI persistent reservations themselves." },
    "n2-ade": {
      q: "What is the difference between Azure Disk Encryption and platform-side encryption of managed disks?",
      choices: ["ADE encrypts in the OS, SSE at storage level", "ADE encrypts at storage level, SSE in the OS", "ADE is always on, SSE is enabled on demand", "ADE encrypts the temporary disk, SSE the data"],
      explain: "<b>Full answer:</b> ADE encrypts INSIDE the guest OS with BitLocker or dm-crypt and requires a Key Vault; platform encryption (SSE) is applied by Azure and always on. SSE is on by default and free. ADE adds a layer in the guest, useful for some compliance requirements, but complicates snapshots and restores." },
    "n2-vm-backup-agent": {
      q: "Which component does Azure Backup install in an Azure VM during the first backup?",
      choices: ["The VMSnapshot extension", "The MARS agent", "The Mobility service", "The Azure Monitor Agent"],
      explain: "<b>Full answer:</b> The VMSnapshot extension, which relies on VSS on Windows and on pre/post scripts on Linux for application consistency. The MARS agent is for backing up files or folders from a physical machine or a VM outside Azure, not the whole Azure VM." },
    "n2-appservice-tiers": {
      q: "From which App Service tier do you get deployment slots, autoscale and backups?",
      choices: ["Standard", "Basic", "Shared", "Premium v3"],
      explain: "Free and Shared have no SLA. Basic brings dedicated instances and manual scaling, but neither slots nor autoscale. Isolated adds the App Service Environment in your VNet." },
    "n2-appservice-scale": {
      q: "What is the difference between scale up and scale out in App Service?",
      choices: ["Scale up changes the tier, scale out adds instances", "Scale up adds instances, scale out changes the tier", "Scale up adds slots, scale out adds regions", "Scale up is automatic, scale out is manual"],
      explain: "<b>Full answer:</b> Scale up changes the plan's tier (more CPU and RAM per instance); scale out increases the NUMBER of instances. Scale out is driven manually or by autoscale, based on a metric or a schedule. All the apps in the plan follow the same scaling." },
    "n2-aks-upgrade": {
      q: "What does az aks upgrade do without any extra option?",
      choices: ["It upgrades the control plane and the node pools", "It upgrades the control plane, not the nodes", "It upgrades the nodes, not the control plane", "It recreates the cluster in the target version"],
      explain: "<b>Full answer:</b> It upgrades the control plane AND the node pools to the target Kubernetes version, cordoning and draining the nodes one by one. To upgrade only the control plane: --control-plane-only. The nodes must never be newer than the control plane, nor more than three minor versions behind it." },
    "n2-aks-network": {
      q: "What is the essential difference between the kubenet and Azure CNI network models in AKS?",
      choices: ["With Azure CNI, each pod takes an IP from the subnet", "With kubenet, each pod takes an IP from the subnet", "With Azure CNI, the pods share their node's IP", "With kubenet, the nodes have no IP in the VNet"],
      explain: "<b>Full answer:</b> With Azure CNI, each pod gets an IP from the VNet subnet — so you must size the subnet accordingly; with kubenet, the pods have an overlay network. Azure CNI simplifies direct connectivity but quickly uses up addresses. Azure CNI Overlay combines both: pods on an overlay network, nodes on the VNet." },
    "n2-acr-tasks": {
      q: "What does az acr build do?",
      choices: ["It builds the image in Azure and pushes it to the ACR", "It builds the image locally and pushes it to the ACR", "It downloads the image from the ACR and deploys it to AKS", "It generates a Dockerfile from the source code"],
      explain: "<b>Full answer:</b> It runs the image build IN Azure and pushes it to the registry, without Docker installed locally. ACR Tasks also supports builds triggered by a Git commit or by the update of a base image — handy for applying security patches automatically." },
    "n2-acr-auth": {
      q: "What is the recommended method for an AKS cluster to pull images from an ACR?",
      choices: ["Attach the registry to the cluster with --attach-acr", "Enable the admin user and create a Kubernetes secret", "Open the registry to the nodes' public IPs", "Preload the images on each node"],
      explain: "<b>Full answer:</b> Attach the registry to the cluster (az aks update --attach-acr): Azure assigns the AcrPull role to the cluster's identity. The ACR admin user is only meant for testing. In production, use a managed identity with the AcrPull role." },
    "n2-arm-what-if": {
      q: "What does the what-if operation of an ARM or Bicep deployment do?",
      choices: ["It shows the planned changes without applying them", "It validates the syntax without contacting Azure", "It deploys to a temporary resource group", "It compares two versions of the same template"],
      explain: "<b>Full answer:</b> It shows the changes the deployment would make, without modifying anything — the equivalent of a terraform plan. Not to be confused with az deployment group validate, which only checks that the template is valid without detailing the changes." },
    "n2-vm-generalize": {
      q: "What is the correct sequence for creating a managed image from a Windows VM?",
      choices: ["Sysprep, deallocate, generalize, then image create", "Deallocate, Sysprep, image create, then generalize", "Generalize, Sysprep, deallocate, then image create", "Snapshot, deallocate, image create, then Sysprep"],
      explain: "<b>Full answer:</b> Run Sysprep with /generalize /oobe /shutdown in the VM, then az vm deallocate, then az vm generalize, then az image create. Three mandatory steps, in this order. After a generalized Sysprep, the source VM must not be started again: it is unusable." },
    "n2-nsg-default": {
      q: "What are the default rules of an NSG for inbound traffic?",
      choices: ["Allow the VNet and the load balancer, deny the rest", "Allow the VNet and the Internet, deny the rest", "Deny everything, even between VMs of the same VNet", "Allow everything, until the first rule is added"],
      explain: "For outbound: AllowVNetOutBound (65000), AllowInternetOutBound (65001), DenyAllOutBound (65500). These rules cannot be deleted; you override them with a lower priority number." },
    "n2-nsg-priority": {
      q: "Which priority range can you use in custom NSG rules, and which number wins?",
      choices: ["From 100 to 4096, the lowest number wins", "From 100 to 4096, the highest number wins", "From 1 to 65535, the lowest number wins", "From 100 to 65500, the Deny rule always wins"],
      explain: "<b>Full answer:</b> From 100 to 4096: the LOWEST number is evaluated first and wins. As soon as a rule matches, evaluation stops. Leave gaps in the numbering (100, 200, 300…) so you can insert rules later." },
    "n2-nsg-stateful": {
      q: "You allow inbound port 443 on an NSG. Do you need an outbound rule for the response?",
      choices: ["No: an NSG is stateful, the return traffic is allowed", "Yes: an NSG is stateless, you need both directions", "Yes, if the default DenyAllOutBound rule is present", "No, but only for traffic inside the VNet"],
      explain: "<b>Full answer:</b> No: NSGs are stateful, so the return flow is automatically allowed. Common trap. However, a connection INITIATED by the VM to the outside does depend on the outbound rules." },
    "n2-servicetag": {
      q: "What do you call identifiers such as Internet, VirtualNetwork, AzureLoadBalancer or Storage.WestEurope that can be used in an NSG rule?",
      explain: "Service tags represent Microsoft IP ranges that are maintained automatically: no need to track address changes anymore." },
    "n2-peering-limits": {
      q: "What do you need to peer two VNets whose address ranges overlap?",
      choices: ["Nothing: it is impossible", "Enable NAT on the peering", "Add a UDR in each VNet", "Allow forwarded traffic"],
      explain: "<b>Full answer:</b> It is impossible: the address spaces of peered VNets must NEVER overlap. This is the constraint that shapes every Azure addressing plan. If they overlap, you must readdress a VNet or go through an NVA capable of NAT." },
    "n2-peering-options": {
      q: "What does the “Allow gateway transit” option do on a peering?",
      choices: ["It lends this VNet's gateway to the remote VNet", "It makes the peering transitive between all VNets", "It encrypts the traffic that crosses the peering", "It creates a VPN gateway in the remote VNet"],
      explain: "<b>Full answer:</b> It allows the remote VNet to use this VNet's VPN or ExpressRoute gateway — the remote VNet must enable “Use remote gateways”. Basis of the hub-and-spoke topology: the gateway lives in the hub, the spokes borrow it. A spoke cannot have its own gateway AND use the hub's." },
    "n2-udr-nexthop": {
      q: "Which next hop types exist in a custom route?",
      choices: ["Virtual appliance, gateway, VNet, Internet and None", "Virtual appliance, NAT Gateway, Load Balancer and None", "Azure Firewall, Bastion, ExpressRoute and Internet", "Service tag, FQDN, IP address and Deny"],
      explain: "<b>Full answer:</b> Virtual appliance, Virtual network gateway, Virtual network, Internet and None. Next hop None drops the traffic (black hole). To force all traffic to a firewall, create a 0.0.0.0/0 route to Virtual appliance with its private IP." },
    "n2-route-priority": {
      q: "A system route, a BGP route and a UDR cover the same prefix. Which one does Azure apply?",
      choices: ["The custom route", "The BGP route", "The system route", "The most recent route"],
      explain: "<b>Full answer:</b> The UDR: the order is custom route, then BGP, then system route. And for the same type, the most specific route — the longest prefix — wins, as in any IP routing." },
    "n2-lb-sku": {
      q: "What are the major differences between Basic and Standard Load Balancer?",
      choices: ["Standard supports zones and is closed by default", "Standard does not support zones, but it is free", "Basic supports 1000 instances, with a 99.99% SLA", "Basic is closed by default, Standard is open"],
      explain: "<b>Full answer:</b> Standard supports availability zones, up to 1000 instances in the backend, a 99.99% SLA and is closed by default (NSG mandatory). The Basic SKU is being retired. Absolute rule: the public IP and the Load Balancer must have the SAME SKU." },
    "n2-lb-rules": {
      q: "What is the difference between a load balancing rule and an inbound NAT rule in a Load Balancer?",
      choices: ["The NAT rule targets one instance, the other the whole pool", "The NAT rule targets the whole pool, the other one instance", "The NAT rule handles outbound, the other inbound", "The NAT rule handles UDP, the other TCP"],
      explain: "<b>Full answer:</b> The load balancing rule spreads a port across the whole backend pool; the inbound NAT rule redirects a port to ONE specific instance. Inbound NAT rules are typically used to reach a specific VM over RDP or SSH behind the load balancer, for example port 50001 to 3389 on VM1." },
    "n2-lb-probe": {
      q: "What happens when the health probe fails for a backend instance?",
      choices: ["It no longer receives new connections", "It is restarted by the Load Balancer", "It is deleted and then recreated", "It still receives traffic, with an alert"],
      explain: "<b>Full answer:</b> The Load Balancer stops sending it new connections; if all the instances fail, traffic is refused. An HTTP probe that returns anything other than 200 marks the instance as unhealthy. On Standard, existing connections to an instance that becomes unhealthy are interrupted (TCP reset)." },
    "n2-agw-components": {
      q: "Which components make up the processing chain of an Application Gateway?",
      choices: ["Frontend, listener, rule, HTTP setting, backend pool", "Frontend, NAT rule, probe, scale set, backend pool", "Listener, NSG, route table, backend pool", "Frontend, WAF profile, origin group, endpoint"],
      explain: "<b>Full answer:</b> Frontend IP, listener, routing rule, HTTP setting and backend pool, with a health probe. The listener listens (port, protocol, hostname), the routing rule decides (path or hostname), the HTTP setting defines how to reach the backend (port, protocol, affinity)." },
    "n2-agw-subnet": {
      q: "What constraint applies to the subnet of an Application Gateway?",
      choices: ["It must be dedicated to the gateway", "It must be named AzureFirewallSubnet", "It must also contain the backend VMs", "It must be a /28 or smaller"],
      explain: "<b>Full answer:</b> It requires a DEDICATED subnet, where no other resource can be deployed. Subnets with mandatory names: GatewaySubnet (VPN/ExpressRoute), AzureFirewallSubnet, AzureBastionSubnet. Application Gateway wants a dedicated subnet but you are free to name it." },
    "n2-gatewaysubnet": {
      q: "What must the subnet of a VPN or ExpressRoute gateway be called, and what size is recommended?",
      choices: ["GatewaySubnet, /27 or larger", "AzureGatewaySubnet, /26 or larger", "GatewaySubnet, /29 at most", "VPNGatewaySubnet, /27 or larger"],
      explain: "<b>Full answer:</b> Exactly GatewaySubnet, /27 or larger (/26 recommended if VPN and ExpressRoute coexist). The name is mandatory, otherwise the gateway refuses to be created. Never associate an NSG with GatewaySubnet (unsupported behavior)." },
    "n2-vpn-sku": {
      q: "Which VPN Gateway SKU is the minimum for active-active redundancy and BGP?",
      choices: ["VpnGw1", "Basic", "VpnGw2AZ", "VpnGw5"],
      explain: "<b>Full answer:</b> VpnGw1 or higher — the Basic SKU supports neither BGP nor active-active. The Basic SKU is legacy: no BGP, no active-active, no OpenVPN, lower SLA. Changing SKU means recreating the gateway if you are leaving Basic." },
    "n2-vpn-time": {
      q: "How long does it usually take to create a VPN Gateway, and why does it matter for the exam?",
      choices: ["About 30 to 45 minutes", "About 1 to 2 minutes", "About 5 to 10 minutes", "About 4 to 6 hours"],
      explain: "<b>Full answer:</b> About 30 to 45 minutes: it is the slowest resource to provision, so plan for it in a failover plan. Also remember: a gateway cannot change VNets, and a VNet can only have one VPN gateway and one ExpressRoute gateway." },
    "n2-er-peering": {
      q: "Which types of ExpressRoute peering exist today?",
      choices: ["Private peering and Microsoft peering", "Private peering and public peering", "Global peering and regional peering", "Transit peering and Microsoft peering"],
      explain: "<b>Full answer:</b> Private peering (Azure VNets) and Microsoft peering (PaaS services and Microsoft 365). Public peering has been retired, replaced by Microsoft peering. The Global Reach add-on connects two on-premises sites through the Microsoft network." },
    "n2-dns-priv-link": {
      q: "After you create a private endpoint for a storage account, resolving account.blob.core.windows.net still returns the public IP. What is missing?",
      choices: ["A privatelink.blob DNS zone linked to the VNet", "An NSG that allows outbound port 443", "A UDR route to the private endpoint", "A service endpoint on the subnet"],
      explain: "<b>Full answer:</b> A privatelink.blob.core.windows.net private DNS zone, linked to the VNet, with the A record of the private endpoint. Without this zone, the public name still resolves to the public IP. Azure creates a CNAME from the public name to privatelink.*: this private zone is the one that must answer." },
    "n2-bastion-sku": {
      q: "Which feature requires the Standard SKU (or higher) of Azure Bastion?",
      choices: ["Connecting from a native client", "RDP connection from the portal", "Support for Linux", "Access to a VM without a public IP"],
      explain: "<b>Full answer:</b> Native client tunneling (az network bastion ssh/rdp), connection by IP address and instance scaling. Basic allows RDP and SSH from the portal only. Developer is free but limited to one VNet, with no dedicated subnet and no scaling." },
    "n2-natgw-limit": {
      q: "How many subnets and VNets can a NAT Gateway be associated with?",
      choices: ["Several subnets of the same VNet", "Several VNets of the same region", "A single subnet per VNet", "All the VNets of a subscription"],
      explain: "<b>Full answer:</b> Several subnets, but all in the SAME VNet and the same zone if it is zonal. A NAT Gateway supports up to 16 public IPs, which gives about 64,000 SNAT ports per IP. It is the standard answer to SNAT port exhaustion." },
    "n2-fw-subnet": {
      q: "In what order are the rules processed in Azure Firewall?",
      choices: ["DNAT, then Network, then Application", "Network, then Application, then DNAT", "Application, then Network, then DNAT", "DNAT, then Application, then Network"],
      explain: "<b>Full answer:</b> DNAT, then Network, then Application — and a deny in an earlier category stops the processing. Consequence: a network rule that allows port 443 to the Internet bypasses the FQDN filtering of the application rules. So open as little as possible on the network side." },
    "n2-fw-policy": {
      q: "What does an Azure Firewall Policy offer compared with classic rules?",
      choices: ["An object reusable across several firewalls", "Filtering applied directly on network interfaces", "A replacement for NSGs in the subnets", "A reduced price for the Basic SKU"],
      explain: "<b>Full answer:</b> An object that several firewalls can reuse and inherit, with a parent/child hierarchy and grouping into rule collection groups. It is the recommended model: a central company policy, inherited by regional policies that add their own rules." },
    "n2-ipflow": {
      q: "Which Network Watcher tool tells you exactly which NSG RULE allows or blocks a given flow?",
      choices: ["IP flow verify", "Next hop", "Connection troubleshoot", "Topology"],
      explain: "IP flow verify answers “allowed or denied” and names the rule. Next hop says where the packet goes. Effective security rules shows the sum of the rules applied to a NIC." },
    "n2-alert-types": {
      q: "What are the main types of Azure Monitor alert rules?",
      choices: ["Metric, Log, Activity log and Service health", "Metric, Trace, Security and Cost management", "Email, SMS, Webhook and Runbook", "Critical, Error, Warning and Verbose"],
      explain: "Metric alerts are near real-time and cheaper; log alerts offer the full power of KQL but with a minimum evaluation frequency." },
    "n2-alert-severity": {
      q: "What is the severity scale of Azure Monitor alerts?",
      choices: ["From Sev 0 (critical) to Sev 4 (verbose)", "From 1 to 10", "Low, Medium, High", "From Sev 4 (critical) to Sev 0 (verbose)"],
      explain: "Sev 0 critical, Sev 1 error, Sev 2 warning, Sev 3 informational, Sev 4 verbose. Severity often drives the routing to the right action groups." },
    "n2-metric-retention": {
      q: "How many days are platform metrics kept by default in Azure Monitor? Give the number.",
      accept: ["93", "93 days"],
      explain: "93 days for platform metrics. To go further, export them through a diagnostic setting to a Log Analytics workspace or a storage account." },
    "n2-law-retention": {
      q: "What retention is included at no extra cost in a Log Analytics workspace, and how far can you go?",
      choices: ["31 days included, up to 12 years archived", "7 days included, up to 90 days at most", "90 days included, up to 2 years at most", "365 days included, with no archive limit"],
      explain: "<b>Full answer:</b> 31 days included (90 if Microsoft Sentinel is enabled), up to 730 days interactive and up to 12 years archived. Beyond the interactive retention, data moves to the archive: cheaper, but it needs a restore or an asynchronous search to be queried." },
    "n2-kql-summarize": {
      q: "In a KQL query, which operator aggregates rows by group (average, count, maximum)?",
      choices: ["summarize", "project", "aggregate", "group by"],
      explain: "where filters, project selects columns, extend creates new ones, summarize aggregates, order by sorts, take limits, render draws." },
    "n2-vminsights": {
      q: "What does VM Insights offer compared with the basic metrics of a VM?",
      choices: ["Memory and dependencies seen from the OS", "CPU and network seen from the hypervisor", "User sign-ins to the VM", "Detailed costs per process"],
      explain: "<b>Full answer:</b> Performance seen from inside the OS (memory, logical disk) and the map of network dependencies between processes. The platform metrics of a VM do not see the memory used by the OS: you need an agent. VM Insights installs AMA plus the Dependency Agent extension." },
    "n2-backup-policy": {
      q: "What is the maximum backup frequency of an Azure VM with a standard policy, and with an enhanced policy?",
      choices: ["Standard: once a day; enhanced: every 4 hours", "Standard: every 4 hours; enhanced: every minute", "Standard: once a week; enhanced: once a day", "Standard: twice a day; enhanced: every 15 minutes"],
      explain: "<b>Full answer:</b> Standard: once a day. Enhanced: several times a day, up to every 4 hours. The enhanced policy also supports backing up VMs with Ultra or Premium SSD v2 disks, and consistent multi-disk snapshots." },
    "n2-backup-retention": {
      q: "How long does Azure Backup keep snapshots by default before transferring them to the vault, and what is it for?",
      choices: ["2 days, to restore quickly without using the vault", "30 days, to replace the transfer to the vault", "None: the snapshot goes straight to the vault", "7 days, to replicate the snapshot to the secondary region"],
      explain: "<b>Full answer:</b> 2 days (up to 5): restoring from the snapshot is much faster than from the vault. This is the Instant Restore mechanism. It slightly increases the snapshot storage cost, but greatly reduces the RTO." },
    "n2-backup-softdelete": {
      q: "What happens to the data when you delete the backup of a VM protected by the soft delete of a Recovery Services vault?",
      choices: ["It stays recoverable for 14 days at no extra cost", "It stays recoverable for 90 days, at the normal rate", "It is deleted, except with GRS redundancy", "It is archived for one year"],
      explain: "<b>Full answer:</b> The data stays 14 extra days at no extra cost and must be “undeleted” before any permanent deletion. Practical consequence: you cannot delete a vault while items are in a soft-deleted state. You must first restore them, then delete them permanently." },
    "n2-asr-rpo": {
      q: "What is special about a test failover in Azure Site Recovery?",
      choices: ["It validates the plan in an isolated network, with no impact", "It fails over production for one hour", "It interrupts replication until the test ends", "It checks the configuration without creating a VM"],
      explain: "<b>Full answer:</b> It creates the target VMs in an isolated network without interrupting the ongoing replication, to validate the plan with no impact. Full sequence: test failover, then cleanup, then in a disaster failover, then commit, then re-protect and failback." },
    "n2-update-mgr-schedule": {
      q: "How do you schedule recurring patch installation with Azure Update Manager?",
      choices: ["With a maintenance configuration", "With an Azure Policy in Audit mode", "With a backup policy", "With a scheduled task in the VM"],
      explain: "<b>Full answer:</b> Through a maintenance configuration with the InGuestPatch scope, associated with the target machines. The VM must be in the AutomaticByPlatform patch mode, with the periodic assessment option enabled so that the compliance report is up to date." },
    "n2-log-alert-freq": {
      q: "Why is a log alert less responsive than a metric alert?",
      choices: ["It waits for log ingestion", "It is only evaluated once a day", "It must be approved by an operator", "It only targets one resource at a time"],
      explain: "<b>Full answer:</b> It is evaluated at a set interval (every minute at best) and suffers from log ingestion latency, a few minutes. For a near real-time need — CPU, availability — always choose a metric alert. Logs are for complex correlations." },
    "n2-service-health": {
      q: "What is the difference between Service Health and Resource Health?",
      choices: ["Service Health tracks the platform, Resource Health one resource", "Service Health tracks one resource, Resource Health the platform", "Service Health tracks applications, Resource Health costs", "Service Health tracks the past, Resource Health maintenance"],
      explain: "<b>Full answer:</b> Service Health covers Azure incidents affecting your services and regions; Resource Health gives the state of a specific resource. Service Health also covers planned maintenance and health advisories. Create alerts on both: platform incidents do not show up in your metrics." },
    "n2-workbook": {
      q: "Which Azure Monitor tool combines text, KQL queries, metrics and parameters in a shareable interactive report?",
      choices: ["Workbooks", "Portal dashboards", "Power BI only", "Action groups"],
      explain: "A workbook is an Azure resource: it can be versioned, shared through RBAC and deployed with ARM or Bicep, unlike a personal dashboard." },

    /* ---------- LEVEL 3 ---------- */
    "n3-rbac-two-roles": {
      q: "Marie has the Reader role on the subscription and the Contributor role on the resource group rg-prod. What can she do in rg-prod?",
      choices: ["Everything Contributor allows", "Only read, since Reader is higher up", "Nothing, since the two roles conflict", "Whatever the two roles have in common"],
      explain: "<b>Full answer:</b> Everything Contributor allows: RBAC is additive and the most permissive assignment applies in the scope where it exists. Classic trap: people think the broad scope “overrides” the narrow one. It is the opposite — RBAC adds up. Only a deny assignment can take a permission away." },
    "n3-rbac-delete-role": {
      q: "An administrator must be able to create and manage VMs in rg-dev, but must never be able to give access to other people. Which role do you assign, and at which scope?",
      choices: ["Contributor on rg-dev", "Owner on rg-dev", "User Access Administrator on rg-dev", "Contributor on the subscription"],
      explain: "Contributor manages resources without touching role assignments. Setting it at the rg-dev scope applies least privilege: neither the subscription nor Owner." },
    "n3-custom-role-need": {
      q: "The support team must be able to restart VMs, without being able to create, delete or resize them. What should you do?",
      choices: ["A custom role with read and restart/action", "The Virtual Machine Contributor role on the VMs", "The Contributor role, with a CanNotDelete lock", "The Reader role, with the OS credentials"],
      explain: "<b>Full answer:</b> Create a custom role with the read actions plus Microsoft.Compute/virtualMachines/restart/action. Virtual Machine Contributor also allows deleting and resizing: too broad. A custom role with only the restart action applies least privilege." },
    "n3-policy-vs-rbac": {
      q: "Management requires that NO resource be created outside France Central, even by an Owner. Which mechanism do you use?",
      choices: ["A Deny policy on allowedLocations", "A ReadOnly lock on the subscription", "A custom role without the create permission", "A budget limited to one region"],
      explain: "<b>Full answer:</b> An Azure Policy with the Deny effect on allowedLocations, assigned to the management group. RBAC cannot express “where”: it says who can create a VM, not in which region. Azure Policy applies to all roles, including Owner." },
    "n3-policy-existing": {
      q: "You assign a Deny policy requiring the CostCenter tag. 200 existing resources do not have this tag. What happens?",
      choices: ["They become non-compliant, without being stopped", "They automatically receive the missing tag", "They are stopped until the tag is added", "They are ignored by the compliance report"],
      explain: "<b>Full answer:</b> They keep working but show up as non-compliant; any update to their configuration will be refused as long as the tag is missing. Deny only acts during a create or update operation. To fix existing resources, you need a Modify policy plus a remediation task." },
    "n3-policy-inherit-tag": {
      q: "You want every resource to automatically inherit the Environment tag of its resource group, including the 500 resources already in place. Which solution?",
      choices: ["A Modify policy, with a remediation task", "An Append policy, with no other action", "An Audit policy, with a weekly script", "The inheritance option of the resource group"],
      explain: "<b>Full answer:</b> A policy with the Modify effect and the addOrReplace operation on the tag, assigned with a managed identity, then a remediation task. Append only acts at creation and does not remediate existing resources. Modify supports remediation, but requires an identity with the Tag Contributor or Contributor role." },
    "n3-lock-vs-policy": {
      q: "A critical VM must never be deleted, even by mistake, but must remain manageable (start, stop, patches). What do you set up?",
      choices: ["A CanNotDelete lock on the VM", "A ReadOnly lock on the VM", "Removing the Contributor role from administrators", "A Deny policy on Microsoft.Compute"],
      explain: "ReadOnly would also block starting and stopping, because these are write operations on the resource. CanNotDelete is exactly the right level." },
    "n3-lock-storage": {
      q: "A ReadOnly lock is set on a storage account. Can you still upload a blob?",
      choices: ["Yes: the lock only covers the management plane", "No: the lock blocks every write operation", "Yes, but only with an account SAS", "No, except for an Owner"],
      explain: "<b>Full answer:</b> Yes: the lock applies to the ARM management plane, not to the storage data plane. Important nuance. However, ReadOnly on a storage account prevents you from READING the access keys, because listKeys is a POST operation and therefore a write — many tools then break." },
    "n3-mg-move-sub": {
      q: "You move a subscription under a new management group that carries a Deny policy on G-series VMs. What is the immediate effect?",
      choices: ["The subscription inherits the policy", "The existing G-series VMs are deleted", "The policy waits for a manual reassignment", "The existing G-series VMs are stopped"],
      explain: "<b>Full answer:</b> The subscription inherits the policy: new G-series VMs are refused, existing ones become non-compliant. Inheritance is immediate for new operations; the compliance evaluation of existing resources follows the cycle of about 24 hours or a manual scan." },
    "n3-guest-cannot": {
      q: "A guest user must administer a resource group. What should you do?",
      choices: ["Assign them an RBAC role on that group", "First convert them to a tenant member", "Create a dedicated internal account for them", "Give them an Entra ID administrator role"],
      explain: "<b>Full answer:</b> Assign them an Azure RBAC role on that resource group — Guest status does not prevent someone from receiving RBAC roles. Guests do have restricted DIRECTORY permissions by default: they cannot freely enumerate Entra ID objects." },
    "n3-bulk-users": {
      q: "You must create 500 Entra ID users from a file. Which approach is built into the portal?",
      choices: ["A bulk import from a CSV", "An ARM deployment with a loop", "A DeployIfNotExists Azure Policy", "An Entra Connect synchronization"],
      explain: "<b>Full answer:</b> The bulk create operation, from a CSV template downloaded from the portal. The portal offers bulk create, bulk invite, bulk delete and bulk export. The scripted alternatives are Microsoft Graph PowerShell or the Graph API." },
    "n3-sync-conflict": {
      q: "An account synchronized from the on-premises AD cannot be modified in the Entra ID portal. Why?",
      choices: ["The on-premises AD remains the source of authority", "The account is locked by a policy", "The Entra ID P1 license is missing", "The User Administrator role is not enough"],
      explain: "<b>Full answer:</b> The on-premises AD is the source of authority: synchronized attributes are modified on-premises, then replicated. Some attributes remain editable in the cloud (licenses, Azure roles). To take back full control, you would have to remove the object from the synchronization scope." },
    "n3-hybrid-writeback": {
      q: "Users must be able to reset their password from the cloud portal AND have the change applied to the on-premises AD. What should you enable?",
      choices: ["Password writeback in Entra Connect", "Password hash sync in Entra Connect", "Pass-through authentication alone", "Federation with AD FS"],
      explain: "<b>Full answer:</b> Password writeback in Entra Connect, with an Entra ID P1 license. Password hash sync sends passwords from on-premises to the cloud; writeback goes the other way, which is essential for hybrid SSPR." },
    "n3-sub-transfer": {
      q: "An acquired company must transfer its Azure subscription to the buyer's tenant. Which major side effect should you plan for?",
      choices: ["RBAC assignments are lost", "Public IP addresses change", "Resources change regions", "Reservations are refunded"],
      explain: "<b>Full answer:</b> All RBAC role assignments and system-assigned managed identities are lost and must be recreated. Transferring to another tenant breaks the identity link: roles, Key Vault access policies and managed identities must be rebuilt. Plan it as a real project." },
    "n3-cost-alloc": {
      q: "The finance department wants to charge Azure costs back by department, while everything is in a single subscription. Which approach?",
      choices: ["A tag enforced by policy, then Cost Analysis", "A budget per resource, then a CSV export", "One subscription per department, no exceptions", "An Azure Advisor recommendation per team"],
      explain: "<b>Full answer:</b> Enforce a department tag with a Modify policy, then use Cost Analysis grouped by that tag. This is the number one use case for tags. Careful: some costs (bandwidth, support) carry no tag and still have to be split with an allocation key." },
    "n3-reservation-scope": {
      q: "You buy a VM reservation with the “Shared” scope. What is the effect?",
      choices: ["It covers the VMs of all eligible subscriptions", "It covers the VMs of a single chosen subscription", "It covers all regions and all sizes", "It is shared with other Azure customers"],
      explain: "<b>Full answer:</b> The discount applies to matching VMs in ALL eligible subscriptions of the billing account. The scope can be Shared, Single subscription, Single resource group or Management group, and you can change it after the purchase. The match stays tied to the region and the size family." },
    "n3-sa-redundancy-change": {
      q: "A storage account uses LRS; you must move it to ZRS without interruption. Which limit should you know?",
      choices: ["Conversion exists, but not for all accounts", "Conversion is impossible, you must always copy", "Conversion requires moving to GRS first", "Conversion cuts off access for 72 hours"],
      explain: "<b>Full answer:</b> Converting LRS to ZRS is possible in place (requested or manual conversion), but not for all account types or all regions; otherwise, migrate manually by copying. Rule to remember for the exam: you can freely switch from LRS to GRS or RA-GRS in the portal, but any change involving ZRS is a conversion or a migration by copy." },
    "n3-grs-failover": {
      q: "After a customer-initiated failover of a GRS account to the secondary region, what is the state of the redundancy?",
      choices: ["LRS", "GRS", "ZRS", "RA-GRS"],
      explain: "<b>Full answer:</b> The account becomes LRS in the new primary region: you must re-enable geo-redundancy manually. Another key point: replication is asynchronous, so recent writes that were not replicated can be lost. The Last Sync Time metric shows the loss window." },
    "n3-sas-expired": {
      q: "A partner reports a 403 error with a SAS URL that worked yesterday. Which causes should you check first?",
      choices: ["Expiration, the signing key and the firewall", "The blob tier, the region and the redundancy", "The partner's RBAC role and license", "Versioning, soft delete and immutability"],
      explain: "<b>Full answer:</b> SAS expiration, regeneration of the signing key, an IP or protocol restriction, or the account's network firewall. You cannot “repair” a SAS: you generate a new one. To avoid recreating it on every change, link it to a stored access policy." },
    "n3-sa-migration": {
      q: "You must transfer 200 TB from an on-premises datacenter to Azure, over a 100 Mbit/s link. Which solution?",
      choices: ["Azure Data Box", "AzCopy in parallel", "Azure File Sync", "ExpressRoute"],
      explain: "<b>Full answer:</b> Azure Data Box: Microsoft ships a physical device that you fill and send back. 200 TB at 100 Mbit/s means several months of transfer. Data Box range: Disk (up to 35 TB), Data Box (about 80 TB), Heavy (about 800 TB)." },
    "n3-file-vs-blob": {
      q: "A legacy application expects a network drive mounted over SMB with NTFS permissions. Which Azure service do you choose?",
      choices: ["Azure Files with AD DS", "Blob Storage with SFTP", "A shared managed disk", "Azure Files over NFS"],
      explain: "Azure Files is the only native SMB share service with NTFS ACLs. NetApp Files meets extreme performance needs, at a much higher cost." },
    "n3-blob-immutable-legal": {
      q: "An audit requires that financial logs can be neither modified nor deleted for 7 years, even by a global administrator. What do you set up?",
      choices: ["A locked 7-year time-based retention", "A CanNotDelete lock on the account", "Soft delete with a 365-day retention", "A legal hold removed after 7 years"],
      explain: "<b>Full answer:</b> A LOCKED time-based immutability policy on the container, with a 7-year retention. As long as the policy is unlocked, it can be modified. Once locked, you can only EXTEND the retention, never shorten or remove it." },
    "n3-lifecycle-archive": {
      q: "A lifecycle rule moves blobs to Archive after 30 days. The team complains about high early deletion charges. Why?",
      choices: ["The blobs are read or deleted before 180 days", "The blobs are archived before 90 days in Hot", "The rule moves the same blobs several times", "GRS redundancy doubles the archive fees"],
      explain: "<b>Full answer:</b> The archived blobs are deleted or read again before the 180-day minimum of Archive, which triggers early deletion fees. Align the policy with the real lifespan of the data. A blob read 3 times a year often costs less in Cool than in Archive." },
    "n3-blob-public-blocked": {
      q: "You set a container to Blob public access, but anonymous access is still denied. What is the most likely cause?",
      choices: ["Public access is disabled at account level", "The container must be set to the Container level", "The blob is in the Archive tier", "Port 443 is blocked by an NSG"],
      explain: "<b>Full answer:</b> Anonymous public access is disabled at ACCOUNT LEVEL (allowBlobPublicAccess set to false): it overrides the container setting. In recent versions, new accounts have anonymous access disabled by default. A company policy often forbids it too." },
    "n3-storage-privateep": {
      q: "After you create a private endpoint for a storage account, the VMs in the VNet can reach it, but the servers in the datacenter connected by VPN fail. What is missing?",
      choices: ["An on-premises DNS that forwards queries to Azure", "A BGP route to the endpoint's subnet", "A service endpoint on the GatewaySubnet", "A second privatelink zone for the local site"],
      explain: "<b>Full answer:</b> The on-premises DNS forwarder must resolve privatelink.blob.core.windows.net through Azure — typically a DNS Private Resolver or a conditional DNS VM. The private endpoint is reachable by IP from on-premises; what is missing is DNS RESOLUTION. It is the number one hybrid problem with Private Link." },
    "n3-storage-metrics-cost": {
      q: "A storage account costs abnormally much although the volume is modest. What should you check first?",
      choices: ["The number of transactions", "The number of containers", "The region of the account", "The version of the account"],
      explain: "<b>Full answer:</b> The number of TRANSACTIONS: in Cool and Archive, each read or write operation is billed much higher than in Hot. A cold tier poorly chosen for heavily used data costs more than Hot. The Transactions and Egress metrics in Storage Insights show it immediately." },
    "n3-file-sync-restore": {
      q: "A file server with Azure File Sync fails permanently. How do you recover quickly?",
      choices: ["Add a new server to the sync group", "Restore the share from Azure Backup", "Copy the share again with AzCopy", "Recreate the sync group and its cloud endpoint"],
      explain: "<b>Full answer:</b> Install the agent on a new server, register it in the sync group and create a server endpoint: the files come back down, starting with the namespace. This is the major advantage of Azure File Sync: the cloud is the source of authority. The fast recall of the namespace makes the folder tree visible almost right away." },
    "n3-disk-vs-blob": {
      q: "An application must store millions of images served by a web API, at minimal cost. Which service?",
      choices: ["Blob Storage", "Azure Files", "Table Storage", "Managed disk"],
      explain: "<b>Full answer:</b> Blob Storage, Hot or Cool tier depending on access frequency, possibly behind a CDN. Blob is made for unstructured objects served over HTTP. A managed disk is locked to one VM and costs much more per TB." },
    "n3-vm-nosshinbound": {
      q: "A Linux VM with a public IP refuses every SSH connection. The NSG allows port 22. What is the troubleshooting approach?",
      choices: ["Effective rules, boot diagnostics, IP flow verify", "VM size, disk type, region", "Activity Log, costs, vCPU quota", "Redeploying the VM, then changing its IP"],
      explain: "<b>Full answer:</b> Check the effective rules (NIC AND subnet), the state of the VM with boot diagnostics, then IP flow verify in Network Watcher. Two NSGs can add up. Then come the internal causes: sshd stopped, guest firewall, or a VM that has not finished booting — boot diagnostics show it." },
    "n3-vm-ip-lost": {
      q: "After a stop and restart, a VM has a different public IP address. How do you avoid this?",
      choices: ["Switch the public IP to static allocation", "Set the private IP of the network interface", "Create a type A DNS record", "Place the VM in an availability set"],
      explain: "<b>Full answer:</b> Switch the public IP to static allocation (or use a Standard SKU, always static). A dynamic IP is released on deallocation. The private IP is kept if the allocation is static; in dynamic mode, it can change too." },
    "n3-vm-zone-move": {
      q: "A VM is in zone 1; you must move it to zone 2. What is the procedure?",
      choices: ["Recreate the VM from a snapshot of the disk", "Deallocate the VM, then change the zone", "Run az vm update with --zone 2", "Move the VM to another resource group"],
      explain: "<b>Full answer:</b> Create a snapshot of the OS disk, create a disk in zone 2, then recreate the VM from that disk: the zone cannot be modified. The zone is set at creation, like availability set membership. Azure Resource Mover can also orchestrate this move." },
    "n3-vm-sla": {
      q: "What SLA do you get for a single VM that only uses Premium SSD or Ultra disks?",
      choices: ["99.9%", "99.5%", "99.95%", "99.99%"],
      explain: "<b>Full answer:</b> 99.9% — the single-instance SLA, provided ALL the disks (OS and data) are Premium or Ultra. Scale to remember: single Premium instance 99.9%, availability set 99.95%, two zones or more 99.99%." },
    "n3-vmss-vs-avset": {
      q: "A website faces unpredictable load peaks and must stay available despite a datacenter outage. Which architecture?",
      choices: ["A VMSS spread across several zones, with autoscale", "An availability set of two VMs, with Load Balancer", "A VM on Ultra Disk, with hourly backups", "A VMSS in a single zone, with autoscale"],
      explain: "<b>Full answer:</b> A VMSS spread across several availability zones, behind a Standard Load Balancer, with autoscale on a metric. The scale set brings elasticity, the zones bring resilience to a datacenter loss. An availability set only protects against a rack failure, not the loss of the building." },
    "n3-vmss-image-update": {
      q: "You update the image of a scale set. The existing instances do not change. Why?",
      choices: ["The upgrade policy is Manual", "The upgrade policy is Rolling", "The new image is not generalized", "The instance health check is disabled"],
      explain: "<b>Full answer:</b> The upgrade policy is Manual: you must either switch to Automatic or Rolling, or trigger the upgrade of the instances. Three modes: Manual (default, you trigger it yourself), Automatic (immediate, with no guaranteed order) and Rolling (in batches, with a health probe and pauses)." },
    "n3-vm-diskfull": {
      q: "You expand a data disk from 128 to 512 GB in the portal, but the OS still sees 128 GB. What should you do?",
      choices: ["Extend the partition in the guest OS", "Detach and reattach the disk", "Convert the disk to Premium SSD", "Change the VM size"],
      explain: "<b>Full answer:</b> Extend the volume INSIDE the guest OS: diskpart or Disk Management on Windows, resize2fs or xfs_growfs on Linux. Azure expands the physical disk, never the file system. It is a guest operation, in two steps." },
    "n3-vm-perf-iops": {
      q: "A database on a VM hits an IOPS ceiling although the Premium P30 disk is supposed to offer 5000 IOPS. Which cause do you check?",
      choices: ["The IOPS limit of the VM size", "The IOPS limit of the resource group", "The encryption of the data disk", "The LRS redundancy of the disk"],
      explain: "<b>Full answer:</b> The IOPS limit of the VM SIZE itself: each size imposes a disk throughput ceiling, regardless of the attached disks. The actual throughput is the minimum of the VM limit and the disk limit. Solutions: move to a larger VM size, enable disk bursting, or combine several disks with striping." },
    "n3-vm-backup-restore-file": {
      q: "A user deleted a single file on a backed-up VM. How do you recover it without restoring the whole VM?",
      choices: ["Use File Recovery from the vault", "Restore the VM to another group", "Fail over the VM with Site Recovery", "Recreate the VM from a snapshot"],
      explain: "<b>Full answer:</b> Use File Recovery: the portal provides a script that mounts the disks of the recovery point as local volumes. The script, run on a machine with the same OS, mounts the recovery point over iSCSI. After copying the files, remember to unmount (Unmount disks) on the portal side." },
    "n3-vm-move-region": {
      q: "What method does Microsoft recommend for moving VMs from one Azure region to another?",
      choices: ["Azure Resource Mover", "az resource move", "Azure Migrate", "Azure Import/Export"],
      explain: "<b>Full answer:</b> Azure Resource Mover (which relies on Site Recovery) — ARM does not let you change the region of a resource. The region of a resource is immutable. Resource Mover handles the dependencies (VNet, NSG, disks) and validates the prerequisites before the move." },
    "n3-appservice-vnet": {
      q: "A web app must reach a database in a private VNet, without exposing the database to the Internet. Which feature do you enable?",
      choices: ["VNet integration of the web app", "A private endpoint on the web app", "A hybrid connection to Bastion", "An IP access restriction"],
      explain: "<b>Full answer:</b> Virtual network integration (VNet integration) on a subnet delegated to Microsoft.Web. Don't mix them up: VNet integration handles OUTBOUND traffic from the app to the VNet; a private endpoint on the app handles INBOUND traffic from the VNet." },
    "n3-appservice-cert": {
      q: "You add a custom domain to a web app. Which DNS records do you need?",
      choices: ["A CNAME or A, and a TXT", "An MX and a validation TXT", "An NS and a zone SOA", "A CNAME and a CAA"],
      explain: "<b>Full answer:</b> A CNAME (or A) to the app plus a TXT (asuid) to validate domain ownership. The asuid.mysite TXT proves that you control the domain. Only then do you bind a certificate (free App Service Managed Certificate, or from Key Vault)." },
    "n3-aci-vs-aks": {
      q: "A nightly batch job must run a container for 20 minutes, once a day, at the lowest cost. Which service?",
      choices: ["Azure Container Instances", "Azure Kubernetes Service", "A permanent Spot VM", "App Service Premium"],
      explain: "<b>Full answer:</b> Azure Container Instances, billed per second of execution, triggered by a Logic App or a runbook. An AKS cluster bills its nodes continuously. ACI costs nothing when nothing is running, which makes it the standard answer for a short, occasional job." },
    "n3-aks-scale-zero": {
      q: "You want an AKS node pool to go down to zero nodes at night. Which constraint applies?",
      choices: ["Only a user node pool can go down to zero", "Only a system node pool can go down to zero", "No node pool can go down to zero", "A pool only reaches zero with Spot VMs"],
      explain: "The system node pool hosts CoreDNS, metrics-server and the other system components: at least one node must remain for the cluster to work." },
    "n3-bicep-loop": {
      q: "A Bicep template must create 5 storage accounts named st01 to st05. Which construct do you use?",
      choices: ["A for loop over range(), with padLeft", "A module called five times with a fixed name", "An if condition on each resource", "An array parameter without a loop"],
      explain: "<b>Full answer:</b> A for loop over a range, with padLeft or an index format to build the name. Bicep supports loops on resources, properties, variables and outputs. The ARM JSON equivalent is the copy element." },
    "n3-deployment-scope": {
      q: "A template must create a resource group AND THEN resources inside it. At which scope do you deploy it?",
      choices: ["At subscription scope", "At resource group scope", "At tenant scope", "At management group scope"],
      explain: "<b>Full answer:</b> At subscription scope (az deployment sub create): you cannot create a resource group from a resource group deployment. Four deployment scopes: tenant, management group, subscription and resource group. From the subscription scope, you create the RG, then call a module targeting that RG." },
    "n3-nsg-both": {
      q: "A VM does not respond over HTTP. The NIC's NSG allows port 80, the subnet's does not. What happens?",
      choices: ["The traffic is blocked", "The traffic passes, since the NIC's NSG wins", "The traffic passes, since the subnet's NSG is ignored", "The traffic depends on the SKU of the public IP"],
      explain: "<b>Full answer:</b> The traffic is blocked: for inbound traffic, the subnet's NSG is evaluated first and BOTH must allow it. Inbound: subnet then NIC. Outbound: NIC then subnet. In both cases, a single deny is enough to block the flow." },
    "n3-nsg-priority-trap": {
      q: "An NSG has a priority 100 rule “Deny 3389 from Internet” and a priority 200 rule “Allow 3389 from 10.0.0.0/8”. Can a device at 10.1.2.3 connect over RDP?",
      choices: ["Yes: rule 100 only targets Internet sources", "No: rule 100 blocks port 3389 for everyone", "No: the lowest priority number always wins", "Yes, but only if rule 100 is deleted"],
      explain: "<b>Full answer:</b> Yes: rule 100 does not match a private source (Internet service tag), so rule 200 applies. Priority only decides between rules that MATCH the flow. A rule that does not match is simply ignored, whatever its priority." },
    "n3-asg-usecase": {
      q: "You must allow traffic from the web servers to the database servers on port 1433, knowing that the VMs are continuously created and destroyed. Which approach?",
      choices: ["Two ASGs, and an NSG rule from one to the other", "An IP list updated at each creation", "An NSG rule open to the VirtualNetwork service tag", "Two peered VNets, one per role"],
      explain: "<b>Full answer:</b> Create two ASGs (web and db), assign them to the NICs, and write an NSG rule with source ASG-web and destination ASG-db. With ASGs, the rule never changes: the NIC's group membership decides. This avoids any IP address maintenance." },
    "n3-hub-spoke": {
      q: "In a hub-and-spoke topology, two spokes must communicate with each other through the hub's firewall. What should you configure?",
      choices: ["A UDR on each spoke to the firewall", "The transitivity option on each peering", "A direct peering between the two spokes", "The Use remote gateways option on each spoke"],
      explain: "<b>Full answer:</b> A UDR on each spoke sending the other spoke's prefix to the private IP of the Azure Firewall, and the matching network rules in the firewall. Peering is not transitive: without UDRs, the spokes cannot see each other. With the UDRs, the traffic is steered to the firewall, which acts as the central router." },
    "n3-vnet-address-change": {
      q: "Can you modify the address space of a VNet that is already peered?",
      choices: ["Yes, then you must resync the peering", "Yes, without any further action", "No, you must delete and recreate the VNet", "No, unless the subnets are empty"],
      explain: "<b>Full answer:</b> Yes, today you can, but the peering must be resynchronized so that the remote VNet learns the new prefixes. You used to have to delete and recreate the peering. Now you can add ranges and then run a peering sync; the ranges must still not overlap." },
    "n3-subnet-delete": {
      q: "Deleting a subnet fails with “Subnet is in use”. Which resources typically block it?",
      choices: ["NICs, private endpoints or delegations", "An associated NSG and route table", "An active peering to another VNet", "A private DNS zone linked to the VNet"],
      explain: "<b>Full answer:</b> NICs, private endpoints, service delegations, gateways or service instances integrated into the subnet. Private endpoints and delegations (App Service, Container Apps, SQL Managed Instance) are the most frequent blockers, and the least visible at first glance." },
    "n3-lb-noresponse": {
      q: "A Standard Load Balancer sends no traffic to its backend VMs, yet the VMs respond locally. Which cause do you check first?",
      choices: ["The health probe and the NSG blocking it", "The number of instances and their size", "The DNS zone and the TLS certificate", "The peering and the route table"],
      explain: "<b>Full answer:</b> The health probe (port, path, protocol) and an NSG that does not allow the AzureLoadBalancer service tag. An HTTP probe on a path that returns 302 or 404 marks the instance as unhealthy. And you must always allow inbound AzureLoadBalancer in the NSG." },
    "n3-lb-outbound": {
      q: "VMs behind a Standard Load Balancer, without their own public IP, no longer have outbound Internet access. Why?",
      choices: ["This SKU provides no default Internet outbound", "This SKU blocks outbound until an NSG is added", "The health probe removes the VMs from outbound", "The VMs must have a second network interface"],
      explain: "<b>Full answer:</b> Standard LB no longer provides default outbound SNAT: you need an explicit outbound rule, a NAT Gateway or a public IP per instance. Azure has made default outbound access explicit. The recommended answer today is NAT Gateway: plenty of SNAT ports and a predictable outbound IP." },
    "n3-agw-vs-lb": {
      q: "You must route /api to one pool of VMs and /images to another, with TLS termination and OWASP protection. Which service?",
      choices: ["Application Gateway with WAF", "Standard Load Balancer with NSG", "Traffic Manager with WAF", "Azure Firewall Premium"],
      explain: "<b>Full answer:</b> Application Gateway with WAF, using path-based routing. Only a layer 7 service reads the URL path. Load Balancer, at L4, only sees IP and port. Front Door would do the same thing, but globally." },
    "n3-fd-vs-tm": {
      q: "An application is deployed in 3 regions; you must route each user to the closest region, with static caching and instant failover in an outage. Which service?",
      choices: ["Azure Front Door", "Traffic Manager", "Application Gateway", "Global Load Balancer"],
      explain: "<b>Full answer:</b> Azure Front Door: global L7 proxy, with caching, WAF and failover that does not depend on the DNS TTL. Traffic Manager also does Performance routing, but its failover depends on the expiry of the clients' DNS cache, which can take several minutes." },
    "n3-vpn-tunnel-down": {
      q: "A site-to-site VPN tunnel does not come up. What do you check first?",
      choices: ["The shared key and the IPsec/IKE settings", "The public IP SKU and the VM size", "The peering between the hub and the spokes", "The private DNS zone and its records"],
      explain: "<b>Full answer:</b> The same shared key on both sides, compatible IPsec/IKE settings, the public address declared in the local network gateway and the advertised prefixes. The local network gateway models the remote site: public IP and prefixes. A mistake in these prefixes lets the tunnel come up without any traffic going through." },
    "n3-vnet-dns": {
      q: "VMs in a VNet must resolve the names of an on-premises AD domain. Which configuration?",
      choices: ["Declare the local DNS servers as the VNet's DNS", "Create a public DNS zone with the same name", "Fill in the hosts file of each VM", "Enable a Microsoft.DNS service endpoint"],
      explain: "<b>Full answer:</b> Declare the on-premises DNS servers as custom DNS of the VNet (or deploy an Azure DNS Private Resolver with forwarding rules). After changing a VNet's DNS, you must restart the VMs (or renew the DHCP lease) so that they pick up the new server." },
    "n3-privatedns-autoreg": {
      q: "A VNet is already linked to a private DNS zone with auto-registration. Can you enable auto-registration of that same VNet on a second zone?",
      choices: ["No: a VNet has only one registration zone", "Yes: the VMs are registered in both zones", "Yes, if both zones are in the same resource group", "No: a zone accepts only one linked VNet"],
      explain: "A VNet can have only one auto-registration zone, but it can be linked to other zones for resolution only. The reverse is allowed: the same zone can register the VMs of several VNets." },
    "n3-bastion-cost": {
      q: "A team complains about the cost of Azure Bastion, used a few hours a week in a test VNet. Which alternative do you consider?",
      choices: ["The Developer SKU of Bastion", "The Premium SKU of Bastion", "A public IP on each VM", "A dedicated site-to-site VPN"],
      explain: "<b>Full answer:</b> The Developer SKU (free, no dedicated subnet, for occasional use in a single VNet) or a jump host stopped when not in use. Bastion Basic and Standard are billed by the hour, continuously. Opening RDP to the Internet is still out of the question; Defender's Just-In-Time VM Access is another option." },
    "n3-servicetag-fw": {
      q: "A VM behind Azure Firewall must only reach update.microsoft.com. What is the clean way to express this?",
      choices: ["An application rule on the FQDN", "A network rule opening 443 to the Internet", "An NSG with the Internet service tag", "A DNAT rule to the site's IP"],
      explain: "<b>Full answer:</b> An application rule on the FQDN, without opening 443 to the Internet in the network rules. Network rules are evaluated BEFORE application rules: opening 443 to the Internet on the network side would completely bypass the FQDN filtering." },
    "n3-fw-forcedtunnel": {
      q: "You add a 0.0.0.0/0 UDR to the Azure Firewall on the subnet of a Bastion gateway. What is the risk?",
      choices: ["Breaking the Bastion service", "Exposing Bastion to the Internet", "Bypassing the firewall", "Losing the VMs' private IP"],
      explain: "<b>Full answer:</b> Breaking the service: managed subnets such as AzureBastionSubnet and GatewaySubnet do not support arbitrary forced tunneling. Some infrastructure subnets have their own routing requirements. On AzureFirewallSubnet itself, a default route to the firewall would create a loop." },
    "n3-effective-routes": {
      q: "The traffic from a VM to a partner does not take the expected path. Which tool shows what Azure actually applies?",
      choices: ["The effective routes of the network interface", "The route table associated with the subnet", "The VM's Activity Log", "The NSG's effective rules"],
      explain: "<b>Full answer:</b> The effective routes on the VM's NIC, or Next hop in Network Watcher. Effective routes merge system routes, BGP and UDRs as Azure evaluates them. They are the ground truth, better than reading the route table alone." },
    "n3-nsgflow": {
      q: "The security team asks for a history of all accepted and denied network flows that can be queried. Which solution?",
      choices: ["VNet flow logs, with Traffic Analytics", "Boot diagnostics, with a storage account", "IP flow verify, run every hour", "The Activity Log, exported to an Event Hub"],
      explain: "Flow logs record each flow with its decision, and Traffic Analytics aggregates them in Log Analytics. NSG flow logs are at end of life: you can no longer create them since June 2025 and their retirement is planned for September 2027. So enable the VNet ones. IP flow verify only tests one flow at a time." },
    "n3-multi-nic": {
      q: "You want to add a second network interface to an existing VM. What should you know?",
      choices: ["The VM must be deallocated first", "The VM can stay on during the change", "The second NIC can be in another VNet", "The second NIC requires a public IP"],
      explain: "<b>Full answer:</b> The VM must be deallocated, its size must support several NICs, and all the NICs must be in the same VNet. The number of NICs depends on the VM size. The NICs can be in different subnets, but never in different VNets." },
    "n3-alert-noise": {
      q: "A CPU alert fires dozens of times a night for a transient one-minute spike. How do you reduce the noise without losing the signal?",
      choices: ["Lengthen the window and use a dynamic threshold", "Shorten the evaluation period to one minute", "Change the alert severity to Sev 4", "Disable the alert during the night"],
      explain: "<b>Full answer:</b> Increase the granularity and the aggregation window (for example the average over 15 minutes) and use a dynamic threshold. Other levers: suppression rules (alert processing rules) during maintenance windows, and alert grouping." },
    "n3-vm-memory-metric": {
      q: "You want to alert on the available memory of a Windows VM, but the metric does not appear. Why?",
      choices: ["It needs an agent inside the OS", "It requires a Premium VM size", "It requires restarting the VM", "It only exists for Linux VMs"],
      explain: "<b>Full answer:</b> Guest metrics require an agent: you must deploy the Azure Monitor Agent with a DCR that collects performance counters. Platform metrics are seen from the hypervisor: CPU, disk, network. Everything inside the OS (memory, logical disk space) needs an agent." },
    "n3-law-region": {
      q: "A European company must guarantee that its logs do not leave the EU. Which choice is decisive?",
      choices: ["The region of the workspace", "The region of the VMs", "The SKU of the workspace", "The retention period"],
      explain: "<b>Full answer:</b> The REGION of the Log Analytics workspace, because that is where the data is stored. A VM in one region can send its logs to a workspace in another region: the workspace determines where the data is located, and often the egress charges." },
    "n3-diag-missing": {
      q: "The logs of an NSG do not appear in Log Analytics although the workspace works for the VMs. What is the most likely cause?",
      choices: ["No diagnostic setting exists on the NSG", "No agent is installed on the NSG", "No rule of the NSG is set to Allow", "No VM is associated with the NSG"],
      explain: "<b>Full answer:</b> No diagnostic setting was created on the NSG: resource logs are never collected by default. Each resource has its own diagnostic settings. To do it at scale, use a DeployIfNotExists policy that creates them automatically on all resources of a type." },
    "n3-backup-crossregion": {
      q: "The company requires that VMs can be restored in another region even if the primary region is completely unavailable. What do you configure?",
      choices: ["A GRS vault with Cross Region Restore", "A ZRS vault with soft delete", "An LRS vault with manual snapshots", "An RA-GRS account for the disks"],
      explain: "<b>Full answer:</b> A Recovery Services vault with GRS redundancy and Cross Region Restore enabled. Cross Region Restore lets you restore from the secondary region without waiting for a Microsoft failover. It requires GRS redundancy, which cannot be changed once items are protected." },
    "n3-backup-vs-asr": {
      q: "A critical application tolerates at most 15 minutes of data loss and 1 hour of downtime in a regional disaster. Which solution?",
      choices: ["Azure Site Recovery", "Daily Azure Backup", "Disk snapshots every hour", "GRS storage account"],
      explain: "<b>Full answer:</b> Azure Site Recovery, which continuously replicates to another region with an RPO of a few seconds to a few minutes. Azure Backup, even with the enhanced policy, offers at best an RPO of a few hours. For an RPO of minutes, continuous replication is the only way." },
    "n3-asr-plan": {
      q: "A 3-tier application must fail over in a precise order: database, then application, then web. What do you use in ASR?",
      choices: ["A recovery plan with ordered groups", "A replication policy for each VM", "A test failover run three times", "An availability set per tier"],
      explain: "<b>Full answer:</b> A recovery plan with ordered groups and scripts or manual actions between the groups. A recovery plan orchestrates up to 7 groups, with Automation runbooks before or after each group. It is also what you test in a test failover." },
    "n3-update-noncompliant": {
      q: "Azure Update Manager shows “Assessment not available” for several VMs. Which cause do you check?",
      choices: ["Periodic assessment is not enabled", "The maintenance configuration has expired", "The VMs have no data disk", "The VMs are not in the same region"],
      explain: "<b>Full answer:</b> Periodic assessment is not enabled, or the VM is stopped, or its outbound access to the update endpoints is blocked. On a VM behind Azure Firewall, you must allow the FQDNs of the update services, otherwise the assessment never comes back." },
    "n3-mon-cost": {
      q: "The Log Analytics bill explodes after collection is enabled on 200 VMs. Which levers do you use?",
      choices: ["Reduce the data collected by the DCRs", "Spread the VMs over several workspaces", "Increase the sampling frequency", "Disable platform metrics"],
      explain: "<b>Full answer:</b> Restrict the counters and logs collected in the DCRs, adjust the retention per table, and consider the Basic or Auxiliary tier for verbose tables. The cost mostly comes from INGESTION. Collecting all Windows Event Logs in Verbose is the classic mistake: target the event IDs that are useful." },
    "n3-alert-actiongroup-test": {
      q: "An alert does fire in the portal but nobody receives an email. What do you check?",
      choices: ["The associated action group", "The severity of the alert", "The evaluation window", "The destination workspace"],
      explain: "<b>Full answer:</b> The associated action group: correct address, action enabled, notification not unsubscribed, and no alert processing rule that suppresses the notification. The portal lets you test an action group. Also watch the rate limits on email notifications per address." },
    "n3-activitylog-export": {
      q: "The audit asks you to keep a record of all resource deletions for 2 years. What do you set up?",
      choices: ["Export the Activity Log to a workspace", "Read the Activity Log, kept for two years", "Set a CanNotDelete lock everywhere", "Enable soft delete on the resources"],
      explain: "<b>Full answer:</b> A diagnostic setting on the Activity Log exporting to a Log Analytics workspace with 2 years of retention (or an immutable storage account). The native Activity Log is only kept for 90 days. Exporting to immutable storage is the strongest answer for an audit." },
    "n3-resource-health-alert": {
      q: "You want to be notified when Azure itself degrades a VM (unplanned maintenance, host failure). Which alert do you create?",
      choices: ["A Resource Health alert", "A CPU metric alert", "A log alert on Heartbeat", "A budget alert"],
      explain: "<b>Full answer:</b> A Resource Health alert on the resource, complemented by a Service Health alert at subscription level. A VM shut down by a host failure no longer emits metrics: the CPU alert does not fire, it goes silent. Resource Health detects exactly this case." },

    /* ---------- CODE ---------- */
    "c-az-group": {
      q: "Complete the command to create a resource group. Which word is missing in place of ???",
      explain: "az group create is the command. The PowerShell counterpart is New-AzResourceGroup -Name rg-prod -Location westeurope." },
    "c-az-role": {
      q: "Complete the command that assigns the Reader role to a user on a resource group. Which command subgroup is missing?",
      explain: "az role assignment create. The three mandatory parameters mirror the three parts of RBAC: assignee, role and scope." },
    "c-az-role-list": {
      q: "What exactly does this command return?",
      choices: ["All of her assignments, including inherited ones", "Her assignments on the current subscription only", "Her administration roles in Entra ID", "The Azure roles she could receive"],
      explain: "<b>Full answer:</b> All of Marie's role assignments in all subscriptions, including those inherited from parent scopes. Without --include-inherited, you only see assignments set exactly at the queried scope — hence the impression of a “role not found” when it is inherited." },
    "c-az-policy": {
      q: "What effect does this policy definition have if it is assigned to a subscription?",
      choices: ["Any creation outside both regions is denied", "Any resource outside both regions is deleted", "Any creation outside both regions is logged", "Any creation in both regions is denied"],
      explain: "<b>Full answer:</b> Any creation or update of a resource outside West Europe and France Central is denied. Deny blocks the operation at the time of the ARM request. To only report it, you would replace the effect with audit." },
    "c-policy-tag": {
      q: "This policy must ADD the Environment tag to resources created without it. Which effect is missing in place of ???",
      explain: "Append adds the field at creation time. To ALSO fix resources that already exist, you would need the modify effect plus a remediation task." },
    "c-ps-user": {
      q: "What is the correct Microsoft Graph PowerShell command to create an Entra ID user?",
      choices: ["New-MgUser -DisplayName \"Marie\" -UserPrincipalName …", "New-AzUser -DisplayName \"Marie\" -UserPrincipalName …", "Add-MgUser -DisplayName \"Marie\" -UserPrincipalName …", "New-AzureADUser -Name \"Marie\" -UserPrincipalName …"],
      code: "# Module: Microsoft.Graph.Users\n???",
      explain: "<b>Full answer:</b> New-MgUser -DisplayName \"Marie\" -UserPrincipalName marie@contoso.com -AccountEnabled -PasswordProfile $pp -MailNickname marie. The AzureAD module is retired: Microsoft Graph PowerShell (Mg) is its replacement. On the CLI side, the equivalent is az ad user create." },
    "c-az-lock": {
      q: "Complete the command that prevents the deletion of a resource group. Which --lock-type value is missing?",
      explain: "The two possible values are CanNotDelete and ReadOnly. ReadOnly would also block starting and stopping the VMs in the group." },
    "c-az-storage-create": {
      q: "Complete the command to create a zone-redundant storage account. Which --sku value is missing?",
      explain: "SKU format: Standard_LRS, Standard_ZRS, Standard_GRS, Standard_RAGRS, Standard_GZRS, Standard_RAGZRS, Premium_LRS, Premium_ZRS." },
    "c-az-sas": {
      q: "What exactly does this command generate?",
      choices: ["A read-only URL, valid until it expires", "A read-only URL, valid with no time limit", "A write URL on the whole docs container", "A temporary access key for the stprod account"],
      code: "az storage blob generate-sas --account-name stprod \\\n  -c docs -n report.pdf --permissions r \\\n  --expiry 2026-09-30T23:59Z --https-only --full-uri",
      explain: "<b>Full answer:</b> A full URL giving READ-ONLY access to this specific blob, over HTTPS, until September 30, 2026. --permissions r for read. The usual letters: r read, w write, d delete, l list, a add, c create. --full-uri returns the ready-to-use URL." },
    "c-az-blob-tier": {
      q: "Complete the command that moves a blob to long-term cold storage. Which --tier value is missing?",
      explain: "The possible values are Hot, Cool, Cold and Archive. Archive requires rehydration before any read and a billed minimum retention of 180 days." },
    "c-lifecycle-json": {
      q: "What does this lifecycle rule do?",
      choices: ["Cool after 30 days, deletion after 365 days", "Archive after 30 days, deletion after 365 days", "Cool after 30 days, back to Hot after 365 days", "Deletion after 30 days, except for logs/"],
      explain: "<b>Full answer:</b> It moves to Cool the blobs with the logs/ prefix not modified for 30 days, then deletes them after 365 days. Rules are evaluated once a day: the effect is never immediate. You can also target daysAfterLastAccessTimeGreaterThan if access tracking is enabled." },
    "c-az-share": {
      q: "Complete the command that creates a 500 GB file share. Which parameter is missing in place of ???",
      code: "az storage share-rm create -g rg-prod \\\n  --storage-account stprod -n share --??? 500",
      explain: "On a Standard account, the quota is a ceiling; on a Premium FileStorage account, it determines the PROVISIONED capacity, and therefore the IOPS and the price." },
    "c-azcopy": {
      q: "What exactly does this AzCopy command do?",
      choices: ["It deletes from the container what no longer exists locally", "It deletes from the local folder what is no longer online", "It copies the new files without deleting anything", "It moves the files and empties the local folder"],
      code: "azcopy sync \"C:\\data\" \\\n  \"https://stprod.blob.core.windows.net/backup?<SAS>\" \\\n  --recursive --delete-destination=true",
      explain: "<b>Full answer:</b> It makes the backup container identical to the local folder, deleting on the cloud side what no longer exists locally. --delete-destination=true is destructive: a mistake in the source path can empty the destination. Test it first with the prompt value." },
    "c-az-vm-create": {
      q: "Complete the command that creates a Linux VM with SSH key authentication. Which parameter is missing?",
      explain: "--generate-ssh-keys creates the pair in ~/.ssh if it does not exist. For a password, you would use --admin-password, not recommended on Linux." },
    "c-az-vm-deallocate": {
      q: "Which command stops the compute billing of a VM?",
      choices: ["Command b", "Command a", "Both commands", "Neither of them"],
      explain: "<b>Full answer:</b> b) az vm deallocate — az vm stop leaves the VM allocated and therefore billed. Frequent exam trap. In both cases, managed disks are still billed; only compute stops being billed after a deallocation." },
    "c-az-vm-resize": {
      q: "Complete the command that resizes a VM. Which parameter is missing in place of ???",
      explain: "If the target size is not available on the current host cluster, you must first run az vm deallocate, then run the resize again." },
    "c-az-image": {
      q: "Put the steps for creating a managed image from a Windows VM in order.",
      steps: ["Run Sysprep /generalize /oobe /shutdown in the VM", "az vm deallocate to deallocate the VM", "az vm generalize to mark the VM as generalized", "az image create to produce the managed image", "az vm create --image to deploy a new VM from the image"],
      explain: "Sysprep first in the guest, then the three steps on the Azure side. Skipping az vm generalize causes an explicit error when creating the image." },
    "c-bicep-storage": {
      q: "What does this Bicep file produce?",
      choices: ["Three accounts, from prefix01 to prefix03", "Three accounts, from prefix00 to prefix02", "A single account, named prefix03", "An error, since range() starts at 0"],
      code: "param prefix string\nparam nb int = 3\n\nresource st 'Microsoft.Storage/storageAccounts@2023-01-01' = [for i in range(0, nb): {\n  name: '${prefix}${padLeft(i+1, 2, '0')}'\n  location: resourceGroup().location\n  sku: { name: 'Standard_LRS' }\n  kind: 'StorageV2'\n}]",
      explain: "<b>Full answer:</b> Three storage accounts named prefix01, prefix02 and prefix03 in the region of the resource group. range(0, nb) produces 0, 1, 2; padLeft formats on two digits. resourceGroup().location avoids hard-coding the region." },
    "c-bicep-output": {
      q: "Which Bicep keyword is missing to expose a value at the end of the deployment?",
      explain: "The four basic keywords in Bicep: param (input), var (variable), resource (resource) and output (output), plus module." },
    "c-arm-mode": {
      q: "What is the danger of this command on a resource group that already contains 12 resources?",
      choices: ["Resources missing from the template are deleted", "Existing resources are recreated as duplicates", "Existing resources are all restarted", "None, since Complete is the default mode"],
      explain: "<b>Full answer:</b> Complete mode DELETES all the resources of the group that are missing from the template. The default mode is Incremental. Complete makes the resource group an exact mirror of the template — only run it after a what-if." },
    "c-az-vmss-autoscale": {
      q: "What does this command configure?",
      choices: ["The autoscale profile of the scale set", "The CPU rule that adds instances", "A fixed number of 10 instances", "The alert sent beyond 10 instances"],
      explain: "<b>Full answer:</b> The autoscale profile of the scale set: 2 instances by default, never fewer than 2, never more than 10 — the trigger rules still have to be added. You then need az monitor autoscale rule create to define the metric and the threshold, for example CPU above 70% for 10 minutes." },
    "c-az-aks": {
      q: "Complete the command that allows the AKS cluster to pull images from the ACR. Which parameter is missing?",
      explain: "--attach-acr assigns the AcrPull role to the cluster's managed identity. It is the recommended method, far better than the registry's admin user." },
    "c-az-vnet": {
      q: "Complete the command that creates a VNet with its first subnet. Which parameter is missing in place of ???",
      explain: "Reminder: a /24 offers 251 usable IPs, as Azure reserves 5 addresses in each subnet." },
    "c-az-nsg-rule": {
      q: "What does this NSG rule do?",
      choices: ["It allows inbound HTTPS from the Internet", "It allows outbound HTTPS to the Internet", "It allows inbound HTTPS from the VNet", "It allows all inbound TCP from the Internet"],
      explain: "<b>Full answer:</b> It allows inbound HTTPS from the Internet, at priority 200 — so after any rule with a lower number that matches the same flow. Internet is a service tag. Priority 200 means that a Deny rule at 100 matching the same flow would win." },
    "c-az-peering": {
      q: "Put the steps for setting up a working peering between vnet-hub and vnet-spoke in order.",
      steps: ["Check that the address spaces of the two VNets do not overlap", "Create the peering from vnet-hub to vnet-spoke with --allow-gateway-transit", "Create the peering from vnet-spoke to vnet-hub with --use-remote-gateways", "Check that the state of both peerings is Connected", "Test connectivity between a VM in each VNet"],
      explain: "Peering is created in BOTH directions: as long as only one side exists, the state stays Initiated and nothing goes through." },
    "c-az-routetable": {
      q: "What effect does this route have once the table is associated with the snet-spoke subnet?",
      choices: ["All the subnet's outbound traffic goes through 10.0.1.4", "Only traffic inside the VNet goes through 10.0.1.4", "All the subnet's inbound traffic goes through 10.0.1.4", "All the subnet's outbound traffic is blocked"],
      code: "az network route-table route create -g rg-prod \\\n  --route-table-name rt-spoke -n to-firewall \\\n  --address-prefix 0.0.0.0/0 \\\n  --next-hop-type VirtualAppliance \\\n  --next-hop-ip-address 10.0.1.4",
      explain: "<b>Full answer:</b> All outbound traffic from the subnet, including to the Internet, is redirected to the 10.0.1.4 appliance. This is forced tunneling to a firewall. Be careful never to apply such a route to the firewall's own subnet: it would create a loop." },
    "c-az-privateendpoint": {
      q: "Put the steps for making a storage account reachable only privately from a VNet in order.",
      steps: ["Create the private endpoint in the target subnet, with the blob group-id", "Create the privatelink.blob.core.windows.net private DNS zone", "Link the private DNS zone to the VNet with a virtual network link", "Create the DNS zone group attached to the private endpoint", "Disable public network access on the storage account", "Check from a VM that nslookup returns a private IP"],
      explain: "The order matters: cut public access last, once private resolution is validated, or you may lock yourself out." },
    "c-az-lb": {
      q: "Complete the command that creates the health probe of a Load Balancer. Which subgroup is missing in place of ???",
      explain: "Without a probe that succeeds, no instance is considered healthy and the Load Balancer sends no traffic. A path that returns 302 makes the probe fail." },
    "c-az-bastion-subnet": {
      q: "Why does this command always fail?",
      choices: ["The subnet must be named AzureBastionSubnet", "The subnet must be a /24 or larger", "The public IP must use the Basic SKU", "The --sku parameter is mandatory"],
      explain: "Three mandatory names to remember: GatewaySubnet, AzureFirewallSubnet and AzureBastionSubnet. Size of the last one: /26 recommended, /27 minimum apart from the Basic SKU." },
    "c-az-dns": {
      q: "Complete the command that adds an A record to a private DNS zone. Which record type is missing?",
      explain: "Common types: a (IPv4), aaaa (IPv6), cname (alias), mx (mail), txt (validation), srv (services)." },
    "c-nslookup-pe": {
      q: "From a VM in the VNet, nslookup returns this. What can you conclude?",
      choices: ["Private resolution works", "Resolution still uses the public IP", "The private endpoint is not approved", "The storage account is unreachable"],
      explain: "<b>Full answer:</b> Private resolution works: the public name is correctly redirected to the private IP of the private endpoint. A public address in the response would mean the opposite: private zone missing, not linked to the VNet, or a VM using a custom DNS that does not forward to Azure." },
    "c-kql-heartbeat": {
      q: "What does this KQL query return?",
      choices: ["The machines silent for more than 15 minutes", "The machines active for less than 15 minutes", "The machines created in the last hour", "The number of heartbeats received per machine"],
      explain: "<b>Full answer:</b> The machines whose last sign of life is more than 15 minutes old — so they are probably unreachable. It is the classic query model for a “silent VM” alert. Connect it to a log alert rule with an evaluation frequency of 5 minutes." },
    "c-kql-summarize": {
      q: "Complete the query that gives the number of events per computer. Which operator is missing in place of ???",
      explain: "summarize aggregates, project selects columns, extend computes new ones, where filters. The default column name of a count() is count_." },
    "c-kql-perf": {
      q: "What does this query produce?",
      choices: ["The average CPU per machine, every 5 minutes", "The maximum CPU per machine, every 5 minutes", "The average CPU of all machines combined", "The machines whose CPU exceeds 5%"],
      explain: "<b>Full answer:</b> A time chart of the average CPU per machine, aggregated in 5-minute slices. bin() cuts time into regular slices: it is the essential tool for any time series in KQL. render chooses the visualization." },
    "c-kql-activity": {
      q: "What is this query on the AzureActivity table for?",
      choices: ["Finding out who deleted which resource, and when", "Finding out which deletions failed, and why", "Listing the resources protected by a lock", "Restoring the resources deleted by mistake"],
      explain: "<b>Full answer:</b> Finding who deleted which resource, when and in which resource group. It is the standard audit query. It requires the Activity Log to be exported to the workspace by a diagnostic setting — otherwise the table is empty." },
    "c-az-monitor-alert": {
      q: "What does this command create?",
      choices: ["A metric alert on the average CPU", "A log alert on CPU spikes", "An autoscale rule at 80% CPU", "A dashboard of the VM's CPU"],
      code: "az monitor metrics alert create -n cpu-high -g rg-prod \\\n  --scopes /subscriptions/<id>/resourceGroups/rg-prod/providers/Microsoft.Compute/virtualMachines/vm-web01 \\\n  --condition \"avg Percentage CPU > 80\" \\\n  --window-size 15m --evaluation-frequency 5m \\\n  --action ag-ops",
      explain: "<b>Full answer:</b> A metric alert that fires if the average CPU over 15 minutes exceeds 80%, evaluated every 5 minutes, notifying the ag-ops action group. The aggregation window smooths out transient spikes; the evaluation frequency determines responsiveness. Tune both together to avoid noise." },
    "c-az-backup": {
      q: "Put the steps for protecting a VM with Azure Backup from the command line in order.",
      steps: ["Create the Recovery Services vault in the VM's region", "Set the vault redundancy (GRS for cross-region restore) BEFORE any protection", "Create or choose a backup policy (frequency and retention)", "Enable protection of the VM with this policy", "Trigger a first on-demand backup to validate", "Check the available recovery points"],
      explain: "The redundancy of a vault can no longer be changed once an item is protected in it: this is the most common ordering trap." },
    "c-az-diag": {
      q: "Complete the command that sends the logs of an NSG to a Log Analytics workspace. Which subgroup is missing?",
      code: "az monitor ??? create -n diag-nsg \\\n  --resource <NSG resourceId> \\\n  --workspace <workspace resourceId> \\\n  --logs '[{\"category\":\"NetworkSecurityGroupEvent\",\"enabled\":true}]'",
      explain: "Without a diagnostic setting, no resource log is collected. To do it at scale, use a DeployIfNotExists policy on a whole scope." },
    "c-ps-vm-list": {
      q: "Which PowerShell command lists all the running VMs of a subscription?",
      choices: ["Get-AzVM -Status | Where-Object PowerState -eq \"VM running\"", "Get-AzVM -Status | Where-Object ProvisioningState -eq \"Started\"", "Get-AzVM -State Running -AllSubscriptions", "Get-AzVMUsage | Where-Object CurrentValue -gt 0"],
      explain: "Without -Status, Get-AzVM does not return the power state. Az cmdlets use the Az prefix, and the AzureRM module is retired." },
    "c-ps-storage-key": {
      q: "What does this PowerShell sequence do?",
      choices: ["It lists the blobs with the Entra ID identity", "It lists the blobs with the account key", "It downloads the blobs of the docs container", "It generates a SAS for the docs container"],
      explain: "<b>Full answer:</b> It lists the blobs by authenticating with the signed-in Entra ID identity, without using the account key. -UseConnectedAccount is the good practice: no more plain-text keys in scripts. It requires a data role such as Storage Blob Data Reader." },

    /* ---------- SEQUENCES ---------- */
    "o-vnet-firewall": {
      q: "Put the deployment of a hub with Azure Firewall protecting a spoke in order.",
      steps: ["Create the hub VNet with a /26 subnet named AzureFirewallSubnet", "Deploy Azure Firewall and its public IP in this subnet", "Create the spoke VNet with an address space that does not overlap the hub", "Peer the hub and the spoke in both directions", "Create a route table with 0.0.0.0/0 to the firewall's private IP", "Associate the route table with the spoke's subnet", "Add the network and application rules that allow the required flows"],
      explain: "The default route to the firewall never applies to the firewall's own subnet — that would create a routing loop." },
    "o-vm-restore": {
      q: "Put the restore of a single file from an Azure VM backup in order.",
      steps: ["Open the VM in the portal, Backup section, and choose File Recovery", "Select the recovery point you want", "Download the mount script and its password", "Run the script on a machine with the same operating system", "Copy the files from the mounted volumes", "Click Unmount disks to release the recovery point"],
      explain: "Forgetting to unmount leaves the recovery point locked for several hours and blocks the next operations." },
    "o-storage-secure": {
      q: "Put the steps for securing a publicly exposed storage account in order.",
      steps: ["Audit current access with the storage metrics and logs", "Assign the Entra ID data roles (Storage Blob Data Reader or Contributor) to the legitimate users", "Switch the applications to Entra ID authentication instead of keys", "Disable anonymous public access at account level", "Disable shared key authentication", "Create a private endpoint and the associated private DNS zone", "Disable public network access"],
      explain: "The order keeps you from locking yourself out: set up the new access BEFORE cutting the old one, and cut the public network last." },
    "o-entra-group-rbac": {
      q: "Put the clean delegation of a test environment's administration in order.",
      steps: ["Create a dedicated Entra ID security group, for example grp-dev-admins", "Add the relevant users to the group", "Create the rg-dev resource group that will define the scope", "Assign the Contributor role to the GROUP, at the rg-dev scope", "Check the effective assignments with az role assignment list"],
      explain: "Always assign to a group, never to individual users: this avoids reaching the limit of 4000 assignments and makes joiners and leavers easier to handle." },
    "o-vm-ha": {
      q: "Put the steps for making a VM-based web application zone-redundant in order.",
      steps: ["Check that the target region does offer availability zones", "Create the VMs, spreading them explicitly across zones 1, 2 and 3", "Create a Standard Load Balancer with a zone-redundant Standard public IP", "Create the backend pool and add the VMs of the three zones to it", "Create the health probe on the application port", "Create the load balancing rule linking frontend, probe and backend", "Allow the AzureLoadBalancer service tag in the NSG"],
      explain: "Classic mistakes: forgetting that a VM's zone is fixed at creation, and forgetting the NSG rule that lets the load balancer probes through." },
    "o-policy-remediate": {
      q: "Put the steps for bringing existing resources into compliance with Azure Policy in order.",
      steps: ["Create the policy definition with the Modify or DeployIfNotExists effect", "Assign the policy to the desired scope with a managed identity", "Assign this identity the required roles on the remediation scope", "Wait for the compliance evaluation or trigger a manual scan", "Create the remediation task on the non-compliant resources", "Check that they become compliant in the Compliance dashboard"],
      explain: "Without an identity or roles, the remediation task fails silently: this is the most frequent blocking point." },
    "o-diag-network": {
      q: "Put the troubleshooting steps for a VM unreachable over HTTPS from the Internet in order.",
      steps: ["Check that the VM is running and that the boot diagnostics are clean", "Check the public IP and its association with the NIC", "Review the effective security rules of the NIC (subnet NSG plus NIC)", "Run IP flow verify in Network Watcher to identify the rule at fault", "Check the effective routes to detect unexpected forced tunneling", "Check the firewall and the application service inside the OS"],
      explain: "Go from the broadest to the finest: platform, Azure network, then guest. Starting with the OS wastes time nine times out of ten." },
    "o-migration-storage": {
      q: "Put the migration of an on-premises file server to Azure Files with File Sync in order.",
      steps: ["Create the storage account and the target file share", "Deploy the Storage Sync Service in the same region", "Install the Azure File Sync agent on the Windows server and register it", "Create the sync group with the cloud endpoint pointing to the share", "Add the server endpoint on the local path to synchronize", "Wait for the initial synchronization to complete", "Enable cloud tiering with a free space threshold"],
      explain: "Cloud tiering is enabled AFTER the initial synchronization, otherwise you would tier files that have not been uploaded yet." },

    /* ---------- CASE STUDIES ---------- */
    "casA-1": {
      q: "Contoso wants to guarantee that teams only create resources in France Central and West Europe, across the three subscriptions. Which implementation is the easiest to maintain?",
      choices: ["One allowedLocations policy at the management group", "One allowedLocations policy per subscription", "One ReadOnly lock per resource group", "A custom role limited to two regions"],
      explain: "A single assignment at the management group covers everything and will automatically apply to future subscriptions attached to it." },
    "casA-2": {
      q: "The application team must manage the VMs in rg-app but must never modify the network, managed by the infrastructure team. What should you do?",
      choices: ["Virtual Machine Contributor on rg-app", "Contributor on the subscription", "Network Contributor on rg-app", "Owner on rg-app, with a network lock"],
      explain: "<b>Full answer:</b> Assign Virtual Machine Contributor on rg-app, and leave the VNets in a separate resource group managed by the network team. Separating network resources into their own resource group is the simplest delegation lever. Virtual Machine Contributor gives no control over the VNets." },
    "casA-3": {
      q: "The 40 VMs to migrate must survive the outage of one datacenter in the region. Which configuration do you choose?",
      choices: ["At least two zones, with a zone-redundant Load Balancer", "One availability set per tier, with a Basic Load Balancer", "Two regions, with Traffic Manager in Priority mode", "A single zone, with a proximity placement group"],
      explain: "<b>Full answer:</b> Spread the VMs across at least two availability zones, with a zone-redundant Standard Load Balancer. An availability set only protects against rack failures and maintenance; only zones protect against the loss of a datacenter, with a 99.99% SLA." },
    "casA-4": {
      q: "The development VMs run 24/7 although they are only used during office hours. Which action reduces the bill the fastest, without breaking anything?",
      choices: ["Enable daily auto-shutdown on these VMs", "Buy a 3-year reservation for these VMs", "Move these VMs to Spot, with no other change", "Reduce the size of their OS disks"],
      explain: "<b>Full answer:</b> Enable daily auto-shutdown on the development VMs, and add a runbook that starts them in the morning. A deallocated VM no longer bills compute. Reservations would be counterproductive here: they commit you 24/7 on an intermittent load." },
    "casA-5": {
      q: "The accounting archives must survive the total loss of the primary region, with read access even before any failover. Which redundancy?",
      choices: ["RA-GZRS", "GZRS", "GRS", "ZRS"],
      explain: "GRS replicates but does not open the secondary for reading. The RA prefix (read-access) is what gives the endpoint with the -secondary suffix." },
    "casA-6": {
      q: "Headquarters must reach the Azure VNets permanently and with encryption, with no budget for ExpressRoute. What do you deploy?",
      choices: ["A site-to-site VPN Gateway", "A point-to-site VPN per device", "A global VNet peering", "An Azure Bastion with the Premium SKU"],
      explain: "<b>Full answer:</b> A site-to-site VPN Gateway with the VpnGw1 SKU or higher, with a local network gateway describing the site. Point-to-site only suits mobile devices. Peering only connects Azure VNets, never a physical site." },
    "casA-7": {
      q: "Contoso wants to be able to restore any VM up to 30 days back, and to restore in another region if the primary goes down. What do you configure?",
      choices: ["A GRS vault with cross-region restore", "An LRS vault with 30 days of retention", "Daily snapshots copied by hand", "Azure Site Recovery with a short RPO"],
      explain: "<b>Full answer:</b> A GRS Recovery Services vault with Cross Region Restore enabled, and a daily retention policy of 30 days. The vault redundancy must be set BEFORE protecting the first item: it can no longer be changed afterwards." },
    "casA-8": {
      q: "The 1200 accounts of the on-premises AD must become usable in Azure without entering them twice. Which solution?",
      choices: ["Entra Connect with password hash sync", "Entra Domain Services with a trust", "A monthly CSV import of the accounts", "B2B invitations for each account"],
      explain: "<b>Full answer:</b> Microsoft Entra Connect (or Cloud Sync) with password hash synchronization. Password hash sync is the method recommended by default: simple, resilient, and it survives an outage of the local site." },
    "casB-1": {
      q: "Medical reports must be tamper-proof for 10 years, even against a compromised global administrator. What do you set up?",
      choices: ["A locked 10-year time-based retention", "An unlocked 10-year time-based retention", "A CanNotDelete lock on the storage account", "Soft delete set to its maximum duration"],
      explain: "<b>Full answer:</b> A LOCKED time-based immutability policy on the container, with a 10-year retention. An ARM lock can be removed by an Owner; a policy can be cancelled. Only locked immutability holds up, because even Microsoft can no longer shorten the retention." },
    "casB-2": {
      q: "No patient data may cross the public Internet, including between the Azure applications and the storage. What do you deploy?",
      choices: ["Private endpoints, with public access disabled", "Service endpoints, with the account firewall enabled", "An NSG that blocks the Internet service tag", "Short-lived SAS tokens, over HTTPS only"],
      explain: "<b>Full answer:</b> Private endpoints on the storage accounts, with the associated private DNS zones, then disable public network access. The service endpoint keeps the service's public IP and does not work from the on-premises network. The private endpoint gives a private IP, also reachable through the VPN." },
    "casB-3": {
      q: "All outbound traffic from the application VNets must be inspected and logged before reaching the Internet. Which architecture?",
      choices: ["A hub with Azure Firewall and a default UDR", "One NSG per subnet, denying the Internet", "One NAT Gateway per spoke, with a fixed IP", "An Application Gateway with WAF in the hub"],
      explain: "<b>Full answer:</b> A hub with Azure Firewall, peered spokes, and a 0.0.0.0/0 UDR to the firewall's private IP on each application subnet. The NSG filters but logs neither the application content nor the FQDNs. Azure Firewall brings centralized inspection and usable logs." },
    "casB-4": {
      q: "The audit requires proof that any unencrypted resource is detected within 24 hours. Which implementation?",
      choices: ["An Azure Policy initiative in Audit mode", "A ReadOnly lock on the resources", "A metric alert per account", "A monthly Azure Advisor report"],
      explain: "<b>Full answer:</b> Assign an Azure Policy initiative with the Audit effect covering encryption, and use the compliance dashboard plus an alert on changes. The compliance evaluation cycle runs about every 24 hours and the state can be exported. That is exactly the proof an auditor expects." },
    "casB-5": {
      q: "Administrators must hold their elevated rights only during an intervention, with a justification and an approval. Which feature?",
      choices: ["Privileged Identity Management", "Conditional Access with MFA", "The tenant's Security Defaults", "A temporary custom role"],
      explain: "<b>Full answer:</b> Privileged Identity Management, which makes roles eligible and temporarily activatable (Entra ID P2 license). PIM covers Entra ID roles and Azure roles. Each activation is logged, with optional MFA and approval and a maximum duration." },
    "casB-6": {
      q: "Fabrikam must keep a record of every administrative operation on its subscriptions for 3 years. What do you configure?",
      choices: ["An export of the Activity Log to a workspace", "Reading the Activity Log, kept for 3 years", "A Sev 0 alert on every operation", "A ReadOnly lock on the subscriptions"],
      explain: "<b>Full answer:</b> A diagnostic setting on the Activity Log to a Log Analytics workspace with the right retention, or to an immutable storage account. The native Activity Log only keeps 90 days. Exporting to immutable storage is the most robust answer for an auditor." },
    "casB-7": {
      q: "Regulations require Fabrikam to control the encryption keys of its VM disks itself. What do you set up?",
      choices: ["Customer keys in Key Vault, via a disk encryption set", "Platform encryption with keys managed by Microsoft", "Encryption at host, enabled on each VM", "A Premium account with double encryption"],
      explain: "<b>Full answer:</b> Customer-managed keys in Azure Key Vault, associated with a disk encryption set used by the managed disks. Platform encryption is always on but uses Microsoft keys. The disk encryption set is the object that links the disks to the key vault." },
    "casB-8": {
      q: "The patient portal exposed to the Internet must be protected against SQL injection and cross-site scripting. What do you deploy in front of it?",
      choices: ["An Application Gateway with WAF in Prevention", "An Application Gateway with WAF in Detection", "An Azure Firewall with network rules", "An NSG limited to ports 80 and 443"],
      explain: "<b>Full answer:</b> An Application Gateway with WAF in Prevention mode, relying on the OWASP Core Rule Set. Only a layer 7 service reads HTTP content. You often start in Detection mode to spot false positives, then switch to Prevention." },
    "casC-1": {
      q: "The WMS only tolerates 10 minutes of data loss and 2 hours of downtime in a regional disaster. Which solution?",
      choices: ["Azure Site Recovery with a recovery plan", "Azure Backup with a daily policy", "A GRS storage account for the disks", "Disk snapshots every 6 hours"],
      explain: "<b>Full answer:</b> Azure Site Recovery with a recovery plan ordered database, application, then web, regularly tested with a test failover. An RPO of 10 minutes rules out any periodic backup: you need continuous replication. The recovery plan guarantees the restart order of the tiers." },
    "casC-2": {
      q: "The carrier portal is deployed in Paris and Amsterdam; users must reach the fastest site and fail over within seconds if one goes down. Which service?",
      choices: ["Azure Front Door", "Traffic Manager", "Application Gateway", "Cross-region Load Balancer"],
      explain: "<b>Full answer:</b> Azure Front Door, a global L7 proxy with health probes and failover that does not depend on the DNS TTL. Traffic Manager only answers over DNS: failover waits for the client cache to expire. Front Door routes the traffic itself, in near real time." },
    "casC-3": {
      q: "The load on the portal increases tenfold for two hours a day, at a known time. Which autoscale configuration fits best?",
      choices: ["A scheduled profile, plus a metric rule", "A CPU rule alone, with a very low threshold", "A fixed capacity, sized for the peak", "A manual scale set, adjusted every day"],
      explain: "<b>Full answer:</b> A scheduled autoscale rule (recurring profile) that increases capacity before the peak, complemented by a metric rule as a safety net. A reactive metric rule always arrives late on a sudden peak. The scheduled profile provisions in advance, the metric rule absorbs the unexpected." },
    "casC-4": {
      q: "On-call staff must only be paged for critical incidents, and the application team notified by email for the rest. How do you structure this?",
      choices: ["Two action groups, depending on severity", "A single action group, with SMS and email", "A single Sev 0 alert for everything", "Suppression rules at night"],
      explain: "<b>Full answer:</b> Two separate action groups, associated with the alert rules according to their severity. Action groups are reusable and chosen rule by rule. Alert processing rules complete the setup for maintenance windows." },
    "casC-5": {
      q: "Parcel scans generate 5 TB of images a month, viewed intensively for 15 days and then almost never. Which storage strategy?",
      choices: ["A Hot → Cool → Archive lifecycle rule", "A direct upload to Archive from day one", "Permanent storage in Premium Block Blob", "Storage in Hot, with deletion after 15 days"],
      explain: "<b>Full answer:</b> A lifecycle rule: Hot for the first 30 days, then Cool, then Archive after 180 days. This respects the billed minimum durations (Cool 30 days, Archive 180 days) and avoids early deletion fees that would cancel out the savings." },
    "casC-6": {
      q: "The base of 20 VMs has been running permanently for 2 years, with no planned change. Which savings lever do you favor?",
      choices: ["3-year reservations with the Hybrid Benefit", "Spot VMs with an eviction policy", "An auto-shutdown every night and weekend", "A shorter backup retention"],
      explain: "<b>Full answer:</b> 3-year reservations (or a savings plan) on the families and regions concerned, complemented by the Azure Hybrid Benefit for Windows Server. Spot is ruled out for a production workload: Azure can evict the instance with 30 seconds' notice. Reservations and the Hybrid Benefit can be combined." },
    "casC-7": {
      q: "Tailwind wants a single dashboard showing the CPU, memory and disk space of its 60 VMs, with the dependency map. What do you deploy?",
      choices: ["VM Insights with the Azure Monitor Agent", "The platform metrics of the VMs", "Network Watcher and its flow logs", "Azure Advisor and its recommendations"],
      explain: "<b>Full answer:</b> VM Insights, with the Azure Monitor Agent and a DCR applied to all the VMs by a policy. Memory and logical disk space are not visible from the hypervisor: an agent is essential. The policy guarantees coverage of future VMs." },
    "casC-8": {
      q: "Partners require an allow list of fixed outbound IP addresses for API calls from the Azure VMs. What do you set up?",
      choices: ["A NAT Gateway with a static public IP", "A dynamic public IP on each VM", "The Load Balancer's default SNAT", "A private endpoint to each partner"],
      explain: "<b>Full answer:</b> A NAT Gateway on the subnets concerned, with one or more dedicated static public IPs. The NAT Gateway gives a predictable outbound IP and removes SNAT port exhaustion. It takes precedence over all the other outbound methods of the subnet." }
  },

  scenarios: {
    A: {
      title: "Contoso Distribution",
      text: "Contoso is migrating its datacenter to Azure: 40 Windows and Linux VMs, an on-premises AD with 1,200 accounts, accounting archives to keep for 10 years, and headquarters connected by fiber. Three subscriptions coexist (prod, dev, sandbox). Constraints: data residency in France or West Europe, a clear separation between the network team and the application teams, and a tight budget for the development environments." },
    B: {
      title: "Fabrikam Health",
      text: "Fabrikam hosts a patient portal and a medical report system. Strong regulatory constraints: no data on the public Internet, medical reports that are tamper-proof for 10 years, encryption keys controlled by Fabrikam, elevated administrative rights granted only for the duration of an intervention, and audit evidence covering 3 years of all administrative operations." },
    C: {
      title: "Tailwind Logistics",
      text: "Tailwind runs a critical WMS and a carrier portal deployed in Paris and Amsterdam. The WMS tolerates at most 10 minutes of data loss and 2 hours of downtime. The portal has a known daily load peak, from 6 to 8 a.m. Parcel scans produce 5 TB of images per month. 60 VMs are in production and partners require fixed outbound IP addresses." }
  },

  labs: {
    lab1: {
      title: "Lab 1 · RBAC & governance: delegate without giving everything away",
      obj: "Create a group, delegate a resource group to it, set a lock and check the effective permissions.",
      steps: [
        "Create an Entra ID security group grp-dev-admins and add yourself to it.",
        "Create the resource group rg-az104-lab1.",
        "Assign the Contributor role to the GROUP, at the resource group scope only.",
        "Check with az role assignment list --scope ... --include-inherited: you should see your role inherited from the subscription AND the group's role.",
        "Set a CanNotDelete lock on the resource group, then try to delete it: note the exact error.",
        "Remove the lock, then set a ReadOnly lock and try to create a storage account: note the difference.",
        "Remove the lock and delete the resource group."
      ],
      verif: "you can state the difference between CanNotDelete and ReadOnly from what you SAW, not from what you read." },
    lab2: {
      title: "Lab 2 · Azure Policy: forbid a region and enforce a tag",
      obj: "Assign a Deny policy, see its effect, then remediate existing resources with the Modify effect.",
      steps: [
        "Create rg-az104-lab2 and a storage account WITHOUT an Environment tag.",
        "Assign the built-in policy “Allowed locations” to the resource group, limited to westeurope.",
        "Try to create a resource in northeurope: read the denial message carefully.",
        "Assign the built-in policy “Inherit a tag from the resource group” (Modify effect) with a managed identity.",
        "Set the tag Environment=lab on the resource group.",
        "Trigger a compliance scan, then create the remediation task and watch the tag appear on the existing storage account.",
        "Compare with the Append effect: try to understand why it would not have fixed the existing resource.",
        "Delete the assignments and the resource group."
      ],
      verif: "the existing resource did receive the tag AFTER the remediation, and not before — that is the whole difference between Deny, Append and Modify." },
    lab3: {
      title: "Lab 3 · Storage: redundancy, tiers, SAS and lifecycle",
      obj: "Work with access tiers, generate a restricted SAS, set a lifecycle rule and test soft delete.",
      steps: [
        "Create a Standard_LRS storage account and a docs container.",
        "Upload a file, then switch it to Cool, then to Archive: try to download it and read the error.",
        "Start the rehydration with High priority and look at the archiveStatus property.",
        "Generate a read-only SAS valid for 1 hour, and test the URL in a private browser window.",
        "Regenerate key1 then try the SAS URL again: it should return 403 if it was signed with that key.",
        "Enable soft delete for blobs (7 days), delete a blob, then restore it.",
        "Add a lifecycle rule that moves blobs to Cool after 30 days, and read the generated JSON.",
        "Delete the resource group."
      ],
      cli: "az group create -n rg-az104-lab3 -l westeurope\naz storage account create -n stlab3osama<unique> -g rg-az104-lab3 --sku Standard_LRS --kind StorageV2\naz storage container create -n docs --account-name stlab3osama<unique> --auth-mode login\naz storage blob upload -c docs -f test.txt -n test.txt --account-name stlab3osama<unique> --auth-mode login\naz storage blob set-tier -c docs -n test.txt --tier Archive --account-name stlab3osama<unique> --auth-mode login\naz storage blob generate-sas --account-name stlab3osama<unique> -c docs -n test.txt --permissions r --expiry <YYYY-MM-DDTHH:MMZ> --https-only --full-uri\naz storage account blob-service-properties update --account-name stlab3osama<unique> -g rg-az104-lab3 --enable-delete-retention true --delete-retention-days 7\naz group delete -n rg-az104-lab3 --yes --no-wait",
      verif: "you saw for yourself the read of an archived blob fail, and the SAS die after the key was regenerated." },
    lab4: {
      title: "Lab 4 · Azure Files & SMB mounting",
      obj: "Create a file share, mount it, and understand the role of port 445 and of snapshots.",
      steps: [
        "Create a storage account and a 100 GB share named share.",
        "Get the mount command provided by the portal (Connect) and mount the share on your machine or a VM.",
        "If the mount fails: run Test-NetConnection against the account on port 445 — it is the number one cause.",
        "Create a file in the share, then take a snapshot of the share.",
        "Change the file, then restore the version from the snapshot.",
        "Enable soft delete on the share, delete it, then restore it.",
        "Delete the resource group."
      ],
      cli: "az group create -n rg-az104-lab4 -l westeurope\naz storage account create -n stlab4osama<unique> -g rg-az104-lab4 --sku Standard_LRS --kind StorageV2\naz storage share-rm create -g rg-az104-lab4 --storage-account stlab4osama<unique> -n share --quota 100\naz storage share snapshot -n share --account-name stlab4osama<unique>\naz group delete -n rg-az104-lab4 --yes --no-wait",
      verif: "you can explain why an SMB mount fails from many corporate networks, and what the three workarounds are." },
    lab5: {
      title: "Lab 5 · VMs: disks, resizing and high availability",
      obj: "Create zonal VMs, attach and expand a disk, and measure the effect of a resize.",
      steps: [
        "Create two Linux VMs, one in zone 1 and the other in zone 2, with SSH key authentication.",
        "Attach a 32 GB data disk to the first VM, format it and mount it.",
        "Expand the disk to 64 GB in Azure, then notice that the OS still sees 32 GB: extend the file system.",
        "Try to resize the VM to a size missing from the list: deallocate it and try again.",
        "Compare az vm stop and az vm deallocate by looking at the powerState field and the billing.",
        "Take a snapshot of the OS disk, then create a new disk from that snapshot.",
        "Delete the resource group."
      ],
      verif: "you saw that expanding the disk in Azure is not enough, and that an unavailable size requires deallocation." },
    lab6: {
      title: "Lab 6 · VMSS + Load Balancer: elasticity and probes",
      obj: "Deploy a scale set behind a Standard Load Balancer, break the health probe, then repair it.",
      steps: [
        "Create a Flexible scale set of 2 instances with a Standard Load Balancer and a web server installed with cloud-init.",
        "Open the public IP of the load balancer and check that the page responds.",
        "Add an autoscale rule: scale up to 5 instances if CPU exceeds 70% for 5 minutes.",
        "Break the health probe on purpose (change its port), and watch the traffic drop to zero.",
        "Repair the probe and watch the instances become healthy again.",
        "Remove the rule allowing AzureLoadBalancer from the NSG and see the effect on the probes.",
        "Generate load (stress or a loop) and watch autoscale trigger, then the scale-in after the cool-down.",
        "Delete the resource group."
      ],
      verif: "you saw the traffic stop dead when the probe fails — it is the number one diagnosis for a load balancer that “does not work”." },
    lab7: {
      title: "Lab 7 · Networking: hub-and-spoke, peering and UDR",
      obj: "Build a hub and two spokes, see that peering is not transitive, then fix it with a UDR.",
      steps: [
        "Create three VNets: hub (10.0.0.0/16), spoke1 (10.1.0.0/16), spoke2 (10.2.0.0/16), each with a VM.",
        "Peer hub–spoke1 and hub–spoke2 in both directions.",
        "Ping spoke2 from spoke1: it fails. Explain why BEFORE you fix it.",
        "Deploy a router VM (or Azure Firewall if the budget allows) in the hub, with IP forwarding enabled.",
        "Create the route tables on spoke1 and spoke2 pointing to the appliance's private IP.",
        "Ping again: it should work. Check the effective routes on the NICs.",
        "Use Network Watcher (Next hop, IP flow verify) to confirm the path.",
        "Delete the resource group."
      ],
      cli: "az group create -n rg-az104-lab7 -l westeurope\naz network vnet create -g rg-az104-lab7 -n vnet-hub --address-prefix 10.0.0.0/16 --subnet-name snet-nva --subnet-prefix 10.0.1.0/24\naz network vnet create -g rg-az104-lab7 -n vnet-spoke1 --address-prefix 10.1.0.0/16 --subnet-name snet-app --subnet-prefix 10.1.1.0/24\naz network vnet create -g rg-az104-lab7 -n vnet-spoke2 --address-prefix 10.2.0.0/16 --subnet-name snet-app --subnet-prefix 10.2.1.0/24\naz network vnet peering create -g rg-az104-lab7 -n hub-to-spoke1 --vnet-name vnet-hub --remote-vnet vnet-spoke1 --allow-vnet-access --allow-forwarded-traffic\naz network route-table create -g rg-az104-lab7 -n rt-spoke1\naz network route-table route create -g rg-az104-lab7 --route-table-name rt-spoke1 -n to-spoke2 --address-prefix 10.2.0.0/16 --next-hop-type VirtualAppliance --next-hop-ip-address 10.0.1.4\naz group delete -n rg-az104-lab7 --yes --no-wait",
      verif: "you failed to reach spoke2 from spoke1 BEFORE the UDR, and succeeded after: that peering is not transitive is now obvious to you." },
    lab8: {
      title: "Lab 8 · Private endpoint & private DNS",
      obj: "Make a storage account reachable only privately, and understand the exact role of the private DNS zone.",
      steps: [
        "Create a VNet, a VM, and a storage account with a container.",
        "From the VM, run nslookup on the account: you get a public IP.",
        "Create the account's private endpoint (group-id blob) in the VM's subnet.",
        "Run nslookup again WITHOUT creating the private DNS zone: the public IP still answers. Understand why.",
        "Create the privatelink.blob.core.windows.net zone, link it to the VNet, then create the private endpoint's zone group.",
        "Run nslookup again: you should now get a private IP in 10.x.",
        "Disable public network access on the account and check that the VM can still reach it.",
        "Delete the resource group."
      ],
      cli: "az group create -n rg-az104-lab8 -l westeurope\naz network vnet create -g rg-az104-lab8 -n vnet-pe --address-prefix 10.10.0.0/16 --subnet-name snet-pe --subnet-prefix 10.10.1.0/24\naz storage account create -n stlab8osama<unique> -g rg-az104-lab8 --sku Standard_LRS --kind StorageV2\naz network private-endpoint create -g rg-az104-lab8 -n pe-blob --vnet-name vnet-pe --subnet snet-pe --private-connection-resource-id $(az storage account show -n stlab8osama<unique> -g rg-az104-lab8 --query id -o tsv) --group-id blob --connection-name c-blob\naz network private-dns zone create -g rg-az104-lab8 -n privatelink.blob.core.windows.net\naz network private-dns link vnet create -g rg-az104-lab8 -z privatelink.blob.core.windows.net -n link-vnet --virtual-network vnet-pe --registration-enabled false\naz storage account update -n stlab8osama<unique> -g rg-az104-lab8 --public-network-access Disabled\naz group delete -n rg-az104-lab8 --yes --no-wait",
      verif: "you saw nslookup switch from the public IP to the private IP only AFTER the zone was created — this is THE Private Link trap." },
    lab9: {
      title: "Lab 9 · Azure Monitor: DCR, alert and KQL",
      obj: "Collect guest metrics, write a KQL query and create an alert that really fires.",
      steps: [
        "Create a Log Analytics workspace and a Linux or Windows VM.",
        "Install the Azure Monitor Agent and create a DCR collecting the CPU and memory performance counters.",
        "Wait 10 to 15 minutes, then query the Perf table in KQL and draw a timechart.",
        "Write the Heartbeat query that detects a machine silent for more than 15 minutes.",
        "Create an action group with your email, then a metric alert on CPU above 5% (a deliberately low threshold so that you see it fire).",
        "Generate load on the VM and wait for the email: note the real delay between the spike and the notification.",
        "Create a diagnostic setting on the NSG to the workspace and check that the data arrives.",
        "Delete the resource group."
      ],
      cli: "az group create -n rg-az104-lab9 -l westeurope\naz monitor log-analytics workspace create -g rg-az104-lab9 -n law-lab9\naz vm create -g rg-az104-lab9 -n vm-mon --image Ubuntu2204 --size Standard_B2s --admin-username azureuser --generate-ssh-keys\naz vm extension set -g rg-az104-lab9 --vm-name vm-mon -n AzureMonitorLinuxAgent --publisher Microsoft.Azure.Monitor\naz monitor action-group create -g rg-az104-lab9 -n ag-lab9 --short-name aglab9 --action email me your.email@example.com\naz monitor metrics alert create -n cpu-lab9 -g rg-az104-lab9 --scopes $(az vm show -g rg-az104-lab9 -n vm-mon --query id -o tsv) --condition \"avg Percentage CPU > 5\" --window-size 5m --evaluation-frequency 1m --action ag-lab9\naz group delete -n rg-az104-lab9 --yes --no-wait",
      verif: "you measured the real delay between the event and the email — that is what makes the difference between a metric alert and a log alert concrete." },
    lab10: {
      title: "Lab 10 · Backup & file restore",
      obj: "Protect a VM, cause an incident, restore a single file, then restore the whole VM.",
      steps: [
        "Create a Recovery Services vault with GRS redundancy BEFORE any protection.",
        "Create a VM, and write a test file with today's date in it.",
        "Enable protection of the VM with a daily policy, then start an on-demand backup.",
        "Delete the test file in the VM.",
        "Use File Recovery: download the script, run it, mount the disks, recover the file.",
        "Do not forget Unmount disks at the end — check what happens if you forget it.",
        "Start a full VM restore to a new name and compare the two VMs.",
        "Stop the protection and delete the backup data, then delete the resource group."
      ],
      cli: "az group create -n rg-az104-lab10 -l westeurope\naz backup vault create -g rg-az104-lab10 -n rsv-lab10 -l westeurope\naz backup vault backup-properties set -g rg-az104-lab10 -n rsv-lab10 --backup-storage-redundancy GeoRedundant\naz vm create -g rg-az104-lab10 -n vm-bkp --image Ubuntu2204 --size Standard_B2s --admin-username azureuser --generate-ssh-keys\naz backup protection enable-for-vm -g rg-az104-lab10 -v rsv-lab10 --vm vm-bkp --policy-name DefaultPolicy\naz backup protection backup-now -g rg-az104-lab10 -v rsv-lab10 -c vm-bkp -i vm-bkp --retain-until <DD-MM-YYYY>\naz backup restore files mount-rp -g rg-az104-lab10 -v rsv-lab10 -c vm-bkp -i vm-bkp -r <recoveryPointName>\naz group delete -n rg-az104-lab10 --yes --no-wait",
      verif: "you restored a file without touching the VM, and you know why the vault's redundancy must be chosen BEFORE the first protection." }
  }
};
