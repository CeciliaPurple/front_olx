"use client"
import styles from './Header.module.css';
import Link from 'next/link';
import { IoSearch } from 'react-icons/io5';
import { use, useEffect, useState } from 'react';
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth';
import { app } from '../../firebase';

export default function Header() {

    const [user, setUser] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const auth = getAuth(app);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        })
    })

    return (
        <header className={styles.header}>
            {/*Logo*/}
            <div className={styles.logo}>
                <Link href='/'>
                    <span className={styles.logo1}>M</span>
                    <span className={styles.logo2}>C</span>
                    <span className={styles.logo3}>O</span>
                </Link>
            </div>

            {/*Busca*/}
            <div className={styles.searchBar}>
                <input type="text" placeholder='Buscar "Apartamento"' />
                <div className={styles.location}>
                    <button className={styles.searchBtn}>
                        <IoSearch size={20} />
                    </button>
                </div>
            </div>

            {/*Menu*/}
            <nav className={styles.navbar}>
                <ul>
                    <li>
                        <Link href='/signin' className={styles.loginBtn}>
                            Entrar
                        </Link>
                    </li>

                    <li>
                        <Link href='/' className={styles.anunciarBtn}>
                            Anunciar grátis
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}
