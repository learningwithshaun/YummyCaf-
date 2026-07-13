import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext.jsx';

const OrdersContext = createContext(null);

const getStorageKey = (userId) => `yummycafe-orders-${userId}`;

export const OrdersProvider = ({ children }) => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user?.id) {
      setOrders([]);
      return;
    }

    try {
      setOrders(JSON.parse(localStorage.getItem(getStorageKey(user.id))) || []);
    } catch {
      setOrders([]);
    }
  }, [user?.id]);

  const createOrder = useCallback((orderDetails) => {
    const order = {
      ...orderDetails,
      id: `YC-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: 'preparing',
      estimatedTime: '15 mins',
    };

    setOrders((currentOrders) => {
      const updatedOrders = [order, ...currentOrders];
      if (user?.id) {
        localStorage.setItem(getStorageKey(user.id), JSON.stringify(updatedOrders));
      }
      return updatedOrders;
    });
    return order;
  }, [user?.id]);

  const getOrder = useCallback((orderId) => orders.find((order) => order.id === orderId), [orders]);

  return <OrdersContext.Provider value={{ orders, createOrder, getOrder }}>{children}</OrdersContext.Provider>;
};

export const useOrders = () => {
  const context = useContext(OrdersContext);
  if (!context) throw new Error('useOrders must be used within an OrdersProvider');
  return context;
};
