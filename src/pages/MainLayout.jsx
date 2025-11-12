// ... existing imports ...
import React, { useState, useEffect } from 'react';
import { Button, message, Modal } from 'antd';
import { 
  CrownOutlined,
  LogoutOutlined
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import StripePayment from './StripePayment';

const MainLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [membershipStatus, setMembershipStatus] = useState(null);
  const [planType, setPlanType] = useState(null);

  useEffect(() => {
    // Check membership status from localStorage
    const storedUserData = JSON.parse(localStorage.getItem('userData') || '{}');
    if (storedUserData.membershipActive && storedUserData.membershipPlan) {
      setMembershipStatus('active');
      setPlanType(storedUserData.membershipPlan);
    }
  }, []);

  // Handle plan selection
  const handlePlanSelect = async (planType) => {
    try {
      // Get user email from localStorage
      const userData = JSON.parse(localStorage.getItem('userData') || '{}');
      const userEmail = userData.email;
      
      if (!userEmail) {
        message.error('User not found. Please log in again.');
        return;
      }
      
      // Store the selected plan in localStorage for retrieval after Stripe redirect
      localStorage.setItem('selectedPlan', planType);
      
      // Set the selected plan and show the Stripe payment modal
      setSelectedPlan(planType);
      setShowPaymentModal(true);
    } catch (error) {
      console.error('Error:', error);
      message.error('An error occurred while processing your payment: ' + error.message);
    }
  };

  const handleLogoutClick = () => {
    // Clear membership status on logout
    localStorage.removeItem('userData');
    localStorage.removeItem('auth_token');
    setMembershipStatus(null);
    setPlanType(null);
    message.success('Logged out successfully');
    navigate('/login');
  };

  // Plan selection dropdown items
  const planItems = [
    { 
      key: 'personal', 
      name: 'Personal Plan', 
      price: '$299.00', 
      active: true,
      onClick: () => handlePlanSelect('personal')
    },
    { 
      key: 'business', 
      name: 'Business Plan', 
      price: '$199.00', 
      active: true,
      onClick: () => handlePlanSelect('business')
    },
    { 
      key: 'free', 
      name: 'Free Plan', 
      price: '$0.00', 
      active: false,
      onClick: () => message.info('Free Plan coming soon!')
    },
    { 
      key: 'retail', 
      name: 'Retail Plan', 
      price: '$19.99', 
      active: false,
      onClick: () => message.info('Retail Plan coming soon!')
    },
    { 
      key: 'rewards', 
      name: 'Rewards Plan', 
      price: '$99.99', 
      active: false,
      onClick: () => message.info('Rewards Plan coming soon!')
    },
    { 
      key: 'premium', 
      name: 'Premium Plan', 
      price: '$289.99', 
      active: false,
      onClick: () => message.info('Premium Plan coming soon!')
    },
    { 
      key: 'medicalpos', 
      name: 'Medical POS Plan', 
      price: '$99.99', 
      active: false,
      onClick: () => message.info('Medical POS Plan coming soon!')
    },
    { 
      key: 'retailpos', 
      name: 'Retail POS Plan', 
      price: '$99.99', 
      active: false,
      onClick: () => message.info('Retail POS Plan coming soon!')
    }
  ];

  // Custom dropdown menu component
  const PlanDropdownMenu = () => {
    const [visible, setVisible] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);

    const handleToggle = (e) => {
      e.preventDefault();
      setVisible(!visible);
      setAnchorEl(e.currentTarget);
    };

    const handleClose = () => {
      setVisible(false);
      setAnchorEl(null);
    };

    return (
      <div className="plan-dropdown-container" style={{ position: 'relative', marginRight: '10px' }}>
        <Button 
          type="primary" 
          onClick={handleToggle}
          className="plan-dropdown-button"
          style={{
            borderRadius: '10px',
            padding: '8px 16px',
            fontWeight: 'bold',
            backgroundColor: '#ff6b00',
            borderColor: '#ff6b00',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <CrownOutlined style={{ marginRight: '8px' }} />
          Be Better Plans
          <span style={{ 
            marginLeft: '8px', 
            fontSize: '12px',
            transition: 'transform 0.2s ease'
          }}>
            ▼
          </span>
        </Button>
        
        {visible && (
          <div 
            className="plan-dropdown-menu"
            style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              width: '320px',
              maxHeight: '300px',
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              padding: '8px',
              zIndex: 1200,
              animation: 'fadeIn 0.2s ease-out',
              overflowY: 'auto',
            }}
          >
            {planItems.map((plan) => (
              <div
                key={plan.key}
                onClick={plan.active ? plan.onClick : () => {}}
                className={`plan-item ${plan.active ? 'active' : 'inactive'}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  borderRadius: '8px',
                  padding: '12px 16px',
                  margin: '4px 0',
                  cursor: plan.active ? 'pointer' : 'default',
                  backgroundColor: 'transparent',
                  opacity: plan.active ? 1 : 0.6,
                  transition: 'background-color 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  if (plan.active) {
                    e.currentTarget.style.backgroundColor = '#f5f5f5';
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <div style={{
                  fontWeight: 'bold',
                  fontSize: '16px',
                  marginBottom: '4px',
                  color: plan.active ? '#333' : '#999'
                }}>
                  {plan.name}
                </div>
                <div style={{
                  fontSize: '14px',
                  color: '#666'
                }}>
                  {plan.price} / month
                </div>
                {!plan.active && (
                  <div style={{
                    fontSize: '12px',
                    color: '#999',
                    marginTop: '4px'
                  }}>
                    Coming soon
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        
        {/* Click outside to close */}
        {visible && (
          <div 
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 1199
            }}
            onClick={handleClose}
          />
        )}
      </div>
    );
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="logo-container" style={{ display: 'flex', marginTop: '18px', marginLeft: '12px' }}>
          <img 
            src="/logodark.png" 
            alt="BeBetter Logo" 
            className="logo-image"
            style={{ width: '200px', height: '32px' }}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {/* Be Better Plans dropdown */}
          {!membershipStatus && <PlanDropdownMenu />}
          {/* Show current plan if user has membership */}
          {membershipStatus && planType && (
            <div style={{ 
              marginRight: '20px', 
              padding: '8px 16px', 
              backgroundColor: '#e6f4ea', 
              borderRadius: '20px',
              fontWeight: 'bold',
              color: '#137333'
            }}>
              {planType === 'personal' ? 'Personal Plan' : 'Business Plan'} Active
            </div>
          )}
          <Button 
            type="text" 
            icon={<LogoutOutlined />}
            onClick={handleLogoutClick}
            className="logout-button"
          >
            Logout
          </Button>
        </div>
      </header>
      <main className="app-content">
        {children}
      </main>

      {/* Stripe Payment Modal */}
      <Modal
        title="Complete Your Purchase"
        open={showPaymentModal}
        onCancel={() => setShowPaymentModal(false)}
        footer={null}
        width={600}
      >
        {selectedPlan && (
          <StripePayment
            planType={selectedPlan}
            planPrice={selectedPlan === 'personal' ? 299 : 199}
            onSuccess={() => {
              setShowPaymentModal(false);
              // The success handling will be done in the dashboard component
              // when the user is redirected back
            }}
            onCancel={() => setShowPaymentModal(false)}
          />
        )}
      </Modal>
    </div>
  );
};

export default MainLayout;