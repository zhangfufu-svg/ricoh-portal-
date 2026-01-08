import React from 'react';

interface Order {
  id: string;
  date: string;
  status: 'Pending' | 'Paid' | 'Shipped' | 'Completed';
  amount: number;
  items: string[];
  invoiceStatus: 'Unissued' | 'Issued';
  contractStatus: 'Unsigned' | 'Signed';
}

export const ORDERS: Order[] = [
  { id: 'ORD-2024-001', date: '2024-11-20', status: 'Completed', amount: 15800, items: ['IM C2000', '黑色墨粉'], invoiceStatus: 'Issued', contractStatus: 'Signed' },
  { id: 'ORD-2024-002', date: '2024-12-01', status: 'Shipped', amount: 450, items: ['彩色墨粉套装'], invoiceStatus: 'Unissued', contractStatus: 'Signed' },
  { id: 'ORD-2024-003', date: '2024-12-05', status: 'Pending', amount: 12000, items: ['IM C3000'], invoiceStatus: 'Unissued', contractStatus: 'Unsigned' },
];
