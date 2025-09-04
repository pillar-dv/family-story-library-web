package com.familystory.server.conversation;

import com.familystory.server.conversation.model.Conversation;
import com.familystory.server.conversation.model.ConversationMessage;
import com.familystory.server.conversation.repo.ConversationMessageRepository;
import com.familystory.server.conversation.repo.ConversationRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/conversations")
public class ConversationQueryController {
	private final ConversationRepository conversations;
	private final ConversationMessageRepository messages;

	public ConversationQueryController(ConversationRepository conversations, ConversationMessageRepository messages) {
		this.conversations = conversations;
		this.messages = messages;
	}

	@GetMapping
	public Page<Conversation> list(@RequestParam(defaultValue = "0") int page,
	                               @RequestParam(defaultValue = "10") int size,
	                               @RequestParam(required = false) String q) {
		Pageable pageable = PageRequest.of(page, size);
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		String owner = (auth != null && auth.getName() != null) ? auth.getName() : null;
		if (q != null && !q.isBlank()) {
			return conversations.searchByOwnerAndQuery(owner, q, pageable);
		}
		if (owner != null) {
			return conversations.findByOwnerEmailOrderByIdDesc(owner, pageable);
		}
		return conversations.findAll(pageable);
	}

	@GetMapping("/{id}")
	public ResponseEntity<?> detail(@PathVariable Long id) {
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		String owner = (auth != null && auth.getName() != null) ? auth.getName() : null;
		return conversations.findById(id)
				.map(c -> {
					if (c.getOwnerEmail() != null && owner != null && !c.getOwnerEmail().equals(owner)) {
						return ResponseEntity.status(403).build();
					}
					List<ConversationMessage> msgs = messages.findByConversationIdOrderByIdAsc(id);
					return ResponseEntity.ok(msgs);
				})
				.orElseGet(() -> ResponseEntity.notFound().build());
	}
}
