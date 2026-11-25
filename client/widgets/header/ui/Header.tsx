import Logo from '@/shared/logo/ui/Logo'
import '@/widgets/header/style/Header.css'
import Link from 'next/link'
import UserAction from '@/features/user-actions/ui/UserAction'
export default function Header() {
    return (
        <header>
            <div style={{margin:'10px'}}>
                <Link href={'/'}><Logo /></Link>
            </div>   
            <div style={{margin:'10px'}}>
                <UserAction />
            </div>
        </header>
    )
}