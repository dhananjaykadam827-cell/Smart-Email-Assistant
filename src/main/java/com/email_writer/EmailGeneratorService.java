package com.email_writer;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.util.Map;

@Service
public class EmailGeneratorService {
    private final  WebClient webClient;
    private final String apiKey;

    public EmailGeneratorService(WebClient.Builder webClientBuilder,
            @Value("${gemini.api.url}") String baseurl,
           @Value("${gemini.api.key}") String geminiApiKey) {
        this.apiKey = geminiApiKey;
        this.webClient = webClientBuilder.baseUrl(baseurl).build();
    }

    public String generateEmailReply(EmailRequest emailRequest) {

        // build prompt
        String prompt = buildPrompt(emailRequest);
        //prepare row JSON model
        Map<String, Object> requestBody = Map.of(
                "model", "models/gemini-3.5-flash-lite",
                "input", prompt
        );
        //send request
        String response = webClient.post()
                .uri(uriBuilder -> uriBuilder
                        .path("/v1beta/interactions").build())
                .header("x-goog-api-key",apiKey)
                .header("Content-Type","application/json")
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block();
        //extract response
        return extractResponseContent(response);

    }

    private String extractResponseContent(String response) {
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            JsonNode root = objectMapper.readTree(response);

            JsonNode steps = root.path("steps");

            for (JsonNode step : steps) {
                if (step.path("type").asText().equals("model_output")) {

                    JsonNode content = step.path("content");

                    for (JsonNode item : content) {
                        if (item.path("type").asText().equals("text")) {
                            return item.path("text").asText();
                        }
                    }
                }
            }

        } catch (Exception e) {
            throw new RuntimeException("Failed to extract Gemini response", e);
        }

        return "";
    }

    private String buildPrompt(EmailRequest emailRequest) {

        StringBuilder prompt = new StringBuilder();

        prompt.append("Write exactly ONE email reply to the original email.\n");

        prompt.append("Use a ")
                .append(emailRequest.getTone())
                .append(" tone.\n");

        prompt.append("Strict instructions:\n");
        prompt.append("- Generate only one complete reply.\n");
        prompt.append("- Do not provide multiple options or alternatives.\n");
        prompt.append("- Do not include explanations or introductions.\n");
        prompt.append("- Do not use placeholders like [Your Name] or [Your Title].\n");
        prompt.append("- Do not ask the user to fill in missing information.\n");
        prompt.append("- Do not invent personal details.\n");
        prompt.append("- Keep the reply natural, clear and concise.\n");
        prompt.append("- Return only the email reply.\n\n");

        prompt.append("Original Email:\n");
        prompt.append(emailRequest.getEmailContent());

        return prompt.toString();
    }
}
