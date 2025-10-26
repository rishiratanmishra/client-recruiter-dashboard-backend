import { BaseService } from "@src/base";
import { IRecruiter, RecruiterModel } from "./recruiters.model";

export class RecruiterService extends BaseService<IRecruiter> {
    constructor() {
        super(RecruiterModel);
    }
}