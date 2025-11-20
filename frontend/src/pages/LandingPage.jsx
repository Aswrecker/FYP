import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useEffect } from 'react'

const LandingPage = () => {
  const navigate = useNavigate()
  const { currentUser } = useAuth()

  useEffect(() => {
    if (currentUser) {
      navigate('/home')
    }
  }, [currentUser, navigate])

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-500 via-teal-600 to-blue-600 text-gray-800">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-2xl font-bold text-cyan-600">
            <span className="text-3xl">🔍</span>
            <span className="bg-gradient-to-r from-cyan-600 via-teal-600 to-blue-600 bg-clip-text text-transparent">Lost & Found</span>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/login')} 
              className="px-6 py-2 border-2 border-cyan-600 text-cyan-600 rounded-lg hover:bg-cyan-600 hover:text-white transition-colors font-semibold"
            >
              Sign In
            </button>
            <button 
              onClick={() => navigate('/signup')} 
              className="px-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:shadow-lg hover:-translate-y-0.5 transition-all font-semibold"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 py-16 grid md:grid-cols-2 gap-16 items-center">
        <div className="text-white">
          <h1 className="text-5xl font-extrabold mb-6 leading-tight">
            Reconnect Lost Items with Their Owners
          </h1>
          <p className="text-xl mb-8 opacity-95 leading-relaxed">
            A community-driven platform to help you find what you've lost or return what you've found. 
            Join thousands helping each other every day.
          </p>
          <div className="flex gap-4 flex-wrap">
            <button 
              onClick={() => navigate('/signup')} 
              className="px-8 py-3 bg-white text-cyan-600 rounded-lg font-semibold hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              Start Searching
            </button>
            <button 
              onClick={() => navigate('/login')} 
              className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-cyan-600 transition-colors"
            >
              Sign In
            </button>
          </div>
        </div>
        <div className="flex justify-center items-center">
          <div className="relative w-96 h-96 flex items-center justify-center">
            {/* Circular arrangement - 12 items around a circle */}
            {[
              { emoji: '📱', delay: '0s' },
              { emoji: '💼', delay: '0.25s' },
              { emoji: '🔑', delay: '0.5s' },
              { emoji: '🎒', delay: '0.75s' },
              { emoji: '💍', delay: '1s' },
              { emoji: '⌚', delay: '1.25s' },
              { emoji: '🎧', delay: '1.5s' },
              { emoji: '📷', delay: '1.75s' },
              { emoji: '🪪', delay: '0.125s' },
              { emoji: '💳', delay: '0.375s' },
              { emoji: '🎁', delay: '0.625s' },
              { emoji: '🔍', delay: '0.875s' },
            ].map((item, index) => {
              // Calculate position on circle (radius ~140px, centered)
              const angle = (index * 360) / 12 - 90; // Start from top
              const radius = 140;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;
              
              return (
                <div
                  key={index}
                  className="absolute text-5xl animate-bounce z-10"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: 'translate(-50%, -50%)',
                    animationDelay: item.delay,
                  }}
                >
                  {item.emoji}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🗺️', title: 'Location-Based Search', desc: 'Find items near you using Google Maps integration. Filter by location to see what\'s lost or found in your area.' },
              { icon: '🔐', title: 'Secure Communication', desc: 'Chat directly with other users through our built-in messaging system. Your privacy is protected.' },
              { icon: '📱', title: 'QR Code Sharing', desc: 'Generate QR codes for your posts to share easily on social media or print as physical posters.' },
              { icon: '✅', title: 'Verified Posts', desc: 'All posts are verified by admins to ensure authenticity and prevent scams.' },
              { icon: '🔔', title: 'Real-Time Notifications', desc: 'Get instant notifications when someone posts an item matching your search criteria.' },
              { icon: '🌐', title: 'Bilingual Support', desc: 'Available in English and Nepali to serve our diverse community.' },
            ].map((feature, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg hover:-translate-y-1 transition-all border-2 border-transparent hover:border-cyan-500">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { num: '1', title: 'Create an Account', desc: 'Sign up with your email or Google account in seconds.' },
              { num: '2', title: 'Post Lost or Found', desc: 'Upload photos, add descriptions, and mark the location on a map.' },
              { num: '3', title: 'Search & Connect', desc: 'Browse posts, use filters, or search by category to find matches.' },
              { num: '4', title: 'Reunite Items', desc: 'Chat securely with other users and reunite lost items with their owners.' },
            ].map((step, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl text-center shadow-md">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-teal-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {step.num}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-cyan-500 via-teal-600 to-blue-600 py-20 px-8 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Ready to Help Your Community?</h2>
          <p className="text-xl mb-8 opacity-95">Join thousands of users making a difference every day</p>
          <button 
            onClick={() => navigate('/signup')} 
            className="px-12 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg text-xl font-bold hover:shadow-2xl hover:-translate-y-1 transition-all"
          >
            Get Started for Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-cyan-400 font-semibold mb-4">Lost & Found</h4>
              <p className="text-gray-400">Connecting communities, one item at a time.</p>
            </div>
            <div>
              <h4 className="text-cyan-400 font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
                <li><button onClick={() => navigate('/login')} className="hover:text-white transition-colors">Sign In</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-cyan-400 font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2025 Lost & Found Community. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
