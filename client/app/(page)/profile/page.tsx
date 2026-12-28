import BottomNav from "@/widgets/bottom-nav/ui/BottomNav"
import Header from "@/widgets/header/ui/Header"
import ProfileFeed from "@/widgets/profile-feed/ui/ProfileFeed"
export default function Profile() {
    return (
        <div>
            <Header />
            <ProfileFeed />
            <BottomNav />
        </div>
    )
}