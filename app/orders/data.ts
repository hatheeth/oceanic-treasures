// app/orders/data.ts
export interface OrderItem {
  id: string;
  name: string;
  category: string;
  finish: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  date: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: "Confirmed" | "Preparing" | "On its way" | "At your door";
  shippingAddress: {
    name: string;
    street: string;
    cityStateZip: string;
    country: string;
  };
  shippingMethod: string;
  estimatedDelivery: string;
  paymentLast4: string;
}

export const mockOrders: Order[] = [
  {
    id: "WOT-1042",
    date: "25 November 2024",
    customerName: "Emma",
    customerEmail: "emma.wilson@example.com",
    items: [
      {
        id: "prod_001",
        name: "Scallop shell dish",
        category: "Ceramic",
        finish: "Soft ivory",
        price: 28.00,
        quantity: 1,
        image: "/images/shell.jpg", 
      },
      {
        id: "prod_002",
        name: "Sea-glass bud vase",
        category: "Glass",
        finish: "Ocean green",
        price: 42.00,
        quantity: 1,
        image: "/images/vase.jpg",
      },
    ],
    subtotal: 70.00,
    shipping: 6.00,
    tax: 5.60,
    total: 81.60,
    status: "Preparing",
    shippingAddress: {
      name: "Emma Wilson",
      street: "128 Seabreeze Avenue, Apt 4",
      cityStateZip: "San Francisco, CA 94122",
      country: "United States",
    },
    shippingMethod: "Standard delivery",
    estimatedDelivery: "30 Nov - 3 Dec 2024",
    paymentLast4: "4242",
  },
];