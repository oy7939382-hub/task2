import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import {
  FiLock,
  FiMail,
  FiUser,
  FiUserPlus,
  FiZap,
} from "react-icons/fi";

import AuthCard from "../../components/common/AuthCard";
import Input from "../../components/common/Input";
import Checkbox from "../../components/common/Checkbox";
import Button from "../../components/common/Button";
import SocialButtons from "../../components/common/SocialButtons";
import AuthFooter from "../../components/common/AuthFooter";
import { signup } from "../../services/authService";
import {
  validateConfirmPassword,
  validateEmail,
  validateName,
  validatePassword,
} from "../../utils/validation";

function Register() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      agree: false,
    },

    validate: (values) => {
      const errors = {};
      const nameError = validateName(values.fullName);
      const emailError = validateEmail(values.email);
      const passwordError = validatePassword(values.password);
      const confirmPasswordError = validateConfirmPassword(
        values.password,
        values.confirmPassword
      );

      if (nameError) errors.fullName = nameError;
      if (emailError) errors.email = emailError;
      if (passwordError) errors.password = passwordError;
      if (confirmPasswordError) errors.confirmPassword = confirmPasswordError;
      if (!values.agree) {
        errors.agree = "You must agree to the Terms of Service and Privacy Policy";
      }

      return errors;
    },

    onSubmit: async (values, { setSubmitting }) => {
      setApiError("");
      try {
        const data = await signup({
          name: values.fullName.trim(),
          email: values.email.trim(),
          password: values.password,
          confirmPassword: values.confirmPassword,
        });

        navigate("/otp", {
          state: {
            email: values.email.trim(),
            message: data.message,
          },
        });
      } catch (err) {
        setApiError(err.message);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <AuthCard
      icon={FiZap}
      badge="Free Vault Account"
      title="Create your account"
      subtitle="Join LinkVault to store, tag, and organize all your essential bookmarks in one secure vault."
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

        <div>
          <Input
            label="Full Name"
            icon={FiUser}
            name="fullName"
            placeholder="your name"
            value={formik.values.fullName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.fullName && formik.errors.fullName && (
            <p className="text-xs text-red-500 mt-1">{formik.errors.fullName}</p>
          )}
        </div>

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
            placeholder="At least 10 characters"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.password && formik.errors.password && (
            <p className="text-xs text-red-500 mt-1">{formik.errors.password}</p>
          )}
        </div>

        <div>
          <Input
            label="Confirm Password"
            icon={FiLock}
            type="password"
            name="confirmPassword"
            placeholder="Repeat your password"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.confirmPassword && formik.errors.confirmPassword && (
            <p className="text-xs text-red-500 mt-1">
              {formik.errors.confirmPassword}
            </p>
          )}
        </div>

        <div>
          <Checkbox
            name="agree"
            checked={formik.values.agree}
            onChange={formik.handleChange}
          >
            I agree to LinkVault's Terms of Service and Privacy Policy.
          </Checkbox>
          {formik.touched.agree && formik.errors.agree && (
            <p className="text-xs text-red-500 mt-1">{formik.errors.agree}</p>
          )}
        </div>

        <Button
          type="submit"
          icon={FiUserPlus}
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? "Creating Account..." : "Create Account"}
        </Button>
      </form>

      <SocialButtons text="Or sign up with" />

      <AuthFooter
        text="Already have an account?"
        to="/login"
        linkText="Sign In →"
      />
    </AuthCard>
  );
}

export default Register;