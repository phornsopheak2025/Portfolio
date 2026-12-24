tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Kantumruy Pro", "sans-serif"],
        display: ["Plus Jakarta Sans", "Kantumruy Pro", "sans-serif"],
        khmer: ["Kantumruy Pro", "sans-serif"],
      },
      colors: {
        heroTop: "#d7dce5",
        heroBottom: "#c6cedc",
        charcoal: "#111827",
        slateBtn: "#525866",
        slateBtnHover: "#3d424d",
        aboutCard: "#eceef2",
        obsidian: "#0b0e14",
        obsidianCard: "#151922",
        obsidianBorder: "#242a38",
      },
      boxShadow: {
        "about-card":
          "0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 4px 10px -2px rgba(0, 0, 0, 0.04)",
        glass: "0 8px 32px 0 rgba(31, 38, 135, 0.07)",
      },
    },
  },
};

// <!-- ==================== BILINGUAL DICTIONARY & INTERACTIVE JS ==================== -->
// Complete Structured Bilingual Dictionary (English & Khmer)
const translations = {
  en: {
    metaTitle: "Phorn Sopheak | IT Support & Technical",
    "nav.brand": "Phorn Sopheak",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.works": "Works",
    "nav.services": "Services",
    "nav.experience": "Experience",
    "nav.contact": "Contact",
    "nav.langLabel": "Language",

    "hero.greeting": "Hello I'm",
    "hero.name": "Phorn Sopheak",
    "hero.role": "Computer Science Student | IT Support & Technical",
    "hero.bio":
      "Hands-on experience as a Software Officer. Skilled in computer setup and troubleshooting, operating system and software installation, PC assembly and upgrades, and basic network support. Also developing programming and web development skills through academic and personal projects.",
    "hero.ctaProjects": "View Projects",
    "hero.ctaContact": "Contact Me",

    "stats.expLabel": "Experience",
    "stats.expVal": "1+ Year",
    "stats.projLabel": "Projects",
    "stats.projVal": "3+",
    "stats.techLabel": "Tech Stack",
    "stats.techVal": "10+",
    "stats.availLabel": "Availability :",
    "stats.availVal": "Available for Work",

    "about.title": "About Me",
    "about.summary":
      'I\'m <strong class="text-charcoal font-semibold">Phorn Sopheak</strong>, a Software Officer at <strong class="text-charcoal font-semibold">Top Tech Computer</strong> in Phnom Penh and a fourth-year Computer Science student at the <strong class="text-charcoal font-semibold">Royal University of Phnom Penh (RUPP)</strong>. I specialize in building practical full-stack web applications, desktop automation utilities, and IoT systems with clean architecture and reliable performance.',
    "about.details":
      'From designing enterprise school management systems in <span class="font-medium text-charcoal">ASP.NET Core MVC &amp; SQL Server</span> to automating hardware barcode workflows with <span class="font-medium text-charcoal">Python</span> and building wireless <span class="font-medium text-charcoal">ESP32</span> hardware controllers, I enjoy solving real operational problems end-to-end.',
    "about.badgeLoc": "Phnom Penh, Cambodia",
    "about.badgeEdu": "B.Sc. Computer Science (RUPP)",
    "about.badgeRole": "Full-Stack & Desktop Dev",
    "about.learnMore": "Learn More",
    "about.showLess": "Show Less",
    "about.timelineLink": "View Career Timeline →",

    "skills.title": "My Tech Stack",
    "skills.subtitle": "Technologies I specialize in",
    "skills.tabAll": "All",
    "skills.tabWeb": "Web & Backend",
    "skills.tabDesktop": "Desktop & Mobile",
    "skills.tabSystems": "Database & Systems",
    "skills.card1Sub": "Enterprise & OOP",
    "skills.card2Sub": "MVC & REST APIs",
    "skills.card3Sub": "Automation & GUI",
    "skills.card4Sub": "Cross-Platform Apps",
    "skills.card5Sub": "ES6+ & DOM",
    "skills.card6Sub": "Express & APIs",
    "skills.card7Sub": "Responsive UI",
    "skills.card8Sub": "Relational Schema",
    "skills.card9Sub": "Embedded C & Wi-Fi",
    "skills.card10Sub": "Server & CLI",

    "works.eyebrow": "Portfolio",
    "works.title": "Featured Works",
    "works.subtitle":
      "A selection of academic and personal projects, including responsive e-commerce interfaces and interactive business websites.",
    "works.tabAll": "All (3)",
    "works.tabWeb": "Web",
    "works.tabDesktop": "Desktop",
    "works.tabIot": "IoT",
    "works.inspectBtn": "Inspect Case Study",
    "works.viewDemo": "View Demo",

    "proj.iot.badge": "Embedded & IoT",
    "proj.iot.title": "Smart LED IoT Control System",
    "proj.iot.desc":
      "Hardware-software IoT automation built on the ESP32 microcontroller enabling real-time wireless LED switching, brightness modulation, and scheduling via mobile app.",

    "proj.e4shop.badge": "React E-commerce",
    "proj.e4shop.title": "RUPP E4Shop — Online Shopping Website",
    "proj.e4shop.desc":
      "A responsive online storefront for browsing phones, computers, and watches. Includes product categories, filtering, product details, quick view, shopping cart interactions, and light/dark theme support.",
    "proj.coffee.badge": "Responsive Business Website",
    "proj.coffee.title": "Coffee Shop Website",
    "proj.coffee.desc":
      "A coffee shop website featuring a responsive navigation menu, shop introduction, menu section, customer testimonials, image gallery, and a contact form that opens the visitor's email application.",
    "proj.flower.badge": "Interactive Storefront",
    "proj.flower.title": "Flower — Online Flower Shop",
    "proj.flower.desc":
      "A flower shop storefront with product browsing, shopping cart and wishlist panels, interactive dialogs, responsive layouts, and contact and newsletter forms.",

    "proj.portfolio.badge": "Full-Stack Web",
    "proj.portfolio.title": "Developer Portfolio & Contact API",
    "proj.portfolio.desc":
      "Responsive developer showcase backed by a Node.js and Express.js REST API for handling validated client inquiries and interactive project filtering.",

    "services.eyebrow": "Services",
    "services.title": "What I Offer",
    "services.subtitle":
      "Tailored software development and technical solutions from concept to production.",
    "srv.web.title": "Full-Stack Web Development",
    "srv.web.desc":
      "Building responsive web portals, management dashboards, and RESTful APIs using ASP.NET Core MVC, Node.js, SQL Server, and Tailwind CSS.",
    "srv.desktop.title": "Desktop & Automation Software",
    "srv.desktop.desc":
      "Creating Windows desktop utilities, batch barcode/OCR scanners, and automated Excel reporting pipelines in Python and C# .NET.",
    "srv.iot.title": "Mobile & IoT Solutions",
    "srv.iot.desc":
      "Cross-platform Flutter mobile apps paired with ESP32 embedded hardware nodes over Wi-Fi and Bluetooth for smart device control.",
    "srv.sysadmin.title": "System Admin & Deployment",
    "srv.sysadmin.desc":
      "Linux (CentOS) server setup, silent bulk software provisioning, database administration, and IT diagnostics.",

    "exp.eyebrow": "Background",
    "exp.title": "Experience & Education",
    "exp.job1.role": "Software Officer",
    "exp.job1.period": "June 2025 – Present",
    "exp.job1.company": "Top Tech Computer • Phnom Penh, Cambodia",
    "exp.job1.b1":
      "Installed and configured operating systems, software, and drivers.",
    "exp.job1.b2":
      "Troubleshot laptop and desktop software issues, configured network connections, and assembled and upgraded desktop PCs.",
    "exp.job1.b3":
      "Provided technical support and computer maintenance to customers.",
    "exp.edu1.degree": "Bachelor of Science in Computer Science",
    "exp.edu1.period": "2023 – Present",
    "exp.edu1.school": "Royal University of Phnom Penh (RUPP)",
    "exp.work": "Work Experience",
    "exp.edu": "Education",
    "exp.job2.role": "Barista",
    "exp.job2.period": "2024 – 2025",
    "exp.job2.company": "Garden Coffee",
    "exp.job2.b1":
      "Prepared and served coffee, beverages, and food with attention to quality and customer service.",
    "exp.job2.b2": "Handled cash and card transactions accurately.",
    "exp.job2.b3":
      "Kept the workspace clean and organized, supported daily operations, and helped with stock and inventory.",
    "exp.edu2.degree": "High School",
    "exp.edu2.period": "2017 – 2023",
    "exp.edu2.school": "Kampong Samrong High School",
    "exp.edu3.degree": "Primary School",
    "exp.edu3.period": "2011 – 2017",
    "exp.edu3.school": "Hun Sen Samrong Primary School",
    "exp.lang": "Languages",
    "exp.lang.km": "Khmer",
    "exp.lang.kmv": "Mother tongue",
    "exp.lang.en": "English",
    "exp.lang.env":
      "Intermediate (Basic proficiency with good reading and listening comprehension).",
    "exp.sk": "Other Skills",
    "exp.sk.l1": "Programming Languages",
    "exp.sk.v1": "C/C++, Java, C#/.NET",
    "exp.sk.l2": "Web Development",
    "exp.sk.v2": "HTML, CSS, JavaScript, React.js, PHP/Laravel",
    "exp.sk.l3": "Mobile Development",
    "exp.sk.l4": "Databases",
    "exp.sk.l5": "Networking",
    "exp.sk.v3": "Dart & Flutter (currently studying, Year 4)",
    "exp.sk.v4": "Basic SQL and database management",
    "exp.sk.v5": "Basic networking and troubleshooting",
    "exp.edu1.desc":
      "Focused on Software Engineering, Relational Database Systems, Web Application Architecture (ASP.NET Core), Data Structures, and Linux System Administration.",

    "contact.eyebrow": "Get In Touch",
    "contact.title": "Let's Work Together",
    "contact.subtitle":
      "Have a web application, desktop automation tool, or software engineering opportunity in mind? Send a message below.",
    "contact.infoTitle": "Contact Information",
    "contact.infoDesc":
      "Available for freelance projects, full-time roles, and technical collaboration.",
    "contact.locLabel": "Location",
    "contact.locVal": "Phnom Penh, Cambodia",
    "contact.emailLabel": "Email",
    "contact.copyBtn": "Copy Email",
    "contact.copiedToast": "Copied!",

    "form.nameLabel": "Your Name",
    "form.namePlaceholder": "John Doe",
    "form.emailLabel": "Email Address",
    "form.emailPlaceholder": "john@example.com",
    "form.subjectLabel": "Subject",
    "form.subjectPlaceholder": "Web App / Desktop Automation / Collaboration",
    "form.messageLabel": "Message",
    "form.messagePlaceholder":
      "Tell me about your project requirements or timeline...",
    "form.submitBtn": "Send Message",
    "form.errEmpty": "Please complete all fields before sending.",
    "form.errEmail": "Please enter a valid email address.",
    "form.success": "Thank you, {name}! Your message has been received.",

    "footer.brand": "Phorn Sopheak",
    "footer.copyright": "Phorn Sopheak. Built with clean code & Tailwind CSS.",
    "footer.backTop": "Back to Top ↑",

    "modal.problemHeading": "Problem",
    "modal.solutionHeading": "Solution",
    "modal.outcomesHeading": "Key Outcomes",
    "modal.techHeading": "Tech Stack",
    "modal.closeBtn": "Close",
    "modal.githubBtn": "View GitHub Profile",
  },
  km: {
    metaTitle: "ផន សុភ័ក្រ | ប្រវត្តិរូប និងស្នាដៃការងារ",
    "nav.brand": "ផន សុភ័ក្រ",
    "nav.home": "ទំព័រដើម",
    "nav.about": "អំពីខ្ញុំ",
    "nav.skills": "ជំនាញ",
    "nav.works": "ស្នាដៃ",
    "nav.services": "សេវាកម្ម",
    "nav.experience": "បទពិសោធន៍",
    "nav.contact": "ទំនាក់ទំនង",
    "nav.langLabel": "ភាសា",

    "hero.greeting": "សួស្តី! ខ្ញុំឈ្មោះ",
    "hero.name": "ផន សុភ័ក្រ",
    "hero.role": "និស្សិតវិទ្យាសាស្ត្រកុំព្យូទ័រ | ជំនួយការបច្ចេកទេស IT",
    "hero.bio":
      "មានបទពិសោធន៍ការងារជាមន្ត្រីបច្ចេកទេសផ្នែក Software។ មានជំនាញក្នុងការដំឡើងប្រព័ន្ធប្រតិបត្តិការ កម្មវិធី និង Driver ការត្រួតពិនិត្យនិងដោះស្រាយបញ្ហាកុំព្យូទ័រ ការផ្គុំ និងធ្វើបច្ចុប្បន្នភាព PC ព្រមទាំងការគាំទ្របណ្ដាញកម្រិតមូលដ្ឋាន។ កំពុងបន្តអភិវឌ្ឍជំនាញសរសេរកម្មវិធី និងអភិវឌ្ឍគេហទំព័រ តាមរយៈការសិក្សា និងគម្រោងអនុវត្ត។",
    "hero.ctaProjects": "មើលគម្រោង",
    "hero.ctaContact": "ទាក់ទងមកខ្ញុំ",

    "stats.expLabel": "បទពិសោធន៍",
    "stats.expVal": "១+ ឆ្នាំ",
    "stats.projLabel": "គម្រោង",
    "stats.projVal": "៣+",
    "stats.techLabel": "បច្ចេកវិទ្យា",
    "stats.techVal": "១០+",
    "stats.availLabel": "ស្ថានភាពការងារ :",
    "stats.availVal": "ទំនេរសម្រាប់ការងារ",

    "about.title": "អំពីខ្ញុំ",
    "about.summary":
      'ខ្ញុំឈ្មោះ <strong class="text-charcoal font-semibold">ផន សុភ័ក្រ</strong> បច្ចុប្បន្នបម្រើការងារជា <strong class="text-charcoal font-semibold">មន្ត្រីផ្នែកកម្មវិធីកុំព្យូទ័រ (Software Officer)</strong> នៅ <strong class="text-charcoal font-semibold">Top Tech Computer</strong> និងកំពុងសិក្សាឆ្នាំទី៤ ជំនាញវិទ្យាសាស្ត្រកុំព្យូទ័រ នៅ <strong class="text-charcoal font-semibold">សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (RUPP)</strong>។ ខ្ញុំមានបទពិសោធន៍ក្នុងការដំឡើង និងកំណត់រចនាសម្ព័ន្ធប្រព័ន្ធប្រតិបត្តិការ កម្មវិធី និង Driver ការដោះស្រាយបញ្ហាកុំព្យូទ័រ ការរៀបចំបណ្ដាញ និងការផ្គុំ ឬធ្វើបច្ចុប្បន្នភាពកុំព្យូទ័រ។',
    "about.details":
      'ចាប់ពីការរចនាប្រព័ន្ធគ្រប់គ្រងសាលារៀនដោយប្រើ <span class="font-medium text-charcoal">ASP.NET Core MVC និង SQL Server</span> រហូតដល់ការបង្កើតកម្មវិធីស្កេនបាកូដស្វ័យប្រវត្តិដោយប្រើ <span class="font-medium text-charcoal">Python</span> និងប្រព័ន្ធបញ្ជាឧបករណ៍ឥតខ្សែ <span class="font-medium text-charcoal">ESP32</span> ខ្ញុំតែងតែផ្តោតលើការដោះស្រាយបញ្ហាការងារជាក់ស្តែង។',
    "about.badgeLoc": "រាជធានីភ្នំពេញ កម្ពុជា",
    "about.badgeEdu": "បរិញ្ញាបត្រវិទ្យាសាស្ត្រកុំព្យូទ័រ (RUPP)",
    "about.badgeRole": "អភិវឌ្ឍន៍ Full-Stack និង Desktop",
    "about.learnMore": "អានបន្ថែម",
    "about.showLess": "បង្រួមវិញ",
    "about.timelineLink": "មើលប្រវត្តិការងារ និងការសិក្សា →",

    "skills.title": "បច្ចេកវិទ្យារបស់ខ្ញុំ",
    "skills.subtitle": "បច្ចេកវិទ្យាដែលខ្ញុំមានជំនាញច្បាស់លាស់",
    "skills.tabAll": "ទាំងអស់",
    "skills.tabWeb": "វេប និង Backend",
    "skills.tabDesktop": "Desktop និងទូរស័ព្ទ",
    "skills.tabSystems": "ទិន្នន័យ និងប្រព័ន្ធ",
    "skills.card1Sub": "ប្រព័ន្ធ Enterprise និង OOP",
    "skills.card2Sub": "MVC និង REST APIs",
    "skills.card3Sub": "ស្វ័យប្រវត្តិកម្ម និង GUI",
    "skills.card4Sub": "កម្មវិធី Cross-Platform",
    "skills.card5Sub": "ES6+ និង DOM",
    "skills.card6Sub": "Express និង APIs",
    "skills.card7Sub": "រចនា UI ឆ្លាតវៃ",
    "skills.card8Sub": "គ្រប់គ្រងមូលដ្ឋានទិន្នន័យ",
    "skills.card9Sub": "Embedded C និង Wi-Fi",
    "skills.card10Sub": "ម៉ាស៊ីនមេ និង CLI",

    "works.eyebrow": "ស្នាដៃ",
    "works.title": "ស្នាដៃ និងគម្រោងឆ្នើម",
    "works.subtitle":
      "ជម្រើសគម្រោងសិក្សា និងគម្រោងផ្ទាល់ខ្លួន ដែលរួមមានគេហទំព័រពាណិជ្ជកម្មអេឡិចត្រូនិក និងគេហទំព័រអាជីវកម្មដែលអាចប្រើប្រាស់បានលើឧបករណ៍ផ្សេងៗ។",
    "works.tabAll": "ទាំងអស់ (៣)",
    "works.tabWeb": "វេប",
    "works.tabDesktop": "កុំព្យូទ័រ",
    "works.tabIot": "IoT",
    "works.inspectBtn": "មើលព័ត៌មានលម្អិត",
    "works.viewDemo": "មើលគម្រោង",

    "proj.iot.badge": "ប្រព័ន្ធ Embedded និង IoT",
    "proj.iot.title": "ប្រព័ន្ធបញ្ជាភ្លើង LED ឆ្លាតវៃ IoT",
    "proj.iot.desc":
      "ប្រព័ន្ធស្វ័យប្រវត្តិកម្មផ្នែករឹង និងសូហ្វវែរលើបន្ទះឈីប ESP32 ដែលអាចបិទបើកភ្លើង LED និងកំណត់ពន្លឺតាមរយៈកម្មវិធីទូរស័ព្ទឥតខ្សែ។",

    "proj.e4shop.badge": "គេហទំព័រលក់ទំនិញ React",
    "proj.e4shop.title": "RUPP E4Shop — គេហទំព័រទិញទំនិញអនឡាញ",
    "proj.e4shop.desc":
      "គេហទំព័រទិញទំនិញដែលអាចប្រើបានលើឧបករណ៍ផ្សេងៗ សម្រាប់ស្វែងរកទូរស័ព្ទ កុំព្យូទ័រ និងនាឡិកា។ មានមុខងារបែងចែកប្រភេទផលិតផល ត្រងផលិតផល មើលព័ត៌មានលម្អិត មើលរហ័ស និងគ្រប់គ្រងរទេះទំនិញ ព្រមទាំងប្ដូររូបរាងភ្លឺ/ងងឹត។",
    "proj.coffee.badge": "គេហទំព័រអាជីវកម្ម Responsive",
    "proj.coffee.title": "គេហទំព័រហាងកាហ្វេ",
    "proj.coffee.desc":
      "គេហទំព័រសម្រាប់ហាងកាហ្វេ ដែលមានម៉ឺនុយរុករក ការណែនាំអំពីហាង បញ្ជីភេសជ្ជៈ និងអាហារ មតិយោបល់អតិថិជន វិចិត្រសាលរូបភាព និងទម្រង់ទំនាក់ទំនងតាមរយៈកម្មវិធីអ៊ីមែល។",
    "proj.flower.badge": "គេហទំព័រហាងអន្តរកម្ម",
    "proj.flower.title": "Flower — គេហទំព័រហាងលក់ផ្កា",
    "proj.flower.desc":
      "គេហទំព័រហាងលក់ផ្កាដែលមានមុខងារមើលផលិតផល រទេះទំនិញ បញ្ជីចំណូលចិត្ត ផ្ទាំងបង្ហាញព័ត៌មានអន្តរកម្ម ការរចនា Responsive និងទម្រង់ទំនាក់ទំនង ព្រមទាំងចុះឈ្មោះទទួលព័ត៌មានថ្មីៗ។",

    "proj.portfolio.badge": "គេហទំព័រ Full-Stack",
    "proj.portfolio.title": "គេហទំព័រផតហ្វូលីយ៉ូ និង Contact API",
    "proj.portfolio.desc":
      "គេហទំព័របង្ហាញស្នាដៃដែលភ្ជាប់ជាមួយ Node.js និង Express.js REST API សម្រាប់គ្រប់គ្រងការផ្ញើសារទំនាក់ទំនងប្រកបដោយសុវត្ថិភាព។",

    "services.eyebrow": "សេវាកម្ម",
    "services.title": "សេវាកម្មរបស់ខ្ញុំ",
    "services.subtitle":
      "ដំណោះស្រាយអភិវឌ្ឍន៍សូហ្វវែរ និងបច្ចេកទេសតាមតម្រូវការ ចាប់ពីការរចនារហូតដល់ការដាក់ឱ្យប្រើប្រាស់។",
    "srv.web.title": "អភិវឌ្ឍន៍គេហទំព័រ Full-Stack",
    "srv.web.desc":
      "បង្កើតគេហទំព័រ ប្រព័ន្ធគ្រប់គ្រង Dashboard និង RESTful APIs ដោយប្រើ ASP.NET Core MVC, Node.js, SQL Server និង Tailwind CSS។",
    "srv.desktop.title": "កម្មវិធីកុំព្យូទ័រ និងស្វ័យប្រវត្តិកម្ម",
    "srv.desktop.desc":
      "អភិវឌ្ឍន៍កម្មវិធី Windows កម្មវិធីស្កេនបាកូដ/OCR និងប្រព័ន្ធបង្កើតរបាយការណ៍ Excel ដោយស្វ័យប្រវត្តិជាមួយ Python និង C# .NET។",
    "srv.iot.title": "ដំណោះស្រាយទូរស័ព្ទ និង IoT",
    "srv.iot.desc":
      "បង្កើតកម្មវិធីទូរស័ព្ទ Flutter ភ្ជាប់ជាមួយឧបករណ៍ ESP32 តាមរយៈ Wi-Fi និង Bluetooth សម្រាប់បញ្ជាឧបករណ៍ឆ្លាតវៃ។",
    "srv.sysadmin.title": "គ្រប់គ្រងប្រព័ន្ធ និងការដំឡើង",
    "srv.sysadmin.desc":
      "រៀបចំម៉ាស៊ីនមេ Linux (CentOS) ការដំឡើងកម្មវិធីជាក្រុមដោយស្វ័យប្រវត្តិ ការគ្រប់គ្រងទិន្នន័យ និងការដោះស្រាយបញ្ហាបច្ចេកទេស។",

    "exp.eyebrow": "ប្រវត្តិ",
    "exp.title": "បទពិសោធន៍ និងការសិក្សា",
    "exp.job1.role": "មន្ត្រីផ្នែកកម្មវិធីកុំព្យូទ័រ (Software Officer)",
    "exp.job1.period": "មិថុនា ២០២៥ – បច្ចុប្បន្ន",
    "exp.job1.company": "Top Tech Computer • រាជធានីភ្នំពេញ កម្ពុជា",
    "exp.job1.b1":
      "ដំឡើង និងកំណត់រចនាសម្ព័ន្ធប្រព័ន្ធប្រតិបត្តិការ (Operating Systems) កម្មវិធី និងកម្មវិធីបញ្ជាឧបករណ៍ (Drivers)។",
    "exp.job1.b2":
      "វិភាគ និងដោះស្រាយបញ្ហាផ្នែកកម្មវិធីលើកុំព្យូទ័រយួរដៃ និងកុំព្យូទ័រលើតុ កំណត់រចនាសម្ព័ន្ធការតភ្ជាប់បណ្ដាញ ព្រមទាំងផ្គុំ និងធ្វើបច្ចុប្បន្នភាពគ្រឿងបន្លាស់កុំព្យូទ័រ។",
    "exp.job1.b3": "ផ្ដល់សេវាគាំទ្របច្ចេកទេស និងថែទាំកុំព្យូទ័រជូនអតិថិជន។",
    "exp.edu1.degree":
      "បរិញ្ញាបត្រវិទ្យាសាស្ត្រកុំព្យូទ័រ (B.Sc. Computer Science)",
    "exp.edu1.period": "២០២៣ – បច្ចុប្បន្ន",
    "exp.edu1.school": "សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (RUPP)",
    "exp.work": "បទពិសោធន៍ការងារ",
    "exp.edu": "ការសិក្សា",
    "exp.job2.role": "បារីស្តា (Barista)",
    "exp.job2.period": "២០២៤ – ២០២៥",
    "exp.job2.company": "Garden Coffee",
    "exp.job2.b1":
      "រៀបចំ និងបម្រើកាហ្វេ ភេសជ្ជៈ និងមុខម្ហូបផ្សេងៗ ដោយយកចិត្តទុកដាក់លើគុណភាព និងការបម្រើអតិថិជន។",
    "exp.job2.b2": "ទទួលការទូទាត់ជាសាច់ប្រាក់ និងតាមកាតបានត្រឹមត្រូវ។",
    "exp.job2.b3":
      "រក្សាអនាម័យ និងរៀបចំកន្លែងធ្វើការឱ្យមានរបៀបរៀបរយ គាំទ្រប្រតិបត្តិការប្រចាំថ្ងៃ និងជួយគ្រប់គ្រងសម្ភារៈ ព្រមទាំងស្តុកទំនិញ។",
    "exp.edu2.degree": "វិទ្យាល័យ",
    "exp.edu2.period": "២០១៧ – ២០២៣",
    "exp.edu2.school": "វិទ្យាល័យកំពង់សំរោង",
    "exp.edu3.degree": "បឋមសិក្សា",
    "exp.edu3.period": "២០១១ – ២០១៧",
    "exp.edu3.school": "សាលាបឋមសិក្សា ហ៊ុន សែន សំរោង",
    "exp.lang": "ភាសា",
    "exp.lang.km": "ខ្មែរ",
    "exp.lang.kmv": "ភាសាកំណើត",
    "exp.lang.en": "អង់គ្លេស",
    "exp.lang.env": "កម្រិតមធ្យម មានសមត្ថភាពអាន និងស្ដាប់យល់បានល្អ។",
    "exp.sk": "ជំនាញផ្សេងៗ",
    "exp.sk.l1": "ភាសាសរសេរកម្មវិធី",
    "exp.sk.v1": "C/C++, Java, C#/.NET",
    "exp.sk.l2": "ការអភិវឌ្ឍគេហទំព័រ",
    "exp.sk.v2": "HTML, CSS, JavaScript, React.js, PHP/Laravel",
    "exp.sk.l3": "អភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ",
    "exp.sk.l4": "មូលដ្ឋានទិន្នន័យ",
    "exp.sk.l5": "បណ្ដាញកុំព្យូទ័រ",
    "exp.sk.v3": "Dart និង Flutter (កំពុងសិក្សា ឆ្នាំទី៤)",
    "exp.sk.v4": "SQL មូលដ្ឋាន និងការគ្រប់គ្រងមូលដ្ឋានទិន្នន័យ",
    "exp.sk.v5": "បណ្តាញមូលដ្ឋាន និងការដោះស្រាយបញ្ហា",
    "exp.edu1.desc":
      "ផ្តោតលើវិស្វកម្មសូហ្វវែរ ប្រព័ន្ធមូលដ្ឋានទិន្នន័យ ស្ថាបត្យកម្មកម្មវិធីវេប (ASP.NET Core) រចនាសម្ព័ន្ធទិន្នន័យ និងការគ្រប់គ្រងប្រព័ន្ធ Linux។",

    "contact.eyebrow": "ទំនាក់ទំនង",
    "contact.title": "សហការជាមួយខ្ញុំ",
    "contact.subtitle":
      "តើអ្នកមានគម្រោងគេហទំព័រ កម្មវិធីស្វ័យប្រវត្តិកម្ម ឬឱកាសការងារផ្នែកសូហ្វវែរមែនទេ? សូមផ្ញើសារមកខ្ញុំខាងក្រោម។",
    "contact.infoTitle": "ព័ត៌មានទំនាក់ទំនង",
    "contact.infoDesc":
      "រីករាយក្នុងការសហការលើគម្រោង Freelance ការងារពេញម៉ោង និងការពិគ្រោះយោបល់បច្ចេកទេស។",
    "contact.locLabel": "ទីតាំង",
    "contact.locVal": "រាជធានីភ្នំពេញ កម្ពុជា",
    "contact.emailLabel": "អ៊ីមែល",
    "contact.copyBtn": "ចម្លងអ៊ីមែល",
    "contact.copiedToast": "បានចម្លង!",

    "form.nameLabel": "ឈ្មោះរបស់អ្នក",
    "form.namePlaceholder": "ឧទាហរណ៍៖ សុខ ដារ៉ា",
    "form.emailLabel": "អាសយដ្ឋានអ៊ីមែល",
    "form.emailPlaceholder": "dara@example.com",
    "form.subjectLabel": "ប្រធានបទ",
    "form.subjectPlaceholder":
      "អភិវឌ្ឍន៍វេប / កម្មវិធីកុំព្យូទ័រ / សហការការងារ",
    "form.messageLabel": "ខ្លឹមសារសារ",
    "form.messagePlaceholder":
      "សូមរៀបរាប់អំពីតម្រូវការគម្រោង ឬពេលវេលារបស់អ្នក...",
    "form.submitBtn": "ផ្ញើសារ",
    "form.errEmpty": "សូមបំពេញព័ត៌មានគ្រប់ប្រអប់មុននឹងផ្ញើ។",
    "form.errEmail": "សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលឱ្យបានត្រឹមត្រូវ។",
    "form.success": "សូមអរគុណ {name}! សាររបស់អ្នកត្រូវបានទទួលដោយជោគជ័យ។",

    "footer.brand": "ផន សុភ័ក្រ",
    "footer.copyright": "ផន សុភ័ក្រ។ បង្កើតឡើងដោយកូដស្អាត និង Tailwind CSS។",
    "footer.backTop": "ត្រឡប់ទៅខាងលើ ↑",

    "modal.problemHeading": "បញ្ហាប្រឈម (Problem)",
    "modal.solutionHeading": "ដំណោះស្រាយ (Solution)",
    "modal.outcomesHeading": "លទ្ធផលសម្រេចបាន (Outcomes)",
    "modal.techHeading": "បច្ចេកវិទ្យាប្រើប្រាស់",
    "modal.closeBtn": "បិទ",
    "modal.githubBtn": "មើលគណនី GitHub",
  },
};

// Bilingual Project Case Studies Data (Problem / Solution / Outcomes / Tech Stack)
const projectCaseStudies = {
  iot: {
    en: {
      category: "Embedded Systems & IoT",
      title: "Smart LED IoT Control System",
      problem:
        "Traditional wired lighting switches lacked remote control, brightness scheduling, and real-time state feedback across rooms.",
      solution:
        "Programmed an ESP32 microcontroller in Embedded C to host a low-latency Wi-Fi/BLE control interface paired with a mobile control app for instant switching and PWM brightness control.",
      outcomes: [
        "Achieved sub-second wireless LED switching and smooth PWM dimming.",
        "Synchronized real-time hardware GPIO status with the mobile interface.",
        "Designed modular firmware adaptable to multi-channel smart home relays.",
      ],
      tags: ["ESP32", "Embedded C", "Wi-Fi / BLE", "Flutter", "IoT"],
    },
    km: {
      category: "ប្រព័ន្ធ Embedded និង IoT",
      title: "ប្រព័ន្ធបញ្ជាភ្លើង LED ឆ្លាតវៃ IoT",
      problem:
        "កុងតាក់ភ្លើងបែបប្រពៃណីមិនអាចបញ្ជាពីចម្ងាយ កំណត់កម្រិតពន្លឺ ឬបង្ហាញស្ថានភាពបិទបើកជាក់ស្តែងលើទូរស័ព្ទបានទេ។",
      solution:
        "សរសេរកម្មវិធី Embedded C លើបន្ទះឈីប ESP32 ភ្ជាប់ប្រព័ន្ធបញ្ជាឥតខ្សែតាម Wi-Fi/BLE ជាមួយកម្មវិធីទូរស័ព្ទ សម្រាប់បិទបើក និងសារ៉េពន្លឺភ្លើង LED ភ្លាមៗ។",
      outcomes: [
        "បញ្ជាបិទបើកភ្លើង LED ឥតខ្សែបានលឿន និងសារ៉េកម្រិតពន្លឺ PWM បានយ៉ាងរលូន។",
        "បង្ហាញស្ថានភាព GPIO របស់ឧបករណ៍ជាក់ស្តែងនៅលើអេក្រង់ទូរស័ព្ទ។",
        "រចនាកូដ Firmware ដែលអាចពង្រីកបន្ថែមទៅលើប្រព័ន្ធ Relay ផ្ទះឆ្លាតវៃបាន។",
      ],
      tags: ["ESP32", "Embedded C", "Wi-Fi / BLE", "Flutter", "IoT"],
    },
  },
  portfolio: {
    en: {
      category: "Full-Stack Web & REST API",
      title: "Developer Portfolio & Contact API",
      problem:
        "Needed a fast, responsive developer showcase capable of presenting technical projects clearly while securely handling visitor inquiries.",
      solution:
        "Built a clean, responsive portfolio frontend integrated with a Node.js and Express.js REST API endpoint featuring server-side input validation and sanitization.",
      outcomes: [
        "Responsive layout delivering smooth performance across mobile and desktop screens.",
        "Validated Express.js contact endpoint preventing malformed submissions.",
        "Clean modular architecture supporting instant bilingual switching.",
      ],
      tags: ["Node.js", "Express.js", "JavaScript", "Tailwind CSS", "HTML5"],
    },
    km: {
      category: "គេហទំព័រ Full-Stack និង REST API",
      title: "គេហទំព័រផតហ្វូលីយ៉ូ និង Contact API",
      problem:
        "ត្រូវការគេហទំព័របង្ហាញស្នាដៃដែលមានល្បឿនលឿន អាចបង្ហាញគម្រោងបច្ចេកទេសបានច្បាស់លាស់ និងទទួលសារទំនាក់ទំនងប្រកបដោយសុវត្ថិភាព។",
      solution:
        "បង្កើតគេហទំព័រផតហ្វូលីយ៉ូដែលភ្ជាប់ជាមួយ Node.js និង Express.js REST API ព្រមទាំងប្រព័ន្ធត្រួតពិនិត្យភាពត្រឹមត្រូវនៃទិន្នន័យមុនពេលបញ្ជូន។",
      outcomes: [
        "រចនាបថ Responsive ដំណើរការយ៉ាងរលូនទាំងលើអេក្រង់ទូរស័ព្ទ និងកុំព្យូទ័រ។",
        "ប្រព័ន្ធ Express.js API ត្រួតពិនិត្យសុវត្ថិភាពទិន្នន័យសារទំនាក់ទំនងបានត្រឹមត្រូវ។",
        "គាំទ្រការប្តូរភាសាអង់គ្លេស និងភាសាខ្មែរភ្លាមៗដោយមិនចាំបាច់ផ្ទុកទំព័រឡើងវិញ។",
      ],
      tags: ["Node.js", "Express.js", "JavaScript", "Tailwind CSS", "HTML5"],
    },
  },
};

let currentLang = "en";
let activeModalKey = null;
let isAboutExpanded = false;

// Apply Language Across Entire Document
function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem("portfolio_lang_v4", lang);

  // Toggle html class and lang attribute for Khmer typography styling
  document.documentElement.lang = lang;
  if (lang === "km") {
    document.documentElement.classList.add("lang-km");
  } else {
    document.documentElement.classList.remove("lang-km");
  }

  // Update Page Title
  document.title = translations[lang].metaTitle;

  // Update Toggle Button Active Pills (both desktop and mobile)
  document.querySelectorAll(".lang-toggle-btn").forEach((btn) => {
    const btnLang = btn.getAttribute("data-lang-btn");
    if (btnLang === lang) {
      btn.classList.add("bg-slateBtn", "text-white", "font-bold", "shadow-sm");
      btn.classList.remove("text-slate-700", "font-semibold");
    } else {
      btn.classList.remove(
        "bg-slateBtn",
        "text-white",
        "font-bold",
        "shadow-sm",
      );
      btn.classList.add("text-slate-700", "font-semibold");
    }
  });

  // Translate all elements with data-i18n
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = translations[lang][key];
    if (value !== undefined) {
      el.innerHTML = value;
    }
  });

  // Translate all input/textarea placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const value = translations[lang][key];
    if (value !== undefined) {
      el.setAttribute("placeholder", value);
    }
  });

  // Sync About "Learn More / Show Less" button state
  const learnMoreBtn = document.getElementById("learn-more-btn");
  if (learnMoreBtn) {
    learnMoreBtn.textContent = isAboutExpanded
      ? translations[lang]["about.showLess"]
      : translations[lang]["about.learnMore"];
  }

  // Re-render open Case Study modal if active
  if (activeModalKey) {
    renderProjectModalContent(activeModalKey);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Set Current Year
  document.getElementById("current-year").textContent =
    new Date().getFullYear();

  // Language Switcher Event Listeners
  document.querySelectorAll(".lang-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedLang = btn.getAttribute("data-lang-btn");
      setLanguage(selectedLang);
    });
  });

  // 1. Sticky Navbar Scroll Effect
  const navbar = document.getElementById("navbar");
  const handleScroll = () => {
    if (window.scrollY > 24) {
      navbar.classList.add("nav-scrolled");
    } else {
      navbar.classList.remove("nav-scrolled");
    }
  };
  window.addEventListener("scroll", handleScroll);
  handleScroll();

  // 2. Mobile Navigation Toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const openIcon = document.getElementById("menu-open-icon");
  const closeIcon = document.getElementById("menu-close-icon");

  mobileMenuBtn.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.toggle("hidden");
    openIcon.classList.toggle("hidden", !isHidden);
    closeIcon.classList.toggle("hidden", isHidden);
  });

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      openIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
    });
  });

  // 3. About Me "Learn More" Expandable Toggle
  const learnMoreBtn = document.getElementById("learn-more-btn");
  const aboutMorePanel = document.getElementById("about-more-panel");
  learnMoreBtn.addEventListener("click", () => {
    const isHidden = aboutMorePanel.classList.toggle("hidden");
    isAboutExpanded = !isHidden;
    learnMoreBtn.textContent = isAboutExpanded
      ? translations[currentLang]["about.showLess"]
      : translations[currentLang]["about.learnMore"];
  });

  // 4. Tech Stack Category Filtering
  const skillFilterBtns = document.querySelectorAll(".skill-filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      skillFilterBtns.forEach((b) => {
        b.classList.remove("bg-slate-700", "text-white");
        b.classList.add("text-slate-400");
      });
      btn.classList.add("bg-slate-700", "text-white");
      btn.classList.remove("text-slate-400");

      const filter = btn.getAttribute("data-skill-filter");
      skillCards.forEach((card) => {
        const categories = card.getAttribute("data-category").split(" ");
        if (filter === "all" || categories.includes(filter)) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 5. Projects Category Filtering
  const projectFilterBtns = document.querySelectorAll(".project-filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      projectFilterBtns.forEach((b) => {
        b.classList.remove("bg-slate-700", "text-white");
        b.classList.add("text-slate-400");
      });
      btn.classList.add("bg-slate-700", "text-white");
      btn.classList.remove("text-slate-400");

      const filter = btn.getAttribute("data-project-filter");
      projectCards.forEach((card) => {
        const cat = card.getAttribute("data-project-category");
        if (filter === "all" || cat === filter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 6. Scroll Reveal IntersectionObserver
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // 7. Copy Email Utility (using fallback execCommand for iframe safety)
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-feedback");
  copyEmailBtn.addEventListener("click", () => {
    const tempInput = document.createElement("input");
    tempInput.value = "phornsopheak.dev@gmail.com";
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand("copy");
      copyFeedback.textContent =
        translations[currentLang]["contact.copiedToast"];
      copyFeedback.classList.remove("hidden");
      setTimeout(() => copyFeedback.classList.add("hidden"), 3000);
    } catch (err) {
      copyFeedback.textContent = "phornsopheak.dev@gmail.com";
      copyFeedback.classList.remove("hidden");
    }
    document.body.removeChild(tempInput);
  });

  // 8. Inline Validated Contact Form Submission
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const subject = document.getElementById("sender-subject").value.trim();
    const message = document.getElementById("sender-message").value.trim();

    if (!name || !email || !subject || !message) {
      formStatus.textContent = translations[currentLang]["form.errEmpty"];
      formStatus.className = "text-xs font-semibold text-rose-600 block";
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formStatus.textContent = translations[currentLang]["form.errEmail"];
      formStatus.className = "text-xs font-semibold text-rose-600 block";
      return;
    }

    formStatus.textContent = translations[currentLang]["form.success"].replace(
      "{name}",
      name,
    );
    formStatus.className = "text-xs font-semibold text-emerald-700 block";
    contactForm.reset();
  });

  // Initialize persisted language from localStorage (defaults to English)
  const savedLang = localStorage.getItem("portfolio_lang_v4") || "en";
  setLanguage(savedLang);
});

// 9. Project Case Study Modal Controller
const modal = document.getElementById("project-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const modalCloseFooter = document.getElementById("modal-close-footer");

function renderProjectModalContent(key) {
  const study = projectCaseStudies[key];
  if (!study) return;
  const item = study[currentLang] || study.en;

  document.getElementById("modal-category").textContent = item.category;
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-problem").textContent = item.problem;
  document.getElementById("modal-solution").textContent = item.solution;

  const outcomesList = document.getElementById("modal-outcomes");
  outcomesList.innerHTML = item.outcomes.map((o) => `<li>${o}</li>`).join("");

  const tagsContainer = document.getElementById("modal-tags");
  tagsContainer.innerHTML = item.tags
    .map(
      (t) =>
        `<span class="px-2.5 py-1 rounded bg-slate-800 text-slate-300 text-[11px] font-medium">${t}</span>`,
    )
    .join("");
}

function openProjectModal(key) {
  if (!projectCaseStudies[key]) return;
  activeModalKey = key;
  renderProjectModalContent(key);
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeProjectModal() {
  activeModalKey = null;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

closeModalBtn.addEventListener("click", closeProjectModal);
modalCloseFooter.addEventListener("click", closeProjectModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeProjectModal();
  }
});
