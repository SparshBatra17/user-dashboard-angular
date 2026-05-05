export interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Viewer';
}

export type RoleCount = {
  [key in User['role']]: number;
};
