// src/services/goaffpro.js

const PROXY_URL = "https://demo.velvosoft.com/api/goaffpro_proxy.php";

class GoAffProService {
  async getAffiliateDetails() {
    try {
      const res = await fetch(`${PROXY_URL}?action=affiliate`);
      if (!res.ok) return null;
      const data = await res.json();
      return data.affiliates?.[0] || null;
    } catch (e) {
      console.error("GoAffPro Proxy Error (Affiliate):", e);
      return null;
    }
  }

  async getSalesTransactions() {
    try {
      const res = await fetch(`${PROXY_URL}?action=sales`);
      if (!res.ok) return [];
      const data = await res.json();
      return data.orders || [];
    } catch (e) {
      console.error("GoAffPro Proxy Error (Sales):", e);
      return [];
    }
  }

  async getReferrals() {
    try {
      const res = await fetch(`${PROXY_URL}?action=referrals`);
      if (!res.ok) return [];
      const data = await res.json();
      return data.referrals || [];
    } catch (e) {
      console.error("GoAffPro Proxy Error (Referrals):", e);
      return [];
    }
  }
}

export const goaffproService = new GoAffProService();