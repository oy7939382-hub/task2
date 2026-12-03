import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import {
  FiCheckCircle,
  FiMail,
  FiUserCheck,
} from "react-icons/fi";

import AuthCard from "../../components/common/AuthCard";
import InfoBar from "../../components/common/InfoBar";
import OtpInput from "../../components/common/OtpInput";
import Button from "../../components/common/Button";
import AuthFooter from "../../components/common/AuthFooter";

function OTPVerification() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      otp: Array(6).fill(""),
    },

    onSubmit: (values) => {
      console.log("OTP Code:", values.otp.join(""));

      navigate("/reset-password");
    },
  });

  return (
    <AuthCard
      icon={FiUserCheck}
      badge="Identity Verification"
      title="Enter verification code"
      subtitle="We sent a 6-digit confirmation code to your email. Enter it below to verify your identity."
    >
      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col gap-md"
      >
        <InfoBar icon={FiMail} email="enter your email">
          <Link
            to="/forget-password"
            className="text-accent"
          >
            Change
          </Link>
        </InfoBar>

        <p className="text-center text-xs font-semibold uppercase text-muted">
          6-digit security code
        </p>

        <OtpInput
          value={formik.values.otp}
          onChange={(value) => formik.setFieldValue("otp", value)}
        />

        <p className="rounded-md bg-field py-sm text-center text-xs text-muted">
          Didn't get a code? Resend in 00:30
        </p>

        <Button type="submit" icon={FiCheckCircle}>
          Verify & Continue →
        </Button>
      </form>

      <AuthFooter
        to="/forget-password"
        linkText="← Back to Request Code"
      />
    </AuthCard>
  );
}

export default OTPVerification;