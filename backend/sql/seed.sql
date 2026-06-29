-- ============================================================
-- Script de seed pour la base de données ENSPD
-- Données de test initiales
-- ============================================================

USE enspd;

-- ============================================================
-- 1. UTILISATEURS (password: password123)
-- ============================================================
INSERT IGNORE INTO utilisateurs
(email, mot_de_passe, role, nom, prenom, telephone, actif)
VALUES
('admin@enspd.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewKyNiAYMyzJ/IiK', 'ADMIN_SYSTEME', 'Admin', 'Systeme', NULL, 1),
('etudiant@enspd.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewKyNiAYMyzJ/IiK', 'ETUDIANT', 'Dupont', 'Jean', '690000001', 1),
('enseignant@enspd.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewKyNiAYMyzJ/IiK', 'ENSEIGNANT', 'Curie', 'Marie', '690000010', 1),
('chef@enspd.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewKyNiAYMyzJ/IiK', 'CHEF_DEPARTEMENT', 'Lagrange', 'Pierre', '690000011', 1),
('rh@enspd.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewKyNiAYMyzJ/IiK', 'RH', 'Martin', 'Sophie', '690000012', 1),
('comptable@enspd.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewKyNiAYMyzJ/IiK', 'COMPTABLE', 'Bernard', 'Lucas', '690000013', 1),
('secretaire@enspd.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewKyNiAYMyzJ/IiK', 'SECRETARIAT', 'Petit', 'Emma', '690000014', 1),
('biblio@enspd.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewKyNiAYMyzJ/IiK', 'BIBLIOTHECAIRE', 'Robert', 'Thomas', '690000015', 1),
('infra@enspd.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewKyNiAYMyzJ/IiK', 'RESP_INFRA', 'Richard', 'Julie', '690000016', 1);

-- ============================================================
-- 2. ÉTUDIANTS
-- ============================================================
INSERT IGNORE INTO etudiants
(matricule, nom, prenom, email, telephone, date_naissance, adresse, statut, filiere, niveau, id_user)
VALUES
('21G12345', 'Dupont', 'Jean', 'etudiant@enspd.com', '690000001', '2000-01-15', '12 Rue des Étudiants, Yaoundé', 'actif', 'Genie Logiciel', 'M1', 2),
('21G12346', 'Martin', 'Sophie', 'sophie.martin@enspd.com', '690000002', '2001-03-20', '45 Avenue de l\'Université, Douala', 'actif', 'Genie Civil', 'M2', NULL),
('21G12347', 'Bernard', 'Lucas', 'lucas.bernard@enspd.com', '690000003', '2002-07-10', '78 Boulevard des Sciences, Yaoundé', 'actif', 'Genie Electrique', 'L3', NULL),
('21G12348', 'Petit', 'Emma', 'emma.petit@enspd.com', '690000004', '2001-11-25', '23 Rue des Écoles, Douala', 'actif', 'Genie Logiciel', 'M1', NULL),
('21G12349', 'Robert', 'Thomas', 'thomas.robert@enspd.com', '690000005', '2000-09-05', '56 Avenue de la Technologie, Yaoundé', 'actif', 'Genie Civil', 'M2', NULL);

-- ============================================================
-- 3. ENSEIGNANTS
-- ============================================================
INSERT IGNORE INTO enseignants
(nom, prenom, email, grade, specialite, date_embauche, solde_conges, id_departement, id_user)
VALUES
('Curie', 'Marie', 'enseignant@enspd.com', 'Professeur', 'Informatique', '2015-09-01', 45, NULL, 3),
('Lagrange', 'Pierre', 'chef@enspd.com', 'Maitre de Conferences', 'Mathematiques Appliquees', '2010-09-01', 30, NULL, 4),
('Einstein', 'Albert', 'albert.einstein@enspd.com', 'Professeur', 'Physique Théorique', '2012-09-01', 35, NULL, NULL),
('Descartes', 'René', 'rene.descartes@enspd.com', 'Maitre de Conferences', 'Philosophie des Sciences', '2018-09-01', 45, NULL, NULL),
('Pascal', 'Blaise', 'blaise.pascal@enspd.com', 'Professeur', 'Mathématiques', '2016-09-01', 40, NULL, NULL);

-- ============================================================
-- 4. SALLES
-- ============================================================
INSERT IGNORE INTO salles
(nom, capacite, type, localisation, disponible)
VALUES
('Amphi A', 200, 'amphitheatre', 'Batiment Principal - RDC', 1),
('Amphi B', 150, 'amphitheatre', 'Batiment Principal - RDC', 1),
('Salle A101', 40, 'cours', 'Batiment A - 1er Etage', 1),
('Salle A102', 35, 'cours', 'Batiment A - 1er Etage', 1),
('Salle B201', 45, 'cours', 'Batiment B - 2ème Etage', 1),
('Labo Info 1', 25, 'laboratoire', 'Batiment B - Rez-de-chaussée', 1),
('Labo Physique', 20, 'laboratoire', 'Batiment C - Rez-de-chaussée', 1),
('Bureau Prof A', 5, 'bureau', 'Batiment A - 2ème Etage', 1);

-- ============================================================
-- 5. MODULES
-- ============================================================
INSERT IGNORE INTO modules
(code_module, libelle, credits, semestre, description, id_departement, id_enseignant, capacite_max, coef_cc, coef_tp, coef_ee)
VALUES
('GL401', 'Genie Logiciel Avancé', 6, 'S1', 'Méthodes avancées de génie logiciel incluant les méthodologies agiles et le DevOps', NULL, 1, 50, 0.30, 0.30, 0.40),
('GL402', 'Intelligence Artificielle', 6, 'S1', 'Introduction à l\'IA et au Machine Learning avec applications pratiques', NULL, 1, 40, 0.30, 0.20, 0.50),
('GL403', 'Sécurité Informatique', 4, 'S2', 'Principes et pratiques de sécurité des systèmes d\'information', NULL, 1, 35, 0.40, 0.20, 0.40),
('MA401', 'Mathématiques Avancées', 5, 'S1', 'Analyse et algèbre avancée pour l\'ingénierie', NULL, 2, 60, 0.30, 0.30, 0.40),
('PH401', 'Physique Théorique', 5, 'S1', 'Introduction à la physique quantique et relativité', NULL, 3, 45, 0.30, 0.25, 0.45),
('GC401', 'Matériaux de Construction', 4, 'S2', 'Étude des matériaux utilisés en génie civil', NULL, 4, 50, 0.35, 0.25, 0.40),
('GE401', 'Electronique de Puissance', 5, 'S1', 'Convertisseurs et systèmes électroniques de puissance', NULL, 5, 40, 0.30, 0.30, 0.40);

-- ============================================================
-- 6. NOTES
-- ============================================================
INSERT IGNORE INTO notes
(matricule, code_module, valeur, type, id_enseignant, semestre, annee_academique)
VALUES
-- Notes pour Jean Dupont (GL401)
('21G12345', 'GL401', 14.5, 'CC', 1, 'S1', '2024-2025'),
('21G12345', 'GL401', 16.0, 'TP', 1, 'S1', '2024-2025'),
('21G12345', 'GL401', 15.0, 'EE', 1, 'S1', '2024-2025'),
-- Notes pour Jean Dupont (GL402)
('21G12345', 'GL402', 12.0, 'CC', 1, 'S1', '2024-2025'),
('21G12345', 'GL402', 14.0, 'TP', 1, 'S1', '2024-2025'),
('21G12345', 'GL402', 13.5, 'EE', 1, 'S1', '2024-2025'),
-- Notes pour Sophie Martin
('21G12346', 'MA401', 15.5, 'CC', 2, 'S1', '2024-2025'),
('21G12346', 'MA401', 17.0, 'TP', 2, 'S1', '2024-2025'),
('21G12346', 'MA401', 16.0, 'EE', 2, 'S1', '2024-2025'),
-- Notes pour Lucas Bernard
('21G12347', 'GE401', 11.0, 'CC', 5, 'S1', '2024-2025'),
('21G12347', 'GE401', 12.0, 'TP', 5, 'S1', '2024-2025'),
('21G12347', 'GE401', 10.5, 'EE', 5, 'S1', '2024-2025');

-- ============================================================
-- 7. INSCRIPTIONS
-- ============================================================
INSERT IGNORE INTO inscriptions
(matricule, code_module, statut)
VALUES
-- Jean Dupont
('21G12345', 'GL401', 'validee'),
('21G12345', 'GL402', 'validee'),
('21G12345', 'MA401', 'validee'),
-- Sophie Martin
('21G12346', 'GL401', 'validee'),
('21G12346', 'MA401', 'validee'),
-- Lucas Bernard
('21G12347', 'GE401', 'en_cours'),
('21G12347', 'GL403', 'en_cours'),
-- Emma Petit
('21G12348', 'GL401', 'validee'),
('21G12348', 'GL402', 'validee'),
-- Thomas Robert
('21G12349', 'GC401', 'validee');

-- ============================================================
-- 8. EMPLOI DU TEMPS
-- ============================================================
INSERT IGNORE INTO emploi_temps
(code_module, id_salle, jour, heure_debut, heure_fin, type_seance, semaine, annee_academique, statut)
VALUES
('GL401', 3, 'LUNDI', '08:00:00', '10:00:00', 'COURS', 1, '2024-2025', 'valide'),
('GL401', 4, 'MERCREDI', '10:00:00', '12:00:00', 'TD', 1, '2024-2025', 'valide'),
('GL402', 6, 'MARDI', '10:00:00', '12:00:00', 'TP', 1, '2024-2025', 'valide'),
('GL402', 6, 'JEUDI', '14:00:00', '16:00:00', 'TP', 1, '2024-2025', 'valide'),
('MA401', 1, 'MERCREDI', '14:00:00', '16:00:00', 'COURS', 1, '2024-2025', 'valide'),
('MA401', 2, 'VENDREDI', '08:00:00', '10:00:00', 'COURS', 1, '2024-2025', 'en_attente'),
('GE401', 5, 'LUNDI', '14:00:00', '16:00:00', 'COURS', 1, '2024-2025', 'brouillon');

-- ============================================================
-- 9. DEMANDES DE CONGÉ
-- ============================================================
INSERT IGNORE INTO demandes_conge
(id_enseignant, date_debut, date_fin, type, motif, statut, commentaire)
VALUES
(1, '2024-12-20', '2025-01-05', 'annuel', 'Congés de Noël', 'attente', NULL),
(2, '2024-12-15', '2024-12-18', 'formation', 'Formation sur les nouvelles méthodes pédagogiques', 'approuve', 'Formation approuvée par le département'),
(3, '2024-11-01', '2024-11-07', 'maladie', 'Arrêt maladie', 'refuse', 'Documents médicaux incomplets'),
(4, '2025-01-10', '2025-01-14', 'formation', 'Séminaire international', 'attente', NULL);

-- ============================================================
-- 10. PAIEMENTS
-- ============================================================
INSERT IGNORE INTO paiements
(matricule, montant, type, statut, reference, methode_paiement, date_paiement)
VALUES
('21G12345', 150000.00, 'scolarite', 'paye', 'PAY-2024-001', 'Orange Money', '2024-09-01 10:30:00'),
('21G12345', 50000.00, 'frais_inscription', 'paye', 'PAY-2024-002', 'MTN Mobile Money', '2024-08-20 14:15:00'),
('21G12346', 150000.00, 'scolarite', 'en_attente', NULL, NULL, '2024-09-15 09:00:00'),
('21G12347', 150000.00, 'scolarite', 'paye', 'PAY-2024-003', 'Espèces', '2024-09-05 16:45:00'),
('21G12348', 150000.00, 'scolarite', 'paye', 'PAY-2024-004', 'Orange Money', '2024-09-02 11:20:00');

-- ============================================================
-- 11. OUVRAGES
-- ============================================================
INSERT IGNORE INTO ouvrages
(titre, auteur, isbn, categorie, exemplaires_total, exemplaires_disponibles)
VALUES
('Introduction à l\'Algorithmique', 'Thomas H. Cormen', '978-0262033848', 'Informatique', 5, 3),
('Clean Code', 'Robert C. Martin', '978-0132350884', 'Informatique', 3, 2),
('Mathématiques pour l\'Ingénieur', 'Jean-Pierre Demailly', '978-2100495265', 'Mathématiques', 4, 4),
('Base de données - Concepts et pratique', 'Georges Gardarin', '978-2100598775', 'Informatique', 3, 1),
('Physique théorique - Tome 1', 'Lev Landau', '978-2705661210', 'Physique', 2, 2),
('Génie civil - Manuel de référence', 'Philippe Delage', '978-2100824508', 'Génie Civil', 3, 3),
('Intelligence Artificielle pour les nuls', 'Aurélien Géron', '978-2100822276', 'Informatique', 4, 3),
('Sécurité des systèmes informatiques', 'William Stallings', '978-2744075948', 'Informatique', 2, 1);

-- ============================================================
-- 12. LOGS D'AUDIT (quelques entrées historiques)
-- ============================================================
INSERT IGNORE INTO logs_audit
(id_user, action, entite, id_entite, details, adresse_ip)
VALUES
(1, 'CONNEXION', 'utilisateurs', '1', 'Connexion administrateur', '192.168.1.1'),
(1, 'CREATION', 'etudiants', '21G12345', 'Création de l\'étudiant Jean Dupont', '192.168.1.1'),
(2, 'CONNEXION', 'utilisateurs', '2', 'Connexion étudiant', '192.168.1.2'),
(3, 'SAISIE_NOTES', 'notes', '1', 'Saisie de notes pour GL401', '192.168.1.3'),
(4, 'MODIFICATION', 'modules', 'GL401', 'Mise à jour des coefficients du module GL401', '192.168.1.4'),
(5, 'TRAITEMENT', 'demandes_conge', '1', 'Traitement de la demande de congé', '192.168.1.5');

-- ============================================================
-- RÉSUMÉ DES DONNÉES INSÉRÉES
-- ============================================================
SELECT '=== RÉSUMÉ DES DONNÉES INSÉRÉES ===' AS '';
SELECT COUNT(*) AS total_utilisateurs FROM utilisateurs;
SELECT COUNT(*) AS total_etudiants FROM etudiants;
SELECT COUNT(*) AS total_enseignants FROM enseignants;
SELECT COUNT(*) AS total_modules FROM modules;
SELECT COUNT(*) AS total_salles FROM salles;
SELECT COUNT(*) AS total_notes FROM notes;
SELECT COUNT(*) AS total_inscriptions FROM inscriptions;
SELECT COUNT(*) AS total_emploi_temps FROM emploi_temps;
SELECT COUNT(*) AS total_demandes_conge FROM demandes_conge;
SELECT COUNT(*) AS total_paiements FROM paiements;
SELECT COUNT(*) AS total_ouvrages FROM ouvrages;
SELECT COUNT(*) AS total_logs_audit FROM logs_audit;