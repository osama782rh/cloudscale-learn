# AZ-305 - Questions complémentaires

16 questions supplémentaires : gouvernance, messagerie, réseau, calculs de SLA, migration, coûts.

## Domaine 1 - Identité, gouvernance et supervision

### Q1
Vous devez garantir que **toutes les nouvelles ressources** de 30 abonnements reçoivent automatiquement un paramètre de diagnostic vers Log Analytics. Quelle solution ?

- A. Une policy `Audit` sur chacun des 30 abonnements
- B. Une policy `DeployIfNotExists` sur un management group
- C. Un script PowerShell lancé à chaque création
- D. Un tag obligatoire sur chaque ressource

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Azure Policy `DeployIfNotExists` assignée à un management group. DeployIfNotExists déploie la configuration manquante (avec une identité managée de remédiation) et s'applique à toute la hiérarchie via le management group.
</details>

### Q2
Des administrateurs ont besoin du rôle Owner **seulement quelques heures par mois**, avec approbation et journalisation. Quelle fonctionnalité ?

- A. Une affectation permanente du rôle
- B. L'accès conditionnel d'Entra ID
- C. Privileged Identity Management
- D. La collaboration Entra B2B

<details><summary>Réponse</summary>

**C.** PIM fournit des rôles éligibles, activation temporaire, MFA, justification et approbation (nécessite Entra ID P2).
</details>

### Q3
Une application sur une VM Azure doit lire un secret dans Key Vault **sans stocker d'identifiants**. Quelle approche ?

- A. Un client secret dans le fichier de configuration
- B. Une clé de compte de stockage dans une variable
- C. Une identité managée avec un rôle sur Key Vault
- D. Un Key Vault ouvert à tout le réseau public

<details><summary>Réponse</summary>

**C.** *Réponse complète :* Une identité managée de la VM avec un rôle/une politique d'accès sur Key Vault. L'identité managée obtient des jetons Entra automatiquement ; aucun secret à stocker ni à faire tourner.
</details>

### Q4
Vous concevez l'espace de travail **Log Analytics**. Aucune contrainte de souveraineté des données, équipes multiples. Quelle conception est recommandée par défaut ?

- A. Un workspace par ressource surveillée
- B. Un workspace centralisé, avec RBAC
- C. Un workspace par développeur
- D. Un workspace par type de journal

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Un workspace centralisé avec RBAC adapté (par ressource ou table). Un nombre réduit de workspaces simplifie les requêtes et la corrélation ; on en sépare seulement pour la souveraineté, la facturation distincte ou une isolation de sécurité.
</details>

## Domaine 2 - Données

### Q5
Une application mondiale doit lire ses **propres écritures immédiatement** avec une faible latence, sans les coûts de la cohérence forte. Quel niveau de cohérence Cosmos DB ?

- A. Strong
- B. Eventual
- C. **Session**
- D. Consistent Prefix

<details><summary>Réponse</summary>

**C.** Session garantit la lecture de ses propres écritures dans une session client (c'est le niveau par défaut le plus utilisé). Strong est limité en latence/géo ; Eventual ne garantit pas l'ordre.
</details>

### Q6
Vous hébergez 200 bases Azure SQL de petites applications, chacune avec des pics à des moments différents. Quelle option optimise le coût ?

- A. 200 bases provisionnées individuellement au pic
- B. **Un pool élastique (elastic pool)**
- C. Hyperscale pour chaque base
- D. 200 SQL Managed Instances

<details><summary>Réponse</summary>

**B.** Le pool partage les ressources entre bases dont les pics ne coïncident pas.
</details>

### Q7
Des documents réglementaires doivent être conservés **7 ans sans modification ni suppression**, même par un administrateur. Que configurer ?

- A. Un verrou de ressource de type CanNotDelete
- B. Un accès SAS limité à la lecture
- C. Un stockage immuable, avec rétention verrouillée
- D. Un chiffrement avec une clé gérée par le client

<details><summary>Réponse</summary>

**C.** *Réponse complète :* Immutable storage (WORM) avec politique de rétention verrouillée. Une politique de rétention basée sur le temps, une fois verrouillée, empêche modification et suppression. Un verrou de ressource ne protège pas les données du blob.
</details>

### Q8
Vous migrez une base SQL Server on-premise vers Azure avec **temps d'arrêt minimal**. Quel outil ?

- A. Une copie du fichier .bak par FTP
- B. Azure Database Migration Service en ligne
- C. Une restauration avec Azure Backup
- D. Un envoi de la base par Data Box

<details><summary>Réponse</summary>

**B.** La migration en ligne synchronise en continu puis permet une bascule courte. Data Box sert au transfert massif hors ligne.
</details>

## Domaine 3 - Continuité

### Q9
Une application dépend en série de deux composants avec SLA **99,95 %** et **99,9 %**. Quel est le SLA composite approximatif ?

- A. 99,95 %
- B. 99,9 %
- C. **99,85 %**
- D. 99,99 %

<details><summary>Réponse</summary>

**C.** Composants en série : 0,9995 x 0,999 = 0,9985 -> **99,85 %**. Il est toujours inférieur au plus faible. La redondance (parallèle) l'améliore.
</details>

### Q10
Vous devez répliquer des VM IaaS vers une autre région pour le DR avec un **RPO de quelques minutes** et des plans de basculement orchestrés. Quel service ?

- A. Azure Backup
- B. **Azure Site Recovery**
- C. Snapshots manuels
- D. Traffic Manager

<details><summary>Réponse</summary>

**B.** ASR réalise la réplication continue et les plans de récupération. Backup protège les données mais avec un RPO plus long (sauvegardes planifiées).
</details>

### Q11
Les sauvegardes doivent survivre à une **suppression malveillante** par un attaquant ayant des droits. Que activer ?

- A. Aucun réglage : le coffre est inviolable
- B. Le soft delete et l'immutabilité du coffre
- C. Une IP publique réservée au coffre
- D. Un tag "ne pas supprimer" sur le coffre

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Soft delete et immutabilité du coffre Recovery Services, MFA pour les opérations critiques. Soft delete conserve les sauvegardes supprimées plusieurs jours ; l'immutabilité empêche la réduction de rétention ou la suppression prématurée.
</details>

## Domaine 4 - Infrastructure

### Q12
Vous avez besoin d'un équilibreur **global HTTP(S)** avec WAF, accélération et basculement entre régions. Quel service ?

- A. Azure Load Balancer
- B. Application Gateway
- C. Traffic Manager
- D. **Azure Front Door**

<details><summary>Réponse</summary>

**D.** Front Door est un point d'entrée global de couche 7 avec WAF et CDN. Application Gateway est régional ; Traffic Manager est du DNS sans proxy.
</details>

### Q13
Des commandes doivent être traitées **dans l'ordre**, de façon transactionnelle, avec files d'attente de lettres mortes. Quel service de messagerie ?

- A. Azure Event Grid
- B. Azure Event Hubs
- C. Azure Storage Queue
- D. Azure Service Bus

<details><summary>Réponse</summary>

**D.** Service Bus offre l'ordre FIFO via sessions, transactions, dead-letter et détection de doublons. Event Grid = événements réactifs ; Event Hubs = flux de télémétrie.
</details>

### Q14
Une équipe veut déployer des **microservices conteneurisés** avec mise à l'échelle jusqu'à zéro, sans gérer de cluster Kubernetes. Quel service ?

- A. Azure Kubernetes Service
- B. VM Scale Sets
- C. Azure Container Apps
- D. Azure Service Fabric

<details><summary>Réponse</summary>

**C.** Container Apps est serverless (KEDA, Dapr) sans administration de cluster. AKS apporte plus de contrôle mais plus d'opérations.
</details>

### Q15
Dans une topologie **hub-spoke**, le trafic des spokes vers Internet doit passer par un pare-feu central. Que configurer ?

- A. Des NSG sur chaque sous-réseau des spokes
- B. Un Azure Firewall dans le hub et une UDR par défaut
- C. Un peering direct entre les spokes, sans route
- D. Une IP publique et un NSG sur chaque VM

<details><summary>Réponse</summary>

**B.** *Réponse complète :* Azure Firewall dans le hub + route définie par l'utilisateur (UDR) 0.0.0.0/0 sur les spokes. L'UDR force le trafic vers l'appliance du hub. Les NSG filtrent mais ne centralisent pas l'inspection.
</details>

### Q16
Une liaison **ExpressRoute** est critique ; quelle conception améliore sa résilience à faible coût ?

- A. Doubler la bande passante du circuit
- B. Ajouter un second circuit au même emplacement
- C. Ajouter un VPN site-à-site de secours
- D. Remplacer le circuit par un accès Internet

<details><summary>Réponse</summary>

**C.** *Réponse complète :* Ajouter une connexion VPN site-à-site de secours (ou un second circuit sur un autre site). Un VPN en secours est l'option économique ; pour une haute disponibilité maximale, un second circuit dans un autre emplacement de peering.
</details>
