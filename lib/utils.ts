const toDate = (value: Date | string) =>
  value instanceof Date ? value : new Date(value);

const toVietnamDate = (value: Date | string) => {
  const d = toDate(value);
  return new Date(
    d.getTime() + d.getTimezoneOffset() * 60000 + 7 * 60 * 60000
  );
};

/** Giá trị cho input `datetime-local` theo giờ Việt Nam. */
export const toDateTimeLocalVN = (value: Date | string) => {
  const vn = toVietnamDate(value);
  const year = vn.getFullYear();
  const month = String(vn.getMonth() + 1).padStart(2, "0");
  const day = String(vn.getDate()).padStart(2, "0");
  const hours = String(vn.getHours()).padStart(2, "0");
  const minutes = String(vn.getMinutes()).padStart(2, "0");
  return `${year}-${month}-${day}T${hours}:${minutes}`;
};

/** Parse `datetime-local` (giờ VN) thành Date UTC lưu DB. */
export const fromDateTimeLocalVN = (value: string) => {
  const [datePart, timePart] = value.split("T");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hours, minutes] = timePart.split(":").map(Number);
  return new Date(Date.UTC(year, month - 1, day, hours - 7, minutes, 0, 0));
};

export const formatDate = (dateStr: Date | string) => {
  const date = toVietnamDate(dateStr);
  // Extract date components
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-based
  const year = date.getFullYear();

  // Extract time components
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  // Format as DD/MM/YYYY hh:mm
  return `${day}/${month}/${year} ${hours}:${minutes}`;
};

export const formatDateNotHour = (dateStr: Date | string) => {
  const date = toVietnamDate(dateStr);
  // Extract date components
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-based
  const year = date.getFullYear();

  // Format as DD/MM/YYYY hh:mm
  return `${day}/${month}/${year}`;
};

export const formatWeekdayVi = (dateStr: Date | string) => {
  const date = toVietnamDate(dateStr);
  return date.toLocaleDateString("vi-VN", { weekday: "long" });
};