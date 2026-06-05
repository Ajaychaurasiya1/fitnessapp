import { useAuthContext } from "./useAuthContext";

export const useLogout = () => {
  const { dispatch } = useAuthContext();

  const logout = () => {
    //remove data from local storage
    localStorage.removeItem("user");

    //update content
    dispatch({ type: "LOGOUT" });
  };

  return { logout };
};
