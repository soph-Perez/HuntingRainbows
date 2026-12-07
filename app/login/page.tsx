// Name: Christian | Date: 2026-12-07
// Description: The /login page, which shows the login and sign-up form.
// Input: none (the form handles user input).
// Processing: renders the AuthForm component inside a styled panel.
// Output: the login page.
import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Log In" };

export default function LoginPage() {
  return (
    <section className="panel mx-auto max-w-sm space-y-3 p-6">
      <h2 className="heading text-center text-2xl">Hunter Log In</h2>
      <AuthForm />
    </section>
  );
}