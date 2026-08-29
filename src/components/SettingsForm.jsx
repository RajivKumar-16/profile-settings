import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const settingsSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters long"),
  email: z
    .string()
    .email("Please enter a valid email address"),
  theme: z.enum(["light", "dark", "system"]),
  notifications: z.boolean(),
});

export default function SettingsForm({ onSubmit }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      username: "",
      email: "",
      theme: "system",
      notifications: false,
    },
  });

  const submitHandler = (data) => {
    if (onSubmit) {
      onSubmit(data);
    }
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} noValidate>
      <div>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          {...register("username")}
          aria-invalid={errors.username ? "true" : "false"}
          aria-describedby={errors.username ? "username-error" : undefined}
        />
        {errors.username && (
          <p id="username-error" role="alert">
            {errors.username.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          {...register("email")}
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <p id="email-error" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="theme">Theme</label>
        <select
          id="theme"
          {...register("theme")}
          aria-invalid={errors.theme ? "true" : "false"}
          aria-describedby={errors.theme ? "theme-error" : undefined}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="system">System</option>
        </select>
        {errors.theme && (
          <p id="theme-error" role="alert">
            {errors.theme.message}
          </p>
        )}
      </div>

      <div>
        <input
          id="notifications"
          type="checkbox"
          {...register("notifications")}
          aria-invalid={errors.notifications ? "true" : "false"}
          aria-describedby={
            errors.notifications ? "notifications-error" : undefined
          }
        />
        <label htmlFor="notifications">Enable notifications</label>

        {errors.notifications && (
          <p id="notifications-error" role="alert">
            {errors.notifications.message}
          </p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting}>
        Save Settings
      </button>
    </form>
  );
}