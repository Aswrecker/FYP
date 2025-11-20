import { useAuth } from '../contexts/AuthContext'
import { Link } from 'react-router-dom'

const Home = () => {
  const { currentUser } = useAuth()

  return (
    <div className="py-8">
      <div className="bg-gradient-to-r from-cyan-500 via-teal-600 to-blue-600 text-white p-12 rounded-xl mb-8 text-center">
        <h1 className="text-4xl font-bold mb-4">
          Welcome back, {currentUser?.email?.split('@')[0] || 'User'}!
        </h1>
        <p className="text-xl opacity-95">Help your community find lost items and return found items to their owners.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { icon: '➕', title: 'Post Item', desc: 'Report a lost or found item', link: '/posts/create' },
          { icon: '🔍', title: 'Lost Items', desc: 'Browse lost items', link: '/posts/lost' },
          { icon: '🎁', title: 'Found Items', desc: 'Browse found items', link: '/posts/found' },
          { icon: '💬', title: 'Messages', desc: 'View your conversations', link: '/messages' },
        ].map((action, idx) => (
          <Link 
            key={idx}
            to={action.link}
            className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl hover:-translate-y-1 transition-all no-underline text-gray-800"
          >
            <div className="text-5xl mb-4">{action.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{action.title}</h3>
            <p className="text-gray-600">{action.desc}</p>
          </Link>
        ))}
      </div>

      <div className="bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Community Stats</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { value: '0', label: 'Active Posts' },
            { value: '0', label: 'Successful Matches' },
            { value: '0', label: 'Community Members' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center p-6 bg-gray-50 rounded-lg">
              <h3 className="text-4xl font-bold text-cyan-600 mb-2">{stat.value}</h3>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home
