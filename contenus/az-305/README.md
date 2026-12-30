# Cours - AZ-305 : Designing Microsoft Azure Infrastructure Solutions

> Parcours : ce cours -> [questions.md](questions.md) -> [approfondissement.md](approfondissement.md) -> [questions-avancees.md](questions-avancees.md).
> Terraform sur Azure : [../terraform/README.md](../terraform/README.md), lab 5.

## Table des matières

1. [Présentation de l'examen](#1-présentation-de-lexamen)
2. [Domaine 1 - Identité, gouvernance et supervision](#2-domaine-1---identité-gouvernance-et-supervision-25-30-)
3. [Domaine 2 - Stockage de données](#3-domaine-2---stockage-de-données-20-25-)
4. [Domaine 3 - Continuité d'activité](#4-domaine-3---continuité-dactivité-15-20-)
5. [Domaine 4 - Infrastructure](#5-domaine-4---infrastructure-30-35-)
6. [Well-Architected Framework et coût](#6-well-architected-framework-et-optimisation-des-coûts)
7. [Tableaux de décision](#7-tableaux-de-décision-aide-mémoire)
8. [Conseils pour l'examen](#8-conseils-pour-lexamen)

---

## 1. Présentation de l'examen

AZ-305 est l'examen de **conception** (architecte), pas d'administration. On ne vous demande pas "quelle commande ?" mais **"quelle solution répond à ces exigences ?"**.

- Questions à choix, **études de cas** (plusieurs questions sur un même scénario, sans retour en arrière entre sections), glisser-déposer, ordonnancement, "oui/non".
- Les exigences contiennent des **contraintes** : coût minimal, effort d'administration minimal, haute disponibilité, conformité, latence, hybride.
- Règle d'or : **choisir le service managé (PaaS) le plus simple qui satisfait toutes les exigences**.

Pour obtenir la certification **Azure Solutions Architect Expert**, il faut AZ-305 **et** la certification Azure Administrator Associate (AZ-104).

---

## 2. Domaine 1 - Identité, gouvernance et supervision (25-30 %)

### 2.1 Microsoft Entra ID (ex-Azure AD)

Service d'identité cloud : authentification (SSO, MFA, sans mot de passe), autorisation d'applications, gestion des identités externes.

| Fonction | Usage |
|----------|-------|
| **Tenant** | Instance d'Entra ID d'une organisation (frontière d'identité) |
| **Entra ID B2B** | Inviter des **partenaires/invités** avec leur propre identité à accéder à vos ressources |
| **Entra External ID (ex-Azure AD B2C)** | Identités **clients** (consommateurs) : inscription, connexion sociale, flux personnalisés |
| **Conditional Access** | Politiques "si... alors..." : exiger MFA, appareil conforme, bloquer par pays/risque/application |
| **MFA** | Second facteur, activé via Conditional Access ou Security Defaults |
| **Identity Protection** | Détection des **risques** (utilisateur, connexion), réponse automatique |
| **PIM (Privileged Identity Management)** | Accès **juste-à-temps** et **éligible** aux rôles privilégiés, approbation, journalisation, expiration |
| **Access reviews** | Revue périodique des accès (groupes, applications, rôles) |
| **Entitlement management** | Catalogues et packages d'accès, cycle de vie des accès |
| **Application Proxy / Private Access** | Publier des applications web internes sans VPN |
| **Domain Services (Entra DS)** | Domaine managé (LDAP, Kerberos, GPO) pour applications legacy sans contrôleurs de domaine |

> Licences : Conditional Access, PIM et Identity Protection nécessitent **Entra ID P1/P2** (P2 pour PIM et Identity Protection).

### 2.2 Identité hybride

| Option | Fonctionnement | À choisir quand |
|--------|----------------|-----------------|
| **Password Hash Sync (PHS)** | Hash du hash du mot de passe synchronisé vers le cloud | **Simple, recommandé par défaut**, haute disponibilité (pas de dépendance on-prem), détection de fuite |
| **Pass-through Authentication (PTA)** | Validation du mot de passe **en temps réel** par des agents on-prem | Politique interdisant de stocker les hash dans le cloud, mais sans fédération |
| **Fédération (AD FS)** | Redirection vers l'AD FS on-prem | **Cartes à puce**, MFA tiers existant, exigences spécifiques. Plus complexe |
| **Seamless SSO** | Connexion automatique depuis les appareils du domaine | Complément de PHS/PTA |

Outils de synchronisation : **Entra Connect Sync** (complet) et **Entra Cloud Sync** (léger, agent, **multi-forêts déconnectées**, haute disponibilité).

### 2.3 Autorisation : Azure RBAC vs rôles Entra

| | Azure RBAC | Rôles Entra ID |
|---|------------|----------------|
| **Contrôle** | Ressources Azure (VM, stockage...) | Ressources d'identité/tenant (utilisateurs, applications, licences) |
| **Portée** | Management group > abonnement > groupe de ressources > ressource | Tenant, unité administrative |
| **Exemples** | Owner, Contributor, Reader, User Access Administrator | Global Administrator, User Administrator |
| **Héritage** | Oui, descendant | Selon la portée |

- **Moindre privilège**, à la portée la plus basse, accordé à des **groupes**.
- **Deny assignments** (via Blueprints/Managed Apps) : rares.
- **PIM** pour les rôles Azure aussi (accès éligible).

### 2.4 Identités des applications

| Type | Description | Quand l'utiliser |
|------|-------------|------------------|
| **Managed identity system-assigned** | Liée au cycle de vie d'**une** ressource | Une ressource, un accès |
| **Managed identity user-assigned** | Ressource indépendante, **partageable** entre plusieurs ressources | Plusieurs ressources avec les mêmes droits, pré-provisionnement |
| **Service principal** | Identité d'application avec secret/certificat | Quand les managed identities ne sont pas possibles (hors Azure) ; préférer **federated credentials** (OIDC) pour CI/CD |

**Toujours préférer une managed identity** : aucun secret à gérer. Elle s'authentifie auprès de Key Vault, Storage, SQL, etc.

### 2.5 Azure Key Vault

| Option | Description |
|--------|-------------|
| **Vault Standard** | Clés protégées par logiciel, secrets, certificats |
| **Vault Premium** | Clés protégées par **HSM** (multi-tenant) |
| **Managed HSM** | **HSM dédié, mono-locataire**, FIPS 140-3 Level 3, contrôle total du domaine de sécurité |
| **Permissions** | Préférer **RBAC** aux access policies (modèle historique) |
| **Protection** | **Soft delete** (actif par défaut) et **purge protection** (anti-suppression définitive) |
| **Réseau** | Private Endpoint / pare-feu |
| **Rotation** | Rotation automatique des clés, expiration des secrets, événements via Event Grid |

Chiffrement : **clés gérées par Microsoft** (défaut) vs **clés gérées par le client (CMK)** dans Key Vault vs **BYOK/HYOK**. Chiffrement hôte (*encryption at host*) pour les VM, Azure Disk Encryption (BitLocker/dm-crypt).

### 2.6 Gouvernance

```
Tenant Root Management Group
 |-- MG: Platform
 |     |-- MG: Identity     (abonnement identite)
 |     |-- MG: Connectivity (hub reseau)
 |     |-- MG: Management   (supervision)
 |-- MG: Landing Zones
 |     |-- MG: Corp         (workloads internes, connectes)
 |     |-- MG: Online       (workloads exposes Internet)
 |-- MG: Sandbox
 |-- MG: Decommissioned
```

C'est l'architecture **Azure Landing Zone** du Cloud Adoption Framework (CAF).

| Outil | Rôle |
|-------|------|
| **Management groups** | Hiérarchie au-dessus des abonnements ; politiques et RBAC héritées (jusqu'à 6 niveaux) |
| **Abonnements** | Frontière de facturation, de quotas et d'administration |
| **Azure Policy** | **Règles** et conformité : effets `Deny`, `Audit`, `Append`, `Modify`, `DeployIfNotExists`, `AuditIfNotExists`, `Disabled` |
| **Initiatives** | Regroupement de politiques (ex. ISO 27001, benchmark sécurité) |
| **Remediation tasks** | Corriger les ressources existantes non conformes (Modify/DeployIfNotExists) |
| **Resource locks** | `CanNotDelete` / `ReadOnly` contre les suppressions/modifications accidentelles |
| **Tags** | Métadonnées : coût, propriétaire, environnement (imposables via Policy) |
| **Blueprints** | **Déprécié** : préférer Template Specs + Deployment Stacks + Policy + IaC |
| **Azure Resource Graph** | Requêtes (KQL) à grande échelle sur l'inventaire des ressources |
| **Microsoft Defender for Cloud** | Posture de sécurité (CSPM), recommandations, protection des workloads (CWPP), conformité réglementaire |
| **Cost Management + Budgets** | Analyse des coûts, budgets, alertes, export |

**Policy vs RBAC** : RBAC dit **qui** peut faire quoi ; Policy dit **ce qui est autorisé** (ex. régions autorisées, SKU interdits, tags obligatoires), quelle que soit la personne.

### 2.7 Supervision

```
 Sources (VM, App, PaaS, AKS, reseau, Entra ID, abonnement)
         | diagnostic settings / agents (Azure Monitor Agent) / SDK
         v
 +----------------------+----------------------+
 | Metrics (temps reel, | Logs (Log Analytics  |
 | 93 j, faible latence)| workspace, KQL)      |
 +----------------------+----------------------+
         |                         |
   Alertes (metrique, log,  Workbooks, dashboards, Sentinel,
   activity log) -> Action groups -> email/SMS/webhook/Logic App/Function
```

| Service | Usage |
|---------|-------|
| **Azure Monitor** | Plateforme commune : métriques, logs, alertes, autoscale |
| **Log Analytics workspace** | Stockage de logs + requêtes **KQL** |
| **Application Insights** | **APM** applicatif : requêtes, dépendances, exceptions, cartes d'application, tests de disponibilité |
| **VM Insights / Container Insights** | Performance et dépendances des VM / AKS |
| **Azure Monitor Agent (AMA)** + **Data Collection Rules** | Collecte moderne (remplace Log Analytics agent/MMA) |
| **Diagnostic settings** | Envoi des logs de ressources vers Log Analytics, Storage (archive), Event Hubs (SIEM tiers) |
| **Activity Log** | Opérations du plan de contrôle de l'abonnement (qui a fait quoi) |
| **Network Watcher** | Diagnostic réseau : IP flow verify, next hop, NSG flow logs, connection monitor |
| **Microsoft Sentinel** | **SIEM/SOAR** cloud, construit sur Log Analytics |
| **Service Health / Resource Health** | Incidents Azure affectant vos ressources |
| **Alertes** | Métrique, log (KQL), activity log, smart détection ; **Action groups** réutilisables |

**Conception des workspaces Log Analytics** :
- **Un workspace centralisé** : simplicité, corrélation, coût (commitment tiers).
- **Plusieurs workspaces** : exigences de **résidence des données**, séparation de droits stricte, filiales indépendantes, facturation séparée.
- Contrôle d'accès : RBAC au niveau workspace, ressource ou table.
- Rétention : 30 j par défaut (interactive), extensible jusqu'à 12 ans (archive) ; niveaux **Basic/Auxiliary logs** pour réduire le coût.

---

## 3. Domaine 2 - Stockage de données (20-25 %)

### 3.1 Azure Storage

Types de comptes : **Standard general-purpose v2** (par défaut), **Premium** (block blobs, file shares, page blobs).

| Service | Usage |
|---------|-------|
| **Blob** (Block/Append/Page) | Stockage objet : fichiers, médias, backups, data lake |
| **Files** | Partages **SMB/NFS** managés, lift-and-shift de serveurs de fichiers |
| **Queue** | File de messages simple (jusqu'à 64 Ko par message) |
| **Table** | NoSQL clé-valeur simple (ou Cosmos DB Table) |
| **Disks** | Disques de VM (voir ci-dessous) |
| **ADLS Gen2** | Blob + **espace de noms hiérarchique** : data lake analytique |

**Niveaux d'accès (Blob)** : Hot, Cool (30 j min), Cold (90 j min), Archive (180 j min, **hors ligne**, réactivation en heures). Gestion automatique avec les **lifecycle management policies**.

**Redondance** :

| Option | Copies | Protège contre | Lecture secondaire |
|--------|--------|----------------|--------------------|
| **LRS** | 3 dans un datacenter | Panne de disque/rack | - |
| **ZRS** | 3 dans 3 zones de disponibilité | Panne d'une **zone** | - |
| **GRS** | LRS + 3 dans la région jumelée | Panne **régionale** | Non (RA-GRS : oui) |
| **GZRS** | ZRS + LRS dans la région jumelée | Panne de zone **et** de région | Non (RA-GZRS : oui) |

> Le failover vers la région secondaire peut entraîner une perte de données (réplication **asynchrone**, RPO ~15 min, non garanti par SLA).

**Fonctions de protection des données (Blob)** : soft delete, versioning, **change feed**, **point-in-time restore**, **immutable storage** (WORM : time-based retention / legal hold) pour la conformité (SEC 17a-4), **object réplication**, **SFTP**.

**Sécurité** : chiffrement au repos (SSE, clés Microsoft ou CMK), TLS en transit, **Entra ID RBAC** (à préférer aux clés de compte), **SAS** (accès délégué limité, préférer *user délégation SAS*), pare-feu, **Private Endpoint**, désactivation de l'accès anonyme.

### 3.2 Options de fichiers

| Besoin | Service |
|--------|---------|
| Partage SMB standard, lift-and-shift | **Azure Files** (Standard ou Premium) |
| Synchroniser un serveur de fichiers on-prem avec cache local | **Azure File Sync** |
| Performance extrême, faible latence, NFS/SMB, SAP HANA, HPC, Oracle | **Azure NetApp Files** |
| Calcul haute performance, fichiers massifs | Azure Managed Lustre |
| Profils utilisateur AVD (FSLogix) | Azure Files Premium ou NetApp Files |

### 3.3 Disques managés

| Type | Usage |
|------|-------|
| **Standard HDD** | Sauvegardes, accès rare |
| **Standard SSD** | Serveurs web, dev/test |
| **Premium SSD** | Production, bases de données |
| **Premium SSD v2** | Performances (IOPS/débit) ajustables indépendamment de la capacité |
| **Ultra Disk** | Latence sous la milliseconde, charges les plus exigeantes |

Haute disponibilité : disques **ZRS** pour les VM multi-zones.

### 3.4 Bases de données relationnelles

| Option | Modèle | Choisir quand |
|--------|--------|---------------|
| **Azure SQL Database** | PaaS, base unique / pool élastique | Nouvelles applications, effort d'admin minimal |
| **Azure SQL Managed Instance** | PaaS, compatibilité **quasi totale** SQL Server | **Migration avec changements minimaux** : SQL Agent, requêtes inter-bases, CLR, Service Broker, liens |
| **SQL Server sur VM (IaaS)** | Contrôle total de l'OS | Accès OS nécessaire, version/fonctions non supportées (SSRS, SSIS en natif...) |
| **Azure Database for PostgreSQL / MySQL (Flexible Server)** | PaaS open source | Applications PostgreSQL/MySQL |

**Azure SQL Database - options de conception** :

| Option | Détail |
|--------|--------|
| **Modèles d'achat** | **vCore** (flexible, Hybrid Benefit, réservations) ou DTU (bundle simple) |
| **Niveaux** | General Purpose, **Business Critical** (replicas locaux, faible latence, lecture secondaire), **Hyperscale** (jusqu'à ~100 To, scale rapide, replicas nommés) |
| **Serverless** | Autoscaling et **pause automatique** : charges **intermittentes/imprévisibles** |
| **Pool élastique** | Partage de ressources entre **plusieurs bases** à pics décalés (SaaS multi-tenant) |
| **Haute disponibilité** | Redondance de zone, SLA jusqu'à 99,995 % |
| **Reprise après sinistre** | **Active geo-replication** (par base) ou **Auto-failover groups** (groupe de bases, endpoint stable) |
| **Sauvegardes** | Automatiques, PITR 1-35 j, LTR jusqu'à 10 ans |
| **Sécurité** | Entra auth, TDE (par défaut), **Always Encrypted**, masquage dynamique, Row-level security, Defender for SQL, Private Endpoint |

### 3.5 Bases NoSQL : Azure Cosmos DB

Base **multi-modèle distribuée globalement**, latence < 10 ms en lecture/écriture à 99 %, SLA 99,999 % (multi-région).

| APIs | NoSQL (natif), MongoDB, Cassandra, Gremlin (graphe), Table, PostgreSQL |
|------|---|

**Les 5 niveaux de cohérence** (du plus fort au plus faible) :

| Niveau | Garantie | Latence/Disponibilité |
|--------|----------|-----------------------|
| **Strong** | Lecture du dernier écrit (linéaire) | Latence la plus haute |
| **Bounded staleness** | Retard borné (K versions ou T secondes) | |
| **Session** (**défaut**) | Cohérence pour un client/session ("lis ce que tu as écrit") | **Le meilleur compromis** |
| **Consistent prefix** | Ordre garanti, pas de trou | |
| **Eventual** | Aucune garantie d'ordre | Latence la plus basse |

Capacité : **provisionnée** (RU/s, autoscale) ou **serverless**. **Multi-region writes** pour écritures locales partout. **Partition key** bien choisie (forte cardinalité, répartition uniforme) = clé de la performance.

### 3.6 Choisir le bon stockage de données

| Données / Besoin | Service |
|------------------|---------|
| Relationnel, transactionnel, nouvelle app | Azure SQL Database |
| Migration SQL Server avec peu de changements | SQL Managed Instance |
| Documents JSON, global, faible latence | Cosmos DB (API NoSQL) |
| Clé-valeur simple et bon marché | Table Storage |
| Cache, sessions, faible latence | Azure Cache for Redis |
| Fichiers/images/vidéos/backups | Blob Storage |
| Lac de données pour analytique | ADLS Gen2 |
| Entrepôt de données, analytique massive SQL | Synapse Analytics / Microsoft Fabric |
| Séries temporelles IoT/télémétrie | Azure Data Explorer |
| Recherche plein texte | Azure AI Search |
| Graphe | Cosmos DB (Gremlin) |

### 3.7 Intégration de données et analytique

| Service | Rôle |
|---------|------|
| **Azure Data Factory** | Orchestration ETL/ELT (pipelines, copy, data flows), runtime d'intégration auto-hébergé pour le on-prem |
| **Synapse Analytics / Microsoft Fabric** | Plateforme analytique unifiée (SQL, Spark, pipelines) |
| **Azure Databricks** | Spark / ML / lakehouse |
| **Event Hubs** | **Ingestion** de flux d'événements à très grande échelle (millions/s), compatible Kafka |
| **Stream Analytics** | Requêtes SQL en temps réel sur des flux |
| **Azure Purview / Microsoft Purview** | Catalogue, classification, gouvernance des données |

### 3.8 Migration de données

| Volume / Contexte | Solution |
|-------------------|----------|
| Quelques Go à To, bande passante correcte | **AzCopy**, Azure Storage Explorer, Data Factory |
| **Dizaines à centaines de To**, réseau lent | **Azure Data Box** (disque 80 To, Heavy 1 Po) |
| Bases de données | **Azure Database Migration Service**, Azure Migrate (assessment) |
| Synchronisation continue de fichiers | Azure File Sync |
| Serveurs complets | Azure Migrate (VM), Azure Site Recovery |

---

## 4. Domaine 3 - Continuité d'activité (15-20 %)

### 4.1 Concepts

| Terme | Signification |
|-------|---------------|
| **RTO** | Durée maximale acceptable de l'interruption |
| **RPO** | Quantité maximale de données perdue acceptable (dans le temps) |
| **SLA** | Engagement de disponibilité de Microsoft pour un service |
| **HA** | Résiste aux pannes **locales** (zone, serveur) |
| **DR** | Reprise après sinistre **régional** |

### 4.2 SLA composites

- **Composants en série** (tous nécessaires) : on **multiplie**.
  Exemple : App Service 99,95 % x SQL 99,99 % = 0,9995 x 0,9999 = **99,94 %**.
- **Composants en parallèle** (redondants) : `1 - (1 - A) x (1 - B)`.
  Exemple : deux régions à 99,95 % -> 1 - 0,0005 x 0,0005 = **99,999975 %** (avant prise en compte du routeur global).
- Ajouter un composant en série **diminue** la disponibilité ; ajouter de la redondance l'**augmente**.
- Un **service de bascule** (Traffic Manager/Front Door) fait aussi partie du calcul.

### 4.3 Disponibilité des VM

| Option | Protège contre | SLA VM |
|--------|----------------|--------|
| **VM unique** (Premium SSD/Ultra) | Aucune panne au-delà de l'hôte (SLA 99,9 %) | 99,9 % |
| **Availability Set** | Pannes de rack/maintenance (domaines de panne et de mise à jour) dans **un datacenter** | 99,95 % |
| **Availability Zones** | Panne d'un **datacenter entier** (zone) dans la région | **99,99 %** |
| **VM Scale Sets (VMSS)** | Autoscaling + répartition sur zones/domaines | 99,95 % - 99,99 % |
| **Régions jumelées / multi-région** | Panne **régionale** | Selon l'architecture |

Modes de déploiement : **zonal** (VM épinglée à une zone) vs **zone-redundant** (service qui répartit automatiquement). Beaucoup de services PaaS offrent la **redondance de zone** (App Service, SQL, Storage ZRS, AKS, Load Balancer Standard, Application Gateway v2...).

### 4.4 Sauvegarde : Azure Backup

| Élément | Détail |
|---------|--------|
| **Recovery Services vault** | VM Azure, SQL/SAP HANA dans des VM, Azure Files, serveurs on-prem (MARS, MABS, DPM) |
| **Backup vault** | Blobs, disques, PostgreSQL, AKS |
| **Stockage du coffre** | LRS / ZRS / **GRS** (par défaut) + **Cross-Region Restore** |
| **Politiques** | Fréquence, rétention (jours, semaines, mois, années) |
| **Sécurité anti-ransomware** | **Soft delete**, **immutable vault**, **Multi-User Authorization (Resource Guard)**, chiffrement CMK |
| **Instantanés** | Restauration instantanée de VM (rétention 1-5 j) |

Blob Storage a ses propres protections (versioning, PITR, soft delete). Azure SQL a ses sauvegardes automatiques.

### 4.5 Reprise après sinistre

| Charge | Solution DR |
|--------|-------------|
| **VM Azure -> autre région** | **Azure Site Recovery (ASR)** : réplication continue, RPO de l'ordre de secondes/minutes, plans de reprise, tests sans impact |
| **VM on-prem (VMware/Hyper-V/physique) -> Azure** | ASR |
| **Azure SQL Database** | Auto-failover groups / géo-réplication |
| **SQL Managed Instance** | Auto-failover groups |
| **SQL sur VM** | Always On (dispo + DR), log shipping |
| **Cosmos DB** | Multi-région, failover automatique |
| **Storage** | GRS/GZRS, failover de compte |
| **App Service** | Déploiement dans 2 régions + Front Door / Traffic Manager |
| **Clé des architectures** | **Actif-actif** (RTO ~0, coût élevé) / **Actif-passif chaud** / **Pilot light** / **Sauvegarde-restauration** (cheap, lent) |

### 4.6 Répartition de charge et bascule

| Service | Couche | Portée | Usage |
|---------|--------|--------|-------|
| **Azure Load Balancer** | L4 (TCP/UDP) | Régional (ou **global** : cross-region) | Trafic non HTTP, haute performance |
| **Application Gateway** | **L7** HTTP(S) | Régional | Routage URL/host, TLS, **WAF**, affinité de session |
| **Azure Front Door** | **L7** HTTP(S) | **Global** | Accélération, WAF, cache, bascule multi-régions, anycast |
| **Traffic Manager** | **DNS** | Global | Routage DNS (priorité, pondéré, performance, géographique, multivaleur) pour **tout protocole** |

Arbre de décision rapide :
```
HTTP(S) ?
 |- Oui -> Global ? -> Front Door     | Regional ? -> Application Gateway
 |- Non  -> Global ? -> Traffic Manager (DNS) ou LB cross-region
            Regional ? -> Load Balancer
```

---

## 5. Domaine 4 - Infrastructure (30-35 %)

### 5.1 Choisir le calcul

| Service | Type | Choisir quand |
|---------|------|---------------|
| **Virtual Machines** | IaaS | Contrôle total, logiciel legacy, lift-and-shift |
| **VM Scale Sets** | IaaS | Flotte de VM identiques avec autoscaling |
| **App Service** | PaaS | **Applications web/API** : déploiement simple, slots, autoscale |
| **Azure Functions** | FaaS | Code **événementiel** court, facturation à l'exécution (Consumption), **Premium** : pas de cold start + VNet, **Dedicated** |
| **Container Apps** | Conteneurs serverless | Microservices, **sans gérer Kubernetes**, **scale to zero**, KEDA, Dapr |
| **AKS** | Kubernetes managé | Besoin complet de Kubernetes, écosystème, contrôle fin |
| **Container Instances (ACI)** | Conteneurs à la demande | Tâches courtes, burst, tests simples |
| **Azure Batch** | Calcul par lots | HPC, rendu, simulations |
| **Azure Virtual Desktop** | VDI | Postes de travail/applications distants (multi-session) |
| **Azure VMware Solution** | VMware natif | Migration VMware sans changement |
| **Logic Apps** | Workflows low-code | Intégration SaaS/B2B, connecteurs |

Règle : **PaaS/serverless d'abord** (moins d'exploitation) ; descendre vers IaaS seulement si une contrainte l'impose.

**App Service** : plans (Free -> Premium v3/Isolated v2), **deployment slots** (staging, swap sans interruption), autoscale, VNet integration, Private Endpoint, **ASE** (Environnement dédié isolé).

**AKS** : node pools (système / utilisateur), autoscaler, Entra ID + RBAC, **Azure CNI** (IP de VNet pour les pods) vs **kubenet**, CNI Overlay, ingress (App Gateway for Containers / NGINX), Workload Identity, Azure Policy pour K8s, ACR pour les images.

### 5.2 Réseau Azure

**Conception d'adressage** : plages RFC 1918 **sans chevauchement** entre VNets et avec le on-prem.

**Topologie hub-and-spoke** :

```
                       On-premise
                    (VPN / ExpressRoute)
                           |
                  +----------------+
                  |   Hub VNet     |  Azure Firewall, VPN/ER Gateway, Bastion, DNS
                  +----------------+
                   /       |        \     peering
           +-------+   +-------+   +-------+
           |Spoke 1|   |Spoke 2|   |Spoke 3|    (workloads isoles)
           +-------+   +-------+   +-------+
   Trafic spoke-a-spoke et Internet force via Azure Firewall grace aux UDR (routes personnalisees)
```

**Azure Virtual WAN** : hub managé Microsoft, **connectivité à grande échelle** (nombreux sites/branches, SD-WAN, VPN, ExpressRoute, transit automatique). Choisir quand il y a **beaucoup de branches** et que l'on veut moins d'administration.

**Connectivité hybride** :

| Option | Description | Choisir quand |
|--------|-------------|---------------|
| **VPN Gateway site-à-site** | Tunnel IPsec sur Internet | Rapide, peu coûteux, débit modéré (jusqu'à ~10 Gb/s) |
| **VPN point-à-site** | Utilisateurs distants | Télétravail |
| **ExpressRoute** | **Connexion privée** via un fournisseur, hors Internet | Débit élevé, latence faible/prévisible, conformité ; **peering privé** (VNet) et **Microsoft peering** (M365, PaaS public) |
| **ExpressRoute + VPN** | VPN en secours de l'ER | **Résilience** |
| **ExpressRoute Global Reach** | Relier deux sites on-prem via le backbone Microsoft | |
| **ExpressRoute Direct** | Port 10/100 Gb/s directement | Très gros débits |

**Connexions entre VNets** : **VNet peering** (faible latence, non transitif, global possible) ; **VNet-to-VNet via VPN** (si chiffrement nécessaire) ; **hub + NVA/Firewall** pour le transit.

**Accès privé aux services PaaS** :

| | Service Endpoint | **Private Endpoint (Private Link)** |
|---|------------------|-------------------------------------|
| **Mécanisme** | Route optimisée vers le service via le backbone ; IP de destination = IP **publique** du service | Carte réseau avec une **IP privée** dans votre VNet |
| **Accès depuis le on-prem** | Non | **Oui** (ER/VPN) |
| **Désactiver l'accès public** | Pas complètement | **Oui** |
| **Protection exfiltration** | Limitée (niveau service) | Forte (ressource spécifique) |
| **DNS** | Pas de changement | **Zone DNS privée** requise (`privatelink.*`) |
| **Coût** | Gratuit | Payant |

Le plus sécurisé = **Private Endpoint**.

**Sécurité réseau** :

| Service | Rôle |
|---------|------|
| **NSG** | Filtrage L3/L4 par sous-réseau ou NIC (stateful), **ASG** pour grouper les VM |
| **Azure Firewall** | Pare-feu managé L3-L7, FQDN/URL filtering, TLS inspection (Premium), threat intel, IDPS |
| **WAF** | Protection web (OWASP) sur Application Gateway ou Front Door |
| **DDoS Protection** | Protection DDoS **réseau** (IP publiques), SKU Network ou IP |
| **Azure Bastion** | **RDP/SSH sécurisés via TLS**, sans IP publique sur les VM |
| **Just-in-Time VM access** | Ouverture temporaire des ports (Defender for Cloud) |
| **Network Virtual Appliance** | Pare-feu tiers (Palo Alto, Fortinet...) |
| **DNS Private Resolver** | Résolution DNS hybride (on-prem <-> Azure) |
| **Azure DNS (public/privé)** | Zones DNS managés |

### 5.3 Architecture d'applications

**Messagerie et événements** :

| Service | Modèle | Choisir quand |
|---------|--------|---------------|
| **Service Bus** | Messages d'entreprise : files, **topics/abonnements**, **sessions (FIFO)**, **dead-letter**, transactions, doublons, TTL | **Messages critiques/ordonnées**, intégration d'entreprise |
| **Storage Queue** | File simple, très économique, très gros volumes | Decoupling basique, > 80 Go, sans fonctions avancées |
| **Event Grid** | **Événements réactifs** (publication-abonnement, push) | Notification "il s'est passé quelque chose" (ex. blob créé) |
| **Event Hubs** | **Flux de télémétrie** à haut débit, rejouable, partitions | Ingestion massive de logs/IoT/analytique |

Mnémonique : **Service Bus** = commandes (ne pas perdre un message) ; **Event Grid** = réaction aux événements ; **Event Hubs** = streaming/big data.

| Service | Rôle |
|---------|------|
| **API Management** | Passerelle d'API : auth (OAuth/JWT), **throttling**, cache, transformation, versioning, portail développeur |
| **Logic Apps / Durable Functions** | Orchestration de workflows |
| **Azure Cache for Redis** | Cache, sessions : réduit la charge de la base |
| **Azure CDN / Front Door** | Contenu statique en périphérie |
| **Azure SignalR / Web PubSub** | Temps réel |

**Patterns** : découplage asynchrone, CQRS, event sourcing, **Cache-aside**, **Circuit breaker**, **Retry**, **Bulkhead**, **Queue-based load leveling**, **Strangler fig** (migration progressive), **Competing consumers**, Sidecar.

**Architectures** : N-tier, microservices, event-driven, Web-Queue-Worker, Big data, ML.

### 5.4 Migration

Cadre : **Cloud Adoption Framework** -> *Strategy -> Plan -> Ready -> Migrate/Innovate -> Govern -> Secure -> Manage*.

**Les 5 R de la migration** :

| Stratégie | Description |
|-----------|-------------|
| **Rehost** (lift-and-shift) | Même application sur des VM Azure : rapide, peu de changement |
| **Refactor / Repackage** | Modifications mineures vers du PaaS (ex. SQL Server -> SQL MI, app -> App Service) |
| **Rearchitect** | Reconcevoir (monolithe -> microservices) |
| **Rebuild** | Réécrire cloud-native |
| **Replace** | Remplacer par du SaaS |

Outils :

| Besoin | Outil |
|--------|-------|
| Découverte, évaluation, migration de serveurs/VM/bases/webapps | **Azure Migrate** |
| Réplication de VM | Azure Migrate : Server Migration (ou ASR) |
| Migration de bases (online/offline) | **Azure Database Migration Service** |
| Migration d'applications web .NET/Java | **App Service Migration Assistant** |
| Grands volumes hors ligne | **Azure Data Box** |
| Estimation des coûts | **Azure Pricing Calculator / TCO Calculator** |
| Gérer on-prem/multi-cloud depuis Azure | **Azure Arc** |

### 5.5 Hybride et multi-cloud

- **Azure Arc** : projette serveurs, clusters Kubernetes, bases (SQL MI, PostgreSQL) hors Azure dans Azure Resource Manager ; Policy, RBAC, Defender, Monitor applicables.
- **Azure Stack HCI / Azure Local** : infrastructure hyperconvergée on-prem gérée avec Azure.
- **Azure Stack Hub** : cloud Azure complet on-prem (déconnecté).
- **Azure Stack Edge** : matériel edge avec calcul/IA.

### 5.6 Automatisation et DevOps

- **IaC** : **Bicep** (recommandé), ARM templates, Terraform ; **Template Specs**, **Deployment Stacks**.
- **Azure DevOps / GitHub Actions** : CI/CD ; **Azure Automation** (runbooks, Update Manager), **Azure Policy Guest Configuration**.
- **Deployment slots** et **Traffic Manager/Front Door** pour livraisons progressives.

---

## 6. Well-Architected Framework et optimisation des coûts

### Les 5 piliers Azure WAF

| Pilier | Idée clé |
|--------|----------|
| **Fiabilité** | Résilience, HA, DR, tests de panne |
| **Sécurité** | Confidentialité, intégrité, disponibilité ; Zero Trust |
| **Optimisation des coûts** | Valeur maximale, supprimer le gaspillage |
| **Excellence opérationnelle** | Automatisation, observabilité, DevOps |
| **Efficacité des performances** | Scalabilité, charge, optimisation |

Outils : **Azure Advisor** (recommandations sur les 5 piliers), **WAF Assessment**, **Azure Architecture Center**, **Defender for Cloud**.

### Optimisation des coûts

| Levier | Détail |
|--------|--------|
| **Réservations** (1 ou 3 ans) | Engagement sur une ressource précise, jusqu'à ~72 % d'économie |
| **Savings Plan for Compute** | Engagement de dépense horaire flexible (VM, App Service premium, Functions premium, conteneurs) |
| **Spot VMs** | Capacité excédentaire, très bon marché, éviction possible (batch, tolérant) |
| **Azure Hybrid Benefit** | Réutiliser les licences Windows Server / SQL Server avec Software Assurance (jusqu'à ~40-85 %) |
| **Dev/Test pricing** | Tarifs réduits pour les abonnements dev/test |
| **Autoscale + arrêt programmé** | Éteindre hors horaires (Automation, DevTest Labs) |
| **Right-sizing** | Recommandations d'Advisor |
| **Stockage** | Tiering (Cool/Cold/Archive), lifecycle, réservations de capacité |
| **Serverless** | Functions, Container Apps, SQL serverless, Cosmos serverless |
| **Tags + budgets + alertes** | Responsabilisation (FinOps) |

---

## 7. Tableaux de décision (aide-mémoire)

### Identité et sécurité
| Exigence | Solution |
|----------|----------|
| Partenaires externes accèdent à une app | Entra B2B |
| Clients grand public s'inscrivent (social login) | Entra External ID (B2C) |
| Admins en accès juste-à-temps | PIM |
| MFA hors réseau d'entreprise | Conditional Access |
| App sur VM accède à Key Vault sans secret | Managed identity |
| Clés HSM dédié mono-locataire | Managed HSM |
| Revue périodique des accès | Access reviews |
| Imposer régions et tags | Azure Policy (Deny / Modify) |
| Empêcher la suppression accidentelle | Resource lock |
| Accès RDP/SSH sans IP publique | Azure Bastion |
| Même politique sur serveurs on-prem | Azure Arc + Policy |

### Données
| Exigence | Solution |
|----------|----------|
| Migration SQL Server à changements minimaux | SQL Managed Instance |
| Charge SQL intermittente, pause auto | SQL Database serverless |
| Beaucoup de petites bases, pics décalés | Pool élastique |
| BD > 4 To, croissance rapide, scaling | Hyperscale |
| Écritures locales dans plusieurs régions, < 10 ms | Cosmos DB multi-region writes |
| Cohérence "lire ce que j'ai écrit" | Cosmos DB Session |
| Archiver 7 ans, non modifiable | Blob immutable (WORM) + Archive tier |
| Survivre à une panne de zone ET lire la région secondaire | RA-GZRS |
| 200 To à transférer, réseau lent | Azure Data Box |
| Ingérer des millions d'événements/s | Event Hubs |

### Continuité
| Exigence | Solution |
|----------|----------|
| DR de VM d'une région à l'autre | Azure Site Recovery |
| Survivre à la panne d'un datacenter | Availability Zones |
| Ransomware sur les sauvegardes | Immutable vault + soft delete + Resource Guard |
| Bascule HTTP globale avec WAF | Front Door |
| Bascule DNS tout protocole | Traffic Manager |
| LB L7 régional avec WAF | Application Gateway |
| LB L4 régional | Load Balancer |
| Bascule BD en groupe | Auto-failover group |

### Infrastructure
| Exigence | Solution |
|----------|----------|
| Microservices conteneurisés sans Kubernetes, scale-to-zero | Container Apps |
| Kubernetes complet | AKS |
| App web simple, slots | App Service |
| Code événementiel court | Functions |
| Messages ordonnés, fiables, topics | Service Bus |
| Réaction à "blob créé" | Event Grid |
| Exposer des API avec quotas/throttling | API Management |
| Accès privé depuis le on-prem à un PaaS | Private Endpoint |
| Beaucoup de branches, transit managé | Virtual WAN |
| Lien privé dédié vers Azure | ExpressRoute (+ VPN de secours) |
| Hub centralisé, filtrage spoke-à-spoke | Hub-and-spoke + Azure Firewall + UDR |
| Évaluer/migrer des VM | Azure Migrate |
| Réduire le coût d'une charge stable | Réservation / Savings Plan + Hybrid Benefit |

---

## 8. Conseils pour l'examen

1. **Lisez toutes les exigences** : une seule contrainte (ex. "sans modifier le code", "dans le même pays", "coût minimal") élimine souvent 3 options.
2. **PaaS > IaaS** à exigences égales (moins d'exploitation). IaaS seulement si accès OS/logiciel spécifique.
3. **Managed identity** quand il faut éviter les secrets.
4. **Private Endpoint** est plus sécurisé que Service Endpoint.
5. **Front Door** = HTTP global ; **Traffic Manager** = DNS ; **App Gateway** = L7 régional ; **Load Balancer** = L4.
6. **Zones = HA dans une région** ; **région jumelée/ASR = DR**.
7. **SQL MI** = migration quasi sans changement ; **SQL DB** = nouvelle app ; **SQL sur VM** = besoin d'OS.
8. **Service Bus / Event Grid / Event Hubs / Storage Queue** : mémorisez la différence.
9. **Policy** (ce qui est autorisé) **vs RBAC** (qui peut agir).
10. Études de cas : lisez d'abord **les questions**, puis parcourez le scénario pour retrouver les infos.
11. Pour les calculs de SLA : série = multiplication ; parallèle = `1 - (1-A)(1-B)`.
12. Pratiquez avec le **Practice Assessment** gratuit de Microsoft Learn et l'**Exam Sandbox**.
13. Les noms de produits évoluent (Azure AD -> Entra ID, B2C -> External ID, Blueprints -> Template Specs/Deployment Stacks) : revoyez les notes de mise à jour de l'examen.
