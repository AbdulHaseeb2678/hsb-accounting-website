import React, { useState } from 'react';
import { X } from 'lucide-react';
import { sendPasswordResetEmail, sendEmailVerification, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth, sameOriginLogin } from '../../utils/firebase';
import { startGoogle, googleError } from '../../utils/googleSignIn'

export default function AuthModal({ isOpen, onClose, onSuccess, initialError }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(initialError || '');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSuccess = () => {
    if (onSuccess) onSuccess();
    onClose();
  };

  const handleGoogleSignIn = async (popup = false) => {
    setLoading(true);
    setError('');
    try {
      const account = await startGoogle(popup);
      if (account?.user) handleSuccess();
    } catch (err) {
      setError(googleError(err));
    }
    setLoading(false);
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (isSignUp) {
        const account = await createUserWithEmailAndPassword(auth, email, password);
        await sendEmailVerification(account.user);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      handleSuccess();
    } catch (err) {
      const errorMessage = err.code === 'auth/invalid-credential' 
        ? "Invalid email or password." 
        : err.code === 'auth/email-already-in-use'
        ? "Email already in use."
        : "Authentication failed. Check your details.";
      setError(errorMessage);
    }
    setLoading(false);
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Sign in" onKeyDown={e => { if (e.key === "Escape") onClose() }} className="fixed inset-0 overflow-auto z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative animate-fade-in-up">
        <button 
          aria-label="Close sign-in" onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={24} />
        </button>
        
        <div className="p-8">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              {isSignUp ? "Create Account" : "Welcome Back"}
            </h3>
            <p className="text-slate-500 text-sm">
              {isSignUp ? "Join HSB Accounting & Advisory" : "Sign in to access your dashboard"}
            </p>
          </div>

          {error && (
            <div role="alert" className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg flex items-start gap-2">
               <span className="mt-0.5">⚠️</span> {error}
            </div>
          )}

          <button 
            onClick={() => handleGoogleSignIn()}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 text-slate-700 font-medium py-3 px-4 rounded-xl hover:bg-slate-50 transition-all hover:shadow-md mb-6"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Continue with Google
          </button>

          {sameOriginLogin && <button type="button" disabled={loading} className="w-full -mt-3 mb-5 text-sm font-semibold text-sky-700 hover:underline" onClick={()=>handleGoogleSignIn(true)}>Open Google in a popup instead</button>}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-slate-500">Or continue with email</span>
            </div>
          </div>

          <form onSubmit={handleEmailAuth} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="auth-email">Email Address</label>
              <input id="auth-email" autoComplete="email" autoFocus
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                placeholder="name@company.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="auth-password">Password</label>
              <input id="auth-password" autoComplete={isSignUp ? "new-password" : "current-password"}
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                placeholder="••••••••"
                minLength={6}
              />
            </div>
            
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition-all shadow-lg hover:shadow-slate-200 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? "Processing..." : (isSignUp ? "Create Account" : "Sign In")}
            </button>
          </form>
          {!isSignUp && <button className="text-sky-700 text-sm mt-4" onClick={async () => {
            if (!email) return setError("Enter your email address first.")
            try { await sendPasswordResetEmail(auth, email); setError("Check your inbox for a password reset link.") }
            catch { setError("Could not request a reset. Check your email address and try again.") }
          }}>Forgot password?</button>}
        </div>

        <div className="bg-slate-50 p-4 text-center text-sm border-t border-slate-100">
          <p className="text-slate-600">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button 
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError('');
              }}
              className="text-sky-600 font-bold hover:underline"
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}