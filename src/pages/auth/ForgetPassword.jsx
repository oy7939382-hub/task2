import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { FiKey, FiMail, FiSend } from "react-icons/fi";

import AuthCard from "../../components/common/AuthCard";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import AuthFooter from "../../components/common/AuthFooter";

function ForgetPassword() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
    },

    onSubmit: (values) => {
      console.log("Forget Password Data:", values);

      navigate("/otp");
    },
  });

  return (
    <AuthCard
      icon={FiKey}
      badge="Password Recovery"
      title="Reset your password"
      subtitle="Forgot your password? Enter your email address and we will send you a 6-digit verification code to reset it."
    >
      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col gap-md"
      >
        <Input
          label="Registered Email"
          icon={FiMail}
          type="email"
          name="email"
          placeholder="enter your email"
          value={formik.values.email}
          onChange={formik.handleChange}
        />

        <Button type="submit" icon={FiSend}>
          Send Verification Code →
        </Button>
      </form>

      <AuthFooter
        to="/login"
        linkText="← Back to Sign In"
      />
    </AuthCard>
  );
}

export default ForgetPassword;