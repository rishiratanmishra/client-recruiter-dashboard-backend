import { BaseModel } from '@src/base';
import { getModelForClass, modelOptions, prop, Ref } from '@typegoose/typegoose';
import { UserModel } from '../user/user.model';
import { JobModel } from '../jobs/jobs.model';
import { DBCollectionNames } from '@src/config/collectionName';
import { ExperienceLevel, Qualification, RecruiterType } from './recruiterEnum';

@modelOptions({
  schemaOptions: {
    timestamps: true,
    collection: DBCollectionNames.RECRUITERS,
  },
})
export class IRecruiter extends BaseModel {
  @prop({ 
    type: String, 
    enum: RecruiterType,
    required: false,
  })
  recruiterType?: RecruiterType;

  @prop({ 
    type: String,
    enum: Qualification,
    required: false,
  })
  qualification?: Qualification;

  @prop({ 
    type: String,
    enum:ExperienceLevel,
    required: false,
  })
  experienceLevel?: ExperienceLevel;

  @prop({ type: String })
  specialization?: string;

  @prop({ ref: () => JobModel, default: [] })
  interviewHistory!: Ref<typeof JobModel>[];

  @prop({ ref: () => UserModel, required: true })
  userProfileId!: Ref<typeof UserModel>;
}

export const RecruiterModel = getModelForClass(IRecruiter);
