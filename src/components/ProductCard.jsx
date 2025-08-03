function ProductCard({product}) {
  return (
    <div className="border border-gray-300 rounded-lg p-4 bg-white shadow-md hover:shadow-lg transition-shadow h-auto flex flex-col">
      <img 
        src={product.image} 
        alt={product.title}
        className="w-full h-48 object-contain mb-3"
      />
      <h3 className="text-base font-bold mb-2 text-gray-800">
        {product.title}
      </h3>
      <p className="text-sm text-gray-600 mb-3 flex-grow line-clamp-3">
        {product.description}
      </p>
      <p className="text-lg font-bold text-blue-600 mb-2">
        Rs. {product.price}
      </p>
      <p className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full inline-block mb-2">
        {product.category}
      </p>
      <p className="text-sm text-gray-500 mb-3">
        ⭐ {product.rating.rate} ({product.rating.count} reviews)
      </p>
      <button className="bg-blue-600 hover:bg-blue-700 text-white border-none px-4 py-2 rounded cursor-pointer text-sm w-full transition-colors mt-auto">
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard