import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ShieldAlert, ArrowLeft, KeyRound, Lock, Loader2, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { useToast } from '../../components/common/ToastNotification';
import '../../styles/Auth.css';

export const ForgotPassword = () => {
  const [step, setStep] = useState(0); // 0: Email, 1: Code, 2: New Password, 3: Success
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleRequestCode = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (response.ok) {
        addToast('Verification code sent to your email!', 'success');
        setStep(1);
      } else {
        addToast(data.message || 'Failed to send code', 'error');
      }
    } catch (error) {
      addToast('Server error. Please try again later.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyCode = (e) => {
    e.preventDefault();
    if (code.length !== 6) {
      addToast('Please enter a valid 6-digit code', 'warning');
      return;
    }
    setStep(2);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code, newPassword })
      });
      const data = await response.json();
      if (response.ok) {
        addToast('Password reset successfully!', 'success');
        setStep(3);
      } else {
        addToast(data.message || 'Reset failed', 'error');
      }
    } catch (error) {
      addToast('Server error', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon-wrapper">
            {step === 3 ? <CheckCircle2 className="h-6 w-6 text-green-500" /> : <ShieldAlert className="h-6 w-6" />}
          </div>
          <h2 className="auth-title">
            {step === 0 && "Reset password"}
            {step === 1 && "Enter Code"}
            {step === 2 && "New Password"}
            {step === 3 && "All Done!"}
          </h2>
          <p className="auth-subtitle">
            {step === 0 && "Enter your email address and we'll send you a 6-digit recovery code."}
            {step === 1 && `We've sent a code to ${email}`}
            {step === 2 && "Recovery verified! Please set your new secure password."}
            {step === 3 && "Your password has been updated. You can now log in."}
          </p>

          {/* Step Indicator */}
          {step < 3 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              {[0, 1, 2].map((s) => (
                <div 
                  key={s} 
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    s === step ? 'w-8 bg-red-600' : s < step ? 'w-4 bg-green-500' : 'w-4 bg-gray-200'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
        
        {step === 0 && (
          <form className="auth-form" onSubmit={handleRequestCode}>
            <div className="form-group">
              <label className="form-label">Email address</label>
              <div className="input-wrapper">
                <div className="input-icon"><Mail className="h-5 w-5" /></div>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="auth-input" placeholder="you@example.com" />
              </div>
            </div>
            <button type="submit" disabled={isLoading} className="auth-submit-btn">
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Send Code'}
            </button>
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <Link to="/login" className="auth-link-small">Back to Login</Link>
            </div>
          </form>
        )}

        {step === 1 && (
          <form className="auth-form" onSubmit={handleVerifyCode}>
            <div className="form-group">
              <label className="form-label">6-Digit Code</label>
              <div className="input-wrapper">
                <div className="input-icon"><KeyRound className="h-5 w-5" /></div>
                <input type="text" maxLength="6" required value={code} onChange={(e) => setCode(e.target.value)} className="auth-input" placeholder="123456" style={{ letterSpacing: '4px', fontWeight: 'bold' }} />
              </div>
            </div>
            <button type="submit" className="auth-submit-btn">Continue</button>
            <button type="button" onClick={() => setStep(0)} className="btn-ghost-small">Change Email</button>
          </form>
        )}

        {step === 2 && (
          <form className="auth-form" onSubmit={handleResetPassword}>
            <div className="form-group">
              <label className="form-label">New Password</label>
              <div className="input-wrapper">
                <div className="input-icon"><Lock className="h-5 w-5" /></div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="auth-input"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={isLoading} className="auth-submit-btn">
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Update Password'}
            </button>
          </form>
        )}

        {step === 3 && (
          <div className="auth-form">
            <button onClick={() => navigate('/login')} className="auth-submit-btn" style={{ background: 'var(--green-600)' }}>
              Back to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
