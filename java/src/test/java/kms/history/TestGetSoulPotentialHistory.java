package kms.history;

import dev.spiralmoon.maplestory.api.common.MapleStoryApiErrorCode;
import dev.spiralmoon.maplestory.api.common.MapleStoryApiException;
import dev.spiralmoon.maplestory.api.kms.MapleStoryApi;
import dev.spiralmoon.maplestory.api.kms.dto.history.SoulPotentialHistoryResponseDTO;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.*;

@DisplayName("getSoulPotentialHistory")
public class TestGetSoulPotentialHistory {
    private static final String apiKey = System.getProperty("API_KEY_KMS"); // Your API Key
    private static final MapleStoryApi api = new MapleStoryApi(apiKey);

    @Test
    @DisplayName("success: getSoulPotentialHistory")
    void getSoulPotentialHistory() {
        int count = 1000;
        SoulPotentialHistoryResponseDTO response = api.getSoulPotentialHistory(count).join();
        System.out.println(response.toString());
    }

    @Test
    @DisplayName("success: getSoulPotentialHistory with date")
    void getSoulPotentialHistory_with_date() {
        int count = 1000;
        LocalDateTime date = LocalDateTime.of(2026, 9, 17, 0, 0);
        SoulPotentialHistoryResponseDTO response = api.getSoulPotentialHistory(count, date).join();
        System.out.println(response.toString());
    }

    // TODO 테스트 데이터 확보 후 주석 해제
    // @Test
    // @DisplayName("success: getSoulPotentialHistory with cursor")
    // void getSoulPotentialHistory_with_cursor() {
    //     int count = 10;
    //     LocalDateTime date = LocalDateTime.of(2026, 9, 17, 0, 0);
    //     SoulPotentialHistoryResponseDTO response = api.getSoulPotentialHistory(count, date).join();
    //     String nextCursor = response.getNextCursor();
    //     assertThat(nextCursor).isNotNull();
    //
    //     SoulPotentialHistoryResponseDTO nextResponse = api.getSoulPotentialHistory(count, nextCursor).join();
    //     System.out.println(nextResponse.toString());
    // }

    @Test
    @DisplayName("fail: getSoulPotentialHistory with invalid cursor throw OPENAPI00003")
    void getSoulPotentialHistory_with_invalid_cursor() {
        int count = 1000;
        String invalidCursor = "invalid_cursor_123";
        assertThatThrownBy(() -> api.getSoulPotentialHistory(count, invalidCursor).join())
                .hasCauseInstanceOf(MapleStoryApiException.class)
                .satisfies(e -> {
                    MapleStoryApiException apiException = (MapleStoryApiException) e.getCause();
                    assertThat(apiException.getErrorCode()).isEqualTo(MapleStoryApiErrorCode.OPENAPI00003);
                    System.out.println(apiException.getErrorCode() + " " + apiException.getMessage());
                });
    }

    @Test
    @DisplayName("fail: getSoulPotentialHistory with excessive count throw OPENAPI00004")
    void getSoulPotentialHistory_with_excessive_count() {
        int count = 9999;
        assertThatThrownBy(() -> api.getSoulPotentialHistory(count).join())
                .hasCauseInstanceOf(MapleStoryApiException.class)
                .satisfies(e -> {
                    MapleStoryApiException apiException = (MapleStoryApiException) e.getCause();
                    assertThat(apiException.getErrorCode()).isEqualTo(MapleStoryApiErrorCode.OPENAPI00004);
                    System.out.println(apiException.getErrorCode() + " " + apiException.getMessage());
                });
    }
}
