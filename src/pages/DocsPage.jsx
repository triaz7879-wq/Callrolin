// src/pages/DocsPage.js
const DocsPage = () => {
  return (
    <div className="flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-gray-900 text-white min-h-screen">
        <div className="p-6">
          <div className="flex items-center mb-8">
            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-900 to-sky-500 flex items-center justify-center mr-2">
              <i className="fas fa-phone text-white"></i>
            </div>
            <span className="font-bold text-xl">Callrolin</span>
          </div>
          
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <input type="text" placeholder="Search docs..." className="w-full bg-gray-800 text-white rounded-lg py-2 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <i className="fas fa-search absolute left-3 top-3 text-gray-400"></i>
            </div>
          </div>
          
          {/* Navigation */}
          <nav>
            <h3 className="text-xs uppercase text-gray-400 font-semibold mb-3">Getting Started</h3>
            <ul className="mb-6">
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Introduction</a></li>
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Quick Start</a></li>
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Account Setup</a></li>
            </ul>
            
            <h3 className="text-xs uppercase text-gray-400 font-semibold mb-3">Build</h3>
            <ul className="mb-6">
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Creating Agents</a></li>
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Knowledge Base</a></li>
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Voice Options</a></li>
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Conversation Flow</a></li>
            </ul>
            
            <h3 className="text-xs uppercase text-gray-400 font-semibold mb-3">Test</h3>
            <ul className="mb-6">
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Playground</a></li>
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Debugging</a></li>
            </ul>
            
            <h3 className="text-xs uppercase text-gray-400 font-semibold mb-3">Deploy</h3>
            <ul className="mb-6">
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Phone Integration</a></li>
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Website Widget</a></li>
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">WhatsApp</a></li>
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">API Deployment</a></li>
            </ul>
            
            <h3 className="text-xs uppercase text-gray-400 font-semibold mb-3">Monitor</h3>
            <ul className="mb-6">
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Analytics</a></li>
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Call Logs</a></li>
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Performance Metrics</a></li>
            </ul>
            
            <h3 className="text-xs uppercase text-gray-400 font-semibold mb-3">API Reference</h3>
            <ul className="mb-6">
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Authentication</a></li>
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Endpoints</a></li>
              <li><a href="#" className="block py-2 px-3 rounded hover:bg-gray-800 transition-all">Webhooks</a></li>
            </ul>
          </nav>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 bg-white">
        <div className="p-8 max-w-4xl">
          <h1 className="text-3xl font-bold mb-6">Getting Started with Callrolin</h1>
          
          <p className="text-gray-600 mb-8">Welcome to Callrolin! This guide will help you get up and running with our AI voice agent platform. Follow these steps to create your first agent and start having smarter conversations.</p>
          
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Prerequisites</h2>
            <p className="text-gray-600 mb-4">Before you begin, make sure you have:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>A Callrolin account (sign up for free if you don't have one)</li>
              <li>Basic knowledge of your business processes</li>
              <li>Any documents or FAQs you want your agent to know about</li>
            </ul>
          </div>
          
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Step 1: Create Your First Agent</h2>
            <p className="text-gray-600 mb-4">To create a new voice agent:</p>
            <ol className="list-decimal pl-6 space-y-4 text-gray-600">
              <li>
                <p>Log in to your Callrolin dashboard</p>
              </li>
              <li>
                <p>Click the "Create New Agent" button</p>
              </li>
              <li>
                <p>Fill in the agent details:</p>
                <div className="code-block mt-2 mb-4">
                  <pre>{
`{
  "name": "Customer Support Agent",
  "description": "Handles common customer inquiries",
  "language": "en-US",
  "voice": "female",
  "personality": "friendly"
}`}</pre>
                </div>
              </li>
              <li>
                <p>Click "Create Agent" to save your configuration</p>
              </li>
            </ol>
          </div>
          
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Step 2: Add Knowledge to Your Agent</h2>
            <p className="text-gray-600 mb-4">To make your agent knowledgeable about your business:</p>
            <ol className="list-decimal pl-6 space-y-4 text-gray-600">
              <li>
                <p>Navigate to the "Knowledge Base" tab for your agent</p>
              </li>
              <li>
                <p>Upload documents or add website links:</p>
                <div className="code-block mt-2 mb-4">
                  <pre>{
`// Upload a document
POST /api/v1/agents/{agent_id}/knowledge
Content-Type: multipart/form-data

file: [your_document.pdf]

// Add a website link
POST /api/v1/agents/{agent_id}/knowledge
Content-Type: application/json

{
  "type": "website",
  "url": "https://example.com/faq"
}`}</pre>
                </div>
              </li>
              <li>
                <p>Wait for the system to process and index your content</p>
              </li>
            </ol>
          </div>
          
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Step 3: Test Your Agent</h2>
            <p className="text-gray-600 mb-4">Before deploying, test your agent in the playground:</p>
            <ol className="list-decimal pl-6 space-y-4 text-gray-600">
              <li>
                <p>Go to the "Playground" tab</p>
              </li>
              <li>
                <p>Type or speak a message to test your agent's responses</p>
              </li>
              <li>
                <p>Review the conversation logs to identify areas for improvement</p>
              </li>
              <li>
                <p>Refine your agent's configuration as needed</p>
              </li>
            </ol>
          </div>
          
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Step 4: Deploy Your Agent</h2>
            <p className="text-gray-600 mb-4">Once you're satisfied with your agent, deploy it to your preferred channel:</p>
            <ol className="list-decimal pl-6 space-y-4 text-gray-600">
              <li>
                <p>Navigate to the "Deployment" tab</p>
              </li>
              <li>
                <p>Choose your deployment method:</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Phone integration</li>
                  <li>Website widget</li>
                  <li>WhatsApp</li>
                  <li>Custom API</li>
                </ul>
              </li>
              <li>
                <p>Follow the setup instructions for your chosen method</p>
              </li>
              <li>
                <p>Activate your agent to start receiving conversations</p>
              </li>
            </ol>
          </div>
          
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Step 5: Monitor Performance</h2>
            <p className="text-gray-600 mb-4">After deployment, monitor your agent's performance:</p>
            <ol className="list-decimal pl-6 space-y-4 text-gray-600">
              <li>
                <p>Check the "Analytics" dashboard for key metrics</p>
              </li>
              <li>
                <p>Review conversation transcripts in the "Call Logs"</p>
              </li>
              <li>
                <p>Identify patterns and areas for improvement</p>
              </li>
              <li>
                <p>Continuously refine your agent based on insights</p>
              </li>
            </ol>
          </div>
          
          <div className="bg-blue-50 rounded-lg p-6 mb-8">
            <h3 className="text-xl font-semibold mb-3">Next Steps</h3>
            <p className="text-gray-600 mb-4">Now that you've created your first agent, consider exploring these advanced features:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>Integrating with your CRM or other business tools</li>
              <li>Setting up custom webhooks for real-time notifications</li>
              <li>Creating specialized agents for different departments</li>
              <li>Implementing advanced conversation flows</li>
            </ul>
          </div>
          
          <div className="flex space-x-4">
            <a href="#" className="px-4 py-2 bg-gradient-to-r from-blue-900 to-sky-500 text-white font-medium rounded-lg hover:from-blue-800 hover:to-sky-600 transition-all">
              Previous: Introduction
            </a>
            <a href="#" className="px-4 py-2 bg-gradient-to-r from-blue-900 to-sky-500 text-white font-medium rounded-lg hover:from-blue-800 hover:to-sky-600 transition-all">
              Next: Creating Agents
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocsPage;