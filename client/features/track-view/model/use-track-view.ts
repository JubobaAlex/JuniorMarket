'use client'
import { useSelector } from "react-redux"
import { useDispatch } from "react-redux"
import { RootState } from "@/app/store"
import { useEffect,useRef } from "react"
import { pushViewed } from "./viewed-slice"
import { scheduleFlush } from "./flush-viewed"
import { flushViewed } from "./flush-viewed"
export function useTrackView(productId: number) {
    const user = useSelector((state: RootState) => state.auth.user)
    
    const lastSent = useSelector((s: RootState) => s.viewed.lastSent[productId] ?? 0)
    const dispatch = useDispatch()
    const startedAt = useRef(Date.now())

    useEffect(() => {
        if(!user) return;

        startedAt.current = Date.now();
        let cancelled = false;
        
        function maybeSend() {
            if (cancelled) return;
            if (document.visibilityState !== 'visible') return;
            if (Date.now() - startedAt.current < 3000) return;
            if (Date.now() - lastSent < 60_000) return;

            dispatch(pushViewed(productId));
            scheduleFlush();
        }
        
        const timer = setTimeout(maybeSend, 3000)
        document.addEventListener('visibilitychange', maybeSend)
        window.addEventListener('pagehide', flushViewed)

        return () => {
           cancelled = true
           clearTimeout(timer)
           document.removeEventListener('visibilitychange', maybeSend)
           window.removeEventListener('pagehide', flushViewed)
        }
        
    },[user, productId, dispatch, lastSent])
}