import { BaseModel, IUploadFileType } from '@src/base';
import { DBCollectionNames } from '@src/config/collectionName';
import {
  getModelForClass,
  modelOptions,
  mongoose,
  pre,
  prop,
  PropType,
} from '@typegoose/typegoose';
import { CallType, MessageType } from './MessageEnum';

@modelOptions({
  schemaOptions: { _id: null },
})
export class IReaction {
  @prop({
    type: mongoose.SchemaTypes.ObjectId,
    required: true,
    ref: DBCollectionNames.USERS,
  })
  public userProfileId: mongoose.Types.ObjectId;

  @prop({ type: String, required: true })
  public reaction: string;

  @prop({ type: String, required: true })
  public reactedBy: string;
}

class ReadByEntry {
  @prop({
    type: mongoose.SchemaTypes.ObjectId,
    required: true,
    ref: DBCollectionNames.USERS,
  })
  userProfileId!: mongoose.Types.ObjectId;

  @prop({ type: Date, default: Date.now })
  readAt?: Date;
}

@modelOptions({
  schemaOptions: { timestamps: true, collection: DBCollectionNames.MESSAGES },
})
export class IMessage extends BaseModel {
  public _id: mongoose.Types.ObjectId;

  @prop({
    type: mongoose.SchemaTypes.ObjectId,
    required: false,
    ref: DBCollectionNames.COMPANIES,
  })
  public companyId: mongoose.Types.ObjectId;

  @prop({
    type: mongoose.SchemaTypes.ObjectId,
    required: true,
    ref: DBCollectionNames.USERS,
  })
  public senderId: mongoose.Types.ObjectId;

  @prop({
    type: mongoose.SchemaTypes.ObjectId,
    required: true,
    ref: DBCollectionNames.CHATS,
  })
  public chatId: mongoose.Types.ObjectId;

  @prop(
    {
      type: mongoose.SchemaTypes.ObjectId,
      required: true,
      ref: DBCollectionNames.USERS,
    },
    PropType.ARRAY
  )
  public mentions: mongoose.Types.ObjectId[];

  @prop({ type: String, required: false, default: MessageType.TEXT })
  public type: string;

  @prop({ type: String, required: false, enum: CallType })
  public callStatus: string;

  @prop({ type: String, required: false, default: '' })
  public message: string;

  @prop({ type: String, required: false, default: '' })
  public plainText: string;

  @prop({ type: Object, required: false }, PropType.ARRAY)
  public attachments: IUploadFileType[];

  @prop({ type: IReaction, required: false }, PropType.ARRAY)
  public reactions: IReaction[];

  @prop({ type: Boolean, required: false, default: false })
  public isRead: boolean;

  @prop({ type: Boolean, required: false, default: false })
  public isEdited: boolean;

  @prop({ type: Boolean, required: false, default: false })
  public isDeleted: boolean;

  //  // For replying to specific messages
  @prop({
    type: mongoose.SchemaTypes.ObjectId,
    required: false,
    ref: DBCollectionNames.MESSAGES,
  })
  public relayId: mongoose.Types.ObjectId;

  @prop({ type: String, required: false, default: '' })
  public relayMessage: string;

  @prop({ type: Object, required: false }, PropType.ARRAY)
  public relayAttachments: IUploadFileType[];

  @prop({ type: String, required: false, default: '' })
  public relayUserName: string;

  @prop({ type: Boolean, required: false, default: false })
  public isDraft: boolean;

  @prop({ type: Boolean, required: false, default: false })
  public isPinned: boolean;

  @prop({
    type: mongoose.SchemaTypes.ObjectId,
    required: false,
    ref: DBCollectionNames.USERS,
  })
  public pinnedBy: mongoose.Types.ObjectId;

  @prop({ type: Date, required: false })
  public pinnedAt: Date;

  @prop({ type: ReadByEntry, required: false }, PropType.ARRAY)
  public readBy: ReadByEntry[];
}

const MessageModel = getModelForClass(IMessage);

export default MessageModel;
