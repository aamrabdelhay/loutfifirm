/** Displays a phone number without an inline validation warning. */
export function PhoneValue({ value, mobile: _mobile, className = "" }: { value: string; mobile: boolean; className?: string }) {
  return <span className={className} dir="ltr">{value}</span>;
}
