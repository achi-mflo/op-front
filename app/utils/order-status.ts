import type { OrderStatus } from '@/services'

type StatusColor = 'gray' | 'warning' | 'info' | 'success' | 'error'

/** Badge color of each order status. The Thai label comes from the API. */
const colors: Record<OrderStatus, StatusColor> = {
  DR: 'gray',
  CF: 'warning',
  P1: 'warning',
  WS: 'warning',
  ST: 'info',
  DV: 'info',
  RECEIVED: 'success',
  ACC: 'error',
  RT: 'error',
  VO: 'error',
  VO_RETURN: 'error',
}

export const orderStatusColor = (status: OrderStatus): StatusColor => colors[status] ?? 'gray'

const paymentMethods: Record<string, string> = {
  cod: 'เก็บเงินปลายทาง',
  transfer: 'โอนเงิน',
}

export const paymentMethodLabel = (method: string | null) =>
  method ? (paymentMethods[method] ?? method) : '–'
