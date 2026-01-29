import { createContext, useState, type ReactNode } from "react";
import type { User } from "../types/User";

type UsersContextType = {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const UsersContext = createContext<UsersContextType | null>(null);

type UsersProviderProps = {
  children: ReactNode;
};

export const UsersProvider = ({ children }: UsersProviderProps) => {
  const [users, setUsers] = useState<User[]>([]);

  return (
    <UsersContext.Provider value={{ users, setUsers }}>
      {children}
    </UsersContext.Provider>
  );
};
