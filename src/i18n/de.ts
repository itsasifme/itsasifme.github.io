// German text. Same shape as en.ts.
// DRAFT: needs a review by a fluent German speaker before going live.
import type { Content } from './en';

const de: Content = {
    meta: {
        title: 'Md Asif Rahman | Lead Backend & Cloud Engineer',
        description:
            'Lead Backend & Cloud Engineer (7+ Jahre). Ich entwickle skalierbare Web-Apps und APIs mit Go und Laravel, von der Idee bis in die Produktion. Meine Arbeit umfasst Architektur, praktische Entwicklung, Cloud-Infrastruktur, CI/CD und GitOps, derzeit für Reiseplattformen mit Millionen von Nutzern.',
        ogDescription:
            'Lead Backend & Cloud Engineer (7+ Jahre). Ich entwickle skalierbare Web-Apps und APIs mit Go und Laravel, von der Idee bis in die Produktion. Meine Arbeit umfasst Architektur, praktische Entwicklung, Cloud-Infrastruktur, CI/CD und GitOps, derzeit für Reiseplattformen mit Millionen von Nutzern. Voraussetzungen für die Blaue Karte EU erfüllt · Offen für die passende Rolle, remote oder mit Umzug.',
        ogImageAlt: 'Md Asif Rahman, Lead Backend and Cloud Engineer',
        jobTitle: 'Lead Backend & Cloud Engineer',
        locale: 'de_DE',
        ogImage: '/images/og-de.png',
    },

    nav: {
        about: 'Über mich',
        experience: 'Erfahrung',
        projects: 'Projekte',
        skills: 'Skills',
        background: 'Werdegang',
        contact: 'Kontakt',
        toggleTheme: 'Dunkelmodus umschalten',
        openMenu: 'Menü öffnen',
        language: 'Sprache',
    },

    banner: {
        text: 'Diese Seite gibt es auch auf Deutsch.',
        cta: 'Auf Deutsch lesen',
        close: 'Schließen',
    },

    hero: {
        role: 'Lead Backend & Cloud Engineer',
        years: '7+ Jahre Erfahrung',
        intro: `Ich entwickle skalierbare Web-Apps und APIs mit <strong>Go</strong> und <strong>Laravel</strong>, von der Idee bis in die Produktion.
                    Meine Arbeit umfasst Architektur, praktische Entwicklung, Cloud-Infrastruktur, CI/CD und GitOps, derzeit für Reiseplattformen mit <span class="font-semibold text-slate-900 dark:text-white">Millionen von Nutzern</span>.`,
        location: 'Dhaka, Bangladesch · UTC+6',
        bdFlagAlt: 'Flagge von Bangladesch',
        open: '<i class="fas fa-briefcase mr-1"></i>Offen für die passende Rolle, remote oder <i class="fas fa-plane-departure mr-1"></i>mit Umzug',
        blueCard: 'Voraussetzungen für die Blaue Karte EU erfüllt',
        euFlagAlt: 'EU-Flagge',
        chips: {
            leadership: 'Teamführung',
            agile: 'Agile / CSM®',
            mentorship: 'Mentoring',
        },
        emailMe: 'E-Mail',
        photoAlt: 'Asif Rahman',
        awsCertified: 'AWS-zertifiziert',
        solutionsArchitect: 'Solutions Architect',
        coreStack: 'Kern-Stack',
        goLaravel: 'Go & Laravel',
    },

    glance: {
        title: 'Auf einen Blick',
        items: {
            years: { value: '7+', label: 'Jahre', note: 'im Backend Engineering' },
            users: { value: 'Millionen', label: 'Nutzer', note: 'auf den Web- und Mobile-Apps, für die ich entwickle' },
            team: { value: '30+', label: 'Engineers', note: 'im größten Team, das ich geführt habe' },
            downloads: { value: '5 Mio.+', label: 'Downloads', note: 'der Mobile-Apps, für die ich APIs entwickle' },
        },
    },

    impact: {
        title: 'Aktuelle Ergebnisse',
        items: {
            speed: {
                value: '800 → 200 ms',
                label: 'API-Antwortzeit',
                note: 'Nach der Migration von skyticket-Services von PHP zu Go mit Nebenläufigkeit',
            },
            uptime: {
                value: '99,9 %',
                label: 'Verfügbarkeit',
                note: 'Auf EKS mit ALB, WAF, Route 53, Auto Scaling und Rolling Updates',
            },
            cost: {
                value: '30 %',
                label: 'niedrigere AWS-Kosten',
                note: 'Durch das Verschieben selten genutzter Daten nach S3 Glacier und Glacier Deep Archive',
            },
        },
    },

    experience: {
        title: 'Berufserfahrung',
        jobs: {
            adventure: {
                title: 'Assistant Manager (Engineering)',
                dates: 'Feb. 2025 – heute',
                promotions: [
                    'Senior Software Engineer (Tech Lead) · Apr. 2023 – Jan. 2025',
                    'Software Engineer · Jan. 2023 – März 2023',
                ],
                bullets: [
                    {
                        label: 'Architektur',
                        text: 'Einer der leitenden Backend-Architekten von skyticket.jp und skyticket.com.',
                    },
                    { label: 'Skalierung', text: 'Backend-APIs für Web- und Mobile-Apps mit Millionen von Nutzern.' },
                    {
                        label: 'Microservices',
                        text: 'Migration des skyticket-Monolithen zu Microservices mit Laravel, Go und AWS.',
                    },
                    { label: 'Flugbuchung', text: 'Flugsuche und -buchung über GDS- und NDC-Anbieter.' },
                    { label: 'Hotels', text: 'Hotel-Services in Go, mit Kafka und Elasticsearch.' },
                    {
                        label: 'Performance',
                        text: 'skyticket-Services mit Nebenläufigkeit von PHP zu Go migriert und so die API-Antwortzeit von 800 ms auf 200 ms gesenkt.',
                    },
                    {
                        label: 'Cloud und SRE',
                        text: 'Cloud-Infrastruktur für das PCI-DSS-konforme globale Payment-Gateway, mit AWS, Terraform, Kubernetes und Argo CD.',
                    },
                    {
                        label: 'Zuverlässigkeit',
                        text: '99,9 % Verfügbarkeit auf EKS mit ALB, WAF, Route 53, Auto Scaling und Rolling Updates.',
                    },
                    {
                        label: 'Kosten',
                        text: 'AWS-Kosten um 30 % gesenkt, indem selten genutzte Daten nach S3 Glacier und Glacier Deep Archive verschoben wurden.',
                    },
                    { label: 'Testing', text: '100 % Line- und Branch-Coverage mit automatisierten Tests.' },
                    { label: 'Führung', text: 'Teams mit bis zu 30+ Engineers geführt, als Certified ScrumMaster®.' },
                    {
                        label: 'Wachstum',
                        text: 'Als einer der ersten Engineers ins Unternehmen gekommen und in 4 seiner 6 Entwicklungsteams tätig gewesen.',
                    },
                ],
            },
            unlocklive: {
                title: 'Software Engineer',
                dates: 'Jan. 2020 – Dez. 2022',
                promotions: [],
                bullets: [
                    {
                        label: 'SaaS',
                        text: 'Inventar-App für Amazon-Händler mit Stripe-Abonnements. Sie las E-Mails vieler Online-Shops per PHP-Regex aus, um Bestellungen, Sendungen, Stornierungen und Erstattungen zu verfolgen, mit manueller Erfassung jedes Schritts vom Lieferanten bis zum Versand oder zur Erstattung. Eine begleitende Chrome-Erweiterung diente als FBA-Rechner.',
                    },
                    {
                        label: 'Zahlungen',
                        text: 'Payment-Gateway mit bKash, Nagad, Dutch-Bangla Bank, City Bank, Eastern Bank und 3 weiteren, inklusive Händler-API, Gebühren und Auszahlungen. Genutzt vom Department of Shipping, der nationalen Schifffahrtsbehörde Bangladeschs.',
                    },
                    {
                        label: 'Department of Shipping',
                        text: 'Module für Terminbuchung und zweisprachige Beschwerden (Bangla/Englisch) für das <a href="https://erp.dos.gov.bd/" target="_blank" rel="noopener" class="text-primary hover:underline">ERP-Portal</a> der Schifffahrtsbehörde Bangladeschs, mit Laravel und React.',
                    },
                ],
            },
            stsolutions: {
                title: 'Software Engineer',
                dates: 'Apr. 2019 – Dez. 2019',
                promotions: [],
                bullets: [
                    {
                        label: 'Airlines',
                        text: 'Die App von US-Bangla Airlines (50k+ Nutzer) entwickelt, dazu einen RESTful-API-Wrapper um die API des ausländischen Buchungsanbieters, die für Mobile nicht effizient war. Außerdem Website und Apps von Regent Airways betreut. Zusammen über 500 Transaktionen pro Stunde.',
                    },
                    {
                        label: 'Events',
                        text: 'Event-Management-Plattform mit Sitzplatzbuchung, QR-Code-Tickets, Promo-Codes und Online-Zahlungen (bKash und Online-Banking), entwickelt mit Laravel und Vue.js.',
                    },
                    {
                        label: 'Schulaufnahme',
                        text: 'Plattform für Schulaufnahmen, auf der Eltern Schulen finden, Ausschreibungen lesen und sich online bewerben, mit einer mobilen API, abgesichert durch Laravel Passport.',
                    },
                ],
            },
        },
    },

    projects: {
        title: 'Projekte',
        workTitle: 'Berufliche Projekte',
        workIntro: 'Produktivsysteme, die ich im Job entwickelt habe.',
        viewLive: 'Live ansehen',
        work: {
            skyticket: {
                name: 'skyticket.jp',
                role: 'Architekt',
                text: 'Große japanische Reisebuchungsplattform (OTA), im Umbau zu Microservices mit Kafka & Elasticsearch. Einer ihrer leitenden Backend-Architekten. Die Migration von Services von PHP zu Go senkte die API-Antwortzeit von 800 ms auf 200 ms.',
            },
            payment: {
                name: 'Payment-Gateway',
                role: 'Cloud & SRE',
                text: 'Globales Payment-Gateway hinter skyticket, PCI-DSS-konform. Ich betreue Cloud-Infrastruktur und Zuverlässigkeit, mit Schwachstellen-Scans in Tenable.',
            },
            amazon: {
                name: 'Amazon-Seller-SaaS',
                role: 'Full Stack',
                text: 'Inventar-SaaS für Amazon-Händler, das Bestellungen, Sendungen und Erstattungen anhand von Shop-E-Mails verfolgte, mit Stripe-Abonnements. Die begleitende Chrome-Erweiterung, ein FBA-Rechner, gab per Web-Scraping und Keepa-API ein Go / No-Go für jeden Deal.',
            },
            paysenz: {
                name: 'Paysenz',
                role: 'Zahlungen',
                text: 'Payment-Gateway, das Händler mit bKash, Nagad, Dutch-Bangla Bank, City Bank, Eastern Bank und 3 weiteren verbindet, mit Händler-API, Gebührensätzen und Auszahlungen. Genutzt vom Department of Shipping, der nationalen Schifffahrtsbehörde Bangladeschs.',
            },
            usbangla: {
                name: 'US-Bangla-App',
                role: 'API-Entwicklung',
                text: 'Offizielle Airline-App und ihr Backend: ein RESTful-Wrapper um die API des ausländischen Buchungsanbieters, gebaut für Mobile. OAuth 2.0 mit Laravel Passport und Zahlungen über SSLCommerz.',
            },
            events: {
                name: 'Event-Management',
                role: 'Full Stack',
                text: 'Event-Management-Plattform mit Ticketbuchung, Sitzplatzvergabe, QR-Code-Tickets, Promo-Codes, Empfehlungen und Online-Zahlungen über ein lokales Gateway (bKash und Online-Banking).',
            },
        },
        ossTitle: 'Open Source',
        ossIntro: 'Eigene Projekte, in denen ich jeweils ein Thema vertiefe.',
        oss: {
            'go-mastery': 'Go-Idiome, Concurrency-Patterns und die Standardbibliothek, mit lauffähigen Beispielen.',
            'terraform-aws-mastery':
                'AWS mit Terraform: Dev, Staging und Prod, wiederverwendbare Module und S3 Remote State.',
            'laravel-k8s-local': 'Laravel auf einem lokalen Kubernetes-Cluster mit einem Befehl, mit CI auf kind.',
            'p2p-wallet': 'Ein Wallet ohne Double Spending: Row Locks, Idempotency Keys und Beträge in ganzen Cent.',
            'php-design-patterns': 'Erzeugungs-, Struktur- und Verhaltensmuster, jeweils mit lauffähiger Demo.',
            'php-solid-principles': 'SOLID-Prinzipien in PHP, mit je einem schlechten und einem guten Beispiel.',
        },
        allRepos: 'Alle Repositories auf GitHub',
    },

    terms: {
        'Chrome Extension': 'Chrome-Erweiterung',
        'Keepa API': 'Keepa-API',
        'Bank APIs': 'Bank-APIs',
        'QR Codes': 'QR-Codes',
        'Payment Gateway': 'Payment-Gateway',
        'REST APIs': 'REST-APIs',
    },

    skills: {
        title: 'Skills',
        intro: 'Vor allem Backend und Cloud, dazu Frontend, wenn die Arbeit es braucht',
        groups: {
            backend: 'Backend',
            data: 'Daten & Messaging',
            cloud: 'Cloud & Infrastruktur',
            devops: 'DevOps & Betrieb',
            architecture: 'Architektur & Methoden',
            frontend: 'Frontend & Tools',
        },
        ai: {
            title: 'KI-gestütztes Engineering',
            text: 'Ich nutze KI jeden Tag, um schneller zu arbeiten und mehr Fehler zu finden. Claude Code ist mein wichtigstes Coding-Tool, danach GitHub Copilot und ChatGPT. Gemini nutze ich für allgemeine Fragen. Was sie liefern, prüfe ich trotzdem, bevor etwas live geht.',
            uses: {
                coding: 'Coding und Refactoring',
                review: 'Code-Reviews und Tests',
                infra: 'Infrastruktur und Debugging',
                docs: 'Doku und Planung',
            },
        },
    },

    background: {
        title: 'Werdegang',
        educationTitle: 'Studium & Zertifikate',
        verifyOn: 'Auf {site} prüfen',
        certs: {
            bsc: {
                title: 'B.Sc. in Computer Science & Engineering',
                issuer: 'Daffodil International University',
                date: 'Abschluss Jan. 2019 · GPA: 3,79 / 4,00',
                text: 'Algorithmen, Datenstrukturen, Datenbanken, Netzwerke und Software Engineering.',
            },
            aws: {
                title: 'AWS Certified Solutions Architect – Associate',
                issuer: 'Amazon Web Services',
                date: 'Okt. 2026 – Okt. 2029',
                text: 'Sichere, belastbare und kosteneffiziente Systeme auf AWS entwerfen.',
            },
            csm: {
                title: 'Certified ScrumMaster® (CSM)',
                issuer: 'Scrum Alliance',
                date: 'Juni 2025 – Juni 2027',
                text: 'Sprint Planning, Reviews, Retros und Teams helfen, in kurzen Zyklen zu liefern.',
            },
            sql: {
                title: 'SQL (Advanced)',
                issuer: 'HackerRank',
                date: 'Jan. 2025',
                text: 'Komplexe Joins, Subqueries, Aggregationen und effiziente Abfragen.',
            },
        },
        recognitionTitle: 'Auszeichnungen',
        awards: {
            silver: {
                title: 'Silver Award',
                date: 'Juli 2026',
                text: 'Für Anpassungsfähigkeit und Durchhaltevermögen bei jedem Wandel im Unternehmen. Einer der ersten eingestellten Engineers und immer noch im Team.',
            },
            integrity: {
                title: 'Best Integrity Award',
                date: 'Juli 2024',
                text: 'Für Ehrlichkeit und Verantwortung: immer das Richtige tun und für das Ergebnis einstehen.',
            },
            employee: {
                title: 'Best Employee Award',
                date: 'Feb. 2024',
                text: 'Für Gesamtleistung und Wirkung im Team, unternehmensweit anerkannt.',
            },
            teamwork: {
                title: 'Best Teamwork Award',
                date: 'Juli 2023',
                text: 'Für klare Kommunikation und enge Zusammenarbeit über Teams hinweg, damit andere pünktlich liefern.',
            },
        },
        languagesTitle: 'Sprachen',
        languages: {
            english: { name: 'Englisch', level: 'Verhandlungssicher' },
            bengali: { name: 'Bengalisch', level: 'Muttersprache' },
            german: { name: 'Deutsch', level: 'Lerne ich gerade' },
        },
    },

    notFound: {
        title: 'Seite nicht gefunden | Md Asif Rahman',
        heading: 'Diese Seite gibt es nicht',
        text: 'Der Link ist vielleicht veraltet oder falsch geschrieben. Alles über mich finden Sie auf der Startseite.',
        back: 'Zurück zu itsasif.me',
    },

    footer: {
        title: 'Suchen Sie Verstärkung für Backend oder Cloud?',
        text: 'Voraussetzungen für die Blaue Karte EU erfüllt · Offen für die passende Rolle, remote oder mit Umzug.<br>Am schnellsten erreichen Sie mich per E-Mail.',
        place: 'Dhaka, Bangladesch.',
    },
};

export default de;
