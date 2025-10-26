import { BaseService } from "@src/base";
import { IJobs, JobModel } from "./jobs.model";

export class JobsService extends BaseService<IJobs> {
    constructor() {
        super(JobModel);
    }
}