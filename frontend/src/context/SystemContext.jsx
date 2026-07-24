import React, { createContext, useContext, useState, useEffect } from 'react';
import { configAPI, serviceAPI, contentAPI } from '../services/api';

const SystemContext = createContext();

export const SystemProvider = ({ children }) => {
  const [config, setConfig] = useState({
    businessName: 'AURA Luxe Salon & Spa',
    businessType: 'Salon',
    tagline: 'Where Timeless Elegance Meets Modern Luxury Craftsmanship',
    heroHeadline: 'Haute Couture Beauty & Bespoke Wellness',
    heroSubheadline: 'Experience Dior-level aesthetic perfection, 3D interactive visual ambiance, and bespoke artisan transformations.',
    accentColor: '#D4AF37',
    phone: '+1 (800) 998-AURA',
    email: 'concierge@auraluxe.com',
    address: '740 Park Avenue, Penthouse B, Manhattan, NY',
    currencySymbol: '$'
  });

  const [theme, setTheme] = useState('dark');
  const [services, setServices] = useState([]);
  const [experts, setExperts] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [memberships, setMemberships] = useState([]);
  const [loading, setLoading] = useState(true);

  // Booking Modal Global State
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedBookingService, setSelectedBookingService] = useState(null);

  const fetchSystemData = async () => {
    try {
      setLoading(true);
      const [cfgRes, srvRes, expRes, galRes, blgRes, tstRes, faqRes, memRes] = await Promise.allSettled([
        configAPI.get(),
        serviceAPI.getAll(),
        contentAPI.getExperts(),
        contentAPI.getGallery(),
        contentAPI.getBlogs(),
        contentAPI.getTestimonials(),
        contentAPI.getFaqs(),
        contentAPI.getMemberships()
      ]);

      if (cfgRes.status === 'fulfilled' && cfgRes.value.data?.success) {
        setConfig(cfgRes.value.data.data);
      }
      if (srvRes.status === 'fulfilled' && srvRes.value.data?.success) {
        setServices(srvRes.value.data.data);
      }
      if (expRes.status === 'fulfilled' && expRes.value.data?.success) {
        setExperts(expRes.value.data.data);
      }
      if (galRes.status === 'fulfilled' && galRes.value.data?.success) {
        setGallery(galRes.value.data.data);
      }
      if (blgRes.status === 'fulfilled' && blgRes.value.data?.success) {
        setBlogs(blgRes.value.data.data);
      }
      if (tstRes.status === 'fulfilled' && tstRes.value.data?.success) {
        setTestimonials(tstRes.value.data.data);
      }
      if (faqRes.status === 'fulfilled' && faqRes.value.data?.success) {
        setFaqs(faqRes.value.data.data);
      }
      if (memRes.status === 'fulfilled' && memRes.value.data?.success) {
        setMemberships(memRes.value.data.data);
      }
    } catch (err) {
      console.error('System Data Fetch Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSystemData();
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const updateClientConfig = async (newConfig) => {
    try {
      const res = await configAPI.update(newConfig);
      if (res.data?.success) {
        setConfig(res.data.data);
        await fetchSystemData();
        return true;
      }
    } catch (e) {
      setConfig(prev => ({ ...prev, ...newConfig }));
    }
    return false;
  };

  const openBookingModal = (service = null) => {
    setSelectedBookingService(service);
    setIsBookingOpen(true);
  };

  const closeBookingModal = () => {
    setIsBookingOpen(false);
    setSelectedBookingService(null);
  };

  return (
    <SystemContext.Provider value={{
      config,
      theme,
      toggleTheme,
      services,
      setServices,
      experts,
      gallery,
      blogs,
      testimonials,
      faqs,
      memberships,
      loading,
      updateClientConfig,
      fetchSystemData,
      isBookingOpen,
      openBookingModal,
      closeBookingModal,
      selectedBookingService
    }}>
      {children}
    </SystemContext.Provider>
  );
};

export const useSystem = () => useContext(SystemContext);
