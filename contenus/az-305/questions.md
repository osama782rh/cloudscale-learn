# Questions d'entraînement - AZ-305

40 questions de type examen (scénarios de conception), par domaine, plus 2 mini études de cas.
Cliquez sur "Réponse" pour afficher la correction.

> Méthode : soulignez les **contraintes** (coût, effort d'administration, disponibilité, conformité, hybride),
> éliminez les options qui en violent une, puis choisissez le service **manage le plus simple**.

---

## Domaine 1 - Identité, gouvernance et supervision

### Q1
Des employés d'un partenaire doivent accéder à votre application d'entreprise avec **leurs propres identifiants** d'entreprise, sans que vous créiez de comptes avec mot de passe. Quelle solution ?

- A. Créer des comptes locaux dans votre tenant
- B. **Microsoft Entra B2B** (utilisateurs invités)
- C. Entra Domain Services
- D. Azure AD Connect

<details><summary>Réponse</summary>

**B.** B2B invite des utilisateurs externes qui s'authentifient auprès de leur propre fournisseur d'identité.
</details>

### Q2
Vous lancez une application grand public. Les clients doivent s'inscrire avec Google, Facebook ou un email, avec des parcours d'inscription personnalisés. Quelle solution ?

- A. Entra B2B collaboration
- B. Entra Connect Sync
- C. Entra External ID
- D. Entra Domain Services

<details><summary>Réponse</summary>

**C.** Le service d'identités clients (CIAM) gère inscription, connexion sociale et flux personnalisés. B2B est pour les partenaires.
</details>

### Q3
Les administrateurs ne doivent avoir des droits Contributor sur la production que **pendant 2 heures, après approbation et justification**. Quelle fonction ?

- A. Conditional Access
- B. Access reviews
- C. Privileged Identity Management
- D. Entitlement management

<details><summary>Réponse</summary>

**C.** PIM fournit l'activation juste-à-temps des rôles *éligibles* avec approbation, justification, durée limitée et audit.
</details>

### Q4
Une application sur une VM Azure doit lire des secrets dans Key Vault **sans stocker d'identifiants**. Trois autres VM identiques auront les mêmes droits. Que concevez-vous ?

- A. Un service principal avec secret stocké dans un fichier de config
- B. Une **managed identity user-assigned** partagée par les 4 VM
- C. Une clé d'accès de compte de stockage
- D. Des identifiants utilisateur d'un administrateur

<details><summary>Réponse</summary>

**B.** Une identité user-assigned est partageable entre plusieurs ressources (une seule attribution RBAC à gérer). System-assigned conviendrait à une seule ressource.
</details>

### Q5
Vous synchronisez Active Directory on-premise avec Entra ID. Exigences : **haute disponibilité de l'authentification même si le on-prem est hors ligne**, déploiement minimal. Quelle méthode ?

- A. Fédération avec AD FS
- B. Pass-through Authentication
- C. Password Hash Synchronization
- D. Fédération avec PingFederate

<details><summary>Réponse</summary>

**C.** PHS ne dépend pas du on-prem au moment de la connexion. PTA et AD FS dépendent d'agents/serveurs on-prem disponibles.
</details>

### Q6
Une entreprise utilise des **cartes à puce** et un fournisseur MFA tiers existant avec AD FS pour l'authentification. Que choisir pour l'identité hybride ?

- A. Password Hash Sync
- B. **Fédération avec AD FS**
- C. Pass-through Authentication
- D. Cloud-only

<details><summary>Réponse</summary>

**B.** La fédération permet de conserver ces exigences spécifiques (cartes à puce, MFA tiers), au prix d'une infrastructure plus lourde.
</details>

### Q7
Vous devez exiger le **MFA** pour tout accès depuis l'extérieur du réseau d'entreprise à Microsoft 365. Quelle solution ?

- A. Network Security Group
- B. Azure Firewall Premium
- C. Conditional Access
- D. Azure Policy

<details><summary>Réponse</summary>

**C.** Conditional Access évalue les signaux (emplacement, appareil, risque) et applique des contrôles comme le MFA.
</details>

### Q8
Chaque trimestre, les propriétaires de ressources doivent **confirmer que les membres de groupes privilégiés ont encore besoin d'accès**. Quelle fonction ?

- A. PIM alerts
- B. Access reviews
- C. Azure Monitor alerts
- D. Resource Graph

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Access reviews (Entra ID Governance). Les access reviews automatisent les revues périodiques et retirent les accès non confirmés.
</details>

### Q9
Vous devez stocker des clés de chiffrement dans un **HSM dédié, mono-locataire, FIPS 140-3 Level 3**, avec contrôle total du domaine de sécurité. Quel service ?

- A. Key Vault Standard
- B. Key Vault Premium
- C. **Azure Key Vault Managed HSM**
- D. Un compte de stockage chiffré

<details><summary>Réponse</summary>

**C.** Managed HSM est un service HSM mono-locataire hautement disponible. Premium utilise des HSM multi-locataires.
</details>

### Q10
Toutes les ressources de tous les abonnements doivent être déployées **uniquement en France Central et West Europe**, et un tag `CostCenter` doit être ajouté automatiquement s'il manque. Que concevoir ?

- A. Azure Policy en `Audit` uniquement
- B. Azure Policy en `Deny` et en `Modify`
- C. Un rôle RBAC personnalisé par région
- D. Un verrou de ressource par abonnement

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Azure Policy au niveau management group : *Allowed locations* (Deny) + *Modify* pour le tag. Policy définit ce qui est autorisé ; Deny pour les régions, Modify/Append pour les tags, avec héritage depuis le management group. RBAC ne contrôle que qui peut agir.
</details>

### Q11
Pour éviter la **suppression accidentelle** d'un groupe de ressources de production tout en permettant les modifications, que faites-vous ?

- A. Lock **ReadOnly**
- B. Lock **CanNotDelete**
- C. Retirer tous les droits
- D. Un tag "ne pas supprimer"

<details><summary>Réponse</summary>

**B.** CanNotDelete autorise lecture et modification mais interdit la suppression. ReadOnly bloquerait aussi les modifications.
</details>

### Q12
Vous gérez 40 abonnements et voulez appliquer les mêmes politiques et attributions RBAC à des groupes d'abonnements (Production, Non-production). Que concevoir ?

- A. Un abonnement unique
- B. **Une hiérarchie de management groups**
- C. Un groupe de ressources par abonnement
- D. Des tags

<details><summary>Réponse</summary>

**B.** Les management groups héritent politiques et RBAC vers les abonnements, base de l'architecture Landing Zone.
</details>

### Q13
Plusieurs applications dans trois régions envoient leurs journaux. Exigence : corrélation entre applications, administration simple, et **données des clients européens qui doivent rester en Europe**. Quelle conception de Log Analytics ?

- A. Un workspace unique, situé aux États-Unis
- B. Un workspace par application et par région
- C. Un workspace par zone de résidence des données
- D. Aucun workspace, mais un stockage local

<details><summary>Réponse</summary>

**C.** *Réponse complète :* Un workspace centralisé par frontière de résidence des données (ex. un en Europe, un autre ailleurs). On centralise au maximum (simplicité, corrélation) mais on sépare quand la résidence des données l'exige.
</details>

### Q14
Vous voulez surveiller les performances d'une application web, tracer les dépendances (SQL, API) et voir les exceptions avec une carte d'application. Quel service ?

- A. Network Watcher
- B. Application Insights
- C. VM Insights
- D. Service Health

<details><summary>Réponse</summary>

**B.** Application Insights est l'APM d'Azure Monitor (requêtes, dépendances, exceptions, application map).
</details>

---

## Domaine 2 - Stockage de données

### Q15
Un compte de stockage doit **survivre à la perte d'une zone ET d'une région entière**, avec **accès en lecture** à la région secondaire. Quelle redondance ?

- A. RA-GRS
- B. GZRS
- C. ZRS
- D. RA-GZRS

<details><summary>Réponse</summary>

**D.** GZRS = ZRS en primaire + copie dans la région jumelée ; le préfixe RA ajoute la lecture secondaire.
</details>

### Q16
Des documents réglementaires doivent être conservés 7 ans, **non modifiables et non supprimables**, au coût le plus bas possible. Que concevez-vous ?

- A. Un stockage Blob Hot, protégé par RBAC
- B. Un stockage immuable, puis le niveau Archive
- C. Un partage Azure Files, avec des snapshots
- D. Un disque managé, avec un verrou ReadOnly

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Stockage immuable (time-based rétention, WORM) + lifecycle vers le niveau Archive. L'immutabilité impose WORM ; le niveau Archive minimise le coût du stockage froid.
</details>

### Q17
Une application mondiale nécessite des **écritures locales dans plusieurs régions** avec des latences monocouche de ms et un schéma JSON flexible. Quel service ?

- A. Azure SQL Database, avec géo-réplication
- B. Cosmos DB, avec écritures multi-régions
- C. Table Storage, avec redondance RA-GRS
- D. SQL Server sur VM, avec Always On

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Azure Cosmos DB (API NoSQL) avec multi-region writes. Cosmos DB est distribué globalement, avec écritures multi-régions et SLA de latence.
</details>

### Q18
Dans Cosmos DB, une application veut garantir qu'**un utilisateur lit toujours ses propres écritures**, avec le meilleur compromis latence/cohérence. Quel niveau ?

- A. Strong
- B. Eventual
- C. **Session**
- D. Consistent prefix

<details><summary>Réponse</summary>

**C.** Session (niveau par défaut) garantit "read your writes" dans une session, avec de bonnes performances.
</details>

### Q19
Vous migrez une base SQL Server on-prem qui utilise **SQL Agent, des requêtes entre bases et le CLR**. Vous voulez un service **PaaS** avec le **minimum de changements**. Quelle cible ?

- A. Azure SQL Database (base unique)
- B. **Azure SQL Managed Instance**
- C. Cosmos DB
- D. PostgreSQL Flexible Server

<details><summary>Réponse</summary>

**B.** SQL MI offre une compatibilité quasi totale avec SQL Server en PaaS. SQL Database ne supporte pas SQL Agent ni les requêtes inter-bases classiques.
</details>

### Q20
Une application interne utilise une base SQL **quelques heures par jour de manière imprévisible**, et le coût doit être minimal quand elle est inactive. Quelle option ?

- A. Azure SQL Database Business Critical
- B. Azure SQL Database serverless
- C. SQL Server sur une VM réservée
- D. Azure SQL Database Hyperscale

<details><summary>Réponse</summary>

**B.** Serverless adapte les vCores et met en pause en inactivité (facturation du stockage seulement).
</details>

### Q21
Un éditeur SaaS héberge 300 bases clients dont les pics de charge ne coïncident pas. Comment **optimiser le coût** ?

- A. Une base provisionnée au maximum pour chaque client
- B. **Un pool élastique Azure SQL**
- C. Une VM par client
- D. Cosmos DB uniquement

<details><summary>Réponse</summary>

**B.** Les pools élastiques mutualisent les ressources entre bases aux pics décalés.
</details>

### Q22
Une base de **80 To** à croissance rapide nécessite des sauvegardes rapides et une mise à l'échelle de la lecture. Quelle option Azure SQL ?

- A. General Purpose
- B. Business Critical
- C. **Hyperscale**
- D. DTU Basic

<details><summary>Réponse</summary>

**C.** Hyperscale supporte de très grandes bases (~100 To), sauvegardes par instantanés et replicas de lecture nommés.
</details>

### Q23
Vous devez transférer **250 To** de données on-prem vers Azure, avec une connexion de 100 Mb/s. Quelle solution ?

- A. AzCopy sur Internet
- B. **Azure Data Box**
- C. Un VPN point-à-site
- D. Azure File Sync

<details><summary>Réponse</summary>

**B.** 250 To à 100 Mb/s prendrait plusieurs années ; Data Box transfère par appareil physique.
</details>

### Q24
Vous concevez l'ingestion de **millions d'événements par seconde** de télémétrie IoT pour traitement en temps réel. Quel service d'ingestion ?

- A. Storage Queue
- B. Service Bus
- C. **Event Hubs**
- D. Event Grid

<details><summary>Réponse</summary>

**C.** Event Hubs est conçu pour l'ingestion de flux à très haut débit (compatible Kafka).
</details>

### Q25
Des postes AVD utilisent des **profils FSLogix** et vous voulez des partages de fichiers managés **hautes performances SMB**. Quelle option ?

- A. Azure Blob Storage Premium
- B. Azure Files Premium
- C. Azure Files en niveau Cool
- D. Azure Queue Storage

<details><summary>Réponse</summary>

**B.** Azure Files Premium/NetApp Files fournissent des partages SMB managés à faible latence adaptés à FSLogix.
</details>

---

## Domaine 3 - Continuité d'activité

### Q26
Une application web (App Service, SLA 99,95 %) utilise Azure SQL Database (SLA 99,99 %). Quel est le **SLA composite** approximatif ?

- A. 99,99 %
- B. 99,95 %
- C. **99,94 %**
- D. 99,999 %

<details><summary>Réponse</summary>

**C.** Composants en série : 0,9995 x 0,9999 = 0,99940 -> 99,94 %. Le SLA composite est toujours inférieur au plus faible composant.
</details>

### Q27
Vous voulez protéger des VM contre la panne d'un **datacenter entier** dans une région, avec le meilleur SLA de VM. Que faites-vous ?

- A. Placer les VM dans un availability set
- B. Garder une VM unique en Premium SSD
- C. Répartir les VM sur plusieurs zones
- D. Répliquer les disques en LRS

<details><summary>Réponse</summary>

**C.** Les zones sont des datacenters physiquement séparés (SLA 99,99 %). Un availability set protège seulement à l'intérieur d'un datacenter (99,95 %).
</details>

### Q28
Vous devez assurer la **reprise après sinistre de VM** vers une autre région avec un RPO très faible et des tests de reprise sans impact en production. Quel service ?

- A. Azure Backup
- B. **Azure Site Recovery**
- C. Snapshots manuels
- D. Azure Migrate

<details><summary>Réponse</summary>

**B.** ASR réplique en continu, propose des plans de reprise et des tests de failover isolés. Backup à un RPO bien plus élevé.
</details>

### Q29
Pour protéger les sauvegardes contre un **ransomware** avec un attaquant ayant obtenu des droits d'administrateur, quelles mesures sont les plus pertinentes ? *(choisir 2)*

- A. Désactiver le soft delete pour économiser
- B. **Coffre immuable (immutable vault)**
- C. **Multi-User Authorization avec Resource Guard** et soft delete
- D. Stocker les sauvegardes sur le même disque que les données

<details><summary>Réponse</summary>

**B et C.** L'immuabilité empêche la modification/suppression des points de récupération ; MUA exige une seconde autorisation pour les opérations critiques.
</details>

### Q30
Une application web HTTP(S) est déployée dans **deux régions**. Elle nécessite une bascule automatique, l'accélération pour les utilisateurs mondiaux et un **WAF**. Quel service ?

- A. Azure Load Balancer
- B. Traffic Manager
- C. **Azure Front Door**
- D. Application Gateway (une seule région)

<details><summary>Réponse</summary>

**C.** Front Door est un L7 global avec WAF, accélération et bascule multi-régions. Traffic Manager est DNS (sans WAF ni accélération).
</details>

### Q31
Une application **non HTTP** (protocole TCP personnalisé) est déployée dans deux régions et doit être redirigée par basculement **DNS**. Quel service ?

- A. Front Door
- B. Application Gateway
- C. **Traffic Manager**
- D. WAF

<details><summary>Réponse</summary>

**C.** Traffic Manager fait du routage DNS pour n'importe quel protocole. Front Door et Application Gateway sont des services HTTP(S).
</details>

### Q32
Une base **Azure SQL Database** critique doit basculer automatiquement vers une autre région, avec une **chaîne de connexion qui ne change pas** après le failover pour un groupe de bases. Que concevez-vous ?

- A. Sauvegardes géo-redondantes uniquement
- B. **Auto-failover group**
- C. Restauration manuelle ponctuelle
- D. Elastic pool

<details><summary>Réponse</summary>

**B.** Un auto-failover group offre des endpoints de lecture/écriture stables et un failover coordonné pour plusieurs bases.
</details>

---

## Domaine 4 - Infrastructure

### Q33
Vous déployez des **microservices conteneurisés** et voulez éviter de gérer Kubernetes, avec **mise à l'échelle jusqu'à zéro** et facturation à l'usage. Quel service ?

- A. Azure Kubernetes Service
- B. Azure Virtual Machines
- C. Azure Container Apps
- D. Azure Batch

<details><summary>Réponse</summary>

**C.** Container Apps est un service de conteneurs serverless basé sur Kubernetes (KEDA, Dapr) sans gestion du cluster, avec scale-to-zero.
</details>

### Q34
Des VM doivent accéder à un compte de stockage et une base SQL **uniquement via le réseau privé**, y compris depuis le on-prem par ExpressRoute, avec **accès public désactivé**. Que concevoir ?

- A. Des service endpoints sur le sous-réseau
- B. Des Private Endpoints et un DNS privé
- C. Des règles de pare-feu sur les IP publiques
- D. Des NSG avec des service tags

<details><summary>Réponse</summary>

**B.** Un Private Endpoint donne une IP privée accessible depuis le on-prem et permet de couper l'accès public. Les service endpoints ne sont pas accessibles depuis le on-prem.
</details>

### Q35
Une organisation a **150 sites** à connecter à Azure avec transit automatique et administration minimale. Quelle architecture ?

- A. Un VPN Gateway par site avec peerings manuels
- B. **Azure Virtual WAN**
- C. Un VNet unique
- D. Traffic Manager

<details><summary>Réponse</summary>

**B.** Virtual WAN fournit un hub managé avec connectivité site-à-site, ExpressRoute et transit automatisé à grande échelle.
</details>

### Q36
Vous concevez un hub-and-spoke et devez **inspecter tout le trafic entre spokes** et vers Internet. Que faites-vous ?

- A. Un peering direct entre tous les spokes
- B. Un Azure Firewall dans le hub et des UDR
- C. Des service endpoints dans chaque spoke
- D. Un NSG sur le sous-réseau du hub

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Azure Firewall dans le hub + routes définies par l'utilisateur (UDR) dans les spokes. Le peering n'est pas transitif et ne force pas l'inspection ; les UDR dirigent le trafic vers le pare-feu du hub.
</details>

### Q37
Une application de commandes doit échanger des messages **dans l'ordre (FIFO), avec dead-letter et transactions**. Quel service ?

- A. Azure Storage Queue
- B. Azure Event Grid
- C. Azure Service Bus
- D. Azure Event Hubs

<details><summary>Réponse</summary>

**C.** *Réponse complète :* Service Bus (queues/topics avec sessions). Service Bus offre sessions FIFO, dead-letter, transactions et détection de doublons.
</details>

### Q38
Vous voulez déclencher une fonction quand un **blob est créé** dans un compte de stockage (réaction à un événement). Quel service d'événements ?

- A. Service Bus
- B. Event Hubs
- C. **Event Grid**
- D. Storage Queue

<details><summary>Réponse</summary>

**C.** Event Grid distribue des événements réactifs (publication/abonnement) depuis les services Azure.
</details>

### Q39
Vous publiez des API internes vers des partenaires avec **quotas, throttling, authentification OAuth et portail développeur**. Quel service ?

- A. Application Gateway
- B. **API Management**
- C. Azure Firewall
- D. Front Door

<details><summary>Réponse</summary>

**B.** API Management centralise sécurité, quotas, transformation, versioning et portail pour les API.
</details>

### Q40
Vous devez évaluer et migrer **300 VM VMware** vers Azure, avec dimensionnement et estimation des coûts. Quel outil de départ ?

- A. Azure Site Recovery
- B. Azure Migrate
- C. Azure Data Box
- D. Azure Advisor

<details><summary>Réponse</summary>

**B.** Azure Migrate découvre, évalue (compatibilité, taille, coût) et migre les serveurs.
</details>

### Q41
Vous avez des licences **Windows Server et SQL Server avec Software Assurance** et une charge VM **stable pendant 3 ans**. Comment réduire le coût au maximum ?

- A. Azure Hybrid Benefit et paiement à l'usage
- B. Azure Hybrid Benefit et réservations 3 ans
- C. Des Spot VMs et un Savings Plan 1 an
- D. Une offre Dev/Test et des Spot VMs

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Azure Hybrid Benefit + Réservations (ou Savings Plan) 3 ans. Hybrid Benefit supprime le coût de licence ; la réservation réduit le coût de calcul pour une charge prévisible. Spot est inadapté à une charge stable et critique.
</details>

### Q42
Les administrateurs doivent accéder en RDP/SSH aux VM **sans IP publique et sans VPN**. Quelle solution ?

- A. NSG ouvrant le port 3389 à Internet
- B. **Azure Bastion**
- C. IP publique avec mot de passe
- D. Traffic Manager

<details><summary>Réponse</summary>

**B.** Bastion fournit RDP/SSH via TLS depuis le portail, sans exposer les VM.
</details>

---

## Mini études de cas

### Cas A - Contoso Retail

**Contexte** : Contoso exploite un site e-commerce sur des VM IIS et SQL Server on-premise. Objectifs : migration vers Azure, **réduction de l'effort d'administration**, **disponibilité 99,95 % minimum**, le site est utilisé en France et en Allemagne, et les données clients doivent rester dans l'UE. La base utilise **SQL Agent** et plusieurs bases liées. Les administrateurs se connectent via AD on-premise.

**A1.** Quelle plateforme pour le site web ?
- A. Des VM IIS dans un availability set
- B. App Service Premium, avec redondance de zone
- C. Un cluster AKS, avec trois pools de nœuds
- D. Un compte Azure Batch, avec autoscaling

<details><summary>Réponse</summary>

**B.** PaaS = moins d'administration ; la redondance de zone assure la haute disponibilité. AKS est excessif pour un site IIS.
</details>

**A2.** Quelle plateforme pour la base ?
- A. Azure SQL Database Hyperscale
- B. Azure SQL Managed Instance
- C. Azure Cosmos DB for NoSQL
- D. Azure Database for PostgreSQL

<details><summary>Réponse</summary>

**B.** SQL Agent et bases liées imposent SQL MI (quasi-compatibilité totale) tout en restant PaaS.
</details>

**A3.** Comment les administrateurs s'authentifient-ils avec les identifiants AD existants, avec une infrastructure minimale et une haute disponibilité ?
- A. Entra Connect et une ferme AD FS
- B. Entra Connect et Password Hash Sync
- C. Des comptes cloud séparés pour les admins
- D. Entra Domain Services dans un VNet

<details><summary>Réponse</summary>

**B.** PHS : simple, résilient (pas de dépendance au on-prem). Combiné avec PIM pour les rôles d'administration.
</details>

**A4.** Comment garantir que les ressources restent dans l'UE ?
- A. Un verrou ReadOnly sur les abonnements
- B. Une Azure Policy `Deny` sur les régions
- C. Un NSG qui bloque les autres régions
- D. Un tag de région sur chaque ressource

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Azure Policy "Allowed locations" (Deny) sur le management group. Policy empêche techniquement le déploiement hors des régions autorisées.
</details>

---

### Cas B - Fabrikam Telemetry

**Contexte** : Fabrikam collecte la télémétrie de 2 millions d'appareils IoT. Besoins : ingestion de millions d'événements/s, analyse en temps réel et historique, **archivage 10 ans non modifiable**, DR vers une autre région avec RPO < 15 min, accès privé aux services PaaS depuis le on-prem (ExpressRoute).

**B1.** Service d'ingestion ?
- A. Service Bus
- B. Storage Queue
- C. **Event Hubs**
- D. Event Grid

<details><summary>Réponse</summary>

**C.** Ingestion à haut débit de flux.
</details>

**B2.** Stockage de l'historique et de l'archive ?
- A. Azure SQL Database, avec rétention longue
- B. ADLS Gen2, immuable, puis niveau Archive
- C. Table Storage, avec un verrou ReadOnly
- D. Des disques managés, avec des snapshots

<details><summary>Réponse</summary>

**B.** *Réponse complète :* ADLS Gen2 (Blob) avec immutabilité et lifecycle vers Archive. Lac de données analytique ; WORM pour l'archivage réglementaire ; lifecycle pour le coût.
</details>

**B3.** Accès privé aux comptes de stockage depuis le on-prem ?
- A. Des service endpoints dans le VNet
- B. Des Private Endpoints et un DNS privé
- C. Une IP publique, limitée au on-prem
- D. Des jetons SAS à durée courte

<details><summary>Réponse</summary>

**B.** Seuls les Private Endpoints sont joignables depuis le on-prem et permettent de désactiver l'accès public.
</details>

**B4.** Redondance du stockage pour le DR régional ?
- A. LRS uniquement
- B. ZRS uniquement
- C. GZRS ou GRS
- D. Premium LRS

<details><summary>Réponse</summary>

**C.** *Réponse complète :* GZRS / GRS (avec accès secondaire en lecture si nécessaire). La réplication géo-redondante protège d'une panne régionale ; GZRS ajoute la protection de zone.
</details>

---

## Grille d'auto-évaluation

| Score (sur 50) | Niveau |
|----------------|--------|
| 44-50 | Prêt : faites le Practice Assessment officiel |
| 35-43 | Bon : revoyez vos points faibles par domaine |
| < 35 | Reprenez le cours, puis les tableaux de décision de la section 7 |

## Pour aller plus loin
- Microsoft Learn : parcours AZ-305 et **Practice Assessment** gratuit
- Azure Architecture Center : architectures de référence (hub-spoke, AKS baseline, etc.)
- Azure Well-Architected Framework : revue des 5 piliers
- Testez-vous en dessinant une architecture sur papier pour chaque scénario
