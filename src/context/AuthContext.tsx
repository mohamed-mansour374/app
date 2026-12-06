import {
  createContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { jwtDecode } from "jwt-decode";

type UserData = { name: string; photo: string } | null;

type authContext = {
  userLogin: string | null;
  setUserLogin: Dispatch<SetStateAction<string | null>>;
  userId: string;
  userData: UserData;
  setUserData: Dispatch<SetStateAction<UserData>>;
};

export const AuthContext = createContext<authContext>({
  userLogin: null,
  setUserLogin: () => {},
  userId: "",
  userData: null,
  setUserData: () => {},
});

export default function AuthContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [userLogin, setUserLogin] = useState(() =>
    localStorage.getItem("userToken"),
  );
  const [userData, setUserData] = useState<UserData>(() =>
    JSON.parse(localStorage.getItem("userData") || "null"),
  );
  const [userId, setuserId] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (!token) return;

    const decoded = jwtDecode<{ user: { _id: string } | string }>(token);
    setuserId(
      typeof decoded.user === "string" ? decoded.user : decoded.user._id,
    );
  }, [userLogin]);

  return (
    <AuthContext.Provider
      value={{ userLogin, setUserLogin, userId, userData, setUserData }}
    >
      {children}
    </AuthContext.Provider>
  );
}
