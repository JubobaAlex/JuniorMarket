import BottomNav from "@/widgets/bottom-nav/ui/BottomNav";
import Header from "@/widgets/header/ui/Header";
import HistoryPageFeed from "@/widgets/history-product/ui/HistoryPageFeed";

export default function History() {
    return (
        <div>
            <Header />
            <HistoryPageFeed />
            <BottomNav />
        </div>
    )
}