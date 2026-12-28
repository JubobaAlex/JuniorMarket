'use client'
import '../style/ProfileFeed.css'
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";

export default function ProfileFeed() {
    const user = useSelector((state: RootState) => state.auth.user);

    return (
        <div className="profile-feed">
            <div className="profile-feed-content">
                <b className="profile-greeting">Привет, {user?.name}!</b>
                <span className="profile-email">{user?.email}</span>
            </div>
            {/* тут история просмотров и другие фичи */}
        </div>
    );
}