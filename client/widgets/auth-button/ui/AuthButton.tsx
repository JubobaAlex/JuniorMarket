'use client';

import { RootState } from '@/app/store';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import '../style/AuthButton.css';

export default function AuthButton() {
    const user = useSelector(
        (state: RootState) => state.auth.user
    );

    const isLoading = useSelector(
        (state: RootState) => state.auth.isLoading
    );

    if (isLoading) {
        return null;
    }

    return (
            <>
                {!user && (
                    <div className="auth-buttons">
                        <Link
                            href="/login"
                            className="btn-login"
                        >
                            Войти
                        </Link>

                            <Link
                                href="/register"
                                className="btn-register"
                            >
                                Регистрация
                            </Link>
                    </div>
                )}
            </>
        );
}