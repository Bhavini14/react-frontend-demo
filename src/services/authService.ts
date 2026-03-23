import { LoginModal } from "../Modal/LoginModal";
import  api  from "../services/api.ts";

export const login = (data: LoginModal) => {
    return api.post("/Authentication/login",data)
}
