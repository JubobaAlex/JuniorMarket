'use client'
import { useEffect } from "react"
import { useDispatch , useSelector} from "react-redux"
import { AppDispatch, RootState } from "./store"
import { fetchProductHistory } from "@/features/track-view/model/viewed-slice"
export default function HistoryLoader() {
    const dispatch = useDispatch<AppDispatch>()
      const user = useSelector((state: RootState) => state.auth.user);
    useEffect(() => {
        if(user) dispatch(fetchProductHistory())
    },[dispatch , user])

    return null;
}