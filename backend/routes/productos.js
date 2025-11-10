import { Router } from "express";
const router = Router();

const productos = [
    { id: 1, name: "Cuaderno UDI", price: 20 },
    { id: 2, name: "Sticker Pack", price: 10 }
];

router.get("/", (req, res) => {
    res.json(productos);
});

export default router;