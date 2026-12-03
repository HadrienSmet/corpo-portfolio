export const en = {
    translation: {
        about: {
            me: {
                card: {
                    items: {
                        hobbies: "Some hobbies",
                        softSkills: "Soft skills",
                    },
                    title: "<default>More about <styled>me</styled></default>",
                },
                description: {
                    "0": "Hey there! I'm a full-stack developer based in Brussels, where I code by day and dream in JavaScript by night. French is my native language, but I’m fluent in English and can understand Dutch pretty well too.",
                    "1": "I started teaching myself web development in 2021, studying in the evenings after work, and quickly discovered a new passion. Since then, I've turned it into my career: first at a startup, then on SaaS platforms running in production, working across every layer of an application, from the user interface to the cloud infrastructure.",
                    "2": "I love traveling and discovering new cultures, and I hope to have the opportunity to live and work abroad one day. In addition to web development, I enjoy learning new things, and reading philosophy.",
                    "3": "I am a positive, optimistic, and dynamic person, always ready to tackle new challenges and learn new things. I am excited to use my skills and enthusiasm to serve a company and work on exciting projects.",
                },
                hobbies: {
                    code: "Coding",
                    others: "And many other things!",
                    pop: "Video games & mangas",
                    title: "Learn more about my hobbies...",
                    travel: "Travelling",
                },
                title: "<default>About <styled>me</styled></default>",
            },
            title: "If you want to learn",
            work: {
                card: {
                    items: {
                        experience: "Professionnal experiences",
                        projects: "Personnal projects",
                        stack: "Technical stack",
                    },
                    title: "<default>More about <styled>my work</styled></default>",
                },
                title: "<default>About <styled>my work</styled></default>",
            },
        },
        contact: {
            curriculum: "Download my cv",
            inputs: {
                email: "Email",
                message: "Message",
                name: "Name",
                submit: "Send",
            },
            notifications: {
                error: {
                    message: "<default>Oops.. Feel free to contact me at <strong>hadriensmet96@gmail.com</strong> or via LinkedIn 😊",
                    title: "An error occurred while sending the email"
                },
                success: {
                    message: "Thank you for your consideration! I’ll do my best to get back to you as soon as possible 😊",
                    title: "Email successfully send"
                },
            },
            subtitle: "Get in touch with me via social media or mail",
            title: "Do you want to work together?",
        },
        experiences: {
            ffg: {
                title: "Full-Stack Developer",
                descriptions: {
                    0: "At Funds for Good, I spent three months contributing to the development of FFG Impact, a multi-tenant SaaS application (web and PWA) that lets users discover the social impact projects supported by the foundation. I worked across every layer of the product, from the user interface all the way to the AWS infrastructure.",
                    1: "On the front end (React, TypeScript, Mantine), I designed the project discovery experience: an interactive Google Maps view with clustering and automatic framing, a list view and mobile-friendly sliding panels, combinable filters, a search bar with suggestions (including by postal code), favorites and social media sharing. I made the app installable as a PWA (QR code, dedicated iOS flow, update notifications) and multilingual (French, Dutch, English). I also built an admin back office: an analytics dashboard exportable to Excel, scheduled task monitoring, and management of content, videos and translations.",
                    2: "On the back end, I built on AWS (Lambda, DynamoDB, S3, CloudFront, API Gateway, CDK) the pipeline that synchronizes projects from the Wikiflow API. It detects changes and deletions using deterministic hashing, guards against timeouts and concurrent executions, and includes an AI-powered automatic translation module with translation memory, batch processing and rate limiting. I also implemented compression of stored data, secure video delivery, Google authentication with refresh token handling, caching, custom domains and security hardening (SSRF protection).",
                    3: "This project allowed me to take an application from end to end, from data modeling down to the finest interaction details. I was able to combine my taste for polished interfaces with solid command of serverless cloud architectures, in service of an impact-driven product.",
                },
            },
            future: "You might be the next one!",
            reachup: {
                title: "Front-end developer",
                descriptions: {
                    0: "As a Full-Stack Developer with a strong emphasis on Front-End Development, I spent two years contributing to a fast-paced startup, where I played a key role in shaping and optimizing the user experience.",
                    1: "On the front end, I designed and implemented new pages, components, and forms, ensuring a smooth and responsive experience across devices. I handled offline functionality, UI updates, email displays, and application versioning, always striving for clean, maintainable, and scalable code. I also improved existing logic by optimizing data fetching and state management, reducing unnecessary renders and network calls to enhance overall performance.",
                    2: "Beyond front-end, I expanded my expertise into the back-end, working extensively with AWS to develop data processing pipelines, database interactions, and system integrations. I implemented batch processing, encryption strategies, and cloud infrastructure improvements, showcasing my ability to bridge the gap between front-end and back-end technologies.",
                    3: "I thrive in collaborative environments, enjoy tackling complex technical challenges, and am passionate about delivering high-quality user interfaces that enhance engagement and performance.",
                },
            },
            aipractice: {
                title: "Full-Stack Developer",
                descriptions: {
                    0: "At AI Practice, I am developing Rise-Up, a multi-tenant SaaS platform for restaurant chains. It provides near real-time operational metrics to restaurant managers, multi-unit franchisees, regional directors and headquarters. The platform runs on a single codebase configured per client: each client is deployed in a fully isolated AWS environment, with its own branding, data and applications.",
                    1: "On the front end (React 19, TypeScript, Vite, Mantine), I work on two web applications that are installable as PWAs and translated into five languages. The first is the Rise-Up app itself: sales metrics, challenges between restaurants, and a reporting module with a catalog, on-screen execution, sortable tables, dashboards and export to Excel workbooks. The second is an admin back office: user management and bulk actions, guided account creation, permission groups, scopes defined on the organization tree, paginated logs and a data console. Both applications share a common foundation that handles authentication, sessions, telemetry, per-client generated themes and service worker updates.",
                    2: "On the back end, I build on a serverless AWS architecture (Lambda, API Gateway, DynamoDB with ElectroDB, Cognito, Athena, S3, SES, CDK) described by an OpenAPI contract. Among other things, I built the report subscription system: scheduling, file generation, delivery by email or SFTP upload, automatic suspension of unused subscriptions and reporting of failed deliveries. I also worked on multi-level access control (roles, workspace membership, per-application access, organizational scope) and on publishing versioned configurations from GitHub repositories, validated structurally and through an SQL check before going live without redeployment.",
                    3: "I also work on tooling and quality: Vitest tests, infrastructure synthesis tests, operations scripts, deployments orchestrated per client and per environment, and extensive use of AI agents for development, which I guide with implementation plans, code reviews and shared written rules.",
                    4: "This experience has taught me how to evolve a demanding B2B product running in production for several clients, where security and data isolation come first and every feature has to stay simple to use for operational teams in the field.",
                },
            },
            title: "Professionnal experiences",
        },
        learnMore: "Click to learn more",
        months: {
            "01": "January",
            "02": "February",
            "03": "March",
            "04": "April",
            "05": "May",
            "06": "June",
            "07": "July",
            "08": "August",
            "09": "September",
            "10": "October",
            "11": "November",
            "12": "December",
        },
        periodWithEnd: "From {{start}} to {{end}}",
        periodWithoutEnd: "From {{start}} until now",
        profession: "Full stack developer",
        projects: {
            article: "Article",
            cardAlt: "Illustration of the projet: {{name}}",
            links: {
                client: "See the client code",
                prod: "See the website",
                server: "See the server code",
            },
            online: {
                gartic: {
                    alts: {
                        home: "Home Page",
                        room: "Room Page",
                        drawing: "Game Page (drawing round)",
                        results: "Results Page",
                    },
                    descriptions: {
                        "0": "I created this project to deepen my understanding of WebSockets and explore real-time interactions on the web. Cloning the popular game Gartic Phone offered a fun and technically challenging way to push my limits, while also working with professional-grade design inspiration.",
                        "1": "This project helped me strengthen my skills in managing real-time data, multiplayer logic, and game state synchronization. The app is fully responsive, though gameplay currently requires a mouse for drawing. For now, there is one drawing tool and a single game mode available.",
                        "2": "Developed more than two years ago, the deployed seams to be currently broken. I will have to investigate to restore it once I'll find the time"
                    },
                    name: "Cloned Gartic Phone",
                    overview: "Developed as a way to explore web sockets, Gartic Clone is a fairly simple replica of Gartic Phone"
                },
                "interpretorapp": {
                   alts: {
                        folders: "Meeting preparation - Source folders screen",
                        vocabulary: "Meeting preparation - Generated vocabulary screen",
                    },
                    comingSoon: {
                        "0": "Soon, Interpreter App will take interpreter preparation to the next level with AI-driven insights. By processing meeting files through advanced language models, this platform will automatically extract key concepts, technical terms, speaker lists, and relevant sources.",
                        "1": "This will help interpreters save time and focus on what matters. From these AI-generated insights, Interpreter App will enrich preparations by automatically retrieving multilingual translations, speaker images, and contextual resources.",
                        "2": "This is the next step in creating a smart, adaptive preparation environment where interpreters gain both efficiency and deep understanding."
                    },
                    descriptions: {
                        "0": "Interpreter App is a productivity platform designed to help interpreters prepare for meetings with focus and clarity.",
                        "1": "Users create custom workspaces with multilingual support and personalized color codes to enhance memorization and document navigation. The platform lets interpreters upload meeting files, annotate PDFs (highlight, underline, draw), and turn texts into interactive resources by creating linked notes or adding terms to a multilingual vocabulary table. All interactive elements are cross-referenced for seamless navigation.",
                        "2": "With a clean, customizable interface—dark/light themes, resizable columns, and draggable sections—Interpretor App adapts to each interpreter's workflow, creating a preparation space that's both flexible and efficient.",
						"3": "All preparation sessions, vocabulary terms, and essential notes are saved and organized in a personal knowledge base, making it easy for interpreters to reuse their work and build expertise over time.",
                    },
                    name: "Interpreter App",
                    overview: "Interpreter App is a productivity platform designed to help interpreters prepare for meetings with focus and clarity",
                    videos: {
                        customisable: {
                            description: "Interpreter App is a customisable workspace including dark and light theming, redimensionable columns and draggable sections",
                            title: "Customisable workspace",
                        },
                        historic: {
                            description: "Interpreter App files editor includes an actions historic to allow to remove an unwanted modification",
                            title: "Actions historic",
                        },
                        interractivity: {
                            description: "Allowing the users to update their meeting files and to create interactive notes based on text selection",
                            title: "File Update and text interactivity",
                        },
                        vocabularyFilters: {
                            description: "Sorting and searching in the generated vocabulary",
                            title: "Search and sort in vocabulary",
                        },
                        vocabularyOverview: {
                            description: "Pushing text selection in vocabulary table and allowing to download the vocabulary table as a stylized excell file",
                            title: "Interactive vocabulary that you can download",
                        },
                    }
                },
                tinyclip: {
                    alts: {
                        flappy: "Flappy bird's clone",
                        home: "Home page",
                        pong: "Pong's clone",
                        snake: "Snake's clone",
                        tetris: "Tetris's clone",
                    },
                    descriptions: {
                        "0": "To sharpen my programming skills, I built a few small games and brought them together on a dedicated website I named Tinyclip—a playful nod to the legendary Miniclip, which happily devoured many hours of my childhood.",
                        "1": "For now, the site includes a snake game, pong game, a clone of tetris and flappy bird.",
                        "2": "Built during my first steps into web development, Tinyclip is full of charm… and a few bugs. Responsiveness wasn’t invited to the party either — please be kind!"
                    },
                    name: "Tinyclip",
                    overview: "Gathers all the min-games clones I developed to sharpen my algorithmic skills"
                },
            },
            screenshots: "Screenshots",
            title: "My online projects",
            videos: "Videos",
        },
        routes: {
            aboutMe: "About me",
            aboutWork: "About my work",
            home: "Home",
        },
        settings: {
            language: "Language",
            theme: "Theme",
        },
    },
};
