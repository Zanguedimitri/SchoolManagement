-- ============================================================
-- Script d'initialisation de la base de données ENSPD
-- Plateforme de Gestion Universitaire
-- MySQL / MariaDB
-- ============================================================

CREATE DATABASE IF NOT EXISTS enspd
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE enspd;

-- ============================================================
-- 1. UTILISATEURS (table racine pour l'authentification)
-- ============================================================
CREATE TABLE IF NOT EXISTS utilisateurs (
  id_user           INT             NOT NULL AUTO_INCREMENT,
  email             VARCHAR(255)    NOT NULL UNIQUE,
  mot_de_passe      VARCHAR(255)    NOT NULL,
  role              ENUM('ETUDIANT','ENSEIGNANT','CHEF_DEPARTEMENT','RH','COMPTABLE','SECRETARIAT','BIBLIOTHECAIRE','RESP_INFRA','ADMIN_SYSTEME') NOT NULL DEFAULT 'ETUDIANT',
  nom               VARCHAR(100)    DEFAULT NULL,
  prenom            VARCHAR(100)    DEFAULT NULL,
  telephone         VARCHAR(20)     DEFAULT NULL,
  actif             TINYINT(1)      NOT NULL DEFAULT 1,
  derniere_connexion TIMESTAMP      NULL DEFAULT NULL,
  date_creation     TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  date_modification TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id_user)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 2. ETUDIANTS
-- ============================================================
CREATE TABLE IF NOT EXISTS etudiants (
  matricule         VARCHAR(20)     NOT NULL,
  nom               VARCHAR(100)    NOT NULL,
  prenom            VARCHAR(100)    NOT NULL,
  email             VARCHAR(255)    NOT NULL UNIQUE,
  telephone         VARCHAR(20)     DEFAULT NULL,
  date_naissance    DATE            DEFAULT NULL,
  adresse           TEXT            DEFAULT NULL,
  statut            VARCHAR(20)     NOT NULL DEFAULT 'actif',
  filiere           VARCHAR(50)     DEFAULT NULL,
  niveau            VARCHAR(20)     DEFAULT NULL,
  id_user           INT             DEFAULT NULL,
  date_creation     TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  date_modification TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (matricule),
  CONSTRAINT fk_etudiants_user FOREIGN KEY (id_user) REFERENCES utilisateurs(id_user)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 3. ENSEIGNANTS
-- ============================================================
CREATE TABLE IF NOT EXISTS enseignants (
  id_enseignant     INT             NOT NULL AUTO_INCREMENT,
  nom               VARCHAR(100)    NOT NULL,
  prenom            VARCHAR(100)    NOT NULL,
  email             VARCHAR(255)    NOT NULL UNIQUE,
  grade             VARCHAR(50)     DEFAULT NULL,
  specialite        VARCHAR(100)    DEFAULT NULL,
  date_embauche     DATE            DEFAULT NULL,
  solde_conges      INT             NOT NULL DEFAULT 45,
  id_departement    INT             DEFAULT NULL,
  id_user           INT             DEFAULT NULL,
  date_creation     TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  date_modification TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id_enseignant),
  CONSTRAINT fk_enseignants_user FOREIGN KEY (id_user) REFERENCES utilisateurs(id_user)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 4. SALLES (infrastructure)
-- ============================================================
CREATE TABLE IF NOT EXISTS salles (
  id_salle          INT             NOT NULL AUTO_INCREMENT,
  nom               VARCHAR(100)    NOT NULL,
  capacite          INT             NOT NULL DEFAULT 30,
  type              ENUM('cours','laboratoire','amphitheatre','bureau') NOT NULL DEFAULT 'cours',
  localisation      VARCHAR(200)    DEFAULT NULL,
  disponible        TINYINT(1)      NOT NULL DEFAULT 1,
  date_creation     TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  date_modification TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id_salle)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 5. MODULES
-- ============================================================
CREATE TABLE IF NOT EXISTS modules (
  code_module       VARCHAR(20)     NOT NULL,
  libelle           VARCHAR(200)    NOT NULL,
  credits           INT             NOT NULL DEFAULT 4,
  semestre          VARCHAR(20)     DEFAULT NULL,
  description       TEXT            DEFAULT NULL,
  id_departement    INT             DEFAULT NULL,
  id_enseignant     INT             DEFAULT NULL,
  capacite_max      INT             NOT NULL DEFAULT 100,
  coef_cc           DECIMAL(3,2)    NOT NULL DEFAULT 0.30,
  coef_tp           DECIMAL(3,2)    NOT NULL DEFAULT 0.30,
  coef_ee           DECIMAL(3,2)    NOT NULL DEFAULT 0.40,
  date_creation     TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  date_modification TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (code_module)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 6. NOTES
-- ============================================================
CREATE TABLE IF NOT EXISTS notes (
  id_note           INT             NOT NULL AUTO_INCREMENT,
  matricule         VARCHAR(20)     NOT NULL,
  code_module       VARCHAR(20)     NOT NULL,
  valeur            DECIMAL(4,2)    NOT NULL,
  type              ENUM('CC','TP','EE') NOT NULL DEFAULT 'CC',
  id_enseignant     INT             DEFAULT NULL,
  semestre          VARCHAR(10)     DEFAULT NULL,
  annee_academique  VARCHAR(10)     DEFAULT NULL,
  date_saisie       TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_note),
  CONSTRAINT fk_notes_matricule  FOREIGN KEY (matricule)    REFERENCES etudiants(matricule)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_notes_module     FOREIGN KEY (code_module)  REFERENCES modules(code_module)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_notes_enseignant FOREIGN KEY (id_enseignant) REFERENCES enseignants(id_enseignant)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 7. INSCRIPTIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS inscriptions (
  id_inscription    INT             NOT NULL AUTO_INCREMENT,
  matricule         VARCHAR(20)     NOT NULL,
  code_module       VARCHAR(20)     NOT NULL,
  statut            ENUM('en_cours','validee','annulee') NOT NULL DEFAULT 'en_cours',
  date_inscription  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_inscription),
  CONSTRAINT fk_inscriptions_matricule FOREIGN KEY (matricule)   REFERENCES etudiants(matricule)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_inscriptions_module    FOREIGN KEY (code_module) REFERENCES modules(code_module)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 8. EMPLOI DU TEMPS
-- ============================================================
CREATE TABLE IF NOT EXISTS emploi_temps (
  id_edt            INT             NOT NULL AUTO_INCREMENT,
  code_module       VARCHAR(20)     NOT NULL,
  id_salle          INT             DEFAULT NULL,
  jour              VARCHAR(10)     NOT NULL,
  heure_debut       TIME            NOT NULL,
  heure_fin         TIME            NOT NULL,
  type_seance       ENUM('COURS','TD','TP') NOT NULL DEFAULT 'COURS',
  semaine           INT             NOT NULL,
  annee_academique  VARCHAR(10)     NOT NULL,
  statut            ENUM('brouillon','en_attente','valide') NOT NULL DEFAULT 'brouillon',
  date_creation     TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  date_modification TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id_edt),
  CONSTRAINT fk_edt_module FOREIGN KEY (code_module) REFERENCES modules(code_module)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_edt_salle  FOREIGN KEY (id_salle)    REFERENCES salles(id_salle)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 9. DEMANDES DE CONGÉ
-- ============================================================
CREATE TABLE IF NOT EXISTS demandes_conge (
  id_conge          INT             NOT NULL AUTO_INCREMENT,
  id_enseignant     INT             NOT NULL,
  date_debut        DATE            NOT NULL,
  date_fin          DATE            NOT NULL,
  type              ENUM('annuel','maladie','formation','maternite','sans_solde') NOT NULL DEFAULT 'annuel',
  motif             TEXT            DEFAULT NULL,
  statut            ENUM('attente','approuve','refuse','annule') NOT NULL DEFAULT 'attente',
  commentaire       TEXT            DEFAULT NULL,
  date_demande      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  date_traitement   TIMESTAMP       NULL DEFAULT NULL,
  PRIMARY KEY (id_conge),
  CONSTRAINT fk_conge_enseignant FOREIGN KEY (id_enseignant) REFERENCES enseignants(id_enseignant)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 10. PAIEMENTS
-- ============================================================
CREATE TABLE IF NOT EXISTS paiements (
  id_paiement       INT             NOT NULL AUTO_INCREMENT,
  matricule         VARCHAR(20)     NOT NULL,
  montant           DECIMAL(10,2)   NOT NULL,
  type              ENUM('scolarite','frais_inscription','frais_examen','autre') NOT NULL DEFAULT 'scolarite',
  statut            ENUM('en_attente','paye','annule','rembourse') NOT NULL DEFAULT 'en_attente',
  reference         VARCHAR(100)    DEFAULT NULL,
  methode_paiement  VARCHAR(50)     DEFAULT NULL,
  date_paiement     TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_paiement)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 11. OUVRAGES (bibliothèque)
-- ============================================================
CREATE TABLE IF NOT EXISTS ouvrages (
  id_ouvrage                INT             NOT NULL AUTO_INCREMENT,
  titre                     VARCHAR(255)    NOT NULL,
  auteur                    VARCHAR(255)    DEFAULT NULL,
  isbn                      VARCHAR(20)     DEFAULT NULL,
  categorie                 VARCHAR(100)    DEFAULT NULL,
  exemplaires_total         INT             NOT NULL DEFAULT 1,
  exemplaires_disponibles   INT             NOT NULL DEFAULT 1,
  date_creation             TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  date_modification         TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id_ouvrage)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 12. LOGS D'AUDIT
-- ============================================================
CREATE TABLE IF NOT EXISTS logs_audit (
  id_log            INT             NOT NULL AUTO_INCREMENT,
  id_user           INT             DEFAULT NULL,
  action            VARCHAR(50)     NOT NULL,
  entite            VARCHAR(50)     NOT NULL,
  id_entite         VARCHAR(50)     DEFAULT NULL,
  details           TEXT            DEFAULT NULL,
  adresse_ip        VARCHAR(50)     DEFAULT NULL,
  date_action       TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_log)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX idx_notes_matricule       ON notes(matricule);
CREATE INDEX idx_notes_code_module     ON notes(code_module);
CREATE INDEX idx_inscriptions_matricule ON inscriptions(matricule);
CREATE INDEX idx_inscriptions_module   ON inscriptions(code_module);
CREATE INDEX idx_edt_code_module       ON emploi_temps(code_module);
CREATE INDEX idx_edt_salle             ON emploi_temps(id_salle);
CREATE INDEX idx_conge_enseignant      ON demandes_conge(id_enseignant);
CREATE INDEX idx_paiements_matricule   ON paiements(matricule);
CREATE INDEX idx_logs_audit_user       ON logs_audit(id_user);
CREATE INDEX idx_logs_audit_entite     ON logs_audit(entite);

-- ============================================================
-- RELATIONS RÉSUMÉ (checklist)
-- ============================================================
-- etudiants.id_user       -> utilisateurs.id_user        (1-1, SET NULL)
-- enseignants.id_user     -> utilisateurs.id_user        (1-1, SET NULL)
-- notes.matricule         -> etudiants.matricule         (N-1, CASCADE)
-- notes.code_module       -> modules.code_module         (N-1, CASCADE)
-- notes.id_enseignant     -> enseignants.id_enseignant   (N-1, SET NULL)
-- inscriptions.matricule  -> etudiants.matricule         (N-1, CASCADE)
-- inscriptions.code_module-> modules.code_module         (N-1, CASCADE)
-- emploi_temps.code_module-> modules.code_module         (N-1, CASCADE)
-- emploi_temps.id_salle   -> salles.id_salle             (N-1, SET NULL)
-- demandes_conge.id_enseignant -> enseignants.id_enseignant (N-1, CASCADE)
