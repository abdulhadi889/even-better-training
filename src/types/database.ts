export type RoleName =
  | "super_admin"
  | "admin"
  | "instructor"
  | "student"
  | "corporate_admin"
  | "corporate_employee"
  | "support_agent";

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  phone: string | null;
  is_suspended: boolean;
  created_at: string;
  updated_at: string;
};

export type Role = {
  id: string;
  name: RoleName;
  description: string | null;
  created_at: string;
};

export type UserRole = {
  id: string;
  user_id: string;
  role_id: string;
  created_at: string;
};
