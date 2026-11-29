import recommendationPages from './recommendationPages.json' with { type: 'json' };

// Transcribed from the letter in Konrad_Plak_CV_Recommendation_SE_10.26.pdf.
export const jamesRecommendation = {
  id: 8,
  name: "James Gambrell",
  title: "Director, Technology",
  company: "The Marketing Store (tms), Chicago",
  highlight: true,
  sourceLabel: "Letter of recommendation",
  date: "2026",
  pdfUrl: "/recommendations/James_Gambrell_Recommendation.pdf",
  pdfFileName: "James_Gambrell_Recommendation.pdf",
  pdfPages: recommendationPages.james,
  linkedIn: "https://www.linkedin.com/in/james-gambrell-4618a9b/",
  paragraphs: [
    "To Whom It May Concern,",
    "I am pleased to recommend Konrad Plak, with whom I have had the privilege of working on my technology team.",
    "Konrad is an exceptionally thoughtful and thorough technology professional who consistently demonstrates strong technical judgment, attention to detail, and a commitment to delivering high-quality results. Beyond his technical expertise, he is genuinely a pleasure to work with. He approaches challenges with professionalism, curiosity, and a collaborative mindset that positively influences those around him.",
    "Konrad also brings extensive knowledge and practical experience in mobile accessibility. He has been a strong advocate for designing and implementing accessible mobile experiences aligned with WCAG standards, ensuring that products remain usable and inclusive for a broad range of users. His accessibility expertise has helped improve both product quality and the overall user experience.",
    "In addition, Konrad possesses strong design sensibilities and a clear understanding of user-centered product development. He works exceptionally well with creative teams, translating design concepts into practical technical solutions while maintaining the intent and quality of the user experience. His ability to bridge the gap between engineering and design makes him an especially effective collaborator on cross-functional teams.",
    "Also, Konrad's has been serving as our \"canary in the coal mine\" for new iOS releases. He has repeatedly demonstrated an ability to identify potential issues, risks, and platform-specific impacts early in the release cycle, allowing our team to proactively address concerns before they affected customers. His diligence and deep understanding of the Apple ecosystem helped improve product stability and reduce surprises during major operating system updates.",
    "Throughout our time working together, Konrad consistently demonstrated ownership, reliability, and a commitment to excellence. He asks thoughtful questions, carefully evaluates alternatives, and approaches his work with a level of rigor that earns the trust of teammates and stakeholders alike.",
    "I would welcome the opportunity to work with Konrad again in the future and am confident that he will be a valuable addition to any organization seeking a skilled technology professional with expertise in mobile platforms, accessibility, quality, and collaborative product development.",
    "Please feel free to contact me if you require any additional information regarding my experience working with Konrad.",
    "Sincerely,",
    "James Gambrell",
  ],
};

// Letter from Callum King, dated 9 November 2026.
export const callumRecommendation = {
  id: 11,
  name: "Callum King",
  title: "Senior Digital Accessibility Analyst",
  company: "tms",
  highlight: false,
  sourceLabel: "Letter of recommendation",
  date: "November 9, 2026",
  pdfUrl: "/recommendations/Callum_King_Recommendation.pdf",
  pdfFileName: "Callum_King_Recommendation.pdf",
  pdfPages: recommendationPages.callum,
};

export const gtRecommendation = {
  id: 13,
  name: "Anastasiia Piatkova",
  title: "People Partner",
  company: "GT",
  date: "November 26, 2026",
  pdfUrl: "/recommendations/GT_Reference_Letter.pdf",
  pdfFileName: "GT Reference Letter.pdf",
  pdfLabel: "First-page excerpt",
  pdfPages: recommendationPages.gt,
};

export const testimonials = [
  {
    id: 12,
    name: "Eric Wolinsky",
    avatar: "male",
    title: "Tech Lead",
    relationship: "Worked with Konrad on the same team",
    date: "November 11, 2026",
    paragraphs: [
      "Beyond being a skilled developer, Konrad has an excellent understanding of creative and product processes. He has a keen ability to turn open requirements into a wide range of solutions – UI, game mechanics, technical strategy, performant code – at a scale that has delivered experiences for millions of users a month.",
      "Konrad is a valuable asset for any dynamic team, and is able to accelerate the work of artists and technicians alike. This is a rare type of engineer!",
    ],
  },
  {
    id: 9,
    name: "Rodrigo Zanatta",
    avatar: "male",
    title: "Senior Software Developer",
    relationship: "Worked with Konrad on different teams",
    date: "October 28, 2026",
    linkedIn: "https://www.linkedin.com/in/rodrigo-zanatta-393012138/en/",
    paragraphs: [
      "I worked with Konrad for almost 4 years, and his dedication, work ethic and overall performance was above expectations. he always found a way of improving himself and his work, and never missed a deadline.",
      "He improved our accessiblity pipeline, and did major changes to our core code base that helped all the developers that were working on the project.",
      "Konrad often stayed until late hours above his usual time to connect with other people around the globe for meetings that were hard to schedule because of the timezone, his work ethic is incredible!",
      "I Recommend Konrad as a developer, he would be a great addition to any team.",
    ],
  },
  {
    id: 10,
    name: "Krupali Thakkar",
    avatar: "female",
    title: "Digital Project Manager | Web Content Manager | Website Content Editor | Content Specialist | CMS Specialist",
    relationship: "Worked with Konrad on the same team",
    date: "October 26, 2026",
    linkedIn: "https://www.linkedin.com/in/krupali-thakkar09/",
    paragraphs: [
      "Konrad is a pleasure to work with. He combines strong technical skills with an excellent eye for detail, writing clean, maintainable code and building interfaces that are both visually appealing and easy to use. He also understands the importance of accessibility, making sure interfaces are inclusive and usable by people with different needs and abilities. What truly sets him apart is his commitment to quality and the care he puts into every aspect of his work.",
      "One of the things I appreciate most about Konrad is how easy he is to collaborate with. He is a great team player who is always open to sharing ideas, listening to different perspectives, and working with others to find the best solutions. He is reliable, approachable, and someone you can count on when challenges arise. He is also generous with his knowledge, always willing to help others while remaining eager to learn from the people around him.",
      "From a technical perspective, Konrad delivers thoughtful and high-quality work. Rather than simply rushing to get things done, he takes the time to understand problems, consider the details, and build solutions that are effective, accessible, and maintainable. He has a strong sense of ownership over his work and is always looking for ways to improve, which makes a real difference to the quality of the final product.",
      "I would definitely recommend Konrad to any team looking for a skilled developer who combines technical excellence with a collaborative mindset. His attention to detail, dedication to quality, focus on accessibility, and genuine team spirit make him a pleasure to work with and a valuable addition to any team.",
    ],
  },
    {
    id: 1,
    name: "Krzysztof Sosnowski",
    title: "Client",
    company: "FAMA",
    quote: "Konrad is a master of his craft. Working with him was incredibly smooth. Every request was completed quickly, often with even better solutions than I had expected. He has a great eye for design and understands visual requirements perfectly. Even after the website was delivered, he's still available for support whenever I need changes. I'm very happy with the result and highly recommend working with him.",
    date: "June 2026",
    avatar: "male",
    },
  {
    id: 2,
    name: "Mariia Atrasevych",
    title: "HR Manager",
    company: "GT",
    avatar: "female",
    quote: "I can confidently say Konrad is a great developer and team player. He is responsible, reliable, and always open to collaboration, making him a valuable asset to any team. His easy-going nature and proactive approach make working with him both productive and enjoyable. And I've also received only good feedback from his manager in the client's team. I'm sure that any company would be lucky to have him!",
    date: "March 2025",
    linkedIn: "https://www.linkedin.com/in/mariia-atrasevych-54b801113?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BihIxxqwfQlmNlDFCiHAXzQ%3D%3D"
  },

  {
    id: 3,
    name: "Ioannis Sarafidis",
    title: "Client",
    company: "Insurance Broker",
    avatar: "male",
    quote: "I am extremely satisfied with Konrad's work on our project.",
    date: "September 2025",

   
  },
  {
    id: 4,
    name: "Kevin Daniel Lee",
    title: "Former Senior Web Developer",
    company: "TMS",
    avatar: "male",
    quote: "He seeks not just to make things work, but to build a deep understanding of how and why they work. His value to the HMPU team increases significantly with each new project.",
    sourceLabel: "tms yearly review (excerpt)",
    date: "2024",
    linkedIn: "https://www.linkedin.com/in/kevindaniellee/",
  },
  {
    id: 5,
    name: "Paweł Zawadzki",
    title: "Colleague",
    company: "Marotino",
 avatar: "male",    quote: "Konrad was the first person I met in the office during my first day of work, and he was already willing to offer me any support that I needed. Now, after 6 months of working together, I know that this was by no means a coincidence. Konrad is an excellent co-worker, both in terms of his vast technical knowledge and even more regarding soft-skills with which he graced me during our first meeting. I don't remember a situation where he refused to support anyone in need, including myself, with his expertise and skills. It's been a pleasure to work with him and I would 100% recommend him to any future employer.",
    date: "December 2022",
    linkedIn: "https://www.linkedin.com/in/pawe%C5%82-zawadzki-856077b7?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BihIxxqwfQlmNlDFCiHAXzQ%3D%3D"
  },
    {
    id: 6,
    name: "Yuliya Sidarenka",
    title: "Team member",
    company: "Marotino",
 avatar: "female",    quote: "Konrad is a skilled and reliable frontend developer with a strong work ethic and excellent communication. He was a pleasure to work with and would be a valuable addition to any team.",
    date: "December 2022",
    linkedIn: "https://www.linkedin.com/in/yuliyasidarenka?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_recommendations_details%3Bcg%2Bp1rVRQqi%2F%2BBU2AvbEoQ%3D%3D"
  },
      {
    id: 7,
    name: "Fatin Zulkefly",
    title: "A contractor",
    company: "Frontier Danceland",
     avatar: "female",
    // profileImage: "https://media.licdn.com/dms/image/v2/D5635AQFm_zTfKH0y_A/profile-framedphoto-shrink_100_100/B56ZZ7lhXEHAAk-/0/1745830155989?e=1767207600&v=beta&t=YodzQGuBkL-NdbnKmNemGMLzveTcWEprjsS9-xueG9I",
    quote: "Konrad is driven, ambitious, and consistently goes the extra mile. A pleasure to work with.",
    date: "January 2021",
    linkedIn: "https://www.linkedin.com/in/fatin-z-74a037122?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_recommendations_details%3Bcg%2Bp1rVRQqi%2F%2BBU2AvbEoQ%3D%3D"
  }
];

export default testimonials;
