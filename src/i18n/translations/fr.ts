export const fr = {
    translation: {
        about: {
            me: {
                card: {
                    items: {
                        hobbies: "Quelques hobbies",
                        softSkills: "Soft skills",
                    },
                    title: "<default>Plus sur <styled>moi</styled></default>",
                },
                description: {
                    "0": "Salut ! Je suis développeur full-stack basé à Bruxelles, je code le jour et je rêve en JavaScript la nuit. Le français est ma langue maternelle, mais je parle aussi couramment anglais tout en ayant de bonnes bases de néerlandais.",
                    "1": "J'ai commencé à apprendre le développement web en autodidacte en 2021, le soir en rentrant du travail, et je me suis très vite découvert une nouvelle passion. Depuis, j'en ai fait mon métier : en startup, puis sur des plateformes SaaS en production, j'ai pu travailler sur toutes les couches d'une application, de l'interface jusqu'à l'infrastructure cloud.",
                    "2": "J’adore voyager et découvrir de nouvelles cultures, et j’espère avoir un jour l’opportunité de vivre et travailler à l’étranger. En plus du développement web, j’aime apprendre de nouvelles choses et lire de la philosophie.",
                    "3": "Je suis une personne positive, optimiste et dynamique, toujours prêt à relever de nouveaux défis et à apprendre. Je suis enthousiaste à l’idée de mettre mes compétences et mon énergie au service d’une entreprise et de projets passionnants.",
                },
                hobbies: {
                    code: "Coder",
                    others: "Et bien d'autres choses !",
                    pop: "Jeux vidéo & mangas",
                    title: "Découvre mes centres d'intérêt...",
                    travel: "Voyager",
                },
                title: "<default>Aspects <styled>personnels</styled></default>"
            },
            title: "Si vous voulez en apprendre...",
            work: {
                card: {
                    items: {
                        experience: "Expériences professionnelles",
                        projects: "Projets personnels",
                        stack: "Stack technique",
                    },
                    title: "<default>Plus sur <styled>mon travail</styled></default>",
                },
                title: "<default>À propos de <styled>mon travail</styled></default>",
            },
        },
        contact: {
            curriculum: "Télécharger mon cv",
            inputs: {
                email: "Email",
                message: "Message",
                name: "Nom",
                submit: "Envoyer",
            },
            notifications: {
                error: {
                    message: "<default>Oups.. Contactez-moi à l'adresse <strong>hadriensmet96@gmail.com</strong> ou via LinkedIn 😊",
                    title: "Une erreur est survenue lors de l'envoie du mail",
                },
                success: {
                    message: "Merci pour votre considération! Je tâcherai de vous répondre dans les plus brefs délais 😊",
                    title: "Email envoyé avec succès",
                }
            },
            subtitle: "Contactes-moi par email ou via mes réseaux sociaux",
            title: "Envie de travailler ensemble ?",
        },
        experiences: {
            ffg: {
                title: "Développeur Full-Stack",
                descriptions: {
                    0: "Au sein de Funds for Good, j’ai contribué pendant trois mois au développement de FFG Impact, une application SaaS multi-tenant (web et PWA) qui permet de découvrir les projets à impact social soutenus par la fondation. J’ai participé à toutes les couches du produit, de l’interface utilisateur jusqu’à l’infrastructure AWS.",
                    1: "Côté front-end (React, TypeScript, Mantine), j’ai conçu l’expérience de découverte des projets : une carte interactive Google Maps avec clustering et cadrage automatique, une vue liste et des panneaux coulissants adaptés au mobile, des filtres combinables, une barre de recherche avec suggestions (y compris par code postal), des favoris et le partage sur les réseaux sociaux. J’ai rendu l’application installable en PWA (QR code, parcours dédié iOS, notifications de mise à jour) et multilingue (français, néerlandais, anglais). J’ai aussi développé un back-office d’administration : tableau de bord analytique exportable en Excel, suivi des tâches planifiées, gestion des contenus, des vidéos et des traductions.",
                    2: "Côté back-end, j’ai construit sur AWS (Lambda, DynamoDB, S3, CloudFront, API Gateway, CDK) le pipeline de synchronisation des projets depuis l’API Wikiflow. Il détecte les modifications et les suppressions grâce à un hachage déterministe, se protège contre les timeouts et les exécutions concurrentes, et inclut un module de traduction automatique par IA avec mémoire de traduction, traitement par lots et limitation de débit. J’ai également mis en place la compression des données stockées, la diffusion sécurisée des vidéos, l’authentification Google avec gestion des refresh tokens, la mise en cache, les domaines personnalisés et le durcissement de la sécurité (protection SSRF).",
                    3: "Ce projet m’a permis de porter une application de bout en bout, de la modélisation des données jusqu’au détail des interactions. J’ai pu combiner mon goût pour les interfaces soignées avec une vraie maîtrise des architectures cloud serverless, au service d’un produit à impact.",
                },
            },
            future: "Vous serez peut-être ma prochaine expérience !",
            reachup: {
                title: "Développeur Front-end",
                descriptions: {
                    0: "En tant que développeur Full-Stack avec une forte spécialisation en développement Front-End, j’ai passé deux années à contribuer au sein d’une startup dynamique, où j’ai joué un rôle clé dans la conception et l’optimisation de l’expérience utilisateur.",
                    1: "Côté front-end, j’ai conçu et développé de nouvelles pages, composants et formulaires, en veillant à offrir une expérience fluide et responsive sur tous les appareils. J’ai pris en charge des fonctionnalités telles que le mode hors ligne, les mises à jour de l’interface, l’affichage des e-mails et la gestion des versions de l’application, tout en m’efforçant de produire un code propre, maintenable et évolutif. J’ai également amélioré certaines logiques existantes en optimisant les appels réseau et la gestion des états pour limiter les re-rendus et améliorer les performances globales.",
                    2: "Au-delà du front-end, j’ai élargi mon champ de compétences vers le back-end, en travaillant en profondeur avec AWS pour développer des pipelines de traitement de données, interagir avec des bases de données et intégrer divers systèmes. J’ai mis en œuvre des traitements par lots, des stratégies de chiffrement et des améliorations de l’infrastructure cloud, démontrant ainsi ma capacité à faire le lien entre les technologies front-end et back-end.",
                    3: "J’évolue avec aisance dans des environnements collaboratifs, j’apprécie relever des défis techniques complexes, et je suis passionné par la création d’interfaces utilisateur de qualité, qui renforcent l’engagement et les performances.",
                },
            },
            aipractice: {
                title: "Développeur Full-Stack",
                descriptions: {
                    0: "Chez AI Practice, je développe Rise-Up, une plateforme SaaS multi-tenant pour les chaînes de restaurants. Elle fournit des indicateurs opérationnels quasi en temps réel aux gérants, aux multi-franchisés, aux directeurs régionaux et aux sièges. La plateforme repose sur une seule base de code paramétrée par client : chaque client est déployé dans un environnement AWS entièrement isolé, avec son identité visuelle, ses données et ses applications.",
                    1: "Côté front-end (React 19, TypeScript, Vite, Mantine), je travaille sur deux applications web installables en PWA et traduites en cinq langues. La première est l'application Rise-Up : indicateurs de ventes, challenges entre restaurants, et un module de rapports avec catalogue, exécution à l'écran, tableaux triables, tableaux de bord et export en classeurs Excel. La seconde est un back-office d'administration : gestion des utilisateurs et des actions groupées, création guidée des comptes, groupes de permissions, périmètres définis sur l'arbre de l'organisation, journaux paginés et console de données. Ces applications partagent un socle commun qui gère l'authentification, la session, la télémétrie, les thèmes générés par client et les mises à jour du service worker.",
                    2: "Côté back-end, je développe sur une architecture serverless AWS (Lambda, API Gateway, DynamoDB avec ElectroDB, Cognito, Athena, S3, SES, CDK), décrite par un contrat OpenAPI. J'ai notamment construit le système d'abonnements aux rapports : planification, génération des fichiers, envoi par e-mail ou dépôt SFTP, suspension automatique des abonnements inutilisés et signalement des envois en échec. J'ai aussi travaillé sur le contrôle d'accès à plusieurs niveaux (rôles, appartenance aux espaces de travail, accès par application, périmètre organisationnel) et sur la publication de configurations versionnées depuis des dépôts GitHub, validées structurellement et par un contrôle SQL avant leur mise en ligne sans redéploiement.",
                    3: "Je travaille aussi sur l'outillage et la qualité : tests Vitest, tests de synthèse de l'infrastructure, scripts d'exploitation, déploiements orchestrés par client et par environnement, et un usage intensif d'agents d'IA pour le développement. Je les encadre par des plans d'implémentation, des revues de code et des règles écrites partagées.",
                    4: "Cette expérience m'a appris à faire évoluer un produit B2B exigeant, en production chez plusieurs clients. La sécurité et l'isolation des données y passent avant tout, et chaque fonctionnalité doit rester simple à utiliser pour des équipes opérationnelles sur le terrain.",
                },
            },
            title: "Expériences professionnelles",
        },
        learnMore: "Cliquez pour en apprendre plus",
        months: {
            "01": "Janvier",
            "02": "Février",
            "03": "Mars",
            "04": "Avril",
            "05": "Mai",
            "06": "Juin",
            "07": "Juillet",
            "08": "Août",
            "09": "Septembre",
            "10": "Octobre",
            "11": "Novembre",
            "12": "Décembre",
        },
        periodWithEnd: "Du {{start}} au {{end}}",
        periodWithoutEnd: "Du {{start}} jusqu'à maintenant",
        profession: "Développeur full stack",
        projects: {
            article: "Article",
            cardAlt: "Illustration du projet: {{name}}",
            links: {
                client: "Voir le code du client",
                prod: "Voir le site web",
                server: "Voir le code du serveur",
            },
            online: {
                gartic: {
                    alts: {
                        home: "Page d'accueil",
                        room: "Page de salon",
                        drawing: "Page de jeu (tour de dessin)",
                        results: "Page de résultats",
                    },
                    descriptions: {
                        "0": "J’ai réalisé ce projet pour approfondir ma compréhension des WebSockets et explorer les interactions en temps réel sur le web. Cloner le célèbre jeu Gartic Phone m’a offert un défi à la fois amusant et technique, tout en m’inspirant de références de design professionnels.",
                        "1": "Ce projet m’a permis de renforcer mes compétences en gestion de données en temps réel, logique multijoueur et synchronisation des états de jeu. L'application est entièrement responsive, même si le jeu nécessite pour l'instant l'utilisation d'une souris pour dessiner. Un seul outil de dessin et un mode de jeu sont disponibles à ce stade.",
                        "2": "Développé il y a plus de deux ans, la version déployée semble actuellement cassée. Je devrai investiguer pour la remettre en état dès que j'aurai un peu de temps.",
                    },
                    overview: "Développé afin de découvrir les web sockets, Gartic clone est une réplique assez pauvre de Gartic Phone",
                    name: "Clone de Gartic Phone",
                },

                "interpretorapp": {
                    alts: {
                        folders: "Préparation de réunion - Page des dossiers sources",
                        vocabulary: "Préparation de réunion - Page du vocabulaire généré",
                    },
                    comingSoon: {
                        "0": "Bientôt, Interpreter App fera passer la préparation des interprètes à un nouveau niveau grâce à des analyses basées sur l’IA. En traitant les fichiers de réunion via des modèles linguistiques avancés, la plateforme extraira automatiquement les concepts clés, les termes techniques, les listes d’intervenants et les sources pertinentes.",
                        "1": "Cela permettra aux interprètes de gagner du temps et de se concentrer sur l’essentiel. À partir de ces analyses générées par l’IA, l’application enrichira les préparations en récupérant automatiquement des traductions multilingues, des images des intervenants et des ressources contextuelles.",
                        "2": "C’est la prochaine étape vers un environnement de préparation intelligent et adaptatif, où les interprètes gagnent à la fois en efficacité et en compréhension approfondie.",
                    },
                    descriptions: {
                        "0": "Interpreter App est une plateforme de productivité conçue pour aider les interprètes à se préparer aux réunions avec clarté et concentration.",
                        "1": "Les utilisateurs peuvent créer des espaces de travail personnalisés avec prise en charge multilingue et codes couleur sur mesure, afin de faciliter la mémorisation et la navigation dans les documents. La plateforme permet de déposer des fichiers de réunion, d’annoter des PDF (surligner, souligner, dessiner) et de transformer des textes en ressources interactives grâce à des notes liées ou à l’ajout de termes dans un tableau de vocabulaire multilingue. Tous les éléments interactifs sont interconnectés pour une navigation fluide.",
                        "2": "Avec une interface épurée et personnalisable, thèmes clair/sombre, colonnes redimensionnables et sections déplaçables, Interpreter App s’adapte à chaque méthode de travail pour offrir un espace de préparation à la fois flexible et efficace.",
						"3": "Toutes les sessions de préparation, les termes de vocabulaire et les notes essentielles sont enregistrés et organisés dans une base de connaissances personnelle, facilitant ainsi la réutilisation du travail et le développement de l’expertise au fil du temps.",
                    },
                    name: "Interpreter App",
                    overview: "Interpreter App est une plateforme de productivité conçue pour aider les interprètes à se préparer aux réunions avec clarté et concentration",
                    videos: {
                        customisable: {
                            description: "Interpreter App propose un espace de travail personnalisable avec thèmes clair/sombre, colonnes redimensionnables et sections déplaçables",
                            title: "Espace de travail personnalisable",
                        },
                        historic: {
                            description: "L'éditeur de fichiers de Interpreter App intègre un historique des actions permettant d'annuler une modification indésirable",
                            title: "Historique des actions",
                        },
                        interractivity: {
                            description: "Permet aux utilisateurs de modifier les fichiers de réunion et de créer des notes interactives à partir de sélections de texte",
                            title: "Modification de fichiers et interactivité textuelle",
                        },
                        vocabularyFilters: {
                            description: "Tri et recherche dans le vocabulaire généré",
                            title: "Filtrer et rechercher dans le vocabulaire",
                        },
                        vocabularyOverview: {
                            description: "Ajout de termes dans le tableau de vocabulaire et possibilité de le télécharger sous forme de fichier Excel stylisé",
                            title: "Vocabulaire interactif téléchargeable",
                        },
                    },
                },
                tinyclip: {
                    alts: {
                        flappy: "Réplique de Flappy bird",
                        home: "Page d'accueil",
                        pong: "Réplique du jeu des raquettes (pong)",
                        snake: "Réplique du jeu du serpent (snake)",
                        tetris: "Réplique de Tetris",
                    },
                    descriptions: {
                        "0": "Pour améliorer mes compétences en programmation, j’ai créé quelques petits jeux que j’ai rassemblés sur un site web dédié, que j’ai appelé Tinyclip — un clin d'œil amusé au légendaire Miniclip, qui a joyeusement occupé de nombreuses heures de mon enfance.",
                        "1": "Pour le moment, le site contient le jeu du serpent, le jeu du pong, une réplique de tetris de flappy bird.",
                        "2": "Réalisé lors de mes premiers pas dans le développement web, Tinyclip a son charme… et aussi quelques bugs. La responsivité n’a pas encore été invitée à la fête — merci pour votre indulgence !"
                    },
                    name: "Tinyclip",
                    overview: "Tinyclip rassemble tous les clones de mini-jeux que j'ai développé dans le but d'améliorer mes compétences en algorithmie"
                },
            },
            screenshots: "Captures d'écran",
            title: "Mes projets en ligne",
            videos: "Vidéos",
        },
        routes: {
            aboutMe: "Perso",
            aboutWork: "Pro",
            home: "Accueil",
        },
        settings: {
            language: "Langue",
            theme: "Thème",
        },
    },
};
