import { store } from "@/app/store";
import { clearQueue,restoreQueue } from "./viewed-slice";
import { fetchProductHistory } from "./viewed-slice";
const FLUSH_DELAY_MS = 5000;
const URL_API = process.env.NEXT_PUBLIC_API_URL


let timer: ReturnType<typeof setTimeout> | null = null;

export function scheduleFlush() {
    if(timer) return;
    timer = setTimeout(() => {
        timer = null
        flushViewed()
    },FLUSH_DELAY_MS)
}

export async function flushViewed() {
    const ids = store.getState().viewed.queue
     if (ids.length === 0) return;

     try{
        const response = await fetch(`${URL_API}/viewed/batch`, {
            method:'POST' ,
            credentials:'include',
            keepalive: true,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productIds: ids }),
        })
        if (response.ok) {
            store.dispatch(clearQueue())
            store.dispatch(fetchProductHistory() as any)
        }
     } catch(err) {
         store.dispatch(restoreQueue(ids));
     }
}