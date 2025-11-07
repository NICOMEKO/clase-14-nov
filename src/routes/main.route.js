import express from 'express';
import { consulta } from '../controllers/main.controller.js';
 
const router = express.Router();

/* ESTE ARCHIVO RESUELVE LAS RUTAS DESDE LAS PETICIONES 
QUE VIENEN DESDE EL NAVEGADOR O FRONTEND */
/* Aquí defino a qué función del controlador envío cada petición */
router.get("/consulta", consulta);

export default router; 