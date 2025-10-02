// src/pages/CareersPage.js
const CareersPage = () => {
  const jobOpenings = [
    {
      id: 1,
      title: "Senior AI Engineer",
      type: "Full-time",
      location: "Remote",
      department: "Engineering",
      description: "We're looking for an experienced AI Engineer to join our team and help develop cutting-edge voice AI technology. You'll work on natural language processing, speech recognition, and machine learning models that power our voice agents.",
      skills: ["Python", "TensorFlow", "NLP", "Speech Recognition"]
    },
    {
      id: 2,
      title: "Product Manager",
      type: "Full-time",
      location: "San Francisco, CA",
      department: "Product",
      description: "We're seeking a Product Manager to drive the strategy and development of our AI voice agent platform. You'll work closely with engineering, design, and business teams to deliver innovative solutions that meet customer needs.",
      skills: ["Product Strategy", "Agile", "User Research", "Data Analysis"]
    },
    {
      id: 3,
      title: "Frontend Developer",
      type: "Full-time",
      location: "Remote",
      department: "Engineering",
      description: "Join our frontend team to build intuitive and beautiful user interfaces for our AI voice agent platform. You'll work on our dashboard, analytics tools, and customer-facing applications.",
      skills: ["React", "TypeScript", "Next.js", "CSS"]
    },
    {
      id: 4,
      title: "Customer Success Manager",
      type: "Full-time",
      location: "New York, NY",
      department: "Customer Success",
      description: "We're looking for a Customer Success Manager to ensure our customers get maximum value from our platform. You'll build strong relationships, provide strategic guidance, and help customers achieve their goals.",
      skills: ["Customer Relationship", "SaaS", "Communication", "Problem Solving"]
    },
    {
      id: 5,
      title: "UX/UI Designer",
      type: "Full-time",
      location: "Remote",
      department: "Design",
      description: "Join our design team to create exceptional user experiences for our AI voice agent platform. You'll work on user research, wireframing, prototyping, and visual design for web and mobile applications.",
      skills: ["Figma", "User Research", "Prototyping", "Design Systems"]
    }
  ];

  return (
    <>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Careers at <span className="gradient-text">Callrolin</span></h1>
            <p className="text-xl text-gray-600 mb-12">Join us in transforming customer conversations with AI-powered voice agents</p>
            
            <div className="mb-16">
              <h2 className="text-3xl font-semibold mb-6">Why Work With Us?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <i className="fas fa-rocket text-blue-900 text-xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Work on Cutting-Edge Technology</h3>
                  <p className="text-gray-600">Be at the forefront of AI and voice technology innovation. Work with the latest tools and technologies that are shaping the future of customer experience.</p>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="w-12 h-12 rounded-lg bg-sky-100 flex items-center justify-center mb-4">
                    <i className="fas fa-users text-sky-700 text-xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Collaborative Environment</h3>
                  <p className="text-gray-600">Join a diverse team of passionate professionals who support each other's growth and success. We believe in the power of collaboration and open communication.</p>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <i className="fas fa-chart-line text-blue-900 text-xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Growth Opportunities</h3>
                  <p className="text-gray-600">We're committed to your professional development. With regular training, mentorship programs, and clear career paths, you'll have opportunities to grow and advance.</p>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="w-12 h-12 rounded-lg bg-sky-100 flex items-center justify-center mb-4">
                    <i className="fas fa-heart text-sky-700 text-xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Make an Impact</h3>
                  <p className="text-gray-600">Your work will directly impact thousands of businesses and millions of customer interactions. See the tangible results of your contributions every day.</p>
                </div>
              </div>
            </div>
            
            <div className="mb-16">
              <h2 className="text-3xl font-semibold mb-6">Our Benefits</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-5">
                  <h3 className="font-semibold mb-3">Health & Wellness</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>Comprehensive health insurance</li>
                    <li>Dental and vision coverage</li>
                    <li>Mental health support</li>
                    <li>Wellness stipend</li>
                  </ul>
                </div>
                
                <div className="bg-white border border-gray-200 rounded-lg p-5">
                  <h3 className="font-semibold mb-3">Financial Wellbeing</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>Competitive salary</li>
                    <li>Stock options</li>
                    <li>401(k) with company match</li>
                    <li>Financial planning resources</li>
                  </ul>
                </div>
                
                <div className="bg-white border border-gray-200 rounded-lg p-5">
                  <h3 className="font-semibold mb-3">Work-Life Balance</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>Flexible work arrangements</li>
                    <li>Unlimited PTO</li>
                    <li>Remote work options</li>
                    <li>Parental leave</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="mb-16">
              <h2 className="text-3xl font-semibold mb-6">Open Positions</h2>
              
              <div className="space-y-6">
                {jobOpenings.map(job => (
                  <div key={job.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-all">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold mb-1">{job.title}</h3>
                        <div className="flex flex-wrap gap-2 mb-2">
                          <span className="px-2 py-1 bg-blue-100 text-blue-900 text-xs rounded-full">{job.type}</span>
                          <span className="px-2 py-1 bg-sky-100 text-sky-900 text-xs rounded-full">{job.location}</span>
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">{job.department}</span>
                        </div>
                      </div>
                      <a href="#" className="px-4 py-2 bg-gradient-to-r from-blue-900 to-sky-500 text-white font-medium rounded-lg hover:from-blue-800 hover:to-sky-600 transition-all mt-4 md:mt-0">
                        Apply Now
                      </a>
                    </div>
                    <p className="text-gray-600 mb-4">{job.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill, index) => (
                        <span key={index} className="text-sm text-gray-500">{skill}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-900 to-sky-500 rounded-xl p-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-4">Don't See Your Perfect Role?</h2>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">We're always looking for talented individuals to join our team. Send us your resume and let us know how you can contribute to Callrolin.</p>
              <a href="/contact" className="px-6 py-3 bg-white text-blue-900 font-medium rounded-lg hover:bg-gray-100 transition-all">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CareersPage;