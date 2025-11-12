import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Button } from "@/components/ui/button.jsx";
import { ExternalLink } from "lucide-react";

export default function Wallet() {
  const openApolloWallet = () => {
    window.open("https://apollowallet.io/", "_blank");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Wallet</h1>
        <p className="text-muted-foreground mt-1">Access your Apollo Wallet</p>
      </div>

      <Card className="bg-gradient-to-br from-primary to-primary/80">
        <CardHeader>
          <CardTitle className="text-2xl text-primary-foreground">Apollo Wallet Integration</CardTitle>
          <CardDescription className="text-primary-foreground/90">
            Securely manage your crypto assets with Apollo Wallet
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-4 py-8">
            <p className="text-primary-foreground/90 text-center">
              Click the button below to access your Apollo Wallet
            </p>
            <Button 
              onClick={openApolloWallet}
              size="lg"
              className="flex items-center gap-2"
            >
              <ExternalLink className="h-5 w-5" />
              Open Apollo Wallet
            </Button>
          </div>
        </CardContent>
      </Card>

      
    </div>
  );
}