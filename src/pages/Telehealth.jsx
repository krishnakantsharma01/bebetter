import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, Clock } from "lucide-react";

export default function Telehealth() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Telehealth</h1>
        <p className="text-muted-foreground mt-1">Virtual healthcare consultations</p>
      </div>

      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
        <CardContent className="flex flex-col items-center justify-center py-16">
          <div className="p-4 bg-muted rounded-full mb-6">
            <Clock className="h-12 w-12 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Coming Soon</h2>
          <p className="text-center text-muted-foreground max-w-md">
            Telehealth services will enable you to connect with healthcare professionals remotely for
            consultations, prescriptions, and medical advice.
          </p>
        </CardContent>
      </Card>

      {/* <Card>
        <CardHeader>
          <CardTitle>What to Expect</CardTitle>
          <CardDescription>Features of our telehealth service</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                title: "Video Consultations",
                description: "Face-to-face consultations with licensed healthcare providers",
              },
              {
                title: "24/7 Availability",
                description: "Access healthcare professionals whenever you need them",
              },
              {
                title: "Prescription Services",
                description: "Get prescriptions sent directly to your pharmacy",
              },
              {
                title: "Specialist Access",
                description: "Connect with specialists across various medical fields",
              },
              {
                title: "Medical Records Integration",
                description: "Your medical history automatically shared with providers",
              },
            ].map((feature, index) => (
              <div key={index} className="flex gap-4 p-4 border border-border rounded-lg">
                <div className="flex-shrink-0">
                  <Video className="h-6 w-6 text-primary" />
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