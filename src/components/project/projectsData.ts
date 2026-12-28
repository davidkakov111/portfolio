type Project = {
    title: string;
    description: string;
    descriptionHtml: string;
    slug: string;
    image: string;
    tags: string[];
    techStack: string[];
    link: string;
    code: {link: string, label: string}[];
    isGame: boolean;
};

export const projects: Project[] = [
    {
        title: "Satellite Tester Application",
        description: "Built a tester application for satellite on-board computer hardware. Architected and developed its Dockerized TypeScript/Node.js microservices and Next.js frontend, working across requirements, implementation, documentation, testing and V&V.",
        descriptionHtml: `
            <p>
                <strong>Satellite Tester Application</strong> is a platform for testing satellite on-board computer hardware. Operators use it to run and monitor tests on directly connected hardware and to record the results. It was built to be compatible with an existing Software Validation Facility.
            </p>

            <h4>Architecture</h4>
            <ul>
                <li>TypeScript and Node.js microservices communicating through a message bus.</li>
                <li>Next.js (React) operator interface.</li>
                <li>PostgreSQL with TimescaleDB for test events and measurements, accessed through Prisma.</li>
                <li>Keycloak authentication.</li>
                <li>Dockerized services.</li>
            </ul>

            <h4>My Role & Contributions</h4>
            <ul>
                <li>Architected and built the host-side platform as a full-stack developer.</li>
                <li>Implemented the backend microservices, operator interface and communication with the connected hardware.</li>
                <li>Developed the platform for compatibility with the existing Software Validation Facility.</li>
                <li>Handled requirements and technical documentation according to the applicable ECSS standards.</li>
                <li>Worked across the full development lifecycle, including testing and V&V activities.</li>
            </ul>
        `,
        slug: "satellite-tester-application",
        image: "/satellite-tester.webp",
        tags: ["TypeScript", "Next.js", "Node.js", "PostgreSQL"],
        techStack: ["TypeScript", "Node.js", "Next.js", "React", "NATS", "Protocol Buffers", "PostgreSQL", "TimescaleDB", "Prisma", "Keycloak", "Docker"],
        link: "https://www.skyint.io/projects/grtest-modular-test-system",
        code: [],
        isGame: false,
    },
    {
        title: "Environmental Lab Automation",
        description: "Manual lab workflows caused delays and inefficiencies in processing environmental data. I built a full-stack web platform that automated data entry, report generation, and analytics, reducing processing time by 50% and enabling real-time pollution monitoring for faster, data-driven decision-making.",
        descriptionHtml: `
            <p>
                <strong>Environmental Lab Automation</strong> addresses inefficiencies in manual lab data management. 
                By automating data collection, Excel imports, and DOCX report generation, it cut reporting and processing time by <strong>50%</strong> 
                while providing real-time dashboards for environmental monitoring.
            </p>
            <h4>My Role</h4>
            <ul>
                <li>Architected and built the full-stack platform end-to-end, including database, backend, and frontend, using Next.js (React - Node.js) and PostgreSQL.</li>
                <li>Designed the database and server to handle multiple workflow types, including form-based data entry and adapter-based imports, storing diverse lab data with complex relationships.</li>
                <li>Implemented automated report generation in official DOCX formats by dynamically patching templates with database content, ensuring compliance and saving manual effort.</li>
                <li>Developed real-time dashboards with advanced statistics and visualizations to provide actionable insights on pollution and lab performance.</li>
                <li>Delivered a fully automated, scalable system that reduced manual reporting and data processing by over 50%, enabling faster, data-driven decisions.</li>
            </ul>
        `,
        slug: 'environmental-lab-automation',
        image: "/metrix.webp", 
        tags: ["Next.js", "PostgreSQL"],
        techStack: ["Next.js", "React", "Node.js", "PostgreSQL", "Prisma", "Docker"],
        link: "https://www.skyint.io/projects/intergeo-metrix",
        code: [],
        isGame: false,
    },
    {
        title: "AI Document Generator",
        description: "Built an AI-assisted document generation system that transforms technical requirements into structured engineering documents, reducing hours of repetitive manual work while maintaining a consistent document structure. Designed for ECSS-compliant aerospace documentation, but based on techniques applicable to large-scale document automation.",
        descriptionHtml: `
            <p>
                <strong>AI Document Generator</strong> is an AI-powered platform that automates the creation of structured engineering documentation from technical proposals and Statements of Work. Rather than relying on a single LLM prompt, it uses a multi-stage AI pipeline to generate consistent, review-ready document foundations while overcoming common long-context limitations of large language models.
            </p>

            <h4>Problem</h4>
            <p>
                Large engineering projects require extensive technical documentation that is time-consuming and repetitive to produce manually. Creating ECSS-compliant documents requires extracting information from multiple sources while maintaining strict document structure, terminology, and consistency throughout hundreds of pages.
            </p>

            <h4>Solution</h4>
            <ul>
                <li>Automated generation of structured engineering document foundations from project proposals and Statements of Work.</li>
                <li>Multi-stage AI workflow that extracts, structures, and generates document sections independently.</li>
                <li>Programmatic document assembly to enforce deterministic document structure and consistency.</li>
                <li>Automatic identification of missing or low-confidence information instead of generating unsupported content.</li>
                <li>Designed to significantly reduce repetitive documentation work while keeping engineers in control of the final review.</li>
            </ul>

            <h4>Technical Challenges</h4>
            <ul>
                <li>Processing documents that exceed a single LLM context window.</li>
                <li>Designing a scalable multi-stage AI pipeline instead of relying on a single prompt.</li>
                <li>Building a structured intermediate representation to maintain consistency across generated sections.</li>
                <li>Breaking document generation into focused AI stages to reduce hallucinations.</li>
                <li>Generating deterministic, review-ready engineering documentation through code-driven assembly.</li>
            </ul>

            <h4>My Role & Contributions</h4>
            <ul>
                <li>Designed and developed the complete platform end-to-end, including backend architecture, AI workflow orchestration, and document generation pipeline.</li>
                <li>Architected a multi-stage AI system for long-document processing, structured data extraction, and section-by-section document generation.</li>
                <li>Implemented programmatic document assembly to guarantee consistent structure instead of relying solely on LLM output.</li>
                <li>Built a robust workflow capable of handling complex engineering documentation while minimizing AI context limitations and hallucinations.</li>
            </ul>
        `,
        slug: "ai-document-generator",
        image: "/ecss-doc-gen.webp",
        tags: ["AI", "React", "Node.js", "PostgreSQL"],
        techStack: ["LLMs", "TypeScript", "React", "Node.js", "Prompt Engineering", "Document Processing", "PostgreSQL"],
        link: "https://ecssdoc.vercel.app",
        code: [],
        isGame: false,
    },
    {
        title: "Million Dollar Memecoins",
        description: "Million Dollar Memecoins lets memecoin projects showcase their tokens on a 1000×1000 interactive pixel grid across multiple blockchains. Combining the viral concept of the Million Dollar Homepage with memecoin hype, it drives visibility, engagement, and liquidity while offering a playful, gamified experience. Developed as an Upwork client project, delivered end-to-end.",
        descriptionHtml: `
            <p>
                <strong>Million Dollar Memecoins</strong> is a multichain Web3 platform for memecoin owners to advertise tokens via a 1000×1000 interactive pixel grid. Users can display logos, taglines, and links, with optional NFT minting as permanent Soulbound Tokens on Ethereum, Solana, and BSC.
            </p>

            <h4>Problem / Opportunity</h4>
            <p>
                Memecoin projects struggle for visibility, community engagement, and liquidity in a crowded market. Existing platforms lack a gamified, viral way to showcase tokens.
            </p>

            <h4>Solution</h4>
            <ul>
                <li>Interactive pixel grid for purchasing ad spaces.</li>
                <li>Multichain NFT minting (ETH, SOL, BSC) as Soulbound Tokens.</li>
                <li>Secure crypto (Nowpayments) and card (Paystack) payments.</li>
                <li>Gamified onboarding with live previews.</li>
                <li>Admin dashboard for tracking purchases, payments, and NFT minting.</li>
            </ul>

            <h4>Impact & Value</h4>
            <ul>
                <li>Boosts recognition, liquidity, and engagement for memecoin projects.</li>
                <li>Enables viral marketing via shareable pixel spaces.</li>
                <li>Ensures trust and transparency with blockchain-backed ownership.</li>
                <li>Generates up to a million dollars in revenue for the platform owner through pixel sales.</li>
            </ul>

            <h4>My Role & Contributions</h4>
            <ul>
                <li>Delivered the platform end-to-end for an Upwork client: Node.js + React frontend with interactive pixel grid, live previews, and registration via Web3 wallets, social auth, or email/password.</li>
                <li>Integrated multichain Web3 NFT minting as Soulbound Tokens on Ethereum, Solana, and BSC.</li>
                <li>Built secure, scalable payment flows with automated receipts and admin tracking.</li>
                <li>Produced a polished platform combining gamification, viral marketing potential, and blockchain-backed ownership.</li>
            </ul>
        `,
        slug: 'million-dollar-memecoins',
        image: "/million-dollar-memecoins.webp",
        tags: ["React", "Node.js", "PostgreSQL", "Web3"],
        techStack: ["React", "Node.js", "TypeScript", "Web3.js", "Metaplex", "Ethers", "thirdweb", "tronweb", "Ethereum", "Solana", "BSC", "Tron", "NFT", "Paystack", "Nowpayments", "PostgreSQL"],
        link: "https://milliondollarmemecoins.com/",
        code: [],
        isGame: false,
    },
    {
        title: "ChainPortal",
        description: "Users managing NFTs and tokens across multiple blockchains faced high fees and the hassle of using different platforms. ChainPortal solves this by unifying asset management into one platform, enabling seamless minting and tracking across chains with real-time transparency. Built with Angular, NestJS, PostgreSQL, and Docker for scalability, and automated with CI/CD, it ensures efficient, secure, and cost-effective Web3 asset creation.",
        descriptionHtml: `
            <p>
                <strong>ChainPortal</strong> is a multi-chain NFT & token management platform built with 
                <strong>Angular</strong> (frontend), <strong>Nest.js</strong> on <strong>Node.js</strong> (backend), and 
                <strong>PostgreSQL</strong>. Users managing assets across multiple blockchains faced high fees and the hassle of using different platforms. 
                ChainPortal solves this by providing a unified platform with a simple, guided UX, real-time transparency, and scalability. 
                Currently supports <strong>Ethereum</strong> and <strong>Solana</strong>, with additional chains and bridging on the roadmap.
            </p>

            <h4>What Users Can Do</h4>
            <ul>
                <li><strong>Mint NFTs or Tokens</strong> via a clear, step-by-step flow, reducing time spent switching platforms and lowering transaction errors.</li>
                <li><strong>Track progress in real time</strong> using WebSocket updates (payment validation, IPFS upload, mint confirmation) for transparency and trust.</li>
                <li><strong>View transaction history</strong> for full record-keeping and financial confidence.</li>
                <li><strong>Authenticate with a wallet</strong> (decentralized sign-in, no passwords) for simplified and secure access.</li>
            </ul>

            <h4>Architecture & DevOps</h4>
            <ul>
                <li><strong>Backend Dockerized</strong> with persistent PostgreSQL storage to ensure data integrity, reliability, and scalability.</li>
                <li><strong>CI/CD pipeline</strong> auto-deploys to a VPS on push to the designated branch for fast, consistent, and zero-downtime releases.</li>
                <li>Efficient Web3 integrations optimized for <strong>high-volume transactions</strong>, reducing operational costs.</li>
            </ul>

            <h4>Security & Transparency</h4>
            <ul>
                <li>End-to-end status visibility via <strong>WebSocket</strong> events with human-readable explanations, increasing user trust.</li>
                <li>Clear step-by-step feedback to ensure a financial-grade, reliable experience.</li>
            </ul>

            <h4>Monetization & Impact</h4>
            <p>
                By automating minting and transaction management, ChainPortal generates revenue through <strong>minting fees</strong> 
                while reducing manual intervention, enabling scalable and low-touch operations.
            </p>

            <h4>My Role & Contributions</h4>
            <ul>
                <li>Full ownership of the project: designed, built, and deployed the platform end-to-end (Angular, Nest.js/Node.js, PostgreSQL) including all Web3 integrations.</li>
                <li>Architected the real-time system for status updates and created a frictionless guided minting UX, reducing user errors and support requests.</li>
                <li>Set up Dockerized environments and production CI/CD pipelines for reliable, scalable, zero-downtime deployments.</li>
                <li>Delivered measurable business impact: faster minting processes, lower fees for users, and a scalable revenue-generating platform.</li>
            </ul>
        `,
        slug: 'chainportal',
        image: "/logos/chainportal.webp",
        tags: ["Node.js", "Angular", "PostgreSQL", "Web3"],
        techStack: ['Angular', 'Nest.js', 'Node.js', 'PostgreSQL', 'Prisma', 'Docker', 'WebSockets', 'Ethereum', 'Solana', 'IPFS'],
        link: "https://chainportal.vercel.app",
        code: [{link: 'https://github.com/davidkakov111/ChainPortalSrv', label: 'Backend Code'}, {link: 'https://github.com/davidkakov111/ChainPortalCli', label: 'Frontend Code'}],
        isGame: false,
    },
    {
        title: "Nexonity",
        description: "Nexon’s fans needed deeper engagement beyond social media. Nexonity gamifies interaction with location-based challenges and in-app rewards. I built the scalable backend using Node.js, NestJS, and PostgreSQL, enabling secure profiles, real-time rewards, and thousands of active users.",
        descriptionHtml: `
            <p>
                <strong>Nexonity</strong> mobile app transforms fan engagement into interactive, reward-based experiences for an influencer-driven community. 
                Fans complete location-based challenges, earn in-app currency, and redeem rewards or merchandise — turning participation into real value.
            </p>
            <p>
                I built the backend with <strong>Node.js</strong>, <strong>NestJS</strong>, and <strong>PostgreSQL</strong>, enabling secure authentication, user profiles, 
                real-time reward tracking, and scalable systems for thousands of users. The architecture supports gamified engagement and sustainable monetization for the brand.
            </p>
        `,
        slug: 'nexonity',
        image: "/nexonity.webp",
        tags: ["Node.js", "NestJS"],
        techStack: ["Node.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
        link: "https://play.google.com/store/apps/details?id=ro.nexon.nexoncommunity&hl=en",
        code: [],
        isGame: false,
    },
    {
        title: "Székely AI",
        description: "Székely AI is an AI chat platform that understands and responds in the Székely dialect, preserving local language and humor through technology. Built with Node.js, React and OpenAI, it bridges tradition and innovation with a playful, cultural twist.",
        descriptionHtml: `
            <p>
                <strong>SzékelyAI</strong> is an AI chat platform that speaks the <strong>Székely dialect</strong>, blending technology with regional culture. 
                It uses OpenAI’s language models and custom dialect tuning to create authentic, humorous, and educational interactions.
            </p>
            <ul>
                <li>Built with Next.js, Node.js, and OpenAI API.</li>
                <li>Promotes Székely language and identity in the digital age.</li>
                <li>Playable, minimal, and community-driven design.</li>
            </ul>
        `,
        slug: 'szekely-ai',
        image: "/szekelyai.webp",
        tags: ["Node.js", "React", "OpenAI"],
        techStack: ["Node.js", "React", "TypeScript", "PostgreSQL", "OpenAI"],
        link: "https://szekelyai.vercel.app/",
        code: [],
        isGame: false,
    },
    {
        title: "Skyint Website",
        description: "Designed and developed Skyint's company website using Next.js. Built as a statically generated, SEO-optimized website presenting the company's services, projects, expertise, and work across the European space industry and commercial sectors.",
        descriptionHtml: `
            <p>
                Developed the company website for <strong>Skyint</strong>, a software engineering company working with the European Space Agency and commercial clients.
            </p>

            <h4>My Role & Contributions</h4>
            <ul>
                <li>Designed and developed the website using TypeScript and Next.js with dynamic content.</li>
                <li>Implemented static site generation (SSG) for fast page delivery and search engine optimization.</li>
                <li>Structured and presented company information, services, projects, and industry expertise.</li>
            </ul>
        `,
        slug: "skyint-website",
        image: "/skyint-website.webp",
        tags: ["Next.js", "SEO"],
        techStack: ["Next.js", "TypeScript"],
        link: "https://www.skyint.io/",
        code: [],
        isGame: false,
    },
    {
        title: "Solana Mystery Box shop",
        description: "The NFT and token ecosystem lacked a fun, gamified way for users to discover digital assets. The Solana Mystery Box Shop introduces a new type of web shop where users can purchase mystery boxes containing NFTs, tokens, or Solana rewards, with QR code payments for a secure and simple experience. This creates an engaging, collectible-driven platform that enriches the ecosystem and encourages user participation.",        
        descriptionHtml: `
            <p>
                The <strong>Solana Mystery Box Shop</strong> is a full-stack project I built and own end-to-end, using 
                <strong>Django</strong> and <strong>Next.js</strong>. It leverages 
                <strong>Web3.js</strong> and the <strong>Solana Python SDK</strong> to provide a seamless blockchain-based shopping experience.
            </p>

            <h4>Problem / Opportunity</h4>
            <p>
                The NFT and crypto ecosystem lacked a gamified, collectible-focused web shop that made crypto fun, accessible, and engaging for users without complex wallet setups or registrations.
            </p>

            <h4>Solution</h4>
            <p>
                The Solana Mystery Box Shop introduces a new type of platform where users can purchase NFT, Solana, or token mystery boxes. 
                It features a QR code-based payment system for secure, anonymous transactions and instant reward distribution, eliminating phishing risks and simplifying the shopping experience.
            </p>

            <h4>Key Features</h4>
            <ul>
                <li><strong>NFT Mystery Boxes:</strong> Random digital art and collectibles with exciting themes.</li>
                <li><strong>Solana Mystery Boxes:</strong> Chance to win 1 whole Solana per purchase.</li>
                <li><strong>Token Mystery Boxes:</strong> Potential to win up to a trillion tokens per purchase.</li>
                <li><strong>QR Code Payments:</strong> Secure, instant transactions without wallets or registrations.</li>
                <li><strong>Instant Rewards:</strong> Immediate gratification through rapid reward distribution.</li>
            </ul>

            <h4>My Role & Contributions</h4>
            <ul>
                <li>Full ownership: design, architecture, development, and deployment of the platform.</li>
                <li>Implemented QR code-based payment integration for secure, wallet-free transactions.</li>
                <li>Developed instant reward distribution system for all mystery box types.</li>
                <li>Built and optimized full-stack architecture (Django, Next.js, Web3.js, Solana Python SDK) for reliability, scalability, and security.</li>
            </ul>

            <h4>Impact</h4>
            <p>
                The platform enriches the crypto ecosystem by providing a fun, gamified way to discover digital assets while making payments simple, secure, and instant. 
                It sets a new standard for collectible-based webshops and demonstrates how innovative technology can enhance user engagement and trust.
            </p>

        `,
        slug: 'solana-mystery-box-shop',
        image: "/solana.webp",
        tags: ["Next.js", "Django", "PostgreSQL", "Web3"],
        techStack: ["Next.js", "JavaScript", "Web3.js", "Django", "Python", "Solana SDK", "PostgreSQL"],
        link: "https://solanamysterybox.vercel.app/",
        code: [{link: 'https://github.com/davidkakov111/SolanaMysteryBoxShop', label: 'Code'}],
        isGame: false,
    },
    {
        title: "Hockey Lineup Analyzer",
        description: "A React + TypeScript app built for a professional NHL analyst to evaluate lineups, rate players, and predict outcomes more accurately. The platform centralized player stats, visual analytics, and expert scoring — improving decision speed and betting profitability by over 10%.",
        descriptionHtml: `
            <p>
                <strong>Hockey Lineup Analyzer</strong> was built for a professional sports analyst who needed a faster, data-driven way to evaluate NHL lineups and predict outcomes. 
                The tool combines historical stats, visual analytics, and expert scoring — helping improve analysis efficiency and profitability by over 10%.
                <em>(Private project under client NDA, no public preview available)</em>
            </p>
            <h4>My Role</h4>
            <ul>
                <li>Developed full React frontend with TypeScript and ShadCN components.</li>
                <li>Implemented interactive lineup comparisons, player detail modals, and expert rating tools.</li>
                <li>Designed a responsive, analyst-focused UI for fast, accurate decision-making.</li>
            </ul>
        `,
        slug: 'hockey-lineup-analyzer',
        image: "/hockey-analyzer.webp",
        tags: ["React", "TypeScript"],
        techStack: ["React", "TypeScript", "ShadCN UI", "Charts", "Data visualization"],
        link: "",
        code: [],
        isGame: false,
    },
    {
        title: "Movie Catalog",
        description: "Thrilled to present my Movie Catalog project! Built with TypeScript, it offers seamless browsing, personalized user accounts, and an intuitive admin panel. From detailed movie pages to comprehensive analytics, it demonstrates my commitment to leveraging cutting-edge technologies for user-centric applications.",
        descriptionHtml: `
            <p>
                <strong>Movie Catalog</strong> is a comprehensive web application built with <strong>Next.js</strong> and <strong>TypeScript</strong>. 
                The platform allows users to browse, discover, and manage movies while providing a rich, interactive experience with personalized features.
            </p>

            <h4>Key Features</h4>
            <ul>
                <li><strong>Homepage:</strong> Lazy-loaded movie listings with a search bar for seamless navigation.</li>
                <li><strong>Movie Details Page:</strong> Detailed information for each movie including images, release dates, ratings, comments, and descriptions.</li>
                <li><strong>User Accounts:</strong> Users can register, log in, add ratings and comments, save movies to their watchlist, or create/manage movies (Editor role required).</li>
                <li><strong>Admin Panel:</strong> Admins can manage user roles, monitor platform activity, and ensure smooth operations.</li>
                <li><strong>User Roles:</strong> Viewer (save, rate, comment), Editor (curate content), Admin (manage platform).</li>
                <li><strong>Movie Categories:</strong> Organizes movies into categories to enhance discoverability.</li>
                <li><strong>Most Popular Movies:</strong> Highlights trending movies based on reviews and ratings.</li>
                <li><strong>Analytics Panel:</strong> Provides insights into trends and category preferences, with PDF export capability.</li>
                <li><strong>Film Slideshow:</strong> Immersive slideshows for each movie, enriching the visual experience.</li>
            </ul>

            <h4>Technical Implementation</h4>
            <ul>
                <li>Frontend: <strong>Next.js + TypeScript</strong> for responsive, modern UI and smooth client-side interactions.</li>
                <li>Backend: <strong>PostgreSQL</strong> database for secure and structured data storage.</li>
                <li>Focus on scalability, maintainability, and delivering an intuitive user experience across devices.</li>
            </ul>

            <h4>My Role & Impact</h4>
            <ul>
                <li>Implemented full-stack functionality using Next.js, TypeScript, and PostgreSQL.</li>
                <li>Designed interactive user features including personalized watchlists, ratings, and comment systems.</li>
                <li>Developed admin and editor tools to manage content and monitor analytics.</li>
                <li>Ensured a polished UI/UX with lazy loading, slideshows, and responsive design.</li>
            </ul>
        `,
        slug: 'movie-catalog',
        image: "/movie.webp",
        tags: ["Next.js", "PostgreSQL"],
        techStack: [
            "Next.js",
            "TypeScript",
            "React",
            "Node.js",
            "PostgreSQL",
            "Tailwind CSS",
            "JWT",
            "Vercel"
        ],
        link: "https://mymoviecatalog.vercel.app/",
        code: [{link: 'https://github.com/davidkakov111/MovieCatalog', label: 'Code'}],
        isGame: false,
    },
    {
        title: "Investment Analytics",
        description: "Romanian crypto investors struggle to track transactions and calculate profits or taxes manually. This full-stack platform (React + Tailwind frontend, Node.js + PostgreSQL backend) provides real-time profit and tax insights, secure account handling, and intuitive visualizations, helping users stay compliant, save time, and make informed investment decisions.",
        descriptionHtml: `
            <p>
                <strong>Investment Analytics</strong> is a full-stack web app that I built with <strong>TypeScript</strong>, <strong>React</strong>, <strong>Node.js</strong>, and <strong>PostgreSQL</strong>. Romanian crypto investors often struggle to track transactions and calculate profits or taxes manually. This platform solves that by providing real-time profit and tax insights, interactive dashboards, and secure transaction forms, enabling users to manage their investments efficiently and stay compliant with local regulations.
            </p>
            <p>
                The backend supports CRUD APIs, user registration, and account management, ensuring seamless, secure data input and reliable financial analytics for informed decision-making.
            </p>
        `,
        slug: 'investment-analytics',
        image: "/investment.webp",
        tags: ["React", "Node.js", "PostgreSQL"],
        techStack:  ["TypeScript", "React", "Tailwind CSS", "Node.js", "PostgreSQL"],
        link: "https://romaniancryptoinvestmenttracker.vercel.app",
        code: [{link: 'https://github.com/davidkakov111/InvestmentTrackerServer', label: 'Backend Code'}, {link: 'https://github.com/davidkakov111/InvestmentTrackerClient', label: 'Frontend Code'}],
        isGame: false,
    },
    {
        title: "Full-Stack Skeleton",
        description: "A reusable full-stack foundation that speeds up web app development with secure authentication, role-based access, and modular frontend/backend structure.",
        descriptionHtml: `
            <p>
                <strong>Full-Stack Skeleton Project</strong> solves the problem of repeatedly setting up authentication, user roles, and frontend/backend integration for new projects.
            </p>
            <p>
                Built with Node.js, Express, Passport.js, Prisma/Postgres backend and React + Material UI frontend, it includes email/password & social login, admin role management, profile pages, and reusable components.
            </p>
            <p>
                Outcome: Accelerates development by days, ensures security and maintainability, and provides a trusted, scalable foundation for client projects like <a href="https://davidkovacs.vercel.app/?project=million-dollar-memecoins">Million Dollar Memecoins</a>.
            </p>
            <h4>My Role</h4>
            <ul>
                <li>Architected full-stack foundation for rapid project setup.</li>
                <li>Implemented secure auth, role-based admin, and profile systems.</li>
                <li>Built modular, themeable frontend fully integrated with backend.</li>
            </ul>
        `,
        slug: 'fullstack-skeleton',
        image: "/fullstack-skeleton.webp",
        tags: ["Node.js", "React"],
        techStack: ["Node.js", "Express", "TypeScript", "React", "Material UI", "Passport.js", "Prisma", "PostgreSQL"],
        link: "",
        code: [{link: "https://github.com/davidkakov111/skeleton-nr-auth", label: "Code"}],
        isGame: false,
    },
    {
        title: "Székely Google",
        description: "A digital platform celebrating Székely culture, language, and traditions, featuring a searchable vocabulary, local site directory, and interactive games to engage users and preserve heritage.",
        descriptionHtml: `
            <p>
                <strong>Székely Google</strong> is a multi-feature platform I designed to preserve and promote Székely language and culture. 
                I built the full-stack architecture for a collaborative vocabulary, local site directory, and gamified learning experiences. <em>(Project under NDA — code and live demo not available.)</em>
            </p>

            <h4>Key Features</h4>
            <ul>
                <li><strong>Digital Vocabulary:</strong> Users submit Székely words with Hungarian equivalents, synonyms, antonyms, and descriptions; admin approval ensures quality.</li>
                <li><strong>Local Directory & Search:</strong> Optimized search engine for Székely websites, delivering fast, relevant results with advanced query logic.</li>
                <li><strong>Gamified Learning:</strong> Interactive word games (Gallows, Letter Quiz, Word Connect) with global leaderboards and statistics to encourage engagement.</li>
            </ul>

            <h4>Impact & Skills</h4>
            <ul>
                <li>Built a collaborative, scalable ecosystem for preserving cultural knowledge.</li>
                <li>Designed efficient search and data management for large, user-generated content.</li>
                <li>Created engaging gamification with statistics, scoring, and competitive leaderboards.</li>
            </ul>
        `,
        slug: 'szekely-google',
        image: "/szekely-google.webp",
        tags: ["Node.js", "Angular", "MySQL"],
        techStack: ["Node.js", "Angular", "TypeScript", "MySQL"],
        link: "",
        code: [],
        isGame: false,
    },
    {
        title: "Animal Invasion",
        description: "Discover my inaugural large-scale 2D game coded in Python using the Arcade game developer module. Assume the role of a businessman maneuvering challenges to collect bitcoins while evading perilous creatures.",
        descriptionHtml: `
            <p>
                <strong>Animal Invasion</strong> is a 2D game built with <strong>Python</strong> using the <strong>Arcade</strong> module.
                This project marks a key milestone in my development journey, combining fun gameplay with programming experimentation.
            </p>

            <h4>Game Overview</h4>
            <p>
                Take the role of a determined businessman on a quest to collect bitcoins while navigating treacherous terrain.
                Avoid various creatures that pose threats on contact, and use your skill to gather all 20 bitcoins to win the game.
            </p>

            <h4>Risk Assessment</h4>
            <p>
                The game's <code>.exe</code> file has been vetted with VirusTotal: over 85% of antivirus engines flagged it as safe. 
                Some flags may appear due to the file extension’s risk perception. For transparency, you can <a target="_blank" 
                href="https://www.virustotal.com/gui/file/3410b0575dbd261af7180c6aae27fb2e4765a5110a3fa57aa90358cb5a4f74aa">
                review the scan results</a> and the open-source code.
            </p>

            <h4>Guide to Launch</h4>
            <ol>
                <li>Download and extract the files.</li>
                <li>Open the extracted folder.</li>
                <li>Navigate to the 'dist' folder and open it.</li>
                <li>Run <strong>ANIMAL_INVASION.exe</strong> to start the game.</li>
            </ol>

            <h4>Get Started</h4>
            <p>
                Ready to conquer Animal Invasion? Click the download button and embark on an unforgettable gaming experience!
                Let the adventure begin.
            </p>
        `,
        slug: 'animal-invasion',
        image: "/logos/arcade.webp",
        tags: ["Arcade", "Python"],
        techStack: ["Arcade", "Python"],
        link: "",
        code: [{link: 'https://github.com/davidkakov111/Game', label: 'Code'}],
        isGame: true,
    },
];
