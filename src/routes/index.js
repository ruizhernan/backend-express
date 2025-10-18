const { Router } = require('express');
const userRoutes = require('./user.routes');

const router = Router();

// Prefijo para todas las rutas de la API
router.use('/api', userRoutes);

// Aquí se pueden añadir más rutas de otras entidades
// router.use('/api', productRoutes);
// router.use('/api', orderRoutes);

module.exports = router;
