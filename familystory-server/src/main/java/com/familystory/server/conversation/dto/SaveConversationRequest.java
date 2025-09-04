package com.familystory.server.conversation.dto;

import jakarta.validation.constraints.NotEmpty;
import java.util.List;

public class SaveConversationRequest {
	@NotEmpty
	private List<ConversationMessageDto> messages;

	public List<ConversationMessageDto> getMessages() {
		return messages;
	}

	public void setMessages(List<ConversationMessageDto> messages) {
		this.messages = messages;
	}
}





