// External imports
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, X } from "lucide-react";

// Internal imports
import { type AccountInput, accountSchema } from "../../types";
import { useCreateAccount, useUpdateAccount } from "../../hooks/useAccounts";

interface Props {
  account?: AccountInput & { id?: number };
  mode?: "add" | "edit";
  onSuccess?: () => void;
}

const AccountForm = ({ account, mode, onSuccess }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AccountInput>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      name:account?.name || "",
    },
  });

  const { mutate: createAccount, isPending: isCreating } = useCreateAccount();
  const { mutate: updateAccount, isPending: isUpdating } = useUpdateAccount();
  const isPending = isCreating || isUpdating;

  // Reset form when account or mode changes
  useEffect(() => {
    if (mode === "edit" && account) {
      reset({ name: account.name });
    } else if (mode !== "edit") {
      reset();
    }
  }, [account, mode, reset]);

  const onFormSubmit = (data: AccountInput) => {
    if (mode === "edit" && account) {
      updateAccount(
        { id: account.id, data: data },
        { onSuccess: () => onSuccess?.() }
      );
    } else {
      createAccount(data, {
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
    <div className="account-form">
      <button
        type="button"
        onClick={handleClose}
        className="cv-icon-button cv-focus-ring account-form-close"
        aria-label="Close form"
      >
        <X size={18} aria-hidden="true" />
      </button>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="account-form-card"
      >
        <div className="account-form-heading">
          <h2 id="account-form-title">
            {mode === "edit" ? "Edit account" : "Add account"}
          </h2>
          <p>Give this account a name you will recognize.</p>
        </div>

        <div className="account-form-field">
          <label htmlFor="account-name">Account name</label>
          <input
            id="account-name"
            type="text"
            placeholder="For example, cash on hand"
            className="account-form-input cv-focus-ring"
            {...register("name")}
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "name-error" : undefined}
          />

          {errors.name && (
            <p id="name-error" className="account-form-error">
              {errors.name.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="cv-button cv-button--primary cv-focus-ring account-form-submit"
          aria-label={mode === "edit" ? "Save changes" : "Add account"}
          aria-busy={isPending}
        >
          {isPending ? (
            <Loader2 className="cv-spin" />
          ) : mode === "edit" ? (
            "Save changes"
          ) : (
            "Add account"
          )}
        </button>
      </form>
    </div>
  );
};

AccountForm.displayName = "AccountForm";

export default AccountForm;