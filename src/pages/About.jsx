import ProductData from '../Data/data.json';

const About = () => {
  // Calculate statistics from the product data
  const totalProducts = ProductData.length;
  const categories = [...new Set(ProductData.map(product => product.category))];
  const avgRating = (ProductData.reduce((sum, product) => sum + product.rating.rate, 0) / totalProducts).toFixed(1);
  const priceRange = {
    min: Math.min(...ProductData.map(product => product.price)),
    max: Math.max(...ProductData.map(product => product.price))
  };
  const totalReviews = ProductData.reduce((sum, product) => sum + product.rating.count, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">About Our Store</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Welcome to our React Router e-commerce application featuring a curated collection of 
            quality products across multiple categories with advanced filtering and sorting capabilities.
          </p>
        </div>
        
        {/* Store Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{totalProducts}</div>
            <div className="text-gray-600 font-medium">Total Products</div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">{categories.length}</div>
            <div className="text-gray-600 font-medium">Categories</div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">{avgRating}⭐</div>
            <div className="text-gray-600 font-medium">Average Rating</div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">{totalReviews.toLocaleString()}</div>
            <div className="text-gray-600 font-medium">Total Reviews</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Product Catalog</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Our store features a diverse collection of {totalProducts} carefully selected products 
            spanning {categories.length} major categories. From premium clothing and accessories 
            to cutting-edge electronics and exquisite jewelry, we offer something for everyone.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Product Range</h3>
              <p className="text-gray-700 mb-4">
                Our inventory spans from budget-friendly options starting at ${priceRange.min} 
                to premium products reaching ${priceRange.max}, ensuring quality choices for every budget.
              </p>
              <div className="space-y-2">
                {categories.map((category, index) => (
                  <div key={index} className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    <span className="text-gray-700 capitalize">{category}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Customer Trust</h3>
              <p className="text-gray-700 mb-4">
                With over {totalReviews.toLocaleString()} customer reviews and an average rating of {avgRating} stars, 
                our products have earned the trust and satisfaction of our valued customers worldwide.
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-2">Price Range:</div>
                <div className="font-semibold text-gray-800">
                  ${priceRange.min} - ${priceRange.max}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Category Showcase */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Categories</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">👔</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Men's Clothing</h3>
              <p className="text-gray-600 text-sm">
                Premium men's fashion including shirts, jackets, and casual wear
              </p>
              <div className="mt-3 text-sm text-blue-600 font-medium">
                {ProductData.filter(p => p.category === "men's clothing").length} items
              </div>
            </div>
            
            <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">👗</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Women's Clothing</h3>
              <p className="text-gray-600 text-sm">
                Elegant women's fashion with style and comfort in mind
              </p>
              <div className="mt-3 text-sm text-blue-600 font-medium">
                {ProductData.filter(p => p.category === "women's clothing").length} items
              </div>
            </div>
            
            <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">💎</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Jewelry</h3>
              <p className="text-gray-600 text-sm">
                Exquisite jewelry pieces from rings to bracelets and earrings
              </p>
              <div className="mt-3 text-sm text-blue-600 font-medium">
                {ProductData.filter(p => p.category === "jewelery").length} items
              </div>
            </div>
            
            <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Electronics</h3>
              <p className="text-gray-600 text-sm">
                Latest technology and electronic devices for modern living
              </p>
              <div className="mt-3 text-sm text-blue-600 font-medium">
                {ProductData.filter(p => p.category === "electronics").length} items
              </div>
            </div>
          </div>
        </div>
        
        {/* Technologies & Features */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Technologies & Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Built With Modern Tech</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-blue-600 font-bold text-sm">R</span>
                  </div>
                  <span className="text-gray-700">React with Hooks & State Management</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-indigo-600 font-bold text-sm">RR</span>
                  </div>
                  <span className="text-gray-700">React Router for Navigation</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-cyan-600 font-bold text-sm">TW</span>
                  </div>
                  <span className="text-gray-700">Tailwind CSS for Styling</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-green-600 font-bold text-sm">V</span>
                  </div>
                  <span className="text-gray-700">Vite for Fast Development</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Features</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <span className="text-gray-700">Product Filtering by Category</span>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <span className="text-gray-700">Price Sorting (Low to High, High to Low)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <span className="text-gray-700">Responsive Design for All Devices</span>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <span className="text-gray-700">API Integration with User Profiles</span>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <span className="text-gray-700">Loading States & Error Handling</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Contact Information */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg shadow-lg p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Shop With Confidence</h2>
          <p className="text-blue-100 mb-6">
            Explore our {totalProducts} products across {categories.length} categories. 
            Join thousands of satisfied customers with an average rating of {avgRating} stars!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200"
            >
              🛒 Start Shopping
            </a>
            <a
              href="/user"
              className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-200"
            >
              👤 View User Profile
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
