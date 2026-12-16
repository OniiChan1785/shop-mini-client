import type { ReactNode } from "react";

type Props = {
  icon: string;
  title: string;
  text?: string;
  children?: ReactNode; // nút hành động, ví dụ "Khám phá sách"
};

// Màn hình trống thân thiện: icon lớn, tiêu đề, gợi ý và nút đi tiếp
export default function EmptyState({ icon, title, text, children }: Props) {
  return (
    <div className="empty-state">
      <div className="empty-icon" aria-hidden="true">
        {icon}
      </div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {children}
    </div>
  );
}
