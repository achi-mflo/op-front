export interface PersonalInfoValues {
  fullname: string
  name: string
  mobileno: string
  birthday: string
}

export const validatePersonalInfo = (values: PersonalInfoValues, today: string) => {
  const errors: Partial<Record<keyof PersonalInfoValues, string>> = {}

  if (!values.name.trim()) errors.name = 'กรอกชื่อเรียก'
  if (values.mobileno.trim() && !/^0\d{8,9}$/.test(values.mobileno.replace(/[\s-]/g, '')))
    errors.mobileno = 'กรอกเบอร์โทร 9–10 หลัก ขึ้นต้นด้วย 0'
  if (values.birthday && (values.birthday > today || values.birthday < '1900-01-01'))
    errors.birthday = 'วันเกิดไม่ถูกต้อง'

  return errors
}

export interface PasswordValues {
  current: string
  next: string
  confirm: string
}

/** The API accepts 6 characters, which is short for accounts that can export customers. */
export const MIN_PASSWORD_LENGTH = 8

export const validatePassword = (values: PasswordValues) => {
  const errors: Partial<Record<keyof PasswordValues, string>> = {}

  if (!values.current) errors.current = 'กรอกรหัสผ่านปัจจุบัน'

  if (values.next.length < MIN_PASSWORD_LENGTH)
    errors.next = `รหัสผ่านใหม่ต้องมีอย่างน้อย ${MIN_PASSWORD_LENGTH} ตัวอักษร`
  else if (values.next === values.current) errors.next = 'รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านปัจจุบัน'

  if (!values.confirm) errors.confirm = 'กรอกรหัสผ่านใหม่อีกครั้ง'
  else if (values.confirm !== values.next) errors.confirm = 'รหัสผ่านใหม่สองช่องไม่ตรงกัน'

  return errors
}
