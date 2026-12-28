import BottomNav from "@/widgets/bottom-nav/ui/BottomNav";
import Header from "@/widgets/header/ui/Header";
import SettingsFeed from "@/widgets/settings-feed/ui/SettingsFeed";

export default function Settings() {
    return (
        <div style={{height:'100vh', overflow: 'hidden'}}>
            <Header />
            <SettingsFeed />
            <BottomNav />
        </div>
    )
}