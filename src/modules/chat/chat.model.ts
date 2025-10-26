import { BaseModel, IUploadFileType } from '@src/base';
import {
  getModelForClass,
  modelOptions,
  mongoose,
  prop,
  PropType,
} from '@typegoose/typegoose';
import { ChatTypes, ParticipantTypes } from './ChatEnum';
import { DBCollectionNames } from '@src/config/collectionName';

@modelOptions({
  schemaOptions: {
    _id: false,
  },
})
class IParticipant {
  @prop({
    type: mongoose.SchemaTypes.ObjectId,
    required: false,
    ref: 'users',
  })
  public userProfileId: mongoose.Types.ObjectId;

  // Role of the participant
  @prop({
    type: String,
    required: false,
    default: ParticipantTypes.MEMBER,
    enum: Object.values(ParticipantTypes),
  })
  public role: ParticipantTypes;

  // Mute Notification for this participant
  @prop({ type: Boolean, required: false, default: false })
  public isMuted: boolean;

  @prop({ type: Date, default: Date.now, required: false })
  public joinedAt: Date;

  @prop({ type: Date, required: false })
  public leftAt: Date;

  @prop({ type: Boolean, required: false, default: false })
  public isBlocked: boolean;

  @prop({ type: Boolean, required: false, default: false })
  public isHistoryVisible: boolean;

  @prop({ type: Boolean, required: false, default: false })
  public isMessageAllowed: boolean;
}

@modelOptions({
  schemaOptions: {
    timestamps: true,
    collection: DBCollectionNames.CHATS,
  },
})
export class IChat extends BaseModel {
  public _id: mongoose.Types.ObjectId;

  @prop({ type: String, required: false })
  public title?: string;

  @prop({ type: String, required: false })
  public description?: string;

  @prop({ type: Object, required: false })
  public profileImage?: IUploadFileType;

  @prop({ type: () => IParticipant, required: true }, PropType.ARRAY)
  public participants: IParticipant[];

  @prop({
    type: mongoose.SchemaTypes.ObjectId,
    required: true,
    ref: 'companies',
  })
  public businessId: mongoose.Types.ObjectId;

  @prop({ type: mongoose.SchemaTypes.ObjectId, required: false })
  public channelId?: mongoose.Types.ObjectId;

  @prop({ type: String, required: false })
  public channelType?: string;

  @prop({
    type: String,
    required: false,
    default: ChatTypes.PRIVATE,
    enum: Object.values(ChatTypes),
  })
  public type: ChatTypes;

  @prop({ type: Boolean, required: false, default: true })
  public isActive: boolean;

  @prop({ type: Date, required: false })
  public lastReadAt?: Date;
}

const ChatModel = getModelForClass(IChat);
export default ChatModel;
