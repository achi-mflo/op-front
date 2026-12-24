import type { Component } from 'vue'
import { BellRingIcon, CrownIcon, HeartIcon, UserRoundPlusIcon, UserRoundXIcon } from '@lucide/vue'
import type { CustomerGroup } from '@/services'

/** The criteria are defined in op2026, CustomerInsightService. */
export const customerGroups: Record<
  CustomerGroup,
  {
    label: string
    color: 'primary' | 'info' | 'success' | 'warning' | 'gray'
    icon: Component
    hint: string
  }
> = {
  vip: {
    label: 'VIP',
    color: 'primary',
    icon: CrownIcon,
    hint: 'ยอดซื้อสูงสุด 5% ในช่วงที่เลือก เหมาะกับสิทธิพิเศษหรือให้เห็นสินค้าใหม่ก่อน',
  },
  loyal: {
    label: 'ขาประจำ',
    color: 'info',
    icon: HeartIcon,
    hint: 'ซื้อ 3 ครั้งขึ้นไปในช่วงที่เลือก เหมาะกับสะสมแต้มหรือชุดประหยัด',
  },
  new: {
    label: 'ลูกค้าใหม่',
    color: 'success',
    icon: UserRoundPlusIcon,
    hint: 'ซื้อครั้งแรกภายใน 30 วัน เหมาะกับส่วนลดสำหรับการซื้อครั้งที่สอง',
  },
  at_risk: {
    label: 'เสี่ยงหาย',
    color: 'warning',
    icon: BellRingIcon,
    hint: 'เคยซื้อซ้ำ แต่เงียบไปนานกว่ารอบซื้อปกติ เหมาะกับการโทรหรือส่งข้อความหา',
  },
  lapsed: {
    label: 'หายไปแล้ว',
    color: 'gray',
    icon: UserRoundXIcon,
    hint: 'ไม่ซื้อเกิน 180 วัน เหมาะกับโปรดึงกลับ',
  },
}
