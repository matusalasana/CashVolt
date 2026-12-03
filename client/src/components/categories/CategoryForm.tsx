import { type CategoryInput, categorySchema } from "../../types";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useCreateCategory, useUpdateCategory } from "../../hooks/useCategories";
import { Loader2, X } from "lucide-react";

interface Props {
  category?: CategoryInput & { id: number };
  mode?: "add" | "edit";
  onSuccess?: () => void;
}

const CategoryForm = ({ category, mode = "add", onSuccess }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoryInput>({
    resolver: zodResolver(categorySchema),
    defaultValues: category ?? { name: "", type: "expense" },
  });

  const { mutate: createCategory, isPending: isCreating } = useCreateCategory();
  const { mutate: updateCategory, isPending: isUpdating } = useUpdateCategory();

  const isPending = isCreating || isUpdating;

  useEffect(() => {
    if (mode === "edit" && category) {
      reset(category);
    } else {
      reset({ name: "", type: "expense" });
    }
  }, [category, mode, reset]);

  const onFormSubmit = (data: CategoryInput) => {
    if (mode === "edit" && category) {
      updateCategory(
        { id: category.id, data },
        { onSuccess: () => onSuccess?.() }
      );
    } else {
      createCategory(data, {
        onSuccess: () => {
          reset({ name: "", type: "expense" });
          onSuccess?.();
        },
      });
    }
  };

  return (
    <div className="category-modal">
      <div className="category-modal-panel" role="dialog" aria-modal="true" aria-labelledby="category-form-title">
        <button
          type="button"
          onClick={onSuccess}
          className="cv-icon-button cv-focus-ring category-form-close"
          aria-label="Close category form"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="category-form-heading">
          <h2 id="category-form-title">
          {mode === "edit" ? "Edit category" : "Create category"}
        </h2>
          <p>Add a name and choose whether it tracks income or spending.</p>
        </div>

        <form onSubmit={handleSubmit(onFormSubmit)} className="category-form">
          <div className="category-form-field">
            <label htmlFor="category-name">Category name</label>
            <input
              id="category-name"
              type="text"
              placeholder="e.g. Groceries"
              className="transaction-form-field cv-focus-ring"
              {...register("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "category-name-error" : undefined}
            />
            {errors.name && (
              <p id="category-name-error" className="category-form-error" role="alert">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="category-form-field">
            <label htmlFor="category-type">Type</label>
            <select
              id="category-type"
              className="transaction-form-field cv-focus-ring"
              {...register("type")}
              aria-invalid={Boolean(errors.type)}
              aria-describedby={errors.type ? "category-type-error" : undefined}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            {errors.type && (
              <p id="category-type-error" className="category-form-error" role="alert">
                Choose income or expense.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="cv-button cv-button--primary cv-focus-ring category-form-submit"
          >
            {isPending ? (
              <Loader2 className="cv-spin" aria-hidden="true" />
            ) : mode === "edit" ? (
              "Save category"
            ) : (
              "Create category"
            )}
          </button>
        </form>
      </div>
      <div className="category-modal-backdrop" aria-hidden="true" />
    </div>
  );
};

export default CategoryForm;