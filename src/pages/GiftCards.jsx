import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Gift, CreditCard } from "lucide-react";
import { toast } from "sonner";

export default function GiftCards() {
  const giftCardOptions = [
    { value: 25, popular: false },
    { value: 50, popular: true },
    { value: 100, popular: false },
    { value: 250, popular: false },
  ];

  const handlePurchase = (amount) => {
    toast.success(`Gift card of $${amount} will be purchased`);
  };

  return (
    <div className="space-y-6">
      <h1>coming soon.......</h1>
      {/* <div>
        <h1 className="text-3xl font-bold text-foreground">BB Gift Cards</h1>
        <p className="text-muted-foreground mt-1">SWC Branded BB Gift Cards</p>
      </div>

    
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Purchase Gift Card</CardTitle>
            <CardDescription>Select an amount or enter a custom value</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-3">
              {giftCardOptions.map((option) => (
                <Button
                  key={option.value}
                  variant={option.popular ? "default" : "outline"}
                  className="h-20 relative"
                  onClick={() => handlePurchase(option.value)}
                >
                  {option.popular && (
                    <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full">
                      Popular
                    </span>
                  )}
                  <div className="text-center">
                    <div className="text-2xl font-bold">${option.value}</div>
                    <div className="text-xs opacity-80">Gift Card</div>
                  </div>
                </Button>
              ))}
            </div>

            <div className="space-y-2">
              <Label htmlFor="custom-amount">Custom Amount</Label>
              <div className="flex gap-2">
                <Input
                  id="custom-amount"
                  type="number"
                  placeholder="Enter amount"
                  min="10"
                  max="1000"
                />
                <Button onClick={() => toast.info("Enter amount and click purchase")}>
                  Purchase
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="p-4 bg-primary-foreground/20 rounded-full mb-6">
              <Gift className="h-12 w-12" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Perfect Gift for Health</h3>
            <p className="text-primary-foreground/90 max-w-sm">
              Give the gift of wellness with BB Gift Cards. Perfect for friends and family who care
              about their health.
            </p>
          </CardContent>
        </Card>
      </div>

     
      <Card>
        <CardHeader>
          <CardTitle>Redeem Gift Card</CardTitle>
          <CardDescription>Enter your gift card code to add balance to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 max-w-md">
            <Input placeholder="Enter gift card code" className="flex-1" />
            <Button>
              <CreditCard className="h-4 w-4 mr-2" />
              Redeem
            </Button>
          </div>
        </CardContent>
      </Card>

    
      <Card>
        <CardHeader>
          <CardTitle>My Gift Cards</CardTitle>
          <CardDescription>Your purchased and received gift cards</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { code: "BB-1234-5678-9012", amount: "$50.00", balance: "$50.00", status: "Active" },
              { code: "BB-9876-5432-1098", amount: "$100.00", balance: "$42.50", status: "Partially Used" },
            ].map((card, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border border-border rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Gift className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground font-mono">{card.code}</p>
                    <p className="text-sm text-muted-foreground">
                      Balance: {card.balance} / {card.amount}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      card.status === "Active"
                        ? "bg-success/10 text-success"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {card.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card> */}
    </div>
  );
}