import { useState, useEffect } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button.jsx";
import { Input } from "@/components/ui/input.jsx";
import {
  LayoutDashboard,
  Wallet,
  FileText,
  IdCard,
  ShoppingBag,
  Gift,
  Briefcase,
  Video,
  Menu,
  Search,
  X,
  Crown,
} from "lucide-react";
import { cn } from "@/lib/utils.js";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "My Wallet", href: "/wallet", icon: Wallet },
  { name: "Medical Records", href: "/medical-records", icon: FileText },
  { name: "Universal ID", href: "/universal-id", icon: IdCard },
  { name: "BB Catalog", href: "/catalog", icon: ShoppingBag },
  { name: "BB Gift Cards", href: "/gift-cards", icon: Gift },
  { name: "My Backoffice", href: "/backoffice", icon: Briefcase },
  { name: "Telehealth", href: "/telehealth", icon: Video },
];

export default function DashboardLayout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [membershipStatus, setMembershipStatus] = useState(null);
  const [planType, setPlanType] = useState(null);
  const location = useLocation();

  useEffect(() => {
    // Check if user is authenticated using localStorage
    const userData = localStorage.getItem("userData");
    const authToken = localStorage.getItem("auth_token");
    
    if (!userData || !authToken) {
      navigate("/login");
    }
    
    // Check if we're returning from Stripe with a successful payment
    const urlParams = new URLSearchParams(window.location.search);
    const plan = urlParams.get('plan');
    const success = urlParams.get('success');
    
    if (plan && success === 'true') {
      const userData = JSON.parse(localStorage.getItem('userData') || '{}');
      
      if (userData.email) {
        try {
          // CALL YOUR API TO UPDATE DB
          fetch('https://demo.velvosoft.com/api/update_membership.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: userData.email, plan })
          }).then(res => res.json()).then(data => {
            console.log('Membership updated in database:', data);
            
            // Update local storage with membership info
            const updatedUserData = {
              ...userData,
              membershipPlan: plan,
              membershipActive: true
            };
            localStorage.setItem('userData', JSON.stringify(updatedUserData));
            
            // Update state
            setMembershipStatus('active');
            setPlanType(plan);
            
            // Remove query parameters from URL
            window.history.replaceState({}, document.title, window.location.pathname);
          });
        } catch (error) {
          console.error('Error updating membership:', error);
        }
      }
    } else {
      // Check membership status from localStorage
      const storedUserData = JSON.parse(localStorage.getItem('userData') || '{}');
      
      // Check if user has an active membership
      const hasActiveMembership = 
        (storedUserData.membershipActive === true || storedUserData.membership_active === 1) && 
        (storedUserData.membershipPlan || storedUserData.plan);
      
      if (hasActiveMembership) {
        setMembershipStatus('active');
        setPlanType(storedUserData.membershipPlan || storedUserData.plan);
      }
      
      // Fetch fresh user data from API to ensure we have the latest membership status
      const fetchUser = async () => {
        try {
          if (storedUserData.email) {
            const res = await fetch(`https://demo.velvosoft.com/api/get_user.php?email=${encodeURIComponent(storedUserData.email)}`);
            const data = await res.json();
            
            if (data.success === "true" && data.user) {
              const user = data.user;
              // Update localStorage with latest data
              const updatedUserData = {
                ...storedUserData,
                plan: user.plan || storedUserData.plan || "Free",
                membershipPlan: user.plan || storedUserData.membershipPlan,
                membershipActive: user.membership_active === 1,
                membership_active: user.membership_active
              };
              localStorage.setItem('userData', JSON.stringify(updatedUserData));
              
              // Update state based on fresh data
              if (user.membership_active === 1 && user.plan) {
                setMembershipStatus('active');
                setPlanType(user.plan);
              } else {
                // If user does not have an active membership, reset state to show plan selection
                setMembershipStatus(null);
                setPlanType(null);
              }
            }
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      };
      
      fetchUser();
    }
    
    // Handle closing dropdown when clicking outside
    const handleClickOutside = (event) => {
      const container = document.getElementById('plans-container');
      const dropdown = document.getElementById('plans-dropdown');
      
      if (container && dropdown && !container.contains(event.target)) {
        dropdown.classList.add('hidden');
      }
    };
    
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [navigate]);

  // Function to check if a navigation item should be disabled
  const isNavItemDisabled = (href) => {
    // If user has active membership, no items are disabled
    if (membershipStatus === 'active') {
      return false;
    }
    
    // If user doesn't have active membership, only Dashboard is enabled
    return href !== "/";
  };

  return (
    <div className="flex min-h-screen">
      {/* Mobile sidebar */}
      <div className={cn("fixed inset-0 z-40 bg-black/50 lg:hidden", sidebarOpen ? "block" : "hidden")} onClick={() => setSidebarOpen(false)} />
      <div className={cn("fixed inset-y-0 left-0 z-50 w-64 bg-background border-r transform lg:translate-x-0 transition-transform duration-300 ease-in-out", sidebarOpen ? "translate-x-0" : "-translate-x-full")}>
        <div className="flex items-center justify-between p-4 border-b">
          <Link to="/" className="flex items-center space-x-2">
            <img 
              src="/logodark.png" 
              alt="BeBetter Logo" 
              className="h-8 w-auto"
            />
            <span className="font-bold"></span>
          </Link>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X className="h-6 w-6" />
          </Button>
        </div>
        <nav className="p-4 space-y-2">
          {navigation.map((item) => {
            const disabled = isNavItemDisabled(item.href);
            return (
              <Link
                key={item.name}
                to={disabled ? "#" : item.href}
                className={cn(
                  "flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  disabled 
                    ? "text-muted-foreground opacity-50 cursor-not-allowed" 
                    : location.pathname === item.href
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
                onClick={(e) => {
                  if (disabled) {
                    e.preventDefault();
                    return;
                  }
                  setSidebarOpen(false);
                }}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.name}</span>
                {disabled && (
                  <span className="ml-auto text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                    Premium
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 lg:ml-64">
        <header className="bg-background border-b">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center">
              <Button variant="ghost" size="icon" className="lg:hidden mr-2" onClick={() => setSidebarOpen(true)}>
                <Menu className="h-6 w-6" />
              </Button>
              <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Show current plan if user has membership */}
              {membershipStatus && planType && (
                <div className="text-sm font-medium px-3 py-2 bg-green-100 text-green-800 rounded-md">
                  {planType.charAt(0).toUpperCase() + planType.slice(1)} Plan Active
                </div>
              )}
              
              {/* Show plan selection dropdown if user doesn't have an active membership */}
              {!membershipStatus && (
                <div className="relative" id="plans-container">
                  <Button variant="outline" size="sm" onClick={() => {
                    // Toggle dropdown visibility
                    const dropdown = document.getElementById('plans-dropdown');
                    dropdown.classList.toggle('hidden');
                  }}>
                    <Crown className="mr-2 h-4 w-4" />
                    Select Plan
                  </Button>
                  <div id="plans-dropdown" className="hidden absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    <button
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                      onClick={() => {
                        // Close dropdown and redirect to Stripe checkout for Personal Plan
                        document.getElementById('plans-dropdown').classList.add('hidden');
                        // Get user email from localStorage
                        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
                        const email = userData.email || '';
                        // Redirect to Stripe with email pre-filled
                        window.location.href = `https://buy.stripe.com/test_4gM4gA6tt0589lraS67g401?client_reference_id=personal&prefilled_email=${encodeURIComponent(email)}`;
                      }}
                    >
                      Personal Plan - $299/month
                    </button>
                    <button
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                      onClick={() => {
                        // Close dropdown and redirect to Stripe checkout for Business Plan
                        document.getElementById('plans-dropdown').classList.add('hidden');
                        // Get user email from localStorage
                        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
                        const email = userData.email || '';
                        // Redirect to Stripe with email pre-filled
                        window.location.href = `https://buy.stripe.com/test_cNi14o6tt8BE69f8JY7g400?client_reference_id=business&prefilled_email=${encodeURIComponent(email)}`;
                      }}
                    >
                      Business Plan - $199/month
                    </button>
                  </div>
                </div>
              )}

              <Button variant="outline" size="sm" onClick={() => {
                localStorage.removeItem("userData");
                localStorage.removeItem("auth_token");
                setMembershipStatus(null);
                setPlanType(null);
                navigate("/login");
              }}>
                Logout
              </Button>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
      
      {/* Stripe integration - redirecting to checkout pages */}
    </div>
  );
}