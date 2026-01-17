export interface Members {
  full_name: string;
  email: string;
  password?: string;
  confirmPassword?: string;
  phone_number: string;
  address: string;
  key: string;
  id: string; // Added: for API response mapping
  status: boolean;
  role: number | string | { id: number; name: string };
}
