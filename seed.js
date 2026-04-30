// ============================================================
// RECROIX - Complete Seed Script v3
// Creates: 25 Recruiters + 25 Jobs + 50 Candidates + ~100 Applications with ATS Scores
// Run: node seed.js (inside backend folder)
// ============================================================

require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt   = require("bcryptjs");

const MONGO_URI = process.env.MONGO_URI;

// ─────────────────────────────────────────────
// SCHEMAS (exact match to your models)
// ─────────────────────────────────────────────

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true },
  email:    { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  role:     { type: String, enum: ['candidate', 'recruiter'], default: 'candidate' },
  resume:   { type: String, default: '' },
  skills:   { type: [String], default: [] },
  bio:      { type: String, default: '' },
  company:  { type: String, default: '' },
}, { timestamps: true });

const jobSchema = new mongoose.Schema({
  title:        { type: String, required: true },
  company:      { type: String, required: true },
  location:     { type: String, required: true },
  type:         { type: String, enum: ['Full-time', 'Part-time', 'Remote', 'Internship'], required: true },
  description:  { type: String, required: true },
  requirements: { type: [String], default: [] },
  salary:       { type: String, default: 'Not disclosed' },
  recruiter:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  isOpen:       { type: Boolean, default: true },
}, { timestamps: true });

const applicationSchema = new mongoose.Schema({
  job:         { type: mongoose.Schema.Types.ObjectId, ref: 'Job',  required: true },
  candidate:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resume:      { type: String, required: true },
  coverLetter: { type: String, default: '' },
  status:      { type: String, enum: ['pending', 'reviewed', 'shortlisted', 'rejected'], default: 'pending' },
  atsScore:    { type: Number, default: 0 },
  atsDetails:  { type: Object, default: {} },
}, { timestamps: true });

applicationSchema.index({ job: 1, candidate: 1 }, { unique: true });

const User        = mongoose.model("User",        userSchema);
const Job         = mongoose.model("Job",         jobSchema);
const Application = mongoose.model("Application", applicationSchema);

// ─────────────────────────────────────────────
// 25 RECRUITERS
// ─────────────────────────────────────────────

const recruiters = [
  { name: "Aarav Sharma",    email: "aarav.sharma@techcorp.in",     password: "Aarav@123",   company: "TechCorp India",            bio: "Hiring top engineers for our growing tech team." },
  { name: "Priya Nair",      email: "priya.nair@infosys.com",       password: "Priya@456",   company: "Infosys Ltd",               bio: "Talent acquisition specialist at Infosys." },
  { name: "Rahul Mehta",     email: "rahul.mehta@wipro.com",        password: "Rahul@789",   company: "Wipro Technologies",        bio: "Looking for passionate developers to join Wipro." },
  { name: "Sneha Reddy",     email: "sneha.reddy@tcs.com",          password: "Sneha@321",   company: "Tata Consultancy Services", bio: "Recruiter at TCS with 5 years of experience." },
  { name: "Karan Patel",     email: "karan.patel@hcltech.com",      password: "Karan@654",   company: "HCL Technologies",          bio: "Building world-class teams at HCL." },
  { name: "Divya Menon",     email: "divya.menon@accenture.com",    password: "Divya@987",   company: "Accenture India",           bio: "HR lead at Accenture focusing on tech roles." },
  { name: "Amit Joshi",      email: "amit.joshi@cognizant.com",     password: "Amit@1234",   company: "Cognizant Technology",      bio: "Connecting talent with opportunity at Cognizant." },
  { name: "Pooja Iyer",      email: "pooja.iyer@capgemini.com",     password: "Pooja@2234",  company: "Capgemini India",           bio: "Recruiter specializing in software engineering roles." },
  { name: "Vikram Singh",    email: "vikram.singh@techm.com",       password: "Vikram@333",  company: "Tech Mahindra",             bio: "Passionate about building diverse engineering teams." },
  { name: "Ananya Das",      email: "ananya.das@ibm.com",           password: "Ananya@444",  company: "IBM India",                 bio: "Senior talent partner at IBM India." },
  { name: "Rohan Gupta",     email: "rohan.gupta@microsoft.com",    password: "Rohan@555",   company: "Microsoft India",           bio: "Hiring engineers and PMs at Microsoft India." },
  { name: "Nisha Kapoor",    email: "nisha.kapoor@amazon.com",      password: "Nisha@666",   company: "Amazon India",              bio: "Recruiter at Amazon focused on SDE and cloud roles." },
  { name: "Suresh Kumar",    email: "suresh.kumar@google.com",      password: "Suresh@777",  company: "Google India",              bio: "University and lateral hiring at Google India." },
  { name: "Meera Pillai",    email: "meera.pillai@zoho.com",        password: "Meera@888",   company: "Zoho Corporation",          bio: "Culture-first recruiter at Zoho." },
  { name: "Arjun Verma",     email: "arjun.verma@flipkart.com",     password: "Arjun@999",   company: "Flipkart",                  bio: "Scaling Flipkart's engineering org." },
  { name: "Kavya Rao",       email: "kavya.rao@swiggy.com",         password: "Kavya@1011",  company: "Swiggy",                    bio: "Talent acquisition at Swiggy for tech and product." },
  { name: "Nikhil Bose",     email: "nikhil.bose@zomato.com",       password: "Nikhil@202",  company: "Zomato",                    bio: "Hiring across engineering and data at Zomato." },
  { name: "Shruti Agarwal",  email: "shruti.agarwal@ola.com",       password: "Shruti@303",  company: "Ola Cabs",                  bio: "Building mobility tech teams at Ola." },
  { name: "Deepak Tiwari",   email: "deepak.tiwari@paytm.com",      password: "Deepak@404",  company: "Paytm",                     bio: "Fintech recruiter at Paytm." },
  { name: "Lakshmi Nambiar", email: "lakshmi.n@phonepe.com",        password: "Lakshmi@505", company: "PhonePe",                   bio: "Growing PhonePe's engineering team." },
  { name: "Rajesh Pandey",   email: "rajesh.pandey@byjus.com",      password: "Rajesh@606",  company: "BYJU'S",                    bio: "EdTech recruiter at BYJU'S." },
  { name: "Sonal Choudhary", email: "sonal.c@freshworks.com",       password: "Sonal@707",   company: "Freshworks",                bio: "SaaS talent specialist at Freshworks." },
  { name: "Manish Dubey",    email: "manish.dubey@myntra.com",      password: "Manish@808",  company: "Myntra",                    bio: "Hiring creative and tech talent at Myntra." },
  { name: "Tanvi Shah",      email: "tanvi.shah@razorpay.com",      password: "Tanvi@909",   company: "Razorpay",                  bio: "Fintech hiring lead at Razorpay." },
  { name: "Gaurav Mishra",   email: "gaurav.mishra@cleartax.com",   password: "Gaurav@010",  company: "ClearTax",                  bio: "Building India's top tax-tech team at ClearTax." },
];

// ─────────────────────────────────────────────
// 50 CANDIDATES with skills & resumes
// ─────────────────────────────────────────────

const candidates = [
  { name: "Aditya Kumar",     email: "aditya.kumar@gmail.com",     password: "Aditya@123",  skills: ["React", "Node.js", "MongoDB", "Express", "Git"],               bio: "Full stack developer with 3 years of MERN experience.",        resume: "Aditya Kumar | Full Stack Developer\n3 years experience in React, Node.js, MongoDB, Express. Built e-commerce platforms and REST APIs. Strong Git and CI/CD knowledge. B.Tech CSE from NIT Warangal." },
  { name: "Bhavna Sharma",    email: "bhavna.sharma@gmail.com",    password: "Bhavna@123",  skills: ["Python", "Machine Learning", "TensorFlow", "pandas", "SQL"],    bio: "ML engineer passionate about building intelligent systems.",    resume: "Bhavna Sharma | ML Engineer\nExperienced in TensorFlow, scikit-learn, pandas. Built recommendation systems and NLP models. M.Tech AI from IIT Bombay." },
  { name: "Chetan Verma",     email: "chetan.verma@gmail.com",     password: "Chetan@123",  skills: ["React Native", "JavaScript", "Redux", "Firebase", "REST API"],  bio: "Mobile developer with published apps on Play Store.",           resume: "Chetan Verma | Mobile Developer\n2 years React Native experience. Published 3 apps on Google Play. Strong Redux and Firebase skills. B.Tech from VIT Vellore." },
  { name: "Deepika Nair",     email: "deepika.nair@gmail.com",     password: "Deepika@123", skills: ["Figma", "Adobe XD", "HTML", "CSS", "User Research"],            bio: "UI/UX designer with a focus on accessibility and usability.",   resume: "Deepika Nair | UI/UX Designer\nProficient in Figma and Adobe XD. Conducted user research for 10+ projects. Strong portfolio in fintech and healthcare UX. B.Des from NID Ahmedabad." },
  { name: "Eshan Patel",      email: "eshan.patel@gmail.com",      password: "Eshan@123",   skills: ["Docker", "Kubernetes", "AWS", "Jenkins", "Linux"],              bio: "DevOps engineer who loves automating everything.",              resume: "Eshan Patel | DevOps Engineer\n3 years experience with Docker, Kubernetes, AWS. Set up CI/CD pipelines using Jenkins and GitHub Actions. Linux and shell scripting expert." },
  { name: "Falguni Das",      email: "falguni.das@gmail.com",      password: "Falguni@123", skills: ["SQL", "Power BI", "Python", "Excel", "Tableau"],                bio: "Data analyst turning raw data into business insights.",         resume: "Falguni Das | Data Analyst\nSkilled in SQL, Python, Power BI and Tableau. Built dashboards for sales and marketing teams. MBA from XLRI Jamshedpur." },
  { name: "Gaurav Singh",     email: "gaurav.singh@gmail.com",     password: "Gaurav@123",  skills: ["Java", "Spring Boot", "Microservices", "PostgreSQL", "Kafka"],  bio: "Backend engineer specializing in Java microservices.",          resume: "Gaurav Singh | Backend Engineer\n4 years Java and Spring Boot experience. Designed microservices handling 1M+ requests/day. Kafka and PostgreSQL expertise." },
  { name: "Harini Menon",     email: "harini.menon@gmail.com",     password: "Harini@123",  skills: ["Cybersecurity", "Penetration Testing", "SIEM", "Network Security", "CEH"], bio: "Security analyst with CEH certification.",          resume: "Harini Menon | Cybersecurity Analyst\nCEH certified. Experience with SIEM tools, vulnerability assessment, and incident response. Conducted pen tests for 5 enterprises." },
  { name: "Ishaan Roy",       email: "ishaan.roy@gmail.com",       password: "Ishaan@123",  skills: ["Product Management", "Agile", "Jira", "Data Analysis", "Figma"], bio: "Product manager with startup and enterprise experience.",      resume: "Ishaan Roy | Product Manager\n3 years PM experience. Launched 2 SaaS products from 0 to 1. Agile certified. Strong data-driven decision making. MBA from IIM Bangalore." },
  { name: "Jyoti Pillai",     email: "jyoti.pillai@gmail.com",     password: "Jyoti@123",   skills: ["React", "TypeScript", "Tailwind CSS", "Redux", "Next.js"],      bio: "Frontend developer obsessed with pixel-perfect UI.",            resume: "Jyoti Pillai | Frontend Developer\nExpert in React, TypeScript, Tailwind CSS and Next.js. Built responsive dashboards for fintech clients. 2 years experience." },
  { name: "Karan Iyer",       email: "karan.iyer@gmail.com",       password: "Karan@123",   skills: ["Node.js", "Express", "MongoDB", "REST API", "JWT"],             bio: "Backend developer with strong API design skills.",              resume: "Karan Iyer | Backend Developer\n2 years Node.js and Express experience. Built RESTful APIs for e-commerce and healthcare. JWT auth and MongoDB expert." },
  { name: "Lavanya Reddy",    email: "lavanya.reddy@gmail.com",    password: "Lavanya@123", skills: ["Python", "Django", "PostgreSQL", "REST API", "Docker"],         bio: "Python developer with Django and cloud deployment skills.",     resume: "Lavanya Reddy | Python Developer\n3 years Django and PostgreSQL experience. Deployed apps on AWS using Docker. REST API design and optimization expert." },
  { name: "Manoj Gupta",      email: "manoj.gupta@gmail.com",      password: "Manoj@123",   skills: ["Android", "Kotlin", "Java", "Firebase", "REST API"],           bio: "Android developer with 4 published apps.",                     resume: "Manoj Gupta | Android Developer\n3 years Kotlin and Java experience. Published 4 apps with 50K+ downloads. Firebase and REST API integration expert." },
  { name: "Neha Joshi",       email: "neha.joshi@gmail.com",       password: "Neha@123",    skills: ["Machine Learning", "Python", "scikit-learn", "NLP", "pandas"],  bio: "ML enthusiast working on NLP and recommendation systems.",      resume: "Neha Joshi | ML Engineer\nSpecialized in NLP and recommendation systems. Published research paper on sentiment analysis. M.Tech from IIT Delhi." },
  { name: "Om Prakash",       email: "om.prakash@gmail.com",       password: "OmPrak@123",  skills: ["AWS", "Terraform", "Ansible", "Docker", "Python"],              bio: "Cloud engineer with multi-cloud expertise.",                   resume: "Om Prakash | Cloud Engineer\n4 years AWS and Terraform experience. Managed infrastructure for 50+ microservices. Ansible automation and Python scripting." },
  { name: "Pallavi Bose",     email: "pallavi.bose@gmail.com",     password: "Pallavi@123", skills: ["Figma", "CSS", "React", "User Research", "Prototyping"],        bio: "Product designer who codes — bridging design and dev.",         resume: "Pallavi Bose | Product Designer\nFigma expert with React skills. Conducted 50+ user interviews. Portfolio includes apps for ed-tech and fintech sectors." },
  { name: "Qureshi Ahmed",    email: "qureshi.ahmed@gmail.com",    password: "Qureshi@123", skills: ["Java", "Microservices", "Spring Boot", "AWS", "MySQL"],         bio: "Senior Java developer with fintech domain experience.",         resume: "Qureshi Ahmed | Java Developer\n5 years Spring Boot and Microservices. Built payment gateway systems at a fintech startup. AWS deployment and MySQL optimization." },
  { name: "Ritu Kapoor",      email: "ritu.kapoor@gmail.com",      password: "Ritu@1234",   skills: ["Data Analysis", "SQL", "Python", "Excel", "Power BI"],         bio: "Data analyst with 2 years in e-commerce analytics.",           resume: "Ritu Kapoor | Data Analyst\n2 years e-commerce analytics experience. SQL query optimization, Python data wrangling, Power BI dashboard creation." },
  { name: "Sahil Tiwari",     email: "sahil.tiwari@gmail.com",     password: "Sahil@123",   skills: ["React", "Node.js", "GraphQL", "MongoDB", "TypeScript"],         bio: "Full stack developer with GraphQL and TypeScript expertise.",   resume: "Sahil Tiwari | Full Stack Developer\nMERN stack with GraphQL and TypeScript. Built real-time collaboration tools. 3 years experience. B.Tech from BITS Pilani." },
  { name: "Tanya Choudhary",  email: "tanya.c@gmail.com",          password: "Tanya@123",   skills: ["DevOps", "CI/CD", "GitHub Actions", "Kubernetes", "GCP"],       bio: "DevOps engineer specializing in GCP and GitHub Actions.",       resume: "Tanya Choudhary | DevOps Engineer\n2 years GCP and Kubernetes experience. Automated deployments using GitHub Actions. Reduced deployment time by 70%." },
  { name: "Udit Mishra",      email: "udit.mishra@gmail.com",      password: "Udit@1234",   skills: ["PHP", "Laravel", "MySQL", "Vue.js", "REST API"],                bio: "PHP and Laravel developer with Vue.js frontend skills.",        resume: "Udit Mishra | Web Developer\n3 years Laravel and MySQL experience. Built CRM systems for SMEs. Vue.js frontend and REST API integration." },
  { name: "Vandana Rao",      email: "vandana.rao@gmail.com",      password: "Vandana@123", skills: ["Cybersecurity", "Ethical Hacking", "OWASP", "Linux", "Python"], bio: "Cybersecurity analyst with ethical hacking certifications.",    resume: "Vandana Rao | Security Analyst\nOWASP Top 10 expert. Linux and Python for security automation. Conducted security audits for 10+ web applications." },
  { name: "Waseem Khan",      email: "waseem.khan@gmail.com",      password: "Waseem@123",  skills: ["React Native", "Redux", "TypeScript", "Firebase", "Expo"],      bio: "Cross-platform mobile developer with 3 years experience.",      resume: "Waseem Khan | Mobile Developer\n3 years React Native and Expo. Built fintech mobile apps with 100K+ users. TypeScript and Firebase expert." },
  { name: "Xenia D'Souza",    email: "xenia.dsouza@gmail.com",     password: "Xenia@1234",  skills: ["Product Management", "Scrum", "JIRA", "Roadmapping", "Analytics"], bio: "PM with a background in engineering and user research.",     resume: "Xenia D'Souza | Product Manager\nEngineering background with 2 years PM experience. Scrum certified. Launched mobile banking feature with 40% adoption." },
  { name: "Yash Agarwal",     email: "yash.agarwal@gmail.com",     password: "Yash@1234",   skills: ["Angular", "TypeScript", "Node.js", "PostgreSQL", "Docker"],     bio: "Full stack developer with Angular and Node expertise.",         resume: "Yash Agarwal | Full Stack Developer\nAngular and Node.js expert. Built enterprise dashboards for HR and ERP systems. PostgreSQL and Docker deployment." },
  { name: "Zara Hussain",     email: "zara.hussain@gmail.com",     password: "Zara@1234",   skills: ["UI/UX", "Figma", "Sketch", "CSS", "Branding"],                  bio: "Visual designer with strong branding and motion skills.",       resume: "Zara Hussain | UI/UX Designer\nFigma and Sketch expert. Brand identity and motion graphics experience. Built design systems for 3 startups." },
  { name: "Aryan Bansal",     email: "aryan.bansal@gmail.com",     password: "Aryan@123",   skills: ["Python", "Flask", "MongoDB", "REST API", "Heroku"],             bio: "Backend Python developer with Flask expertise.",               resume: "Aryan Bansal | Python Developer\n2 years Flask and MongoDB. Built REST APIs deployed on Heroku. Strong Python scripting and automation skills." },
  { name: "Bhumi Trivedi",    email: "bhumi.trivedi@gmail.com",    password: "Bhumi@123",   skills: ["React", "CSS", "JavaScript", "Bootstrap", "Git"],               bio: "Frontend developer with clean code and UI sensibility.",        resume: "Bhumi Trivedi | Frontend Developer\n1.5 years React experience. Built responsive landing pages and e-commerce UIs. Bootstrap and Git workflow." },
  { name: "Chirag Shah",      email: "chirag.shah@gmail.com",      password: "Chirag@123",  skills: ["Java", "Android", "Kotlin", "SQLite", "REST API"],              bio: "Android developer currently pursuing B.Tech.",                 resume: "Chirag Shah | Android Developer\nIntern-level Android developer. Built 2 college projects using Kotlin and SQLite. REST API integration skills." },
  { name: "Disha Mehta",      email: "disha.mehta@gmail.com",      password: "Disha@1234",  skills: ["Data Science", "Python", "R", "Tableau", "SQL"],                bio: "Data science fresher passionate about visualizations.",         resume: "Disha Mehta | Data Science Graduate\nFresher with strong Python, R, and SQL skills. Tableau visualizations for college projects. B.Sc Statistics from Delhi University." },
  { name: "Farhan Siddiqui",  email: "farhan.s@gmail.com",         password: "Farhan@123",  skills: ["Node.js", "Express", "MySQL", "Redis", "REST API"],             bio: "Backend developer with Redis caching expertise.",              resume: "Farhan Siddiqui | Backend Developer\n2 years Node.js and Express. Implemented Redis caching reducing API latency by 60%. MySQL optimization experience." },
  { name: "Garima Pandey",    email: "garima.pandey@gmail.com",    password: "Garima@123",  skills: ["Machine Learning", "Deep Learning", "PyTorch", "Python", "OpenCV"], bio: "Deep learning engineer focused on computer vision.",        resume: "Garima Pandey | ML Engineer\nPyTorch and OpenCV expert. Built object detection models for retail inventory. M.Tech from IIT Hyderabad." },
  { name: "Hari Krishnan",    email: "hari.krishnan@gmail.com",    password: "HariK@123",   skills: ["AWS", "EC2", "S3", "Lambda", "Terraform"],                      bio: "AWS certified cloud practitioner with hands-on experience.",   resume: "Hari Krishnan | Cloud Engineer\nAWS Certified Cloud Practitioner. EC2, S3, Lambda deployment experience. Terraform IaC for 10+ projects." },
  { name: "Isha Malhotra",    email: "isha.malhotra@gmail.com",    password: "Isha@1234",   skills: ["Figma", "User Testing", "Wireframing", "CSS", "React"],          bio: "UX designer bridging design thinking and front-end code.",      resume: "Isha Malhotra | UX Designer\nUser testing and wireframing specialist. React and CSS skills allow design handoff without friction. 2 years experience." },
  { name: "Jay Desai",        email: "jay.desai@gmail.com",        password: "JayD@1234",   skills: ["Go", "Microservices", "gRPC", "Docker", "PostgreSQL"],          bio: "Backend engineer working with Go and gRPC microservices.",      resume: "Jay Desai | Backend Engineer\n3 years Go and gRPC. Designed low-latency microservices at a logistics startup. Docker and PostgreSQL expertise." },
  { name: "Kritika Saxena",   email: "kritika.saxena@gmail.com",   password: "Kritika@123", skills: ["React", "Next.js", "Node.js", "MongoDB", "AWS"],                bio: "Full stack developer with cloud deployment experience.",        resume: "Kritika Saxena | Full Stack Developer\nNext.js and MERN stack expert. Deployed production apps on AWS. 2.5 years experience in product companies." },
  { name: "Lokesh Nair",      email: "lokesh.nair@gmail.com",      password: "Lokesh@123",  skills: ["Android", "Flutter", "Dart", "Firebase", "REST API"],           bio: "Flutter developer building beautiful cross-platform apps.",     resume: "Lokesh Nair | Flutter Developer\n2 years Flutter and Dart. Built cross-platform apps for healthcare and fitness. Firebase and REST API integration." },
  { name: "Meenal Jha",       email: "meenal.jha@gmail.com",       password: "Meenal@123",  skills: ["SQL", "MongoDB", "Data Analysis", "Python", "Power BI"],        bio: "Data analyst with a passion for healthcare data.",             resume: "Meenal Jha | Data Analyst\nHealthcare analytics background. SQL and MongoDB querying, Python analysis, Power BI reporting for clinical data." },
  { name: "Naveen Shetty",    email: "naveen.shetty@gmail.com",    password: "Naveen@123",  skills: ["DevOps", "Azure", "Jenkins", "Ansible", "Shell Scripting"],     bio: "DevOps engineer with Azure and Jenkins pipeline experience.",   resume: "Naveen Shetty | DevOps Engineer\n3 years Azure DevOps and Jenkins. Automated 20+ deployment pipelines. Ansible playbooks for config management." },
  { name: "Ojasvi Kulkarni",  email: "ojasvi.k@gmail.com",         password: "Ojasvi@123",  skills: ["Python", "FastAPI", "PostgreSQL", "Redis", "Docker"],           bio: "Backend developer with FastAPI and async Python skills.",       resume: "Ojasvi Kulkarni | Backend Developer\nFastAPI and async Python expert. PostgreSQL schema design and Redis caching. Docker deployment on GCP." },
  { name: "Pranav Ghosh",     email: "pranav.ghosh@gmail.com",     password: "Pranav@123",  skills: ["Cybersecurity", "Wireshark", "Metasploit", "Python", "Linux"],  bio: "Ethical hacker and security researcher.",                      resume: "Pranav Ghosh | Security Researcher\nEthical hacking with Metasploit and Wireshark. Bug bounty hunter with 15+ findings. Python for security scripts." },
  { name: "Rashi Gupta",      email: "rashi.gupta@gmail.com",      password: "Rashi@1234",  skills: ["Product Management", "User Research", "Analytics", "Figma", "SQL"], bio: "Product manager with a design and data background.",       resume: "Rashi Gupta | Product Manager\n2 years PM at a B2C startup. User research, A/B testing, SQL analytics, Figma prototyping. MBA from IIM Calcutta." },
  { name: "Sameer Yadav",     email: "sameer.yadav@gmail.com",     password: "Sameer@123",  skills: ["Vue.js", "Nuxt.js", "JavaScript", "REST API", "CSS"],           bio: "Frontend developer specializing in Vue.js ecosystem.",         resume: "Sameer Yadav | Frontend Developer\nVue.js and Nuxt.js specialist. Built SSR applications for e-commerce. REST API integration and CSS animations." },
  { name: "Tanishka Roy",     email: "tanishka.roy@gmail.com",     password: "Tanishka@12", skills: ["React", "JavaScript", "CSS", "Firebase", "Git"],                bio: "Fresher frontend developer eager to learn and grow.",          resume: "Tanishka Roy | Frontend Developer (Fresher)\nReact and JavaScript enthusiast. Built portfolio projects with Firebase backend. Final year B.Tech CSE." },
  { name: "Utkarsh Bajpai",   email: "utkarsh.bajpai@gmail.com",   password: "Utkarsh@12",  skills: ["Java", "Spring", "Hibernate", "Oracle DB", "REST API"],         bio: "Java developer with enterprise application experience.",        resume: "Utkarsh Bajpai | Java Developer\n3 years Spring and Hibernate. Built enterprise HR management system. Oracle DB and REST API design." },
  { name: "Vani Srinivasan",  email: "vani.srini@gmail.com",       password: "Vani@12345",  skills: ["ML", "Python", "Keras", "Computer Vision", "OpenCV"],           bio: "Computer vision researcher with Keras and OpenCV skills.",     resume: "Vani Srinivasan | Computer Vision Engineer\nKeras and OpenCV specialist. Real-time face recognition and gesture detection projects. M.Tech from IIT Madras." },
  { name: "Waqar Ansari",     email: "waqar.ansari@gmail.com",     password: "Waqar@123",   skills: ["Node.js", "Socket.io", "React", "MongoDB", "Redis"],            bio: "Full stack developer building real-time applications.",        resume: "Waqar Ansari | Full Stack Developer\nSocket.io and Redis for real-time features. MERN stack with 2 years experience. Built live chat and notification systems." },
  { name: "Yukta Verma",      email: "yukta.verma@gmail.com",      password: "Yukta@123",   skills: ["iOS", "Swift", "Objective-C", "Xcode", "Core Data"],            bio: "iOS developer with App Store published applications.",         resume: "Yukta Verma | iOS Developer\n2 years Swift and Xcode. Published 2 iOS apps with 20K+ downloads. Core Data and REST API integration." },
  { name: "Zaid Shaikh",      email: "zaid.shaikh@gmail.com",      password: "Zaid@1234",   skills: ["React", "Node.js", "MySQL", "Express", "Docker"],               bio: "Full stack developer with MySQL and Docker expertise.",         resume: "Zaid Shaikh | Full Stack Developer\nReact and Node.js with MySQL backend. Docker containerization and Express API design. 2 years experience." },
  { name: "Aditi Rajan",      email: "aditi.rajan@gmail.com",      password: "Aditi@123",   skills: ["Data Analysis", "R", "Python", "ggplot2", "SQL"],               bio: "Statistical analyst with strong R and Python background.",     resume: "Aditi Rajan | Statistical Analyst\nR and Python for statistical modeling. ggplot2 visualizations. SQL for data extraction. M.Sc Statistics from Chennai." },
];

// ─────────────────────────────────────────────
// JOB TEMPLATES
// ─────────────────────────────────────────────

const jobTemplates = [
  { title: "Full Stack Developer",      location: "Bangalore, Karnataka",  salary: "₹8,00,000 - ₹15,00,000",  type: "Full-time",   description: "Join our engineering team to build scalable MERN stack web applications used by thousands of customers.", requirements: ["React", "Node.js", "MongoDB", "REST API", "Git", "Express"] },
  { title: "Backend Engineer",          location: "Hyderabad, Telangana",  salary: "₹10,00,000 - ₹18,00,000", type: "Full-time",   description: "Build and maintain robust backend APIs and microservices that power our platform.", requirements: ["Node.js", "Express", "MongoDB", "REST API", "Docker", "AWS"] },
  { title: "Frontend React Developer",  location: "Pune, Maharashtra",     salary: "₹6,00,000 - ₹12,00,000",  type: "Full-time",   description: "Create pixel-perfect responsive UIs using React and modern CSS frameworks.", requirements: ["React", "TypeScript", "Tailwind CSS", "Redux", "Git", "CSS"] },
  { title: "DevOps Engineer",           location: "Chennai, Tamil Nadu",   salary: "₹12,00,000 - ₹20,00,000", type: "Full-time",   description: "Own our cloud infrastructure and CI/CD pipelines end to end.", requirements: ["Docker", "Kubernetes", "AWS", "Jenkins", "Linux", "CI/CD"] },
  { title: "UI/UX Designer",            location: "Remote",                salary: "₹5,00,000 - ₹10,00,000",  type: "Remote",      description: "Design intuitive user experiences for web and mobile products.", requirements: ["Figma", "User Research", "Prototyping", "CSS", "Adobe XD"] },
  { title: "Data Analyst Intern",       location: "Mumbai, Maharashtra",   salary: "₹15,000 - ₹25,000/month", type: "Internship",  description: "Assist the data team in building dashboards and generating business insights.", requirements: ["SQL", "Python", "Excel", "Power BI", "Data Analysis"] },
  { title: "Machine Learning Engineer", location: "Bangalore, Karnataka",  salary: "₹15,00,000 - ₹25,00,000", type: "Full-time",   description: "Build production-grade ML models for recommendations and NLP use cases.", requirements: ["Python", "Machine Learning", "TensorFlow", "scikit-learn", "pandas", "Docker"] },
  { title: "Mobile App Developer",      location: "Noida, Uttar Pradesh",  salary: "₹7,00,000 - ₹14,00,000",  type: "Full-time",   description: "Develop cross-platform apps using React Native for Android and iOS.", requirements: ["React Native", "Redux", "Firebase", "REST API", "TypeScript"] },
  { title: "Cybersecurity Analyst",     location: "Delhi, NCR",            salary: "₹9,00,000 - ₹16,00,000",  type: "Full-time",   description: "Protect our systems through vulnerability assessments and incident response.", requirements: ["Cybersecurity", "Penetration Testing", "SIEM", "Network Security", "Python"] },
  { title: "Product Manager",           location: "Bangalore, Karnataka",  salary: "₹18,00,000 - ₹30,00,000", type: "Full-time",   description: "Drive product roadmap and strategy working cross-functionally with engineering and design.", requirements: ["Product Management", "Agile", "Data Analysis", "Figma", "SQL"] },
];

// ─────────────────────────────────────────────
// ATS SCORE CALCULATOR
// ─────────────────────────────────────────────

function calculateATS(candidateSkills, jobRequirements, resumeText) {
  const resumeLower      = resumeText.toLowerCase();
  const reqLower         = jobRequirements.map(r => r.toLowerCase());
  const skillsLower      = candidateSkills.map(s => s.toLowerCase());

  // Match skills against requirements
  const matchedSkills    = reqLower.filter(req =>
    skillsLower.some(skill => skill.includes(req) || req.includes(skill)) ||
    resumeLower.includes(req)
  );
  const missingSkills    = reqLower.filter(req => !matchedSkills.includes(req));

  const totalKeywords    = reqLower.length;
  const matchCount       = matchedSkills.length;
  const rawScore         = totalKeywords > 0 ? (matchCount / totalKeywords) * 100 : 0;

  // Grade assignment
  let grade = "Poor";
  if (rawScore >= 85)      grade = "Excellent";
  else if (rawScore >= 70) grade = "Good";
  else if (rawScore >= 50) grade = "Average";
  else if (rawScore >= 30) grade = "Below Average";

  return {
    atsScore: Math.round(rawScore),
    atsDetails: {
      score:             Math.round(rawScore),
      grade,
      matchedSkills,
      missingSkills:     missingSkills.slice(0, 5),
      totalJobKeywords:  totalKeywords,
      matchCount,
      recommendation:    rawScore >= 70
        ? "Strong match — recommended for interview"
        : rawScore >= 50
        ? "Moderate match — consider for screening"
        : "Weak match — may not meet requirements",
    }
  };
}

// Statuses weighted towards realistic distribution
const statuses = [
  'pending', 'pending', 'pending', 'pending',
  'reviewed', 'reviewed', 'reviewed',
  'shortlisted', 'shortlisted',
  'rejected'
];

// Cover letter templates
function makeCoverLetter(candidateName, jobTitle, company) {
  return `Dear Hiring Team at ${company},

I am writing to express my strong interest in the ${jobTitle} position at ${company}. With my background and hands-on experience, I believe I would be a valuable addition to your team.

I have consistently delivered high-quality work and am passionate about continuous learning and growth. I am excited about the opportunity to contribute to ${company}'s mission and work alongside a talented team.

I would welcome the opportunity to discuss how my skills align with your needs.

Warm regards,
${candidateName}`;
}

// ─────────────────────────────────────────────
// MAIN SEED FUNCTION
// ─────────────────────────────────────────────

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB\n");

    // Clear all old data
    await Application.deleteMany({});
    await User.deleteMany({ role: "recruiter" });
    await User.deleteMany({ role: "candidate" });
    await Job.deleteMany({});
    console.log("🗑️  Cleared all old data\n");

    // ── CREATE RECRUITERS ──
    console.log("─── Creating Recruiters ───");
    const createdRecruiters = [];
    for (const r of recruiters) {
      const hashed = await bcrypt.hash(r.password, 10);
      const user   = await User.create({
        name: r.name, email: r.email, password: hashed,
        role: "recruiter", company: r.company, bio: r.bio, skills: [], resume: "",
      });
      createdRecruiters.push(user);
      console.log(`👤 Recruiter: ${r.name}`);
    }

    // ── CREATE JOBS ──
    console.log("\n─── Creating Jobs ───");
    const createdJobs = [];
    for (let i = 0; i < createdRecruiters.length; i++) {
      const template  = jobTemplates[i % jobTemplates.length];
      const recruiter = createdRecruiters[i];
      const job = await Job.create({
        title: template.title, company: recruiter.company,
        location: template.location, type: template.type,
        description: template.description, requirements: template.requirements,
        salary: template.salary, recruiter: recruiter._id, isOpen: true,
      });
      createdJobs.push(job);
      console.log(`💼 Job: ${template.title} @ ${recruiter.company}`);
    }

    // ── CREATE CANDIDATES ──
    console.log("\n─── Creating Candidates ───");
    const createdCandidates = [];
    for (const c of candidates) {
      const hashed = await bcrypt.hash(c.password, 10);
      const user   = await User.create({
        name: c.name, email: c.email, password: hashed,
        role: "candidate", bio: c.bio, skills: c.skills, resume: c.resume, company: "",
      });
      createdCandidates.push({ user, data: c });
      console.log(`🙋 Candidate: ${c.name}`);
    }

    // ── CREATE APPLICATIONS with ATS SCORES ──
    console.log("\n─── Creating Applications with ATS Scores ───");
    let appCount = 0;
    const usedPairs = new Set();

    // Each candidate applies to 2-3 random jobs
    for (const { user: candidate, data } of createdCandidates) {
      const numApps = Math.floor(Math.random() * 2) + 2; // 2 or 3 applications each
      const shuffled = [...createdJobs].sort(() => Math.random() - 0.5);

      for (let i = 0; i < Math.min(numApps, shuffled.length); i++) {
        const job = shuffled[i];
        const pairKey = `${job._id}-${candidate._id}`;
        if (usedPairs.has(pairKey)) continue;
        usedPairs.add(pairKey);

        const { atsScore, atsDetails } = calculateATS(
          data.skills, job.requirements, data.resume
        );

        const status = statuses[Math.floor(Math.random() * statuses.length)];

        await Application.create({
          job:         job._id,
          candidate:   candidate._id,
          resume:      data.resume,
          coverLetter: makeCoverLetter(data.name, job.title, job.company),
          status,
          atsScore,
          atsDetails,
        });

        appCount++;
        console.log(`📋 ${data.name} → ${job.title} | ATS: ${atsScore}% (${atsDetails.grade}) | Status: ${status}`);
      }
    }

    // ── FINAL SUMMARY ──
    console.log("\n");
    console.log("╔══════════════════════════════════════════════════════════════╗");
    console.log("║          🎉  RECROIX COMPLETE SEED SUMMARY                  ║");
    console.log("╠══════════════════════════════════════════════════════════════╣");
    console.log(`║  👤 Recruiters created  : ${String(createdRecruiters.length).padEnd(34)}║`);
    console.log(`║  💼 Jobs posted         : ${String(createdJobs.length).padEnd(34)}║`);
    console.log(`║  🙋 Candidates created  : ${String(createdCandidates.length).padEnd(34)}║`);
    console.log(`║  📋 Applications made   : ${String(appCount).padEnd(34)}║`);
    console.log("╠══════════════════════════════════════════════════════════════╣");
    console.log("║  SAMPLE RECRUITER LOGINS                                    ║");
    console.log("╠══════════════════════════════════════════════════════════════╣");
    recruiters.slice(0, 5).forEach(r => {
      console.log(`║  ${r.email.padEnd(34)} │ ${r.password.padEnd(14)}║`);
    });
    console.log("╠══════════════════════════════════════════════════════════════╣");
    console.log("║  SAMPLE CANDIDATE LOGINS                                    ║");
    console.log("╠══════════════════════════════════════════════════════════════╣");
    candidates.slice(0, 5).forEach(c => {
      console.log(`║  ${c.email.padEnd(34)} │ ${c.password.padEnd(14)}║`);
    });
    console.log("╚══════════════════════════════════════════════════════════════╝");
    console.log("\n🔌 All done! Disconnected from MongoDB.\n");

    await mongoose.disconnect();

  } catch (err) {
    console.error("❌ Seed error:", err.message);
    process.exit(1);
  }
}

seed();