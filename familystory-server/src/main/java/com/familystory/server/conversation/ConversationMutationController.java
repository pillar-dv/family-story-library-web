package com.familystory.server.conversation;

import com.familystory.server.conversation.model.Conversation;
import com.familystory.server.conversation.repo.ConversationRepository;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/conversations")
public class ConversationMutationController {
	private final ConversationRepository conversations;
	public ConversationMutationController(ConversationRepository conversations) { this.conversations = conversations; }

	@PatchMapping("/{id}/title")
	public ResponseEntity<?> updateTitle(@PathVariable Long id, @RequestBody TitleDto dto) {
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		return conversations.findById(id).map(c -> {
			if (!canModify(auth, c)) return ResponseEntity.status(403).build();
			c.setTitle(dto.title);
			conversations.save(c);
			return ResponseEntity.noContent().build();
		}).orElseGet(() -> ResponseEntity.notFound().build());
	}

	@PostMapping("/{id}/pin")
	public ResponseEntity<?> togglePin(@PathVariable Long id) {
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		return conversations.findById(id).map(c -> {
			if (!canModify(auth, c)) return ResponseEntity.status(403).build();
			c.setPinned(!c.isPinned());
			conversations.save(c);
			return ResponseEntity.noContent().build();
		}).orElseGet(() -> ResponseEntity.notFound().build());
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<?> delete(@PathVariable Long id) {
		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
		return conversations.findById(id).map(c -> {
			if (!canModify(auth, c)) return ResponseEntity.status(403).build();
			conversations.delete(c);
			return ResponseEntity.noContent().build();
		}).orElseGet(() -> ResponseEntity.notFound().build());
	}

	private boolean canModify(Authentication auth, Conversation c) {
		String owner = (auth != null) ? auth.getName() : null;
		return c.getOwnerEmail() == null || (owner != null && owner.equals(c.getOwnerEmail()));
	}

	public static class TitleDto { @NotBlank public String title; }
}





