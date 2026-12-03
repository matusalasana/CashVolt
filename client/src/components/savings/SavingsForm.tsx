import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, X } from "lucide-react";

// Internal imports
import { type SavingsInput, savingsSchema } from "../../types";
import { useCreateSavings, useUpdateSavings } from "../../hooks/useSavings";

interface Props {
  savings?: SavingsInput & { id?: number };
  mode?: "add" | "edit";
  onSuccess?: () => void;
}

const SavingsForm = ({ savings, mode="add", onSuccess }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SavingsInput>({
    resolver: zodResolver(savingsSchema),
    defaultValues: {
      title: savings?.title || "",
      target_amount: savings?.target_amount || undefined,
      due_date: savings?.due_date || "",
    },
  });

  const { mutate: createSavings, isPending: isCreating } = useCreateSavings();
  const { mutate: updateSavings, isPending: isUpdating } = useUpdateSavings();

  const isPending = isCreating || isUpdating;

  // Reset form when savings or mode changes
  useEffect(() => {
    if (mode === "edit" && savings) {
      reset({
        title: savings.title,
        target_amount: savings.target_amount,
        due_date: savings.due_date || "",
      });
    } else if (mode !== "edit") {
      reset({
        title: "",
        target_amount: undefined,
        due_date: "",
      });
    }
  }, [savings, mode, reset]);

  const onFormSubmit = (data: SavingsInput) => {
    if (mode === "edit" && savings) {
      updateSavings(
        { id: savings.id, data },
        {
          onSuccess: () => onSuccess?.(),
        }
      );
    } else {
      createSavings(data, {
        onSuccess: () => {
          reset();
          onSuccess?.();
        },
      });
    }
  };

  const handleClose = () => {
    onSuccess?.();
  };

  return (
    <div className="savings-form-shell">
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="savings-form-card"
      >
        <button
          type="button"
          onClick={handleClose}
          className="savings-form-close cv-focus-ring"
          aria-label="Close form"
        >
          <X size={19} aria-hidden="true" />
        </button>

        <h2 className="savings-form-title">
          {mode === "edit" ? "Edit savings goal" : "Create savings goal"}
        </h2>

        <div className="savings-form-field">
          <label htmlFor="savings-title">Goal name</label>
          <input
            id="savings-title"
            type="text"
            placeholder="Savings title"
            className="transaction-form-field cv-focus-ring"
            {...register("title")}
            aria-invalid={errors.title ? "true" : "false"}
          />

          {errors.title && (
            <p className="savings-form-error">{errors.title.message}</p>
          )}
        </div>

        <div className="savings-form-field">
          <label htmlFor="savings-target">Target amount (ETB)</label>
          <input
            id="savings-target"
            type="number"
            placeholder="Target amount"
            className="transaction-form-field cv-focus-ring"
            {...register("target_amount", { valueAsNumber: true })}
            aria-invalid={errors.target_amount ? "true" : "false"}
          />

          {errors.target_amount && (
            <p className="savings-form-error">{errors.target_amount.message}</p>
          )}
        </div>

        <div className="savings-form-field">
          <label htmlFor="savings-due-date">Due date</label>
          <input
            id="savings-due-date"
            type="date"
            className="transaction-form-field cv-focus-ring"
            {...register("due_date")}
            aria-invalid={errors.due_date ? "true" : "false"}
          />

          {errors.due_date && (
            <p className="savings-form-error">{errors.due_date.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="cv-button cv-button--primary cv-focus-ring savings-form-submit"
          aria-busy={isPending}
        >
          {isPending ? (
            <Loader2 className="animate-spin" />
          ) : mode === "edit" ? (
            "Update goal"
          ) : (
            "Create goal"
          )}
        </button>
      </form>
    </div>
  );
};

SavingsForm.displayName = "SavingsForm";

export default SavingsForm;