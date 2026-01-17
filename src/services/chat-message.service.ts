import { SERVER_CONFIG } from '../config/server-config';
import { prisma } from '../prisma/db';
import type { ChatMessage } from '../types/chat-message.types';

class ChatMessageService {
  //! Parte de mensajes grupales
  async sendGroupMessage(
    content: string,
    senderId: string,
    groupId?: string
  ): Promise<ChatMessage> {
    if (!groupId) {
      const defaultGroup = await prisma.group.findFirst({
        where: {
          name: SERVER_CONFIG.defaultChannelName,
        },
      });
      if (!defaultGroup) {
        throw new Error('Default group not found');
      }
      groupId = defaultGroup.id;
    }

    const sender = await prisma.user.findFirst({
      where: {
        id: senderId,
      },
    });

    if (!sender) {
      throw new Error('User not found');
    }

    const groupMessage = await prisma.groupMessage.create({
      data: {
        content,
        groupId,
        senderId,
      },
    });

    return {
      id: groupMessage.id,
      content: content,
      createdAt: groupMessage.createdAt.getTime(),
      groupId: groupId,
      sender: {
        id: senderId,
        email: sender.email,
        name: sender.name,
      },
    };
  }

  //! Parte de mensajes directos
}
