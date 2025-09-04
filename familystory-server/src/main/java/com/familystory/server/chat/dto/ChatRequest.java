package com.familystory.server.chat.dto;

import jakarta.validation.constraints.NotBlank;

public class ChatRequest {
	@NotBlank
	private String message;
	private Long conversationId; // optional: for context

	public String getMessage() {
		return message;
	}

	public void setMessage(String message) {
		this.message = message;
	}

	public Long getConversationId() { return conversationId; }
	public void setConversationId(Long conversationId) { this.conversationId = conversationId; }
}
