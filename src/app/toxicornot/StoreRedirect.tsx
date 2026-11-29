"use client";

import {useEffect} from "react";
import {APP_STORE_URL, PLAY_URL} from "./storeLinks";

/** With `?redirect=store`, sends Android and iPhone visitors straight to their store. */
export function StoreRedirect() {
    useEffect(() => {
        if (new URLSearchParams(window.location.search).get("redirect") !== "store") return;
        const ua = navigator.userAgent;
        const url = /Android/i.test(ua) ? PLAY_URL : /iPhone/i.test(ua) ? APP_STORE_URL : null;
        if (url) window.location.replace(url);
    }, []);
    return null;
}
