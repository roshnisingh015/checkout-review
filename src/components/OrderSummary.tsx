export default function OrderSummary() {
    return (
        <div className="flex flex-col gap-4">
            <div className="bg-white rounded-xl border border-gray-200 p-5">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>

                <div className="border border-gray-200 rounded-xl p-4 mb-4">
                    <div className="flex items-start justify-between">
                        <div>
                            <div className="flex items-baseline gap-1">
                                <span className="text-3xl font-bold text-gray-900">₹4,999</span>
                                <span className="text-sm text-gray-500">/month</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-1">Includes 5,000 credits/mo.</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-bold tracking-wider text-blue-600 uppercase">
                                Selected Plan
                            </p>
                            <p className="text-lg font-bold text-gray-900">Startup</p>
                        </div>
                    </div>
                </div>

                <button className="w-full flex items-center justify-center gap-2 border border-blue-200 text-blue-600 text-sm font-semibold py-2.5 rounded-full hover:bg-blue-50">
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="16" />
                        <line x1="8" y1="12" x2="16" y2="12" />
                    </svg>
                    Upgrade to Growth Plan
                </button>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col gap-4">
                <div className="border border-gray-200 rounded-xl px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#2563eb"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <rect x="1" y="4" width="22" height="16" rx="2" />
                            <line x1="1" y1="10" x2="23" y2="10" />
                        </svg>
                        <div>
                            <p className="text-sm font-semibold text-gray-800">Wallet Balance</p>
                            <p className="text-xs text-gray-400">₹500.00 available</p>
                        </div>
                    </div>
                    <button className="text-sm font-semibold text-blue-600 border border-gray-200 px-3 py-1 rounded-lg">
                        Apply
                    </button>
                </div>

                <div className="border border-gray-200 rounded-xl overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                            <svg
                                width="15"
                                height="15"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
                                <line x1="7" y1="7" x2="7.01" y2="7" />
                            </svg>
                            Apply Coupon
                        </div>
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="18 15 12 9 6 15" />
                        </svg>
                    </div>
                    <div className="px-4 pb-4 flex flex-col gap-3">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Enter coupon code"
                                className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm placeholder-gray-400 outline-none focus:border-blue-400"
                            />
                            <button className="text-sm font-semibold text-blue-600 px-2">Apply</button>
                        </div>
                        <div className="border border-blue-500 rounded-lg px-4 py-2.5 flex items-center justify-between">
                            <div>
                                <span className="text-sm font-bold text-gray-900 mr-2">WELCOME20</span>
                                <span className="text-xs text-gray-500">20% off on your first month</span>
                            </div>
                            <div className="w-4 h-4 rounded-full border-2 border-blue-600 bg-blue-600 flex items-center justify-center">
                                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                            </div>
                        </div>
                        <div className="border border-gray-200 rounded-lg px-4 py-2.5 flex items-center justify-between">
                            <div>
                                <span className="text-sm font-bold text-gray-900 mr-2">ANNUAL50</span>
                                <span className="text-xs text-gray-500">50% off on annual plans</span>
                            </div>
                            <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <div className="flex justify-between text-sm text-gray-600">
                        <span>Subtotal</span>
                        <span className="font-medium text-gray-800">₹14,999.00</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                        <span>Tax (18% GST)</span>
                        <span className="font-medium text-gray-800">₹1,079.64</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                        <span className="text-base font-bold text-gray-900">Total due today</span>
                        <span className="text-2xl font-bold text-blue-600">16,078.64</span>
                    </div>
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl text-sm">
                    Proceed to Payment
                </button>
            </div>
        </div>
    )
}
