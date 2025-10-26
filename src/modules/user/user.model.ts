import { AddressModel, BaseModel, NameModel } from '@src/base';
import { prop, getModelForClass, modelOptions } from '@typegoose/typegoose';
import { AccessScope, UserRole, UserStatus } from './userEnum';
import { DBCollectionNames } from '@src/config/collectionName';

@modelOptions({
  schemaOptions: {
    timestamps: true,
    collection: DBCollectionNames.USERS,
  },
})
export class IUser extends BaseModel {
  @prop({ _id: false, type: () => NameModel })
  name?: NameModel;

  @prop({ required: true, unique: true, lowercase: true, type: String })
  email!: string;

  @prop({ required: true, minlength: 6, type: String })
  password!: string;

  @prop({ enum: UserRole, default: UserRole.ADMIN, type: String })
  role?: UserRole;

  @prop({ enum: AccessScope, default: AccessScope.ADMIN, type: String })
  accessScope!: AccessScope;

  @prop({ enum: UserStatus, default: UserStatus.PENDING, type: String })
  status!: UserStatus;

  @prop({ type: String })
  refreshTokenHash?: string;
}

export const UserModel = getModelForClass(IUser);
export { AccessScope, UserRole, UserStatus };
