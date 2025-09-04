package com.familystory.server.conversation;

import com.familystory.server.conversation.dto.ConversationMessageDto;
import com.familystory.server.conversation.dto.SaveConversationRequest;
import com.familystory.server.conversation.model.Conversation;
import com.familystory.server.conversation.model.ConversationMessage;
import com.familystory.server.conversation.repo.ConversationRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ConversationService {
	private final ConversationRepository conversationRepository;

	public ConversationService(ConversationRepository conversationRepository) {
		this.conversationRepository = conversationRepository;
	}

	@Transactional
	public Long saveConversation(SaveConversationRequest request) {
		Conversation conversation = new Conversation();
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		if (auth != null && auth.getName() != null) {
			conversation.setOwnerEmail(auth.getName());
		}
		String firstUserText = null;
		for (ConversationMessageDto m : request.getMessages()) {
			ConversationMessage entity = new ConversationMessage();
			entity.setConversation(conversation);
			entity.setSender(m.getSender());
			entity.setText(m.getText());
			entity.setTimestamp(m.getTimestamp());
			conversation.getMessages().add(entity);
			if (firstUserText == null && "user".equalsIgnoreCase(m.getSender())) {
				firstUserText = m.getText();
			}
		}
		if (firstUserText != null && (conversation.getTitle() == null || conversation.getTitle().isBlank())) {
			conversation.setTitle(generateTitle(firstUserText));
		}
		Conversation saved = conversationRepository.save(conversation);
		return saved.getId();
	}

	private String generateTitle(String text) {
		String trimmed = text.trim().replaceAll("\n+", " ");
		if (trimmed.length() > 40) trimmed = trimmed.substring(0, 40) + "…";
		return trimmed.isBlank() ? "새 대화" : trimmed;
	}
}
