const express = require('express');
const postController = require('../controllers/postController');


const router = express.Router();
router.get('/getAll', postController.getAll)
router.get('/', postController.index);
router.get('/create', postController.showCreateForm);
router.post('/create', postController.create);
router.get('/edit/:id', postController.showEditForm);
router.post('/update/:id', postController.update);
router.post('/delete/:id', postController.delete);

module.exports = router;