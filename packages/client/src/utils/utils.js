import { format } from 'date-fns';
export function getDateFromString(dateString) {
  return format(new Date(dateString), "yyyy-MM-dd");
}
