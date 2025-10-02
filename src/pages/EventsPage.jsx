// src/pages/EventsPage.js
const EventsPage = () => {
  return (
    <>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Callrolin <span className="gradient-text">Events</span></h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Join our webinars, workshops, and conferences to learn more about AI voice agents and connect with industry experts</p>
          </div>
          
          {/* Upcoming Events */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8">Upcoming Events</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Event Card 1 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 card-hover">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-900 text-sm font-medium rounded-full mb-2">Webinar</span>
                      <h3 className="text-xl font-bold mb-2">Getting Started with AI Voice Agents</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">June 15, 2023</p>
                      <p className="text-sm text-gray-500">10:00 AM PST</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6">Learn the basics of creating and deploying AI voice agents with Callrolin. Perfect for beginners looking to get started with voice AI.</p>
                  <div className="flex items-center mb-6">
                    <div className="flex -space-x-2 mr-4">
                      <div className="w-8 h-8 rounded-full bg-blue-200 flex items-center justify-center">
                        <span className="text-xs font-bold text-blue-900">JD</span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-sky-200 flex items-center justify-center">
                        <span className="text-xs font-bold text-sky-900">SM</span>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">+50 attending</span>
                  </div>
                  <a href="#" className="block w-full py-3 px-4 bg-gradient-to-r from-blue-900 to-sky-500 text-white font-medium rounded-lg hover:from-blue-800 hover:to-sky-600 transition-all text-center">
                    Register Now
                  </a>
                </div>
              </div>
              
              {/* Event Card 2 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 card-hover">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="inline-block px-3 py-1 bg-sky-100 text-sky-900 text-sm font-medium rounded-full mb-2">Workshop</span>
                      <h3 className="text-xl font-bold mb-2">Advanced Voice Agent Design</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">June 22, 2023</p>
                      <p className="text-sm text-gray-500">1:00 PM PST</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6">Dive deep into advanced techniques for designing sophisticated voice agents that handle complex conversations and provide exceptional user experiences.</p>
                  <div className="flex items-center mb-6">
                    <div className="flex -space-x-2 mr-4">
                      <div className="w-8 h-8 rounded-full bg-blue-200 flex items-center justify-center">
                        <span className="text-xs font-bold text-blue-900">AK</span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-sky-200 flex items-center justify-center">
                        <span className="text-xs font-bold text-sky-900">RJ</span>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">+25 attending</span>
                  </div>
                  <a href="#" className="block w-full py-3 px-4 bg-gradient-to-r from-blue-900 to-sky-500 text-white font-medium rounded-lg hover:from-blue-800 hover:to-sky-600 transition-all text-center">
                    Register Now
                  </a>
                </div>
              </div>
              
              {/* Event Card 3 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 card-hover">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-900 text-sm font-medium rounded-full mb-2">Webinar</span>
                      <h3 className="text-xl font-bold mb-2">Voice AI in Customer Support</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">July 6, 2023</p>
                      <p className="text-sm text-gray-500">11:00 AM PST</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6">Explore how leading companies are transforming their customer support operations with AI voice agents and learn best practices for implementation.</p>
                  <div className="flex items-center mb-6">
                    <div className="flex -space-x-2 mr-4">
                      <div className="w-8 h-8 rounded-full bg-blue-200 flex items-center justify-center">
                        <span className="text-xs font-bold text-blue-900">MJ</span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-sky-200 flex items-center justify-center">
                        <span className="text-xs font-bold text-sky-900">LW</span>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">+75 attending</span>
                  </div>
                  <a href="#" className="block w-full py-3 px-4 bg-gradient-to-r from-blue-900 to-sky-500 text-white font-medium rounded-lg hover:from-blue-800 hover:to-sky-600 transition-all text-center">
                    Register Now
                  </a>
                </div>
              </div>
              
              {/* Event Card 4 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 card-hover">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="inline-block px-3 py-1 bg-sky-100 text-sky-900 text-sm font-medium rounded-full mb-2">Conference</span>
                      <h3 className="text-xl font-bold mb-2">Voice AI Summit 2023</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">August 10-12, 2023</p>
                      <p className="text-sm text-gray-500">San Francisco, CA</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6">Join us for our annual Voice AI Summit featuring industry leaders, hands-on workshops, and networking opportunities with voice AI professionals.</p>
                  <div className="flex items-center mb-6">
                    <div className="flex -space-x-2 mr-4">
                      <div className="w-8 h-8 rounded-full bg-blue-200 flex items-center justify-center">
                        <span className="text-xs font-bold text-blue-900">TW</span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-sky-200 flex items-center justify-center">
                        <span className="text-xs font-bold text-sky-900">KB</span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-blue-200 flex items-center justify-center">
                        <span className="text-xs font-bold text-blue-900">NP</span>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">+200 attending</span>
                  </div>
                  <a href="#" className="block w-full py-3 px-4 bg-gradient-to-r from-blue-900 to-sky-500 text-white font-medium rounded-lg hover:from-blue-800 hover:to-sky-600 transition-all text-center">
                    Register Now
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Past Events */}
          <div>
            <h2 className="text-3xl font-bold mb-8">Past Events & Recordings</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Past Event Card 1 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                <div className="relative">
                  <img src="https://picsum.photos/seed/event1/600/300.jpg" alt="Event recording" className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <a href="#" className="w-16 h-16 rounded-full bg-white bg-opacity-80 flex items-center justify-center hover:bg-opacity-100 transition-all">
                      <i className="fas fa-play text-blue-900 text-xl ml-1"></i>
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full mb-2">Recording</span>
                      <h3 className="text-xl font-bold mb-2">Introduction to Callrolin Platform</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">May 10, 2023</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">A comprehensive introduction to the Callrolin platform, covering all major features and use cases.</p>
                  <a href="#" className="text-blue-900 font-medium hover:text-blue-800 flex items-center">
                    Watch Recording <i className="fas fa-arrow-right ml-2"></i>
                  </a>
                </div>
              </div>
              
              {/* Past Event Card 2 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                <div className="relative">
                  <img src="https://picsum.photos/seed/event2/600/300.jpg" alt="Event recording" className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <a href="#" className="w-16 h-16 rounded-full bg-white bg-opacity-80 flex items-center justify-center hover:bg-opacity-100 transition-all">
                      <i className="fas fa-play text-blue-900 text-xl ml-1"></i>
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full mb-2">Recording</span>
                      <h3 className="text-xl font-bold mb-2">Voice AI for E-commerce</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">April 26, 2023</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">How e-commerce businesses can leverage voice AI to improve customer experience and increase sales.</p>
                  <a href="#" className="text-blue-900 font-medium hover:text-blue-800 flex items-center">
                    Watch Recording <i className="fas fa-arrow-right ml-2"></i>
                  </a>
                </div>
              </div>
              
              {/* Past Event Card 3 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                <div className="relative">
                  <img src="https://picsum.photos/seed/event3/600/300.jpg" alt="Event recording" className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <a href="#" className="w-16 h-16 rounded-full bg-white bg-opacity-80 flex items-center justify-center hover:bg-opacity-100 transition-all">
                      <i className="fas fa-play text-blue-900 text-xl ml-1"></i>
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full mb-2">Recording</span>
                      <h3 className="text-xl font-bold mb-2">Integrating Callrolin with Zapier</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">April 12, 2023</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">Learn how to connect Callrolin with thousands of other apps using Zapier for powerful automation workflows.</p>
                  <a href="#" className="text-blue-900 font-medium hover:text-blue-800 flex items-center">
                    Watch Recording <i className="fas fa-arrow-right ml-2"></i>
                  </a>
                </div>
              </div>
              
              {/* Past Event Card 4 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                <div className="relative">
                  <img src="https://picsum.photos/seed/event4/600/300.jpg" alt="Event recording" className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <a href="#" className="w-16 h-16 rounded-full bg-white bg-opacity-80 flex items-center justify-center hover:bg-opacity-100 transition-all">
                      <i className="fas fa-play text-blue-900 text-xl ml-1"></i>
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full mb-2">Recording</span>
                      <h3 className="text-xl font-bold mb-2">Measuring Voice Agent Performance</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">March 29, 2023</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">Key metrics and KPIs to track when measuring the performance and ROI of your AI voice agents.</p>
                  <a href="#" className="text-blue-900 font-medium hover:text-blue-800 flex items-center">
                    Watch Recording <i className="fas fa-arrow-right ml-2"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Newsletter Signup */}
          <div className="mt-16 bg-gradient-to-r from-blue-900 to-sky-500 rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Stay Updated on Events</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">Subscribe to our events newsletter to be the first to know about upcoming webinars, workshops, and conferences</p>
            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
              <input type="email" placeholder="Your email address" className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white" />
              <button type="submit" className="px-6 py-3 bg-white text-blue-900 font-medium rounded-lg hover:bg-gray-100 transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default EventsPage;