export default function Navbar() {
    return (
        <nav className="bg-[#f7fbff] border-b border-[#e3f0fa] shadow-sm px-6 py-3 flex items-center">
            <div className="relative max-w-lg w-full">
                <input
                    type="text"
                    placeholder="Find influencers to collaborate with"
                    className="w-full bg-white border border-blue-400 rounded-xl pl-4 pr-10 py-2.5 text-sm text-gray-600 placeholder-gray-400 outline-none"
                />
                <svg
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                </svg>
            </div>

            <div className="flex-1" />

            <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 bg-amber-400 text-white text-sm font-semibold px-4 py-2 rounded-lg">
                    <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <polygon points="6 3 18 3 22 9 12 22 2 9" />
                        <polyline points="2 9 12 9 18 3" />
                        <line x1="12" y1="9" x2="12" y2="22" />
                        <line x1="2" y1="9" x2="6" y2="3" />
                        <line x1="22" y1="9" x2="18" y2="3" />
                    </svg>
                    Upgrade
                </button>
                <button className="flex items-center gap-2 bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg">
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    Create Campaign
                </button>
                <div className="flex items-center gap-2 bg-white rounded-full px-2 py-1.5 shadow-sm border border-gray-100">
                    <div className="w-7 h-7 rounded-full bg-blue-200 flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="#6b9fd4">
                            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                        </svg>
                    </div>
                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#555"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <line x1="3" y1="12" x2="21" y2="12" />
                        <line x1="3" y1="18" x2="21" y2="18" />
                    </svg>
                </div>
            </div>
        </nav>
    )
}
