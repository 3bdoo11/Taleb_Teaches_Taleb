export interface DateOption {
  date: string;
  day: string;
  dayNum: string;
}

export function getAvailableDates(): DateOption[] {
  const dates = [];
  const today = new Date();
  
  for (let i = 1; i <= 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    dates.push({
      date: date.toISOString().split('T')[0],
      day: date.toLocaleDateString('en', { weekday: 'short' }),
      dayNum: date.getDate().toString()
    });
  }
  return dates;
}

export function getTomorrowDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

export const timeSlots = [
  '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '19:00', '20:00'
];