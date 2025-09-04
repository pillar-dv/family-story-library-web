package com.familystory.server.conversation;

import com.familystory.server.conversation.dto.ConversationMessageDto;
import com.familystory.server.conversation.model.Conversation;
import com.familystory.server.conversation.model.ConversationMessage;
import com.familystory.server.conversation.repo.ConversationRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/conversations")
public class ConversationAppendController {
	private final ConversationRepository conversations;
	public ConversationAppendController(ConversationRepository conversations) { this.conversations = conversations; }

	@PostMapping("/append")
	public ResponseEntity<?> append(@RequestParam(required = false) Long id, @Valid @RequestBody AppendBody body) {
		Conversation c;
		if (id != null) {
			c = conversations.findById(id).orElse(null);
			if (c == null) return ResponseEntity.notFound().build();
		} else {
			c = new Conversation();
			Authentication auth = SecurityContextHolder.getContext().getAuthentication();
			if (auth != null && auth.getName() != null) c.setOwnerEmail(auth.getName());
		}
		for (ConversationMessageDto m : body.messages) {
			ConversationMessage e = new ConversationMessage();
			e.setConversation(c);
			e.setSender(m.getSender());
			e.setText(m.getText());
			e.setTimestamp(m.getTimestamp());
			c.getMessages().add(e);
		}
		Conversation saved = conversations.save(c);
		return (id == null)
				? ResponseEntity.created(URI.create("/api/conversations/" + saved.getId())).body(saved.getId())
				: ResponseEntity.ok(saved.getId());
	}

	public static class AppendBody { @NotEmpty public List<ConversationMessageDto> messages; }
}





