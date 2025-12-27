import React from "react";
import { FcGoogle } from "react-icons/fc";
import useAxiosPublic from "../../../hooks/useAxiosPublic";
import useAuth from "../../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import "./SocialLogin.css";

const SocialLogin = () => {
  const { signInWithGoogle } = useAuth();
  const axiosPublic = useAxiosPublic();
  const navigate = useNavigate();

  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then((result) => {
        const userInfo = {
          email: result.user?.email,
          name: result.user?.displayName
        }

        axiosPublic.post('/users', userInfo)
          .then(res => {
            navigate('/');
          })
      })
      .catch((error) => {
        console.error(error.message);
      });
  };

  return (
    <div className="social-login-container">
      <button className="google-button" onClick={handleGoogleSignIn}>
        <FcGoogle className="google-icon" />
        <span className="google-text">Google</span>
      </button>
    </div>
  );
};

export default SocialLogin;
