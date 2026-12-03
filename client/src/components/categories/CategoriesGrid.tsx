import CategoryCard from "./CategoryCard";
import CategoryLoader from "./CategoryLoader";
import { Tags } from "lucide-react";

const CategoriesGrid = ({
  categories,
  isLoading,
  onEdit,
  onDelete,
}) => {
  if (isLoading) {
    return <CategoryLoader />;
  }

  if (!categories?.length) {
    return (
      <section className="categories-empty">
        <span className="categories-empty-icon" aria-hidden="true">
          <Tags size={22} />
        </span>
        <div>
          <h2>No categories found</h2>
          <p>Use “Add category” to create a label for your income or spending.</p>
        </div>
      </section>
    );
  }

  return (
    <div className="categories-grid">
      {categories.map((cat) => (
        <CategoryCard
          key={cat.id}
          name={cat.name}
          type={cat.type}
          onDelete={() => onDelete(cat)}
          onEdit={() => onEdit(cat)}
        />
      ))}
    </div>
  );
};

export default CategoriesGrid;