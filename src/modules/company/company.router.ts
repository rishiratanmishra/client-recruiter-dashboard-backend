import { Router } from 'express';
import { authenticate } from '@src/auth/auth.middleware';
import { authorizeRole } from '@src/auth/authorizeRole';
import { CompanyController } from './company.controller';

const router = Router();
const companyController = new CompanyController();

router.post('/', companyController.handleCreate);


router.post('/details', companyController.handleGetById);

export const CompanyRouter = router;
