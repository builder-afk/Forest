import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Field, inputClass } from './ProductEditor';
import { PasswordInput } from './PasswordInput';

/** Log in or create an account. */
export const AuthForm: React.FC<{ reason?: string }> = ({
  reason = 'Keep your cart, saved products and address with you on every device.'
}) => {
  const { logIn, signUp, showToast } = useApp();
  const [mode, setMode] = useState<'login' | 'signup'>(
    window.location.pathname === '/signup' ? 'signup' : 'login'
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const isSignup = mode === 'signup';

  const switchMode = () => {
    setMode(isSignup ? 'login' : 'signup');
    setPassword('');
    setError('');
    setShowHelp(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsBusy(true);
    try {
      if (isSignup) await signUp(name, email, password);
      else await logIn(email, password);
      showToast(isSignup ? 'Your account is ready' : "You're logged in", 'volt');
    } catch (err) {
      setError((err as Error).message);
      setIsBusy(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-10 bg-white">
      <form onSubmit={handleSubmit} className="w-full max-w-md border border-neutral-200 rounded-xl p-6 sm:p-8 space-y-5">
        <div>
          <h1 className="font-condensed uppercase text-3xl sm:text-4xl">{isSignup ? 'Create your account' : 'Log in'}</h1>
          <p className="text-base text-neutral-600 mt-2">
            {reason}
          </p>
        </div>

        {isSignup && (
          <Field label="Name">
            <input
              required
              maxLength={80}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          </Field>
        )}
        <Field label="Email">
          <input
            required
            type="email"
            maxLength={254}
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </Field>
        <PasswordInput
          key={mode}
          label="Password"
          hint={isSignup ? 'at least 8 characters' : undefined}
          isNew={isSignup}
          value={password}
          onChange={setPassword}
        />

        {error && <p role="alert" className="text-sm font-medium text-error">{error}</p>}

        <button
          type="submit"
          disabled={isBusy}
          className="w-full h-12 bg-black hover:bg-neutral-800 text-white text-base font-semibold rounded-lg cursor-pointer transition-colors disabled:opacity-60"
        >
          {isBusy ? 'One moment…' : isSignup ? 'Create account' : 'Log in'}
        </button>

        <div className="space-y-3 text-sm text-neutral-600">
          <p>
            {isSignup ? 'Already have an account?' : 'New here?'}{' '}
            <button type="button" onClick={switchMode} className="font-semibold text-black underline underline-offset-4 cursor-pointer">
              {isSignup ? 'Log in' : 'Create an account'}
            </button>
          </p>
          {!isSignup && (
            <button
              type="button"
              onClick={() => setShowHelp(true)}
              className="font-medium text-black underline underline-offset-4 cursor-pointer"
            >
              Forgot your password?
            </button>
          )}
          {showHelp && (
            <p role="status">
              Email{' '}
              <a href="mailto:support@theproteinforest.com" className="text-black underline">
                support@theproteinforest.com
              </a>{' '}
              from the address you signed up with, and we'll help you back in.
            </p>
          )}
        </div>
      </form>
    </div>
  );
};
