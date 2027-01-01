'use client'
import '../style/ProfileFeed.css'
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";
import HistoryWidgets from '@/widgets/history-product/ui/HistoryWidgets';

export default function ProfileFeed() {
    const user = useSelector((state: RootState) => state.auth.user);

    return (
        <div className="profile-feed">
            <div className="profile-feed-content">
                <b className="profile-greeting">Привет, {user?.name}!</b>
                <span className="profile-email">{user?.email}</span>
            </div>
            <HistoryWidgets />
            {/* тут история просмотров и другие фичи */}
        </div>
    );
}