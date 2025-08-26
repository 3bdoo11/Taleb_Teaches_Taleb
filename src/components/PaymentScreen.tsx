import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { LanguageThemeToggle } from "./LanguageThemeToggle";
import { useLanguage } from "../contexts/LanguageContext";
import { useTheme } from "../contexts/ThemeContext";
import { useUser } from "../contexts/UserContext";
import {
  ArrowLeft,
  CreditCard,
  Check,
  Shield,
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface PaymentScreenProps {
  onNavigate: (screen: string) => void;
}

interface SessionData {
  id: string;
  tutorId: string;
  subject: string;
  scheduledAt: string;
  duration: number;
  price: number;
  studentName?: string;
  status: string;
}

export function PaymentScreen({
  onNavigate,
}: PaymentScreenProps) {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const { user } = useUser();
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [sessionData, setSessionData] =
    useState<SessionData | null>(null);
  const [formData, setFormData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    holderName: user?.name || "",
  });

  useEffect(() => {
    // Load session data from localStorage
    const currentSession =
      localStorage.getItem("currentSession");
    if (currentSession) {
      try {
        const session = JSON.parse(currentSession);
        setSessionData(session);
      } catch (error) {
        console.error("Error parsing session data:", error);
        toast.error(
          language === "ar"
            ? "خطأ في تحميل بيانات الجلسة"
            : "Error loading session data",
        );
      }
    }

    // If user info is available, pre-fill the cardholder name
    if (user?.name && !formData.holderName) {
      setFormData((prev) => ({
        ...prev,
        holderName: user.name,
      }));
    }
  }, [user, language, formData.holderName]);

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!sessionData) {
      toast.error(
        language === "ar"
          ? "لا توجد بيانات جلسة للدفع"
          : "No session data found for payment",
      );
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Update session status
      const updatedSession = {
        ...sessionData,
        paymentStatus: "completed",
        paidAt: new Date().toISOString(),
      };

      localStorage.setItem(
        "currentSession",
        JSON.stringify(updatedSession),
      );

      setPaymentComplete(true);
      toast.success(
        language === "ar"
          ? "تم الدفع بنجاح!"
          : "Payment successful!",
      );

      // Navigate to feedback after showing success
      setTimeout(() => {
        onNavigate("feedback");
      }, 3000);
    } catch (error) {
      console.error("Payment error:", error);
      toast.error(
        language === "ar"
          ? "فشل في معالجة الدفع"
          : "Payment processing failed",
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (paymentComplete) {
    return (
      <div
        className={`min-h-screen ${theme === "dark" ? "dark bg-green-900/20" : "bg-green-50"} flex items-center justify-center p-4`}
      >
        <Card className="w-full max-w-md text-center">
          <CardContent className="p-8">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl text-green-600 mb-2">
              {language === "ar"
                ? "تم الدفع بنجاح!"
                : "Payment Successful!"}
            </h2>
            <p className="text-muted-foreground mb-6">
              {language === "ar"
                ? "تم حجز جلستك بنجاح!"
                : "Your session has been booked successfully!"}
            </p>
            {sessionData && (
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>
                    {language === "ar"
                      ? "رقم الجلسة:"
                      : "Session ID:"}
                  </span>
                  <span className="font-mono">
                    #{sessionData.id.slice(-8).toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>
                    {language === "ar"
                      ? "التاريخ والوقت:"
                      : "Date & Time:"}
                  </span>
                  <span>
                    {formatDateTime(sessionData.scheduledAt)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>
                    {language === "ar"
                      ? "المبلغ المدفوع:"
                      : "Amount Paid:"}
                  </span>
                  <span>${sessionData.price.toFixed(2)}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!sessionData) {
    return (
      <div
        className={`min-h-screen ${theme === "dark" ? "dark bg-gray-900" : "bg-gray-50"} flex items-center justify-center`}
      >
        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            {language === "ar"
              ? "لا توجد جلسة للدفع"
              : "No session found for payment"}
          </p>
          <Button onClick={() => onNavigate("dashboard")}>
            {language === "ar"
              ? "العودة للوحة الرئيسية"
              : "Back to Dashboard"}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen ${theme === "dark" ? "dark bg-gray-900" : "bg-gray-50"}`}
    >
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={() => onNavigate("schedule")}
                className="flex items-center gap-2"
                disabled={isProcessing}
              >
                <ArrowLeft className="h-4 w-4" />
                {translations.back}
              </Button>
              <h1 className="text-lg">
                {language === "ar" ? "الدفع" : "Payment"}
              </h1>
            </div>
            <LanguageThemeToggle />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-md mx-auto">
          {/* Session Summary */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <h3 className="mb-4">
                {language === "ar"
                  ? "ملخص الطلب"
                  : "Order Summary"}
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>
                    {language === "ar"
                      ? `جلسة ${sessionData.subject}`
                      : `${sessionData.subject} Session`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>
                    {formatDateTime(sessionData.scheduledAt)}
                  </span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>
                    {language === "ar"
                      ? `المدة: ${sessionData.duration} دقيقة`
                      : `Duration: ${sessionData.duration} minutes`}
                  </span>
                </div>
                <div className="border-t pt-2 flex justify-between">
                  <span>
                    {language === "ar" ? "الإجمالي:" : "Total:"}
                  </span>
                  <span>${sessionData.price.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                {language === "ar"
                  ? "تفاصيل الدفع"
                  : "Payment Details"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handlePayment}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="holderName">
                    {language === "ar"
                      ? "اسم حامل البطاقة"
                      : "Cardholder Name"}
                  </Label>
                  <Input
                    id="holderName"
                    type="text"
                    value={formData.holderName}
                    onChange={(e) =>
                      handleInputChange(
                        "holderName",
                        e.target.value,
                      )
                    }
                    placeholder={
                      language === "ar"
                        ? "أدخل اسم حامل البطاقة"
                        : "Enter cardholder name"
                    }
                    required
                    disabled={isProcessing}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cardNumber">
                    {language === "ar"
                      ? "رقم البطاقة"
                      : "Card Number"}
                  </Label>
                  <Input
                    id="cardNumber"
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={formData.cardNumber}
                    onChange={(e) =>
                      handleInputChange(
                        "cardNumber",
                        e.target.value,
                      )
                    }
                    required
                    disabled={isProcessing}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiryDate">
                      {language === "ar"
                        ? "تاريخ الانتهاء"
                        : "Expiry Date"}
                    </Label>
                    <Input
                      id="expiryDate"
                      type="text"
                      placeholder="MM/YY"
                      value={formData.expiryDate}
                      onChange={(e) =>
                        handleInputChange(
                          "expiryDate",
                          e.target.value,
                        )
                      }
                      required
                      disabled={isProcessing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">
                      {language === "ar" ? "رمز الأمان" : "CVV"}
                    </Label>
                    <Input
                      id="cvv"
                      type="text"
                      placeholder="123"
                      value={formData.cvv}
                      onChange={(e) =>
                        handleInputChange("cvv", e.target.value)
                      }
                      required
                      disabled={isProcessing}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span>
                    {language === "ar"
                      ? "دفعتك آمنة ومشفرة"
                      : "Your payment is secure and encrypted"}
                  </span>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-blue-500 hover:bg-blue-600 py-3"
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {language === "ar"
                        ? "جاري المعالجة..."
                        : "Processing..."}
                    </div>
                  ) : (
                    `${language === "ar" ? "ادفع" : "Pay"} - $${sessionData.price.toFixed(2)}`
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}