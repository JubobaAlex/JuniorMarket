'use client'

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { AppDispatch, RootState } from '@/app/store';
import { useDispatch, useSelector } from 'react-redux';
import Image from 'next/image';
import '../style/AccountMenu.css';
import { handleLogout } from '@/features/auth/model/handleLogout';

export default function AccountMenu() {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const menuRef = useRef<HTMLDivElement>(null)
    const user = useSelector((state: RootState) => state.auth.user)
    const dispatch = useDispatch<AppDispatch>()
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside)
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        };
    }, [isOpen]);

    return (
        <div className="settings-dropdown" ref={menuRef}>
            <button 
                className="settings-btn" 
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Настройки"
            >
                <Image 
                    src="/img/account-menu-icon.png" 
                    height={50} 
                    width={50} 
                    alt="Настройки" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />     
            </button>

            {isOpen && (
                <div className="settings-menu">
                    <Link
                        href="/profile"
                        onClick={() => setIsOpen(false)}
                    >
                        Профиль
                    </Link>
                    {user?.role === 'SELLER' && (
                        <Link 
                            href="/personalAccount" 
                            onClick={() => setIsOpen(false)}
                        >
                            Мои созданные товары
                        </Link>
                    )}
                    {user?.role === 'BUYER' && (
                        <Link 
                            href="/cart" 
                            onClick={() => setIsOpen(false)}
                        >
                            Моя корзина
                        </Link>
                    )} 

                     <Link 
                        href="/settings" 
                        onClick={() => setIsOpen(false)}
                    >
                        Настройки
                    </Link>
                    <button
                        type="button"
                        className="settings-menu-logout"
                        onClick={() => handleLogout(dispatch)}
                    >
                        Выйти с аккаунта
                    </button>       
                </div>
            )}
        </div>
    );
}