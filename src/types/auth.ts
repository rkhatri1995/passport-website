export interface UserSession {
  name: string;
  phone: string;
  email?: string;
  city?: string;
  refId: string;
  status: string;
  isProfileComplete?: boolean;
}
