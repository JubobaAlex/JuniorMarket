'use client'
import '../style/ProfileFeed.css'
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";
import ViewedList from '@/features/track-view/ui/ViewedList';
export default function ProfileFeed() {
    const user = useSelector((state: RootState) => state.auth.user);
    return (
        <div className="profile-feed">
            <div className="profile-feed-content" style={{ width: '100%' }}>
                <div>
                    <b style={{ fontSize: '25px' }}>Привет, {user?.name}!</b>
                </div>

                <ViewedList />

                <div>
                    {/* компонент для продавцов */}
                </div>
            </div>
        </div>
    )
}