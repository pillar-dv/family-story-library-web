package com.familystory.server.storage;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.reactive.function.client.WebClient;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.util.UUID;

@Service
public class StorageService {
	private final StorageProperties props;
	private final WebClient webClient = WebClient.builder().build();

	public StorageService(StorageProperties props) {
		this.props = props;
	}

	public String store(MultipartFile file) throws IOException {
		String key = buildKey(file.getOriginalFilename());
		if ("supabase".equalsIgnoreCase(props.getProvider())
				&& StringUtils.hasText(props.getSupabaseUrl())
				&& StringUtils.hasText(props.getSupabaseBucket())
				&& StringUtils.hasText(props.getSupabaseServiceKey())) {
			return uploadSupabase(key, file);
		}
		return saveLocal(key, file);
	}

	private String buildKey(String original) {
		String ext = "";
		if (original != null && original.contains(".")) {
			ext = original.substring(original.lastIndexOf('.'));
		}
		String date = LocalDate.now().toString();
		return date + "/" + UUID.randomUUID() + ext;
	}

	private String saveLocal(String key, MultipartFile file) throws IOException {
		Path base = Paths.get(props.getLocalDir());
		Path target = base.resolve(key);
		Files.createDirectories(target.getParent());
		file.transferTo(target.toFile());
		return props.getPublicBaseUrl() + "/" + key;
	}

	private String uploadSupabase(String key, MultipartFile file) throws IOException {
		String url = props.getSupabaseUrl() + "/storage/v1/object/" + props.getSupabaseBucket() + "/" + key;
		byte[] bytes = file.getBytes();
		webClient.post().uri(url)
				.header("Authorization", "Bearer " + props.getSupabaseServiceKey())
				.header("apikey", props.getSupabaseServiceKey())
				.header(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_OCTET_STREAM_VALUE)
				.bodyValue(bytes)
				.retrieve().bodyToMono(String.class).block();
		return props.getSupabaseUrl() + "/storage/v1/object/public/" + props.getSupabaseBucket() + "/" + key;
	}
}





