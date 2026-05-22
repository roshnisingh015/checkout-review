export default function BillingForm() {
    return (
        <div className="bg-white rounded-xl border border-gray-200 p-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Review your details</h1>
            <h2 className="text-base font-semibold text-gray-800 mb-5">Billing Information</h2>

            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Company Name</label>
                    <input
                        type="text"
                        placeholder="abhigyan"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm placeholder-gray-300 outline-none focus:border-blue-400"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                    <input
                        type="email"
                        placeholder="abhigyan.pandey@getreelax.com"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm placeholder-gray-300 outline-none focus:border-blue-400"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        GST Number <span className="text-gray-400 font-normal">(Optional)</span>
                    </label>
                    <input
                        type="text"
                        placeholder="GST Number"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm placeholder-gray-300 outline-none focus:border-blue-400"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        PAN Number <span className="text-gray-400 font-normal">(Optional)</span>
                    </label>
                    <input
                        type="text"
                        placeholder="PAN Number"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm placeholder-gray-300 outline-none focus:border-blue-400"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Premise/House no.</label>
                    <input
                        type="text"
                        placeholder="Premise/House no."
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm placeholder-gray-300 outline-none focus:border-blue-400"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Street</label>
                    <input
                        type="text"
                        placeholder="Street"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm placeholder-gray-300 outline-none focus:border-blue-400"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">State</label>
                    <div className="relative">
                        <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-400 bg-white appearance-none outline-none focus:border-blue-400">
                            <option>Select state</option>
                            <option>Maharashtra</option>
                            <option>Karnataka</option>
                            <option>Delhi</option>
                            <option>Tamil Nadu</option>
                            <option>Gujarat</option>
                        </select>
                        <svg
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="6 9 12 15 18 9" />
                        </svg>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
                    <div className="relative">
                        <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-400 bg-white appearance-none outline-none focus:border-blue-400">
                            <option>Select city</option>
                            <option>Mumbai</option>
                            <option>Pune</option>
                            <option>Bengaluru</option>
                        </select>
                        <svg
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="6 9 12 15 18 9" />
                        </svg>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Country</label>
                    <input
                        type="text"
                        value="India"
                        disabled
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-400 bg-gray-50"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Pin Code</label>
                    <input
                        type="text"
                        placeholder="Pincode"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm placeholder-gray-300 outline-none focus:border-blue-400"
                    />
                </div>
            </div>

            <div className="flex justify-end gap-3 mt-8">
                <button className="px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 rounded-lg">
                    Cancel
                </button>
                <button className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg">
                    Save Details
                </button>
            </div>
        </div>
    )
}
