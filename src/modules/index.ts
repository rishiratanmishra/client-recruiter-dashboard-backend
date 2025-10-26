import { Application } from "express";
import { UserRouter } from "./user/user.router";
import { CompanyRouter } from "./company/company.router";


export default function initializeModules(app: Application): void {
  app.use('/api/users', UserRouter);
  app.use('/api/companies', CompanyRouter);
}
