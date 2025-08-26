import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { 
  ArrowLeft, 
  Wallet, 
  Plus, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownLeft,
  DollarSign,
  Calendar,
  User,
  Receipt
} from 'lucide-react';

interface WalletScreenProps {
  onNavigate: (screen: string) => void;
}

export function WalletScreen({ onNavigate }: WalletScreenProps) {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const [amount, setAmount] = useState('');
  const [isAddingFunds, setIsAddingFunds] = useState(false);

  const walletBalance = 125.50;
  
  const transactions = [
    {
      id: '1',
      type: 'payment',
      description: 'Session with Ahmed Hassan - Math',
      amount: -25.00,
      date: '2024-01-15',
      time: '14:30',
      status: 'completed'
    },
    {
      id: '2',
      type: 'deposit',
      description: 'Wallet Top-up via Visa',
      amount: +50.00,
      date: '2024-01-14',
      time: '10:15',
      status: 'completed'
    },
    {
      id: '3',
      type: 'payment',
      description: 'Session with Sara Mohamed - Physics',
      amount: -30.00,
      date: '2024-01-12',
      time: '16:00',
      status: 'completed'
    },
    {
      id: '4',
      type: 'deposit',
      description: 'Wallet Top-up via PayPal',
      amount: +100.00,
      date: '2024-01-10',
      time: '09:20',
      status: 'completed'
    },
    {
      id: '5',
      type: 'payment',
      description: 'Session with Ahmed Hassan - Physics',
      amount: -25.00,
      date: '2024-01-08',
      time: '15:45',
      status: 'completed'
    }
  ];

  const handleAddFunds = () => {
    setIsAddingFunds(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsAddingFunds(false);
      setAmount('');
    }, 2000);
  };

  const quickAmounts = [10, 25, 50, 100];

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-green-50'}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => onNavigate('dashboard')}
          className="rounded-full"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg">{translations.wallet}</h1>
        <LanguageThemeToggle />
      </div>

      <div className="p-4 space-y-6">
        {/* Balance Card */}
        <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white border-0 shadow-xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Wallet className="h-5 w-5" />
                  <span className="text-white/80">{translations.walletBalance}</span>
                </div>
                <div className="text-3xl mb-1">${walletBalance.toFixed(2)}</div>
                <div className="text-white/80 text-sm">{translations.availableToSpend}</div>
              </div>
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                <DollarSign className="h-8 w-8" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Dialog>
            <DialogTrigger asChild>
              <Card className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mx-auto mb-3">
                    <Plus className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-lg mb-1">{translations.addFunds}</h3>
                  <p className="text-sm text-muted-foreground">{translations.topUpWallet}</p>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  {translations.addFunds}
                </DialogTitle>
                <DialogDescription>
                  {language === 'ar' 
                    ? 'أضف أموالاً إلى محفظتك لحجز جلسات التدريس'
                    : 'Add money to your wallet to book tutoring sessions'
                  }
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">{translations.amount}</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-lg"
                  />
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                  {quickAmounts.map((quickAmount) => (
                    <Button
                      key={quickAmount}
                      variant="outline"
                      size="sm"
                      onClick={() => setAmount(quickAmount.toString())}
                      className="h-10"
                    >
                      ${quickAmount}
                    </Button>
                  ))}
                </div>
                
                <div className="space-y-3">
                  <Label>{translations.paymentMethod}</Label>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start h-12">
                      <CreditCard className="h-4 w-4 mr-3" />
                      Visa ending in 1234
                    </Button>
                    <Button variant="outline" className="w-full justify-start h-12">
                      <div className="w-4 h-4 bg-blue-600 rounded mr-3" />
                      PayPal Account
                    </Button>
                  </div>
                </div>
                
                <Button 
                  onClick={handleAddFunds}
                  disabled={!amount || isAddingFunds}
                  className="w-full h-12 bg-green-600 hover:bg-green-700"
                >
                  {isAddingFunds ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {translations.processing}
                    </div>
                  ) : (
                    `${translations.addFunds} $${amount || '0.00'}`
                  )}
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => console.log('Payment methods')}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mx-auto mb-3">
                <CreditCard className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg mb-1">{translations.paymentMethods}</h3>
              <p className="text-sm text-muted-foreground">{translations.manageCards}</p>
            </CardContent>
          </Card>
        </div>

        {/* Transaction History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5" />
              {translations.transactionHistory}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.type === 'payment' 
                      ? 'bg-red-100 dark:bg-red-900' 
                      : 'bg-green-100 dark:bg-green-900'
                  }`}>
                    {transaction.type === 'payment' ? (
                      <ArrowUpRight className={`h-5 w-5 ${
                        transaction.type === 'payment' ? 'text-red-600' : 'text-green-600'
                      }`} />
                    ) : (
                      <ArrowDownLeft className={`h-5 w-5 ${
                        transaction.type === 'payment' ? 'text-red-600' : 'text-green-600'
                      }`} />
                    )}
                  </div>
                  
                  <div>
                    <p className="text-sm mb-1">{transaction.description}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {transaction.date} at {transaction.time}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className={`text-lg ${
                    transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                  </p>
                  <Badge 
                    variant="secondary" 
                    className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 text-xs"
                  >
                    {transaction.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="text-center p-4">
            <CardContent className="p-0">
              <ArrowDownLeft className="h-6 w-6 mx-auto mb-2 text-green-600" />
              <div className="text-lg mb-1">$150.00</div>
              <div className="text-sm text-muted-foreground">{translations.totalAdded}</div>
            </CardContent>
          </Card>
          
          <Card className="text-center p-4">
            <CardContent className="p-0">
              <ArrowUpRight className="h-6 w-6 mx-auto mb-2 text-red-600" />
              <div className="text-lg mb-1">$80.00</div>
              <div className="text-sm text-muted-foreground">{translations.totalSpent}</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}