import { prop, getModelForClass, modelOptions, Ref } from '@typegoose/typegoose';
import { AddressModel, BaseModel } from '@src/base';
import { UserModel } from '../user/user.model';
import { DBCollectionNames } from '@src/config/collectionName';

@modelOptions({
  schemaOptions: {
    timestamps: true,
    collection: DBCollectionNames.COMPANIES,
  },
})
export class ICompany extends BaseModel {
  @prop({ type: String })
  companyName?: string;

  @prop({ type: String })
  companyDescription?: string;

  @prop({ _id: false, type: () => AddressModel })
  address?: AddressModel;

  @prop({ type: String })
  website?: string;

  @prop({ type: String })
  phoneNumber?: string;

  @prop({ type: String })
  industry?: string;

  @prop({ type: String })
  companyCategory?: string;

  @prop({ ref: () => UserModel })
  userProfileId?: Ref<typeof UserModel>;
}

export const CompanyModel = getModelForClass(ICompany);
