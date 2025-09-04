package com.familystory.server.conversation.model;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "conversations")
public class Conversation {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@Column(nullable = false, updatable = false)
	private Instant createdAt = Instant.now();

	@Column(nullable = true, length = 320)
	private String ownerEmail;

	@Column(nullable = true, length = 200)
	private String title;

	@Column(nullable = false)
	private boolean pinned = false;

	@OneToMany(mappedBy = "conversation", cascade = CascadeType.ALL, orphanRemoval = true)
	@OrderBy("id ASC")
	private List<ConversationMessage> messages = new ArrayList<>();

	public Long getId() { return id; }
	public Instant getCreatedAt() { return createdAt; }
	public String getOwnerEmail() { return ownerEmail; }
	public void setOwnerEmail(String ownerEmail) { this.ownerEmail = ownerEmail; }
	public String getTitle() { return title; }
	public void setTitle(String title) { this.title = title; }
	public boolean isPinned() { return pinned; }
	public void setPinned(boolean pinned) { this.pinned = pinned; }
	public List<ConversationMessage> getMessages() { return messages; }
	public void setMessages(List<ConversationMessage> messages) { this.messages = messages; }
}
