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

function Register() {
  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      agree: false,
    },

    onSubmit: (values) => {
      console.log("Register Data:", values);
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
      >
        <Input
          label="Full Name"
          icon={FiUser}
          name="fullName"
          placeholder="your name"
          value={formik.values.fullName}
          onChange={formik.handleChange}
        />

        <Input
          label="Email Address"
          icon={FiMail}
          type="email"
          name="email"
          placeholder="enter your email"
          value={formik.values.email}
          onChange={formik.handleChange}
        />

        <Input
          label="Password"
          icon={FiLock}
          type="password"
          name="password"
          placeholder="At least 10 characters"
          value={formik.values.password}
          onChange={formik.handleChange}
        />

        <Input
          label="Confirm Password"
          icon={FiLock}
          type="password"
          name="confirmPassword"
          placeholder="Repeat your password"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
        />

        <Checkbox
          name="agree"
          checked={formik.values.agree}
          onChange={formik.handleChange}
        >
          I agree to LinkVault's Terms of Service and Privacy Policy.
        </Checkbox>

        <Button type="submit" icon={FiUserPlus}>
          Create Account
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