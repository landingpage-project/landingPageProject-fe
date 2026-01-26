import { create } from "zustand";
import { devtools, persist, createJSONStorage } from "zustand/middleware";
import axios from "axios";
import { API_BASE_URL } from "../config/index";

// dữ liệu cho user
interface User {
  id?: string;
  username?: string;
  email?: string;
  role?: string;
  position?: string;
  profile?: {
    fullName?: string;
    phoneNumber?: string;
    zaloLink?: string;
    avatarUrl?: string;
    websiteUrl?: string;
  };
  [key: string]: any;
}

// định nghĩa state
interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
  isAuthenticated: boolean;
}

// định nghĩa auth action
interface AuthActions {
  setLogin: (accessToken: string, refreshToken: string, user: User) => void;
  setAccessToken: (token: string) => void; // Dùng khi refresh token
  logout: () => void;
  refreshSession: () => Promise<void>;
  updateUser: (user: User) => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
  devtools(
    persist(
      (set) => ({
        // Initial State
        accessToken: null,
        refreshToken: null,
        user: null,
        isAuthenticated: false,

        // Actions
        setLogin: (accessToken, refreshToken, user) =>
          set(
            {
              accessToken,
              refreshToken,
              user,
              isAuthenticated: true,
            },
            false,
            "auth/setLogin"
          ), // 'auth/setLogin' là tên action hiện trong Redux DevTools

        updateUser: (user) => set({ user }, false, "auth/updateUser"),

        setAccessToken: (accessToken) =>
          set({ accessToken }, false, "auth/setAccessToken"),

        refreshSession: async () => {
          try {
            const response = await axios.post(
              `${API_BASE_URL}/auth/refreshToken`,
              {},
              {
                withCredentials: true,
              }
            );
            if (response.data.success) {
              set(
                { accessToken: response.data.accessToken },
                false,
                "auth/refreshSession"
              );
            }
          } catch (error) {
            console.error("RefreshToken Failed", error);
            // If refresh fails, logout
            set(
              {
                accessToken: null,
                refreshToken: null,
                user: null,
                isAuthenticated: false,
              },
              false,
              "auth/logout"
            );
          }
        },

        logout: () =>
          set(
            {
              accessToken: null,
              refreshToken: null,
              user: null,
              isAuthenticated: false,
            },
            false,
            "auth/logout"
          ),
      }),
      {
        name: "auth-storage", // Tên key trong localStorage
        storage: createJSONStorage(() => localStorage), // Mặc định là localStorage

        // (Tuỳ chọn) partialize: Chỉ định những field nào muốn lưu xuống localStorage
        // Nếu bỏ dòng này, nó sẽ lưu toàn bộ state
        partialize: (state) => ({
          accessToken: state.accessToken,
          user: state.user,
          isAuthenticated: state.isAuthenticated,
        }),
      }
    )
  )
);
