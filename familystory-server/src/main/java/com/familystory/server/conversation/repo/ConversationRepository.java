package com.familystory.server.conversation.repo;

import com.familystory.server.conversation.model.Conversation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ConversationRepository extends JpaRepository<Conversation, Long> {
	@Query("select c from Conversation c where c.ownerEmail = :owner order by c.pinned desc, c.id desc")
	Page<Conversation> findByOwnerEmailOrderByIdDesc(@Param("owner") String ownerEmail, Pageable pageable);

	@Query("select c from Conversation c where (:owner is null or c.ownerEmail = :owner) and exists (select 1 from ConversationMessage m where m.conversation = c and lower(m.text) like lower(concat('%', :q, '%'))) order by c.pinned desc, c.id desc")
	Page<Conversation> searchByOwnerAndQuery(@Param("owner") String ownerEmail, @Param("q") String q, Pageable pageable);
}
