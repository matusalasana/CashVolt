
const CategoryLoader = () => {
  return (
    <div className="categories-grid categories-loading" role="status" aria-label="Loading categories">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="category-skeleton" />
        ))}
    </div>
  )
}

export default CategoryLoader