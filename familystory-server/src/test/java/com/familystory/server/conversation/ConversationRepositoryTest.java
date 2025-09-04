package com.familystory.server.conversation;

import com.familystory.server.conversation.model.Conversation;
import com.familystory.server.conversation.repo.ConversationRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class ConversationRepositoryTest {
	@Autowired
	ConversationRepository repo;

	@Test
	void saveAndRead() {
		Conversation c = new Conversation();
		c.setOwnerEmail("test@example.com");
		repo.save(c);
		assertThat(repo.findAll()).isNotEmpty();
	}
}



