/**
 * Version anglaise de certifs/az305/index.html.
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
    "Tape ta réponse pour la plupart des questions — comme si c'était le jour J, sans filet. 4 domaines officiels, 3 niveaux, examen blanc pondéré.":
      "Type your answer for most questions — as on exam day, without a safety net. 4 official domains, 3 levels, weighted mock exam.",
    ">Identité &amp; gouvernance</button>": ">Identity &amp; governance</button>",
    ">Données</button>": ">Data</button>",
    ">Continuité</button>": ">Continuity</button>",
    "iden:\"Identité & gouvernance\", data:\"Données\", bcdr:\"Continuité\"":
      "iden:\"Identity & governance\", data:\"Data\", bcdr:\"Continuity\"",
    "Landing zone, scope, SKU, redondance, sigles — le socle de vocabulaire de la conception":
      "Landing zone, scope, SKU, redundancy, acronyms — the core vocabulary of design",
    "Bicep, JSON de policy et de rôle, KQL, az CLI — le format exact de l'examen":
      "Bicep, policy and role JSON, KQL, az CLI — the exact exam format",
    "≈ 45 questions pondérées sur les 4 domaines officiels, études de cas en fin — comme le jour J":
      "≈ 45 questions weighted across the 4 official domains, case studies at the end — as on exam day",
    "8 labs de conception sur ton abonnement Azure, commandes az fournies":
      "8 design labs on your Azure subscription, az commands provided",
    "Labs guidés — conception sur ton abonnement Azure": "Guided labs — design on your Azure subscription",
    "Chaque lab se termine par la suppression du resource group (<code>az group delete</code>) pour ne rien payer inutilement. Le lab 6 déploie un Azure Firewall et le lab 7 deux plans App Service Premium : ce sont les deux à ne pas laisser tourner. Remplace <code>&lt;unique&gt;</code> par un suffixe à toi (les noms de compte de stockage, de serveur SQL et de webapp sont mondiaux). Utilise le Cloud Shell du portail ou <code>az login</code> en local.":
      "Each lab ends by deleting the resource group (<code>az group delete</code>) so that you pay nothing unnecessarily. Lab 6 deploys an Azure Firewall and lab 7 two App Service Premium plans: these are the two you must not leave running. Replace <code>&lt;unique&gt;</code> with a suffix of your own (storage account, SQL server and webapp names are global). Use the portal's Cloud Shell or <code>az login</code> on your machine."
  },

  domaines: {
    "Hiérarchie": "Hierarchy",
    "Identités externes": "External identities",
    "Identités managées": "Managed identities",
    "Gouvernance": "Governance",
    "Supervision": "Monitoring",
    "Redondance": "Redundancy",
    "Niveaux d'accès": "Access tiers",
    "Immuabilité": "Immutability",
    "Messagerie": "Messaging",
    "Analytique": "Analytics",
    "Continuité": "Continuity",
    "Reprise": "Recovery",
    "Sauvegarde": "Backup",
    "Réseau privé": "Private networking",
    "Connectivité": "Connectivity",
    "Équilibrage": "Load balancing",
    "Accès": "Access",
    "Conteneurs": "Containers",
    "Coûts": "Costs",
    "Stratégies": "Policies",
    "Limites": "Limits",
    "Identité hybride": "Hybrid identity",
    "Coûts de supervision": "Monitoring costs",
    "Alertes": "Alerts",
    "Routage": "Routing",
    "Sortie Internet": "Internet egress",
    "Hybride": "Hybrid",
    "Sécurité réseau": "Network security",
    "Accès privilégié": "Privileged access",
    "Gouvernance des accès": "Access governance",
    "Clés": "Keys",
    "Diagnostic": "Diagnostics",
    "Verrous": "Locks",
    "Choix de plateforme": "Platform choice",
    "Cycle de vie": "Lifecycle",
    "Fichiers": "Files",
    "Flux": "Streams",
    "Chiffrement": "Encryption",
    "Gouvernance des données": "Data governance",
    "Accès privé": "Private access",
    "Protection des sauvegardes": "Backup protection",
    "Haute disponibilité": "High availability",
    "Calcul de SLA": "SLA calculation",
    "Stockage": "Storage",
    "Objectifs": "Objectives",
    "Exercices": "Drills",
    "Régions": "Regions",
    "Réseau": "Networking",
    "Conception": "Design",
    "Réseau des conteneurs": "Container networking",
    "Accès d'administration": "Administrative access",
    "Conformité": "Compliance",
    "Adressage": "Addressing",
    "Plateforme applicative": "Application platform",
    "Base de données": "Database",
    "Résidence des données": "Data residency",
    "Objectif de disponibilité": "Availability target",
    "Stockage analytique": "Analytics storage",
    "Redondance du stockage": "Storage redundancy",
    "Temps réel": "Real time",
    "Clés de chiffrement": "Encryption keys"
  },

  questions: {
    /* ---------- LEVEL 1 ---------- */
    "n1-mg": {
      q: "Container that groups several subscriptions to apply the same policies and RBAC assignments to them by inheritance. What is it called?",
      explain: "The full hierarchy: management group → subscription → resource group → resource. Everything set at the top flows down; nothing flows back up." },
    "n1-landingzone": {
      q: "What is an Azure landing zone?",
      choices: ["A ready-to-use base of subscriptions, network and governance", "A resource group that contains a sample application", "A secondary region reserved for disaster recovery", "A hub-and-spoke network, without identity or governance"],
      explain: "<b>Full answer:</b> A preconfigured environment (subscriptions, network, identity, governance, monitoring) ready to host workloads. This is Cloud Adoption Framework vocabulary. It separates the platform (identity, connectivity, management) from the application landing zones that inherit from it." },
    "n1-pim": {
      q: "Entra ID P2 feature that makes a role “eligible”: the administrator must activate it for a limited time, with MFA, justification and approval. What is the acronym?",
      explain: "PIM turns a permanent right into a just-in-time right. It is the expected answer as soon as a question mentions temporary activation or approval." },
    "n1-ca": {
      q: "Feature that evaluates signals (user, location, device, risk) and enforces controls such as MFA before granting access. What is it called?",
      explain: "Conditional Access answers “when and from where”, PIM “for how long”, RBAC “on what”." },
    "n1-b2b": {
      q: "What is Microsoft Entra B2B for?",
      choices: ["Inviting partners with their own credentials", "Managing the accounts of millions of consumers", "Synchronizing an on-premises AD with the tenant", "Joining VMs to a managed domain"],
      explain: "<b>Full answer:</b> Inviting users from another organization who authenticate with their own credentials, without creating accounts with a password on your side. B2B = partners. External ID / B2C = consumer customers. Domain Services = domain join. Entra Connect = synchronization." },
    "n1-b2c": {
      q: "Which service handles sign-up and sign-in for consumer customers, with social providers (Google, Facebook) and customizable user flows?",
      choices: ["Microsoft Entra External ID", "Microsoft Entra B2B", "Microsoft Entra Domain Services", "Microsoft Entra Connect"],
      explain: "<b>Full answer:</b> Microsoft Entra External ID (formerly Azure AD B2C). It is Azure's CIAM. The exam reflex: “consumers, millions of users, social sign-in” → External ID, never B2B." },
    "n1-mi": {
      q: "What is the difference between a system-assigned and a user-assigned managed identity?",
      choices: ["User-assigned can be shared, system-assigned follows its resource", "System-assigned can be shared, user-assigned follows its resource", "User-assigned requires a secret, system-assigned does not", "System-assigned requires a P1 license, user-assigned does not"],
      explain: "<b>Full answer:</b> System-assigned is tied to the lifecycle of a single resource and disappears with it; user-assigned is a standalone resource that several services can share. As soon as a question mentions several resources that need the same rights, the answer is user-assigned: a single RBAC assignment to maintain." },
    "n1-policy-vs-rbac": {
      q: "What is the fundamental difference between Azure RBAC and Azure Policy?",
      choices: ["RBAC says who can act, Policy what is allowed", "RBAC says what is allowed, Policy who can act", "RBAC targets subscriptions, Policy resources", "RBAC applies at creation, Policy at deletion"],
      explain: "<b>Full answer:</b> RBAC decides WHO can act; Policy decides WHAT can exist, regardless of the identity. Direct consequence: a Deny policy blocks even an Owner. That is the answer to every “why can't the administrator create this resource?” question." },
    "n1-lock": {
      q: "What does a CanNotDelete lock allow and forbid?",
      choices: ["Reading and modifying allowed, deleting forbidden", "Reading allowed, modifying and deleting forbidden", "Deleting allowed, modifying forbidden", "Reading allowed for Owners, everything else forbidden"],
      explain: "ReadOnly is stricter: it also blocks modifications, and often causes side effects (a read operation that writes behind the scenes fails)." },
    "n1-kv-mhsm": {
      q: "What is the difference between Key Vault Premium and Managed HSM?",
      choices: ["Managed HSM is single-tenant, Premium is shared", "Managed HSM is shared, Premium is single-tenant", "Managed HSM stores secrets, Premium stores keys", "Managed HSM is software, Premium is hardware"],
      explain: "<b>Full answer:</b> Premium uses HSMs shared between tenants; Managed HSM is a dedicated single-tenant HSM pool, with control of the security domain. The trigger words for a Managed HSM in the exam: “single-tenant”, “dedicated”, “FIPS 140-3 level 3”, “full control of the security domain”." },
    "n1-ai": {
      q: "Azure Monitor component that traces an application's requests, dependencies and exceptions, and draws its application map. What is it called?",
      explain: "Application Insights is Azure's APM. Log Analytics is the log store behind it, queried in KQL." },
    "n1-law": {
      q: "Resource that stores the logs collected by Azure Monitor and is queried in KQL. What is it called?",
      explain: "Metrics go to a separate time series store: that is why a metric alert is much more responsive than a log alert." },
    "n1-dcr": {
      q: "Object that describes which data the Azure Monitor Agent collects, how to transform it and which destination to send it to. What is the acronym?",
      explain: "The DCR is the number one lever for reducing Azure Monitor costs: filter at the source rather than ingest and then discard." },
    "n1-lrs": {
      q: "What exactly does each redundancy option of a storage account protect against losing?",
      choices: ["LRS: disk or rack; ZRS: zone; GRS: region", "LRS: zone; ZRS: region; GRS: disk or rack", "LRS: region; ZRS: disk or rack; GRS: zone", "LRS: zone; ZRS: disk or rack; GRS: region"],
      explain: "<b>Full answer:</b> LRS: hardware failure in a datacenter · ZRS: loss of a zone · GRS: loss of the region · GZRS: the last two at once. The RA prefix (read-access) is orthogonal: it adds reading from the secondary without a failover. RA-GZRS is the maximum option." },
    "n1-tiers": {
      q: "How do storage cost and access cost change between the Hot, Cool, Cold and Archive tiers?",
      choices: ["Storage gets cheaper, access more expensive", "Storage gets more expensive, access cheaper", "Storage and access both get cheaper", "Storage is identical, only the delay changes"],
      explain: "<b>Full answer:</b> Storage gets cheaper and cheaper, access more and more expensive, and the minimum retention period increases. Minimum periods: Cool 30 days, Cold 90 days, Archive 180 days. Taking a blob out before the end triggers an early deletion penalty." },
    "n1-worm": {
      q: "Storage mode where an object, once written, can no longer be modified or deleted before the end of its retention. What is the four-letter acronym?",
      explain: "On Blob Storage, this is configured with a time-based retention policy or a legal hold. Once locked, the policy withstands even an Owner." },
    "n1-cosmos-session": {
      q: "Which Cosmos DB consistency level guarantees that a client always reads its own writes, with a good latency trade-off?",
      choices: ["Session", "Strong", "Consistent prefix", "Bounded staleness"],
      explain: "<b>Full answer:</b> Session, which is also the default level. The five levels from strongest to weakest: Strong, Bounded staleness, Session, Consistent prefix, Eventual. The lower you go, the lower the latency and the RU cost." },
    "n1-cosmos-ru": {
      q: "Throughput billing unit in Cosmos DB, which combines the CPU, memory and IOPS of an operation. What is the acronym?",
      explain: "A 1 KB point read consumes about 1 RU. Autoscale mode adjusts between 10% and 100% of a chosen maximum; serverless mode bills by consumption." },
    "n1-sqlmi": {
      q: "Which Azure SQL service offers the closest compatibility with a full SQL Server, including SQL Agent and cross-database queries?",
      choices: ["Azure SQL Managed Instance", "Azure SQL Database (single database)", "Cosmos DB", "Azure Database for PostgreSQL"],
      explain: "The exam's trigger phrase: “migrate with minimal code changes”. SQL Database supports neither SQL Agent, nor CLR, nor classic cross-database queries." },
    "n1-hyperscale": {
      q: "Which Azure SQL service tier targets very large databases, with snapshot backups and named read replicas?",
      choices: ["Hyperscale", "General Purpose", "Business Critical", "Basic"],
      explain: "Business Critical tops out around 4 TB but offers the lowest latency (local SSD storage, availability group). Hyperscale goes up to about 100 TB." },
    "n1-eventhubs": {
      q: "Which service ingests very high-throughput telemetry streams, with a Kafka-compatible API?",
      choices: ["Event Hubs", "Service Bus", "Event Grid", "Storage Queue"],
      explain: "The three you must never mix up: Event Hubs = massive stream, Event Grid = reactive publish/subscribe events, Service Bus = ordered, transactional business messages." },
    "n1-adls": {
      q: "What does Azure Data Lake Storage Gen2 add to a Blob storage account?",
      choices: ["A hierarchical namespace, with POSIX ACLs", "An SQL engine that queries files in place", "An SMB protocol to mount the files", "An encryption that Blob Storage does not offer"],
      explain: "<b>Full answer:</b> A hierarchical namespace, with real directories, POSIX ACLs and atomic renames. Without a hierarchical namespace, renaming a “folder” copies all the objects again. That is what makes ADLS Gen2 essential for analytics workloads." },
    "n1-databox": {
      q: "What is Azure Data Box for?",
      choices: ["Transferring large volumes with a shipped device", "Transferring large volumes over a dedicated line", "Synchronizing a file server with Azure", "Backing up on-premises servers to a vault"],
      explain: "<b>Full answer:</b> Transferring very large volumes of data with a shipped physical device, when the bandwidth would make the network transfer too long. The calculation you must be able to do: 250 TB over 100 Mbps takes more than seven months. Beyond a few dozen TB, the physical device always wins." },
    "n1-sla-serie": {
      q: "How do you calculate the composite SLA of two components in series, each essential to the service?",
      choices: ["You multiply their SLAs", "You keep the lowest one", "You average the two", "You add up their downtimes, then divide by two"],
      explain: "<b>Full answer:</b> You multiply their SLAs: the result is always lower than the weaker of the two. In parallel, it is the opposite: 1 − (1−SLA₁) × (1−SLA₂), and the result is better than each component taken alone." },
    "n1-rpo-rto": {
      q: "What do RPO and RTO measure, respectively?",
      choices: ["RPO: data loss; RTO: downtime duration", "RPO: downtime duration; RTO: data loss", "RPO: detection time; RTO: restore time", "RPO: backup frequency; RTO: backup retention"],
      explain: "<b>Full answer:</b> RPO is the amount of data you accept to lose; RTO is the acceptable time before the service is back. RPO looks to the past (when was the last backup?), RTO to the future (how long until it is running again?). RPO is what dictates the choice between Backup and Site Recovery." },
    "n1-asr": {
      q: "Azure service that continuously replicates VMs to another region, with recovery plans and isolated failover tests. What is it called?",
      explain: "Site Recovery targets an RPO of about a minute. Azure Backup is scheduled and targets an RPO of about an hour or a day." },
    "n1-az": {
      q: "What is the difference between an availability set and availability zones?",
      choices: ["One protects within a datacenter, the other across datacenters", "One protects within a region, the other across regions", "One protects against updates, the other against attacks", "One protects the disks, the other the network interfaces"],
      explain: "<b>Full answer:</b> The availability set spreads VMs over fault and update domains in ONE datacenter; zones are physically separate datacenters within the region. Hence the SLAs: 99.95% for an availability set, 99.99% for VMs spread across at least two zones. Neither protects against a regional outage." },
    "n1-failovergroup": {
      q: "What does an auto-failover group give an Azure SQL database compared with simple geo-replication?",
      choices: ["Stable endpoints after a failover", "Synchronous replicas between the two regions", "Long-term backups for each database", "Simultaneous writes in both regions"],
      explain: "<b>Full answer:</b> Stable read and write endpoints that follow the failover, and a coordinated failover for a group of databases. The practical benefit: the application's connection string does not change after the failover. That is the decisive argument in the exam." },
    "n1-softdelete": {
      q: "What does the soft delete of a Recovery Services vault do?",
      choices: ["It keeps deleted backups for a while", "It copies backups to another region", "It forbids any backup deletion", "It trims the oldest backups"],
      explain: "<b>Full answer:</b> It keeps deleted backups for a grace period, giving you time to restore them before they disappear for good. Combine it with the immutable vault and multi-user authorization (Resource Guard) to withstand an attacker who has obtained administrative rights." },
    "n1-pe": {
      q: "What is the essential difference between a service endpoint and a Private Endpoint?",
      choices: ["The Private Endpoint is reachable from on-premises", "The service endpoint is reachable from on-premises", "The Private Endpoint keeps the service's public IP", "The service endpoint costs more, but it encrypts"],
      explain: "<b>Full answer:</b> The Private Endpoint gives a private IP address in your VNet, reachable from the on-premises network, and lets you cut public access; the service endpoint keeps the service's public IP and is not reachable from on-premises. This is THE distinction that settles half of the AZ-305 network questions: as soon as a question mentions access from on-premises, the service endpoint is ruled out." },
    "n1-privatedns": {
      q: "Why does a Private Endpoint need a privatelink.* private DNS zone?",
      choices: ["So that the public name points to the private IP", "So that the traffic is encrypted end to end", "So that the NSG accepts the inbound traffic", "So that the endpoint gets its IP address"],
      explain: "<b>Full answer:</b> Because the service's public name must resolve to the endpoint's private IP address, otherwise the client keeps targeting the public IP. The classic symptom: everything is configured correctly but the traffic leaves through the Internet. An nslookup that returns a public IP confirms the DNS problem." },
    "n1-peering": {
      q: "What should you know about VNet peering?",
      choices: ["It is not transitive", "It requires a VPN gateway", "It only works within one region", "It merges the address spaces"],
      explain: "<b>Full answer:</b> It is not transitive: if A is peered with B and B with C, A cannot reach C without an explicit route or an appliance. That is why a hub-and-spoke requires UDRs to the hub's firewall, and the “allow forwarded traffic” flag on the peerings." },
    "n1-vwan": {
      q: "When do you prefer Azure Virtual WAN to a hand-built hub-and-spoke?",
      choices: ["To connect many sites with managed transit", "To isolate a single VNet from the corporate network", "To keep control of each route table", "To host custom network appliances"],
      explain: "<b>Full answer:</b> When you need to connect a large number of sites (VPN, SD-WAN, ExpressRoute) with automatic transit and minimal administration. Virtual WAN provides a managed hub and branch-to-branch routing. The manual hub-and-spoke still makes sense when you want to control every route." },
    "n1-afd-vs-agw": {
      q: "How do you choose between Azure Front Door, Application Gateway, Traffic Manager and Load Balancer?",
      choices: ["Front Door and Application Gateway at L7, Load Balancer at L4", "Front Door and Load Balancer at L7, Application Gateway at L4", "Traffic Manager and Application Gateway with DNS, Front Door at L4", "Traffic Manager and Front Door at L4, Load Balancer at L7"],
      explain: "<b>Full answer:</b> Front Door: global L7 with WAF and acceleration · Application Gateway: regional L7 with WAF · Traffic Manager: DNS routing, any protocol · Load Balancer: regional L4. Two words are enough to decide: “global” rules out Application Gateway and Load Balancer; “non-HTTP” rules out Front Door and Application Gateway." },
    "n1-bastion": {
      q: "What is Azure Bastion for?",
      choices: ["Opening an RDP or SSH session without a public IP", "Opening a VPN tunnel to an administration device", "Recording the outbound traffic of the VMs", "Publishing an internal application on the Internet"],
      explain: "<b>Full answer:</b> Opening an RDP or SSH session to a VM from the portal, over TLS, without a public IP address on the VM. The alternative without Bastion is a public IP with an NSG, or a jump host to administer. Bastion removes the exposed surface." },
    "n1-containerapps": {
      q: "Which service runs containers without managing a cluster, with scaling down to zero and built-in KEDA and Dapr?",
      choices: ["Azure Container Apps", "AKS", "Azure Batch", "Virtual Machine Scale Sets"],
      explain: "AKS gives more control but makes you operate the cluster. As soon as a question says “team without Kubernetes skills” or “scale-to-zero”, it is Container Apps." },
    "n1-apim": {
      q: "Service that publishes APIs with quotas, rate limiting, authentication, versioning and a developer portal. What is it called?",
      explain: "Not to be confused with Application Gateway, which routes and filters at L7 but offers neither subscriber quotas, nor a portal, nor payload transformation." },
    "n1-migrate": {
      q: "Azure tool that discovers an existing estate, analyzes application dependencies, assesses sizing and cost, then migrates. What is it called?",
      explain: "The order expected in the exam is always the same: discover, assess, then migrate in waves. Never migrate first." },
    "n1-ahb": {
      q: "Benefit that lets you reuse Windows Server or SQL Server licenses with Software Assurance on Azure, so that you only pay for compute. What is it called?",
      explain: "It can be combined with reservations and the savings plan: this is the expected combination for a stable, licensed workload." },

    /* ---------- LEVEL 2 ---------- */
    "n2-sla-9995": {
      q: "What maximum downtime per 30-day month does a 99.95% SLA correspond to?",
      choices: ["About 21.6 minutes", "About 4.3 minutes", "About 43.2 minutes", "About 2 hours"],
      explain: "0.0005 × 43,200 minutes = 21.6 minutes. The reference points to remember over 30 days: 99.9% ≈ 43 min, 99.95% ≈ 22 min, 99.99% ≈ 4.3 min." },
    "n2-sla-999": {
      q: "How many minutes of downtime does a 99.9% SLA allow over 30 days? Give the number rounded to the nearest unit.",
      explain: "0.001 × 43,200 = 43.2 minutes. This is the figure that makes an error budget concrete for management." },
    "n2-sla-compose": {
      q: "An application depends in series on two components, at 99.95% and 99.9%. What is the composite SLA?",
      choices: ["99.85%", "99.9%", "99.95%", "99.99%"],
      explain: "0.9995 × 0.999 = 0.99850. In series you multiply, and the result is always below the weakest link." },
    "n2-sla-parallele": {
      q: "Two active regions each host the same application at 99.9%. Without counting the router, what is the combined SLA?",
      choices: ["99.9999%", "99.99%", "99.95%", "99.8%"],
      explain: "1 − (0.001 × 0.001) = 0.999999. In practice, the global router placed in series in front of the two regions becomes the real ceiling." },
    "n2-vm-sla": {
      q: "What are the SLAs of a VM depending on its deployment: zones, availability set, single instance on a Premium disk?",
      choices: ["99.99% in zones, 99.95% in an availability set, 99.9% alone", "99.95% in zones, 99.99% in an availability set, 99.9% alone", "99.999% in zones, 99.99% in an availability set, 99.95% alone", "99.9% in zones, 99.5% in an availability set, 95% alone"],
      explain: "<b>Full answer:</b> 99.99% across at least two zones, 99.95% in an availability set, 99.9% for a single instance on a Premium disk. A single instance only has an SLA if all its disks are Premium SSD or better. This is a subtlety that is regularly tested." },
    "n2-backup-rpo": {
      q: "Which RPO order of magnitude separates Azure Backup from Azure Site Recovery?",
      choices: ["Backup: hours; Site Recovery: minutes", "Backup: minutes; Site Recovery: hours", "Backup: seconds; Site Recovery: one day", "Backup and Site Recovery: a few seconds"],
      explain: "<b>Full answer:</b> Backup: from an hour to a day depending on the policy · Site Recovery: about a minute thanks to continuous replication. As soon as a question states an RPO of a few minutes, Backup is ruled out, whatever the policy frequency." },
    "n2-instantrestore": {
      q: "What is Azure Backup's snapshot retention for, 2 days by default and up to 5?",
      choices: ["Restoring faster than from the vault", "Restoring in another region", "Reducing the vault's storage cost", "Protecting the backup from deletion"],
      explain: "<b>Full answer:</b> Restoring from the local snapshot, much faster than from the vault: it is a direct lever on the RTO. This is the Instant Restore mechanism. It costs a little snapshot storage, in exchange for a much faster restore." },
    "n2-dr-patterns": {
      q: "Rank these disaster recovery strategies from the lowest cost to the highest.",
      steps: ["Backup and restore to another region", "Pilot light: the bare minimum stays on in the secondary region", "Warm standby: a scaled-down version runs permanently", "Multi-region active-active: both regions serve traffic"],
      explain: "The cost goes up in this order, and the RTO goes down in the same order. So choosing means answering a single question: how much downtime is the business willing to pay to avoid?" },
    "n2-storage-min": {
      q: "What are the billed minimum retention periods for the Cool, Cold and Archive tiers?",
      choices: ["30, 90 and 180 days", "7, 30 and 90 days", "30, 60 and 365 days", "90, 180 and 365 days"],
      explain: "Deleting or moving a blob before this term triggers a pro-rated penalty. That is what makes an overly aggressive lifecycle rule more expensive than doing nothing." },
    "n2-archive-rehydrate": {
      q: "What should you know about reading a blob in the Archive tier?",
      choices: ["You must first rehydrate it, which takes hours", "You can read it directly, but at a higher rate", "You must first copy it to another region", "You can read it directly, with a latency of a few seconds"],
      explain: "<b>Full answer:</b> It is offline: you must rehydrate it to Hot or Cool, which takes up to about fifteen hours with standard priority, or about an hour with high priority. Hence the design rule: the Archive tier suits regulatory archiving, never data that an application might request online." },
    "n2-cosmos-strong-multi": {
      q: "Why can't you combine Strong consistency and multi-region writes in Cosmos DB?",
      choices: ["Strong needs a synchronous commit across regions", "Strong only exists in the API for MongoDB accounts", "Strong doubles the cost of each read", "Strong disables the indexing of writes"],
      explain: "<b>Full answer:</b> Strong requires a synchronous commit across regions, incompatible with writes accepted simultaneously in several regions. With multi-region writes, you go down to Session, Bounded staleness, Consistent prefix or Eventual, and you define a conflict resolution policy." },
    "n2-cosmos-partition": {
      q: "What characterizes a good partition key in Cosmos DB?",
      choices: ["Many distinct values and evenly spread traffic", "Few distinct values and dense partitions", "A value that changes on every update", "Today's date, to group the writes together"],
      explain: "<b>Full answer:</b> High cardinality and an even distribution of requests, to prevent one logical partition from concentrating the traffic. If 95% of the traffic comes from one tenant, partitioning on tenantId creates a hot partition. You then move to a synthetic key or to hierarchical keys." },
    "n2-sql-tiers": {
      q: "How do you choose between General Purpose, Business Critical and Hyperscale?",
      choices: ["Budget, minimal latency or very large volume", "Number of users, region or language", "Retention period, encryption or auditing", "SQL Server version, license or collation"],
      explain: "<b>Full answer:</b> General Purpose: balanced, remote storage · Business Critical: lowest latency and a readable replica, limited to about 4 TB · Hyperscale: up to about 100 TB, snapshots and named replicas. The exam reasoning comes down to two questions: how large is the database, and do you need minimal write latency?" },
    "n2-sql-serverless": {
      q: "What does Azure SQL Database in serverless mode bill during an automatic pause?",
      choices: ["Storage only", "Compute at the minimum vCore", "Storage and half of the compute", "Nothing, until it resumes"],
      explain: "<b>Full answer:</b> Storage only: compute is not billed while the database is paused. In return, the first query after the pause suffers a resume delay. This is the trade-off to state for an application used intermittently." },
    "n2-pool": {
      q: "Under what condition does an Azure SQL elastic pool save money?",
      choices: ["When the databases peak at different times", "When the databases peak at the same time", "When one database uses almost all the resources", "When the databases are spread across several regions"],
      explain: "<b>Full answer:</b> When the databases have load peaks at different times, which lets them share resources. If all the peaks coincide, the pool must be sized for the sum of the peaks and no longer saves anything." },
    "n2-storage-limits": {
      q: "What limits should you remember for a standard storage account?",
      choices: ["About 5 PiB and 20,000 requests per second", "About 500 TiB and 1,000 requests per second", "About 5 TiB and 200,000 requests per second", "About 50 PiB and 500 requests per second"],
      explain: "<b>Full answer:</b> About 5 PiB of capacity and 20,000 requests per second: beyond that, you spread the data over several accounts. These ceilings explain the architectures that split the load over several storage accounts rather than inflating a single one." },
    "n2-dms": {
      q: "What does the online mode of Database Migration Service allow, compared with the offline mode?",
      choices: ["Continuous synchronization, then a short cutover", "A single copy, with the source stopped until the end", "A migration of the schema, without the data", "Permanent replication in both directions"],
      explain: "<b>Full answer:</b> Continuous synchronization while the source stays in production, then a short cutover at the chosen time. The offline mode requires downtime during the whole copy. Online mode is the one to choose as soon as a question mentions minimal downtime." },
    "n2-policy-effects": {
      q: "What do the Deny, Audit, Append, Modify and DeployIfNotExists effects do, respectively?",
      choices: ["Block, report, add, fix, deploy", "Report, block, fix, add, delete", "Block, fix, report, deploy, add", "Delete, report, replace, block, deploy"],
      explain: "<b>Full answer:</b> Deny blocks the request · Audit reports without blocking · Append adds a field at creation · Modify also fixes existing resources after remediation · DeployIfNotExists deploys a missing resource. Modify and DeployIfNotExists require a managed identity and a remediation task to fix what already exists. Append never touches existing resources." },
    "n2-policy-code": {
      q: "What is the effect of this definition if it is assigned to a management group?",
      choices: ["Any creation outside both regions is denied", "Any existing resource outside both regions is deleted", "Any creation outside both regions is logged", "Any creation is denied, except for an Owner"],
      explain: "<b>Full answer:</b> Any creation or update of a resource outside France Central and West Europe is denied in all the subscriptions of the hierarchy, even for an Owner. Policy applies before RBAC in the ARM chain: no role can bypass a Deny. Existing resources are not deleted, they become non-compliant." },
    "n2-policy-dine": {
      q: "Complete the policy effect that automatically deploys a diagnostic setting when it is missing on a resource. Which effect?",
      explain: "You also need a managed identity with the deployment rights, and a remediation task to handle the resources already in place." },
    "n2-rbac-code": {
      q: "Complete the command that assigns a role to an identity on a given scope. Which command subgroup is missing?",
      explain: "az role assignment create. The three parameters exactly mirror the three parts of RBAC: who, which role, on which scope." },
    "n2-kv-rbac": {
      q: "Which built-in role gives the minimum right to READ a secret in Key Vault in RBAC mode?",
      choices: ["Key Vault Secrets User", "Key Vault Administrator", "Contributor", "Key Vault Secrets Officer"],
      explain: "Secrets Officer can also create and delete secrets; Contributor manages the vault but does not read secrets in RBAC mode. Least privilege means Secrets User." },
    "n2-hybrid-auth": {
      q: "How do you choose between Password Hash Sync, Pass-through Authentication and AD FS federation?",
      choices: ["PHS does not depend on the local site at sign-in", "PTA does not depend on the local site at sign-in", "AD FS is the lightest to deploy", "PHS requires federation servers"],
      explain: "<b>Full answer:</b> PHS does not depend on the local site at sign-in time; PTA and AD FS do, but AD FS is still needed for specific requirements such as smart cards or a third-party MFA. The rule: take PHS by default, and add complexity only if a constraint requires it. “Minimal and resilient deployment” always means PHS." },
    "n2-law-cost": {
      q: "Which levers reduce the Log Analytics bill without losing the ability to investigate?",
      choices: ["Filtering in the DCRs and moving tables to Basic", "Creating one workspace per application", "Extending the interactive retention of each table", "Disabling the audit logs"],
      explain: "<b>Full answer:</b> Filter at the source in the DCRs, switch verbose tables to the Basic tier, shorten interactive retention and move the rest to the archive. In order of effectiveness: what you do not ingest costs nothing. Only then come table tiers and retention." },
    "n2-law-design": {
      q: "What is the recommended default design for Log Analytics workspaces?",
      choices: ["As few workspaces as possible, with suitable RBAC", "One workspace per resource, to isolate costs", "One workspace per team, with no cross access", "One workspace per region, in all cases"],
      explain: "<b>Full answer:</b> As few workspaces as possible, with suitable RBAC; only split them for data sovereignty, separate billing or security isolation. Multiplying workspaces breaks correlation between applications and complicates every KQL query. Centralization is the default, separation the justified exception." },
    "n2-kql": {
      q: "Complete the KQL query that counts sign-in failures per user over 24 hours. Which aggregation operator is missing?",
      explain: "The typical chain: where filters, project chooses the columns, extend computes some, summarize aggregates, order by sorts, take limits." },
    "n2-alert-type": {
      q: "Why does a log alert react more slowly than a metric alert?",
      choices: ["It depends on log ingestion", "It is only evaluated once a day", "It only covers a single resource", "It goes through a manual approval"],
      explain: "<b>Full answer:</b> It is evaluated at a set interval and also suffers from log ingestion latency, a few minutes. For a near real-time need — availability, CPU, latency — always take a metric alert. Logs are for complex correlations." },
    "n2-udr-code": {
      q: "Complete the route that forces all outbound traffic from a spoke to the hub's firewall. Which next hop type is missing?",
      accept: ["VirtualAppliance", "virtual appliance"],
      code: "az network route-table route create -g rg-net --route-table-name rt-spoke \\\n  -n to-firewall --address-prefix 0.0.0.0/0 \\\n  --next-hop-type ??? --next-hop-ip-address 10.0.1.4",
      explain: "The possible hop types: VirtualAppliance, VirtualNetworkGateway, VnetLocal, Internet and None. Without a UDR, peering does not force any inspection." },
    "n2-peering-flags": {
      q: "What do the allow gateway transit and use remote gateways options do on a peering?",
      choices: ["They share the hub's gateway with the spokes", "They make peerings transitive between spokes", "They encrypt traffic between the hub and the spokes", "They create a gateway in each spoke"],
      explain: "<b>Full answer:</b> On the hub side, allow gateway transit shares its gateway; on the spoke side, use remote gateways consumes the hub's instead of deploying one. This is the pair that lets spokes use a single VPN or ExpressRoute gateway, placed in the hub." },
    "n2-snat": {
      q: "What is the symptom of SNAT port exhaustion, and what is the design answer?",
      choices: ["Intermittent outbound failures; a NAT Gateway", "Constant latency; larger VMs", "Permanent inbound failures; an open NSG", "Certificate errors; an Application Gateway"],
      explain: "<b>Full answer:</b> Outbound connections that fail intermittently under heavy load; you associate a NAT Gateway with the subnet to get scalable SNAT. A NAT Gateway provides about 64,000 ports per attached public IP address, and is added without touching the applications." },
    "n2-expressroute": {
      q: "How do you improve the resilience of a critical ExpressRoute link, from the cheapest to the most robust?",
      choices: ["A backup VPN, then a second circuit elsewhere", "A second circuit elsewhere, then a backup VPN", "A second circuit in the same place, then the Internet", "Double the bandwidth, then a global peering"],
      explain: "<b>Full answer:</b> A backup site-to-site VPN first, then a second circuit in another peering location for maximum high availability. Two circuits in the same peering location share the same physical point of failure: real redundancy requires a second location." },
    "n2-firewall-vs-nsg": {
      q: "What is the difference in role between an NSG and Azure Firewall?",
      choices: ["The NSG filters by IP and port, the firewall also by FQDN", "The NSG filters by FQDN, the firewall by IP and port", "The NSG is centralized, the firewall sits on each NIC", "The NSG logs everything, the firewall logs nothing"],
      explain: "<b>Full answer:</b> The NSG filters at subnet or network interface level on IP, port and protocol; Azure Firewall is a centralized service with application filtering, FQDNs, threat intelligence and unified logging. You combine them: NSG for local micro-segmentation, Firewall in the hub for the centralized inspection enforced by UDRs." },
    "n2-appsvc-sla": {
      q: "What does an App Service application need to reach a 99.99% SLA within a region?",
      choices: ["Zone redundancy on the plan", "Two instances in a single zone", "A staging slot that is always active", "A Basic plan with Always On"],
      explain: "<b>Full answer:</b> A plan that supports zone redundancy, with at least two instances spread across the zones. App Service zone redundancy requires a minimum number of instances. Without it, the SLA drops back to the level of a single-zone deployment." },
    "n2-functions-plan": {
      q: "Which Azure Functions plan do you choose to remove cold starts, integrate with a VNet and allow long executions?",
      choices: ["Premium", "Consumption", "Dedicated Basic", "Container Instances"],
      explain: "<b>Full answer:</b> The Premium plan, which keeps pre-warmed instances. The Consumption plan limits execution to a few minutes by default and suffers from cold starts. The dedicated plan with Always On is the other acceptable answer." },
    "n2-aks-vs-aca": {
      q: "When is AKS still justified over Container Apps?",
      choices: ["When you need operators, GPUs or advanced networking", "When you need scale-to-zero without managing a cluster", "When the team is small and new to containers", "When the application fits in a single container"],
      explain: "<b>Full answer:</b> When you need to control the scheduler, custom operators, GPUs or advanced network configurations, and a team knows how to operate a cluster. Container Apps hides Kubernetes; AKS exposes it. The deciding criterion in the exam is the operational effort you accept." },
    "n2-savings": {
      q: "What is the difference between a reservation and a savings plan for compute?",
      choices: ["The reservation targets a family, the savings plan an amount", "The reservation targets an amount, the savings plan a family", "The reservation is monthly, the savings plan yearly", "The reservation covers storage, the savings plan the network"],
      explain: "<b>Full answer:</b> The reservation commits you to a specific family and region for the best discount; the savings plan commits you to an hourly amount and stays flexible on size, region and service. If the question says that sizes or regions may change, it is the savings plan. If the workload is fixed, the reservation gives a bigger discount." },
    "n2-spot": {
      q: "What are Spot VMs for and what is their constraint?",
      choices: ["Interruptible workloads, because of eviction", "Production databases, thanks to the guaranteed price", "Predictable workloads, because of the commitment", "Workstations, thanks to the instant startup"],
      explain: "<b>Full answer:</b> They use spare capacity at a much lower price, but can be evicted at short notice: they suit interruptible workloads. Never for a critical workload or a stateful component. Batch computing, rendering, tests: yes." },

    /* ---------- LEVEL 3 ---------- */
    "s-iden-b2b": {
      q: "Employees of a partner must access your enterprise application with their own work credentials, without you creating accounts with a password on your side. What do you design?",
      choices: ["Microsoft Entra B2B", "Microsoft Entra External ID for customers", "Microsoft Entra Domain Services", "Guest accounts with a local password"],
      explain: "<b>Full answer:</b> Microsoft Entra B2B: partners are invited and authenticate with their own identity provider. There is no password to manage on your side, and revocation on the partner's side is enough to cut access. That is the whole point of the guest model." },
    "s-iden-b2c": {
      q: "You are launching a consumer application: customers must be able to sign up with Google, Facebook or an email address, with customized sign-up flows. Which solution?",
      choices: ["Microsoft Entra External ID", "Microsoft Entra B2B", "Microsoft Entra Connect Sync", "Microsoft Entra Domain Services"],
      explain: "<b>Full answer:</b> Microsoft Entra External ID (formerly Azure AD B2C). B2B serves identified partners, External ID serves an unknown and massive population of customers, with flows that you control." },
    "s-iden-pim": {
      q: "Administrators must only hold Contributor rights on production for two hours, after approval and justification. What do you design?",
      choices: ["PIM, with an eligible role and a limited duration", "Conditional Access, with MFA and a session duration", "Access reviews, with automatic removal", "A custom role, with an end date"],
      explain: "<b>Full answer:</b> Privileged Identity Management: eligible role, time-limited activation, MFA, justification and approval. Conditional Access controls the sign-in, not how long a role is held. Only PIM makes a right temporary and traceable." },
    "s-iden-pim-reviews": {
      q: "Requirements: on-demand activation of administrative rights, approval by a manager, MFA at activation, and a quarterly review of the assignments. Which combination?",
      choices: ["PIM, complemented by access reviews", "PIM, complemented by Security Defaults", "Conditional Access, complemented by access reviews", "Conditional Access, complemented by Azure Policy"],
      explain: "<b>Full answer:</b> PIM for just-in-time activation with approval and MFA, complemented by access reviews for the periodic review. PIM handles the moment of elevation, access reviews handle drift over time. The two are complementary, not interchangeable." },
    "s-iden-mi-shared": {
      q: "An application deployed on four identical VMs must read secrets in Key Vault without storing credentials, with a single rights assignment to maintain. What do you design?",
      choices: ["A shared user-assigned identity", "One system-assigned identity per VM", "One service principal per VM", "One SAS common to the four VMs"],
      explain: "<b>Full answer:</b> A user-assigned managed identity shared by the four VMs, with the Key Vault Secrets User role. System-assigned would work too, but would mean creating and tracking four RBAC assignments. The question stresses several identical resources." },
    "s-iden-appsvc-kv": {
      q: "An App Service application must read a Key Vault secret: no secret in the configuration, minimum rights, rotating secret. Which design?",
      choices: ["Managed identity and Key Vault reference", "Managed identity and the Key Vault Administrator role", "Service principal and a secret in the settings", "Full access policy and a cached secret"],
      explain: "<b>Full answer:</b> The App Service's managed identity, the Key Vault Secrets User role on the vault, and a Key Vault reference in the application settings. The Key Vault reference lets the application read the secret like an ordinary setting, while leaving rotation to the vault." },
    "s-iden-phs": {
      q: "You synchronize an on-premises Active Directory with Entra ID. Requirements: authentication must stay available even if the local site is offline, with the lightest deployment. Which method?",
      choices: ["Password Hash Synchronization", "Pass-through Authentication", "AD FS federation", "Entra Domain Services"],
      explain: "<b>Full answer:</b> Password Hash Synchronization, complemented by Seamless SSO. PHS validates the password in the cloud: an outage of the local site does not prevent sign-ins. PTA and AD FS depend on it." },
    "s-iden-adfs": {
      q: "A company authenticates with smart cards and already uses a third-party MFA provider backed by AD FS. What should you choose for hybrid identity?",
      choices: ["Keep the AD FS federation", "Move to Password Hash Sync", "Move to Pass-through Authentication", "Move to cloud-only accounts"],
      explain: "<b>Full answer:</b> Keep the AD FS federation, the only one able to meet these requirements, and accept a heavier infrastructure. This is the exception to the “PHS by default” rule: an authentication requirement that the cloud cannot reproduce justifies federation." },
    "s-iden-ca": {
      q: "You must require MFA for any access to Microsoft 365 from outside the corporate network. Which solution?",
      choices: ["A location-based Conditional Access policy", "An Azure Policy on the allowed regions", "An NSG that filters external addresses", "Security Defaults limited to Microsoft 365"],
      explain: "<b>Full answer:</b> A Conditional Access policy based on network location, requiring MFA outside trusted locations. Network controls do not see a SaaS sign-in. Conditional Access is the only point where you can put conditions on an authentication." },
    "s-iden-breakglass": {
      q: "You are rolling out strict Conditional Access policies. How do you design the emergency (break-glass) accounts?",
      choices: ["Two cloud-only accounts, with an alert on each sign-in", "One account synchronized from AD, with a long password", "One shared account, with MFA by SMS", "None: Microsoft support unlocks the access"],
      explain: "<b>Full answer:</b> Two cloud-only accounts, with long passwords kept offline, excluded from the usual policies or protected by a dedicated phishing-resistant MFA, with an alert on each sign-in. The real risk of an overly strict policy is a complete lockout of the tenant. Two accounts, because a single one can itself be lost." },
    "s-iden-reviews": {
      q: "Every quarter, owners must confirm that the members of privileged groups still need their access. Which feature?",
      choices: ["Access reviews", "PIM alerts", "Entitlement packages", "Sign-in logs"],
      explain: "<b>Full answer:</b> The access reviews of Entra ID Governance, which automatically remove unconfirmed access. Without an automated review, rights pile up as people change roles internally: it is the leading cause of excessive privileges in companies." },
    "s-iden-mhsm": {
      q: "Encryption keys must reside in a dedicated single-tenant HSM, certified FIPS 140-3 level 3, with full control of the security domain. Which service?",
      choices: ["Azure Key Vault Managed HSM", "Key Vault Premium", "Key Vault Standard", "An encrypted storage account"],
      explain: "Key Vault Premium relies on shared HSMs: it meets neither the “single-tenant” requirement nor the control of the security domain." },
    "s-iden-policy-mg": {
      q: "All the resources of all the subscriptions must be deployed only in France Central and West Europe, and automatically receive a CostCenter tag if it is missing. What do you design?",
      choices: ["A Deny policy for the region, a Modify for the tag", "An Audit policy for the region, a Deny for the tag", "A Modify policy for the region, an Append for the tag", "A custom role for the region, a lock for the tag"],
      explain: "<b>Full answer:</b> Two policies assigned to the management group: Allowed locations with the Deny effect, and a Modify policy for the tag, with a managed identity and remediation. RBAC only decides who acts. To constrain what can exist, and fix it, you need Policy — set as high as possible for inheritance." },
    "s-iden-policy-dine": {
      q: "All the new resources of thirty subscriptions must automatically receive a diagnostic setting to Log Analytics. Which solution?",
      choices: ["A DeployIfNotExists policy", "An AuditIfNotExists policy", "An Append policy", "A Deny policy"],
      explain: "<b>Full answer:</b> A DeployIfNotExists policy assigned to the management group, with a managed identity for remediation and a remediation task for existing resources. Inheritance also covers subscriptions created later: that is what sets a policy apart from a script, which will never see the new ones." },
    "s-iden-policy-owner": {
      q: "A user who is Owner of a subscription cannot create a VM in the East US region. What is the most likely cause?",
      choices: ["A Deny policy inherited from a management group", "An Owner role limited to the home region", "A CanNotDelete lock set on the subscription", "An NSG that blocks the East US region"],
      explain: "<b>Full answer:</b> A Deny policy of the Allowed locations type inherited from a management group. A quota would produce an explicit limit-exceeded message. A flat refusal despite the Owner role almost always points to Policy." },
    "s-iden-locks": {
      q: "You want to prevent the accidental deletion of a production resource group, while letting the teams modify the resources. What do you set?",
      choices: ["A CanNotDelete lock", "A ReadOnly lock", "An Audit policy", "A Reader role for everyone"],
      explain: "ReadOnly would also block legitimate updates, and often breaks operations that write behind the scenes. CanNotDelete is the right level." },
    "s-iden-mg": {
      q: "You manage forty subscriptions and want to apply the same policies and RBAC assignments to sets of subscriptions, Production and Non-production. What do you design?",
      choices: ["A hierarchy of management groups", "A single subscription and tags", "One resource group per environment", "One tenant per environment"],
      explain: "<b>Full answer:</b> A hierarchy of management groups, with the policies and roles set on the relevant nodes. This is the basis of the landing zone architecture: the hierarchy carries the governance, the subscriptions carry the workloads." },
    "s-iden-tenant-merge": {
      q: "Your company acquires a business that has its own tenant. The subsidiary's employees must access applications of the main tenant without duplicate accounts, and your IT must manage the subsidiary's subscriptions without creating accounts there. What do you design?",
      choices: ["Entra B2B for access, Azure Lighthouse for management", "Azure Lighthouse for access, Entra B2B for management", "Entra Connect for access, local accounts for management", "Entra External ID for access, a shared account for management"],
      explain: "<b>Full answer:</b> Entra B2B or cross-tenant synchronization for application access, and Azure Lighthouse for delegated management of the subscriptions. Lighthouse delegates management without a guest or an extra account: this is exactly the use case of a service provider or a group IT department." },
    "s-iden-law-residency": {
      q: "Applications spread across three regions send their logs. Requirements: correlation between applications, simple administration, and data of European customers that must stay in Europe. Which Log Analytics design?",
      choices: ["One workspace in Europe, another for the rest", "A single workspace, in the main region", "One workspace per application, in its region", "One workspace per region and per application"],
      explain: "<b>Full answer:</b> One centralized workspace per data residency boundary: one in Europe, one elsewhere. You centralize as much as possible for correlation, and only separate where a legal constraint requires it. This is the expected trade-off." },
    "s-iden-appinsights": {
      q: "You must track the performance of a web application, trace its SQL and API dependencies, see the exceptions and have an application map. Which service?",
      choices: ["Application Insights", "Azure Network Watcher", "Azure Service Health", "VM Insights"],
      explain: "Network Watcher diagnoses the network, Service Health the platform incidents. Only Application Insights instruments the application itself." },
    "s-iden-law-cost": {
      q: "You need to reduce the cost of Log Analytics while keeping seven years of audit logs, rarely consulted. Which design?",
      choices: ["A short interactive retention, then the archive", "Seven years in interactive retention", "A daily export to the disk of a VM", "Deletion after one year, with a summary kept"],
      explain: "<b>Full answer:</b> Short interactive retention, for example 90 days, then long-term archive; filtering at the source in the DCRs and Basic tables for verbose logs. The archive costs a fraction of the interactive rate, in exchange for a restore request or an asynchronous search when you need to investigate." },
    "s-data-sqlmi": {
      q: "An application uses SQL Server with SQL Agent jobs and queries that join twelve databases together. It must move to PaaS with minimal changes, and stay privately reachable from the on-premises network. What do you choose?",
      choices: ["SQL Managed Instance", "Azure SQL Database", "An elastic pool", "A VM with SQL Server"],
      explain: "<b>Full answer:</b> SQL Managed Instance deployed in a subnet of the VNet. SQL Agent and cross-database queries are the two markers that rule out Azure SQL Database. Managed Instance lives in a VNet, so private access is native." },
    "s-data-hyperscale": {
      q: "A relational database must reach 60 TB, offer fast restores and several read replicas. Which Azure SQL Database tier?",
      choices: ["Hyperscale", "Business Critical", "General Purpose", "The Standard DTU model"],
      explain: "Business Critical tops out at 4 TB: size alone settles it. Hyperscale restores from page snapshots, regardless of the volume." },
    "s-data-bc-readreplica": {
      q: "A 500 GB database requires the lowest possible write latency, a free read replica for reports, and a local failover within seconds. Which tier?",
      choices: ["Business Critical", "General Purpose", "Hyperscale", "Serverless"],
      explain: "<b>Full answer:</b> Business Critical, which places the replicas on local SSD storage and offers an included read replica. General Purpose separates compute from remote storage: write latency is structurally higher there. Business Critical is the “everything local” tier." },
    "s-data-serverless": {
      q: "A development database is used a few hours a day, unpredictably, and its cost must follow actual usage. Which configuration?",
      choices: ["Serverless General Purpose", "Provisioned General Purpose", "Serverless Business Critical", "Provisioned Hyperscale"],
      explain: "<b>Full answer:</b> Azure SQL Database General Purpose in serverless mode, with automatic pausing. Serverless bills compute per second and pauses the database. In return, the first access after the pause suffers a resume delay." },
    "s-data-pool": {
      q: "A software vendor hosts 200 customer databases whose load peaks never coincide. How do you reduce the bill without degrading the peaks?",
      choices: ["Group them in an elastic pool", "Move them all to Business Critical", "Size each one for its own peak", "Merge them into a single database"],
      explain: "<b>Full answer:</b> Group them in an elastic pool, which shares the eDTUs or vCores between all the databases. This is the canonical use case of the pool: you pay for the sum of the averages instead of the sum of the peaks. It loses its value if all the databases ramp up together." },
    "s-data-cosmos-partition": {
      q: "A Cosmos DB collection contains { tenantId, orderId } documents and 95% of the traffic comes from a single tenant. Which partition key avoids the hot spot?",
      choices: ["A hierarchical key: tenantId, then orderId", "tenantId alone, with more RU/s", "The customer's country, then tenantId", "A constant value, with autoscale"],
      explain: "<b>Full answer:</b> A composite or hierarchical key, for example tenantId then orderId. tenantId alone would concentrate 95% of the requests on one logical partition, and so on one capped physical partition. Hierarchical keys let you keep the filter by tenant while spreading the load." },
    "s-data-cosmos-strong": {
      q: "A global application writes in three Cosmos DB regions. An architect suggests Strong consistency. What is the problem?",
      choices: ["Strong rules out several write regions", "Strong is limited to two write regions", "Strong loses writes when there is a conflict", "Strong does not index replicated documents"],
      explain: "<b>Full answer:</b> Strong is not compatible with multi-region writes: you need Session, Bounded staleness or Eventual. Strong requires a global synchronous quorum, incompatible with several write regions. Session is the default trade-off: consistent for the user who writes." },
    "s-data-cosmos-api": {
      q: "A team is migrating an existing MongoDB application to a managed service, without rewriting its data access layer. What do you suggest?",
      choices: ["Cosmos DB with the API for MongoDB", "Cosmos DB with the NoSQL API", "Cosmos DB with the Cassandra API", "Azure SQL with JSON columns"],
      explain: "<b>Full answer:</b> Cosmos DB with the API for MongoDB, which speaks the MongoDB wire protocol. The choice of Cosmos API is made at migration time, not afterwards: it is fixed when the account is created. The NoSQL API remains the richest in features for new development." },
    "s-data-cosmos-autoscale": {
      q: "The traffic of a Cosmos DB container varies tenfold between night and day, with no fixed schedule. Which throughput mode?",
      choices: ["Autoscale throughput", "Manual throughput, set for the peak", "Manual throughput, set for the average", "Shared throughput at database level"],
      explain: "<b>Full answer:</b> Autoscale throughput, which adjusts the RU/s between 10% and 100% of the defined maximum. Autoscale bills the hourly peak observed, with a floor at 10% of the maximum. Serverless mode only suits truly intermittent, low-volume workloads." },
    "s-data-changefeed": {
      q: "Each write to Cosmos DB must trigger downstream processing, without polling the database in a loop and without losing any event. What do you design?",
      choices: ["The change feed, with an Azure Function", "A query scheduled every minute", "A post-trigger in the container", "Event Grid on the storage account"],
      explain: "The change feed is an ordered and persistent log of creations and updates. It does not contain deletions: you model them with a logical marker with a TTL." },
    "s-data-ragzrs": {
      q: "A storage account must survive the loss of a zone, survive the loss of the region, be readable from the secondary without a failover, and cost as little as possible for equal requirements. Which option?",
      choices: ["RA-GZRS", "RA-GRS", "GZRS", "GRS"],
      explain: "The first three requirements impose RA-GZRS. The cost criterion only decides between the options that already meet everything else — that is the classic trap in the question." },
    "s-data-worm": {
      q: "Regulatory reports must be tamper-proof for ten years, even for an administrator of the subscription. What do you design?",
      choices: ["A locked immutability policy", "An unlocked immutability policy", "A CanNotDelete lock on the group", "Soft delete with versioning"],
      explain: "<b>Full answer:</b> A locked time-based retention immutability policy, at container or version level, on an account with versioning. As long as the policy is in the locked state, nobody can shorten it, not even the account owner. RBAC and locks can be removed, so they prove nothing to an auditor." },
    "s-data-lifecycle": {
      q: "Scan images are viewed intensively for one week, rarely for six months, then kept for seven years for compliance. Which design is the most economical?",
      choices: ["A Hot → Cool → Archive lifecycle rule", "Storage in Cool for seven years", "Storage in Archive right from the upload", "Storage in Hot, with reserved capacity"],
      explain: "<b>Full answer:</b> A lifecycle rule: Hot, then Cool after 30 days, then Archive after 180 days, with deletion at seven years. You must respect the billed minimum durations of each tier — 30, 90 and 180 days — otherwise the pro-rated penalty cancels out the savings." },
    "s-data-adls": {
      q: "An analytics platform must store petabytes of files organized in folders, with POSIX rights per directory and access optimized for Spark and Synapse. Which service?",
      choices: ["Azure Data Lake Storage Gen2", "Azure Files Premium", "Azure NetApp Files", "Blob Storage without a hierarchical namespace"],
      explain: "<b>Full answer:</b> Azure Data Lake Storage Gen2, that is, a Blob account with the hierarchical namespace enabled. The hierarchical namespace is enabled at creation and not afterwards. It turns renaming a folder into an atomic operation, which changes everything for analytics engines." },
    "s-data-netapp": {
      q: "An HPC workload and an Oracle database require very low-latency NFS, with a service level chosen per volume. Which service?",
      choices: ["Azure NetApp Files", "Azure Files Premium", "Blob Storage with NFS 3.0", "A shared Ultra Disk"],
      explain: "<b>Full answer:</b> Azure NetApp Files, with its Standard, Premium and Ultra levels. Azure Files Premium covers enterprise shares well, but not the sub-millisecond latencies that SAP, Oracle or HPC demand." },
    "s-data-files-premium": {
      q: "An enterprise file share must be mounted over SMB by Windows VMs, offer predictable IOPS and integrate with domain authentication. Which design?",
      choices: ["Azure Files Premium with AD DS authentication", "Azure Files Standard with the account key", "Blob Storage mounted with BlobFuse", "A managed disk shared between the VMs"],
      explain: "<b>Full answer:</b> Azure Files Premium in FileStorage, with Entra Domain Services or AD DS authentication on the share. The IOPS of Azure Files Standard depend on the quota; the Premium tier provisions performance. AD integration brings the usual NTFS permissions." },
    "s-data-databox": {
      q: "500 TB of archives must reach Azure. The site's WAN link tops out at 200 Mbps and the project has six weeks. Which approach?",
      choices: ["Azure Data Box", "AzCopy over the WAN link", "Azure File Sync", "Azure Migrate"],
      explain: "<b>Full answer:</b> Azure Data Box: offline transfer with an appliance shipped to the datacenter. The calculation settles it: 500 TB at 200 Mbps means more than seven months of transfer, even with the link perfectly saturated." },
    "s-data-eventhubs-capture": {
      q: "Sensors produce 1.5 million events per second. You must feed real-time alerts and archive the whole stream for analysis, without writing any archiving code. Which architecture?",
      choices: ["Event Hubs, Capture and Stream Analytics", "Service Bus, Functions and Azure SQL", "Event Grid, Logic Apps and Blob Storage", "Queue Storage, Functions and Cosmos DB"],
      explain: "<b>Full answer:</b> Event Hubs, with Capture to ADLS Gen2 for the cold path and Stream Analytics for the hot path. Capture writes the Avro files automatically, by time or size window. Service Bus is a broker of business messages, not a pipeline for millions of events per second." },
    "s-data-servicebus-sessions": {
      q: "Orders must be processed in sequence for a given customer, with transactions, a dead-letter queue and several applications subscribed with different filters. Which service?",
      choices: ["Service Bus, with topics and sessions", "Event Hubs, with partitions per customer", "Event Grid, with advanced filters", "Queue Storage, with one queue per customer"],
      explain: "Four markers point to Service Bus: ordering by session, transactions, dead-letter and subscription filters. No other service on the platform has all four." },
    "s-data-eventgrid": {
      q: "Dropping a file in a Blob container must trigger several independent processes, by pushing the notification to them rather than having them poll the storage. Which service?",
      choices: ["Event Grid", "Event Hubs", "Service Bus", "Queue Storage"],
      explain: "<b>Full answer:</b> Event Grid, which distributes the storage account's event to several subscribers. Event Grid is reactive and discrete: individual events, pushed, with retries. Event Hubs is for massive streams, Service Bus for business messages with strong guarantees." },
    "s-data-pitr": {
      q: "An Azure SQL database must be restorable to any point in the last 35 days, and keep a yearly backup for ten years. Which design?",
      choices: ["A 35-day PITR retention, plus LTR", "A 10-year PITR retention", "A weekly BACPAC export, plus LTR", "An Azure Backup vault, with yearly retention"],
      explain: "<b>Full answer:</b> Point-in-time restore with a 35-day retention, complemented by a long-term retention policy. PITR is automatic but tops out at 35 days. Anything beyond that is a matter for long-term retention backups, weekly, monthly or yearly." },
    "s-data-tde-byok": {
      q: "A security department requires control of the database's encryption key and the ability to revoke it unilaterally. Which design?",
      choices: ["TDE with a customer key in Key Vault", "TDE with a key managed by Microsoft", "Dynamic Data Masking on sensitive columns", "TLS 1.3 with a customer certificate"],
      explain: "<b>Full answer:</b> Transparent encryption with a customer-managed key, stored in Key Vault and accessed through a managed identity. The “customer-managed key” model moves the control point: removing access to the key makes the database unreadable. That is precisely the desired effect, and the risk to accept." },
    "s-data-always-encrypted": {
      q: "Card numbers must never appear in plain text, even for a database administrator. Which feature?",
      choices: ["Always Encrypted", "Transparent Data Encryption", "Dynamic Data Masking", "Row-Level Security"],
      explain: "<b>Full answer:</b> Always Encrypted: encryption and decryption take place in the client driver, the key stays outside the engine. Transparent encryption protects the files at rest, so not against the signed-in administrator. Dynamic masking is only a display: the data remains readable with a direct query." },
    "s-data-redis": {
      q: "A product catalog is read thousands of times per second for data that changes once an hour, and the database is saturated. Which design?",
      choices: ["A Redis cache in front of the database", "An upgrade to Business Critical", "A geo-replication for reads", "Twice the number of vCores"],
      explain: "<b>Full answer:</b> An Azure Cache for Redis in front of the database, with an expiration matched to the update rate. The ratio between read frequency and write frequency is the clue: this is the profile a cache exists for. Upgrading the database costs more and treats the symptom." },
    "s-data-synapse": {
      q: "Analysts must query Parquet files sitting in the data lake with SQL, without first loading the data into a warehouse. Which approach?",
      choices: ["The Synapse serverless SQL pool", "The Synapse dedicated SQL pool", "Azure SQL Database Hyperscale", "Azure Analysis Services"],
      explain: "<b>Full answer:</b> The Synapse serverless SQL pool, which queries the files in place and is billed by the volume of data scanned. The serverless pool has no infrastructure to provision: you pay for the query. The dedicated pool is only justified for a stable, heavily used warehouse." },
    "s-data-purview": {
      q: "A group needs to know where its personal data is across dozens of sources, classify it and track its lineage. Which service?",
      choices: ["Microsoft Purview", "Microsoft Defender for Cloud", "Azure Policy", "Azure Resource Graph"],
      explain: "<b>Full answer:</b> Microsoft Purview, for inventory, classification and lineage tracking. Azure Policy governs the shape of the resources, Purview governs the content of the data. Both answer to the word “compliance” but never to the same question." },
    "s-data-storage-firewall": {
      q: "A storage account must be reachable only from two application subnets, with no public exposure at all, and the access keys must no longer be used. Which design?",
      choices: ["Private endpoints, public access cut and RBAC", "Service endpoints, account firewall and rotated keys", "Firewall open to the outbound IPs, with RBAC", "Private endpoints, with time-limited SAS tokens"],
      explain: "<b>Full answer:</b> Private endpoints on the desired sub-resource, public network access disabled, and RBAC with managed identities instead of keys. Service endpoints leave the public endpoint in place and are not reachable from the on-premises network. Private endpoints do let you cut public access." },
    "s-bcdr-asr": {
      q: "Recovery requirements: a one-hour RTO, a five-minute RPO, old IaaS VMs, a separate recovery region, and failover tests with no impact on production. Which solution?",
      choices: ["Azure Site Recovery", "Azure Backup, with an enhanced policy", "Incremental disk snapshots", "Azure Migrate, run again every week"],
      explain: "<b>Full answer:</b> Azure Site Recovery, with a recovery plan and test failovers. Only continuous replication comes close to a five-minute RPO, and only Site Recovery can run a test failover in an isolated network." },
    "s-bcdr-backup-vs-asr": {
      q: "A question asks for both protection against ransomware and a regional recovery in less than an hour. Which design?",
      choices: ["Azure Backup and Site Recovery together", "Azure Backup, with a geo-redundant vault", "Site Recovery, with 24 h of recovery points", "GRS storage, with versioning"],
      explain: "<b>Full answer:</b> Azure Backup for granular restores and protection against deletion, and Site Recovery for fast regional failover. The two services address two different risks: data corruption on one side, the loss of a region on the other. Opposing them is a frequent misreading." },
    "s-bcdr-vault-immutable": {
      q: "An attacker who obtains the Owner role on the production subscription must be unable to destroy the backups. Which design?",
      choices: ["An immutable vault in another subscription", "A CanNotDelete lock set on the vault", "A GRS vault in the same subscription", "Backups encrypted with a customer key"],
      explain: "<b>Full answer:</b> An immutable vault with soft delete and multi-user authorization through Resource Guard, in a separate subscription managed by another team. Separation of duties is the heart of the answer: the Resource Guard lives elsewhere, so production rights are no longer enough to weaken the protection." },
    "s-bcdr-crr": {
      q: "VM backups must stay restorable even if the primary region is completely unavailable, without waiting for a platform failover. Which vault option?",
      choices: ["GRS with cross-region restore", "GRS with no other option", "ZRS with soft delete", "LRS with a second manual vault"],
      explain: "Cross-region restore is configured on a geo-redundant vault and must be enabled before the incident. It is not added retroactively to the recovery points already taken." },
    "s-bcdr-zones": {
      q: "An application relies on an availability set in a single datacenter and must now survive the loss of that datacenter. What is the minimal change?",
      choices: ["Spread the instances across at least two zones", "Add VMs to the same availability set", "Increase the number of fault domains", "Place a Load Balancer in front of the availability set"],
      explain: "<b>Full answer:</b> Spread the instances across at least two availability zones and choose zone-redundant services. An availability set protects against rack failures and maintenance, inside one datacenter. Only zones protect against the loss of the building." },
    "s-bcdr-sla-serie": {
      q: "A chain made of Front Door at 99.99%, App Service at 99.95% and Azure SQL at 99.99% is crossed in series. Which composite SLA do you announce?",
      choices: ["About 99.93%", "About 99.95%", "About 99.97%", "About 99.90%"],
      explain: "0.9999 × 0.9995 × 0.9999 ≈ 0.99930. Each component added in series lowers the result, even an excellent one: that is the argument for reducing the number of links." },
    "s-bcdr-sla-plafond": {
      q: "Two active regions host the same application at 99.9%, behind a Traffic Manager at 99.99%. What is the approximate overall SLA?",
      choices: ["About 99.99%", "About 99.9999%", "About 99.9%", "About 99.8%"],
      explain: "<b>Full answer:</b> About 99.99%, because the common router placed in series becomes the ceiling. Running the two regions in parallel gives 99.9999%, but 0.9999 × 0.999999 ≈ 0.99990. Doubling the regions is useless if the entry point stays unique and less reliable." },
    "s-bcdr-sla-objectif": {
      q: "The business demands a contractual SLA of 99.99% on an application made of a gateway, an application service and a database. What is the design conclusion?",
      choices: ["Each link must exceed 99.99% or be made redundant", "Each link must be at exactly 99.99%", "Only the most reliable link counts in the calculation", "Only the database must exceed 99.99%"],
      explain: "<b>Full answer:</b> Each link in series must be clearly above 99.99%, or be made redundant, because composition in series can only lower the total. This is the reasoning expected in the exam: start from the target, multiply the links, and add redundancy where the product falls short. The composite SLA is not negotiable." },
    "s-bcdr-sql-fg": {
      q: "An Azure SQL database must fail over to another region without changing the application's connection string. Which design?",
      choices: ["An auto-failover group", "An active geo-replication, failed over by hand", "A geo-restore of the backups", "Zone redundancy in Business Critical"],
      explain: "<b>Full answer:</b> An auto-failover group, whose read-write listener follows the primary region. Active geo-replication provides the replica but not the name abstraction. The failover group's listener is exactly what avoids touching the application." },
    "s-bcdr-sql-georestore": {
      q: "A test environment must be able to restart in another region after a disaster, at the lowest cost, with a one-hour RPO and an RTO of a few hours accepted. Which option?",
      choices: ["Geo-restore from the backups", "An auto-failover group", "An active geo-replication to another region", "Zone redundancy in the primary region"],
      explain: "<b>Full answer:</b> Geo-restore from the geo-replicated backups, without a permanent replica. Geo-restore is included and costs nothing in normal operation, in exchange for an RPO of about one hour and an RTO counted in hours." },
    "s-bcdr-cosmos-failover": {
      q: "A Cosmos DB account with a single write region must keep serving writes if its primary region goes down, without human intervention. What do you configure?",
      choices: ["Read regions, with automatic failover", "Read regions, with a manual failover", "Continuous backups, restored on demand", "Zone redundancy in the primary region"],
      explain: "<b>Full answer:</b> Several read regions with automatic failover enabled and a defined priority order. Automatic failover promotes the first available region in the priority list. Multi-region writes answer another need: local write latency." },
    "s-bcdr-storage-failover": {
      q: "What should you know about a failover of a geo-redundant storage account started by the customer?",
      choices: ["The latest writes may be lost", "Writes are blocked until the end of the failover", "No loss is possible, as the copy is synchronous", "The account keeps its geo-redundancy after the failover"],
      explain: "<b>Full answer:</b> As replication is asynchronous, the most recent writes may be lost, and the account goes back to local redundancy after the failover. Both consequences must be stated together in a design: a possible data loss, and a degraded redundancy to restore after the failover." },
    "s-bcdr-rpo-zero": {
      q: "A financial application accepts no data loss, that is, an RPO of zero, but tolerates fifteen minutes of downtime. Which design?",
      choices: ["Synchronous replication between zones of the same region", "Asynchronous replication between two paired regions", "A log backup every five minutes", "Site Recovery replication with a 30-second RPO"],
      explain: "<b>Full answer:</b> Synchronous replication inside a region, for example zone-redundant Business Critical, because an RPO of zero is out of reach of cross-region replication. Beyond a few dozen kilometers, the speed of light rules out synchronous replication without ruining write latency. So an RPO of zero is handled within the region, with zones." },
    "s-bcdr-cout": {
      q: "An application accepts 24 hours of downtime and 12 hours of data loss. Which recovery strategy minimizes the cost?",
      choices: ["A geo-redundant backup, restored on demand", "A pilot light, with a continuously replicated database", "A warm standby, at reduced capacity", "An active-active setup, with Front Door"],
      explain: "<b>Full answer:</b> Backup and restore to another region, with a geo-redundant vault and cross-region restore. Broad objectives allow the cheapest strategy. Suggesting active-active here means billing the business for availability it did not ask for." },
    "s-bcdr-pilotlight": {
      q: "The business asks for a two-hour RTO and a fifteen-minute RPO, with a tight budget for the recovery environment. Which strategy?",
      choices: ["Pilot light", "Warm standby at full capacity", "Backup and restore", "Active-active"],
      explain: "<b>Full answer:</b> Pilot light: a continuously replicated database and a minimal base deployed, with compute scaled up at failover time. Data replication meets the RPO, infrastructure as code meets the RTO. You only pay for full compute capacity on the day you need it." },
    "s-bcdr-appsvc-multiregion": {
      q: "A PaaS website must stay available despite the loss of a region, with automatic traffic failover and TLS termination as close as possible to the users. Which design?",
      choices: ["Two regions behind Azure Front Door", "Two regions behind an Application Gateway", "One zone-redundant region behind a CDN", "Two regions with a manual DNS failover"],
      explain: "<b>Full answer:</b> Two zone-redundant App Services in two regions, behind Azure Front Door, which probes both origins. Application Gateway is regional: it goes down with its region. Front Door is the global entry point, with probes and automatic failover." },
    "s-bcdr-aks-multiregion": {
      q: "An AKS platform must survive the loss of a region. Which elements must the design include beyond the cluster?",
      choices: ["A geo-replicated registry, the data and the routing", "An etcd backup and a second node pool in the cluster", "A cluster stretched across both regions", "Availability zones and an autoscaler"],
      explain: "<b>Full answer:</b> A second cluster in another region, a geo-replicated container registry, replicated data and global routing with probes. A Kubernetes cluster does not stretch across two regions. The three dependencies people forget in exam answers are the image registry, the persistent state and the routing." },
    "s-bcdr-testfailover": {
      q: "An auditor asks for yearly proof that the recovery plan works, without interrupting production. What do you set up?",
      choices: ["A Site Recovery test failover, with a report", "A real failover of production every year", "A document review signed by operations", "A file restore on an isolated workstation"],
      explain: "<b>Full answer:</b> A Site Recovery test failover in an isolated network, followed by a cleanup, with the report kept as proof. The full sequence is: test failover, cleanup, then — in a real disaster — failover, commit, and reprotect to come back." },
    "s-bcdr-paires": {
      q: "Why favor the paired region when choosing a recovery region?",
      choices: ["Platform updates do not reach both at the same time", "Data transfers between the two are free of charge", "Replication there is synchronous, so without loss", "Both regions are always in the same country"],
      explain: "<b>Full answer:</b> Platform updates are rolled out there sequentially and never at the same time, and the geo-redundant replication of storage uses it by default. Data residency may still require a region other than the official pair: pairing is an argument, not an obligation." },
    "s-bcdr-quorum": {
      q: "A quorum-based database cluster is spread across two zones. What is the design flaw?",
      choices: ["You need a third zone or a witness", "You need to group the nodes in a single zone", "You need an even number of nodes per zone", "You need asynchronous replication between zones"],
      explain: "<b>Full answer:</b> Two zones cannot settle a quorum: you need a third zone or a witness. With two members, the loss of a zone leaves a survivor unable to know whether it is the last one or whether it is isolated. Hence the three zones, or the witness in a third one." },
    "s-bcdr-gateway-zone": {
      q: "A site-to-site VPN must survive the loss of an availability zone. What do you choose?",
      choices: ["A gateway with a zone-redundant SKU", "A gateway with the Basic SKU, duplicated", "Two active gateways in the same zone", "An ExpressRoute gateway without redundancy"],
      explain: "<b>Full answer:</b> A VPN gateway with a zone-redundant SKU, deployed across several zones. Zone redundancy is chosen when the gateway SKU is created: you do not convert an existing gateway. The Basic SKU should be avoided in any new design." },
    "s-bcdr-budget-erreur": {
      q: "A service level objective of 99.9% per month is set. What is the resulting error budget for?",
      choices: ["Arbitrating between new features and reliability", "Calculating the penalties owed to customers", "Setting the number of incidents allowed per team", "Sizing the recovery capacity"],
      explain: "<b>Full answer:</b> Arbitrating: as long as there is budget left, you ship; when it is used up, you freeze changes to work on reliability. 99.9% per month means about 43 minutes of allowed downtime. The error budget turns this figure into a decision rule shared between development and operations." },
    "s-bcdr-dependances": {
      q: "A recovery plan only covers the application VMs. Which classic omission compromises the failover on the day?",
      choices: ["The dependencies: DNS, identity, secrets, network", "The number and size of the data disks", "The license type of the guest systems", "The name and tags of the target machines"],
      explain: "<b>Full answer:</b> The dependencies: DNS, identity, Key Vault secrets, firewall rules, certificates and external dependencies must also be available in the recovery region. The failover test is precisely what brings these omissions to light. A plan that is never exercised is an assumption, not a plan." },
    "s-infra-pe-onprem": {
      q: "A storage account must be reachable from the on-premises network through ExpressRoute, with no public access at all, and with correct name resolution on both sides. What should you set up?",
      choices: ["A private endpoint and a DNS Private Resolver", "A service endpoint and a BGP route to the storage", "An account firewall open to the local ranges", "A private endpoint and a public DNS zone"],
      explain: "<b>Full answer:</b> A private endpoint, the privatelink private DNS zone linked to the VNet, and a DNS Private Resolver or forwarders to resolve this zone from on-premises. The three parts cannot be separated: the private address, the zone that publishes it, and the resolution path from on-premises. Service endpoints are not reachable from outside Azure." },
    "s-infra-pls": {
      q: "You expose your own service, behind a Standard Load Balancer, to customers located in other tenants, privately and without peering. Which feature?",
      choices: ["Private Link Service", "A service endpoint", "Azure Lighthouse", "A global peering"],
      explain: "<b>Full answer:</b> Private Link Service: the customer creates a private endpoint to your service. Private Link Service reverses the model: you publish, the consumer subscribes. No shared address space, so no risk of overlapping ranges." },
    "s-infra-hubspoke-udr": {
      q: "In a hub and spoke topology, the traffic between spokes and to the Internet must be inspected by the hub's Azure Firewall. What do you configure?",
      choices: ["UDRs in the spokes, to the firewall's IP", "UDRs in the hub, to the IP of each spoke", "Service endpoints to the firewall", "Direct peerings between spokes, with NSGs"],
      explain: "<b>Full answer:</b> User-defined routes pointing to the firewall's private IP on the spokes' subnets, and peerings that allow forwarded traffic. Peering is not transitive: without a UDR, two spokes cannot see each other, and with a UDR but without allowing forwarded traffic, the hub drops the packets." },
    "s-infra-vwan": {
      q: "An organization connects 200 sites with SD-WAN, VPNs and ExpressRoute, and wants automatic transit with minimal administration. What do you choose?",
      choices: ["Azure Virtual WAN", "A manual hub-and-spoke", "Azure Route Server", "Azure Front Door"],
      explain: "<b>Full answer:</b> Azure Virtual WAN, whose managed hub handles transit between all types of connections. At this scale, the manual route table becomes the real operational risk. Virtual WAN exists to remove this repetitive work." },
    "s-infra-er-vpn": {
      q: "An ExpressRoute link is in place and the business requires continuity of hybrid connectivity even if the circuit is cut. Which design?",
      choices: ["A site-to-site VPN as a backup", "A second circuit, in the same location", "A point-to-site VPN for the administrators", "A global peering to another region"],
      explain: "<b>Full answer:</b> A site-to-site VPN as a backup for ExpressRoute, with consistent routing preferences. The backup VPN is the cheapest pattern; two circuits on separate peering locations offer better bandwidth in degraded mode, but cost significantly more." },
    "s-infra-snat": {
      q: "VMs in a subnet open many outbound connections to external APIs and suffer SNAT port exhaustion errors. Which solution?",
      choices: ["Associate a NAT Gateway with the subnet", "Add an outbound rule to the NSG", "Increase the size of the VMs", "Place an internal Load Balancer in front of the VMs"],
      explain: "<b>Full answer:</b> Associate a NAT Gateway with the subnet, with one or more dedicated public IPs. The NAT Gateway brings a much larger pool of ports and a stable outbound IP, which also settles the question of allow lists at the partners." },
    "s-infra-agw-vs-afd": {
      q: "A regional HTTPS application needs URL path-based routing, TLS termination and a web application firewall. Which service?",
      choices: ["Application Gateway WAF v2", "Load Balancer Standard", "Traffic Manager", "Azure Firewall Standard"],
      explain: "Application Gateway is the regional layer 7. As soon as the question says “global”, “acceleration” or “cache”, switch to Front Door." },
    "s-infra-afd-privatelink": {
      q: "A site must be published globally through Front Door, and its App Service must not accept any traffic that does not go through Front Door. Which design?",
      choices: ["Front Door Premium, with a Private Link origin", "Front Door Standard, with a verified secret header", "Front Door Standard, with a list of allowed IPs", "Front Door Premium, with a public Application Gateway"],
      explain: "Header filtering can be bypassed and IP ranges change. The private link from Front Door to the origin is the only one that really lets you cut public access." },
    "s-infra-lb-niveau4": {
      q: "A cluster distributes a proprietary protocol on TCP 5671 between several VMs, preserving the client source address. Which service?",
      choices: ["Azure Load Balancer", "Application Gateway", "Azure Front Door", "API Management"],
      explain: "<b>Full answer:</b> Azure Load Balancer Standard. Layer 7 services only understand HTTP and HTTPS. A non-HTTP protocol requires layer 4, and so the Load Balancer." },
    "s-infra-aca": {
      q: "HTTP microservices must scale down to zero instances when idle, the team has no Kubernetes skills, and the code uses Dapr. Which service?",
      choices: ["Azure Container Apps", "Azure Kubernetes Service", "Azure Container Instances", "Virtual Machine Scale Sets"],
      explain: "<b>Full answer:</b> Azure Container Apps, which includes KEDA and Dapr without exposing Kubernetes. The three markers — scaling to zero, no Kubernetes skills, Dapr — point to Container Apps without ambiguity." },
    "s-infra-aks": {
      q: "A platform must run heterogeneous workloads with custom Kubernetes operators, fine-grained affinity rules and a service mesh. Which service?",
      choices: ["Azure Kubernetes Service", "Azure Container Apps", "Azure Container Instances", "App Service for Containers"],
      explain: "<b>Full answer:</b> AKS, because these needs require access to the full Kubernetes API. Container Apps hides the Kubernetes API: as soon as a question mentions operators, CRDs or pod affinity, the abstraction is no longer enough." },
    "s-infra-aks-prive": {
      q: "The API server of an AKS cluster must only be reachable from the corporate network, and images must be pulled without going through the Internet. Which design?",
      choices: ["A private cluster and a Premium registry with a private endpoint", "A private cluster and a Basic registry with a password", "A public cluster with authorized IPs and a private registry", "A public cluster and a registry with a service endpoint"],
      explain: "<b>Full answer:</b> A private cluster with a private endpoint on the API server, and a Premium container registry with a private endpoint. The two paths are handled separately: the administrators' access to the control plane, and the nodes' access to the images. Name both in the answer." },
    "s-infra-aks-cni": {
      q: "The pods of an AKS cluster must be directly reachable from the on-premises network, with a routable address from the addressing plan. Which network model?",
      choices: ["Azure CNI", "kubenet", "Azure CNI Overlay", "Host network"],
      explain: "Azure CNI consumes VNet addresses: you must size the subnet for the maximum number of pods, otherwise scaling stops for lack of addresses." },
    "s-infra-functions-premium": {
      q: "A function must run without cold starts, access resources in a VNet and handle long processing. Which hosting plan?",
      choices: ["Premium", "Consumption", "Free", "Dedicated Shared"],
      explain: "<b>Full answer:</b> The Premium plan, with its pre-warmed instances and its VNet integration. The Consumption plan limits execution to ten minutes and suffers from cold starts. The Dedicated plan with Always On also works, at the price of less fine-grained scaling." },
    "s-infra-apim-interne": {
      q: "An API gateway must only be accessible from the corporate network, publish internal APIs and apply quotas per subscriber. Which design?",
      choices: ["API Management in internal VNet mode", "API Management in external VNet mode", "API Management with the Consumption SKU", "Front Door with rate limiting rules"],
      explain: "<b>Full answer:</b> API Management with the Premium or Developer SKU, deployed in internal VNet mode. Only the SKUs that are injected into a VNet offer the internal mode. This is the criterion that rules out Consumption and Basic in any private design." },
    "s-infra-appsvc-vnet": {
      q: "A web app must call a database reachable only through a private endpoint, while staying published on the Internet. Which design?",
      choices: ["VNet integration of the app and a private endpoint on the database", "A private endpoint on the app and VNet integration of the database", "A peering between the App Service and the database's VNet", "A service endpoint on the app and a fixed IP on the database"],
      explain: "Separate the two directions: VNet integration handles the application's outbound traffic, the private endpoint handles the inbound traffic to a service." },
    "s-infra-ase": {
      q: "An application must be hosted on an App Service infrastructure dedicated to the company, isolated from the network and deployed in a subnet. Which option?",
      choices: ["An App Service Environment v3", "A Premium v3 plan with VNet integration", "A Standard plan with a private endpoint", "A Container Apps Environment"],
      explain: "<b>Full answer:</b> An App Service Environment v3, which injects the infrastructure into your VNet. The App Service Environment meets a tenant and network isolation requirement. Its high fixed cost reserves it for cases where this requirement is explicit." },
    "s-infra-firewall-premium": {
      q: "Outbound HTTPS traffic must be inspected in depth, with intrusion detection and full URL filtering. Which solution?",
      choices: ["Azure Firewall Premium", "Azure Firewall Standard", "Azure WAF on Front Door", "Azure Firewall Basic"],
      explain: "<b>Full answer:</b> Azure Firewall Premium, which brings TLS inspection, IDPS and URL filtering. The Standard SKU filters on the domain name, not on the full URL, and decrypts nothing. The WAF protects inbound traffic, not outbound." },
    "s-infra-ddos": {
      q: "A public service must be protected against volumetric attacks, with mitigation reports and assistance during the attack. Which option?",
      choices: ["Azure DDoS Network Protection", "Azure DDoS IP Protection", "DDoS infrastructure protection", "Azure Firewall Premium"],
      explain: "Both paid plans add traffic adaptation, telemetry and mitigation reports. The assistance of the DDoS Rapid Response team during an attack and cost protection are reserved for the Network Protection plan. Infrastructure protection, on by default, offers neither reports nor support." },
    "s-infra-bastion": {
      q: "Administrators must reach the VMs over RDP and SSH with no public IP on the VMs and no VPN client. Which design?",
      choices: ["Azure Bastion", "Just-in-time VM access", "A public jump VM", "Azure Virtual Desktop"],
      explain: "<b>Full answer:</b> Azure Bastion in the VNet, used from the portal, with session logging. Just-in-time access temporarily opens a public port: it reduces the window, it does not remove the exposure. Bastion removes it." },
    "s-infra-migrate": {
      q: "Before migrating 800 servers, you need the target sizing, the readiness level and a cost estimate, with the application dependencies. Which approach?",
      choices: ["Azure Migrate", "Azure Data Box", "Azure Advisor", "Azure Resource Mover"],
      explain: "<b>Full answer:</b> Azure Migrate: discovery appliance, dependency analysis, assessment, then migration in waves. Dependency analysis is what lets you build consistent waves. Migrating a server without its neighbors is the number one cause of incidents in migration projects." },
    "s-infra-rehost": {
      q: "A software vendor must leave its datacenter in three months, with no budget for rewriting. Which migration strategy for most of the estate?",
      choices: ["A rehost, then a step-by-step modernization", "A refactor to PaaS before the migration", "A split into microservices before the exit", "A replacement with SaaS solutions"],
      explain: "<b>Full answer:</b> Rehost to IaaS, handling modernization in iterations after leaving the datacenter. The deadline constraint comes first. Rehosting meets the deadline; modernization comes next, application by application, with a real business case." },
    "s-infra-savings": {
      q: "A compute workload is stable over three years, but the VM sizes and regions may change. Which commitment option?",
      choices: ["A 3-year savings plan for compute", "A 3-year VM reservation", "Renewed Spot instances", "An on-demand capacity reservation"],
      explain: "<b>Full answer:</b> A three-year Savings Plan for compute, which commits you to an hourly spend and stays flexible on size, region and service. The reservation is cheaper but rigid; the savings plan buys flexibility. The clue in the question is always the mention of a possible change." },
    "s-infra-spot": {
      q: "A batch rendering job is interruptible, can be replayed, and must cost as little as possible. Which compute option?",
      choices: ["Spot VMs, with task resumption", "VMs reserved for 3 years", "On-demand VMs, stopped at night", "Shared Dedicated Hosts"],
      explain: "<b>Full answer:</b> Spot VMs or a low-priority Azure Batch pool, with resumption of the evicted tasks. Spot is only acceptable if the eviction, notified thirty seconds in advance, costs nothing but time. That is the case for a batch that can be replayed." },
    "s-infra-ahb": {
      q: "A company holds Windows Server licenses with Software Assurance and is migrating 300 servers to IaaS. Which cost lever should you apply?",
      choices: ["Azure Hybrid Benefit", "Azure Dedicated Host", "A savings plan for compute", "Spot instances"],
      explain: "<b>Full answer:</b> Azure Hybrid Benefit, to buy only the compute and reuse the licenses already owned. This is the saving most often forgotten in exam answers. It also applies to SQL Server, and can be combined with reservations or the savings plan." },
    "s-infra-dedicated-host": {
      q: "A regulatory requirement forbids sharing physical hardware with other customers, and demands control of the maintenance window. Which option?",
      choices: ["Azure Dedicated Host", "An availability set", "A proximity placement group", "An isolated Spot VM"],
      explain: "<b>Full answer:</b> Azure Dedicated Host, which reserves a physical server for your subscription alone. The proximity placement group brings VMs closer together for latency, without guaranteeing exclusive hardware. These two needs are often confused." },
    "s-infra-ppg": {
      q: "Two application tiers exchange data intensively and require the lowest possible network latency between them. Which option, and at what price?",
      choices: ["A proximity placement group, at the price of reduced resilience", "Availability zones, at the price of a higher cost", "A global peering, at the price of billed bandwidth", "An availability set, at the price of longer maintenance"],
      explain: "<b>Full answer:</b> A proximity placement group, which brings the VMs physically closer but reduces protection against failures, since it concentrates the deployment. State this trade-off explicitly: latency and resilience pull in opposite directions. The right exam answer names the compromise, not just the option." },
    "s-infra-acr-georeplication": {
      q: "Clusters deployed on four continents pull the same images and suffer download latency. Which design?",
      choices: ["A geo-replicated Premium registry", "A Standard registry behind a CDN", "One registry per region, synchronized by a script", "A Premium registry in a single region"],
      explain: "<b>Full answer:</b> A geo-replicated Premium container registry, with a single name resolved to the nearest replica. Geo-replication keeps a single name and a single image identity, which avoids rewriting the deployment manifests for each region." },
    "s-infra-landingzone": {
      q: "How do you organize the subscriptions of an enterprise landing zone according to the Cloud Adoption Framework?",
      choices: ["Separate platform and applications, under management groups", "Separate by region, with the same teams in each one", "Group everything in one subscription, with strict tags", "Separate by resource type: compute, network, storage"],
      explain: "<b>Full answer:</b> Separate the platform subscriptions — identity, connectivity, management — from the application landing zone subscriptions, all under a hierarchy of management groups. Separating platform and application is what lets you delegate the applications to the teams while keeping governance and networking centralized." },
    "s-infra-ip-plan": {
      q: "A project wants to connect its 10.0.0.0/16 VNet to the on-premises network, which already uses 10.0.0.0/8. What is the problem, and which design?",
      choices: ["The ranges overlap: the VNet must be readdressed", "The ranges overlap: a UDR is enough to separate them", "The /16 mask is too wide for a VPN gateway", "None: the most specific route wins everywhere"],
      explain: "<b>Full answer:</b> The ranges overlap: you must readdress the VNet in a free range of the company's addressing plan before any peering or VPN. Address overlap is the structuring constraint of any hybrid design, and the later you discover it, the more readdressing costs." },

    /* ---------- CODE ---------- */
    "c-bicep-zones": {
      q: "This VM must be deployed in availability zone 2. Which property is missing in place of ???",
      explain: "The zones property is an array at resource level, not inside properties. A VM only accepts a single zone; scale sets accept several." },
    "c-bicep-sql-fg": {
      q: "What exactly does this resource describe?",
      choices: ["An automatic failover, after 60 minutes of outage", "A manual failover, to confirm within 60 minutes", "A backup replicated every 60 minutes", "A replication with a maximum lag of 60 minutes"],
      explain: "<b>Full answer:</b> An auto-failover group whose failover triggers after 60 minutes of unavailability, with a stable listener for the application. The grace period is the time the platform waits before accepting a failover with data loss. Shortening it improves the RTO and degrades the RPO." },
    "c-bicep-pe": {
      q: "This private endpoint targets the blob sub-resource of a storage account. Which property is missing in place of ???",
      code: "privateLinkServiceConnections: [ {\n  name: 'c-blob'\n  properties: {\n    privateLinkServiceId: storage.id\n    ???: [ 'blob' ]\n  }\n} ]",
      explain: "groupIds designates the sub-resource: blob, file, table, queue, sqlServer, vault… One private endpoint per sub-resource, each with its own private DNS zone." },
    "c-policy-deny-sku": {
      q: "What effect does this definition have once assigned to a management group?",
      choices: ["Any account outside GZRS and RA-GZRS is denied", "Any existing account is converted to GZRS", "Any GZRS or RA-GZRS account is denied", "Any account outside GZRS is reported without blocking"],
      explain: "<b>Full answer:</b> Any creation or update of a storage account outside GZRS and RA-GZRS is denied on all the attached subscriptions. Deny acts on the ARM request and is inherited downward, without touching existing resources. To inventory what exists, assign the same rule with the audit effect." },
    "c-policy-dine": {
      q: "This policy must deploy a diagnostic setting when it is missing. Which effect is missing in place of ???",
      explain: "DeployIfNotExists requires a managed identity on the assignment, the roles listed in roleDefinitionIds, and a remediation task to handle the resources already in place." },
    "c-policy-initiative": {
      q: "What does this object represent in the governance hierarchy?",
      choices: ["An initiative", "A blueprint", "An exemption", "A role definition"],
      explain: "<b>Full answer:</b> An initiative, that is, a set of definitions assigned and tracked in one go. The initiative is the working unit of a landing zone: you assign a consistent package to the management group, and compliance is read globally." },
    "c-rbac-custom": {
      q: "What exactly does this custom role allow?",
      choices: ["Starting a backup, without being able to restore", "Starting a backup and a restore", "Reading backups, without being able to start one", "Modifying policies, without starting a backup"],
      code: "{\n  \"Name\": \"On-demand backup operator\",\n  \"Actions\": [\n    \"Microsoft.RecoveryServices/vaults/backupJobs/read\",\n    \"Microsoft.RecoveryServices/vaults/backupPolicies/read\",\n    \"Microsoft.RecoveryServices/Vaults/backupFabrics/protectionContainers/protectedItems/backup/action\"\n  ],\n  \"NotActions\": [],\n  \"AssignableScopes\": [ \"/subscriptions/<subId>\" ]\n}",
      explain: "<b>Full answer:</b> Reading backup jobs and policies and triggering an on-demand backup, without being able to restore or modify a policy. A custom role only grants what it lists. The absence of the restore action is deliberate: that is how you separate backup and restore." },
    "c-kql-dispo": {
      q: "What does this query calculate?",
      choices: ["An availability rate per machine over 30 days", "A number of restarts per machine over 30 days", "An average latency per machine and per hour", "A list of the machines silent for an hour"],
      code: "Heartbeat\n| where TimeGenerated > ago(30d)\n| summarize heartbeats = count() by Computer, bin(TimeGenerated, 1h)\n| summarize hoursSeen = count() by Computer\n| extend availability = round(100.0 * hoursSeen / (30 * 24), 2)\n| order by availability asc",
      explain: "<b>Full answer:</b> An approximate availability rate per machine over 30 days, by counting the hours in which at least one heartbeat was received. This is the approximation of availability you build when there is no application instrumentation. Its blind spot: a machine that answers ping but whose service is down." },
    "c-kql-cout": {
      q: "This query ranks the tables by ingested volume to target the savings. Which metadata table is missing in place of ???",
      explain: "The Usage table is the starting point of any reduction of the Log Analytics bill: you filter at the source, in the DCRs, the data types that dominate this ranking." },
    "c-cli-redondance": {
      q: "Complete the command that switches a storage account to geo-zone-redundant storage with read access to the secondary. Which SKU value is missing?",
      explain: "The RA prefix signals read access to the secondary, GZRS the combination of zones plus geo-replication. Not all conversions are possible in place: some require a copy." },
    "c-cli-immutabilite": {
      q: "What is the consequence of this sequence of commands?",
      choices: ["The blobs become tamper-proof for ten years", "The blobs are deleted after ten years", "The blobs can still be modified by an Owner", "The blobs move to Archive for ten years"],
      code: "az storage container immutability-policy create --account-name starchive -c compliance --period 3650\naz storage container immutability-policy lock --account-name starchive -c compliance --if-match <etag>",
      explain: "<b>Full answer:</b> The blobs in the container become tamper-proof for ten years, and the locked policy can no longer be shortened or deleted, even by an Owner. As long as the policy is unlocked, it is used for testing; locking is irreversible and only an extension of the duration remains possible." },
    "c-cli-sla-check": {
      q: "What does this command check in a design review?",
      choices: ["The options that allow transit through the hub", "The throughput and latency measured on the peering", "The effective routes received by the spoke", "The firewall rules applied to the spoke"],
      code: "az network vnet peering show -g rg-hub -n hub-to-spoke1 --vnet-name vnet-hub \\\n  --query \"{transit:allowForwardedTraffic, gateway:allowGatewayTransit, remote:useRemoteGateways}\"",
      explain: "<b>Full answer:</b> The three flags that determine transit through the hub: forwarded traffic, gateway transit and use of the remote gateway. These are the three boxes people forget in a hub and spoke, and the most frequent cause of traffic that goes nowhere despite correct UDRs." },
    "c-arm-tags": {
      q: "This module must propagate the resource group's tags to the deployed resource. Which Bicep function is missing in place of ???",
      code: "param groupTags object = ???('Microsoft.Resources/resourceGroups', resourceGroup().name, '2021-04-01', 'Full').tags",
      explain: "Tags are not inherited on their own: you have to read them explicitly, or set a policy with the modify effect to apply them at scale." },
    "c-cli-advisor": {
      q: "What is this command for in a design process?",
      choices: ["Listing the existing high availability gaps", "Fixing the existing high availability gaps", "Calculating the composite SLA of the resources", "Simulating a zone outage on the resources"],
      explain: "<b>Full answer:</b> Listing the high availability gaps detected by Azure Advisor on existing resources, to feed the architecture review. Advisor covers the five pillars of the Well-Architected Framework. It is the cheapest input for basing an architecture review of an existing estate on facts." },

    /* ---------- CASE STUDIES ---------- */
    "casA-1": {
      q: "Which platform do you choose for Contoso's website?",
      choices: ["App Service Premium v3, zone-redundant", "IIS VMs in an availability set", "AKS with a service mesh", "App Service Basic, with backup"],
      explain: "<b>Full answer:</b> App Service on a Premium v3 plan with zone redundancy. The case explicitly asks to reduce the administration effort: PaaS is required. AKS would bring a platform to operate without any stated need that justifies it." },
    "casA-2": {
      q: "Which database platform, given SQL Agent and the linked databases?",
      choices: ["Azure SQL Managed Instance", "Azure SQL Database as a single database", "Cosmos DB with the NoSQL API", "Table Storage"],
      explain: "SQL Agent and cross-database queries are two features missing from Azure SQL Database. Managed Instance keeps the compatibility while remaining PaaS." },
    "casA-3": {
      q: "How do administrators keep authenticating with their Active Directory credentials, with minimal infrastructure and good resilience?",
      choices: ["Entra Connect with password hash sync", "Entra Connect with an AD FS farm", "Cloud accounts separate from Active Directory", "Entra Domain Services"],
      explain: "<b>Full answer:</b> Entra Connect with password hash synchronization, complemented by PIM on the administrative roles. Hash synchronization requires no front-end server and survives an outage of the local site, unlike AD FS, which adds a farm to operate and a point of failure." },
    "casA-4": {
      q: "How do you technically guarantee that the resources stay in the European Union?",
      choices: ["An allowedLocations policy in Deny", "An allowedLocations policy in Audit", "A ReadOnly lock per resource group", "A naming convention and tags"],
      explain: "<b>Full answer:</b> An allowedLocations Azure Policy with the Deny effect, assigned to the management group that holds the subscriptions. Only a Deny policy prevents the deployment, even by an Owner. Tags document the intention without ever enforcing it." },
    "casA-5": {
      q: "The target contractual SLA is 99.95% minimum. Which design supports it, given that the site is used in France and Germany?",
      choices: ["One zone-redundant region, with failover to another", "One region without zones, with an availability set", "Two active regions, one in Europe and the other in the United States", "A single instance, with a geo-redundant backup"],
      explain: "<b>Full answer:</b> A zone-redundant App Service and a zone-redundant database in one EU region, with a failover group to a second EU region. Zone redundancy meets the monthly target; the failover group covers the regional disaster. Adding continents would bring nothing and would leave the EU." },
    "casA-6": {
      q: "The database must not be reachable from any public network. Which design for the application's access?",
      choices: ["A private endpoint, with public access disabled", "A service endpoint, with the database firewall", "A list of outbound IPs, updated by a script", "A connection string encrypted with TLS 1.3"],
      explain: "<b>Full answer:</b> A private endpoint on Managed Instance or on the SQL server, VNet integration on the App Service side, and public access disabled. An App Service's list of outbound IPs changes with scaling: maintaining it is endless work. Pairing VNet integration with a private endpoint removes the problem." },
    "casA-7": {
      q: "The business asks to be able to go back to any point in the last month, and to keep a yearly copy for seven years. Which design?",
      choices: ["A 35-day PITR and a long-term retention", "A 7-day PITR and a yearly BACPAC export", "An Azure Backup vault with seven-year retention", "A geo-replication and weekly snapshots"],
      explain: "<b>Full answer:</b> Point-in-time restore with 35 days of retention, and a long-term retention policy for the yearly backups. The two mechanisms complement each other and answer two different phrases of the question: “any point” on one side, “seven years” on the other." },
    "casA-8": {
      q: "Contoso holds Windows Server and SQL Server licenses with Software Assurance, and expects a stable workload for three years. Which cost levers do you choose?",
      choices: ["Azure Hybrid Benefit and reservations", "Spot instances and an auto-shutdown", "Dedicated Hosts and the on-demand rate", "An elastic pool and a budget with an alert"],
      explain: "<b>Full answer:</b> Azure Hybrid Benefit for the licenses already owned, combined with reservations or a savings plan on the stable capacity. The two levers can be combined: one is about the license, the other about the capacity. Spot is ruled out for a production site exposed to customers." },
    "casB-1": {
      q: "Which ingestion service for the telemetry of the two million devices?",
      choices: ["Event Hubs", "Service Bus", "Event Grid", "Queue Storage"],
      explain: "<b>Full answer:</b> Event Hubs, sized in throughput units or in premium mode. Beyond a few thousand messages per second, a business message broker is no longer the right tool: you need a partitioned stream pipeline." },
    "casB-2": {
      q: "Where do you store the history and the unmodifiable ten-year archive?",
      choices: ["ADLS Gen2, with locked immutability", "Azure SQL Hyperscale, with LTR", "Table Storage, with a ReadOnly lock", "Azure Files, with soft delete"],
      explain: "<b>Full answer:</b> ADLS Gen2, with a locked immutability policy and a lifecycle rule to Archive. Three requirements overlap: analytics lake, regulatory WORM, and cost control over ten years. The lifecycle handles the third without touching the first two." },
    "casB-3": {
      q: "How do you access the PaaS services privately from the on-premises network through ExpressRoute?",
      choices: ["Private endpoints and a DNS Private Resolver", "Service endpoints and BGP routes", "A firewall open to the site's public IPs", "SAS tokens limited in time and by IP"],
      explain: "<b>Full answer:</b> Private endpoints, the privatelink private DNS zones linked to the VNet, and a DNS Private Resolver for resolution from on-premises. Service endpoints remain unreachable from outside Azure: this is the difference that settles it as soon as the question mentions the on-premises network." },
    "casB-4": {
      q: "Which storage redundancy for an RPO below fifteen minutes if a region is lost?",
      choices: ["GZRS", "ZRS", "LRS", "Premium LRS"],
      explain: "<b>Full answer:</b> GZRS, or RA-GZRS if reading from the secondary is needed before any failover. Geo-replication is asynchronous: the stated RPO is about a quarter of an hour, which fits the requirement. ZRS protects the zone, not the region." },
    "casB-5": {
      q: "How do you produce real-time alerts and historical analysis from the same stream?",
      choices: ["Stream Analytics and Capture on the same Event Hub", "Two Event Hubs, both fed directly by the devices", "An SQL database, queried every minute", "A batch job launched every night"],
      explain: "<b>Full answer:</b> Stream Analytics on the stream for the hot path, and Capture to ADLS Gen2 for the cold path, both plugged into the same Event Hub. This is the lambda architecture applied to managed services: a single ingestion point, two consumers with opposite latency requirements." },
    "casB-6": {
      q: "The audit logs must be searchable for three years, but rarely. Which monitoring design?",
      choices: ["A short interactive retention, then the archive", "Three years of full interactive retention", "A daily export to the disks of the VMs", "A 30-day retention, with no archive"],
      explain: "<b>Full answer:</b> A Log Analytics workspace with short interactive retention then long-term archive, filtering at the source in the DCRs, and Basic tables for verbose logs. The archive costs a fraction of the interactive rate, in exchange for an asynchronous search. That is exactly the trade-off described by “searchable but rarely”." },
    "casB-7": {
      q: "Fabrikam must have sole control of the encryption keys, with hardware protection validated to FIPS 140-2 level 3 and single-tenant control. Which solution?",
      choices: ["Azure Key Vault Managed HSM", "Azure Key Vault Premium", "Azure Key Vault Standard", "Keys managed by Microsoft"],
      explain: "<b>Full answer:</b> Azure Key Vault Managed HSM, with customer-managed keys on the storage accounts. FIPS 140-2 level 3 and single-tenant management are the two markers of Managed HSM; Key Vault Premium remains multi-tenant." },
    "casB-8": {
      q: "Which recovery design for the ingestion chain itself?",
      choices: ["A second namespace, with geo-disaster recovery", "A daily backup of the namespace", "A retention extended to 90 days", "A second namespace, created during the incident"],
      explain: "<b>Full answer:</b> An Event Hubs namespace in a second region with geo-disaster recovery, consumers able to restart from a checkpoint, and devices pointing to an alias that fails over. Event Hubs geo-disaster recovery replicates the metadata, not the data in transit: you must accept the loss of the buffer's contents and plan for devices to send the data again." }
  },

  scenarios: {
    A: {
      title: "Contoso Retail",
      text: "Contoso runs an e-commerce site on IIS VMs and a SQL Server hosted in its datacenter. Goals: migrate to Azure, clearly reduce the administration effort, meet an SLA of 99.95% minimum. The site serves France and Germany, and customer data must stay in the European Union. The database relies on SQL Agent and on queries across several linked databases. Administrators currently sign in with their on-premises Active Directory accounts. The company holds Windows Server and SQL Server licenses with Software Assurance, and the workload is stable over three years." },
    B: {
      title: "Fabrikam Telemetry",
      text: "Fabrikam collects the telemetry of two million connected devices. Needs: ingest several million events per second, produce real-time alerts and historical analysis, archive ten years of data in an unmodifiable way, reach an RPO below fifteen minutes if a region is lost, access PaaS services privately from the on-premises network connected by ExpressRoute, keep three years of rarely consulted audit logs, and have sole control of the encryption keys with single-tenant hardware protection." }
  },

  labs: {
    lab1: {
      title: "Lab 1 · Landing zone: a baseline that is inherited",
      obj: "Set up a management group hierarchy and assign an initiative to it, to see what inheritance brings to a design.",
      steps: [
        "Create a management group mg-az305 under the root, and a child mg-az305-prod.",
        "Move your test subscription under mg-az305-prod.",
        "Assign the built-in policy “Allowed locations” to mg-az305, limited to westeurope and francecentral.",
        "Try to create a resource group in eastus: read the denial message and find the name of the inherited assignment.",
        "Assign “Audit diagnostic setting” at the same scope, then check the compliance: see the difference between denying and reporting.",
        "Create an exemption on a specific resource group, and check that it does not affect the rest.",
        "Remove the assignments, move the subscription back to the root and delete the management groups."
      ],
      cli: "az account management-group create -n mg-az305 --display-name \"AZ-305 sandbox\"\naz account management-group create -n mg-az305-prod --display-name \"AZ-305 prod\" --parent mg-az305\naz account management-group subscription add -n mg-az305-prod --subscription <subId>\naz policy assignment create -n loc-ue --policy e56962a6-4747-49cd-b67b-bf8b01975c4c --scope /providers/Microsoft.Management/managementGroups/mg-az305 --params '{\"listOfAllowedLocations\":{\"value\":[\"westeurope\",\"francecentral\"]}}'\naz group create -n rg-az305-test -l eastus\naz policy assignment delete -n loc-ue --scope /providers/Microsoft.Management/managementGroups/mg-az305\naz account management-group subscription remove -n mg-az305-prod --subscription <subId>\naz account management-group delete -n mg-az305-prod\naz account management-group delete -n mg-az305",
      verif: "you can say at which scope to assign a baseline so that it covers subscriptions that do not exist yet." },
    lab2: {
      title: "Lab 2 · Privileged access: PIM, review and emergency account",
      obj: "Make a role eligible instead of permanent, and measure what it changes in the audit trail.",
      steps: [
        "In Entra ID, make your Contributor role on a resource group eligible instead of active (PIM for Azure resources).",
        "Sign out, sign back in, and try to create a resource: note the refusal.",
        "Activate the role for one hour with a justification, then try the creation again.",
        "Configure activation with approval by a second account, and go through a full cycle again.",
        "Create a quarterly access review on a security group, and read the decision it produces.",
        "Find the activation entries in the Entra ID audit log: this is the evidence an auditor asks for.",
        "Put the role back as a permanent assignment if this is your work subscription, or delete the assignment."
      ],
      cli: "# PIM is managed in the portal or through Microsoft Graph; for reading, the RBAC inventory is still useful:\naz role assignment list --assignee <myUpn> --all --include-inherited -o table\naz rest --method get --url \"https://graph.microsoft.com/v1.0/roleManagement/directory/roleEligibilitySchedules\"\naz group delete -n rg-az305-lab2 --yes --no-wait",
      verif: "you can explain in one sentence what PIM brings that Conditional Access does not, and the other way around." },
    lab3: {
      title: "Lab 3 · Private endpoint and DNS: the resolution trap",
      obj: "Set up full private access to a storage account, then break DNS resolution on purpose to understand its role.",
      steps: [
        "Create a VNet, a subnet, a storage account and a small Linux VM in the VNet.",
        "From the VM, resolve the account name: note the public address returned.",
        "Create a private endpoint on the blob sub-resource, WITHOUT a private DNS zone.",
        "Resolve again from the VM: the name still points to the public address — this is the trap.",
        "Create the privatelink.blob.core.windows.net zone, link it to the VNet, create the record, then resolve again: the address is now private.",
        "Disable public network access on the account and check that the VM still works, but that your machine no longer does.",
        "Delete the resource group."
      ],
      cli: "az group create -n rg-az305-lab3 -l westeurope\naz network vnet create -g rg-az305-lab3 -n vnet-pe --address-prefix 10.20.0.0/16 --subnet-name snet-app --subnet-prefix 10.20.1.0/24\naz storage account create -n stlab3az305<unique> -g rg-az305-lab3 --sku Standard_LRS --kind StorageV2\naz vm create -g rg-az305-lab3 -n vm-test --image Ubuntu2204 --size Standard_B1s --vnet-name vnet-pe --subnet snet-app --admin-username azureuser --generate-ssh-keys\naz network private-endpoint create -g rg-az305-lab3 -n pe-blob --vnet-name vnet-pe --subnet snet-app --private-connection-resource-id $(az storage account show -n stlab3az305<unique> -g rg-az305-lab3 --query id -o tsv) --group-id blob --connection-name c-blob\naz network private-dns zone create -g rg-az305-lab3 -n privatelink.blob.core.windows.net\naz network private-dns link vnet create -g rg-az305-lab3 -z privatelink.blob.core.windows.net -n link --virtual-network vnet-pe --registration-enabled false\naz network private-endpoint dns-zone-group create -g rg-az305-lab3 --endpoint-name pe-blob -n zg --private-dns-zone privatelink.blob.core.windows.net --zone-name blob\naz storage account update -n stlab3az305<unique> -g rg-az305-lab3 --public-network-access Disabled\naz group delete -n rg-az305-lab3 --yes --no-wait",
      verif: "you saw for yourself that a private endpoint without a private DNS zone changes nothing for the client." },
    lab4: {
      title: "Lab 4 · Storage redundancy and immutability",
      obj: "Compare the redundancy SKUs and set up a regulatory WORM, then try to get around it.",
      steps: [
        "Create a Standard_LRS account, upload a file, then convert the account to Standard_GZRS and look at the conversion state.",
        "Create a second account in RA-GZRS and read the secondary endpoint it exposes.",
        "On a container, enable versioning then create a 1-day immutability policy, in the unlocked state.",
        "Try to delete a blob: note the refusal, then shorten the policy — this is still possible.",
        "Lock the policy and try to shorten it again: note the error.",
        "Wait for it to expire or create a new container so that you can delete the resource group."
      ],
      cli: "az group create -n rg-az305-lab4 -l westeurope\naz storage account create -n stlab4az305<unique> -g rg-az305-lab4 --sku Standard_LRS --kind StorageV2\naz storage account update -n stlab4az305<unique> -g rg-az305-lab4 --sku Standard_GZRS\naz storage account show -n stlab4az305<unique> -g rg-az305-lab4 --query \"{sku:sku.name, geo:geoReplicationStats, secondary:secondaryEndpoints.blob}\"\naz storage account blob-service-properties update --account-name stlab4az305<unique> -g rg-az305-lab4 --enable-versioning true\naz storage container create -n compliance --account-name stlab4az305<unique> --auth-mode login\naz storage container immutability-policy create --account-name stlab4az305<unique> -c compliance --period 1\naz storage container immutability-policy lock --account-name stlab4az305<unique> -c compliance --if-match <etag>\naz group delete -n rg-az305-lab4 --yes --no-wait",
      verif: "you know why a CanNotDelete lock does not meet a tamper-proof requirement, and why a locked policy does." },
    lab5: {
      title: "Lab 5 · Azure SQL: failover group and stable connection string",
      obj: "Set up a failover group between two regions and check that the listener follows the failover.",
      steps: [
        "Create two logical SQL servers in two regions, and a database on the primary.",
        "Create a failover group with an automatic policy, then note the name of the read-write listener.",
        "Connect through the listener and create a table, so that you have some test data.",
        "Trigger a planned failover, then reconnect with the SAME listener name: the table is there, the application changed nothing.",
        "Look at where the read-only listener now points, and explain what it is for.",
        "Go back to the original region with a second planned failover.",
        "Delete the failover group, then both resource groups."
      ],
      cli: "az group create -n rg-az305-lab5 -l westeurope\naz group create -n rg-az305-lab5b -l northeurope\naz sql server create -g rg-az305-lab5 -n sqlprim<unique> -l westeurope -u adminaz305 -p \"<strongPassword>\"\naz sql server create -g rg-az305-lab5b -n sqlsec<unique> -l northeurope -u adminaz305 -p \"<strongPassword>\"\naz sql db create -g rg-az305-lab5 -s sqlprim<unique> -n testdb --service-objective S0\naz sql failover-group create -n fg-az305<unique> -g rg-az305-lab5 -s sqlprim<unique> --partner-server sqlsec<unique> --partner-resource-group rg-az305-lab5b --add-db testdb --failover-policy Automatic --grace-period 1\naz sql failover-group show -n fg-az305<unique> -g rg-az305-lab5 -s sqlprim<unique> --query \"{listener:readWriteEndpoint, role:replicationRole}\"\naz sql failover-group set-primary -n fg-az305<unique> -g rg-az305-lab5b -s sqlsec<unique>\naz group delete -n rg-az305-lab5 --yes --no-wait\naz group delete -n rg-az305-lab5b --yes --no-wait",
      verif: "you saw that the application did not have to change its connection string — that is the whole point of the listener." },
    lab6: {
      title: "Lab 6 · Hub and spoke: UDR, firewall and transit",
      obj: "Build spoke-to-spoke transit through the hub, breaking each part to see which one is missing.",
      steps: [
        "Create a hub VNet with an AzureFirewallSubnet subnet, and two spokes with one VM each.",
        "Create the two hub-spoke peerings and try a ping between the two VMs: it fails, peering is not transitive.",
        "Deploy an Azure Firewall in the hub and note its private IP.",
        "Create a route table with 0.0.0.0/0 to the firewall's IP, associate it with the spokes' subnets, and try the ping again: it still fails.",
        "Enable allow-forwarded-traffic on the hub-to-spoke peerings, add a network rule allowing the flow, and try again: this time it works.",
        "Check the firewall logs to see the allowed flow, then add a deny rule and look at the trace.",
        "Delete the resource group — the firewall is the most expensive resource in the lab, do not forget it."
      ],
      cli: "az group create -n rg-az305-lab6 -l westeurope\naz network vnet create -g rg-az305-lab6 -n vnet-hub --address-prefix 10.0.0.0/16 --subnet-name AzureFirewallSubnet --subnet-prefix 10.0.1.0/26\naz network vnet create -g rg-az305-lab6 -n vnet-spoke1 --address-prefix 10.1.0.0/16 --subnet-name snet-app --subnet-prefix 10.1.1.0/24\naz network vnet create -g rg-az305-lab6 -n vnet-spoke2 --address-prefix 10.2.0.0/16 --subnet-name snet-app --subnet-prefix 10.2.1.0/24\naz network vnet peering create -g rg-az305-lab6 -n hub-s1 --vnet-name vnet-hub --remote-vnet vnet-spoke1 --allow-vnet-access --allow-forwarded-traffic\naz network vnet peering create -g rg-az305-lab6 -n s1-hub --vnet-name vnet-spoke1 --remote-vnet vnet-hub --allow-vnet-access\naz network public-ip create -g rg-az305-lab6 -n pip-fw --sku Standard --allocation-method Static\naz network firewall create -g rg-az305-lab6 -n fw-hub --sku AZFW_VNet --tier Standard\naz network firewall ip-config create -g rg-az305-lab6 -f fw-hub -n cfg --public-ip-address pip-fw --vnet-name vnet-hub\naz network route-table create -g rg-az305-lab6 -n rt-spoke1\naz network route-table route create -g rg-az305-lab6 --route-table-name rt-spoke1 -n to-fw --address-prefix 0.0.0.0/0 --next-hop-type VirtualAppliance --next-hop-ip-address <firewallPrivateIp>\naz network vnet subnet update -g rg-az305-lab6 --vnet-name vnet-spoke1 -n snet-app --route-table rt-spoke1\naz group delete -n rg-az305-lab6 --yes --no-wait",
      verif: "you can name from memory the two conditions for transit through the hub: the routes, and allowing forwarded traffic." },
    lab7: {
      title: "Lab 7 · Front Door, two regions and private origin",
      obj: "Publish an application in two regions behind Front Door, then close public access to the origins.",
      steps: [
        "Create two App Services in two regions, with a different page on each to identify the origin that answers.",
        "Create a Front Door Premium profile, an origin group with both App Services, and a health probe.",
        "Call the Front Door name several times: note which origin answers depending on latency.",
        "Stop the App Service in the primary region and reload: the failover should be automatic after a few probes.",
        "Enable the Private Link connection to the origin, approve the connection on the App Service side, then disable public access on both App Services.",
        "Check that the site still responds through Front Door, and no longer at all through the azurewebsites.net name.",
        "Delete the resource groups."
      ],
      cli: "az group create -n rg-az305-lab7 -l westeurope\naz appservice plan create -g rg-az305-lab7 -n plan-we --sku P1V3 --is-linux\naz webapp create -g rg-az305-lab7 -p plan-we -n app-we-az305<unique> --runtime \"NODE:20-lts\"\naz group create -n rg-az305-lab7b -l northeurope\naz appservice plan create -g rg-az305-lab7b -n plan-ne --sku P1V3 --is-linux\naz webapp create -g rg-az305-lab7b -p plan-ne -n app-ne-az305<unique> --runtime \"NODE:20-lts\"\naz afd profile create -g rg-az305-lab7 --profile-name fd-az305 --sku Premium_AzureFrontDoor\naz afd endpoint create -g rg-az305-lab7 --profile-name fd-az305 --endpoint-name ep-az305<unique> --enabled-state Enabled\naz afd origin-group create -g rg-az305-lab7 --profile-name fd-az305 --origin-group-name og-app --probe-request-type GET --probe-protocol Https --probe-interval-in-seconds 30 --sample-size 4 --successful-samples-required 3 --additional-latency-in-milliseconds 50\naz afd origin create -g rg-az305-lab7 --profile-name fd-az305 --origin-group-name og-app --origin-name o-we --host-name app-we-az305<unique>.azurewebsites.net --origin-host-header app-we-az305<unique>.azurewebsites.net --priority 1 --weight 500 --enabled-state Enabled\naz afd route create -g rg-az305-lab7 --profile-name fd-az305 --endpoint-name ep-az305<unique> --route-name r-default --origin-group og-app --supported-protocols Https --https-redirect Enabled --forwarding-protocol HttpsOnly\naz group delete -n rg-az305-lab7 --yes --no-wait\naz group delete -n rg-az305-lab7b --yes --no-wait",
      verif: "you know why an IP restriction on the App Service does not replace a Private Link origin." },
    lab8: {
      title: "Lab 8 · Costs: measure before you recommend",
      obj: "Put figures on a design with the platform's tools, so that the cost recommendation rests on a number.",
      steps: [
        "In Cost Management, create a monthly budget on your labs' resource group, with an alert at 80%.",
        "Export the actual cost per service for the last 30 days and identify the top three items.",
        "In the pricing calculator, compare a VM on demand, the same one with a one-year reservation, then three years, and a three-year savings plan.",
        "Do the same exercise with Azure Hybrid Benefit added to a Windows VM: note the gap.",
        "Read the Advisor recommendations in the Cost category on your subscription and check which one relies on a usage measurement.",
        "Write in three lines the recommendation you would defend in front of management, with the figure that supports it."
      ],
      cli: "az consumption usage list --start-date <YYYY-MM-DD> --end-date <YYYY-MM-DD> --query \"[].{service:meterDetails.meterCategory, cost:pretaxCost}\" -o table\naz consumption budget create --budget-name budget-labs --amount 50 --category Cost --time-grain Monthly --start-date <YYYY-MM-01> --end-date <YYYY-MM-01>\naz advisor recommendation list --category Cost --query \"[].{res:impactedValue, reco:shortDescription.problem}\" -o table\naz consumption reservation summary list --grain monthly --reservation-order-id <orderId>",
      verif: "your cost recommendation fits in one sentence and relies on a figure from your subscription, not on a hunch." }
  }
};
