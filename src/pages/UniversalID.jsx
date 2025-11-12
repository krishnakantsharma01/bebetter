import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { IdCard, Clock } from "lucide-react";

export default function UniversalID() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Universal ID</h1>
        <p className="text-muted-foreground mt-1">Your digital identity solution</p>
      </div>

      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
        <CardContent className="flex flex-col items-center justify-center py-16">
          <div className="p-4 bg-muted rounded-full mb-6">
            <Clock className="h-12 w-12 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Coming Soon</h2>
          <p className="text-center text-muted-foreground max-w-md">
            Universal ID will provide you with a secure, verified digital identity for seamless access
            across platforms and services.
          </p>
        </CardContent>
      </Card>

      {/* <Card>
        <CardHeader>
          <CardTitle>What to Expect</CardTitle>
          <CardDescription>Features of your Universal ID</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                title: "Verified Identity",
                description: "Securely verify your identity once and use it everywhere",
              },
              {
                title: "Privacy First",
                description: "You control what information to share with each service",
              },
              {
                title: "Multi-Platform",
                description: "Use your ID across all supported platforms seamlessly",
              },
              {
                title: "Blockchain Secured",
                description: "Your identity is secured on the blockchain for maximum security",
              },
            ].map((feature, index) => (
              <div key={index} className="flex gap-4 p-4 border border-border rounded-lg">
                <div className="flex-shrink-0">
                  <IdCard className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card> */}
    </div>
  );
}