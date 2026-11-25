'use client'
import '../style/ProfileFeed.css'
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";
export default function ProfileFeed() {
    const user = useSelector((state: RootState) => state.auth.user);
    return (
        <div className="profile-feed">
                <div className="profile-feed-content">
                <div>
                    <b style={{fontSize:'25px'}}>Привет ,{user?.name} !</b>
                </div>

                <div>
                    {/*компонент недавно смотрели */}
                </div>

                <div>
                    {/*компонент для продавцов */}
                </div>
            </div>
        </div>
    )
}