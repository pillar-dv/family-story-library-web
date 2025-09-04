package com.familystory.server.conversation.repo;

import com.familystory.server.conversation.model.ConversationMessage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ConversationMessageRepository extends JpaRepository<ConversationMessage, Long> {
	List<ConversationMessage> findByConversationIdOrderByIdAsc(Long conversationId);
}





