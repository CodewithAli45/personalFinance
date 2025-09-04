import React, { useState } from "react";
import "./auth.css";
import GoogleIcon from '../../assets/Google.svg';

const Register = () => {
	const [email, setEmail] = useState("");

	const handleEmailChange = (e) => {
		setEmail(e.target.value);
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		// Handle registration logic here
	};

	return (
		<div className="register-bg">
			<h1 className="register-title">Personal Finance Management System</h1>
			<div className="register-container">
				<h2 className="register-heading">Create an account</h2>
				<p className="register-subheading">Enter your email to sign up for this app</p>
				<form className="register-form" onSubmit={handleSubmit}>
					<input
						type="email"
						className="register-input"
						placeholder="email@domain.com"
						value={email}
						onChange={handleEmailChange}
						required
					/>
					<button type="submit" className="register-btn">Sign up with email</button>
				</form>
				<div className="register-divider">
					<span>or continue with</span>
				</div>
				   <button className="register-google-btn">
					   <img src={GoogleIcon} alt="Google" className="register-google-icon" />
					   Google
				   </button>
				<p className="register-policy">
					By clicking continue, you agree to our
					<a href="#" className="register-link"> Terms of Service </a>
					and
					<a href="#" className="register-link"> Privacy Policy</a>
				</p>
			</div>
		</div>
	);
};

export default Register;
