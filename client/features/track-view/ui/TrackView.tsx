'use client'
import {useTrackView} from '../model/use-track-view'

export default function TrackView({ productId }: { productId: number }) {
    useTrackView(productId)
    return null;
}