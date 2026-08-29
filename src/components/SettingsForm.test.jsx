// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest";
import * as matchers from "@testing-library/jest-dom/matchers";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import SettingsForm from "./SettingsForm";

expect.extend(matchers);

describe("SettingsForm", () => {
  beforeEach(() => {
    cleanup();
  });

  it("renders all form fields", () => {
    render(<SettingsForm />);

    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/theme/i)).toBeInTheDocument();
    expect(
      screen.getByLabelText(/enable notifications/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /save settings/i })
    ).toBeInTheDocument();
  });

  it("shows validation error for an invalid email", async () => {
    render(<SettingsForm />);

    fireEvent.change(screen.getByLabelText(/username/i), {
      target: { value: "Rajiv" },
    });

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "invalid-email" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /save settings/i })
    );

    expect(
      await screen.findByText(/please enter a valid email address/i)
    ).toBeInTheDocument();
  });

  it("successfully submits valid form data", async () => {
    const handleSubmit = vi.fn();

    render(<SettingsForm onSubmit={handleSubmit} />);

    fireEvent.change(screen.getByLabelText(/username/i), {
      target: { value: "Rajiv" },
    });

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "rajiv@example.com" },
    });

    fireEvent.change(screen.getByLabelText(/theme/i), {
      target: { value: "dark" },
    });

    fireEvent.click(screen.getByLabelText(/enable notifications/i));

    fireEvent.click(
      screen.getByRole("button", { name: /save settings/i })
    );

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({
        username: "Rajiv",
        email: "rajiv@example.com",
        theme: "dark",
        notifications: true,
      });
    });
  });
});