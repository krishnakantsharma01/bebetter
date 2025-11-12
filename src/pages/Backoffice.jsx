import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Copy, Users, DollarSign, TrendingUp, Award, Loader2, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { goaffproService } from "@/services/goaffpro.js";
import { Alert, AlertDescription } from "@/components/ui/alert.jsx";

export default function Backoffice() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [affiliateData, setAffiliateData] = useState(null);
  const [salesTransactions, setSalesTransactions] = useState([]);
  const [referrals, setReferrals] = useState([]);

  useEffect(() => {
    loadUserAndGoAffProData();
  }, []);

  const loadUserAndGoAffProData = async () => {
    setLoading(true);
    setError(null);

    const userData = JSON.parse(localStorage.getItem("userData") || "{}");
    if (!userData.email) {
      setError("User not logged in");
      setLoading(false);
      return;
    }

    try {
      // 1. GoAffPro डेटा
      const [goAffiliate, sales, refs] = await Promise.all([
        goaffproService.getAffiliateDetails(),
        goaffproService.getSalesTransactions(10),
        goaffproService.getReferrals(),
      ]);

      // 2. get_user.php से यूजर डेटा (रेफरल कोड + वॉलेट)
      const userRes = await fetch(`https://demo.velvosoft.com/api/get_user.php?email=${encodeURIComponent(userData.email)}`);
      const userApiData = await userRes.json();

      let finalAffiliate = goAffiliate;

      // अगर GoAffPro में नहीं मिला → get_user.php से डिफ़ॉल्ट बनाएं
      if (!finalAffiliate && userApiData.success === "true") {
        finalAffiliate = {
          referral_code: userApiData.user.referal_code,
          name: userApiData.user.name,
          email: userApiData.user.email,
          wallet_address: userApiData.user.wallet_address,
          total_commission: 0,
          pending_commission: 0,
          paid_commission: 0,
          total_sales: 0,
          commission_rate: 10,
          tier_level: "Bronze",
        };
      }

      setAffiliateData(finalAffiliate);
      setSalesTransactions(sales);
      setReferrals(refs);

    } catch (err) {
      console.error("Backoffice Load Error:", err);
      setError("Failed to load data. Using fallback.");

      // Fallback: get_user.php से ही डेटा
      const userData = JSON.parse(localStorage.getItem("userData") || "{}");
      setAffiliateData({
        referral_code: userData.referal_code || "DEMO123",
        name: userData.name || "User",
        email: userData.email,
        wallet_address: userData.walletAddress || "Not connected",
        total_commission: 0,
        pending_commission: 0,
        paid_commission: 0,
        total_sales: 0,
        commission_rate: 10,
        tier_level: "Bronze",
      });
    } finally {
      setLoading(false);
    }
  };

  // यूजर डेटा
  const userData = JSON.parse(localStorage.getItem("userData") || "{}");
  const walletAddress = affiliateData?.wallet_address || userData.walletAddress || "Not connected";

  // रेफरल लिंक
  const referralLink = affiliateData?.referral_code
    ? `https://demo.velvosoft.com/?ref=${affiliateData.referral_code}`
    : `https://demo.velvosoft.com/?ref=DEMO123`;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Backoffice</h1>
        <p className="text-muted-foreground mt-1">Live affiliate dashboard powered by GoAffPro + BeBetter</p>
      </div>

      {error && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Commissions</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              ${affiliateData?.total_commission?.toLocaleString() || "0"}
            </div>
            <p className="text-xs text-success mt-1">
              Pending: ${affiliateData?.pending_commission?.toLocaleString() || "0"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              ${affiliateData?.total_sales?.toLocaleString() || "0"}
            </div>
            <p className="text-xs text-success mt-1">{salesTransactions.length} transactions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Referrals</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{referrals.length}</div>
            <p className="text-xs text-success mt-1">
              {referrals.filter(r => r.status === 'Active').length} active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Commission Tier</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {affiliateData?.tier_level || "Bronze"}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {affiliateData?.commission_rate || 10}% commission
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sales">Sales</TabsTrigger>
          <TabsTrigger value="referrals">Referrals</TabsTrigger>
          <TabsTrigger value="commissions">Commissions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Referral Link</CardTitle>
                <CardDescription>Share to earn 10% commission</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-foreground break-all font-mono">{referralLink}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(referralLink);
                    toast.success("Referral link copied!");
                  }}
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Link
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Wallet Address</CardTitle>
                <CardDescription>Commission payout address</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-foreground break-all font-mono">{walletAddress}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(walletAddress);
                    toast.success("Wallet address copied!");
                  }}
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Address
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Performance Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Commission Rate</span>
                  <span className="font-semibold text-foreground">
                    {affiliateData?.commission_rate || 10}%
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Tier Level</span>
                  <span className="font-semibold text-foreground">
                    {affiliateData?.tier_level || "Bronze"}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Total Sales</span>
                  <span className="font-semibold text-foreground">
                    ${affiliateData?.total_sales?.toLocaleString() || "0"}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">Total Earnings</span>
                  <span className="font-semibold text-success">
                    ${affiliateData?.total_commission?.toLocaleString() || "0"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sales" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Sales Transactions</CardTitle>
              <CardDescription>Recent sales via your link</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {salesTransactions.length > 0 ? (
                  salesTransactions.map((t) => (
                    <div key={t.id} className="flex items-center justify-between py-3 border-b last:border-0">
                      <div>
                        <p className="font-medium">{t.order_id || t.id}</p>
                        <p className="text-sm text-muted-foreground">{t.customer_email}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(t.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">${t.amount?.toFixed(2)}</p>
                        <p className="text-sm text-success">Comm: ${t.commission?.toFixed(2)}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-muted-foreground py-8">No sales yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="referrals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Referrals</CardTitle>
              <CardDescription>Users you referred</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {referrals.length > 0 ? (
                  referrals.map((r) => (
                    <div key={r.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{r.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Joined: {new Date(r.joined_at).toLocaleDateString()}
                        </p>
                        <p className="text-sm text-muted-foreground">{r.total_sales} sales</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          r.status === 'Active' ? 'bg-success/10 text-success' : 'bg-muted'
                        }`}>
                          {r.status}
                        </span>
                        <p className="text-sm font-semibold mt-2">
                          ${r.total_commission?.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-muted-foreground py-8">No referrals yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="commissions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Commission Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-success/10 rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Paid</span>
                    <span className="text-2xl font-bold text-success">
                      ${affiliateData?.paid_commission?.toLocaleString() || "0"}
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-primary/10 rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Pending</span>
                    <span className="text-2xl font-bold text-primary">
                      ${affiliateData?.pending_commission?.toLocaleString() || "0"}
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-accent/10 rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-sm font-semibold">Total Earned</span>
                    <span className="text-2xl font-bold">
                      ${affiliateData?.total_commission?.toLocaleString() || "0"}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}