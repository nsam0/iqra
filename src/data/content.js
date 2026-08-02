// Centralized content store for IQRA Public School Website
// VERIFIED DATA is marked explicitly. UNVERIFIED DATA is marked with placeholder metadata.

export const VERIFIED_INFO = {
  schoolName: "IQRA Public School",
  shortName: "IPS",
  tagline: "Modern education with Islamic education",
  address: "Sector 12, Shastri Nagar, Near RTO Road, Meerut, Uttar Pradesh – 250004",
  city: "Meerut",
  state: "Uttar Pradesh",
  pincode: "250004",
  landmark: "Near RTO Road",
  curriculum: "CBSE Pattern",
  grades: "Nursery to Class XII",
  phone: "+91 75204 75796",
  phoneFormatted: "+91 75204 75796",
  rawPhone: "917520475796",
  whatsappUrl: "https://wa.me/917520475796",
  instagramHandle: "@iqrapublicschoolmeerut",
  instagramUrl: "https://instagram.com/iqrapublicschoolmeerut",
  instagramFollowers: "1,583 followers",
  mapsUrl: "https://maps.google.com/?q=IQRA+Public+School+Sector+12+Shastri+Nagar+Meerut",
  embedMapUrl: "https://maps.google.com/maps?q=IQRA+Public+School+Sector+12+Shastri+Nagar+Meerut&t=&z=15&ie=UTF8&iwloc=&output=embed"
};

export const QUICK_STATS = [
  { label: "Curriculum Board", value: "CBSE Pattern", verified: true },
  { label: "Grades Offered", value: "Nursery to Class XII", verified: true },
  { label: "Location", value: "Sector 12, Shastri Nagar", verified: true },
  { label: "Est. Year", value: "To be updated", verified: false, placeholderText: "Est. Year to be confirmed" },
];

export const WHY_CHOOSE_US = [
  {
    id: 1,
    title: "Balanced Curriculum",
    description: "Harmonious blending of modern CBSE academic excellence with essential Islamic education, nurturing intellect and character side by side.",
    icon: "BookOpen",
    verified: true
  },
  {
    id: 2,
    title: "Comprehensive Grades (Nursery – XII)",
    description: "Complete learning pathway from early pre-primary foundations all the way to senior secondary academic milestones.",
    icon: "GraduationCap",
    verified: true
  },
  {
    id: 3,
    title: "Dedicated Faculty",
    description: "Qualified educators providing individualized guidance, academic mentoring, and strong moral values.",
    icon: "Users",
    verified: false,
    placeholderText: "Faculty metrics to be updated by school"
  },
  {
    id: 4,
    title: "Safe & Supportive Environment",
    description: "A secure, disciplined, and nurturing campus environment encouraging curiosity, respect, and holistic personal growth.",
    icon: "ShieldCheck",
    verified: false,
    placeholderText: "Campus details to be confirmed"
  }
];

export const ACADEMIC_DIVISIONS = [
  {
    title: "Pre-Primary Wing",
    grades: "Nursery, LKG, UKG",
    description: "Focus on play-based learning, basic numeracy, literacy skills, motor development, and foundational moral values.",
    highlights: ["Activity-based Learning", "Phonics & Language Building", "Basic Duas & Ethics"]
  },
  {
    title: "Primary Wing",
    grades: "Class I to V",
    description: "Building strong conceptual foundations in Mathematics, Science, Languages, Social Studies, and Nazra Quran.",
    highlights: ["CBSE Curriculum Baseline", "Nazra Quran & Tajweed", "Interactive Learning Labs"]
  },
  {
    title: "Middle Wing",
    grades: "Class VI to VIII",
    description: "Fostering analytical thinking, scientific inquiry, digital literacy, and deeper comprehension of Islamic history and ethics.",
    highlights: ["STEM Explorations", "Deeniayat & Character Studies", "Co-curricular Clubs"]
  },
  {
    title: "Secondary Wing",
    grades: "Class IX & X",
    description: "Rigorous CBSE board preparation, concept clarity, regular assessments, and career awareness alongside ethical grounding.",
    highlights: ["CBSE Board Preparation", "Lab Practicals & Projects", "Leadership & Values"]
  },
  {
    title: "Senior Secondary Wing",
    grades: "Class XI & XII",
    description: "Specialized academic streams preparing students for competitive examinations, higher education, and responsible citizenship.",
    highlights: ["Stream Options (To be updated)", "Board Exam Mentorship", "Career Counseling"]
  }
];

export const ISLAMIC_EDUCATION_HIGHLIGHTS = [
  {
    title: "Nazra Quran & Tajweed",
    desc: "Correct pronunciation and fluent recitation of the Holy Quran guided by competent instructors."
  },
  {
    title: "Deeniayat & Duas",
    desc: "Daily essential Supplications (Duas), Islamic etiquette (Adaab), and basic Islamic jurisprudence."
  },
  {
    title: "Moral & Character Building",
    desc: "Emphasis on honesty, respect for elders, kindness, discipline, and ethical responsibility in everyday life."
  },
  {
    title: "Seerah & History",
    desc: "Inspirational lessons from the life of Prophet Muhammad (PBUH) and Islamic heritage."
  }
];

export const SAMPLE_TESTIMONIALS = [
  {
    id: 1,
    quote: "IQRA Public School provides a wonderful balance of modern CBSE education with solid moral and Islamic values. The environment is respectful and encouraging.",
    author: "Parent of Class VI Student",
    location: "Shastri Nagar, Meerut",
    isSample: true
  },
  {
    id: 2,
    quote: "The teachers are approachable and attentive. My child has grown academically as well as in confidence and character.",
    author: "Parent of Class II Student",
    location: "RTO Road, Meerut",
    isSample: true
  },
  {
    id: 3,
    quote: "An excellent school in Sector 12 Shastri Nagar. It gives us peace of mind knowing our children receive modern education along with Islamic studies.",
    author: "Parent of Class IX Student",
    location: "Meerut",
    isSample: true
  }
];

export const PRINCIPAL_MESSAGE = {
  sampleText: `Welcome to IQRA Public School! Our vision is to empower students with contemporary knowledge, scientific inquiry, and critical thinking while embedding timeless Islamic values of integrity, empathy, and service. We believe that true education enlightens both the mind and the heart. We welcome parents to join hands with us in shaping bright futures.`,
  isSample: true,
  placeholderNotice: "Sample text — to be replaced with Principal's actual message by the school."
};

export const FACILITIES = [
  { title: "Science & Computer Labs", status: "To be confirmed by school", icon: "Laptop" },
  { title: "Library & Resource Center", status: "To be confirmed by school", icon: "BookOpen" },
  { title: "Sports Facilities", status: "To be confirmed by school", icon: "Trophy" },
  { title: "School Transport Service", status: "To be confirmed by school", icon: "Bus" },
  { title: "Smart Classrooms", status: "To be confirmed by school", icon: "Monitor" },
  { title: "CCTV & Campus Safety", status: "To be confirmed by school", icon: "Shield" },
];

export const INSTAGRAM_HIGHLIGHT_CATEGORIES = [
  { id: "sports", name: "Sports 2025-26", count: "Posts on Sports Events" },
  { id: "trip", name: "School Trips", count: "Educational Excursions" },
  { id: "ptm", name: "PTMs", count: "Parent Teacher Meetings" },
  { id: "prize", name: "Prize Distribution", count: "Student Achievements" },
  { id: "activities", name: "Classroom Activities", count: "Daily Learning" }
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    category: "sports",
    title: "Annual Sports Event & Tournament",
    image: "https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=800&q=80",
    caption: "Students actively participating in annual track & field events.",
    isPlaceholder: true
  },
  {
    id: 2,
    category: "trip",
    title: "Educational Field Visit",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    caption: "School trip fostering practical learning and outdoor exposure.",
    isPlaceholder: true
  },
  {
    id: 3,
    category: "prize",
    title: "Prize Distribution Ceremony",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    caption: "Recognizing academic and co-curricular excellence.",
    isPlaceholder: true
  },
  {
    id: 4,
    category: "ptm",
    title: "Parent-Teacher Meeting (PTM)",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80",
    caption: "Collaborative discussion between teachers and parents.",
    isPlaceholder: true
  },
  {
    id: 5,
    category: "activities",
    title: "Classroom Learning & Experiments",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    caption: "Interactive learning session inside modern classroom setup.",
    isPlaceholder: true
  },
  {
    id: 6,
    category: "sports",
    title: "Team Sports & Fitness",
    image: "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=800&q=80",
    caption: "Promoting physical fitness, teamwork, and healthy spirit.",
    isPlaceholder: true
  }
];

export const EVENTS_DATA = [
  {
    id: 1,
    title: "Annual Sports Tournament 2025-26",
    category: "Sports 2025-26",
    date: "Recent Highlight",
    description: "An exciting showcase of athletic talent, team games, and physical fitness among students across all grades.",
    image: "https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&w=800&q=80",
    isPlaceholder: true
  },
  {
    id: 2,
    title: "School Educational Excursion & Trip",
    category: "School Trip",
    date: "Recent Highlight",
    description: "An enriching educational trip giving students real-world insights, historical knowledge, and fun social bonding.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    isPlaceholder: true
  },
  {
    id: 3,
    title: "Academic Term Parent-Teacher Meeting",
    category: "PTM",
    date: "Regular Event",
    description: "Interactive session discussing student progress, academic performance, and holistic development with parents.",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80",
    isPlaceholder: true
  },
  {
    id: 4,
    title: "Annual Prize Distribution Ceremony",
    category: "Prize Distribution",
    date: "Recent Highlight",
    description: "Honoring outstanding student achievements in academics, sports, Quran recitation, and co-curricular activities.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    isPlaceholder: true
  }
];
