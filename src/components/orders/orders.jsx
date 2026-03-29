import { useNavigate } from "react-router-dom";

export default function PaymentSuccess() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="max-w-md w-full border border-black rounded-2xl p-8 text-center">
        
        {/* Icon */}
        <div className="mx-auto mb-6 w-16 h-16 rounded-full border-2 border-black flex items-center justify-center">
          <span className="text-3xl font-bold">✓</span>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold mb-2">
          Payment Successful
        </h1>

        {/* Message */}
        <p className="text-gray-700 mb-8">
          Your payment has been completed successfully.
          <br />
          Thank you for your order.
        </p>

        {/* Order Details */}
        <div className="border border-black rounded-xl p-4 mb-8 text-sm text-left">
          <div className="flex justify-between mb-2">
            <span>Order ID</span>
            <span className="font-semibold">#2049</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Payment Method</span>
            <span className="font-semibold">Card</span>
          </div>
          <div className="flex justify-between">
            <span>Total</span>
            <span className="font-bold">2424$</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
      
          <button
            onClick={() => navigate("/")}
            className="w-full py-3 bg-black text-white rounded-xl font-medium hover:opacity-90 transition"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
