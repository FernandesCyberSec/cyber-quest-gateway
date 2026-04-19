import { Navigate } from "react-router-dom";

/**
 * Authentication has been removed. The /auth route now redirects to home.
 * Reports are public and persisted locally in the browser.
 */
export default function AuthPage() {
  return <Navigate to="/" replace />;
}
