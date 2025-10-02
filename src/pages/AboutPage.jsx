// src/pages/AboutPage.js
const AboutPage = () => {
  return (
    <>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About <span className="gradient-text">Callrolin</span></h1>
            <p className="text-xl text-gray-600 mb-12">We're on a mission to transform customer conversations with AI-powered voice agents</p>
            
            <div className="mb-16">
              <h2 className="text-3xl font-semibold mb-6">Our Story</h2>
              <p className="text-gray-600 mb-6">Callrolin was founded in 2020 by a team of AI researchers, voice technology experts, and customer experience professionals who saw a need for more intelligent, natural voice interactions between businesses and their customers.</p>
              
              <p className="text-gray-600 mb-6">Frustrated with the limitations of traditional IVR systems and chatbots, we set out to create a platform that could understand context, handle complex queries, and provide truly conversational experiences. After years of research and development, Callrolin was born.</p>
              
              <p className="text-gray-600 mb-6">Today, we're proud to serve thousands of businesses worldwide, from startups to Fortune 500 companies, helping them transform their customer support, sales, and engagement with our AI voice agents.</p>
            </div>
            
            <div className="mb-16">
              <h2 className="text-3xl font-semibold mb-6">Our Mission</h2>
              <div className="bg-gradient-to-r from-blue-50 to-sky-50 rounded-xl p-8">
                <p className="text-xl text-gray-700 italic">"To empower businesses with AI voice agents that deliver exceptional customer experiences while reducing costs and increasing efficiency."</p>
              </div>
            </div>
            
            <div className="mb-16">
              <h2 className="text-3xl font-semibold mb-6">Our Vision</h2>
              <p className="text-gray-600 mb-6">We envision a future where every customer interaction is personalized, efficient, and delightful. Our AI voice agents will become an integral part of how businesses communicate with their customers, handling routine inquiries, providing support, and even driving sales—all while learning and improving with every interaction.</p>
              
              <p className="text-gray-600 mb-6">We believe that the future of customer experience is conversational, and we're committed to leading the way with innovative voice AI solutions that are accessible to businesses of all sizes.</p>
            </div>
            
            <div className="mb-16">
              <h2 className="text-3xl font-semibold mb-6">Our Values</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <i className="fas fa-lightbulb text-blue-900 text-xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Innovation</h3>
                  <p className="text-gray-600">We're constantly pushing the boundaries of what's possible with voice AI, exploring new technologies and approaches to deliver cutting-edge solutions.</p>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="w-12 h-12 rounded-lg bg-sky-100 flex items-center justify-center mb-4">
                    <i className="fas fa-users text-sky-700 text-xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Customer-Centricity</h3>
                  <p className="text-gray-600">Our customers are at the heart of everything we do. We listen to their needs, value their feedback, and build solutions that truly make a difference.</p>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <i className="fas fa-shield-alt text-blue-900 text-xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Integrity</h3>
                  <p className="text-gray-600">We operate with transparency, honesty, and ethical principles. We're committed to protecting customer data and ensuring responsible AI development.</p>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="w-12 h-12 rounded-lg bg-sky-100 flex items-center justify-center mb-4">
                    <i className="fas fa-handshake text-sky-700 text-xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Collaboration</h3>
                  <p className="text-gray-600">We believe in the power of teamwork, both within our organization and with our customers and partners. Together, we achieve more.</p>
                </div>
              </div>
            </div>
            
            <div className="mb-16">
              <h2 className="text-3xl font-semibold mb-6">Our Team</h2>
              <p className="text-gray-600 mb-8">Our diverse team brings together experts in AI, machine learning, voice technology, customer experience, and business strategy. We're united by our passion for innovation and our commitment to helping businesses transform their customer interactions.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-blue-200 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-blue-900">JD</span>
                  </div>
                  <h3 className="font-semibold mb-1">Jane Doe</h3>
                  <p className="text-gray-600 text-sm mb-2">CEO & Co-founder</p>
                  <p className="text-gray-500 text-xs">Former AI research lead at Tech Giant</p>
                </div>
                
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-sky-200 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-sky-900">JS</span>
                  </div>
                  <h3 className="font-semibold mb-1">John Smith</h3>
                  <p className="text-gray-600 text-sm mb-2">CTO & Co-founder</p>
                  <p className="text-gray-500 text-xs">Voice technology pioneer with 15+ years experience</p>
                </div>
                
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-blue-200 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-blue-900">MJ</span>
                  </div>
                  <h3 className="font-semibold mb-1">Mary Johnson</h3>
                  <p className="text-gray-600 text-sm mb-2">Head of Product</p>
                  <p className="text-gray-500 text-xs">Former product lead at Customer Experience Co.</p>
                </div>
              </div>
            </div>
            
            <div className="mb-16">
              <h2 className="text-3xl font-semibold mb-6">Our Achievements</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-blue-900 mb-2">5K+</div>
                  <p className="text-gray-600">Businesses Served</p>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-sky-700 mb-2">10M+</div>
                  <p className="text-gray-600">Conversations Handled</p>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-blue-900 mb-2">99.9%</div>
                  <p className="text-gray-600">Uptime</p>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="text-4xl font-bold text-sky-700 mb-2">50+</div>
                  <p className="text-gray-600">Team Members</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-900 to-sky-500 rounded-xl p-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-4">Join Us on Our Journey</h2>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">We're always looking for talented individuals who share our passion for innovation and customer experience. Explore our open positions and become part of the Callrolin team.</p>
              <a href="/careers" className="px-6 py-3 bg-white text-blue-900 font-medium rounded-lg hover:bg-gray-100 transition-all">
                View Open Positions
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;