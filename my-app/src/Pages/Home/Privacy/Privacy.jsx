import React from "react";
import { ShieldCheck, Lock, EyeOff } from "lucide-react";

export default function Privacy() {
  return (
    <div className="privacy-container">
      <h1 className="privacy-title">Our Privacy Policy</h1>

      <div className="privacy-card">
        <ShieldCheck size={40} className="privacy-icon blue" />
        <h2>Data Protection</h2>
        <p>
          We use advanced encryption to protect your personal data and keep it secure at all times.
        </p>
      </div>

      <div className="privacy-card">
        <Lock size={40} className="privacy-icon green" />
        <h2>Secure Payments</h2>
        <p>
          All payment information is securely processed using trusted, industry-standard protection.
        </p>
      </div>

      <div className="privacy-card">
        <EyeOff size={40} className="privacy-icon red" />
        <h2>Privacy Guaranteed</h2>
        <p>
          We never share your personal information with third parties without your permission.
        </p>
      </div>
    </div>
  );
}
