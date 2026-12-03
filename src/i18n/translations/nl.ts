export const nl = {
    translation: {
        about: {
            me: {
                card: {
                    items: {
                        hobbies: "Enkele hobby's",
                        softSkills: "Soft skills",
                    },
                    title: "<default>Meer over <styled>mij</styled></default>",
                },
                description: {
                    "0": "Hallo! Ik ben een full-stack developer uit Brussel: overdag schrijf ik code en 's nachts droom ik in JavaScript. Frans is mijn moedertaal en ik spreek vloeiend Engels. Mijn Nederlands is nog niet perfect, maar ik begrijp het goed en blijf het elke dag verbeteren.",
                    "1": "In 2021 ben ik als autodidact begonnen met webontwikkeling, 's avonds na het werk, en al snel ontdekte ik daarin een nieuwe passie. Sindsdien heb ik er mijn beroep van gemaakt: eerst bij een startup, daarna aan SaaS-platformen in productie, waar ik aan alle lagen van een applicatie werkte, van de gebruikersinterface tot de cloudinfrastructuur.",
                    "2": "Ik reis graag en ontdek graag nieuwe culturen, en ik hoop ooit de kans te krijgen om in het buitenland te wonen en te werken. Naast webontwikkeling leer ik graag nieuwe dingen bij en lees ik graag filosofie.",
                    "3": "Ik ben een positief, optimistisch en dynamisch persoon, altijd klaar om nieuwe uitdagingen aan te gaan en bij te leren. Ik kijk ernaar uit om mijn vaardigheden en energie in te zetten voor een bedrijf en voor boeiende projecten.",
                },
                hobbies: {
                    code: "Programmeren",
                    others: "En nog veel meer!",
                    pop: "Videogames & manga's",
                    title: "Ontdek mijn interesses...",
                    travel: "Reizen",
                },
                title: "<default>Over <styled>mij</styled></default>",
            },
            title: "Als je meer wilt weten...",
            work: {
                card: {
                    items: {
                        experience: "Werkervaring",
                        projects: "Persoonlijke projecten",
                        stack: "Technische stack",
                    },
                    title: "<default>Meer over <styled>mijn werk</styled></default>",
                },
                title: "<default>Over <styled>mijn werk</styled></default>",
            },
        },
        contact: {
            curriculum: "Download mijn cv",
            inputs: {
                email: "E-mail",
                message: "Bericht",
                name: "Naam",
                submit: "Versturen",
            },
            notifications: {
                error: {
                    message: "<default>Oeps.. Neem gerust contact met me op via <strong>hadriensmet96@gmail.com</strong> of via LinkedIn 😊",
                    title: "Er is een fout opgetreden bij het versturen van de e-mail",
                },
                success: {
                    message: "Bedankt voor je bericht! Ik probeer je zo snel mogelijk te antwoorden 😊",
                    title: "E-mail succesvol verstuurd",
                },
            },
            subtitle: "Neem contact met me op via e-mail of sociale media",
            title: "Zin om samen te werken?",
        },
        experiences: {
            ffg: {
                title: "Full-Stack Developer",
                descriptions: {
                    0: "Bij Funds for Good heb ik drie maanden meegewerkt aan de ontwikkeling van FFG Impact, een multi-tenant SaaS-applicatie (web en PWA) waarmee gebruikers de sociale impactprojecten kunnen ontdekken die door de stichting worden ondersteund. Ik werkte aan alle lagen van het product, van de gebruikersinterface tot de AWS-infrastructuur.",
                    1: "Aan de front-end (React, TypeScript, Mantine) ontwierp ik de ervaring om projecten te ontdekken: een interactieve Google Maps-kaart met clustering en automatische kadrering, een lijstweergave en mobielvriendelijke schuifpanelen, combineerbare filters, een zoekbalk met suggesties (ook op postcode), favorieten en delen via sociale media. Ik maakte de applicatie installeerbaar als PWA (QR-code, specifieke iOS-flow, updatemeldingen) en meertalig (Frans, Nederlands, Engels). Daarnaast ontwikkelde ik een admin-backoffice: een analytisch dashboard dat naar Excel geëxporteerd kan worden, opvolging van geplande taken, en beheer van content, video's en vertalingen.",
                    2: "Aan de back-end bouwde ik op AWS (Lambda, DynamoDB, S3, CloudFront, API Gateway, CDK) de pipeline die de projecten synchroniseert vanuit de Wikiflow-API. Die detecteert wijzigingen en verwijderingen via deterministische hashing, beschermt zich tegen timeouts en gelijktijdige uitvoeringen, en bevat een module voor automatische AI-vertaling met vertaalgeheugen, batchverwerking en rate limiting. Ik implementeerde ook de compressie van opgeslagen data, het beveiligd aanbieden van video's, Google-authenticatie met beheer van refresh tokens, caching, custom domeinen en extra beveiliging (SSRF-bescherming).",
                    3: "Dankzij dit project kon ik een applicatie van begin tot eind dragen, van datamodellering tot de kleinste details van de interacties. Ik kon mijn liefde voor verzorgde interfaces combineren met een stevige beheersing van serverless cloudarchitecturen, ten dienste van een product met impact.",
                },
            },
            future: "Misschien word jij mijn volgende ervaring!",
            reachup: {
                title: "Front-end developer",
                descriptions: {
                    0: "Als Full-Stack Developer met een sterke specialisatie in Front-End heb ik twee jaar bijgedragen aan een dynamische startup, waar ik een sleutelrol speelde in het ontwerpen en optimaliseren van de gebruikerservaring.",
                    1: "Aan de front-end ontwierp en ontwikkelde ik nieuwe pagina's, componenten en formulieren, met oog voor een vlotte en responsieve ervaring op alle toestellen. Ik nam functionaliteiten op me zoals de offlinemodus, UI-updates, de weergave van e-mails en het versiebeheer van de applicatie, steeds met als doel propere, onderhoudbare en schaalbare code. Ik verbeterde ook bestaande logica door netwerkaanroepen en state management te optimaliseren, om onnodige re-renders te beperken en de algemene performantie te verbeteren.",
                    2: "Naast de front-end breidde ik mijn vaardigheden uit naar de back-end, waarbij ik intensief met AWS werkte om dataverwerkingspipelines te ontwikkelen, met databases te communiceren en verschillende systemen te integreren. Ik implementeerde batchverwerking, encryptiestrategieën en verbeteringen aan de cloudinfrastructuur, wat aantoont dat ik de brug kan slaan tussen front-end- en back-endtechnologieën.",
                    3: "Ik voel me goed in een samenwerkingsomgeving, ga graag complexe technische uitdagingen aan en ben gepassioneerd door het bouwen van kwalitatieve gebruikersinterfaces die de betrokkenheid en de performantie versterken.",
                },
            },
            aipractice: {
                title: "Full-Stack Developer",
                descriptions: {
                    0: "Bij AI Practice ontwikkel ik Rise-Up, een multi-tenant SaaS-platform voor restaurantketens. Het levert bijna realtime operationele indicatoren aan restaurantmanagers, multifranchisenemers, regiodirecteurs en hoofdkantoren. Het platform draait op één codebase die per klant wordt geconfigureerd: elke klant wordt uitgerold in een volledig geïsoleerde AWS-omgeving, met een eigen huisstijl, eigen data en eigen applicaties.",
                    1: "Aan de front-end (React 19, TypeScript, Vite, Mantine) werk ik aan twee webapplicaties die als PWA installeerbaar zijn en in vijf talen vertaald zijn. De eerste is de Rise-Up-app zelf: verkoopcijfers, challenges tussen restaurants en een rapportagemodule met catalogus, uitvoering op het scherm, sorteerbare tabellen, dashboards en export naar Excel-werkmappen. De tweede is een admin-backoffice: gebruikersbeheer en bulkacties, begeleide aanmaak van accounts, rechtengroepen, scopes op basis van de organisatiestructuur, gepagineerde logboeken en een dataconsole. Beide applicaties delen een gemeenschappelijke basis voor authenticatie, sessies, telemetrie, per klant gegenereerde thema's en updates van de service worker.",
                    2: "Aan de back-end ontwikkel ik op een serverless AWS-architectuur (Lambda, API Gateway, DynamoDB met ElectroDB, Cognito, Athena, S3, SES, CDK), beschreven door een OpenAPI-contract. Zo bouwde ik onder meer het abonnementssysteem voor rapporten: planning, generatie van de bestanden, verzending per e-mail of via SFTP, automatische opschorting van ongebruikte abonnementen en melding van mislukte verzendingen. Ik werkte ook aan toegangscontrole op meerdere niveaus (rollen, lidmaatschap van werkruimtes, toegang per applicatie, organisatorische scope) en aan het publiceren van geversioneerde configuraties vanuit GitHub-repositories, die structureel en via een SQL-controle worden gevalideerd voordat ze zonder herdeployment live gaan.",
                    3: "Daarnaast werk ik aan tooling en kwaliteit: Vitest-tests, synthesetests van de infrastructuur, operationele scripts, deployments georkestreerd per klant en per omgeving, en intensief gebruik van AI-agents bij de ontwikkeling, die ik begeleid met implementatieplannen, code reviews en gedeelde geschreven regels.",
                    4: "Deze ervaring leerde me hoe je een veeleisend B2B-product laat evolueren dat bij meerdere klanten in productie draait, waar beveiliging en isolatie van data voorop staan en elke functionaliteit eenvoudig moet blijven voor operationele teams op het terrein.",
                },
            },
            title: "Werkervaring",
        },
        learnMore: "Klik voor meer info",
        months: {
            "01": "januari",
            "02": "februari",
            "03": "maart",
            "04": "april",
            "05": "mei",
            "06": "juni",
            "07": "juli",
            "08": "augustus",
            "09": "september",
            "10": "oktober",
            "11": "november",
            "12": "december",
        },
        periodWithEnd: "Van {{start}} tot {{end}}",
        periodWithoutEnd: "Van {{start}} tot nu",
        profession: "Full stack developer",
        projects: {
            article: "Artikel",
            cardAlt: "Illustratie van het project: {{name}}",
            links: {
                client: "Bekijk de clientcode",
                prod: "Bekijk de website",
                server: "Bekijk de servercode",
            },
            online: {
                gartic: {
                    alts: {
                        home: "Startpagina",
                        room: "Lobbypagina",
                        drawing: "Spelpagina (tekenronde)",
                        results: "Resultatenpagina",
                    },
                    descriptions: {
                        "0": "Ik heb dit project gemaakt om mijn kennis van WebSockets te verdiepen en realtime interacties op het web te verkennen. Het klonen van het populaire spel Gartic Phone was een leuke en technisch uitdagende manier om mijn grenzen te verleggen, met professioneel design als inspiratie.",
                        "1": "Dankzij dit project versterkte ik mijn vaardigheden in het beheren van realtime data, multiplayerlogica en het synchroniseren van de spelstatus. De applicatie is volledig responsief, al is voorlopig een muis nodig om te tekenen. Er zijn momenteel één tekentool en één spelmodus beschikbaar.",
                        "2": "Dit project werd meer dan twee jaar geleden ontwikkeld en de online versie lijkt momenteel niet te werken. Ik zal het onderzoeken en herstellen zodra ik er tijd voor vind.",
                    },
                    name: "Gartic Phone-kloon",
                    overview: "Gartic Clone werd ontwikkeld om WebSockets te verkennen en is een vrij eenvoudige replica van Gartic Phone",
                },
                "interpretorapp": {
                    alts: {
                        folders: "Voorbereiding van een vergadering - Scherm met bronmappen",
                        vocabulary: "Voorbereiding van een vergadering - Scherm met gegenereerde woordenlijst",
                    },
                    comingSoon: {
                        "0": "Binnenkort tilt Interpreter App de voorbereiding van tolken naar een hoger niveau dankzij AI-gestuurde analyses. Door vergaderdocumenten te verwerken met geavanceerde taalmodellen, haalt het platform automatisch kernbegrippen, vaktermen, sprekerslijsten en relevante bronnen eruit.",
                        "1": "Zo besparen tolken tijd en kunnen ze zich concentreren op wat echt telt. Op basis van deze AI-analyses verrijkt Interpreter App de voorbereiding door automatisch meertalige vertalingen, foto's van sprekers en contextuele bronnen op te halen.",
                        "2": "Dit is de volgende stap naar een slimme, adaptieve voorbereidingsomgeving waarin tolken zowel efficiënter werken als dieper inzicht krijgen.",
                    },
                    descriptions: {
                        "0": "Interpreter App is een productiviteitsplatform dat tolken helpt om zich met focus en duidelijkheid voor te bereiden op vergaderingen.",
                        "1": "Gebruikers maken gepersonaliseerde werkruimtes aan met meertalige ondersteuning en eigen kleurcodes, om het onthouden en het navigeren door documenten te vergemakkelijken. Op het platform kunnen tolken vergaderdocumenten uploaden, pdf's annoteren (markeren, onderstrepen, tekenen) en teksten omzetten in interactieve bronnen door gekoppelde notities te maken of termen toe te voegen aan een meertalige woordenlijst. Alle interactieve elementen zijn met elkaar verbonden voor een vlotte navigatie.",
                        "2": "Met een strakke, aanpasbare interface (licht/donker thema, aanpasbare kolommen en verplaatsbare secties) past Interpreter App zich aan de werkwijze van elke tolk aan, voor een voorbereidingsruimte die zowel flexibel als efficiënt is.",
                        "3": "Alle voorbereidingssessies, woordenlijsttermen en belangrijke notities worden bewaard en geordend in een persoonlijke kennisbank, zodat tolken hun werk eenvoudig kunnen hergebruiken en na verloop van tijd hun expertise kunnen opbouwen.",
                    },
                    name: "Interpreter App",
                    overview: "Interpreter App is een productiviteitsplatform dat tolken helpt om zich met focus en duidelijkheid voor te bereiden op vergaderingen",
                    videos: {
                        customisable: {
                            description: "Interpreter App biedt een aanpasbare werkruimte met licht en donker thema, aanpasbare kolommen en verplaatsbare secties",
                            title: "Aanpasbare werkruimte",
                        },
                        historic: {
                            description: "De documenteditor van Interpreter App bevat een actiegeschiedenis waarmee je een ongewenste wijziging ongedaan kunt maken",
                            title: "Actiegeschiedenis",
                        },
                        interractivity: {
                            description: "Gebruikers kunnen hun vergaderdocumenten aanpassen en interactieve notities maken op basis van een tekstselectie",
                            title: "Documenten bewerken en interactieve tekst",
                        },
                        vocabularyFilters: {
                            description: "Sorteren en zoeken in de gegenereerde woordenlijst",
                            title: "Zoeken en sorteren in de woordenlijst",
                        },
                        vocabularyOverview: {
                            description: "Tekstselecties toevoegen aan de woordenlijst en die downloaden als opgemaakt Excel-bestand",
                            title: "Interactieve woordenlijst om te downloaden",
                        },
                    },
                },
                tinyclip: {
                    alts: {
                        flappy: "Kloon van Flappy Bird",
                        home: "Startpagina",
                        pong: "Kloon van Pong",
                        snake: "Kloon van Snake",
                        tetris: "Kloon van Tetris",
                    },
                    descriptions: {
                        "0": "Om mijn programmeervaardigheden aan te scherpen, bouwde ik een paar kleine spelletjes en bracht ik ze samen op een eigen website die ik Tinyclip noemde: een knipoog naar het legendarische Miniclip, dat vele uren van mijn jeugd heeft opgeslokt.",
                        "1": "Voorlopig bevat de site Snake, Pong, een kloon van Tetris en een kloon van Flappy Bird.",
                        "2": "Tinyclip werd gemaakt tijdens mijn eerste stappen in webontwikkeling en heeft zijn charme… en ook een paar bugs. Responsiviteit was nog niet uitgenodigd op het feest, dus wees mild!",
                    },
                    name: "Tinyclip",
                    overview: "Tinyclip bundelt alle minigame-klonen die ik ontwikkelde om mijn algoritmische vaardigheden aan te scherpen",
                },
            },
            screenshots: "Screenshots",
            title: "Mijn online projecten",
            videos: "Video's",
        },
        routes: {
            aboutMe: "Over mij",
            aboutWork: "Mijn werk",
            home: "Home",
        },
        settings: {
            language: "Taal",
            theme: "Thema",
        },
    },
};
