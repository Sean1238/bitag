import { Program, NewsItem, GalleryImage, SchoolHistoryEra, DepartmentUnit } from '../types';

export const SCHOOL_INFO = {
  name: "Ilocos Norte College of Arts and Trades",
  acronym: "INCAT",
  motto: "Hallmark of Brilliance and Excellence",
  founded: "1908",
  yearsOfExcellence: 117,
  address: "Brgy. 5, P. Gomez Street, Laoag City, 2900 Ilocos Norte, Philippines",
  phone: "+63 (077) 772-0243",
  email: "incat1908@yahoo.com.ph",
  division: "DepEd Schools Division of Laoag City",
  region: "Region I - Ilocos Region",
  schoolID: "300021",
  officePrincipal: "Office of the School Principal",
  operatingHours: "Monday to Friday, 7:30 AM – 5:00 PM",
  logoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsB7EHQChebcBKL2MFDFsuOGzXrmQU6X2fi5ctAsqXGA&s=10",
  heroImages: [
    {
      url: "https://files01.pna.gov.ph/ograph/2019/08/27/img-1272.jpg",
      title: "Main Campus Grounds & Heritage Building",
      caption: "Serving the youth of Laoag City and Ilocos Norte since 1908 with top-tier vocational and academic excellence."
    },
    {
      url: "https://lh3.googleusercontent.com/grass-cs/ACvplmNsHeUI1xKurWYutK6XyxM6ExBlB60PRJu9_AVLRMXzZixBFUaVhh3ewj598FrdD3XFQHTbbk6zbGlBaOmU1rsUlpcJiMN9TYjt4vRmg2F58WGvdLZoinD_dft1pyikH5lzHdSo=s260-w260-h208-n-k-no",
      title: "State-of-the-Art Technical-Vocational Laboratories",
      caption: "Equipped with industry-standard workshops for welding, electronics, technical drafting, culinary, and garment design."
    },
    {
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWQ2yuYAcrAtNzHBo-Kqiw8gsKFW7DG2pdmhryKzhAVg&s=10",
      title: "INCAT Administrative & Academic Complex",
      caption: "A vibrant learning hub nurturing competitive professionals, innovators, and skilled workforce leaders."
    }
  ]
};

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "g1",
    title: "INCAT Historical Front Gate & Quadrangle",
    url: "https://files01.pna.gov.ph/ograph/2019/08/27/img-1272.jpg",
    category: "Main Campus",
    description: "The iconic entrance along P. Gomez Street, welcoming thousands of students each academic year."
  },
  {
    id: "g2",
    title: "Academic Building & Science Wing",
    url: "https://lh3.googleusercontent.com/grass-cs/ACvplmNsHeUI1xKurWYutK6XyxM6ExBlB60PRJu9_AVLRMXzZixBFUaVhh3ewj598FrdD3XFQHTbbk6zbGlBaOmU1rsUlpcJiMN9TYjt4vRmg2F58WGvdLZoinD_dft1pyikH5lzHdSo=s260-w260-h208-n-k-no",
    category: "Workshops",
    description: "Modern classrooms supporting STEM, TVL, HUMSS, and ABM Senior High School strands."
  },
  {
    id: "g3",
    title: "Trades Workshop & Innovation Hub",
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWQ2yuYAcrAtNzHBo-Kqiw8gsKFW7DG2pdmhryKzhAVg&s=10",
    category: "Main Campus",
    description: "Dedicated practical facilities for TESDA National Certificate training and technical masterclasses."
  }
];

export const HISTORY_TIMELINE: SchoolHistoryEra[] = [
  {
    year: "1908",
    title: "Founding as Laoag Provincial Trade School",
    description: "Established under the American colonial period to train young Ilokanos in woodwork, carpentry, blacksmithing, and practical trades to boost regional industrial self-reliance."
  },
  {
    year: "1928",
    title: "Expansion to Ilocos Norte School of Arts and Trades (INSAT)",
    description: "Expanded curriculum to encompass higher trade technical skills, mechanical arts, and domestic science to meet growing regional infrastructure needs."
  },
  {
    year: "1969",
    title: "Republic Act No. 5947 Conversion",
    description: "Official legislative enactment converting the institution into the Ilocos Norte College of Arts and Trades (INCAT), granting collegiate status and pioneering teacher-education programs such as Bachelor of Science in Industrial Education (BSIE)."
  },
  {
    year: "2016",
    title: "DepEd K-12 Senior High School Launch",
    description: "Pioneered specialized TVL strands alongside academic tracks (STEM, HUMSS, ABM) in partnership with DepEd Division of Laoag City."
  },
  {
    year: "2020",
    title: "Digital & Technical Education Advancement",
    description: "Partnered with DepEd Division of Laoag City to launch hybrid learning modules and enhanced workshop facilities for Senior High School strands."
  },
  {
    year: "Present",
    title: "117 Years of Brilliance & Industry Leadership",
    description: "As the premier technical-vocational and academic college in Laoag City, INCAT continues to graduate high-performing professionals and TESDA NC certified specialists."
  }
];

export const PROGRAMS: Program[] = [
  // TVL & TESDA Programs
  {
    id: "smaw-nc2",
    title: "Shielded Metal Arc Welding (SMAW) NC II",
    category: "TESDA NC II",
    code: "SMAW-NC2",
    description: "Comprehensive training in heavy structural steel welding, pipe fabrication, safety protocols, and blueprint welding symbol interpretation.",
    duration: "268 Hours / 2 Semesters",
    careerPathways: ["Industrial Welder", "Pipe Fabricator", "Quality Control Inspector", "Shipyard Fabrication Technician"],
    keySubjects: ["Weld Carbon Steel Plates", "Weld Carbon Steel Pipes", "Safety & Blueprint Reading", "Materials Testing"],
    iconName: "Hammer",
    featured: true
  },
  {
    id: "tech-drafting",
    title: "Technical Drafting NC II",
    category: "TESDA NC II",
    code: "TD-NC2",
    description: "Master digital architectural drawing, AutoCAD drafting, structural detail layout, and 3D computer-aided building design.",
    duration: "240 Hours / 2 Semesters",
    careerPathways: ["CAD Operator", "Architectural Draftsman", "Engineering Layout Assistant", "BIM Technician"],
    keySubjects: ["Architectural Layout", "Structural Detailing", "AutoCAD 2D/3D Software", "Building Code Compliance"],
    iconName: "DraftingCompass",
    featured: true
  },
  {
    id: "food-beverage",
    title: "Food and Beverage Services NC II",
    category: "TESDA NC II",
    code: "FBS-NC2",
    description: "Professional hospitality training covering table service setups, fine dining etiquette, order taking, cocktail mixing, and event catering.",
    duration: "356 Hours / 2 Semesters",
    careerPathways: ["Hotel Service Supervisor", "Restaurant Captain", "Barista / Bartender", "Cruise Line F&B Staff"],
    keySubjects: ["Dining Area Preparation", "Food & Drink Service", "Bar Operations", "Guest Handling"],
    iconName: "Utensils",
    featured: true
  },
  {
    id: "bread-pastry",
    title: "Bread and Pastry Production NC II",
    category: "TESDA NC II",
    code: "BPP-NC2",
    description: "Artisanal baking and pastry arts including commercial bread, cakes, delicate pastries, dessert plating, and bakery management.",
    duration: "141 Hours / 1 Semester",
    careerPathways: ["Commercial Baker", "Pastry Chef", "Bakery Entrepreneur", "Confectionery Specialist"],
    keySubjects: ["Baking Yeast Breads", "Pastry Preparation", "Cake Decoration & Assembly", "Costing & Kitchen Safety"],
    iconName: "ChefHat",
    featured: true
  },
  {
    id: "electronics-assembly",
    title: "Electronic Products Assembly & Servicing NC II",
    category: "TESDA NC II",
    code: "EPAS-NC2",
    description: "Hands-on diagnostic, soldering, component assembly, circuit testing, and repair of consumer audio-video and home electronics.",
    duration: "260 Hours / 2 Semesters",
    careerPathways: ["Electronics Technician", "Circuit Board Inspector", "Audio/Video Repair Specialist", "Telecom Hardware Assistant"],
    keySubjects: ["PCB Assembly & Soldering", "Consumer Appliances Repair", "Audio/Video Systems", "Electronic Troubleshooting"],
    iconName: "Cpu",
    featured: true
  },
  {
    id: "dressmaking",
    title: "Dressmaking & Garment Design NC II",
    category: "TESDA NC II",
    code: "DM-NC2",
    description: "High-fashion garment construction, pattern making, fabric cutting, industrial sewing machine operation, and custom tailoring.",
    duration: "275 Hours / 2 Semesters",
    careerPathways: ["Pattern Maker", "Fashion Atelier Assistant", "Garment Quality Inspector", "Custom Tailor / Entrepreneur"],
    keySubjects: ["Drafting & Cutting Patterns", "Sewing Casual & Formal Wear", "Garment Finishing", "Textile Science"],
    iconName: "Scissors",
    featured: true
  },

  // Senior High School Academic Tracks
  {
    id: "shs-stem",
    title: "Science, Technology, Engineering & Mathematics (STEM)",
    category: "Senior High School",
    code: "SHS-STEM",
    description: "Rigorous academic preparation for college degrees in Engineering, Architecture, Computer Science, Information Technology, and Health Sciences.",
    duration: "Grade 11 - Grade 12 (2 Years)",
    careerPathways: ["Civil / Electrical Engineer", "Software Developer", "Architect", "Medical Professional", "Data Analyst"],
    keySubjects: ["Pre-Calculus & Basic Calculus", "General Physics 1 & 2", "General Chemistry", "Research & Innovation Capstone"],
    iconName: "Atom",
    featured: true
  },
  {
    id: "shs-tvl",
    title: "Technical-Vocational-Livelihood (TVL Strand)",
    category: "Senior High School",
    code: "SHS-TVL",
    description: "Direct industry pathway combining academic core subjects with embedded TESDA NC II certifications for immediate employability or college entry.",
    duration: "Grade 11 - Grade 12 (2 Years)",
    careerPathways: ["Certified Technical Specialist", "Industrial Entrepreneur", "Engineering Technologist", "Hospitality Practitioner"],
    keySubjects: ["Industrial Arts Specialties", "Home Economics Specialties", "Work Immersion (Industry Internship)", "Entrepreneurship"],
    iconName: "Wrench",
    featured: true
  },
  {
    id: "shs-humss",
    title: "Humanities and Social Sciences (HUMSS)",
    category: "Senior High School",
    code: "SHS-HUMSS",
    description: "Focused on human behavior, societal systems, civic engagement, communication, law, education, and public policy.",
    duration: "Grade 11 - Grade 12 (2 Years)",
    careerPathways: ["Lawyer", "Educator / Teacher", "Journalist / Broadcast Specialist", "Public Administrator", "Social Worker"],
    keySubjects: ["Creative Writing", "Philippine Politics & Governance", "Disciplines & Ideas in Social Sciences", "Community Engagement"],
    iconName: "BookOpen",
    featured: false
  },
  {
    id: "shs-abm",
    title: "Accountancy, Business and Management (ABM)",
    category: "Senior High School",
    code: "SHS-ABM",
    description: "Build foundational expertise in financial accounting, corporate management, marketing, economics, and business startup strategies.",
    duration: "Grade 11 - Grade 12 (2 Years)",
    careerPathways: ["Certified Public Accountant", "Business Owner / Founder", "Financial Analyst", "Marketing Director", "Bank Operations Specialist"],
    keySubjects: ["Fundamentals of Accountancy", "Business Math & Finance", "Organization & Management", "Business Ethics"],
    iconName: "TrendingUp",
    featured: false
  }
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "news-1",
    title: "INCAT Opens Early Registration for Academic Year 2025–2026",
    date: "August 1, 2025",
    category: "Enrollment",
    summary: "Incoming Grade 11 Senior High School students and TESDA NC II applicants may now submit enrollment requirements online or at the Registrar's Office.",
    content: "Ilocos Norte College of Arts and Trades (INCAT) officially announces the opening of early registration for incoming Senior High School students (STEM, TVL, HUMSS, ABM) and technical-vocational trainees for AY 2025-2026. Applicants are requested to prepare their SF9 (Form 138), Certificate of Good Moral Character, and PSA Birth Certificate. Priority slots are open for TVL specialization workshops.",
    important: true,
    author: "INCAT Registrar Office"
  },
  {
    id: "news-2",
    title: "INCAT Expands Campus Learning & Skill Workshop Facilities",
    date: "July 20, 2025",
    category: "Campus Life",
    summary: "New practical training modules and specialized equipment installed across TVL workshop laboratories in partnership with DepEd Laoag City.",
    content: "INCAT announces the expansion of its practical learning laboratories. Featuring upgraded tools for welding, drafting, culinary, and electronics, the new facilities enhance student hands-on technical training and TESDA assessment preparedness.",
    important: false,
    author: "INCAT Academic Council"
  },
  {
    id: "news-3",
    title: "INCAT TVL Students Triumph at Regional Skills Competition",
    date: "June 15, 2025",
    category: "Campus Life",
    summary: "Welding and Technical Drafting trainees secure Top Gold awards at the Region I Technical-Vocational Skills Olympics.",
    content: "Student delegates from INCAT's Shielded Metal Arc Welding (SMAW) and Technical Drafting departments earned highest honors at the 2025 Regional Skills Competition. The school administration commended the mentors and students for upholding INCAT's tradition as the 'Hallmark of Brilliance and Excellence'.",
    important: true,
    author: "INCAT Media Relations"
  },
  {
    id: "news-4",
    title: "Institutional Bulletin on Quality & Technical Skill Education",
    date: "May 10, 2025",
    category: "Academic",
    summary: "New workshop facility upgrades and industry partnerships announced for INCAT technical graduates.",
    content: "In an official bulletin to parents and students, the Office of the School Principal emphasized INCAT's ongoing modernization of culinary, welding, electronics, and CAD drafting labs. 'Our target is zero skill gaps—ensuring every INCAT graduate holds industry-proven TESDA competencies and academic readiness for higher education.'",
    important: false,
    author: "Office of the Principal"
  }
];

export const ACADEMIC_DEPARTMENTS: DepartmentUnit[] = [
  {
    name: "Technical-Vocational Livelihood (TVL) Department",
    description: "Oversees TESDA-accredited workshop laboratories for SMAW Welding, Technical Drafting, Food & Beverage Services, Bread & Pastry, EPAS Electronics, and Garment Design.",
    offerings: "TESDA NC II Certifications & SHS TVL Specialization Strands"
  },
  {
    name: "Science, Technology, Engineering & Math (STEM) Department",
    description: "Provides specialized instruction in higher mathematics, general physics, chemistry, scientific research, and technological innovation.",
    offerings: "Senior High School STEM Strand"
  },
  {
    name: "Humanities & Social Sciences (HUMSS) Department",
    description: "Fosters critical civic engagement, creative writing, political science, community leadership, and social research.",
    offerings: "Senior High School HUMSS Strand"
  },
  {
    name: "Accountancy, Business & Management (ABM) Department",
    description: "Prepares students in financial accounting, business ethics, corporate management, marketing, and entrepreneurship.",
    offerings: "Senior High School ABM Strand"
  },
  {
    name: "Guidance, Counseling & Student Affairs",
    description: "Offers career counseling, strand placement evaluation, student wellness programs, and youth development services.",
    offerings: "Student Welfare & Career Guidance"
  },
  {
    name: "Registrar & Administrative Services Office",
    description: "Manages official DepEd enrollment records, Form 138/SF9 credentials, transfer clearances, and student identification.",
    offerings: "Academic Documentation & Credentials"
  }
];

export const ENROLLMENT_STEPS = [
  {
    step: 1,
    title: "Online Inquiry / Physical Submission",
    description: "Fill out the online student profile form or visit the INCAT Registrar Office (P. Gomez St., Laoag City)."
  },
  {
    step: 2,
    title: "Document Evaluation",
    description: "Submit Form 138 / SF9 Report Card, Certificate of Good Moral Character, and PSA Birth Certificate copy."
  },
  {
    step: 3,
    title: "Track / Strand Interview & Assessment",
    description: "Consult with academic guidance counselors to match your career goals with TVL strands or STEM/HUMSS/ABM."
  },
  {
    step: 4,
    title: "Official Enrollment & ID Issuance",
    description: "Receive your official DepEd Student Number, class section schedule, and INCAT student identification card."
  }
];
