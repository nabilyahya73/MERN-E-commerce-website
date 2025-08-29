"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const cors_1 = __importDefault(require("cors")); // 👈 import cors
const port = 5001;
const app = (0, express_1.default)();
//Midellware
app.use(express_1.default.json());
app.use((0, cors_1.default)({
    origin: "http://localhost:3000" // only allow requests from your React app
}));
mongoose_1.default
    .connect("mongodb://localhost:27017/projects")
    .then(() => {
    console.log("✅ Database connection succeed");
})
    .catch((err) => {
    console.error("❌ Database connection failed:", err);
});
app.get("/", (req, res) => {
    res.send("nabil");
});
app.listen(port, () => {
    console.log(`🚀 Server is listening on port ${port}`);
});
//# sourceMappingURL=server.js.map