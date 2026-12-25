'use client'
import { useState } from 'react'
import '../style/SettingsFeed.css'
import SettingsInfo from './SettingsInfo'
import SettingsForm from '@/features/update-profile/ui/SettingsForm';
import { SettingsRole } from '@/features/update-profile/model/config';
export default function SettingsFeed() {
    const [role, setRole] = useState<SettingsRole>('password');
    return (
        <div className='container-feed-settings'>
            <SettingsInfo activeRole={role} onSelect={setRole}/>
            <SettingsForm role={role} />
        </div>
    )
}