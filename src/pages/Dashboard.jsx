import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Copy, TrendingUp, Users, DollarSign, ShoppingCart } from "lucide-react";
import { toast } from "sonner";

export default function Dashboard() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated using localStorage
    const userData = localStorage.getItem("userData");
    const authToken = localStorage.getItem("auth_token");
    
    if (!userData || !authToken) {
      toast.error("Access denied. Please login.");
      navigate("/login");
      return;
    }

    const parsedUserData = JSON.parse(userData);
    const userEmail = parsedUserData.email;

    const fetchUser = async () => {
      try {
        const res = await fetch(`https://demo.velvosoft.com/api/get_user.php?email=${encodeURIComponent(userEmail)}`);
        const data = await res.json();

        if ((data.success === "true" || data.success === true) && data.user) {
          const user = data.user;
          const updatedUserData = {
            name: user.name || "User",
            email: user.email,
            id: user.id,
            walletAddress: user.wallet_address || "Not connected",
            plan: user.plan || "Free",
            membership_active: user.membership_active === 1 ? "Active" : "Inactive",
            affiliateLink: `https://bb.app/ref/${user.email.split("@")[0]}123`,
          };
          
          // Update localStorage with latest user data
          const storedUserData = JSON.parse(localStorage.getItem("userData") || "{}");
          const mergedUserData = {
            ...storedUserData,
            ...updatedUserData,
            plan: user.plan || storedUserData.plan || "Free",
            membershipPlan: user.plan || storedUserData.membershipPlan,
            membershipActive: user.membership_active === 1,
            membership_active: user.membership_active
          };
          localStorage.setItem("userData", JSON.stringify(mergedUserData));
          
          setUserData(updatedUserData);
        } else {
          throw new Error("Invalid user");
        }
      } catch (err) {
        console.error(err);
        toast.error("Failed to load data");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  if (!userData) return null;

  const copy = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied`);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {userData.name}</h1>
          <p className="text-muted-foreground">Current time: {new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
        </div>
        {/* Removed logout button as it's in the header now */}
      </div>

      {/* Stats */}
      {/* <div className="grid gap-4 md:grid-cols-4">
        {[
          { n: "Commissions", v: "$12,459", i: DollarSign },
          { n: "Referrals", v: "24", i: Users },
          { n: "Sales", v: "156", i: ShoppingCart },
          { n: "Tier", v: "Gold", i: TrendingUp },
        ].map(s => (
          <Card key={s.n}>
            <CardHeader className="flex-row justify-between pb-2">
              <CardTitle className="text-sm">{s.n}</CardTitle>
              <s.i className="h-4 w-4" />
            </CardHeader>
            <CardContent><div className="text-2xl font-bold">{s.v}</div></CardContent>
          </Card>
        ))}
      </div> */}

      {/* User Info */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card><CardHeader><CardTitle>Name</CardTitle></CardHeader><CardContent>{userData.name}</CardContent></Card>
        <Card><CardHeader><CardTitle>Email</CardTitle></CardHeader><CardContent className="text-sm break-all">{userData.email}</CardContent></Card>
        <Card>
          <CardHeader><CardTitle>Wallet</CardTitle></CardHeader>
          <CardContent>
            <p className="text-xs font-mono break-all">{userData.walletAddress}</p>
            <Button size="sm" variant="outline" onClick={() => copy(userData.walletAddress, "Wallet")}>
              <Copy className="h-3 w-3 mr-1" /> Copy
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Membership</CardTitle></CardHeader>
          <CardContent>
            {userData.plan} - <span className={userData.membership_active === "Active" ? "text-green-600" : "text-red-600"}>
              {userData.membership_active}
            </span>
          </CardContent>
        </Card>
      </div>

      {/* Affiliate Link */}
      {/* <Card>
        <CardHeader><CardTitle>Affiliate Link</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm break-all">{userData.affiliateLink}</p>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => copy(userData.affiliateLink, "Link")}>
              <Copy className="h-3 w-3 mr-1" /> Copy
            </Button>
            <Button size="sm" variant="outline" asChild>
              <a href={userData.affiliateLink} target="_blank" rel="noopener noreferrer">
                Visit
              </a>
            </Button>
          </div>
        </CardContent>
      </Card> */}
    </div>
  );
}