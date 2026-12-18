import { useState, type ChangeEvent } from 'react'
import { buttonSolid } from '../components/controlStyles'
import { useMutation } from '@tanstack/react-query'
import Logo from '../components/Logo'
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from 'react-router'
import { useAuth } from '../context/auth-context'
import { ErrorMessage } from '../components/error-message';

export const LoginPage = () => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate()
  const {login} = useAuth();
  
  const { mutate, isError, reset} = useMutation({
    mutationFn: () => login({username, password}),

    onSuccess: () => {
      navigate('/')
    }
  });

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    mutate();
  };

  const onChangeUsername = (event:ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    setUsername(event.target.value);
    reset()
  }

  const onChangePassword = (event:ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    setPassword(event.target.value)
    reset()
  }

  return <main className="mx-auto grid max-w-[1160px] gap-6 px-4 py-10 sm:px-8 md:grid-cols-2 md:py-20">
    <section className="relative isolate overflow-hidden rounded-3xl border border-line bg-tint px-6 py-9 sm:p-12">
      <div className="relative">
          <Logo size={25}/>
        <p className="mt-7 max-w-md font-display text-4xl font-extrabold tracking-[-.06em] sm:text-5xl">
            Lightweight C2
        </p>

        <p className="mt-5 max-w-sm text-base leading-7 text-muted">
            A minimal educational C2 environment to explore agent communication, task execution and remote system management in a controlled lab.
        </p>
      </div>
    </section>
    <section className="rounded-3xl border border-line bg-surface p-6 sm:p-10 flex flex-col align-items justify-center">
      <h1 tabIndex={-1} className="font-display text-3xl font-extrabold tracking-tight">Sign in</h1>
      <form onSubmit={handleSubmit} className="mt-6 grid gap-3">
        {/* Username */}
        <label htmlFor="username" className="text-sm font-bold">
            Username
        </label>

        <div className="flex items-center rounded-xl border border-line bg-surface px-4 focus-within:border-forest">
            <input
                id="username"
                name="username"
                className="w-full min-w-0 bg-transparent py-3 outline-none border-none focus:ring-0"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                required
                onChange={onChangeUsername}
            />
        </div>

        {/* Password */}
        <label htmlFor="password" className="text-sm font-bold">
            Password
        </label>

        <div className="flex items-center rounded-xl border border-line bg-surface px-4 focus-within:border-forest gap-2">
            <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                className="w-full min-w-0 bg-transparent py-3 outline-none border-none focus:ring-0"
                autoComplete="current-password"
                required
                spellCheck={false}
                onChange={onChangePassword}
            />

            <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                className="shrink-0 text-muted hover:text-ink"
                aria-label={showPassword ? "Hide password" : "Show password"}
            >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
        </div>
        <ErrorMessage isError={isError} message="Incorrect credentials." />
        <button type="submit" className={`${buttonSolid} mt-2`} onSubmit={() => mutate()}>Sign in</button>
      </form>
    </section>
  </main>
}
