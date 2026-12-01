// app/checkout/confirmation/[orderId]/page.tsx
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { mockOrders } from "@/app/orders/data";
import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";

interface ConfirmationPageProps {
    params: Promise<{ orderId: string }>;
}

export default async function ConfirmationPage({ params }: ConfirmationPageProps) {
    const { orderId } = await params;

    // Later, this becomes: const order = await db.orders.findOne({ id: orderId });
    let order = mockOrders.find((o) => o.id === orderId);

    // 2. If not found (because of the client/server split), fallback to the most recent one
    if (!order) {
        order = mockOrders[0]; // Just use the first order in the mock list
    }

    // 3. Only show 404 if there are literally no orders at all
    if (!order) {
        notFound();
    }
    // Calculate progress bar state (for now, hardcoded to 1 since it's just confirmed)
    const activeStep = 1;

    return (
        <div className="w-full bg-[#F9F7F2] min-h-screen flex flex-col">
            <Header />

            <main className="flex-grow max-w-7xl mx-auto w-full px-6 lg:px-12 py-12">

                {/* Breadcrumbs */}
                <div className="text-xs text-gray-500 mb-8 flex gap-2">
                    <Link href="/cart" className="hover:text-[#173F40]">Cart</Link>
                    <span>/</span>
                    <Link href="/checkout" className="hover:text-[#173F40]">Checkout</Link>
                    <span>/</span>
                    <span className="text-[#173F40]">Confirmation</span>
                </div>

                {/* Hero Message */}
                <div className="mb-10">
                    <p className="text-[10px] tracking-widest text-[#173F40] uppercase mb-2">
                        Order Confirmed · #{order.id}
                    </p>
                    <h1 className="text-4xl lg:text-5xl font-serif text-[#173F40] mb-3">
                        A little coast is coming your way.
                    </h1>
                    <p className="text-sm text-gray-600 mb-1">
                        Thank you, {order.customerName}. We're getting your treasures ready for their new home.
                    </p>
                    <p className="text-xs text-gray-500">
                        A confirmation has been sent to {order.customerEmail}.
                    </p>
                </div>

                {/* Progress Bar (Timeline) */}
                <div className="bg-[#E2EBE9] p-6 lg:p-8 rounded-sm mb-12">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

                        {/* Step 1: Confirmed */}
                        <div className="flex flex-col border-t-2 border-[#173F40] pt-4">
                            <span className="text-[10px] text-[#173F40] mb-1">01 Confirmed</span>
                            <span className="text-xs font-medium text-[#173F40]">{order.date}</span>
                        </div>

                        {/* Step 2: Preparing */}
                        <div className="flex flex-col border-t-2 border-[#173F40]/20 pt-4">
                            <span className="text-[10px] text-gray-500 mb-1">02 Preparing</span>
                            <span className="text-xs text-gray-500">Packed with a little care</span>
                        </div>

                        {/* Step 3: On its way */}
                        <div className="flex flex-col border-t-2 border-[#173F40]/20 pt-4">
                            <span className="text-[10px] text-gray-500 mb-1">03 On its way</span>
                            <span className="text-xs text-gray-500">We'll email your tracking link</span>
                        </div>

                        {/* Step 4: At your door */}
                        <div className="flex flex-col border-t-2 border-[#173F40]/20 pt-4">
                            <span className="text-[10px] text-gray-500 mb-1">04 At your door</span>
                            <span className="text-xs text-gray-500">{order.estimatedDelivery}</span>
                        </div>

                    </div>
                </div>

                {/* Main Content Split */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Left Side: Items & Delivery */}
                    <div className="lg:col-span-2 flex flex-col gap-12">

                        {/* Items List */}
                        <div>
                            <h2 className="text-2xl font-serif text-[#173F40] mb-1">Your little treasures</h2>
                            <p className="text-xs text-gray-500 mb-6">
                                {order.items.length} Items · Placed {order.date}
                            </p>

                            <div className="flex flex-col border-t border-gray-200">
                                {order.items.map((item) => (
                                    <div key={item.id} className="flex gap-6 py-6 border-b border-gray-200">
                                        <div className="relative w-20 h-20 bg-[#F4EFE6] rounded-sm overflow-hidden flex-shrink-0">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-center">
                                            <h3 className="text-lg font-serif text-[#173F40]">{item.name}</h3>
                                            <p className="text-xs text-gray-500">{item.category} · {item.finish}</p>
                                            <p className="text-xs text-gray-500 mt-2">Quantity 1</p>
                                        </div>
                                        <div className="flex items-center">
                                            <span className="text-sm text-[#173F40]">${item.price.toFixed(2)}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Delivery Details */}
                        <div>
                            <h2 className="text-2xl font-serif text-[#173F40] mb-6">Delivery details</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-gray-600">
                                <div>
                                    <h3 className="font-medium text-[#173F40] mb-2">Shipping address</h3>
                                    <p>{order.shippingAddress.name}</p>
                                    <p>{order.shippingAddress.street}</p>
                                    <p>{order.shippingAddress.cityStateZip}</p>
                                    <p>{order.shippingAddress.country}</p>
                                </div>
                                <div>
                                    <h3 className="font-medium text-[#173F40] mb-2">Shipping method</h3>
                                    <p>{order.shippingMethod}</p>
                                    <p>Estimated {order.estimatedDelivery}</p>
                                    <p className="text-gray-400 mt-1">Tracking arrives by email when shipped.</p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-6 pt-4">
                            <Link href="/homepage" className="bg-[#173F40] text-white text-sm font-medium px-8 py-3 hover:bg-teal-900 transition-colors">
                                Continue shopping &rarr;
                            </Link>
                            <Link href="/shipping" className="text-xs text-[#173F40] underline underline-offset-4 hover:text-teal-700 flex items-center gap-1">
                                Shipping & returns <span aria-hidden="true">↗</span>
                            </Link>
                        </div>

                    </div>

                    {/* Right Side: Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-[#E2EBE9] p-8 rounded-sm">
                            <h2 className="text-2xl font-serif text-[#173F40] mb-6">Order summary</h2>

                            <div className="flex flex-col gap-3 text-sm text-gray-600 mb-6 border-b border-[#173F40]/10 pb-6">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span className="text-[#173F40]">${order.subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Standard shipping</span>
                                    <span className="text-[#173F40]">${order.shipping.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Tax</span>
                                    <span className="text-[#173F40]">${order.tax.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center mb-4">
                                <span className="text-lg font-serif text-[#173F40]">Total paid</span>
                                <span className="text-lg font-medium text-[#173F40]">${order.total.toFixed(2)}</span>
                            </div>
                            <p className="text-[10px] text-gray-500 text-right mb-6">
                                USD · Paid with Visa ending in {order.paymentLast4}
                            </p>

                            <Link href={"/account/orders"} className="w-full bg-[#173F40] text-white text-sm font-medium py-3 flex justify-center items-center gap-2 hover:bg-teal-900 transition-colors">
                                View your order &rarr;
                            </Link>
                        </div>

                        {/* Help Section */}
                        <div className="mt-10">
                            <h3 className="text-lg font-serif text-[#173F40] mb-2">Thoughtfully chosen. Carefully sent.</h3>
                            <p className="text-sm text-gray-500 mb-4">
                                Questions about your order? We're here to make things feel easy.
                            </p>
                            <Link href="/contact" className="text-xs text-[#173F40] underline underline-offset-4 hover:text-teal-700 flex items-center gap-1">
                                Contact us <span aria-hidden="true">↗</span>
                            </Link>
                        </div>

                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
}