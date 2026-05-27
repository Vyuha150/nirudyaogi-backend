import User from "../models/User.js";

// @desc    Initiate membership payment
// @route   POST /api/membership/initiate-payment
// @access  Private
export const initiatePayment = async (req, res) => {
  try {
    // In a real app, create a Razorpay/Stripe order here
    const amount = 100; // ₹1.00 in paise
    const currency = "INR";
    const receipt = `receipt_membership_${req.user._id}_${Date.now()}`;

    res.status(200).json({
      success: true,
      data: {
        orderId: `order_${Math.random().toString(36).substring(7)}`,
        amount,
        currency,
        receipt,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error initiating payment",
    });
  }
};

// @desc    Verify membership payment
// @route   POST /api/membership/verify-payment
// @access  Private
export const verifyPayment = async (req, res) => {
  try {
    const { paymentId, orderId, signature } = req.body;

    // In a real app, verify signature with payment provider secret
    // For now, we'll assume it's valid if data is provided
    if (!paymentId) {
      return res.status(400).json({
        success: false,
        message: "Payment ID is required",
      });
    }

    const user = await User.findById(req.user._id);
    user.membershipPaid = true;
    user.membershipDate = new Date();
    
    // Reward user for becoming a member
    user.points += 500;
    user.badges.push({
      name: "Premium Member",
      earnedDate: new Date(),
    });

    await user.save();

    res.status(200).json({
      success: true,
      message: "Membership activated successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error verifying payment",
    });
  }
};
