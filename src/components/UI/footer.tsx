"use clinet"

import { siteConfig } from "@/config/site.config";

export default function Footer () {
    return(
        <footer className="flex items-center justify-center h-[10vh]">
            <p>{siteConfig.description}</p>
        </footer>
    )
}