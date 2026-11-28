package dev.spiralmoon.maplestory.api.tms.dto.character;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonSetter;
import com.fasterxml.jackson.annotation.Nulls;
import dev.spiralmoon.maplestory.api.Utils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

import java.time.ZonedDateTime;
import java.util.List;

/**
 * 角色綜合能力值資訊
 */
@AllArgsConstructor
@NoArgsConstructor
@Data
@ToString
public class CharacterStatDTO implements dev.spiralmoon.maplestory.api.common.dto.character.CharacterStatDTO<CharacterFinalStatDTO> {

    /**
     * 要搜尋的日期 (TST，每日資料中的小時與分鐘將顯示為 0)
     */
    @JsonProperty("date")
    private String date;

    /**
     * 角色職業
     */
    @JsonProperty("character_class")
    private String characterClass;

    /**
     * 當前能力值資訊
     */
    @JsonProperty("final_stat")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<CharacterFinalStatDTO> finalStat;

    /**
     * 剩餘 AP
     */
    @JsonProperty("remain_ap")
    private int remainAp;

    /**
     * 師徒系統屬性資訊
     */
    @JsonProperty("mentorship_stat")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<CharacterMentorshipStatDTO> mentorshipStat;

    /**
     * 要搜尋的日期 (TST，每日資料中的小時與分鐘將顯示為 0)
     */
    public ZonedDateTime getDate() {
        return date != null
                ? Utils.toZonedDateTime(this.date)
                : null;
    }
}
