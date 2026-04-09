import {
 createContext,
 ReactNode,
 useContext,
 useEffect,
 useState,
} from "react";
import { useAuthStore } from "../stores/authStore";

interface AuthContextType {
 isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
 children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
 const { token } = useAuthStore();

 const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
  return !!token;
 });

 useEffect(() => {
  if (token) {
   setIsAuthenticated(true);
  }
 }, []);

 return (
  <AuthContext.Provider value={{ isAuthenticated }}>
   {children}
  </AuthContext.Provider>
 );
};

export const useAuth = (): AuthContextType => {
 const context = useContext(AuthContext);

 if (!context) {
  throw new Error("useAuth must be used within an AuthProvider");
 }
 return context;
};
