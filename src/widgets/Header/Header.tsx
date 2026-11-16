import s from './Header.module.css'
import logo from '../../../assets/images/logo.svg'
import {Path} from '@/app/routing';
import {Link, NavLink} from 'react-router'
import {Switch} from '@/shared/ui/Switch';
import {useAppDispatch, useAppSelector} from '@/app/model/hooks';
import {changeThemeModeAC, selectThemeMode} from '@/app/model';
import {useEffect, useState} from 'react';

const navItems = [
    { to: Path.MainPage, label: 'Main Page' },
    { to: Path.CategoryMovies, label: 'Category Movies' },
    { to: Path.FilteredMovies, label: 'Filtered Movies' },
    { to: Path.Search, label: 'Search' },
    { to: Path.Favorites, label: 'Favorites' },
]

export const Header = () => {
    const themeMode = useAppSelector(selectThemeMode)
    const dispatch = useAppDispatch()

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', themeMode);
    }, [themeMode]);

    const changeMode = () => {
        dispatch(changeThemeModeAC({ themeMode: themeMode === "light" ? "dark" : "light" }))
    }

    return <header className={s.mainHeader}>
        <Link to={Path.MainPage} className={s.logo}><img src={logo} alt="TMDB-logo"/></Link>
        <button
            className={`${s.burger} ${isMenuOpen ? s.open : ''}`}
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="header-navigation"
            onClick={() => setIsMenuOpen(prev => !prev)}
        >
            <span />
            <span />
            <span />
        </button>
        <div
            className={`${s.navigation} ${isMenuOpen ? s.navigationOpen : ''}`}
            id="header-navigation"
        >
        <nav>
            <ul className={s.list}>
                {navItems.map(item => (
                    <li key={item.to}>
                        <NavLink
                            to={item.to}
                            className={({ isActive }) => `${s.link} ${isActive ? s.activeLink : ''}`}
                        >
                            {item.label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
            <div className={s.themeSwitch}>
                <Switch callback={changeMode} />
            </div>
        </div>
    </header>
}