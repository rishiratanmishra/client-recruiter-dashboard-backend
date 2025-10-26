import {
  prop,
  getModelForClass,
  modelOptions,
  Ref,
} from '@typegoose/typegoose';
import {  BaseModel, NameModel } from '@src/base';
import { CompanyModel } from '../company/company.model';
import { JobStatus, JobType } from './jobEnum';
import { DBCollectionNames } from '@src/config/collectionName';

@modelOptions({
  schemaOptions: {
    timestamps: true,
    collection: DBCollectionNames.JOBS,
  },
})
export class IJobs extends BaseModel {
  /** Basic Info **/
  @prop({ type: String, required: true, trim: true })
  jobTitle!: string;

  @prop({ type: String, required: true })
  jobDescription!: string;

  /** Job Details **/
  @prop({ type: String })
  jobLocation?: string;

  @prop({ ref: () => CompanyModel })
  companyId?: Ref<typeof CompanyModel>;

  @prop({
    type: String,
    enum: JobType,
    default: JobType.FULL_TIME,
  })
  jobType?: string;

  @prop({
    type: String,
    enum: JobStatus,
    default: JobStatus.ACTIVE,
  })
  jobStatus?: string;

  @prop({ type: String })
  salaryRange?: string;

  @prop({ type: () => NameModel, _id: false })
  postedBy?: NameModel;
}

export const JobModel = getModelForClass(IJobs);
