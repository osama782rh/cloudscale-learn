# AZ-305 - Approfondissement (théorie et compétences d'architecte)

À lire **après** le [cours](README.md). Ce document donne les **critères de décision** et les **mécanismes** que l'examen teste dans les scénarios difficiles.
Chaque section se termine par **"Savoir-faire"**.

## Sommaire
1. [Identité : conception de bout en bout](#1-identité--conception-de-bout-en-bout)
2. [Gouvernance et landing zone](#2-gouvernance-et-landing-zone)
3. [Supervision : conception de Log Analytics et alertes](#3-supervision)
4. [Réseau : conception détaillée](#4-réseau--conception-détaillée)
5. [Données : choix et dimensionnement](#5-données--choix-et-dimensionnement)
6. [Continuité : calculs et conception DR](#6-continuité--calculs-et-conception-dr)
7. [Calcul et applications : arbres de décision](#7-calcul-et-applications--arbres-de-décision)
8. [Migration](#8-migration)
9. [Coût et Well-Architected](#9-coût-et-well-architected)
10. [Infrastructure as Code pour AZ-305](#10-infrastructure-as-code-pour-az-305)
11. [Études de cas complètes](#11-études-de-cas-complètes)

---

## 1. Identité : conception de bout en bout

### 1.1 Tenants et abonnements

| Décision | Recommandation |
|----------|----------------|
| **Un tenant ou plusieurs ?** | **Un seul** tenant de production par organisation (sauf séparation légale/acquisition/isolation forte). Un tenant de test/sandbox sépare est courant. |
| **Multi-tenant (partenaires, MSP)** | **Azure Lighthouse** : gestion délégué multi-tenant sans comptes invités |
| **Rattachement d'abonnement** | Un abonnement est lié à **un seul** tenant ; peut être **transféré** entre tenants (perte des RBAC/identités managées) |

### 1.2 Conditional Access : conception de politiques

Ensemble de base recommandé :
1. **Exiger le MFA pour tous les administrateurs** (rôles privilégiés).
2. **Exiger le MFA pour tous les utilisateurs** (au moins hors réseaux de confiance).
3. **Bloquer l'authentification héritée** (legacy auth : IMAP/POP/SMTP basiques).
4. **Exiger un appareil conforme / joint** pour les applications sensibles.
5. **Exiger un MFA résistant au phishing** (FIDO2, Windows Hello, passkeys) pour les administrateurs.
6. **Bloquer / contraindre selon le risque** (Identity Protection : risque de connexion/utilisateur) — licence P2.
7. **Comptes d'urgence (break-glass)** : 2 comptes cloud-only, **exclus** des politiques CA (ou protégées par un MFA résistant au phishing dédié), mots de passe longs stockés hors ligne, **alertes** sur toute connexion.

Notions :
- **Report-only** : évaluer l'impact d'une politique avant de l'activer.
- **Named locations**, **filtres d'appareils**, **sessions** (fréquence de connexion, persistance), **authentication strengths**.
- Les politiques CA s'appliquent **après** l'authentification primaire.
- **Security Defaults** : base gratuite (MFA pour tous), incompatible avec CA personnalisé.

### 1.3 PIM : paramètres à connaître

| Paramètre | Détail |
|-----------|--------|
| **Éligible vs actif** | Éligible = doit activer ; actif = droits en permanence (à éviter) |
| **Durée d'activation maximale** | Heures (ex. 2-8 h) |
| **Exiger** | MFA, justification, **approbation**, ticket |
| **Alertes** | Rôles non utilisés, activations trop fréquentes |
| **Access reviews PIM** | Revue périodique des affectations éligibles |
| **Portée** | Rôles **Entra** et rôles **Azure RBAC** (groupes PIM pour regrouper) |

### 1.4 Hybride : choisir

| Contrainte | Choix |
|------------|-------|
| Simplicité + résilience | **Password Hash Sync + Seamless SSO** |
| "Les mots de passe ne doivent pas être stockés (même hashes) dans le cloud" | **Pass-through Auth** (agents on-prem, minimum 2-3 pour HA) |
| Cartes à puce, MFA tiers, politiques de connexion AD FS | **Fédération (AD FS)** — à éviter si possible (maintenance) |
| Plusieurs forêts **déconnectées**, déploiement léger | **Cloud Sync** |
| Besoin d'un domaine pour applications legacy (LDAP/Kerberos) sans DC | **Entra Domain Services** |

PHS **en plus** de PTA/fédération sert de **secours** (bascule en cas de panne du on-prem).

### 1.5 Identités d'application

- **App registration** (définition globale de l'application) vs **Enterprise application / service principal** (instance dans un tenant, où on assigne utilisateurs, consentement, SSO).
- **Consentement** : utilisateur vs administrateur ; limiter le consentement utilisateur aux éditeurs vérifiés.
- **Managed identity** : le plus sûr ; pas de secret ; attribuée à une ressource Azure (**system** ou **user-assigned**).
- **Workload identity fédération** (federated credentials) : GitHub/AKS/autres IdP -> pas de secret.
- Si secret inévitable : **certificat > secret**, expiration courte, stockage dans **Key Vault**, **rotation** automatique.

### 1.6 Key Vault : conception

- **Un coffre par application et par environnement** (limite du rayon d'impact, RBAC distinct) ; pas de coffre unique géant.
- **RBAC Azure** (recommandé) plutôt que les access policies.
- **Soft delete + purge protection** obligatoires pour les clés de chiffrement (CMK).
- **Réseau** : Private Endpoint + pare-feu ; "Allow trusted Microsoft services" selon besoin.
- **Rotation et expiration**, événements Event Grid `SecretNearExpiry`.
- Hiérarchie de chiffrement : **Key Encryption Key (KEK)** dans Key Vault chiffre la **Data Encryption Key (DEK)** utilisée par le service (envelope encryption).

**Savoir-faire** : concevoir l'accès d'une application Azure à Key Vault sans secret ; choisir PHS/PTA/fédération selon des contraintes ; définir 5 politiques CA de base ; expliquer l'intérêt d'un compte break-glass.

---

## 2. Gouvernance et landing zone

### 2.1 Azure Landing Zone (CAF)

Principes de conception :
- **Séparation** plateforme / workloads ; **abonnement = unité de mise à l'échelle** (quotas, facturation, isolation).
- **Hiérarchie de management groups** modeste (3-4 niveaux) ; politiques **héritées**.
- **Subscription vending** : création automatisée d'abonnements pré-configurés.
- **Hub-spoke ou Virtual WAN** pour la connectivité ; **identité centralisée**.
- **Politiques en "guardrails"** (Deny/Audit/DeployIfNotExists) plutôt que revues manuelles.

### 2.2 Azure Policy : effets et ordre

| Effet | Action | Cas d'usage |
|-------|--------|-------------|
| `Deny` | Bloque la création/modification non conforme | Régions interdites, SKU interdits |
| `Audit` / `AuditIfNotExists` | Marque non conforme sans bloquer | Évaluer avant d'imposer |
| `Append` | Ajoute des champs à la demande | Anciennement tags/règles IP |
| `Modify` | Ajoute/modifie des propriétés (tags...) ; **nécessite une identité managée** pour la remédiation | Héritage de tags |
| `DeployIfNotExists` | Déploie une ressource associée si absente ; **identité managée** | Activer diagnostics, agent, Defender |
| `Disabled` | Désactive la règle | Tests |
| `DenyAction` | Bloque une action (ex. suppression) | Protéger contre `DELETE` |

Ordre d'évaluation : `Disabled` -> `Append`/`Modify` -> `Deny` -> `Audit`.
- **Initiative** (policy set) : regroupe des règles, une seule assignation.
- **Exemptions** : pour des exceptions **documentées et datées** (waiver / mitigated).
- **Remediation tasks** : corrigent les ressources **existantes** (la politique ne s'applique qu'aux nouvelles/modifiées sinon).
- Politique != RBAC : un utilisateur **Owner** est quand même bloqué par un `Deny`.

### 2.3 Gouvernance des coûts et des accès

- **Tags** obligatoires + Policy pour héritage ; **budgets** à différents niveaux ; **Cost Management exports**.
- **RBAC** : donner les rôles à des **groupes**, à la portée la plus basse ; **rôles personnalisés** si nécessaire (JSON `Actions`/`NotActions`/`DataActions`).
- **Deny assignments** (non créables directement hors Blueprints/Managed Apps/Deployment Stacks).
- **Resource locks** protègent contre l'**action** de suppression/modification, y compris pour les Owners (il faut retirer le verrou).

**Savoir-faire** : dessiner une hiérarchie MG pour une entreprise avec filiales et environnements ; choisir l'effet de policy adapté ; expliquer pourquoi `DeployIfNotExists` nécessite une managed identity.

---

## 3. Supervision

### 3.1 Conception des espaces de travail Log Analytics

| Critère | Un seul workspace | Plusieurs workspaces |
|---------|-------------------|----------------------|
| Corrélation / requêtes croisées | **Simple** | Requêtes cross-workspace (plus lourd) |
| Coût | Tarifs par **engagement** (commitment tiers) plus avantageux | Moins d'effet d'échelle |
| Résidence des données | Une région | **Un workspace par région/juridiction** |
| Isolation des droits | RBAC par table / ressource-context | Isolation stricte |
| Facturation séparée | Via tags/Workbooks | Natif |

Modes d'accès : **workspace-context** (accès au workspace entier) vs **resource-context** (accès uniquement aux logs des ressources sur lesquelles on a RBAC).
Niveaux de tables : **Analytics** (requêtes complètes, alertes), **Basic** (moins cher, requêtes limitées, rétention courte), **Auxiliary** (stockage très bon marche, audit/conformité). **Archive** pour longue conservation (jusqu'à 12 ans).

### 3.2 Alertes et réponse

| Type | Latence | Usage |
|------|---------|-------|
| **Métrique** | ~1 min | Seuil sur CPU, disque ; **dynamique** (apprentissage) |
| **Log (KQL)** | Quelques minutes | Requêtes complexes, corrélations |
| **Activity log** | Événements de plan de contrôle | Suppression de ressource, changement de politique |
| **Service Health** | Incidents Azure | Impact régional |

**Action groups** : email/SMS/voix, webhook, **Logic App**, **Function**, ITSM ; réutilisables. **Alert processing rules** : suppression pendant maintenance.

KQL à savoir lire :
```kusto
// Taux d'erreurs HTTP 5xx par 5 minutes
AppRequests
| where TimeGenerated > ago(1h)
| summarize total = count(), erreurs = countif(toint(ResultCode) >= 500) by bin(TimeGenerated, 5m)
| extend taux = todouble(erreurs) / total
| where taux > 0.05
```

### 3.3 Collecte moderne

- **Azure Monitor Agent (AMA)** + **Data Collection Rules (DCR)** : remplacent Log Analytics agent (MMA, retiré) ; filtrage/transformation à la source (réduction de coût).
- **Diagnostic settings** par ressource -> Log Analytics / Storage (archive bon marche) / Event Hubs (SIEM tiers).
- **Microsoft Sentinel** : SIEM/SOAR sur Log Analytics ; connecteurs, règles analytiques, playbooks (Logic Apps).

**Savoir-faire** : choisir 1 vs N workspaces ; écrire une alerte log simple ; expliquer comment réduire le coût de logs (DCR, tiers de tables, rétention).

---

## 4. Réseau : conception détaillée

### 4.1 Plan d'adressage

- Plages **RFC 1918** non chevauchantes (VNets, on-prem, autres clouds).
- Prévoir la croissance : un VNet `/16` par spoke est courant ; sous-réseaux dédiés : `GatewaySubnet` (/27 minimum recommandé), `AzureFirewallSubnet` (/26), `AzureBastionSubnet` (/26), sous-réseau de **Private Endpoints**.
- Azure réserve **5 adresses** par sous-réseau (x.x.x.0-3 et la dernière).

### 4.2 Peering et transit

| Fonction | Détail |
|----------|--------|
| **VNet peering** | Faible latence, backbone Microsoft ; **non transitif** ; peut être **global** (inter-régions) |
| **Gateway transit** | Un spoke peut utiliser la **gateway VPN/ER du hub** (`allow gateway transit` + `use remote gateways`) |
| **Forwarded traffic** | À autoriser pour qu'un NVA/Firewall du hub relaie |
| **UDR (User Defined Routes)** | Forcer le trafic via le pare-feu ; route `0.0.0.0/0` -> Firewall pour l'**egress** central |
| **BGP / route propagation** | Routes dynamiques depuis VPN/ER ; désactiver la propagation sur un sous-réseau pour forcer les UDR |

**Virtual WAN vs hub-spoke manuel**

| | Hub-spoke manuel | Virtual WAN |
|---|------------------|-------------|
| Administration | Vous gérez routage/peerings | **Managé** (routage automatique, transit) |
| Échelle | Dizaines de spokes | Centaines de branches/VNets |
| Flexibilité | Maximale (NVA custom) | Moindre, mais intégrations (NVA partenaires, SD-WAN) |
| Quand ? | Peu de sites, besoins spécifiques | **Beaucoup de branches**, minimiser l'exploitation |

### 4.3 Connectivité hybride

| Solution | Débit | Latence | Coût | Remarques |
|----------|-------|---------|------|-----------|
| **VPN S2S** | Jusqu'à ~10 Gb/s agrégé par gateway (selon SKU) | Variable (Internet) | Faible | IPsec ; **active-active** + **zone-redundant** pour HA |
| **ExpressRoute** | 50 Mb/s - 10 Gb/s (circuit), jusqu'à 100 Gb/s (Direct) | Faible, prévisible | Élevé | **Privé** (hors Internet) ; **2 connexions** redondantes par circuit ; **Premium** = géo-étendu / plus de routes |
| **ER + VPN secours** | | | | **Résilience** maximale |
| **Global Reach** | | | | Relie des sites on-prem entre eux via Microsoft |
| **FastPath** | | | | Contourne la gateway pour réduire la latence |

Peering ExpressRoute : **privé** (VNets), **Microsoft** (Microsoft 365, services PaaS publics).
Résilience : circuits dans **plusieurs emplacements de peering** pour survivre à la perte d'un site.

### 4.4 Services de protection et de distribution

| Besoin | Service |
|--------|---------|
| L3/L4 par sous-réseau/NIC | **NSG** (stateful) |
| FQDN/URL, IDPS, TLS inspection, egress central | **Azure Firewall** (Standard/Premium) |
| WAF OWASP | **WAF** sur Application Gateway ou Front Door |
| DDoS réseau | **DDoS Protection** (SKU Network/IP) |
| Accès admin sans IP publique | **Bastion** |
| NAT sortant évolutif (SNAT) | **NAT Gateway** (évite l'épuisement des ports SNAT) |
| DNS hybride | **DNS Private Resolver** (inbound/outbound endpoints) |
| Résolution privée des PaaS | **Private DNS zones** (`privatelink.*`) liées aux VNets |

### 4.5 Load balancing : tableau définitif

| Service | OSI | Portée | WAF | Protocoles | Choisir quand |
|---------|-----|--------|-----|------------|---------------|
| **Load Balancer** (Standard) | L4 | Régional (zone-redundant) | Non | TCP/UDP | Trafic non HTTP, performances ; **cross-region LB** pour L4 global |
| **Application Gateway v2** | L7 | Régional (zones) | **Oui** | HTTP/S, HTTP/2, WebSocket | Routage par URL/hôte, TLS, WAF en région |
| **Front Door** | L7 | **Global** | **Oui** | HTTP/S | Accélération, multi-région, cache, WAF global |
| **Traffic Manager** | DNS | Global | Non | **Tout** | Bascule DNS, non-HTTP, simple et économique |

### 4.6 Private Link : pièges

- Private Endpoint = **interface réseau + IP privée** vers **une** ressource/sous-ressource (ex. `blob`, `file` sont des endpoints distincts).
- **DNS** : sans zone `privatelink.*` liée au VNet (et aux résolveurs on-prem via **forwarders/Private Resolver**), le nom résout vers l'IP **publique** -> échec quand l'accès public est coupé.
- **NSG/UDR** sur sous-réseau de PE : support à activer (`PrivateEndpointNetworkPolicies`).
- **Service Endpoint** : route optimisée, IP source privée visible par le service, **pas** d'accès on-prem, ressource accessible **publiquement** malgré tout.
- **Private Link Service** : exposer **votre** service derrière un Standard LB à d'autres VNets/tenants.

**Savoir-faire** : dessiner un hub-spoke avec pare-feu, gateway et DNS privé ; expliquer pourquoi un PE ne marche pas depuis le on-prem (DNS) ; choisir le bon LB en 10 secondes.

---

## 5. Données : choix et dimensionnement

### 5.1 Azure SQL : décision approfondie

| Question | Si oui |
|----------|--------|
| Besoin d'**SQL Agent**, requêtes **inter-bases**, CLR, Service Broker, DB Mail, **migration quasi sans changement** | **SQL Managed Instance** |
| Accès à l'**OS**, version non supportée, SSRS/SSIS/SSAS **sur la même machine**, logiciel tiers installé | **SQL Server sur VM** |
| Nouvelle application, base unique, **moins d'administration** | **SQL Database** |
| Charge **intermittente** imprévisible | **Serverless** (pause auto) |
| **Nombreuses bases** à pics décalés | **Pool élastique** |
| **> 4 To** à ~100 To, restauration rapide, scale-out lecture | **Hyperscale** |
| Latence minimale, replicas de lecture intégrés, IO fort | **Business Critical** |
| **DR** multi-région d'un ensemble de bases | **Auto-failover group** |

DTU vs vCore : **vCore** pour flexibilité, **Hybrid Benefit** et **réservations** ; DTU pour simplicité.
Sauvegardes : **PITR** (par défaut 7 j, jusqu'à 35 j), **LTR** (jusqu'à 10 ans), redondance du stockage de sauvegarde (LRS/ZRS/GRS).

### 5.2 Cosmos DB : RU et partitionnement

- **RU/s** : unité de débit (lecture 1 Ko par clé = ~1 RU ; écriture de 1 Ko ~ 5 RU, ordres de grandeur).
- **Provisionné manuel**, **autoscale** (10 % à 100 % du max), **serverless** (charges faibles/intermittentes, limites).
- **Partition key** : forte cardinalité, répartition uniforme, présente dans les requêtes principales ; **hot partition** = goulot ; partition logique max 20 Go.
- **Multi-region writes** : résolution de conflits (LWW par défaut) ; latence locale.
- **Change feed** : flux d'événements -> Functions/pipelines (event sourcing, matérialisation).
- **Choisir le niveau de cohérence** : Strong (finance, **coût** latence/dispo ; pas avec multi-region writes), **Session** (défaut, apps utilisateur), **Eventual** (compteurs, flux non critiques).
- API : NoSQL (natif, recommandé pour nouvelle app), **MongoDB/Cassandra** (compatibilité de migration), Gremlin (graphe), Table.

### 5.3 Stockage : options de performance

| Besoin | Option |
|--------|--------|
| Blobs à forte transaction/faible latence | **Premium block blob** |
| Partages de fichiers SMB, profils | **Azure Files Premium** (SSD) |
| NFS/SMB très performant, SAP HANA, HPC, Oracle | **Azure NetApp Files** (niveaux Standard/Premium/Ultra) |
| Disques VM | Premium SSD (production), **Premium SSD v2** (IOPS/débit réglables), **Ultra Disk** (sub-ms) ; **bursting** pour pics |
| Données chaudes -> froides | **Lifecycle management** (Hot -> Cool -> Cold -> Archive) |

### 5.4 Analytique et ingestion

```
Sources -> [Event Hubs / IoT Hub] -> [Stream Analytics / Spark Streaming] -> hot path (alertes, dashboards)
                         \-> [Capture] -> [ADLS Gen2] -> [Synapse / Fabric / Databricks] -> cold path (BI)
Batch / ETL : [Data Factory] -> ADLS Gen2 -> transformation -> entrepot (Synapse/Fabric) -> Power BI
```

- **IoT Hub** (bidirectionnel, gestion d'appareils) vs **Event Hubs** (ingestion pure, débit).
- **Medallion** : bronze (brut) -> silver (nettoyé) -> gold (agrégé).
- **Purview** : catalogue, lineage, classification.

**Savoir-faire** : justifier un choix SQL en 3 contraintes ; choisir une partition key Cosmos ; dessiner un pipeline IoT hot/cold path.

---

## 6. Continuité : calculs et conception DR

### 6.1 SLA composites : exercices

**Série** : `A x B x C`.
- Front Door (99,99 %) -> App Service (99,95 %) -> SQL (99,99 %) :
  `0,9999 x 0,9995 x 0,9999 = 0,99930` -> **99,93 %**.

**Parallèle (deux régions actives)** : `1 - (1-A)(1-B)`.
- Chaque région = App Service x SQL = 99,94 % (`0,9994`).
- Deux régions : `1 - (0,0006)^2 = 1 - 0,00000036 = 99,999964 %`.
- Mais il faut inclure le **routeur global** (Front Door 99,99 %) en série :
  `0,9999 x 0,99999964 ~ 99,99 %`. Le **point commun** (Front Door) devient le plafond !
- Leçon : la redondance n'améliore pas **au-delà** du composant unique partagé.

**Conversion temps** : 99,9 % = 8,76 h/an ; 99,95 % = 4,38 h ; 99,99 % = 52,6 min ; 99,999 % = 5,26 min.

### 6.2 Disponibilité dans une région

| Mécanisme | Protège de | Notes |
|-----------|-----------|-------|
| **Availability Zones** | Panne d'un datacenter | Zonal (épingle) vs zone-redundant (automatique) ; latence inter-zones < 2 ms environ |
| **Availability Set** | Rack/maintenance | Domaines de panne (FD) / de mise à jour (UD) ; non disponible avec zones |
| **VMSS flexible** | Répartition zones/FD | Autoscale |
| **Redondance de zone** services PaaS | Zone | App Service (plan zone-redundant), SQL, Storage ZRS, AKS (zones), Application Gateway v2, LB Standard |

### 6.3 Reprise régionale (DR)

| Stratégie | RTO | RPO | Coût |
|-----------|-----|-----|------|
| **Backup/restore** | Heures-jours | Heures | $ |
| **Pilot light** | Dizaines de minutes | Minutes | $$ |
| **Warm standby** | Minutes | Minutes/secondes | $$$ |
| **Actif-actif** | ~0 | ~0-secondes | $$$$ |

- **ASR** : réplication **asynchrone** de VM (RPO de l'ordre de la minute), **plans de reprise** (ordre de démarrage, scripts), **test de failover** non destructif, retour (failback).
- **Régions jumelées** : mises à jour séquencées, priorité de restauration en cas de panne régionale, GRS réplique vers la région jumelée. Toutes les régions n'ont pas de jumelle (certaines **zones de disponibilité** suffisent).
- **Data** : SQL FG (RPO ~ secondes), Cosmos multi-région, Storage GRS/GZRS (**RPO ~15 min non garanti**), Backup cross-region restore.
- **Tests** : failover réguliers ; **Azure Chaos Studio** (injection de pannes) ; **Load Testing**.
- **App Service multi-région** : deux plans + Front Door ; configuration et secrets reproduits ; base de données géo-répliquée.
- **AKS multi-région** : deux clusters + Front Door/Traffic Manager + GitOps ; données via services géo-répliqués.

### 6.4 Sauvegarde : choix

| Charge | Solution |
|--------|----------|
| VM Azure | Azure Backup (instantané + coffre) |
| SQL dans une VM / SAP HANA | Azure Backup (agent workload) |
| Azure SQL DB / MI | Sauvegardes automatiques (PITR/LTR) |
| Blobs | Soft delete, versioning, PITR, **Backup vault** (opérationnel/coffre) |
| Azure Files | Azure Backup (instantanés) |
| Serveurs on-prem | MARS (fichiers), **MABS/DPM** (workloads) |
| Disques / AKS / PostgreSQL | **Backup vault** |

**Sécurité des sauvegardes** : soft delete (14 j+), **immutable vault**, **MUA via Resource Guard**, chiffrement CMK, isolation (**abonnement séparé** pour les coffres de sauvegarde critiques), alertes sur suppressions.

**Savoir-faire** : calculer un SLA composite (série/parallèle avec point commun) ; choisir DR selon RTO/RPO/coût ; concevoir un backup résistant au ransomware.

---

## 7. Calcul et applications : arbres de décision

### 7.1 Choisir le calcul

```
Besoin de controle OS / logiciel legacy / drivers ?
  |-- Oui -> Virtual Machines (+ VMSS pour la mise a l'echelle)
  |-- Non -> Conteneurs ?
        |-- Oui -> Besoin de l'API Kubernetes / ecosysteme / controle fin ?
        |         |-- Oui -> AKS
        |         |-- Non -> Microservices/HTTP/evenements, scale-to-zero ? -> Container Apps
        |                    Tache courte isolee ? -> Container Instances
        |-- Non -> Application web/API ? -> App Service
                   Code evenementiel court ? -> Functions
                   Workflow d'integration low-code ? -> Logic Apps
                   Calcul par lots / HPC ? -> Batch
```

**Functions : plans**

| Plan | Mise à l'échelle | Cold start | VNet | Limite de durée | Facturation |
|------|------------------|-----------|------|-----------------|-------------|
| **Consumption** | À zéro, auto | Oui | Limité | ~5-10 min | À l'exécution |
| **Flex Consumption** | Auto, instances toujours prêtes optionnelles | Réduit | Oui | Plus long | À l'usage |
| **Premium** | Instances pré-chauffées | **Non** | **Oui** | Long | Instances réservées |
| **Dedicated (App Service)** | Manuelle/auto | Non (Always On) | Oui | Illimitée | Plan App Service |

**App Service** : slots de déploiement (swap sans interruption, **warm-up**), autoscale (règles/planification), **VNet integration** (sortie) + **Private Endpoint** (entrée), **ASE v3** (isolation, VNet dédié, forte échelle).

**AKS : décisions de conception**
- **Réseau** : **Azure CNI** (IP VNet par pod ; planifier l'espace d'adressage) ; **CNI Overlay** (économise les IP) ; kubenet (simple, limites).
- **Identité** : Entra ID + RBAC K8s ; **Workload Identity** pour les pods ; managed identity du cluster.
- **Nœuds** : pools **system** vs **user**, zones, autoscaler, **spot pools**, pools GPU.
- **Mises à jour** : canaux d'upgrade, fenêtres de maintenance, surge.
- **Sécurité** : cluster privé, Azure Policy for K8s, Defender for Containers, Key Vault CSI driver, ACR + scan.
- **Ingress** : App Gateway for Containers / AGIC / NGINX ; **WAF**.
- **Observabilité** : Container Insights, Managed Prometheus + Grafana.

**Container Apps vs AKS**

| | Container Apps | AKS |
|---|----------------|-----|
| Complexité | Faible (pas d'API K8s) | Élevée |
| Scale-to-zero | Oui (KEDA) | Possible (KEDA) mais à configurer |
| Contrôle (CRD, opérateurs, service mesh complet) | Limité | **Total** |
| Dapr / événements | Intégré | Add-on |
| Quand | Microservices standard, équipes sans K8s | Plateforme K8s, besoins avancés |

### 7.2 Messagerie : décision

| Question | Service |
|----------|---------|
| Message critique, **ordre FIFO**, transactions, dead-letter, **topics/abonnements avec filtres**, planification | **Service Bus** (Premium pour isolation/VNet/gros messages) |
| File simple, très gros volume, coût minimal, > 80 Go de file | **Storage Queue** |
| **Réaction** à un événement Azure/SaaS (push, filtrage, fan-out) | **Event Grid** |
| **Flux** haut débit, télémétrie, replay, partitions, Kafka | **Event Hubs** |
| Appareils IoT bidirectionnels | **IoT Hub** |

Patterns : **Competing consumers**, **Queue-based load leveling**, **Priority queue**, **Claim check** (message = référence, données dans Blob), **Saga** (transactions distribuées), **Outbox**.

### 7.3 API et intégration

- **API Management** : tiers (Consumption, Developer, Basic, Standard, Premium) ; **Premium** = multi-région, VNet, zones ; politiques (rate-limit, validate-jwt, cache, transform) ; **self-hosted gateway** (on-prem/multi-cloud).
- **Logic Apps** : connecteurs, workflows déclaratifs (Consumption vs Standard) ; **Durable Functions** : orchestration en code (fan-out/fan-in, human interaction).
- **Front Door/CDN** : cache statique et accélération.

**Savoir-faire** : parcourir l'arbre de décision calcul en 30 s ; choisir Service Bus/Event Grid/Event Hubs ; expliquer les plans Functions.

---

## 8. Migration

### 8.1 Démarche (CAF)

1. **Découvrir** (Azure Migrate : appliance, dépendances).
2. **Évaluer** (compatibilité, dimensionnement, **coût** TCO, **readiness**).
3. **Planifier** vagues (groupes d'applications, dépendances).
4. **Migrer** (réplication, test de migration, cutover).
5. **Optimiser** (right-sizing, réservations, PaaS).

### 8.2 Choix de l'approche

| Contrainte | Approche |
|------------|----------|
| Délai court, peu de changements | **Rehost** (lift-and-shift) |
| Réduire l'exploitation sans réécriture | **Replatform/Refactor** (SQL MI, App Service) |
| Modernisation profonde | **Rearchitect/Rebuild** |
| Application SaaS équivalente | **Replace** |
| Non migrable / réglementaire | **Hybride (Arc)** ou **rétention on-prem** |

**Migration de BD** : **online** (réplication continue, **cutover** court) vs **offline** (arrêt) ; DMS ; **Data Migration Assistant** (compatibilité) ; **Log Replay Service / MI link** pour SQL MI.
**Données massives** : **Data Box** (disque/Heavy), **AzCopy**, ExpressRoute ; **Data Box Gateway** (flux continu).
**VMware** : **Azure VMware Solution** (migration sans changement) vs conversion en VM Azure (Azure Migrate).
**Web apps** : **App Service Migration Assistant** / Azure Migrate web apps.

**Savoir-faire** : proposer une stratégie 5R pour un portefeuille ; choisir online/offline ; estimer l'utilité de Data Box.

---

## 9. Coût et Well-Architected

### 9.1 Réservations vs Savings Plans

| | Réservation | Savings Plan (compute) |
|---|-------------|------------------------|
| Engagement | Sur une **ressource précise** (taille/région) | Sur une **dépense horaire** |
| Flexibilité | Moindre (échange possible) | **Élevée** (famille, région, services) |
| Remise | **Plus forte** sur la ressource ciblée | Un peu moindre |
| Quand | Charge **stable et connue** | Charge **variable**, évolution des tailles/régions |

**Spot** : éviction avec préavis ; **checkpoints** ; pools mixtes (spot + à la demande). **Hybrid Benefit** : licences Windows/SQL (+ RHEL/SUSE). **Dev/Test** : tarif réduit. **Arrêt/désallocation** : une VM arrêtée *non désallouée* est facturée.

### 9.2 Piliers WAF : questions typiques

| Pilier | Question |
|--------|----------|
| Fiabilité | Quelle est la **charge de travail critique** et son SLO ? Zones ? DR ? |
| Sécurité | **Zero Trust** (vérifier explicitement, moindre privilège, supposer la compromission) ? Identités, réseau, données |
| Coût | Quelle est la **valeur** par euro ? Gaspillage ? Réservations ? |
| Excellence op. | IaC ? CI/CD ? Observabilité ? Runbooks ? |
| Performance | Scalabilité, cache, CDN, choix de SKU, tests de charge |

Compromis types : **fiabilité vs coût** (multi-région ou non), **sécurité vs performance** (inspection TLS), **coût vs performance**.

---

## 10. Infrastructure as Code pour AZ-305

L'examen cite **Bicep/ARM** ; en entreprise on utilise souvent **Terraform** (voir [cours Terraform](../terraform/README.md), lab 5).

| Sujet | Bicep | Terraform |
|-------|-------|-----------|
| État | **Aucun** (ARM est la source de vérité) | Fichier d'état à gérer/protéger |
| Nouvelles fonctions Azure | **Jour 0** | Attendre le provider (ou **azapi**) |
| Multi-cloud | Non | Oui |
| Prévisualisation | `what-if` | `plan` |
| Modules | Registre Bicep, **Template Specs** | Registry, **AVM** |
| Suppression | Mode `Complete` (dangereux) / **Deployment Stacks** | `destroy` / retrait de config |

**Deployment Stacks** : gèrent le cycle de vie d'un ensemble de ressources (suppression/protection `denySettings`), remplace en partie Blueprints.
**AVM (Azure Verified Modules)** : modules officiels Bicep/Terraform alignés WAF.

---

## 11. Études de cas complètes

### Cas 1 - "Northwind Logistics" (hybride + identité + DR)

**Contexte** : Northwind à 3 datacenters on-prem, AD DS sur 2 forêts, 400 VM, 60 applications. Objectifs : migration en 18 mois, **identité unique**, **connexion privée stable**, **DR** (RTO 2 h, RPO 15 min) pour les 10 applications critiques, **conformité RGPD (données en UE)**, équipe d'exploitation réduite.

**Réponses attendues**
- **Identité** : Entra Connect **Cloud Sync** (2 forêts) ou Connect Sync + **PHS + Seamless SSO** ; MFA via **Conditional Access** ; **PIM** pour les admins ; **break-glass**.
- **Connectivité** : **ExpressRoute** (2 circuits/2 emplacements) + **VPN S2S** de secours ; **Virtual WAN** si beaucoup de sites, sinon hub-spoke + gateway ; **Private Endpoints** + **DNS Private Resolver**.
- **Migration** : **Azure Migrate** (assessment/dépendances) en vagues ; **rehost** majoritaire, **SQL MI** pour les bases lourdes (SQL Agent) ; **Data Box** si gros volumes de fichiers.
- **DR critiques** : **ASR** (RPO de l'ordre de la minute < 15 min) vers une région de DR **dans l'UE** (France Central est jumelée à France South, à accès restreint : vérifier les régions utilisables, sinon choisir West Europe/North Europe) ; SQL **auto-failover group**.
- **Conformité/gouvernance** : **Azure Policy** "Allowed locations" ; **management groups** ; Defender for Cloud.
- **Exploitation réduite** : PaaS autant que possible, **Azure Monitor** centralisé, **Update Manager**, **Backup**, IaC.

### Cas 2 - "Contoso Health" (données sensibles)

**Contexte** : application de dossiers médicaux (PaaS), données sensibles, exigences **chiffrement avec clés du client**, **aucun accès public**, audit complet, rétention 10 ans non modifiable.

**Réponses attendues** : **Private Endpoints** pour SQL/Storage/Key Vault, **accès public désactivé**, **CMK** dans **Key Vault Premium/Managed HSM** (purge protection) avec rotation, **TDE** avec CMK, **Always Encrypted** pour colonnes ultra-sensibles, **managed identities**, **Blob immutable (WORM)** + Archive pour la rétention, **diagnostic settings -> Log Analytics** + **Sentinel**, **Policy** (Deny public access, exiger CMK), **Defender for Cloud**.

### Cas 3 - "Fabrikam Games" (global, pics de charge)

**Contexte** : jeu en ligne mondial, pics très élevés, classements en temps réel, profils joueurs JSON, événements de jeu à analyser.

**Réponses attendues** : **Front Door** + **AKS ou Container Apps** multi-région ; **Cosmos DB multi-région (Session)** pour profils ; **Azure Cache for Redis** (classements, sorted sets) ; **Event Hubs** pour les événements -> **Stream Analytics/Fabric** + **ADLS** ; **Autoscale** + **tests de charge** ; **Savings Plan** pour la base + **Spot** pour le batch d'analyse.
