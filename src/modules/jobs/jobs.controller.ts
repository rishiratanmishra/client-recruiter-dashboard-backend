import { BaseController } from '@src/base';
import { IJobs } from './jobs.model';
import { JobsService } from './jobs.service';


export class JobsController extends BaseController<IJobs> {
  constructor() {
    super(new JobsService());
  }
}
