import { Router } from 'express';
import { UserController } from './user.controller';
import { authenticate } from '@src/auth/auth.middleware';
import { authorizeRole } from '@src/auth/authorizeRole';
import { UserRole } from './userEnum';

const router = Router();
const userController = new UserController();

/**
 *  PUBLIC ROUTES (No Auth Required)
 */
    router.post('/register', userController.createUser);
    router.post('/login', userController.verifyLogin);
    router.post('/check-email', userController.checkEmailAvailability); 

/**
 *  AUTHENTICATED ROUTES (Any Logged-In User)
 */
router.post('/details',  userController.getUserById);
router.patch('/:_id/update-password', authenticate, userController.updatePassword);

/**
 *  AUTHORIZED USER ROUTES (USER, ADMIN, etc.)
 */
router.post('/list', userController.getAllUsers);
router.post('/search/query', authenticate, authorizeRole(UserRole.ADMIN), userController.searchUsers);
router.post('/stats/overview', authenticate, authorizeRole(UserRole.ADMIN), userController.getUserStats);

router.put('/:_id', authenticate, authorizeRole(UserRole.ADMIN), userController.updateUser);
router.delete('/:_id', authenticate, authorizeRole(UserRole.ADMIN), userController.deleteUser);
router.patch('/:_id/change-role', authenticate, authorizeRole(UserRole.ADMIN), userController.changeUserRole);

// Optional
// router.post('/bulk/deactivate', authenticate, authorizeRole(UserRole.ADMIN), userController.bulkDeactivateUsers);

export const UserRouter = router;
