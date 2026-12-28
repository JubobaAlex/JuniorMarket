'use client'
import Link from "next/link"
import { usePathname } from "next/navigation"
import { itemConfig } from "../model/config"
import '../style/BottomNav.css'
export default function BottomNav() {

    const pathname = usePathname()
    return (
        <nav className="bottom-nav">
            {itemConfig.map((item) => {
                const active = pathname === item.href;
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`bottom-nav-item ${active ? 'active' : ''}`}
                    >
                        <span className="bottom-nav-label">{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    )
}