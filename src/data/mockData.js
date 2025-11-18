export const MOCK_COMPANIES = [
  {
    id: 1,
    name: "TechVision Inc",
    location: "San Francisco, CA",
    industry: "Technology",
    employees: 1250,
    revenue: "$125M",
    founded: 2015,
    description: "Leading AI and cloud computing solutions provider",
    logo: "🚀"
  },
  {
    id: 2,
    name: "GreenEnergy Solutions",
    location: "Austin, TX",
    industry: "Energy",
    employees: 890,
    revenue: "$95M",
    founded: 2018,
    description: "Renewable energy and sustainability consulting",
    logo: "🌱"
  },
  {
    id: 3,
    name: "HealthCare Plus",
    location: "Boston, MA",
    industry: "Healthcare",
    employees: 2100,
    revenue: "$210M",
    founded: 2012,
    description: "Advanced healthcare management systems",
    logo: "🏥"
  },
  {
    id: 4,
    name: "FinTech Innovations",
    location: "New York, NY",
    industry: "Finance",
    employees: 650,
    revenue: "$78M",
    founded: 2019,
    description: "Digital banking and payment solutions",
    logo: "💰"
  },
  {
    id: 5,
    name: "EduLearn Platform",
    location: "Seattle, WA",
    industry: "Education",
    employees: 420,
    revenue: "$42M",
    founded: 2020,
    description: "Online learning and educational technology",
    logo: "📚"
  },
  {
    id: 6,
    name: "RetailMax Corporation",
    location: "Chicago, IL",
    industry: "Retail",
    employees: 3200,
    revenue: "$340M",
    founded: 2010,
    description: "E-commerce and retail management solutions",
    logo: "🛒"
  },
  {
    id: 7,
    name: "AutoDrive Systems",
    location: "Detroit, MI",
    industry: "Automotive",
    employees: 1580,
    revenue: "$165M",
    founded: 2016,
    description: "Autonomous vehicle technology and software",
    logo: "🚗"
  },
  {
    id: 8,
    name: "CloudNet Services",
    location: "San Jose, CA",
    industry: "Technology",
    employees: 980,
    revenue: "$112M",
    founded: 2017,
    description: "Cloud infrastructure and networking solutions",
    logo: "☁️"
  },
  {
    id: 9,
    name: "FoodChain Logistics",
    location: "Miami, FL",
    industry: "Logistics",
    employees: 1120,
    revenue: "$98M",
    founded: 2014,
    description: "Supply chain and food distribution services",
    logo: "🚚"
  },
  {
    id: 10,
    name: "MediaStream Plus",
    location: "Los Angeles, CA",
    industry: "Media",
    employees: 750,
    revenue: "$85M",
    founded: 2019,
    description: "Digital content streaming and production",
    logo: "🎬"
  }
];

// Mock API function
export const fetchCompanies = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_COMPANIES);
    }, 800);
  });
};
