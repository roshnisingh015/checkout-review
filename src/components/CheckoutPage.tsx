import Navbar from './Navbar'
import BillingForm from './BillingForm'
import OrderSummary from './OrderSummary'

export default function CheckoutPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <main className="max-w-6xl mx-auto px-6 py-8">
                <div className="grid grid-cols-[1fr_380px] gap-8 items-start">
                    <div>
                        <button className="flex items-center gap-2 text-sm text-gray-500 mb-4">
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
                                <line x1="19" y1="12" x2="5" y2="12" />
                                <polyline points="12 19 5 12 12 5" />
                            </svg>
                            Back to plans
                        </button>
                        <BillingForm />
                    </div>
                    <div className="sticky top-6 mt-9">
                        <OrderSummary />
                    </div>
                </div>
            </main>
        </div>
    )
}
