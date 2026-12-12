import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { FiLock, FiLogIn, FiMail, FiShield } from "react-icons/fi";

import AuthCard from "../../components/common/AuthCard";
import Input from "../../components/common/Input";
import Checkbox from "../../components/common/Checkbox";
import Button from "../../components/common/Button";
import SocialButtons from "../../components/common/SocialButtons";
import AuthFooter from "../../components/common/AuthFooter";
import { login } from "../../services/authService";
import { validateEmail } from "../../utils/validation";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState(
    location.state?.message || ""
  );

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      remember: false,
    },

    validate: (values) => {
      const errors = {};
      const emailError = validateEmail(values.email);
      if (emailError) errors.email = emailError;
      if (!values.password) errors.password = "Password is required";
      return errors;
    },

    onSubmit: async (values, { setSubmitting }) => {
      setApiError("");
      setSuccessMessage("");
      try {
        const data = await login({
          email: values.email.trim(),
          password: values.password,
        });

        localStorage.setItem("accessToken", data.accessToken);
        navigate("/home", { replace: true });
      } catch (err) {
        setApiError(err.message);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <AuthCard
      icon={FiShield}
      badge="Secure Sign In"
      title="Welcome back"
      subtitle="Sign in to your LinkVault account to access your saved links and collections."
    >
      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col gap-md"
        noValidate
      >
        {apiError && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
            {apiError}
          </p>
        )}

        {successMessage && (
          <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg p-3">
            {successMessage}
          </p>
        )}

        <div>
          <Input
            label="Email Address"
            icon={FiMail}
            type="email"
            name="email"
            placeholder="enter your email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.email && formik.errors.email && (
            <p className="text-xs text-red-500 mt-1">{formik.errors.email}</p>
          )}
        </div>

        <div>
          <Input
            label="Password"
            icon={FiLock}
            type="password"
            name="password"
            placeholder="••••••••"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            labelRight={
              <Link to="/forget-password" className="text-xs text-accent">
                Forgot password?
              </Link>
            }
          />
          {formik.touched.password && formik.errors.password && (
            <p className="text-xs text-red-500 mt-1">
              {formik.errors.password}
            </p>
          )}
        </div>

        <Checkbox
          name="remember"
          checked={formik.values.remember}
          onChange={formik.handleChange}
        >
          Remember me on this device
        </Checkbox>

        <Button
          type="submit"
          icon={FiLogIn}
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? "Signing In..." : "Sign In"}
        </Button>
      </form>

      <SocialButtons text="Or continue with" />

      <AuthFooter
        text="Don't have an account?"
        to="/register"
        linkText="Create one now →"
      />
    </AuthCard>
  );
}

export default Login;