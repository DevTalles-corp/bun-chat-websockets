import { chatMessageService } from '../services/chat-message.service';
import type { ServerMessage } from '../types';
import { createErrorMessage } from './error.handlers';

interface SendGroupArgs {
  content: string;
  senderId: string;
  groupId?: string;
}

export const handleSendGroupMessage = async (
  payload: SendGroupArgs
): Promise<ServerMessage> => {
  try {
    const { content, groupId, senderId } = payload;

    const groupMessage = await chatMessageService.sendGroupMessage(
      content,
      senderId,
      groupId
    );

    return {
      type: 'SEND_GROUP_MESSAGES_RESPONSE',
      payload: {
        groupId: groupMessage.groupId!,
        messages: [groupMessage],
      },
    };
  } catch (error) {
    console.log(error);
    return createErrorMessage(`Error sending group message`);
  }
};
