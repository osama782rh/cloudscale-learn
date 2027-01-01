# Parcours de certification approfondis

Ce dossier regroupe les trois parcours servis par **trainer.html** (espace
*Cours*, puis *Cours de certification*), plus un **socle Terraform avancé** qui sert aux deux premiers :

| Parcours | Éditeur | Dossier | Niveau |
|----------|---------|---------|--------|
| **Professional Cloud DevOps Engineer** | Google Cloud | [gcp-devops-engineer/](gcp-devops-engineer/) | Professional |
| **AZ-305 : Designing Microsoft Azure Infrastructure Solutions** | Microsoft | [az-305/](az-305/) | Expert (Azure Solutions Architect Expert) |
| **Terraform avancé** (+ prep. *HashiCorp Terraform Associate*) | HashiCorp | [terraform/](terraform/) | Associate -> expert |

Contenu de chaque dossier :

| Fichier | Rôle |
|---------|------|
| `README.md` | **Cours** complet, organisé par domaine d'examen |
| `approfondissement.md` (GCP, AZ-305) | **Théorie avancée** : mécanismes, calculs, critères de décision, études de cas |
| `questions.md` | Questions d'entraînement de base, avec réponses expliquées (blocs `<details>`) |
| `questions-avancees.md` (GCP, AZ-305) | Questions **difficiles** : multi-contraintes, calculs, lecture de configuration |
| `labs/README.md` (Terraform) | **6 labs pratiques** avec solutions (local, GCP, Azure, CI/CD) |

Volume total : GCP 37 + 32 questions, AZ-305 42 + 34 questions (+ 2 études de cas), Terraform 58 questions.

### Ordre de travail recommandé

```
1. Terraform (cours + labs 1-3, sans cloud)      <- ton socle, 1 semaine
2. Cours GCP ou AZ-305  ->  questions.md
3. approfondissement.md ->  questions-avancees.md
4. Labs 4-6 (Terraform sur GCP / Azure / CI)     <- consolide la pratique
5. Revoir uniquement les erreurs (carnet d'erreurs)
```

> **Important** : les pourcentages, durées et prix ci-dessous sont indicatifs et changent régulièrement.
> Vérifie toujours le guide d'examen officiel avant de planifier :
> - GCP : https://cloud.google.com/learn/certification/cloud-devops-engineer
> - AZ-305 : https://learn.microsoft.com/credentials/certifications/exams/az-305/

---

## Vue d'ensemble des examens

| | GCP Professional Cloud DevOps Engineer | AZ-305 |
|---|---|---|
| **Format** | QCM / QCM multiples | QCM, études de cas, glisser-déposer, hot area |
| **Durée** | 2 heures | ~100-120 minutes |
| **Nombre de questions** | 50-60 | 40-60 |
| **Score de réussite** | Non communiqué | 700 / 1000 |
| **Langues** | Anglais, japonais | Anglais, français, etc. |
| **Validité** | 2 ans | 1 an (renouvellement gratuit en ligne) |
| **Prérequis officiel** | Aucun (3 ans d'expérience recommandés) | AZ-104 (Azure Administrator Associate) pour obtenir le titre Expert |
| **Nature** | Opérations, CI/CD, SRE, observabilité | Conception d'architecture (choisir le bon service) |

## Domaines d'examen

### GCP Professional Cloud DevOps Engineer
1. Bootstrapping d'une organisation Google Cloud pour le DevOps (~18 %)
2. Construction et maintenance de pipelines CI/CD, y compris pour le ML (~30 %)
3. Pratiques SRE (~18 %)
4. Observabilité et dépannage (~22 %)
5. Performance et coût (~12 %)

Pourcentages du guide officiel en vigueur depuis le 23 novembre 2026.

### AZ-305
1. Concevoir des solutions d'identité, de gouvernance et de supervision (25-30 %)
2. Concevoir des solutions de stockage de données (20-25 %)
3. Concevoir des solutions de continuité d'activité (15-20 %)
4. Concevoir des solutions d'infrastructure (30-35 %)

---

## Lien avec les fiches d'étude du site

| Sujet de certification | Fiche d'étude à relire avant |
|------------------------|------------------------------|
| IaC (Terraform, Bicep) | Terraform & IaC, Ansible |
| Réseau cloud (VPC, VNet, peering, LB) | Réseau, Azure, AWS |
| Conteneurs et orchestration | Docker & conteneurs, Kubernetes, Helm / GitOps |
| Monitoring, SLI/SLO, alerting | Observabilité & SRE |
| Git, GitOps, CI/CD | Git & workflows, CI/CD |
| Sécurité, gouvernance, FinOps | Sécurité & conformité, Architecture |

---

## Planning suggéré

### Parcours GCP DevOps Engineer (~4 semaines, 1h30/jour)

| Semaine | Contenu | Pratique |
|---------|---------|----------|
| 1 | Domaine 1 (organisation, IAM, Org Policy) + bases CI/CD | Créer un projet, un pipeline Cloud Build simple |
| 2 | Domaine 2 (Cloud Build, Artifact Registry, Cloud Deploy, Binary Authorization) | Déployer sur Cloud Run/GKE avec canary |
| 3 | Domaine 3 (SRE : SLO, error budget, incidents, postmortems) + Domaine 4 (monitoring/logging) | Créer un SLO et une alerte de burn rate |
| 4 | Domaine 5 (performance) + questions d'entraînement + révisions | 2 passages complets de `questions.md` |

### Parcours AZ-305 (~4 semaines, 1h30/jour)

| Semaine | Contenu | Pratique |
|---------|---------|----------|
| 1 | Domaine 1 (Entra ID, RBAC, Policy, management groups, monitoring) | Créer une hiérarchie MG + une Policy + un Log Analytics |
| 2 | Domaine 2 (stockage, SQL, Cosmos DB, intégration de données) | Comparer SQL DB / MI / Cosmos sur un cas concret |
| 3 | Domaine 3 (BCDR) + début Domaine 4 (compute, réseau) | Calculer des SLA composites, configurer ASR/Backup |
| 4 | Fin Domaine 4 (apps, migration, hybride) + questions + Microsoft Learn practice assessment | 2 passages de `questions.md` + études de cas |

> **Astuce** : les deux certifications sont très orientées **scénarios**. Ne mémorise pas des listes de services,
> apprends à répondre à : *"Quelle est la contrainte principale (coût, disponibilité, sécurité, effort opérationnel) ?"*
> Le bon choix est presque toujours celui qui **répond à la contrainte avec le moins d'effort opérationnel** (service managé).

## Ressources officielles gratuites

**GCP**
- Google Cloud Skills Boost : parcours *Cloud DevOps Engineer Learning Path*
- Livre *Site Reliability Engineering* et *The SRE Workbook* (gratuits sur sre.google)
- Exam guide + sample questions officiels
- Cloud Architecture Center

**Azure**
- Microsoft Learn : parcours *AZ-305 : Designing Microsoft Azure Infrastructure Solutions*
- *Azure Well-Architected Framework* et *Cloud Adoption Framework*
- Practice Assessment gratuit sur la page de l'examen
- Azure Architecture Center (architectures de référence)
- Exam Sandbox (pour découvrir les types de questions)
