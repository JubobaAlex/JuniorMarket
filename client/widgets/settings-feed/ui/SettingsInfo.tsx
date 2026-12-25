import '../style/SettingsInfo.css'
import { settingsMenuItems } from '../model/config'
import { SettingsRole } from '@/features/update-profile/model/config'
interface Props {
  activeRole: string,
  onSelect: (role: SettingsRole) => void
}
export default function SettingsInfo({ activeRole, onSelect }: Props) {
    
    return (
        <div className='container-info-settings'>
            <div>
                <h2>Настройки</h2>
            </div>
            <div className='container-action-settings-info'>
                {settingsMenuItems.map(item => (
                    <div className='container-action-settings-info-btn' key={item.role}>
                        <button onClick={() => onSelect(item.role)}>{item.label}</button>
                    </div>
                ))}
            </div>
        </div>
    )
}