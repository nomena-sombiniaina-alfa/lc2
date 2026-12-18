import { buttonOutline } from './controlStyles'
import Icon from './Icon'
import { useNavigate } from 'react-router'
import { usePageState } from '../context/page-state-context'
import { useAuth } from '../context/auth-context'
export const Header = () => {
  const {isDark, toggleTheme} = usePageState();
  const navigate = useNavigate()
  const {isAdmin, logout} = useAuth();
  const goHome = () => {
    navigate('/')
  }
  return <header className="border-b border-line flex items-center justify-between bg-surface px-4 py-3 sm:px-8 lg:px-10 sticky top-0 z-9999 w-full">
    <button type="button" onClick={goHome} className="inline-flex min-h-11 items-center gap-2.5 rounded-lg font-display text-[22px] font-extrabold tracking-[-.06em]">
      <span className="grid size-9 place-items-center rounded-[11px] bg-forest text-white">
        <Icon name="logo" size={21} />
      </span> LC2 {isDark? "Dark":"Light"}
      <span className="-ml-2 text-accent">.</span>
    </button>
    <div className="flex items-center gap-2 sm:gap-3">
      <button type="button" title='Dark mode' onClick={toggleTheme} className={`${buttonOutline} min-w-11 px-0 ${!isDark ? 'bg-highlight text-accent' : ''}`}>
        <Icon name={isDark ? 'moon' : 'sun'} size={18} />
      </button>
      {isAdmin && 
        <button type="button" className={buttonOutline} onClick={logout}>
          <Icon name="logout" size={17} />
          <span className="hidden sm:inline">Sign out</span>
        </button>
      }
    </div>
  </header>
}
