import HeroBackground from "@/components/HeroBackground";
import PageBackground from "@/components/PageBackground";
import DarkModeToggle from "@/components/DarkModeToggle";
import Timeline from "@/components/Timeline";

export default function Home() {
  // Combined timeline items sorted by date (most recent first)
  const timelineItems: Array<{
    type: 'work' | 'education';
    title: string;
    subtitle: string;
    date: string;
    location?: string;
    color: string;
    description: string[];
    customClass?: string;
    icon?: string;
    iconImage?: string;
    titleClass?: string;
    titleLink?: string;
    subExperiences?: Array<{
      title: string;
      subtitle: string;
      date: string;
      description: string[];
      titleLink?: string;
    }>;
  }> = [
    {
      type: "work" as const,
      title: "Apple",
      subtitle: "Software Engineer",
      date: "April 2025",
      location: "Cupertino, California, United States",
      color: "bg-neon-cyan",
      customClass: "apple-card",
      iconImage: "/Apple_logo_black.svg",
      titleClass: "apple-title",
      titleLink: "https://www.apple.com",
      description: [
        "Apple AIML",
      ],
    },
    {
      type: "education" as const,
      title: "Cornell University",
      subtitle: "Research Fellow",
      date: "June 2025",
      location: "Ithaca, New York, United States",
      color: "bg-neon-magenta",
      customClass: "cornell-card",
      iconImage: "/cu.png",
      titleClass: "cornell-title",
      titleLink: "https://www.cornell.edu",
      description: [
        "Developing the next-generation emission modelling and analyzer strategies for better urban planning and development",
        "Developed new architecture stack MOtor Vehicle Emission Simulator (MOVES) reducing compute time by 95%",
        "Supported the development of new path planning for 'low carbon emission' model",
      ],
    },
    {
      type: "work" as const,
      title: "Dexterity, Inc.",
      subtitle: "Software Engineer 2 - Contract",
      date: "July 2024",
      location: "Redwood City, California, United States",
      color: "bg-neon-yellow",
      customClass: "dexterity-card",
      iconImage: "/dexterity.png",
      titleClass: "dexterity-title",
      titleLink: "https://dexterity.ai",
      description: [
        "Developed real-time communication adapter for robot decision control",
        "Built diagnostic tools using Ethernet/IP protocol",
      ],
    },
    {
      type: "education" as const,
      title: "Cornell University",
      subtitle: "Master of Engineering, Computer Science",
      date: "May 2024",
      location: "Ithaca, New York",
      color: "bg-white",
      customClass: "cornell-card",
      iconImage: "/cu.png",
      titleClass: "cornell-title",
      titleLink: "https://www.cornell.edu",
      description: [],
      subExperiences: [
        {
          title: "NASA - National Aeronautics and Space Administration",
          subtitle: "Student Research Assistant - NASA USRC",
          date: "February 2024",
          description: [
            "Exploring the limits of human-drone interaction to enable coordination with each other and navigating the airspace safely and autonomously",
          ],
        },
        {
          title: "Cornell Engineering",
          subtitle: "Coding Interview peer advisor",
          date: "August 2023",
          description: [
            "Helped 100+ students prepare their profiles and hone their interviewing skills through mock coding interviews, system design interviews, and resume/cover letter reviews",
          ],
        },
        {
          title: "Cornell Ann S. Bowers College of Computing and Information Science",
          subtitle: "Graduate Teaching Research Specialist",
          date: "August 2023",
          description: [
            "CS1620 - Visual Computing in the Electronic Age",
            "Dr. Donald Peter Greenberg",
          ],
        },
        {
          title: "Utech - Urban Planning and Mobility Systems",
          subtitle: "System Design",
          date: "Aug 2023 - Aug 2024",
          description: [
            "Developed Data Ingestion pipelines for loading geospatial data from OSM, TIGERLines, Overture, and Shapefiles",
            "Experimentation and analysis of spatial mergers of road networks from multiple sources using Apache Spark and Apache Sedona",
            "Built CI/CD automation (GitHub Actions, Cron Jobs) and monitoring systems (SupervisorD, ELK)",
          ],
        },
      ],
    },
    {
      type: "work" as const,
      title: "Skylark Drones",
      subtitle: "Senior Full Stack Engineer",
      date: "July 2021",
      location: "Bengaluru, Karnataka, India",
      color: "bg-neon-magenta",
      customClass: "skylark-card",
      iconImage: "/skylark.png",
      titleClass: "skylark-title",
      titleLink: "https://www.skylarkdrones.com",
      description: [
        "Developed algorithms and APIs to compute mining-centric insights such as compliance reports, volumetric changes, and surface model analysis from 3D GeoTIFFs of the mine",
        "Designed and implemented cloud workflows for efficient processing, storage, and delivery of Geospatial data such as vectors, rasters, GeoTIFFs, 3d models, and 3D terrains",
        "Architecting, Implementing, and Optimising solutions across AWS services such as Cloudwatch, Cloudfront, Fargate, EC2, ECS, ECR, and S3",
        "Continuous evaluation of the security stature of the product and points of threat to maintain security certifications of ISO 27001 and SOC",
        "Translating client-driven UX requirements into reusable reactive components on the Vue framework styled by Material UI",
        "Creating independent Javascript packages and plugins for visualizing and interacting with 2d (Mapbox) and 3d (Cesium) maps",
      ],
      subExperiences: [
        {
          title: "Trailwise",
          subtitle: "Developer",
          date: "June 2022",
          description: [
            "Trailwise is a passion project aimed at combining my interest in maps and hiking to help fellow adventure seekers",
            "The platform provides 3D visualizations of trail routes with helpful landmarks and stats regarding ascent and descent",
          ],
        },
      ],
    },
    {
      type: "work" as const,
      title: "Makerzhub Pvt. Ltd.",
      subtitle: "Co-founder and CTO",
      date: "May 2021",
      color: "bg-neon-yellow",
      customClass: "makerzhub-card",
      iconImage: "/makerzhub.png",
      titleClass: "makerzhub-title",
      titleLink: "https://www.makerzhub.in",
      description: [
        "Developed real-time pricing algorithms for 3D printing marketplace",
        "Led full-stack development with team of 6 engineers",
        "Implemented first-of-its-kind instant quote processing system",
      ],
    },
    {
      type: "work" as const,
      title: "Akamai Technologies",
      subtitle: "Software Engineer 2",
      date: "2019",
      location: "Bangalore Urban, Karnataka, India",
      color: "bg-neon-green",
      customClass: "akamai-card",
      iconImage: "/akamai.png",
      titleClass: "akamai-title",
      titleLink: "https://www.akamai.com",
      description: [
        "SME on Data Warehousing, Application Integration, Data Engineering, OLAP/OLTP reporting",
        "Spearheaded efforts on Data Cataloguing and real-time ETL monitoring at the CIO",
      ],
      subExperiences: [
        {
          title: "Software Engineer - App Architecture and Integration",
          subtitle: "",
          date: "July 2019",
          description: [
            "Built cross-application access integration and data pipelines on the Anypoint platform leveraging Mulesoft API's, Queues, Hooks and Auth",
            "SME for finance and HR BU to create ETL pipelines using Oracle Data Integrator and PLSQL for Data Analytics, Warehousing and Reporting",
            "Developed automation frameworks for ODI and Mulesoft to reduce development turnaround times and introduce continuous integration",
          ],
        },
        {
          title: "Intern - Architecture and Data Engineering",
          subtitle: "",
          date: "February 2019",
          description: [
            "Developed frameworks to monitor the status and uptime of an internal big data platform",
            "Worked with Apache Hadoop, HDFS, Zookeeper, Monit, SupervisorD, Graphana",
          ],
        },
      ],
    },
    {
      type: "education" as const,
      title: "M S Ramaiah Institute of Technology",
      subtitle: "Bachelor of Engineering, Information Science",
      date: "2015",
      location: "Bangalore, India",
      color: "bg-neon-magenta",
      customClass: "ramaiah-card",
      iconImage: "/ramaih.png",
      titleClass: "ramaiah-title",
      titleLink: "https://msrit.edu",
      description: [],
      subExperiences: [
        {
          title: "Ramaiah Institute Of Technology",
          subtitle: "Summer Internship Coordinator",
          date: "June 2018",
          description: [
            "Organised the annual developer Internship program for the Department of ISE",
            "Mentored eight teams on web development, app development, and machine learning approaches to help them develop innovative IoT solutions for smarter farming",
            "Notable projects were - Analytical methods for crop rotation, Soil health monitoring through ground sensors for continuous nutrition in the water line",
          ],
        },
        {
          title: "Saroj R.Dusad Trust",
          subtitle: "Application Developer",
          date: "August 2017",
          description: [
            "Developed a Tactile Auditory Learning Kit (TALK) that aids visually impaired students in comprehending images on braille paper with interactive voice-over and guidance",
            "The kit was inculcated into the curriculum at the Mathru School for the visually impaired to help the teachers in their work",
          ],
        },
        {
          title: "Ramaiah Memorial Hospital",
          subtitle: "Web Application Developer",
          date: "July 2017",
          description: [
            "Designed and developed a Leave management portal for the hospital staff to digitize the attendance system",
          ],
        },
        {
          title: "Campus Stories",
          subtitle: "Founder",
          date: "August 2017",
          description: [
            "Founded Campus Stories as an umbrella brand for developing and publishing information managements systems for colleges",
            "Developed the MSRIT CONNECT ecosystem, comprising of an Android App, Website and Backend Server, to help students at Ramaiah Institute to track their academics and stay updated on college events",
          ],
        },
        {
          title: "Edhitha Unmanned Aerial Systems",
          subtitle: "Lead Systems Engineer",
          date: "August 2015",
          titleLink: "https://www.linkedin.com/company/edhithauas/posts/?feedView=all",
          description: [
            "Designed high-speed image processing pipelines using OpenCV and TensorFlow to classify ground and aerial objects around the UAS",
            "Designed and developed the Ground Control Station (GCS) to monitor real-time performance stats and handle all communications with the UAS during a mission",
            "Experienced in assembling, configuring and piloting UAVs",
            "Captained the team for the 2018 AUVSI SUAS Competition in Maryland, USA and secured 10th place Internationally",
          ],
        },
      ],
    },
    {
      type: "education" as const,
      title: "St. Josephs PU College",
      subtitle: "PUC",
      date: "2013",
      color: "bg-neon-yellow",
      customClass: "sjpuc-card",
      icon: "🎓",
      titleClass: "sjpuc-title",
      titleLink: "https://sjpuc.in",
      description: [],
    },
    {
      type: "education" as const,
      title: "Sishu Griha Montessori and High School",
      subtitle: "",
      date: "2001",
      color: "bg-neon-green",
      customClass: "sishugriha-card",
      iconImage: "/sishugriha_logo.png",
      titleClass: "sishugriha-title",
      titleLink: "https://www.sishugriha.in",
      description: [],
    },
  ];

  return (
    <div className="min-h-screen font-mono relative">
      <DarkModeToggle />
      <PageBackground />
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center p-4 md:p-8 relative overflow-hidden">
        <HeroBackground />
        <div className="max-w-4xl w-full relative z-15">
          <div className="brutalist-border brutalist-shadow-lg bg-white dark:bg-white text-black p-6 md:p-12 mb-8">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold mb-4 md:mb-6 uppercase tracking-tight text-black">
              ROOPAK
              <br />
              SRINIVASAN
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 font-bold text-black">
              SOFTWARE ENGINEER & DEVELOPER
            </p>
            <div className="flex flex-wrap gap-3 md:gap-4">
              <a
                href="https://linkedin.com/in/roopak-srinivasan"
                target="_blank"
                rel="noopener noreferrer"
                className="brutalist-button bg-neon-magenta text-black px-4 md:px-6 py-2 md:py-3 text-sm md:text-base font-bold uppercase inline-block"
              >
                LINKEDIN
              </a>
              <a
                href="https://github.com/roopak1997"
                target="_blank"
                rel="noopener noreferrer"
                className="brutalist-button bg-neon-yellow text-black px-4 md:px-6 py-2 md:py-3 text-sm md:text-base font-bold uppercase inline-block"
              >
                GITHUB
              </a>
            </div>
          </div>

          {/* Skills Section */}
          <div className="brutalist-border brutalist-shadow bg-white dark:bg-white text-black p-4 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4 uppercase text-black">SKILLS</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              <div>
                <h3 className="font-bold mb-1 md:mb-2 text-sm md:text-base">LANGUAGES:</h3>
                <p className="text-xs md:text-sm">Python, JavaScript, TypeScript, Java, SQL, Bash</p>
              </div>
              <div>
                <h3 className="font-bold mb-1 md:mb-2 text-sm md:text-base">FRAMEWORKS:</h3>
                <p className="text-xs md:text-sm">Django, Flask, NodeJS, FastAPI, React, NextJS, Vue</p>
              </div>
              <div>
                <h3 className="font-bold mb-1 md:mb-2 text-sm md:text-base">TOOLS:</h3>
                <p className="text-xs md:text-sm">Git, Oracle Data Integrator, Tableau, CyberArk, Jira, Jenkins</p>
              </div>
              <div>
                <h3 className="font-bold mb-1 md:mb-2 text-sm md:text-base">PLATFORMS:</h3>
                <p className="text-xs md:text-sm">AWS, GCP, Docker, Firebase, Linux, Kubernetes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Combined Timeline */}
      <section className="py-12 md:py-20 px-4 md:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <Timeline items={timelineItems} />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 md:py-12 px-4 md:px-8 bg-neon-cyan relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg md:text-xl font-bold mb-3 md:mb-4 text-black">LET&apos;S BUILD SOMETHING TOGETHER</p>
          <div className="flex justify-center gap-4 flex-wrap">
          </div>
        </div>
      </footer>
    </div>
  );
}