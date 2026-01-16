import React, { useState, useRef, useCallback, useEffect } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  Image,
  ActivityIndicator,
} from "react-native";
import { useHeaderHeight } from "@react-navigation/elements";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ChatBubble } from "@/components/ChatBubble";
import { ChatInput } from "@/components/ChatInput";
import { SuggestionCard } from "@/components/SuggestionCard";
import { ChatLoadingSkeleton } from "@/components/LoadingSkeleton";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { apiRequest, getApiUrl } from "@/lib/query-client";
import { Spacing } from "@/constants/theme";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

interface ChatData {
  id: number;
  messages: Message[];
}

const SUGGESTIONS = [
  { icon: "clock" as const, text: "Quais sao os horarios da piscina?" },
  { icon: "volume-2" as const, text: "Qual o horario de silencio?" },
  { icon: "users" as const, text: "Como funciona a reserva do salao de festas?" },
  { icon: "truck" as const, text: "Quais sao as regras para mudancas?" },
];

export default function ChatScreen() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();
  const flatListRef = useRef<FlatList>(null);

  const [currentChatId, setCurrentChatId] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [streamingMessage, setStreamingMessage] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  const { data: chatData, isLoading: isChatLoading } = useQuery<ChatData>({
    queryKey: ["/api/chats", currentChatId],
    enabled: !!currentChatId,
  });

  useEffect(() => {
    if (chatData?.messages) {
      setMessages(chatData.messages);
    }
  }, [chatData]);

  const createChatMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/chats", {});
      return response.json();
    },
    onSuccess: (data) => {
      setCurrentChatId(data.id);
    },
  });

  const sendMessage = useCallback(async (content: string) => {
    let chatId = currentChatId;

    if (!chatId) {
      try {
        const response = await apiRequest("POST", "/api/chats", {});
        const newChat = await response.json();
        chatId = newChat.id;
        setCurrentChatId(newChat.id);
      } catch (error) {
        console.error("Failed to create chat:", error);
        return;
      }
    }

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsStreaming(true);
    setStreamingMessage("");

    try {
      const baseUrl = getApiUrl();
      const url = new URL(`/api/chats/${chatId}/messages`, baseUrl);

      const response = await fetch(url.toString(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
        credentials: "include",
      });

      if (!response.ok) throw new Error("Failed to send message");

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let fullResponse = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;

          try {
            const data = JSON.parse(line.slice(6));
            if (data.content) {
              fullResponse += data.content;
              setStreamingMessage(fullResponse);
            }
            if (data.done) {
              const assistantMessage: Message = {
                id: Date.now() + 1,
                role: "assistant",
                content: fullResponse,
                createdAt: new Date().toISOString(),
              };
              setMessages((prev) => [...prev, assistantMessage]);
              setStreamingMessage("");
            }
          } catch {}
        }
      }
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setIsStreaming(false);
    }
  }, [currentChatId]);

  const handleSuggestion = (text: string) => {
    sendMessage(text);
  };

  const renderMessage = useCallback(({ item }: { item: Message }) => (
    <ChatBubble
      message={item.content}
      isUser={item.role === "user"}
      timestamp={new Date(item.createdAt)}
    />
  ), []);

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Image
        source={require("../../assets/images/ai-avatar.png")}
        style={styles.emptyAvatar}
      />
      <ThemedText type="h3" style={styles.emptyTitle}>
        Ola, {user?.name?.split(" ")[0] || "Morador"}!
      </ThemedText>
      <ThemedText
        type="body"
        style={[styles.emptySubtitle, { color: theme.textSecondary }]}
      >
        Como posso ajudar voce hoje?
      </ThemedText>
      <View style={styles.suggestions}>
        {SUGGESTIONS.map((suggestion, index) => (
          <SuggestionCard
            key={index}
            icon={suggestion.icon}
            text={suggestion.text}
            onPress={() => handleSuggestion(suggestion.text)}
          />
        ))}
      </View>
    </View>
  );

  const displayMessages = [...messages];
  if (streamingMessage) {
    displayMessages.push({
      id: -1,
      role: "assistant",
      content: streamingMessage,
      createdAt: new Date().toISOString(),
    });
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      behavior="padding"
      keyboardVerticalOffset={0}
    >
      <FlatList
        ref={flatListRef}
        data={displayMessages.length > 0 ? displayMessages.toReversed() : []}
        renderItem={renderMessage}
        keyExtractor={(item) => String(item.id)}
        inverted={displayMessages.length > 0}
        contentContainerStyle={[
          styles.listContent,
          { paddingTop: headerHeight + Spacing.lg },
          displayMessages.length === 0 && styles.emptyList,
        ]}
        ListEmptyComponent={renderEmptyState}
        ListFooterComponent={
          isStreaming && !streamingMessage ? (
            <ChatLoadingSkeleton />
          ) : null
        }
        showsVerticalScrollIndicator={false}
      />
      <ChatInput onSend={sendMessage} isLoading={isStreaming} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: Spacing.lg,
  },
  emptyList: {
    justifyContent: "center",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing["2xl"],
  },
  emptyAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: Spacing.xl,
  },
  emptyTitle: {
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    textAlign: "center",
    marginBottom: Spacing["3xl"],
  },
  suggestions: {
    width: "100%",
    maxWidth: 400,
  },
});
