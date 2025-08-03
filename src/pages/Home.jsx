import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ProductData from '../Data/data.json';
import CategoryFilter from '../components/CategoryFilter';

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('default');

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleSortChange = (sort) => {
    setSortOrder(sort);
  };

  // Filter products based on selected category
  let filteredProducts = ProductData;
  if (selectedCategory !== 'all') {
    filteredProducts = ProductData.filter(product => product.category === selectedCategory);
  }

  // Sort products based on price
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === 'low-to-high') {
      return a.price - b.price;
    } else if (sortOrder === 'high-to-low') {
      return b.price - a.price;
    } else {
      return 0; // default order
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Hero Section */}
       

        {/* Product Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-12">
      
          
          {/* Category Filter and Sort */}
          <CategoryFilter 
            selectedCategory={selectedCategory} 
            onSelectCategory={handleCategoryChange} 
            sortOrder={sortOrder}
            onSortChange={handleSortChange}
          />
          
          {/* Products Count */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800">
              {selectedCategory === 'all' ? 'All Products' : selectedCategory} 
              <span className="text-gray-500 ml-2">({sortedProducts.length} items)</span>
            </h3>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {sortedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* No products message */}
          {sortedProducts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">📦</div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
              <p className="text-gray-500">Try selecting a different category.</p>
            </div>
          )}
        </div>
         <div className="text-center mb-12">
      
          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              to="/about"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Learn More About Us
            </Link>
            <Link
              to="/user"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              View User Profile
            </Link>
          </div>
        </div>
        {/* Getting Started Section */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            App Features
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🛒</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Shopping Experience</h3>
              <p className="text-gray-600">
                Browse products with category filtering and price sorting. 
                Each product displays detailed information including ratings and descriptions.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🧭</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Navigation</h3>
              <p className="text-gray-600">
                Use the navigation bar to switch between different pages. 
                The active page is highlighted for better user experience.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">React Router Features</h3>
              <p className="text-gray-600">
                Experience client-side routing, API integration, loading states, 
                and 404 error handling in action.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
