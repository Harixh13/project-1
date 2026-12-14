import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, ShieldCheck, AlertCircle, Loader2 } from 'lucide-react';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '953948588743-j491aidql4ki80kauksbjb60gobf722c.apps.googleusercontent.com';

export default function SignIn() {
  const { user, mockLogin, handleCredentialResponse: authHandleCredentialResponse } = useAuth();
  const navigate = useNavigate();
  const googleBtnRef = useRef(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isGsiReady, setIsGsiReady] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  /**
   * Callback handler to receive JWT ID token from Google Identity Services
   */
  const handleCredentialResponse = (response) => {
    try {
      setIsSubmitting(true);
      setErrorMsg('');

      // Process and decode the JWT ID token, storing the auth state locally
      authHandleCredentialResponse(response);

      // Redirection / UI update after successful login
      navigate('/dashboard');
    } catch (err) {
      console.error('Sign-in failed:', err);
      setErrorMsg('Failed to authenticate with Google. Please try again.');
      setIsSubmitting(false);
    }
  };

  /**
   * Initialize Google Identity Services and render standard Google Sign-In button
   */
  useEffect(() => {
    let checkInterval = null;

    const renderGoogleButton = () => {
      if (window.google?.accounts?.id && googleBtnRef.current) {
        try {
          window.google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: handleCredentialResponse,
            auto_select: false,
          });

          const isDark = document.documentElement.classList.contains('dark');
          googleBtnRef.current.innerHTML = '';

          window.google.accounts.id.renderButton(googleBtnRef.current, {
            type: 'standard',
            theme: isDark ? 'filled_black' : 'outline',
            size: 'large',
            text: 'signin_with',
            shape: 'rectangular',
            logo_alignment: 'left',
            width: 360,
          });

          setIsGsiReady(true);
        } catch (err) {
          console.error('Failed to initialize Google Sign-In button:', err);
        }
      }
    };

    if (window.google?.accounts?.id) {
      renderGoogleButton();
    } else {
      checkInterval = setInterval(() => {
        if (window.google?.accounts?.id) {
          clearInterval(checkInterval);
          renderGoogleButton();
        }
      }, 100);
    }

    return () => {
      if (checkInterval) clearInterval(checkInterval);
    };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 transition-colors duration-200">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center text-sm text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Welcome Back</h2>
            <p className="text-slate-600 dark:text-slate-400">Sign in to continue your journey</p>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-3 text-red-700 dark:text-red-300 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Google Identity Services Render Container */}
          <div className="flex flex-col items-center justify-center mb-6">
            <div 
              ref={googleBtnRef} 
              id="googleSignInDiv"
              className="flex justify-center w-full min-h-[44px]"
            />
            {!isGsiReady && (
              <div className="flex items-center gap-2 text-sm text-slate-400 mt-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Loading Google Sign-In...</span>
              </div>
            )}
            {isSubmitting && (
              <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 mt-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Signing in...</span>
              </div>
            )}
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white dark:bg-slate-900 text-slate-500">Or continue with demo</span>
            </div>
          </div>

          <button
            onClick={() => { mockLogin(); navigate('/dashboard'); }}
            className="w-full py-3 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 text-sm font-semibold transition-colors cursor-pointer"
          >
            Try Demo Account
          </button>

          <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-blue-800 dark:text-blue-300">Privacy First</h4>
              <p className="text-xs text-blue-700 dark:text-blue-400 mt-1">
                We only use your email to save your progress. No other personal data is stored or shared.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400 space-x-4">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:underline">Terms of Service</a>
        </div>
      </div>
    </div>
  );
}
