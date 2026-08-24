import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  INITIAL_TURF_INFO, 
  DEFAULT_TIME_SLOTS, 
  INITIAL_BOOKINGS, 
  INITIAL_BLOCKED_SLOTS, 
  ADD_ONS_LIST,
  getTodayDateString 
} from '../data/seedData';

const TurfContext = createContext();

export const TurfProvider = ({ children }) => {
  // Turf Info & Pricing
  const [turfInfo, setTurfInfo] = useState(() => {
    const saved = localStorage.getItem('turf_info');
    if (saved) {
      const parsed = JSON.parse(saved);
      return { 
        ...INITIAL_TURF_INFO, 
        ...parsed, 
        location: "Motun Bazar, Mymensingh, Bangladesh",
        email: "mdshahriarhossain08@gmail.com",
        phone: "01620811108", 
        altPhone: "01620811108", 
        whatsapp: "01620811108" 
      };
    }
    return INITIAL_TURF_INFO;
  });

  const [timeSlots] = useState(DEFAULT_TIME_SLOTS);
  const [addOns] = useState(ADD_ONS_LIST);

  // Bookings Store
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('turf_bookings');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  // Blocked Slots (Maintenance / Events)
  const [blockedSlots, setBlockedSlots] = useState(() => {
    const saved = localStorage.getItem('turf_blocked_slots');
    return saved ? JSON.parse(saved) : INITIAL_BLOCKED_SLOTS;
  });

  // Active User Authentication
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('turf_current_user');
    return saved ? JSON.parse(saved) : {
      id: "usr_default_player",
      name: "Sakib Al Hasan",
      teamName: "Mymensingh Pioneers",
      email: "player@turfmymensingh.com",
      phone: "+880 1715-998877",
      role: "user"
    };
  });

  const [currentRole, setCurrentRole] = useState(() => currentUser?.role || 'user');

  // Center Pop Logo State on Login
  const [loginPopState, setLoginPopState] = useState({
    isOpen: false,
    userName: '',
    role: 'user'
  });

  const triggerLoginPop = (userName, role = 'user') => {
    setLoginPopState({
      isOpen: true,
      userName,
      role
    });
  };

  const closeLoginPop = () => {
    setLoginPopState((prev) => ({ ...prev, isOpen: false }));
  };
  const [selectedDate, setSelectedDate] = useState(getTodayDateString(0));
  const [selectedSlotIds, setSelectedSlotIds] = useState([]);

  // Modals & Notifications
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [activeTicketBooking, setActiveTicketBooking] = useState(null);
  const [notifications, setNotifications] = useState([]);

  // Persist State
  useEffect(() => {
    localStorage.setItem('turf_info', JSON.stringify(turfInfo));
  }, [turfInfo]);

  useEffect(() => {
    localStorage.setItem('turf_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('turf_blocked_slots', JSON.stringify(blockedSlots));
  }, [blockedSlots]);

  useEffect(() => {
    localStorage.setItem('turf_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  // Toast Dispatcher
  const notify = (message, type = 'info') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 5);
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 4000);
  };

  // Helper: Check if a date is Friday
  const isFriday = (dateStr) => {
    if (!dateStr) return false;
    const parts = dateStr.split('-');
    if (parts.length !== 3) return false;
    const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return dateObj.getDay() === 5; // 5 is Friday
  };

  // Dynamic Session Price calculation (2500 Tk regular, 3000 Tk Friday)
  const getSessionPriceForDate = (dateStr) => {
    return isFriday(dateStr) ? turfInfo.fridayPrice : turfInfo.regularPrice;
  };

  // Real-time Slot Availability Check
  const getSlotStatus = (dateStr, slotId) => {
    const blocked = blockedSlots.find((b) => b.date === dateStr && b.slotId === slotId);
    if (blocked) {
      return { isAvailable: false, status: 'Blocked', details: blocked, reason: blocked.reason };
    }

    const existingBooking = bookings.find(
      (b) => b.date === dateStr && b.slotId === slotId && b.bookingStatus !== 'Cancelled'
    );

    if (existingBooking) {
      return { 
        isAvailable: false, 
        status: 'Booked', 
        details: existingBooking,
        teamName: existingBooking.teamName,
        customerName: existingBooking.customerName,
        phone: existingBooking.phone
      };
    }

    return { isAvailable: true, status: 'Available' };
  };

  // Toggle slot selection
  const toggleSlotSelection = (slotId) => {
    const status = getSlotStatus(selectedDate, slotId);
    if (!status.isAvailable) {
      notify(`Slot is already ${status.status.toLowerCase()} for this date.`, 'warning');
      return;
    }

    setSelectedSlotIds((prev) => {
      if (prev.includes(slotId)) {
        return prev.filter((id) => id !== slotId);
      } else {
        return [...prev, slotId];
      }
    });
  };

  const clearSlotSelection = () => {
    setSelectedSlotIds([]);
  };

  // Create Booking
  const createBooking = ({
    date,
    slotIds,
    customerName,
    teamName,
    phone,
    email,
    paymentMethod = 'bKash',
    txId = '',
    selectedAddOns = [],
    notes = '',
    bookedByRole = currentRole
  }) => {
    // Conflict verification
    for (const slotId of slotIds) {
      const status = getSlotStatus(date, slotId);
      if (!status.isAvailable) {
        notify(`Slot is no longer available. Please select another slot.`, 'error');
        return { success: false, error: `Slot unavailable` };
      }
    }

    const pricePerSession = getSessionPriceForDate(date);
    const addOnsTotal = selectedAddOns.reduce((sum, item) => sum + item.price, 0);
    const newBookingsCreated = [];

    slotIds.forEach((slotId, index) => {
      const slotInfo = timeSlots.find((s) => s.id === slotId);
      const randomCode = Math.floor(1000 + Math.random() * 9000);
      const bookingId = `TM-${date.replace(/-/g, '')}-${randomCode}-${index + 1}`;
      
      const newBooking = {
        id: bookingId,
        bookingCode: `TM-${randomCode}`,
        date: date,
        slotId: slotId,
        slotLabel: slotInfo ? slotInfo.label : slotId,
        customerName: customerName.trim(),
        teamName: teamName ? teamName.trim() : `${customerName.trim()}'s Team`,
        phone: phone.trim(),
        email: email ? email.trim() : currentUser?.email || 'player@turfmymensingh.com',
        pricePerSession: pricePerSession,
        addOns: index === 0 ? selectedAddOns : [],
        totalAmount: pricePerSession + (index === 0 ? addOnsTotal : 0),
        paymentMethod: paymentMethod,
        paymentStatus: paymentMethod === 'Cash' && bookedByRole !== 'admin' ? 'Pending At Counter' : 'Paid',
        bookingStatus: 'Confirmed',
        txId: txId || (paymentMethod === 'Cash' ? 'COUNTER-CASH' : `TX${Math.random().toString(36).substring(2, 8).toUpperCase()}`),
        createdAt: new Date().toISOString(),
        bookedByRole: bookedByRole,
        notes: notes.trim()
      };

      newBookingsCreated.push(newBooking);
    });

    setBookings((prev) => [...newBookingsCreated, ...prev]);
    clearSlotSelection();

    if (newBookingsCreated.length > 0) {
      setActiveTicketBooking(newBookingsCreated[0]);
    }

    notify(`Booking confirmed for ${newBookingsCreated.length} session(s)!`, 'success');
    return { success: true, bookings: newBookingsCreated };
  };

  // Admin Actions
  const updateBookingStatus = (bookingId, newBookingStatus, newPaymentStatus) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          return {
            ...b,
            bookingStatus: newBookingStatus || b.bookingStatus,
            paymentStatus: newPaymentStatus || b.paymentStatus
          };
        }
        return b;
      })
    );
    notify('Booking updated.', 'info');
  };

  const cancelBooking = (bookingId, reason = 'Cancelled') => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          return {
            ...b,
            bookingStatus: 'Cancelled',
            notes: `${b.notes ? b.notes + ' | ' : ''}Cancelled: ${reason}`
          };
        }
        return b;
      })
    );
    notify('Booking cancelled. Slot is now free.', 'info');
  };

  const deleteBooking = (bookingId) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    notify('Booking removed.', 'info');
  };

  const blockSlot = (date, slotId, reason = 'Maintenance') => {
    const existing = blockedSlots.find((b) => b.date === date && b.slotId === slotId);
    if (existing) {
      notify('This slot is already blocked.', 'warning');
      return;
    }
    setBlockedSlots((prev) => [...prev, { date, slotId, reason }]);
    notify(`Slot blocked for ${date}.`, 'info');
  };

  const unblockSlot = (date, slotId) => {
    setBlockedSlots((prev) => prev.filter((b) => !(b.date === date && b.slotId === slotId)));
    notify(`Slot unblocked for ${date}.`, 'success');
  };

  const updatePricing = (newRegularPrice, newFridayPrice) => {
    setTurfInfo((prev) => ({
      ...prev,
      regularPrice: Number(newRegularPrice),
      fridayPrice: Number(newFridayPrice)
    }));
    notify(`Pricing updated: Regular = ${newRegularPrice} Tk, Friday = ${newFridayPrice} Tk`, 'success');
  };

  const updateTurfInfo = (newInfo) => {
    setTurfInfo((prev) => ({ ...prev, ...newInfo }));
    notify('Turf details updated.', 'success');
  };

  // Auth Handlers
  const loginAsUser = (userData) => {
    const userObj = {
      id: userData.id || `usr_${Date.now()}`,
      name: userData.name || "Player",
      teamName: userData.teamName || "Mymensingh XI",
      email: userData.email || "player@gmail.com",
      phone: userData.phone || "+880 1700-000000",
      role: "user"
    };
    setCurrentUser(userObj);
    setCurrentRole('user');
    notify(`Signed in as ${userObj.name}`, 'success');
    triggerLoginPop(userObj.name, 'user');
  };

  const loginAsAdmin = (adminData) => {
    const adminObj = {
      id: "admin_super",
      name: adminData.name || "Turf Manager",
      email: adminData.email || "admin@turfmymensingh.com",
      phone: "01620811108",
      role: "admin"
    };
    setCurrentUser(adminObj);
    setCurrentRole('admin');
    notify("Admin access enabled", 'success');
    triggerLoginPop(adminObj.name, 'admin');
  };

  const switchRole = (newRole) => {
    setCurrentRole(newRole);
    if (currentUser) {
      setCurrentUser((prev) => ({ ...prev, role: newRole }));
      triggerLoginPop(currentUser.name, newRole);
    } else {
      triggerLoginPop(newRole === 'admin' ? 'Turf Manager' : 'Player', newRole);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentRole('user');
    notify('Signed out', 'info');
  };

  return (
    <TurfContext.Provider
      value={{
        turfInfo,
        timeSlots,
        addOns,
        bookings,
        blockedSlots,
        currentUser,
        currentRole,
        loginPopState,
        triggerLoginPop,
        closeLoginPop,
        selectedDate,
        selectedSlotIds,
        isBookingModalOpen,
        isAuthModalOpen,
        activeTicketBooking,
        notifications,
        setSelectedDate,
        toggleSlotSelection,
        clearSlotSelection,
        createBooking,
        updateBookingStatus,
        cancelBooking,
        deleteBooking,
        blockSlot,
        unblockSlot,
        updatePricing,
        updateTurfInfo,
        loginAsUser,
        loginAsAdmin,
        switchRole,
        logout,
        setIsBookingModalOpen,
        setIsAuthModalOpen,
        setActiveTicketBooking,
        isFriday,
        getSessionPriceForDate,
        getSlotStatus,
        notify
      }}
    >
      {children}
    </TurfContext.Provider>
  );
};

export const useTurf = () => {
  const context = useContext(TurfContext);
  if (!context) {
    throw new Error('useTurf must be used within a TurfProvider');
  }
  return context;
};
