// Trạng thái đơn hàng bằng tiếng Việt (giá trị ENUM trong schema.sql)
export const STATUS_LABELS: Record<string, string> = {
  pending: "Chờ xác nhận",
  confirmed: "Đã xác nhận",
  shipping: "Đang giao",
  done: "Đã giao",
  cancelled: "Đã hủy",
};
