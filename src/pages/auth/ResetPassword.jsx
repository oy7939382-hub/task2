import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { FiKey, FiLock, FiMail, FiShield } from "react-icons/fi";

import AuthCard from "../../components/common/AuthCard";
import InfoBar from "../../components/common/InfoBar";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import AuthFooter from "../../components/common/AuthFooter";

function ResetPassword() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      newPassword: "",
      confirmPassword: "",
    },

    onSubmit: (values) => {
      console.log("Reset Password Data:", values);

      navigate("/login");
    },
  });

  return (
    <AuthCard
      icon={FiLock}
      badge="Security Verification"
      title="Reset Your Password"
      subtitle="Enter your 6 digit OTP code and choose a new secure password for your vault."
    >
      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col gap-md"
      >
        <InfoBar icon={FiMail} email="enter your email">
          <span className="flex items-center gap-xs text-success">
            <FiShield /> Verified
          </span>
        </InfoBar>

        <Input
          label="New Password"
          icon={FiLock}
          type="password"
          name="newPassword"
          placeholder="At least 8 characters"
          value={formik.values.newPassword}
          onChange={formik.handleChange}
        />

        <Input
          label="Confirm New Password"
          icon={FiLock}
          type="password"
          name="confirmPassword"
          placeholder="Repeat your new password"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
        />

        <Button type="submit" icon={FiKey}>
          Reset Password
        </Button>
      </form>

      <AuthFooter
        text="Remember your credentials?"
        to="/login"
        linkText="Sign In"
      />
    </AuthCard>
  );
}

export default ResetPassword;