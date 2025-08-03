function SortPrice({ sortOrder, onSortChange }) {
  return (
    <div >
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            name="sortPrice"
            value="default"
            checked={sortOrder === 'default'}
            onChange={() => onSortChange('default')}
            className="mr-2 w-4 h-4 text-green-600 focus:ring-green-500"
          />
          <span className="text-gray-700">Default</span>
        </label>
        
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            name="sortPrice"
            value="low-to-high"
            checked={sortOrder === 'low-to-high'}
            onChange={() => onSortChange('low-to-high')}
            className="mr-2 w-4 h-4 text-green-600 focus:ring-green-500"
          />
          <span className="text-gray-700">Price: Low to High</span>
        </label>
        
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            name="sortPrice"
            value="high-to-low"
            checked={sortOrder === 'high-to-low'}
            onChange={() => onSortChange('high-to-low')}
            className="mr-2 w-4 h-4 text-green-600 focus:ring-green-500"
          />
          <span className="text-gray-700">Price: High to Low</span>
        </label>
      </div>
    </div>
  )
}

export default SortPrice