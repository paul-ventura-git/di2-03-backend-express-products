const express = require("express");
const router = express.Router();

const productsController = require("../controllers/products.controller");

/**
 * @openapi
 * /products:
 *   get:
 *     summary: Obtener todos los productos
 *     description: Retorna el listado de productos.
 *     tags:
 *       - Products
 *     responses:
 *       200:
 *         description: Listado de productos obtenido correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   title:
 *                     type: string
 *                     example: Laptop Lenovo
 *                   description:
 *                     type: string
 *                     example: Chalina de invierno a cuadros tipo Harry Potter - Slytherin
 *                   category:
 *                     type: string
 *                     example: Ropa
 *                   price:
 *                     type: number
 *                     example: 500.00
 *                   discount:
 *                     type: float
 *                     example: 0.1
 *                   rating:
 *                     type: number
 *                     example: 5
 *                   stock:
 *                     type: number
 *                     example: 10
 *                   brand:
 *                     type: string
 *                     example: London
 *                   weight:
 *                     type: number
 *                     example: 300
 *       201:
 *         description: Producto registrado correctamente.
 *       400:
 *         description: Datos inválidos.
 */
router.get('/', productsController.getProducts);
router.get("/:id", productsController.getProduct);
router.post("/", productsController.createProduct);
router.put("/:id", productsController.updateProduct);
router.delete("/:id", productsController.deleteProduct);

module.exports = router;