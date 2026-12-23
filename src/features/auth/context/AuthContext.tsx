import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { authApi } from "../api/authApi";
import { configureAuthInterceptor } from "../../../lib/api/authInterceptor";

import type {
  AuthResponse,
  UserResponse,
} from "../types/auth.types";

interface AuthContextType {
  user: UserResponse | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (response: AuthResponse) => void;
  updateUser: (user: UserResponse) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export const AuthProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const accessTokenRef = useRef<string | null>(null);

  const updateAccessToken = (token: string | null) => {
    accessTokenRef.current = token;
    setAccessToken(token);
  };

  useEffect(() => {
    configureAuthInterceptor(
      () => accessTokenRef.current,
      async () => {
        const response = await authApi.refresh();

        updateAccessToken(response.accessToken);
        setUser(response.user);

        return response.accessToken;
      }
    );
  }, []);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const response = await authApi.refresh();

        updateAccessToken(response.accessToken);
        setUser(response.user);
      } catch {
        updateAccessToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = (response: AuthResponse) => {
    updateAccessToken(response.accessToken);
    setUser(response.user);
  };

  const updateUser = (updatedUser: UserResponse) => {
    setUser(updatedUser);
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      updateAccessToken(null);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated: Boolean(accessToken && user),
        isLoading,
        login,
        updateUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};
