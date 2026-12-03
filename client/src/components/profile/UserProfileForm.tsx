import { useForm } from "react-hook-form";
import { X } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";

import { useAuth } from "../../hooks/useAuth"
import { useUpdateUser } from "../../hooks/useAuth"
import { type ProfileFormInput, profileSchema } from "../../types"


interface Props {
  isEditOpen?: boolean;
  onClickClose?: () => void;
}

// 2. Component
export default function UserProfileForm({ isEditOpen, onClickClose }: Props) {
  const { data: user } = useAuth();
  const { mutate: updateUser, isPending } = useUpdateUser();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
    },
  });

  const onSubmit = async (data: ProfileFormInput) => {
    try {
      updateUser(data);
    } catch (error: unknown) {
      console.error(
        error instanceof Error ? error.message : "Error updating profile info",
      );
    }
  };

  if (!isEditOpen) return null;

  return (
    <div className="profile-modal">
      <section className="profile-modal-panel" role="dialog" aria-modal="true" aria-labelledby="profile-form-title">
        <h2 id="profile-form-title">
          Edit profile
        </h2>
        <button
          type="button"
          onClick={onClickClose}
          className="cv-icon-button cv-focus-ring profile-form-close"
          aria-label="Close profile form"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <form onSubmit={handleSubmit(onSubmit)} className="profile-form">
          <div className="profile-form-field">
            <label htmlFor="profile-first-name">First name</label>
            <input
              id="profile-first-name"
              {...register("first_name")}
              className="transaction-form-field cv-focus-ring"
              aria-invalid={Boolean(errors.first_name)}
              aria-describedby={errors.first_name ? "profile-first-name-error" : undefined}
            />
            {errors.first_name && (
              <p id="profile-first-name-error" className="profile-form-error" role="alert">
                {errors.first_name.message}
              </p>
            )}
          </div>

          <div className="profile-form-field">
            <label htmlFor="profile-last-name">Last name</label>
            <input
              id="profile-last-name"
              {...register("last_name")}
              className="transaction-form-field cv-focus-ring"
              aria-invalid={Boolean(errors.last_name)}
              aria-describedby={errors.last_name ? "profile-last-name-error" : undefined}
            />
            {errors.last_name && (
              <p id="profile-last-name-error" className="profile-form-error" role="alert">
                {errors.last_name.message}
              </p>
            )}
          </div>

          <div className="profile-form-field">
            <label htmlFor="profile-email">Email</label>
            <input
              id="profile-email"
              {...register("email")}
              type="email"
              className="transaction-form-field cv-focus-ring"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "profile-email-error" : undefined}
            />
            {errors.email && (
              <p id="profile-email-error" className="profile-form-error" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="cv-button cv-button--primary cv-focus-ring"
          >
            {isPending ? "Saving..." : "Save changes"}
          </button>
        </form>
      </section>
      <button
        type="button"
        className="profile-modal-backdrop"
        onClick={onClickClose}
        aria-label="Close profile editor"
      />
    </div>
  );
}