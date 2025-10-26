import { prop, getModelForClass, modelOptions, Ref } from '@typegoose/typegoose';
import { AddressModel, BaseModel } from '@src/base';
import { ApplicationStatus } from './ApplicantsEnum';
import { DBCollectionNames } from '@src/config/collectionName';

@modelOptions({
  schemaOptions: {
    timestamps: true,
    collection: DBCollectionNames.APPLICANTS,
  },
})
export class Applicant extends BaseModel {
  /** Basic Info **/
  @prop({ type: String, required: true, trim: true })
  name!: string;

  @prop({ type: String, required: true, lowercase: true, trim: true })
  email!: string;

  @prop({ type: String })
  phoneNumber?: string;

  /** Applicant Profile **/
  @prop({ type: () => AddressModel, _id: false })
  address?: AddressModel;

  @prop({ type: String })
  resumeUrl?: string;

  /** Application Details **/
  @prop({
    type: String,
    default: ApplicationStatus.PENDING,
  })
  applicationStatus!: ApplicationStatus;

  /**
   * Assigned recruiters - store both name and ID for quick access
   */
  @prop({
    type: () => [
      {
        recruiterId: { type: String, required: true },
        recruiterName: { type: String, required: true },
      },
    ],
    _id: false,
    default: [],
  })
  assignedRecruiters?: { recruiterId: string; recruiterName: string }[];

  /** Single feedback **/
  @prop({ type: String })
  feedback?: string;


  // @prop({ ref: () => JobModel })
  // jobId?: Ref<JobModel>; // Link applicant to a specific job
}

export const ApplicantModel = getModelForClass(Applicant);
