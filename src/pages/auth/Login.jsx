import { Link } from "react-router-dom";
import { useFormik } from "formik";
import { FiLock, FiLogIn, FiMail, FiShield } from "react-icons/fi";

import AuthCard from "../../components/common/AuthCard";
import Input from "../../components/common/Input";
import Checkbox from "../../components/common/Checkbox";
import Button from "../../components/common/Button";
import SocialButtons from "../../components/common/SocialButtons";
import AuthFooter from "../../components/common/AuthFooter";

function Login() {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      remember: false,
    },

    onSubmit: (values) => {
      console.log("Login Data:", values);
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
      >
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
          placeholder="••••••••"
          value={formik.values.password}
          onChange={formik.handleChange}
          labelRight={
            <Link
              to="/forget-password"
              className="text-xs text-accent"
            >
              Forgot password?
            </Link>
          }
        />

        <Checkbox
          name="remember"
          checked={formik.values.remember}
          onChange={formik.handleChange}
        >
          Remember me on this device
        </Checkbox>

        <Button type="submit" icon={FiLogIn}>
          Sign In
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