import { api } from "../lib/axios";
import { useAuthStore } from "../stores/authStore";

export default async function authenticate(email: string, password: string) {
 try {
  if (email && password) {
   const response = await api.post("/login", { email, password });

   const { user, token } = response.data;

   if (token && user) {
    localStorage.setItem("token", token);

    useAuthStore.getState().setUser(user, token);
    return { userId: user.id };
   }
  }
 } catch (error) {
  return error;
 }
}
