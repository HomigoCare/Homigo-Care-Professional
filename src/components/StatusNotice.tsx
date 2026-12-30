import { AlertCircle, CheckCircle2, Info, ShieldAlert, WifiOff } from 'lucide-react';
import type { ReactNode } from 'react';

export type NoticeTone = 'info' | 'warning' | 'error' | 'success' | 'offline';

interface StatusNoticeProps {
  tone: NoticeTone;
  title?: string;
  children: ReactNode;
  className?: string;
  role?: 'status' | 'alert';
}

const TONE_STYLES: Record<NoticeTone, { box: string; iconColor: string }> = {
  info: {
    box: 'border-[#B9DFE2] bg-[#E6F5F6]/70 text-[#0A3F4A] dark:border-[#1E4B54] dark:bg-[#0F2C33] dark:text-[#DCF2F4]',
    iconColor: 'text-[#065664] dark:text-[#27B3BC]',
  },
  warning: {
    box: 'border-[#E6CFA0] bg-[#FFF8EB] text-[#5C3D0E] dark:border-[#5E471C] dark:bg-[#291F0D] dark:text-[#FBE5B8]',
    iconColor: 'text-[#B7791F] dark:text-[#FEB83C]',
  },
  error: {
    box: 'border-[#E8B7B7] bg-[#FDF1F1] text-[#6E1717] dark:border-[#632929] dark:bg-[#2A1313] dark:text-[#FAD1D1]',
    iconColor: 'text-[#C62828] dark:text-[#F28B82]',
  },
  success: {
    box: 'border-[#B3DFC5] bg-[#EFFAF3] text-[#144B2A] dark:border-[#225438] dark:bg-[#0F281A] dark:text-[#C8F0D8]',
    iconColor: 'text-[#2E9E5B] dark:text-[#5FD08E]',
  },
  offline: {
    box: 'border-[#C8D3D8] bg-[#F1F5F6] text-[#1F2D33] dark:border-[#2A4249] dark:bg-[#13262C] dark:text-[#DCE8EB]',
    iconColor: 'text-[#5B6B73] dark:text-[#A6C0C5]',
  },
};

export function StatusNotice({ tone, title, children, className = '', role }: StatusNoticeProps) {
  const style = TONE_STYLES[tone];
  const resolvedRole = role ?? (tone === 'error' ? 'alert' : 'status');

  const Icon =
    tone === 'success'
      ? CheckCircle2
      : tone === 'error'
        ? AlertCircle
        : tone === 'warning'
          ? ShieldAlert
          : tone === 'offline'
            ? WifiOff
            : Info;

  return (
    <div
      role={resolvedRole}
      className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm leading-relaxed ${style.box} ${className}`}
    >
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${style.iconColor}`} aria-hidden="true" />
      <div className="min-w-0 flex-1 space-y-1">
        {title ? <p className="font-semibold leading-snug">{title}</p> : null}
        <div className="leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
