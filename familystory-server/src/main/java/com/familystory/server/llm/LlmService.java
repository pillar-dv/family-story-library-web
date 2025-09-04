package com.familystory.server.llm;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

@Service
public class LlmService {
	private final LlmProperties props;
	private final WebClient webClient;
	private final ObjectMapper mapper = new ObjectMapper();

	public LlmService(LlmProperties props) {
		this.props = props;
		this.webClient = WebClient.builder().build();
	}

	public Mono<String> complete(String prompt) {
		return switch (props.getProvider()) {
			case OPENAI -> callOpenAI(prompt);
			case CLAUDE -> callClaude(prompt);
			case NONE -> Mono.just(defaultReply(prompt));
		};
	}

	private String defaultReply(String prompt) {
		return "네, 좋은 이야기네요. 더 들려주실 수 있을까요?";
	}

	private Mono<String> callOpenAI(String prompt) {
		if (props.getOpenaiApiKey() == null || props.getOpenaiApiKey().isBlank()) {
			return Mono.just(defaultReply(prompt));
		}
		String body = "{\n  \"model\": \"gpt-4o-mini\",\n  \"messages\": [{\"role\": \"user\", \"content\": " + toJson(prompt) + "}]\n}";
		return webClient.post()
				.uri("https://api.openai.com/v1/chat/completions")
				.header(HttpHeaders.AUTHORIZATION, "Bearer " + props.getOpenaiApiKey())
				.contentType(MediaType.APPLICATION_JSON)
				.bodyValue(body)
				.retrieve()
				.bodyToMono(String.class)
				.map(this::extractOpenAIText)
				.onErrorReturn(defaultReply(prompt));
	}

	private Mono<String> callClaude(String prompt) {
		if (props.getClaudeApiKey() == null || props.getClaudeApiKey().isBlank()) {
			return Mono.just(defaultReply(prompt));
		}
		String body = "{\n  \"model\": \"claude-3-haiku-20240307\",\n  \"max_tokens\": 256,\n  \"messages\": [{\"role\": \"user\", \"content\": [{\"type\": \"text\", \"text\": " + toJson(prompt) + "}]}]\n}";
		return webClient.post()
				.uri("https://api.anthropic.com/v1/messages")
				.header("x-api-key", props.getClaudeApiKey())
				.header("anthropic-version", "2023-06-01")
				.contentType(MediaType.APPLICATION_JSON)
				.bodyValue(body)
				.retrieve()
				.bodyToMono(String.class)
				.map(this::extractClaudeText)
				.onErrorReturn(defaultReply(prompt));
	}

	private String toJson(String s) {
		return '"' + s.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", "\\n") + '"';
	}

	private String extractOpenAIText(String json) {
		try {
			JsonNode root = mapper.readTree(json);
			JsonNode choices = root.path("choices");
			if (choices.isArray() && choices.size() > 0) {
				return choices.get(0).path("message").path("content").asText(defaultReply(""));
			}
			return defaultReply("");
		} catch (Exception e) {
			return defaultReply("");
		}
	}

	private String extractClaudeText(String json) {
		try {
			JsonNode root = mapper.readTree(json);
			JsonNode contentArr = root.path("content");
			if (contentArr.isArray() && contentArr.size() > 0) {
				return contentArr.get(0).path("text").asText(defaultReply(""));
			}
			return defaultReply("");
		} catch (Exception e) {
			return defaultReply("");
		}
	}
}
