// app/account/orders/page.tsx
import Link from "next/link";
import Image from "next/image";

export default function OrdersPage() {
  // Mock data for orders
  const orders = [
    {
      id: "WOT-1042",
      date: "Placed 25 Nov 2024",
      total: 81.60,
      itemsCount: 2,
      status: "Preparing",
      statusColor: "bg-[#F4EFE6] text-[#9A7B4F]",
      message: "A little care before it leaves.",
      subMessage: "We're carefully packing your treasures.",
      images: ["/images/product-1.jpg", "/images/product-2.jpg"],
      footerText: "Estimated delivery · 30 Nov - 3 Dec 2024",
      action: "Track order"
    },
    {
      id: "WOT-1038",
      date: "Placed 14 Oct 2024",
      total: 67.68,
      itemsCount: 2,
      status: "Delivered",
      statusColor: "bg-[#E2EBE9] text-[#173F40]",
      message: "A little coast, delivered.",
      subMessage: "Delivered safely. We hope they feel right at home.",
      images: ["/images/product-3.jpg", "/images/product-4.jpg"],
      footerText: "Delivered · 18 Oct 2024",
      action: "Shop again"
    },
    {
      id: "OT-1024",
      date: "8 Sep 2024",
      total: 36.36,
      itemsCount: 1,
      status: "Delivered",
      statusColor: "bg-transparent text-gray-500",
      isCompact: true, // This one is the small list view
    }
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-serif text-[#173F40]">Order history</h2>
        <select className="border border-gray-300 rounded-sm px-4 py-2 text-sm bg-white text-gray-600 focus:outline-none">
          <option>All orders</option>
          <option>Preparing</option>
          <option>Delivered</option>
        </select>
      </div>

      {/* Large Order Cards */}
      {orders.filter(o => !o.isCompact).map((order) => (
        <div key={order.id} className="border border-gray-200 rounded-sm bg-white overflow-hidden">
          
          {/* Header Bar */}
          <div className="bg-[#E2EBE9]/50 px-6 py-3 flex items-center justify-between text-xs text-[#173F40] border-b border-gray-200">
            <div className="flex items-center gap-8">
              <span className="font-medium">ORDER {order.id}</span>
              <span className="text-gray-500">{order.date}</span>
              <span className="text-gray-500">{order.itemsCount} Items</span>
              <span className="font-medium">${order.total.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className={`px-3 py-1 rounded-sm text-[10px] font-medium ${order.statusColor}`}>
                {order.status}
              </span>
              <Link href={`/account/orders/${order.id}`} className="flex items-center gap-1 hover:text-teal-700 underline underline-offset-4">
                View order <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 flex flex-col md:flex-row gap-6 items-center">
            
            {/* Images */}
            <div className="flex gap-2">
              {order.images?.map((img, i) => (
                <div key={i} className="relative w-16 h-16 bg-[#F4EFE6] rounded-sm overflow-hidden">
                  <Image src={img} alt="Product" fill className="object-cover" />
                </div>
              ))}
            </div>

            {/* Text */}
            <div className="flex-1">
              <h3 className="text-lg font-serif text-[#173F40]">{order.message}</h3>
              <p className="text-xs text-gray-500 mt-1">{order.subMessage}</p>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
            <span className="text-xs text-gray-500">{order.footerText}</span>
            <button className="bg-[#173F40] text-white text-xs font-medium px-6 py-2 hover:bg-teal-900 transition-colors">
              {order.action} &rarr;
            </button>
          </div>
        </div>
      ))}

      {/* Compact Order History */}
      <div className="mt-8 flex flex-col">
        {orders.filter(o => o.isCompact).map((order) => (
          <div key={order.id} className="flex items-center justify-between py-4 border-b border-gray-200 text-sm text-[#173F40]">
            <div className="flex items-center gap-6">
              <span className="font-medium">#{order.id}</span>
              <span className="text-gray-500">{order.date}</span>
              <span className="text-gray-500">{order.itemsCount} Item</span>
              <span className="font-medium">${order.total.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-6">
              <span className="text-gray-500 text-xs">{order.status}</span>
              <Link href={`/account/orders/${order.id}`} className="text-xs underline underline-offset-4 hover:text-teal-700">
                View order <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Help Banner */}
      <div className="mt-8 bg-[#E2EBE9] p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-serif text-[#173F40]">A little help with your order?</h3>
          <p className="text-xs text-gray-600">We're here for you, from our shore to yours.</p>
        </div>
        <Link href="/contact" className="text-xs font-medium text-[#173F40] flex items-center gap-1 hover:underline">
          Contact us <span aria-hidden="true">↗</span>
        </Link>
      </div>

    </div>
  );
}