package com.familystory.server.chat;

import com.familystory.server.conversation.model.ConversationMessage;
import com.familystory.server.conversation.repo.ConversationMessageRepository;
import com.familystory.server.llm.LlmService;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class ChatService {
	private final LlmService llmService;
	private final ConversationMessageRepository messageRepo;

	public ChatService(LlmService llmService, ConversationMessageRepository messageRepo) {
		this.llmService = llmService;
		this.messageRepo = messageRepo;
	}

	private static final List<String> FOLLOW_UPS = List.of(
		"고향은 어디신가요? 그곳에서의 어린 시절은 어떠셨나요?",
		"가장 행복했던 순간은 언제였나요?",
		"처음 만난 배우자와의 추억을 들려주시겠어요?",
		"자녀들이 어렸을 때 가장 기억에 남는 에피소드가 있나요?",
		"인생에서 가장 자랑스러웠던 순간은 언제인가요?",
		"젊은 시절 꿈꿨던 것들이 있으셨나요?",
		"가족들에게 꼭 전하고 싶은 이야기가 있으신가요?"
	);

	public String generateReply(String userMessage) {
		int idx = ThreadLocalRandom.current().nextInt(FOLLOW_UPS.size());
		return "네, 좋은 이야기네요. " + FOLLOW_UPS.get(idx);
	}

	public Mono<String> generateReplyAsync(String userMessage) {
		return llmService.complete(userMessage);
	}

	public Mono<String> generateReplyWithContext(Long conversationId, String userMessage) {
		if (conversationId == null) return generateReplyAsync(userMessage);
		List<ConversationMessage> recent = messageRepo.findByConversationIdOrderByIdAsc(conversationId);
		int from = Math.max(0, recent.size() - 8);
		StringBuilder context = new StringBuilder();
		for (int i = from; i < recent.size(); i++) {
			ConversationMessage m = recent.get(i);
			context.append(m.getSender()).append(": ").append(m.getText()).append("\n");
		}
		String prompt = "다음은 과거 대화 일부입니다. 이를 참고해 한국어로 공감 어린 한 문단과 추임새 질문을 답해주세요.\n\n" + context + "\n사용자: " + userMessage;
		return llmService.complete(prompt);
	}
}
