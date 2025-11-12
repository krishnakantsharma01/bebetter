import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button.jsx";
import { Input } from "@/components/ui/input.jsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { toast } from "sonner";
import { ethers } from "ethers";
import { Eye, EyeOff, Copy } from "lucide-react";

const API_BASE = "https://demo.velvosoft.com/api";

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Login
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Register
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // OTP
  const [isOtpStep, setIsOtpStep] = useState(false);
  const [otp, setOtp] = useState("");

  // Wallet
  const [showWalletInfo, setShowWalletInfo] = useState(false);
  const [walletData, setWalletData] = useState(null);

  // Referral
  const [referralLink, setReferralLink] = useState("");

  // Generate Wallet
  const generateWallet = () => {
    const wallet = ethers.Wallet.createRandom();
    return {
      address: wallet.address,
      privateKey: wallet.privateKey,
    };
  };

  // Load Saved Credentials
  useEffect(() => {
    const saved = localStorage.getItem("savedCredentials");
    if (saved) {
      const { email, password } = JSON.parse(saved);
      setLoginEmail(email);
      setLoginPassword(password);
      setRememberMe(true);
    }
  }, []);

  // Load GoAffPro SDK
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static.goaffpro.com/client_sdk.js";
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      window.Goaffpro?.("init", "378d9fb0d014b69b6cd360e79165850a5ff5c54b75b17883d12b7e7d867021b3");
    };

    return () => {
      if (document.body.contains(script)) document.body.removeChild(script);
    };
  }, []);

  // Validation
  const validateLogin = () => {
    if (!loginEmail) return "Email is required.";
    if (!/^\S+@\S+\.\S+$/.test(loginEmail)) return "Invalid email.";
    if (!loginPassword) return "Password is required.";
    return null;
  };

  const validateRegister = () => {
    if (!name.trim()) return "Full name is required.";
    if (!email.trim()) return "Email is required.";
    if (!/^\S+@\S+\.\S+$/.test(email)) return "Invalid email format.";
    if (!password) return "Password is required.";
    if (password.length < 6) return "Password must be at least 6 characters.";
    return null;
  };

  const validateOtp = () => {
    if (!otp.trim()) return "OTP is required.";
    if (!/^\d{6}$/.test(otp)) return "OTP must be 6 digits.";
    return null;
  };

  // Handle Login
  const handleLogin = async () => {
    const err = validateLogin();
    if (err) return toast.error(err);
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/login.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error || "Login failed");

      const userRes = await fetch(`https://demo.velvosoft.com/api/get_user.php?email=${encodeURIComponent(loginEmail)}`);
      const userDataResponse = await userRes.json();

      let userData = {
        name: data.name,
        email: data.email,
        walletAddress: data.wallet_address || "Not connected",
        plan: "Free",
        referal_code: ""
      };

      if (userDataResponse.success === "true" && userDataResponse.user) {
        const u = userDataResponse.user;
        userData.referal_code = u.referal_code || "";
      }

      localStorage.setItem("userData", JSON.stringify(userData));
      localStorage.setItem("auth_token", data.token);
      localStorage.setItem("isLoggedIn", "true");

      if (rememberMe) {
        localStorage.setItem("savedCredentials", JSON.stringify({ email: loginEmail, password: loginPassword }));
      } else {
        localStorage.removeItem("savedCredentials");
      }

      if (window.Goaffpro && userData.referal_code) window.Goaffpro("track-visit");

      toast.success(`Welcome, ${data.name}!`);
      navigate("/dashboard");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle Register
  const handleRegister = async () => {
    const err = validateRegister();
    if (err) return toast.error(err);
    setLoading(true);
    const newWallet = generateWallet();
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("wallet_address", newWallet.address);

      const res = await fetch(`${API_BASE}/register.php`, {
        method: "POST",
        body: formData,
      });

      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Server error: Invalid response");
      }

      if (!res.ok || data.error) throw new Error(data.error || "Registration failed");

      setWalletData(newWallet);
      setShowWalletInfo(true);
      setIsOtpStep(true);
      setReferralLink(data.referral_link || "");

      if (data.referral_link) {
        toast.success("Referral Link Created!", {
          description: data.referral_link,
          duration: 15000,
          action: {
            label: "Copy",
            onClick: () => {
              navigator.clipboard.writeText(data.referral_link);
              toast.success("Copied!");
            },
          },
        });
      }

      toast.success("OTP sent! Check email (including spam).");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP
  const handleVerifyOtp = async () => {
    const err = validateOtp();
    if (err) return toast.error(err);
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/verify_otp.php?email=${encodeURIComponent(email)}&otp=${encodeURIComponent(otp)}`);
      const data = await res.json();

      if (data?.message?.includes("verified")) {
        const loginRes = await fetch(`${API_BASE}/login.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const loginData = await loginRes.json();
        if (!loginRes.ok || loginData.error) throw new Error("Auto login failed");

        const userRes = await fetch(`https://demo.velvosoft.com/api/get_user.php?email=${encodeURIComponent(email)}`);
        const userDataResponse = await userRes.json();

        const userData = {
          name: loginData.name,
          email: loginData.email,
          walletAddress: walletData.address,
          plan: "Free",
          referal_code: ""
        };

        if (userDataResponse.success === "true" && userDataResponse.user) {
          userData.referal_code = userDataResponse.user.referal_code || "";
        }

        localStorage.setItem("userData", JSON.stringify(userData));
        localStorage.setItem("auth_token", loginData.token);
        localStorage.setItem("isLoggedIn", "true");

        toast.success(`Welcome, ${loginData.name}!`);
        navigate("/dashboard");
      } else {
        throw new Error(data?.error || "Invalid OTP");
      }
    } catch (e) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/resend_otp.php?email=${encodeURIComponent(email)}`, { method: "POST" });
      const data = await res.json();
      toast.success(data.message || "New OTP sent!");
    } catch (e) {
      toast.error("Resend failed");
    } finally {
      setLoading(false);
    }
  };

  // UI: Login
  if (!isSignup && !isOtpStep) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-background p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1">
            <div className="flex justify-center">
              <img src="/logodark.png" alt="Logo" className="h-8 w-auto" />
            </div>
            <CardDescription className="text-center">Your gateway to the decentralized world</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Input placeholder="Email Address" type="email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
              <div className="relative">
                <Input
                  placeholder="Password"
                  type={showLoginPassword ? "text" : "password"}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                >
                  {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4"
              />
              <label htmlFor="remember" className="text-sm text-muted-foreground">Remember me</label>
            </div>

            <Button className="w-full" onClick={handleLogin} disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </Button>
            <Button variant="outline" className="w-full" onClick={() => setIsSignup(true)}>
              Sign Up
            </Button>
            <p className="text-xs text-center text-muted-foreground">By proceeding, you agree to our Terms and Privacy Policy</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // UI: Register
  if (isSignup && !isOtpStep) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-background p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1">
            <div className="flex justify-center">
              <img src="/logodark.png" alt="Logo" className="h-8 w-auto" />
            </div>
            <CardDescription className="text-center">Create your account to get started</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
              <Input placeholder="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              <div className="relative">
                <Input
                  placeholder="Password (min 6 characters)"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            <Button className="w-full" onClick={handleRegister} disabled={loading}>
              {loading ? "Creating Account..." : "Register"}
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                setIsSignup(false);
                setName("");
                setEmail("");
                setPassword("");
              }}
            >
              Back to Login
            </Button>
            <p className="text-xs text-center text-muted-foreground">By signing up, you agree to our Terms and Privacy Policy</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // UI: OTP + Wallet + Referral
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <div className="flex justify-center">
            <img src="/logodark.png" alt="Logo" className="h-8 w-auto" />
          </div>
          <CardTitle className="text-2xl text-center">Verify Your Email</CardTitle>
          <CardDescription className="text-center">
            We sent a 6-digit OTP to <strong>{email}</strong>
            <br />
            <span className="text-xs text-orange-600">Check spam folder if not found</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">

          {/* Wallet Info */}
          {showWalletInfo && walletData && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg space-y-4">
              <h3 className="font-semibold text-green-700">Your Wallet Created!</h3>

              <div className="space-y-3">
                {/* Address */}
                <div>
                  <p className="text-xs text-gray-600 mb-1">Wallet Address:</p>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-mono break-all text-gray-800">{walletData.address}</p>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2"
                      onClick={() => {
                        navigator.clipboard.writeText(walletData.address);
                        toast.success("Address copied!");
                      }}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                {/* Private Key */}
                <div>
                  <p className="text-xs text-gray-600 mb-1">Private Key (Save this!):</p>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-mono break-all text-red-700">{walletData.privateKey}</p>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2"
                      onClick={() => {
                        navigator.clipboard.writeText(walletData.privateKey);
                        toast.success("Private Key copied!");
                      }}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>

              <p className="text-xs text-red-600 font-semibold">
                Private key shown only once. Save it securely!
              </p>
            </div>
          )}

          {/* Referral Link */}
          {referralLink && (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm">
              <p className="font-medium text-blue-900">Your Referral Link:</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="font-mono break-all text-blue-700 text-xs">{referralLink}</p>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 px-2"
                  onClick={() => {
                    navigator.clipboard.writeText(referralLink);
                    toast.success("Referral link copied!");
                  }}
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>
          )}

          {/* OTP Input */}
          <div className="space-y-2">
            <Input
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              maxLength={6}
              className="text-center text-lg tracking-widest"
            />
          </div>

          <Button className="w-full" onClick={handleVerifyOtp} disabled={loading}>
            {loading ? "Verifying..." : "Verify & Login"}
          </Button>
          <Button variant="ghost" className="w-full" onClick={handleResendOtp} disabled={loading}>
            Resend OTP
          </Button>
          <p className="text-xs text-center text-muted-foreground">OTP expires in 1 hour</p>
        </CardContent>
      </Card>
    </div>
  );
}