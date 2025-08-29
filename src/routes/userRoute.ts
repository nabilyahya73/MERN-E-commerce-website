import express from "express";
import { login, register } from "../services/userService";
const router = express.Router()
router.post("/register",async(req,res)=>{
    try{
    const {fullName,email,password} = req.body;
    const { data, status } = await register({fullName,email,password})
    return res.status(status).json(data)
    }
    catch (err: any) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
})
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const { data, status } = await login({ email, password });
    return res.status(status).json({ data });
  } catch (err: any) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
});
export default router;