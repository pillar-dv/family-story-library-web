package com.familystory.server.conversation.model;

import jakarta.persistence.*;

@Entity
@Table(name = "conversation_messages")
public class ConversationMessage {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "conversation_id", nullable = false)
	private Conversation conversation;

	@Column(nullable = false, length = 20)
	private String sender; // user or ai

	@Column(nullable = false, columnDefinition = "text")
	private String text;

	@Column(nullable = false)
	private Long timestamp;

	public Long getId() { return id; }
	public Conversation getConversation() { return conversation; }
	public void setConversation(Conversation conversation) { this.conversation = conversation; }
	public String getSender() { return sender; }
	public void setSender(String sender) { this.sender = sender; }
	public String getText() { return text; }
	public void setText(String text) { this.text = text; }
	public Long getTimestamp() { return timestamp; }
	public void setTimestamp(Long timestamp) { this.timestamp = timestamp; }
}





