
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

import './App.css'

const API_BASE_URL = (import.meta.env.VITE_API_URL || 'https://backend-omega-three-45.vercel.app').replace(/\/$/, '')

function App() {

    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const [errors, setErrors] = useState({})
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    // Email Handler

    const handleEmail = (evt) => {
        setEmail(evt.target.value)
    }

    // Password Handler

    const handlePassword = (evt) => {
        setPassword(evt.target.value)
    }

    // Form Validation

    function validateForm() {

        let newErrors = {}

        if (email.trim() === '') {
            newErrors.email = "Email is required"
        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Enter a valid email address"
        }

        if (password.trim() === '') {
            newErrors.password = "Password is required"
        }
        else if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters"
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    // POST METHOD

    async function checkLogin(evt) {

        evt.preventDefault()

        setMessage('')

        if (!validateForm()) {
            return
        }

        setLoading(true)

        try {

            var loginDetails = await axios.post(
                `${API_BASE_URL}/login`,
                {
                    email: email,
                    password: password
                },
                { timeout: 15000 }
            )

            if (loginDetails.data.success === true) {

                setMessage(loginDetails.data.message)

                navigate('/dashboard', {
                    state: { email: email }
                })

            }
            else {

                setMessage(loginDetails.data.message)

            }

        }
        catch (error) {

            setMessage("Server connection failed. Please try again.")

        }
        finally {

            setLoading(false)

        }

    }

    return (

        <div className="login-container">

            <div className="login-card">

                <div className="brand">
                    <div className="brand-icon">N</div>
                    <h2>NOVA</h2>
                </div>

                <div className="login-heading">
                    <h1>Welcome Back</h1>
                    <p>Enter your details to access your account.</p>
                </div>

                <form onSubmit={checkLogin} noValidate>

                    <div className="form-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={handleEmail}
                        />

                        {errors.email && (
                            <span className="error">
                                {errors.email}
                            </span>
                        )}

                    </div>

                    <div className="form-group">

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={handlePassword}
                        />

                        {errors.password && (
                            <span className="error">
                                {errors.password}
                            </span>
                        )}

                    </div>

                    <button type="submit" disabled={loading}>
                        {loading ? "Signing In..." : "Sign In"}
                    </button>

                    {message && (
                        <p className="api-message">
                            {message}
                        </p>
                    )}

                </form>

                <div className="login-footer">
                    <p><b>Email:</b> admin@gmail.com     <b>password: </b>123456</p>
                </div>

            </div>

        </div>

    )

}

export default App
