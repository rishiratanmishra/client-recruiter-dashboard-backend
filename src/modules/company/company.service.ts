import { BaseService } from "@src/base";
import { CompanyModel, ICompany } from "./company.model";

export class CompanyService extends BaseService<ICompany> {
    constructor() {
        super(CompanyModel);
    }
}