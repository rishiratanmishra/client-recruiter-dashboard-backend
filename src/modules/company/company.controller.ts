import { BaseController } from '@src/base';
import { ICompany } from './company.model';
import { CompanyService } from './company.service';


export class CompanyController extends BaseController<ICompany> {
  constructor() {
    super(new CompanyService());
  }
}
