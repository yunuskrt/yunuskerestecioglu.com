// Social Icons
import { FaLinkedin, FaGithub, FaSpotify } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { FaLetterboxd } from 'react-icons/fa6'
export const socialIcons = [
	{
		icon: FaLinkedin,
		link: 'https://www.linkedin.com/in/yunus-kerestecio%C4%9Flu-8b6570249/',
	},
	{ icon: FaGithub, link: 'https://github.com/yunuskrt' },
	{ icon: SiLeetcode, link: 'https://leetcode.com/u/ykerestecioglu/' },
	{ icon: FaLetterboxd, link: 'https://letterboxd.com/yunuskrt/' },
	{
		icon: FaSpotify,
		link: 'https://open.spotify.com/user/r9xmlh7mrnvsmbf2q25q4lkfc',
	},
]

// Education
import { GiOpenBook } from 'react-icons/gi'
import { FaUniversity, FaPlaneDeparture } from 'react-icons/fa'
export const educationData = {
	en: [
		{
			icon: FaUniversity,
			title: 'Sabanci University',
			subtitle: 'BSc in Computer Science and Engineering',
			date: 'Sep 2019 - Jun 2024',
			url: 'https://www.sabanciuniv.edu/en',
		},
		{
			icon: FaPlaneDeparture,
			title: 'Université Claude Bernard Lyon I',
			subtitle: 'Erasmus+ in Computer Science and Engineering',
			date: 'Sep 2014 - Jun 2019',
			url: 'https://www.univ-lyon1.fr/',
		},
		{
			icon: GiOpenBook,
			title: 'Sainté Pulchérie',
			subtitle: 'High School Diploma',
			date: 'Sep 2014 - Jun 2019',
			url: 'https://www.sp.k12.tr',
		},
	],
	tr: [
		{
			icon: FaUniversity,
			title: 'Sabancı Üniversitesi',
			subtitle: 'Bilgisayar Bilimleri ve Mühendisliği Lisans',
			date: 'Eyl 2019 - Haz 2024',
			url: 'https://www.sabanciuniv.edu/tr',
		},
		{
			icon: FaPlaneDeparture,
			title: 'Lyon I Claude Bernard Üniversitesi',
			subtitle: 'Bilgisayar Bilimleri ve Mühendisliği Erasmus+',
			date: 'Eyl 2014 - Haz 2019',
			url: 'https://www.univ-lyon1.fr/',
		},
		{
			icon: GiOpenBook,
			title: 'Sainté Pulchérie',
			subtitle: 'Lise',
			date: 'Eyl 2014 - Haz 2019',
			url: 'https://www.sp.k12.tr',
		},
	],
	fr: [
		{
			icon: FaUniversity,
			title: 'Université Sabanci',
			subtitle: 'Licence en Informatique et Ingénierie',
			date: 'Sep 2019 - Jun 2024',
			url: 'https://www.sabanciuniv.edu/en',
		},
		{
			icon: FaPlaneDeparture,
			title: 'Université Claude Bernard Lyon I',
			subtitle: 'Erasmus+ en Informatique et Ingénierie',
			date: 'Sep 2014 - Jun 2019',
			url: 'https://www.univ-lyon1.fr/',
		},
		{
			icon: GiOpenBook,
			title: 'Sainté Pulchérie',
			subtitle: 'Diplôme de Baccalauréat',
			date: 'Sep 2014 - Jun 2019',
			url: 'https://www.sp.k12.tr',
		},
	],
}

// Skills
export const skillsData = {
	en: [
		{
			id: 1,
			title: 'Frontend Development',
			skills: [
				'React',
				'Next.js',
				'Vue.js',
				'JavaScript',
				'TypeScript',
				'HTML',
				'CSS',
			],
		},
		{
			id: 2,
			title: 'Backend Development',
			skills: [
				'Node.js',
				'Express',
				'Spring Boot',
				'MongoDB',
				'SQL',
				'Flask',
				'Firebase',
				'PHP',
			],
		},
		{
			id: 3,
			title: 'Database',
			skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase'],
		},
		{
			id: 4,
			title: 'Mobile Development',
			skills: ['React Native', 'Flutter'],
		},
		{
			id: 5,
			title: 'Languages',
			skills: ['Turkish', 'English', 'French'],
		},
		{
			id: 6,
			title: 'Interests',
			skills: [
				'Software Architecture',
				'Data Engineering',
				'Movies',
				'Music',
				'LEGO',
			],
		},
	],
	tr: [
		{
			id: 1,
			title: 'Ön Yüz Geliştirme',
			skills: [
				'React',
				'Next.js',
				'Vue.js',
				'JavaScript',
				'TypeScript',
				'HTML',
				'CSS',
			],
		},
		{
			id: 2,
			title: 'Arka Yüz Geliştirme',
			skills: [
				'Node.js',
				'Express',
				'Spring Boot',
				'MongoDB',
				'SQL',
				'Flask',
				'Firebase',
				'PHP',
			],
		},
		{
			id: 3,
			title: 'Veritabanı',
			skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase'],
		},
		{
			id: 4,
			title: 'Mobil Geliştirme',
			skills: ['React Native', 'Flutter'],
		},
		{
			id: 5,
			title: 'Diller',
			skills: ['Türkçe', 'İngilizce', 'Fransızca'],
		},
		{
			id: 6,
			title: 'İlgi Alanları',
			skills: [
				'Yazılım Mimarisi',
				'Veri Mühendisliği',
				'Filmler',
				'Müzik',
				'LEGO',
			],
		},
	],
	fr: [
		{
			id: 1,
			title: 'Développement Frontend',
			skills: [
				'React',
				'Next.js',
				'Vue.js',
				'JavaScript',
				'TypeScript',
				'HTML',
				'CSS',
			],
		},
		{
			id: 2,
			title: 'Développement Backend',
			skills: [
				'Node.js',
				'Express',
				'Spring Boot',
				'MongoDB',
				'SQL',
				'Flask',
				'Firebase',
				'PHP',
			],
		},
		{
			id: 3,
			title: 'Base de Données',
			skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase'],
		},
		{
			id: 4,
			title: 'Développement Mobile',
			skills: ['React Native', 'Flutter'],
		},
		{
			id: 5,
			title: 'Langues',
			skills: ['Turc', 'Anglais', 'Français'],
		},
		{
			id: 6,
			title: 'Intérêts',
			skills: [
				'Architecture Logicielle',
				'Ingénierie des Données',
				'Films',
				'Musiques',
				'LEGO',
			],
		},
	],
}

// Work
export const workData = {
	en: [
		{
			date: 'Jun 2022 – Aug 2022',
			company: 'SabanciDX',
			role: 'Software Engineer',
			context: 'Internship',
			desc: 'Built real-time fleet tracking capabilities by implementing .NET REST APIs with full test coverage and creating user interface designs in Figma.',
			contributions: [
				'Collaborated real-time fleet tracking features for a major Turkish energy firm’s vehicle operations.',
				'REST API with full CRUD support and unit test coverage.',
				'UI design and wireframes.',
			],
			url: 'https://www.sabancidx.com/',
			keywords: [
				'.NET Core',
				'Swagger',
				'Figma',
				'REST API',
				'Unit Testing',
				'UI Design',
			],
		},
		{
			date: 'Sep 2023 – May 2024',
			company: 'Siemens',
			role: 'Full-stack Developer',
			context: 'Part-time',
			desc: 'Delivered digital transformation solutions by building modular enterprise web applications, data pipelines, monitoring tools that optimized factory operations and reduced manual work.',
			contributions: [
				'Part of the digital transformation team delivering a modular enterprise system that digitalized factory operations.',
				'Implemented both user interfaces and backend services.',
				'Production monitoring, error tracking and performance logging.',
				'Automated document read/write tasks with data pipelines.',
			],
			url: 'https://www.siemens.com/',
			keywords: [
				'Php',
				'HTML',
				'CSS',
				'JavaScript',
				'jQuery',
				'MySQL',
				'Python',
				'Datadog',
			],
		},
		{
			date: 'Dec 2024 – Present',
			company: 'Improva',
			role: 'Technical Consultant',
			context: 'Full-time',
			desc: 'Built and managed multi-environment cloud integrations, enabling smooth connectivity, user identity propagation, and access management across BTP, on-premise, and cloud systems.',
			contributions: [
				'Configured multi-environment cloud infrastructure, including service instances, destinations, and authentication flow.',
				'Integrated on-premise and cloud systems via HTTP and RFC protocols.',
				'User identity propagation, transporting the logged-in user’s email from Cloud to on-premise backend services.',
				'Managed user roles and access control across subaccounts in BTP Cloud environment using role collections and IAS identity services.',
				'Maintained technical specifications and documentation.',
			],
			url: 'https://www.improva.com.tr/en/',
			keywords: [
				'SAP BTP',
				'JavaScript',
				'Cloud Integration',
				'Connectivity',
				'DevOps & Environment Management',
			],
		},
	],
	tr: [
		{
			date: 'Ara 2024 – Günümüz',
			company: 'Improva',
			role: 'Teknik Danışman',
			context: 'Tam zamanlı',
			desc: 'BTP, yerinde ve bulut sistemleri arasında sorunsuz bağlantı, kullanıcı bilgileri aktarımı ve erişim yönetimini mümkün kıldıran çok katmanlı bulut entegrasyonları oluşturdum ve yönettim.',
			contributions: [
				'Çok ortamlı bulut altyapısını, hizmet örnekleri, hedefler ve kimlik doğrulama akışı dahil olmak üzere yapılandırdım.',
				'HTTP ve RFC protokolleri aracılığıyla yerinde ve bulut sistemlerini entegre ettim.',
				'Kullanıcı bilgileri aktarımı, oturum açmış kullanıcının e-posta adresini Bulut’tan yerinde arka uç hizmetlerine taşıma.',
				'BTP Bulut ortamında rol koleksiyonları ve IAS kimlik hizmetlerini kullanarak alt hesaplar arasında kullanıcı rolleri ve erişim kontrolünü yönettim.',
				'Teknik spesifikasyonları ve belgeleri oluşturdum.',
			],
			url: 'https://www.improva.com.tr',
			keywords: [
				'SAP BTP',
				'JavaScript',
				'Bulut Entegrasyonu',
				'Bağlantı',
				'DevOps & Ortam Yönetimi',
			],
		},
		{
			date: 'Eyl 2023 – May 2024',
			company: 'Siemens',
			role: 'Full-stack Geliştirici',
			context: 'Yarı zamanlı',
			desc: 'Modüler kurumsal web uygulamaları, veri pipelineları ve izleme araçları oluşturarak dijital dönüşüm çözümleri sundum. Bu çözümler, fabrika operasyonlarını optimize etti ve manuel çalışmayı azalttı.',
			contributions: [
				'Dijital dönüşüm ekibinin bir parçası olarak, fabrika operasyonlarını dijitalleştiren modüler bir kurumsal sistem teslim ettim.',
				'Kullanıcı arayüzleri ve arka uç hizmetlerini uyguladım.',
				'Üretim izleme, hata takibi ve performans günlüğü.',
				'Veri pipelineleri ile belge okuma/yazma görevlerini otomatikleştirdim.',
			],
			url: 'https://www.siemens.com/',
			keywords: [
				'Php',
				'HTML',
				'CSS',
				'JavaScript',
				'jQuery',
				'MySQL',
				'Python',
				'Datadog',
			],
		},
		{
			date: 'Haz 2022 – Ağu 2022',
			company: 'SabancıDX',
			role: 'Yazılım Mühendisi',
			context: 'Staj',
			desc: 'Gerçek zamanlı filo izleme yetenekleri oluşturmak için .NET REST API’lerini tam test kapsamıyla uyguladım ve Figma’da kullanıcı arayüzü tasarımları oluşturdum.',
			contributions: [
				'Bir büyük Türk enerji firmasının araç operasyonları için gerçek zamanlı filo izleme özellikleri üzerinde işbirliği yaptım.',
				'Tam CRUD desteği ve birim test kapsamıyla REST API geliştirdim.',
				'UI tasarımı ve kabataslak çizimler oluşturdum.',
			],
			url: 'https://www.sabancidx.com/',
			keywords: [
				'.NET Core',
				'Swagger',
				'Figma',
				'REST API',
				'Birim Testi',
				'UI Tasarımı',
			],
		},
	],
	fr: [
		{
			date: 'Dec 2024 – Present',
			company: 'Improva',
			role: 'Consultant Technique',
			context: 'Temps plein',
			desc: ' Construit et géré des intégrations cloud multi-environnements, permettant une connectivité fluide, la propagation de l’identité utilisateur et la gestion des accès entre BTP, les systèmes sur site et cloud.',
			contributions: [
				'Configuré une infrastructure cloud multi-environnements, y compris des instances de service, des destinations et un flux d’authentification.',
				'Intégré des systèmes sur site et cloud via des protocoles HTTP et RFC.',
				'Propagation de l’identité utilisateur, transportant l’e-mail de l’utilisateur connecté du Cloud vers les services backend sur site.',
				'Géré les rôles des utilisateurs et le contrôle d’accès à travers les sous-comptes dans l’environnement Cloud BTP en utilisant des collections de rôles et des services d’identité IAS.',
				'Maintenu les spécifications techniques et la documentation.',
			],
			url: 'https://www.improva.com.tr/en/',
			keywords: [
				'SAP BTP',
				'JavaScript',
				'Intégration Cloud',
				'Connectivité',
				'DevOps & Gestion de l’Environnement',
			],
		},
		{
			date: 'Sep 2023 – May 2024',
			company: 'Siemens',
			role: 'Développeur Full-stack',
			context: 'Temps partiel',
			desc: "Livré des solutions de transformation numérique en construisant des applications web d'entreprise modulaires, des pipelines de données et des outils de surveillance qui ont optimisé les opérations d'usine et réduit le travail manuel.",
			contributions: [
				"Partie de l'équipe de transformation numérique livrant un système d'entreprise modulaire qui a numérisé les opérations d'usine.",
				'Implémenté à la fois des interfaces utilisateur et des services backend.',
				'Surveillance de la production, suivi des erreurs et journalisation des performances.',
				'Automatisé les tâches de lecture/écriture de documents avec des pipelines de données.',
			],
			url: 'https://www.siemens.com/',
			keywords: [
				'Php',
				'HTML',
				'CSS',
				'JavaScript',
				'jQuery',
				'MySQL',
				'Python',
				'Datadog',
			],
		},
		{
			date: 'Jun 2022 – Aug 2022',
			company: 'SabanciDX',
			role: 'Ingénieur Logiciel',
			context: 'Stage',
			desc: "Création de capacités de suivi de flotte en temps réel en implémentant des API REST .NET avec une couverture de test complète et en créant des conceptions d'interface utilisateur dans Figma.",
			contributions: [
				"Collaboré à des fonctionnalités de suivi de flotte en temps réel pour les opérations de véhicules d'une grande entreprise énergétique turque.",
				'API REST avec prise en charge complète de CRUD et couverture de tests unitaires.',
				"Conception d'interface utilisateur et maquettes.",
			],
			url: 'https://www.sabancidx.com/',
			keywords: [
				'.NET Core',
				'Swagger',
				'Figma',
				'API REST',
				'Tests Unitaires',
				"Conception d'Interface Utilisateur",
			],
		},
	],
}

// Projects
export const projectsData = {
	en: [
		{
			title: 'yunuskerestecioglu.com',
			date: 'Sep 2025 - Oct 2025',
			keywords: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive Design'],
			description:
				'My personal portfolio website built with Next.js and Tailwind CSS, showcasing my projects, skills, and experience in a clean and responsive design.',
			overview:
				'A personal portfolio website developed using Next.js and TypeScript for a fast and SEO-friendly experience. It features a responsive design with Tailwind CSS, interactive components, and smooth animations to effectively showcase my projects, skills, and professional background.',
			links: [
				{
					label: 'GitHub Repository',
					url: 'https://github.com/yunuskrt/yunuskerestecioglu.com',
				},
			],
		},
		{
			title: 'Lineup',
			date: 'May 2024 - Oct 2024',
			keywords: [
				'Python',
				'Web Scraping',
				'ETL Pipeline',
				'MongoDB',
				'NestJS',
				'REST API',
				'Flutter',
				'Client–Server Architecture',
				'Mobile Development',
			],
			description:
				'A full-stack system with a Python ETL pipeline, NestJS REST API, and Flutter mobile game that consumes scraped soccer data from Transfermarkt for dynamic squad-guessing gameplay.',
			overview:
				'A full-stack system that combines data engineering, backend services, and mobile development. It scrapes soccer data from Transfermarkt with a Python ETL pipeline, stores and processes it in MongoDB, exposes it via a NestJS REST API with filtering capabilities, and powers a Flutter-based mobile game where users guess team lineups.',
			links: [
				{
					label: 'Mobile Repository',
					url: 'https://github.com/yunuskrt/LineupApp',
				},
				{
					label: 'Backend Repository',
					url: 'https://github.com/yunuskrt/LineupAPI',
				},
				{
					label: 'ETL Repository',
					url: 'https://github.com/yunuskrt/LineupScraper',
				},
			],
		},
		{
			title: 'Diplomatic Interactions',
			date: 'Mar 2024 - Jun 2024',
			keywords: ['Next.js', 'Semantic UI', 'Chart.js', 'Responsive Design'],
			description:
				'A web app to visualize diplomatic interactions via cartography, heatmaps, and analytical reports.',
			overview:
				'A web application that visualizes diplomatic interactions between countries through interactive maps, charts, and reports, enabling users to explore relationships by various filters and formats.',
			links: [
				{
					label: 'GitHub Repository',
					url: 'https://github.com/yunuskrt/DiplomaticInteractions',
				},
				{
					label: 'Demo',
					url: 'https://www.globaldiplomacy.net/',
				},
			],
		},
		{
			title: 'Setting Configurator',
			date: 'Jun 2024 - Jun 2024',
			keywords: [
				'Vue.js',
				'Express.js',
				'REST API',
				'Firebase',
				'Token Verification',
				'Concurrency Control',
				'Responsive Design',
			],
			description:
				'A full-stack configuration management app with custom CSS/JavaScript front-end and Firebase Firestore backend, enabling secure, country-specific parameter updates with concurrency control and activity tracking.',
			overview:
				'A configuration management web application built to streamline parameter editing and deployment across multiple countries, ensuring secure updates, concurrency control, and full traceability of user modifications.',
			links: [
				{
					label: 'GitHub Repository',
					url: 'https://github.com/yunuskrt/SettingConfigurator',
				},
				{
					label: 'Demo',
					url: 'https://setting-configurator.vercel.app',
				},
			],
		},
		{
			title: 'Employee Management Dashboard',
			date: 'Aug 2023 - Aug 2023',
			keywords: [
				'PHP',
				'MySQL',
				'AJAX',
				'jQuery',
				'REST API',
				'Semantic UI',
				'Datatables',
				'Highcharts',
			],
			description:
				'A full-stack web application built for corporate project and employee tracking, providing interactive dashboards, skill management, and project assignment with rich data visualizations.',
			overview:
				'A full-stack web application built for corporate project and employee tracking, providing interactive dashboards, skill management, and project assignment with rich data visualizations.',
			links: [
				{
					label: 'GitHub Repository',
					url: 'https://github.com/yunuskrt/UserMgmDashboard',
				},
			],
		},
		{
			title: 'Birthday Tracker',
			date: 'Jun 2024 - Jun 2024',
			keywords: [
				'NestJS',
				'JWT Authentication',
				'Next.js',
				'Bootstrap',
				'MongoDB',
				'Unit Testing',
			],
			description:
				'A birthday tracking app with JWT authentication, providing a secure dashboard for managing and filtering birthday reminders.',
			overview:
				'A web application designed to help users manage and track birthdays of friends and family, featuring authentication, upcoming reminders, and full CRUD support for birthday entries.',
			links: [
				{
					label: 'Github Repository',
					url: 'https://github.com/yunuskrt/BirthdayTracker',
				},
			],
		},
		{
			title: 'Watchlist Picker',
			date: 'Jul 2025 - Jul 2025',
			keywords: [
				'Next.js',
				'Web Scraping',
				'TMDB API',
				'SSE',
				'Theming',
				'TypeScript',
				'REST API',
			],
			description:
				'A web app that scrapes Letterboxd watchlists, integrates TMDB API data, and enables real-time updates with Server-Sent Events and client-side filtering.',
			overview:
				'A web application that enhances movie discovery by scraping a user’s Letterboxd watchlist, enriching it with TMDB data, and providing real-time progress updates and client-side filtering for a personalized experience.',
			links: [
				{
					label: 'GitHub Repository',
					url: 'https://github.com/yunuskrt/WatchlistPicker',
				},
				{
					label: 'Demo',
					url: 'https://watchlist-picker-lime.vercel.app/',
				},
			],
		},
		{
			title: 'World Cup Game API',
			date: 'Feb 2024 - Feb 2024',
			keywords: [
				'Spring Boot',
				'MySQL',
				'REST API',
				'Cron Jobs',
				'Rewards System',
			],
			description:
				'A REST API for a fantasy World Cup game, featuring user management, automated tournament simulations, and leaderboard tracking.',
			overview:
				'A REST API that powers a fantasy World Cup simulation, managing users, tournaments, rankings, and rewards with automated daily simulations.',
			links: [
				{
					label: 'GitHub Repository',
					url: 'https://github.com/yunuskrt/SpringBootWorldCup',
				},
			],
		},
		{
			title: 'Cloud Computing Project',
			date: 'Apr 2023 - May 2023',
			keywords: [
				'Google Cloud Platform',
				'Google Cloud Run',
				'Docker',
				'Virtual Machines',
				'Containerization',
			],
			description:
				'Deployed a full-stack web app on Google Cloud with a Dockerized backend on Cloud Run, MongoDB, and a front-end separately hosted in VMs.',
			overview:
				'A cloud-based web application deployed on Google Cloud, featuring a Dockerized backend on Cloud Run, a MongoDB database on Compute Engine, and a front-end hosted on a VM for scalable and reliable performance.',
			links: [],
		},
	],
	tr: [
		{
			title: 'yunuskerestecioglu.com',
			date: 'Eyl 2025 - Eki 2025',
			keywords: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive Tasarım'],
			description:
				'Next.js ve Tailwind CSS ile oluşturulmuş kişisel portföy web sitem, projelerimi, becerilerimi ve deneyimlerimi temiz ve responsive bir tasarımla gösteriyor.',
			overview:
				'Next.js ve TypeScript kullanılarak geliştirilen kişisel portföy web sitem, hızlı ve SEO dostu bir deneyim sunuyor. Tailwind CSS ile responsive bir tasarım, etkileşimli bileşenler ve animasyonlar ile projelerimi, becerilerimi ve profesyonel geçmişimi etkili bir şekilde sergiliyor.',
			links: [
				{
					label: 'Github Repo',
					url: 'https://github.com/yunuskrt/yunuskerestecioglu.com',
				},
			],
		},
		{
			title: 'Lineup',
			date: 'May 2024 - Eki 2024',
			keywords: [
				'Python',
				'Web Scraping',
				'ETL Pipeline',
				'MongoDB',
				'NestJS',
				'REST API',
				'Flutter',
				'Client–Server Mimari',
				'Mobil Geliştirme',
			],
			description:
				'Transfermarkt’tan kazınan futbol verilerini kullanan Python ETL pipeline, NestJS REST API ve Flutter mobil oyunu içeren full-stack bir sistem.',
			overview:
				'Veri mühendisliği, arka uç hizmetleri ve mobil geliştirmeyi birleştiren full-stack bir sistem. Transfermarkt’tan futbol verilerini kazıyan bir Python ETL pipeline, verileri MongoDB’de depolayıp işliyor, NestJS REST API ile filtreleme yetenekleri sunuyor ve kullanıcıların takım kadrolarını tahmin ettiği Flutter tabanlı bir mobil oyunu güçlendiriyor.',
			links: [
				{
					label: 'Mobil Repo',
					url: 'https://github.com/yunuskrt/LineupApp',
				},
				{
					label: 'Backend Repo',
					url: 'https://github.com/yunuskrt/LineupAPI',
				},
				{
					label: 'ETL Repo',
					url: 'https://github.com/yunuskrt/LineupScraper',
				},
			],
		},
		{
			title: 'Diplomatic Interactions',
			date: 'Mar 2024 - Haz 2024',
			keywords: ['Next.js', 'Semantic UI', 'Chart.js', 'Responsive Tasarım'],
			description:
				'Ülkeler arasındaki diplomatik etkileşimleri görselleştiren bir web uygulaması.',
			overview:
				'Ülkeler arasındaki diplomatik etkileşimleri görselleştiren bir web uygulaması. Etkileşimli haritalar, grafikler ve raporlar aracılığıyla kullanıcıların çeşitli filtreler ve formatlarla ilişkileri keşfetmesini sağlar.',
			links: [
				{
					label: 'GitHub Repo',
					url: 'https://github.com/yunuskrt/DiplomaticInteractions',
				},
				{
					label: 'Demo',
					url: 'https://www.globaldiplomacy.net/',
				},
			],
		},
		{
			title: 'Setting Configurator',
			date: 'Jun 2024 - Jun 2024',
			keywords: [
				'Vue.js',
				'Express.js',
				'REST API',
				'Firebase',
				'Token Doğrulama',
				'Eşzamanlılık Kontrolü',
				'Responsive Tasarım',
			],
			description:
				'Bir full-stack konfigürasyon yönetimi uygulaması, özel CSS/JavaScript UI ve Firebase Firestore backend ile, güvenli, ülkeye özgü parametre güncellemelerini eşzamanlılık kontrolü ve etkinlik izleme ile sağlıyor.',
			overview:
				'Ülkeler arasında parametre düzenleme ve dağıtımını kolaylaştırmak için oluşturulmuş bir konfigürasyon yönetimi web uygulaması. Güvenli güncellemeler, eşzamanlılık kontrolü ve kullanıcı değişikliklerinin tam izlenebilirliğini sağlar.',
			links: [
				{
					label: 'GitHub Repo',
					url: 'https://github.com/yunuskrt/SettingConfigurator',
				},
				{
					label: 'Demo',
					url: 'https://setting-configurator.vercel.app',
				},
			],
		},
		{
			title: 'Employee Management Dashboard',
			date: 'Aug 2023 - Aug 2023',
			keywords: [
				'PHP',
				'MySQL',
				'AJAX',
				'jQuery',
				'REST API',
				'Semantic UI',
				'Datatables',
				'Highcharts',
			],
			description:
				'Çalışanların becerilerini yönetmek ve projelere atamak için etkileşimli panolar sunar.',
			overview:
				'Kurumsal proje ve çalışan takibi için oluşturulmuş bir full-stack web uygulaması. Etkileşimli panolar, beceri yönetimi ve proje atama ile zengin veri görselleştirmeleri sunar.',
			links: [
				{
					label: 'GitHub Repo',
					url: 'https://github.com/yunuskrt/UserMgmDashboard',
				},
			],
		},
		{
			title: 'Birthday Tracker',
			date: 'Jun 2024 - Jun 2024',
			keywords: [
				'NestJS',
				'JWT Kimlik Doğrulama',
				'Next.js',
				'Bootstrap',
				'MongoDB',
				'Birim Testi',
			],
			description:
				'Kullanıcıların doğum günü hatırlatıcılarını yönetmeleri ve filtrelemeleri için güvenli bir pano sağlayan JWT kimlik doğrulamalı bir doğum günü takip uygulaması.',
			overview:
				'Kullanıcıların arkadaşlarının ve aile üyelerinin doğum günlerini yönetmelerine ve takip etmelerine yardımcı olmak için tasarlanmış bir web uygulaması. Kimlik doğrulama, yaklaşan hatırlatıcılar ve doğum günü girişleri için tam CRUD desteği sunar.',
			links: [
				{
					label: 'Github Repo',
					url: 'https://github.com/yunuskrt/BirthdayTracker',
				},
			],
		},
		{
			title: 'Watchlist Picker',
			date: 'Tem 2025 - Tem 2025',
			keywords: [
				'Next.js',
				'Web Scraping',
				'TMDB API',
				'SSE',
				'Temalama',
				'TypeScript',
				'REST API',
			],
			description:
				'Letterboxd izleme listelerini kazıyan, TMDB API verilerini entegre eden ve Sunucudan Gönderilen Olaylar ve UI tarafı filtreleme ile gerçek zamanlı güncellemeleri etkinleştiren bir web uygulaması.',
			overview:
				'Bir web uygulaması, kullanıcıların Letterboxd izleme listelerini kazıyarak, TMDB verileriyle zenginleştirerek, gerçek zamanlı ilerleme güncellemeleri ve UI tarafı filtreleme ile kişiselleştirilmiş bir deneyim sunar.',
			links: [
				{
					label: 'GitHub Repo',
					url: 'https://github.com/yunuskrt/WatchlistPicker',
				},
				{
					label: 'Demo',
					url: 'https://watchlist-picker-lime.vercel.app/',
				},
			],
		},
		{
			title: 'World Cup Game API',
			date: 'Feb 2024 - Feb 2024',
			keywords: [
				'Spring Boot',
				'MySQL',
				'REST API',
				'Cron Joblar',
				'Ödül Sistemi',
			],
			description:
				'Bir fantezi Dünya Kupası oyunu için kullanıcı yönetimi, otomatik turnuva simülasyonları ve liderlik tablosu takibi özelliklerine sahip bir REST API.',
			overview:
				'Bir fantezi Dünya Kupası simülasyonunu destekleyen bir REST API, kullanıcıları, turnuvaları, sıralamaları ve ödülleri otomatik günlük simülasyonlarla yönetir.',
			links: [
				{
					label: 'GitHub Repo',
					url: 'https://github.com/yunuskrt/SpringBootWorldCup',
				},
			],
		},
		{
			title: 'Cloud Computing Project',
			date: 'Apr 2023 - May 2023',
			keywords: [
				'Google Cloud Platform',
				'Google Cloud Run',
				'Docker',
				'Sanal Makineler',
				'Konteynerleştirme',
			],
			description:
				"Google Cloud üzerinde, Cloud Run üzerinde Dockerize edilmiş bir arka uç, MongoDB ve ayrı olarak VM'lerde barındırılan bir ön uç ile tam yığın bir web uygulaması dağıtıldı.",
			overview:
				"Google Cloud üzerinde dağıtılan bir bulut tabanlı web uygulaması, Cloud Run üzerinde Dockerize edilmiş bir arka uç, Compute Engine üzerinde bir MongoDB veritabanı ve ölçeklenebilir ve güvenilir performans için bir VM'de barındırılan bir ön uç içerir.",
			links: [],
		},
	],
	fr: [
		{
			title: 'yunuskerestecioglu.com',
			date: 'Sep 2025 - Oct 2025',
			keywords: [
				'Next.js',
				'TypeScript',
				'Tailwind CSS',
				'Conception Réactive',
			],
			description:
				'Un site web de portfolio personnel construit avec Next.js et Tailwind CSS, mettant en valeur mes projets, compétences et expériences dans un design épuré et réactif.',
			overview:
				'Un site web de portfolio personnel développé avec Next.js et TypeScript pour une expérience rapide et optimisée pour le référencement. Il présente un design réactif avec Tailwind CSS, des composants interactifs et des animations fluides pour mettre en valeur mes projets, compétences et parcours professionnel.',
			links: [
				{
					label: 'Dépôt GitHub',
					url: 'https://github.com/yunuskrt/yunuskerestecioglu.com',
				},
			],
		},
		{
			title: 'Lineup',
			date: 'May 2024 - Oct 2024',
			keywords: [
				'Python',
				'Web Scraping',
				'ETL Pipeline',
				'MongoDB',
				'NestJS',
				'API REST',
				'Flutter',
				'Architecture Client-Serveur',
				'Développement mobile',
			],
			description:
				"Un système full-stack avec un pipeline ETL Python, une API REST NestJS et un jeu mobile Flutter qui consomme des données de football extraites de Transfermarkt pour un gameplay dynamique de devinettes d'équipe.",
			overview:
				"Un système full-stack qui combine l'ingénierie des données, les services backend et le développement mobile. Il extrait des données de football de Transfermarkt à l'aide d'un pipeline ETL Python, les stocke et les traite dans MongoDB, les expose via une API REST NestJS avec des capacités de filtrage, et alimente un jeu mobile basé sur Flutter où les utilisateurs devinent les compositions d'équipe.",
			links: [
				{
					label: 'Dépôt Mobile',
					url: 'https://github.com/yunuskrt/LineupApp',
				},
				{
					label: 'Dépôt Backend',
					url: 'https://github.com/yunuskrt/LineupAPI',
				},
				{
					label: 'Dépôt ETL',
					url: 'https://github.com/yunuskrt/LineupScraper',
				},
			],
		},
		{
			title: 'Diplomatic Interactions',
			date: 'Mar 2024 - Jun 2024',
			keywords: ['Next.js', 'Semantic UI', 'Chart.js', 'Conception Réactive'],
			description:
				'Une application web pour visualiser les interactions diplomatiques via la cartographie, les cartes thermiques et les rapports analytiques.',
			overview:
				"Une application web qui visualise les interactions diplomatiques entre les pays à travers des cartes interactives, des graphiques et des rapports, permettant aux utilisateurs d'explorer les relations selon divers filtres et formats.",
			links: [
				{
					label: 'Dépôt GitHub',
					url: 'https://github.com/yunuskrt/DiplomaticInteractions',
				},
				{
					label: 'Demo',
					url: 'https://www.globaldiplomacy.net/',
				},
			],
		},
		{
			title: 'Setting Configurator',
			date: 'Jun 2024 - Jun 2024',
			keywords: [
				'Vue.js',
				'Express.js',
				'REST API',
				'Firebase',
				'Vérification de Jeton',
				'Contrôle de Concurrence',
				'Conception Réactive',
			],
			description:
				'Une application de gestion de configuration full-stack avec un front-end CSS/JavaScript personnalisé et un back-end Firebase Firestore, permettant des mises à jour de paramètres sécurisées et spécifiques à chaque pays, avec contrôle de concurrence et suivi des activités.',
			overview:
				"Une application web de gestion de configuration conçue pour rationaliser l'édition et le déploiement de paramètres à travers plusieurs pays, garantissant des mises à jour sécurisées, un contrôle de concurrence et une traçabilité complète des modifications des utilisateurs.",
			links: [
				{
					label: 'Dépôt GitHub',
					url: 'https://github.com/yunuskrt/SettingConfigurator',
				},
				{
					label: 'Demo',
					url: 'https://setting-configurator.vercel.app',
				},
			],
		},
		{
			title: 'Employee Management Dashboard',
			date: 'Aug 2023 - Aug 2023',
			keywords: [
				'PHP',
				'MySQL',
				'AJAX',
				'jQuery',
				'API REST',
				'Semantic UI',
				'Datatables',
				'Highcharts',
			],
			description:
				'Une application web full-stack conçue pour le suivi des projets et des employés au sein des entreprises, offrant des tableaux de bord interactifs, une gestion des compétences et une attribution de projets avec des visualisations de données riches.',
			overview:
				'Une application web full-stack conçue pour le suivi des projets et des employés au sein des entreprises, offrant des tableaux de bord interactifs, une gestion des compétences et une attribution de projets avec des visualisations de données riches.',
			links: [
				{
					label: 'Dépôt GitHub',
					url: 'https://github.com/yunuskrt/UserMgmDashboard',
				},
			],
		},
		{
			title: 'Birthday Tracker',
			date: 'Jun 2024 - Jun 2024',
			keywords: [
				'NestJS',
				'Authentification JWT',
				'Next.js',
				'Bootstrap',
				'MongoDB',
				'Tests Unitaires',
			],
			description:
				'Une application de suivi des anniversaires avec authentification JWT, offrant un tableau de bord sécurisé pour gérer et filtrer les rappels d’anniversaire.',
			overview:
				'Une application web conçue pour aider les utilisateurs à gérer et suivre les anniversaires des amis et de la famille, avec authentification, rappels à venir et prise en charge complète des opérations CRUD pour les entrées d’anniversaire.',
			links: [
				{
					label: 'Dépôt Github',
					url: 'https://github.com/yunuskrt/BirthdayTracker',
				},
			],
		},
		{
			title: 'Watchlist Picker',
			date: 'Jul 2025 - Jul 2025',
			keywords: [
				'Next.js',
				'Web Scraping',
				'API TMDB',
				'SSE',
				'Thématisation',
				'TypeScript',
				'API REST',
			],
			description:
				"Une application web qui extrait les listes de surveillance Letterboxd, intègre les données de l'API TMDB et permet des mises à jour en temps réel avec des événements envoyés par le serveur et un filtrage côté client.",
			overview:
				"Une application web qui améliore la découverte de films en extrayant la liste de surveillance Letterboxd d'un utilisateur, en l'enrichissant avec des données TMDB et en fournissant des mises à jour de progression en temps réel et un filtrage côté client pour une expérience personnalisée.",
			links: [
				{
					label: 'Dépôt GitHub',
					url: 'https://github.com/yunuskrt/WatchlistPicker',
				},
				{
					label: 'Demo',
					url: 'https://watchlist-picker-lime.vercel.app/',
				},
			],
		},
		{
			title: 'World Cup Game API',
			date: 'Feb 2024 - Feb 2024',
			keywords: [
				'Spring Boot',
				'MySQL',
				'API REST',
				'Cron Jobs',
				'Rewards System',
			],
			description:
				'Une API REST pour un jeu de World Cup fantasy, avec gestion des utilisateurs, simulations de tournois automatisées et suivi des classements.',
			overview:
				'Une API REST qui alimente une simulation de World Cup fantasy, gérant les utilisateurs, les tournois, les classements et les récompenses avec des simulations quotidiennes automatisées.',
			links: [
				{
					label: 'Dépôt GitHub',
					url: 'https://github.com/yunuskrt/SpringBootWorldCup',
				},
			],
		},
		{
			title: 'Cloud Computing Project',
			date: 'Apr 2023 - May 2023',
			keywords: [
				'Google Cloud Platform',
				'Google Cloud Run',
				'Docker',
				'Machines Virtuelles',
				'Containerisation',
			],
			description:
				'Déploiement d’une application web full-stack sur Google Cloud avec un backend Dockerisé sur Cloud Run, MongoDB et un front-end hébergé séparément dans des machines virtuelles.',
			overview:
				'Une application web basée sur le cloud déployée sur Google Cloud, avec un backend Dockerisé sur Cloud Run, une base de données MongoDB sur Compute Engine et un front-end hébergé sur une machine virtuelle pour des performances évolutives et fiables.',
			links: [],
		},
	],
}
