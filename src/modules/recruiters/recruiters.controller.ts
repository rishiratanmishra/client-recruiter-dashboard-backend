import { BaseController } from '@src/base';
import { IRecruiter } from './recruiters.model';
import { RecruiterService } from './recruiter.service';

export class RecruiterController extends BaseController<IRecruiter> {
  constructor() {
    super(new RecruiterService());
  }
}
