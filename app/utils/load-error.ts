import { ApiError } from '@/services'

export interface LoadErrorInfo {
  title: string
  description: string
  canRetry: boolean
}

/** Thai text for a page that could not be loaded. */
export function describeLoadError(cause: unknown, subject: string, menu: string): LoadErrorInfo {
  const status = cause instanceof ApiError ? cause.status : undefined
  if (status === 403) {
    return {
      title: `ไม่มีสิทธิ์ดู${subject}`,
      description: `ติดต่อผู้ดูแลระบบเพื่อขอสิทธิ์เมนู${menu}`,
      canRetry: false,
    }
  }
  if (status === 409) {
    return {
      title: 'บัญชีนี้ยังไม่ได้ผูกกับองค์กร',
      description: 'ติดต่อผู้ดูแลระบบเพื่อเลือกองค์กร',
      canRetry: false,
    }
  }
  return {
    title: `โหลด${subject}ไม่สำเร็จ`,
    description:
      status === 0
        ? 'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่'
        : 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์ ลองใหม่อีกครั้ง',
    canRetry: true,
  }
}
