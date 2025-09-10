import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="jersey-hero text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Your Ultimate Football Jersey Destination
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Shop authentic football jerseys from major leagues including Premier League, 
            La Liga, Serie A, Bundesliga, and Ligue 1
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/products" 
              className="championship-gold text-charcoal px-8 py-4 rounded-lg font-bold text-lg hover:opacity-90 transition-opacity"
            >
              Shop Now
            </Link>
            <Link 
              href="/about" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-jersey-green transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-light-gray">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-charcoal">
            Shop by League
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { name: 'Premier League', color: 'bg-red-600' },
              { name: 'La Liga', color: 'bg-yellow-500' },
              { name: 'Serie A', color: 'bg-green-600' },
              { name: 'Bundesliga', color: 'bg-red-800' },
              { name: 'Ligue 1', color: 'bg-blue-600' },
            ].map((league) => (
              <div key={league.name} className="jersey-card bg-white rounded-lg p-6 text-center">
                <div className={`w-16 h-16 ${league.color} rounded-full mx-auto mb-4`}></div>
                <h3 className="text-lg font-semibold text-charcoal">{league.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-charcoal">
            Featured Products
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="jersey-card bg-white rounded-lg overflow-hidden">
                <div className="h-64 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">Product Image {i}</span>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-charcoal mb-2">
                    Team Jersey 2024
                  </h3>
                  <p className="text-steel-gray mb-4">Premium quality football jersey</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-jersey-green">$89.99</span>
                    <button className="bg-jersey-green text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-stadium-blue text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Stay Updated with Latest Jerseys
          </h2>
          <p className="text-xl mb-8">
            Subscribe to our newsletter for exclusive deals and new arrivals
          </p>
          <div className="max-w-md mx-auto flex gap-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 rounded-lg text-charcoal"
            />
            <button className="championship-gold text-charcoal px-6 py-3 rounded-lg font-bold hover:opacity-90 transition-opacity">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
