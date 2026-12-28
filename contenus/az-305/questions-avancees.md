# AZ-305 - Questions avancées

34 questions **plus difficiles** que `questions.md` : plusieurs exigences simultanées, calculs de SLA, pièges de conception.
À faire **après** [approfondissement.md](approfondissement.md). Dans l'examen, **chaque exigence élimine des options** : repérez-les toutes.

Plan : A. Identité/gouvernance (Q1-7) · B. Données (Q8-14) · C. Continuité et calculs (Q15-22) · D. Réseau (Q23-28) · E. Calcul/applications/migration (Q29-34)

---

## A. Identité, gouvernance et supervision

### Q1
Exigences : (1) les administrateurs activent leurs droits **à la demande**, (2) **approbation** par un responsable, (3) **MFA** à l'activation, (4) **revue trimestrielle** des affectations. Quelle combinaison ?

- A. Conditional Access et MFA
- B. PIM et Access reviews
- C. Azure Policy et Access reviews
- D. Groupes statiques et MFA

<details><summary>Réponse</summary>

**B.** *Réponse complète :* PIM (rôles éligibles, approbation, MFA) + Access reviews. PIM couvre JIT, approbation et MFA ; les access reviews couvrent la revue périodique.
</details>

### Q2
Une application web sur **App Service** doit lire un secret Key Vault. Exigences : **aucun secret** dans la config, droits **minimaux**, secret **rotatif**. Quelle conception ?

- A. Un service principal et son secret client
- B. Une managed identity et le rôle Secrets User
- C. Une clé d'accès du compte de stockage
- D. Une access policy avec tous les droits

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Managed identity de l'App Service + rôle RBAC Key Vault Secrets User sur le secret/coffre + référence Key Vault. Pas de secret à gérer, moindre privilège (Secrets User = lecture seule), rotation gérée dans Key Vault.
</details>

### Q3
Exigences : appliquer la même baseline à **tous les abonnements présents et futurs**, **bloquer** les régions non autorisées, **activer automatiquement** les paramètres de diagnostic vers Log Analytics. Quelle solution ?

- A. Des policies `Deny` et `DeployIfNotExists` à la racine
- B. Un script PowerShell lance chaque semaine
- C. Un rôle Reader attribué au management group
- D. Des tags obligatoires sur chaque ressource

<details><summary>Réponse</summary>

**A.** *Réponse complète :* Policy `Deny` (régions) et `DeployIfNotExists` (diagnostics), assignées au management group racine de la landing zone, avec identité managée et remédiation. Héritage vers les abonnements futurs ; `DeployIfNotExists` demande une managed identity avec droits suffisants et des remediation tasks pour l'existant.
</details>

### Q4
Un utilisateur **Owner** d'un abonnement ne peut pas créer une VM en `eastus`. Cause la plus probable ?

- A. Un rôle Owner insuffisant pour créer une VM
- B. Une policy `Deny` héritée sur les régions
- C. Un quota d'appels ARM atteint pour l'heure
- D. Une licence Entra ID P2 manquante

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Une Azure Policy Deny (Allowed locations) héritée depuis un management group. Policy s'applique indépendamment de RBAC : même un Owner est bloqué.
</details>

### Q5
Une entreprise rachète une société avec son propre **tenant**. Exigence : les employés de la filiale accèdent à des applications du tenant principal **sans comptes dupliqués**, et l'IT principale **gère des abonnements de la filiale** sans y créer de comptes. Que choisir ? *(choisir 2)*

- A. **Entra B2B** (ou cross-tenant access / synchronisation inter-tenants)
- B. **Azure Lighthouse** pour la gestion déléguée des abonnements
- C. Fusion immédiate des tenants
- D. Partage de mots de passe

<details><summary>Réponse</summary>

**A et B.** B2B/cross-tenant pour l'accès applicatif ; Lighthouse pour la gestion déléguée sans comptes invités.
</details>

### Q6
Pour réduire le coût de **Log Analytics** tout en conservant 7 ans de logs d'audit consultables rarement : quelle conception ?

- A. Une rétention interactive de 7 ans
- B. Une rétention courte, puis un archivage long
- C. Une suppression des logs après 90 jours
- D. Une copie des logs sur un disque de VM

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Rétention interactive courte (ex. 90 j) + archivage long terme (archive/Auxiliary) ; filtrer à la source avec DCR ; tables Basic pour logs verbeux. Combinaison de niveaux de tables, archive et filtrage à la source.
</details>

### Q7
Politiques de Conditional Access : un compte **break-glass** est nécessaire. Quelle est la meilleure pratique ?

- A. Un compte nominatif d'administrateur, soumis à la CA
- B. Deux comptes cloud-only, exclus de la CA, avec alertes
- C. Aucun compte d'urgence, mais un ticket au support
- D. Un compte partagé, protégé par un code SMS

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Deux comptes cloud-only, mots de passe longs hors ligne, exclus de la CA habituelle ou protégés par MFA résistant au phishing dédié, avec alertes de connexion. Évite le verrouillage total du tenant en cas de panne MFA/CA, avec surveillance forte.
</details>

---

## B. Données

### Q8
Une application utilise SQL Server avec **SQL Agent**, des **requêtes entre 12 bases**, et doit être migrée avec **le minimum de changements** vers un service **PaaS**. En outre elle doit pouvoir être reliée en **réseau privé** au on-prem. Que choisir ?

- A. Azure SQL Database
- B. SQL Managed Instance
- C. Un pool élastique
- D. SQL Server sur VM

<details><summary>Réponse</summary>

**B.** *Réponse complète :* SQL Managed Instance dans un VNet (accès privé). MI offre SQL Agent et requêtes inter-bases, déployée dans un VNet.
</details>

### Q9
Une base Azure SQL de **60 To** doit offrir des **restaurations rapides** et des **replicas de lecture**. Quel niveau ?

- A. General Purpose
- B. Business Critical (4 To max)
- C. **Hyperscale**
- D. DTU Standard

<details><summary>Réponse</summary>

**C.** Hyperscale : très grandes bases, instantanés, replicas nommés.
</details>

### Q10
Cosmos DB : application mondiale avec écritures dans 3 régions (**multi-region writes**). Un architecte propose le niveau de cohérence **Strong**. Pourquoi est-ce problématique ?

- A. Strong ne pose aucun problème dans cette configuration
- B. Strong est incompatible avec les écritures multi-régions
- C. Strong divise par deux le coût des lectures
- D. Strong désactive la réplication entre les régions

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Strong n'est pas supporté avec les écritures multi-régions (et coûterait en latence) ; choisir Session/Bounded staleness/Eventual. Strong exige une écriture synchrone coordonnée ; incompatible avec multi-write.
</details>

### Q11
Une collection Cosmos DB contient `{ "tenantId": ..., "orderId": ... }`. 95 % du trafic vient d'un seul tenant. Quelle partition key évite un point chaud ?

- A. La propriété `tenantId` utilisée seule
- B. Une clé synthétique `tenantId` + `orderId`
- C. Une valeur constante pour tous les documents
- D. La propriété `country` du client

<details><summary>Réponse</summary>

**B.** `tenantId` seul concentrerait 95 % de la charge sur une partition. Clés hiérarchiques ou synthétiques distribuent.
</details>

### Q12
Compte de stockage : exigences **(1)** survivre à la perte d'une zone, **(2)** survivre à la perte de la région, **(3)** lecture de la région secondaire **même sans failover**, **(4)** coût aussi bas que possible. Quelle option ?

- A. LRS
- B. GRS
- C. RA-GZRS
- D. ZRS

<details><summary>Réponse</summary>

**C.** *Réponse complète :* RA-GZRS — mais si (1) n'était pas exigé, RA-GRS serait moins cher. (1)+(2)+(3) => RA-GZRS. L'exigence (4) ne contredit pas : on choisit le moins cher qui **satisfait toutes** les autres.
</details>

### Q13
Des fichiers très volumineux (HPC, Oracle) exigent **NFS** à **très haute performance et faible latence**, avec choix du niveau de service. Quel service ?

- A. Azure Files Standard
- B. Blob Hot
- C. **Azure NetApp Files**
- D. Table Storage

<details><summary>Réponse</summary>

**C.** NetApp Files (niveaux Standard/Premium/Ultra) pour HPC/SAP/Oracle.
</details>

### Q14
Des événements de capteurs (1,5 M/s) doivent être stockés pour l'analyse **sans code**, tout en alimentant des alertes temps réel. Quelle architecture ?

- A. Service Bus avec une écriture vers Azure SQL
- B. Event Hubs avec Capture et Stream Analytics
- C. Storage Queue avec une fonction par message
- D. Event Grid avec un abonnement par capteur

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Event Hubs avec Capture vers ADLS Gen2 (cold path) + Stream Analytics (hot path). Event Hubs gère le débit ; Capture archive sans code ; Stream Analytics pour le temps réel.
</details>

---

## C. Continuité et calculs

### Q15
Calculez le SLA composite : Front Door (99,99 %) -> App Service (99,95 %) -> Azure SQL (99,99 %), en série.

- A. 99,99 %
- B. 99,95 %
- C. **~99,93 %**
- D. 99,90 %

<details><summary>Réponse</summary>

**C.** `0,9999 x 0,9995 x 0,9999 = 0,99930...` => 99,93 %.
</details>

### Q16
Deux régions actives, chacune avec un SLA applicatif de 99,9 %. Sans compter le routage, quel est le SLA combiné ?

- A. 99,9 %
- B. 99,99 %
- C. 99,9999 %
- D. 99,8001 %

<details><summary>Réponse</summary>

**C.** `1 - (0,001 x 0,001) = 1 - 0,000001 = 99,9999 %`. En pratique, le routeur global en série (ex. 99,99 %) devient le **plafond**.
</details>

### Q17
Même architecture que Q16 avec **Traffic Manager (99,99 %)** en série devant les deux régions. SLA global approximatif ?

- A. 99,9999 %
- B. **~99,99 %**
- C. 99,9 %
- D. 99,5 %

<details><summary>Réponse</summary>

**B.** `0,9999 x 0,999999 ~ 0,999899`, soit ~99,99 %. Le composant commun limite l'ensemble.
</details>

### Q18
Un SLA de **99,95 %** correspond à quelle indisponibilité maximale **par mois** (30 jours) ?

- A. 4,3 minutes
- B. **~21,6 minutes**
- C. 43,2 minutes
- D. 2,16 heures

<details><summary>Réponse</summary>

**B.** `0,0005 x 43 200 min = 21,6 min`.
</details>

### Q19
Exigences DR : **RTO 1 h**, **RPO 5 min**, VM IaaS legacy, régions Azure différentes, **tests de reprise sans impact**. Solution ?

- A. Azure Backup
- B. Azure Site Recovery
- C. Des snapshots manuels
- D. Azure Import/Export

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Azure Site Recovery avec plan de reprise et tests de failover. Réplication continue (RPO ~ minute) et tests de failover isolés. Backup n'atteint pas ce RPO/RTO.
</details>

### Q20
Une équipe sauvegarde ses VM dans un coffre du **même abonnement** que la production. Un attaquant obtient les droits Owner de l'abonnement et supprime coffre et VM. Quelle conception aurait limité l'impact ? *(choisir 2)*

- A. **Coffre immuable + soft delete + MUA (Resource Guard)** dans un **abonnement distinct** géré par une autre équipe
- B. Stocker les sauvegardes en LRS
- C. Garder le même abonnement pour simplicité
- D. **Cross-Region Restore** avec GRS pour la résilience régionale

<details><summary>Réponse</summary>

**A et D.** Le coffre immuable avec MUA protège contre la suppression malveillante (séparation de responsabilités + immuabilité) ; le Cross-Region Restore ajoute la résilience régionale. Le LRS réduit la protection, et l'abonnement unique est la cause du problème.
</details>

### Q21
Une application dans un seul datacenter Azure (availability set) doit survivre à la **perte du datacenter**. Quelle modification **minimale** ?

- A. Ajouter des VM dans l'availability set
- B. Répartir les VM sur plusieurs zones
- C. Passer les disques en LRS Premium
- D. Ajouter un NSG devant les VM

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Répartir les VM sur des zones de disponibilité (zone-redundant) + services zone-redundant. Un availability set est limité à un datacenter. Les zones protègent d'une panne de datacenter.
</details>

### Q22
Quelle stratégie DR minimise le **coût** pour une application dont l'indisponibilité acceptable est de **24 h** et la perte de données de **12 h** ?

- A. Un actif-actif sur deux régions
- B. Un warm standby à capacité réduite
- C. Une restauration dans une autre région
- D. Un pilot light avec replicas de base

<details><summary>Réponse</summary>

**C.** *Réponse complète :* Sauvegarde/restauration vers une autre région (GRS + cross-region restore). RTO/RPO larges : le plus économique suffit.
</details>

---

## D. Réseau

### Q23
Exigences : accès privé à un compte de stockage **depuis un réseau on-prem via ExpressRoute**, **aucun accès public**, résolution DNS correcte. Que faut-il ? *(choisir 3)*

- A. **Private Endpoint** `blob`
- B. Zone **Private DNS** `privatelink.blob.core.windows.net` liée au VNet
- C. **DNS Private Resolver** (ou forwarders) pour résoudre cette zone depuis le on-prem
- D. Service Endpoint sur le sous-réseau
- E. Ouvrir le pare-feu du stockage à 0.0.0.0/0

<details><summary>Réponse</summary>

**A, B, C.** Le Private Endpoint donne l'IP privée ; la zone DNS privée résout le nom ; le Private Resolver permet au on-prem de résoudre la zone Azure. Les service endpoints ne sont pas accessibles depuis le on-prem.
</details>

### Q24
Un hub-spoke : le trafic spoke-à-spoke et vers Internet doit être **inspecté** par Azure Firewall dans le hub. Que configurer ? *(choisir 2)*

- A. **UDR** `0.0.0.0/0` -> IP privée du pare-feu sur les sous-réseaux des spokes (et routes spoke-à-spoke)
- B. **Peering** avec `allow forwarded traffic` activé
- C. Un NSG autorisant tout
- D. Service Endpoints

<details><summary>Réponse</summary>

**A et B.** Les UDR dirigent le trafic ; le peering doit autoriser le trafic transféré. Le peering seul n'est pas transitif.
</details>

### Q25
Une organisation a 200 sites, SD-WAN, VPN et ExpressRoute, et souhaite un **transit automatique** minimisant l'administration. Que choisir ?

- A. Hub-spoke manuel avec peerings
- B. **Azure Virtual WAN**
- C. Un VPN par site vers un seul VNet
- D. Traffic Manager

<details><summary>Réponse</summary>

**B.** Hub managé à grande échelle.
</details>

### Q26
Une application HTTPS régionale nécessite **routage par chemin (/api, /web)**, **terminaison TLS** et **WAF**. Quel service ?

- A. Azure Load Balancer
- B. Traffic Manager
- C. Application Gateway
- D. NAT Gateway

<details><summary>Réponse</summary>

**C.** L7 régional avec WAF. Pour du global : Front Door.
</details>

### Q27
Des VM sortent massivement vers Internet et subissent des erreurs de **SNAT port exhaustion**. Solution ?

- A. Ajouter un NSG sur le sous-réseau
- B. Associer une NAT Gateway au sous-réseau
- C. Réduire la taille des VM concernées
- D. Activer Azure Bastion sur le VNet

<details><summary>Réponse</summary>

**B.** *Réponse complète :* NAT Gateway associée au sous-réseau (IP publiques dédiées). NAT Gateway fournit un SNAT évolutif et prévisible.
</details>

### Q28
Vous exposez **votre propre service** (derrière un Standard Load Balancer) à des **clients dans d'autres tenants/VNets**, en privé, sans peering. Quelle fonction ?

- A. Global VNet peering
- B. Private Link Service
- C. VPN point-à-site
- D. Service endpoint

<details><summary>Réponse</summary>

**B.** Private Link Service expose un service à d'autres consommateurs via Private Endpoint.
</details>

---

## E. Calcul, applications et migration

### Q29
Microservices HTTP, **scale-to-zero**, équipe sans compétences Kubernetes, besoin de **Dapr**. Quel service ?

- A. Azure Kubernetes Service
- B. VM Scale Sets
- C. Azure Container Apps
- D. Azure Batch

<details><summary>Réponse</summary>

**C.** Container Apps intègre KEDA et Dapr sans gérer K8s.
</details>

### Q30
Une fonction doit s'exécuter **toute l'année avec zéro cold start**, accéder à des ressources **dans un VNet** et gérer des traitements longs. Quel plan ?

- A. Le plan Consumption
- B. Le plan Premium
- C. Logic Apps Consumption
- D. Container Instances

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Premium (ou Dedicated avec Always On). Instances pré-chauffées, intégration VNet, durées longues.
</details>

### Q31
Messages de commandes : **ordre par client (FIFO)**, **transactions**, **dead-letter**, plusieurs applications abonnées avec **filtres** différents. Quel service ?

- A. Storage Queue
- B. Event Grid Topics
- C. Service Bus Topics
- D. Event Hubs

<details><summary>Réponse</summary>

**C.** Topics/abonnements avec filtres + sessions FIFO + DLQ + transactions.
</details>

### Q32
Pour migrer 800 serveurs, vous devez d'abord obtenir **dimensionnement, readiness et estimation de coût** avec **dépendances applicatives**. Quelle approche ?

- A. Migrer tout en rehost, puis ajuster les tailles
- B. Évaluer avec Azure Migrate, puis migrer par vagues
- C. Recenser dans un tableur, puis estimer à la main
- D. Envoyer une Data Box, puis recréer les serveurs

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Azure Migrate (appliance de découverte + analyse de dépendances + évaluation) puis vagues. Découverte + dépendances + évaluation sont le point de départ.
</details>

### Q33
Charge de calcul **stable pendant 3 ans** mais dont la **taille des VM et les régions pourraient changer**. Quelle option de coût ?

- A. Spot
- B. Réservation 3 ans sur une taille précise
- C. **Savings Plan for compute** (3 ans)
- D. Pay-as-you-go

<details><summary>Réponse</summary>

**C.** Flexibilité (taille/région/service) pour un engagement de dépense ; la réservation serait plus rigide.
</details>

### Q34 *(étude de cas)*
**Contexte** : une chaîne de magasins veut moderniser son site e-commerce (.NET, SQL Server). Exigences : SLA 99,95 %, **aucun accès public** à la base, **WAF**, mondialisation (Europe + Amérique du Nord), **moins d'exploitation**, sauvegardes 35 jours.

Quelle architecture est la plus appropriée ?

- A. VM IIS + SQL Server sur VM dans une région
- B. **Front Door (WAF) -> App Service (zone-redundant, 2 régions) -> Azure SQL Database (zone-redundant + Auto-failover group) via Private Endpoint ; Redis pour le cache ; sauvegardes PITR 35 j ; Application Insights**
- C. AKS + Cosmos DB
- D. Container Instances + Table Storage

<details><summary>Réponse</summary>

**B.** PaaS partout (moins d'exploitation), WAF global, HA par zones, DR par FG, accès privé via Private Endpoint, PITR jusqu'à 35 j. AKS/Cosmos (C) changerait la technologie sans besoin ; IaaS (A) augmente l'exploitation.
</details>

---

## Correction globale

| Score (/34) | Niveau |
|-------------|--------|
| 31-34 | Excellent : prêt pour AZ-305 |
| 25-30 | Bon : revoir la section de l'approfondissement correspondant aux erreurs |
| < 25 | Reprendre approfondissement.md et les tableaux de décision du cours |

**Méthode** : pour chaque erreur, écrivez la **phrase de l'énoncé qui désignait la bonne réponse** (ex. "même depuis le on-prem" => Private Endpoint, pas Service Endpoint). C'est le meilleur entraînement au style de l'examen.
