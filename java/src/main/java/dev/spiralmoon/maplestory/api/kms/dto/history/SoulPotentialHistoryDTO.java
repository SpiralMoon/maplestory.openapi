package dev.spiralmoon.maplestory.api.kms.dto.history;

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
 * 소울 잠재능력 재설정 히스토리
 */
@AllArgsConstructor
@NoArgsConstructor
@Data
@ToString
public class SoulPotentialHistoryDTO {

    /**
     * 소울 잠재능력 재설정 히스토리 식별자
     */
    @JsonProperty("id")
    private String id;

    /**
     * 캐릭터 명
     */
    @JsonProperty("character_name")
    private String characterName;

    /**
     * 사용 일시 (KST)
     */
    @JsonProperty("date_create")
    private String dateCreate;

    /**
     * 사용 결과
     */
    @JsonProperty("item_upgrade_result")
    private String itemUpgradeResult;

    /**
     * 미라클 타임 적용 여부
     */
    @JsonProperty("miracle_time_flag")
    private String miracleTimeFlag;

    /**
     * 소울 증폭 단계
     */
    @JsonProperty("soul_potential_amplified_grade")
    private long soulPotentialAmplifiedGrade;

    /**
     * 소울 잠재능력 재설정 장비 명
     */
    @JsonProperty("target_item")
    private String targetItem;

    /**
     * 소울 잠재능력 등급
     */
    @JsonProperty("soul_potential_grade")
    private String soulPotentialGrade;

    /**
     * 천장에 도달하여 확정 등급 상승한 여부
     */
    @JsonProperty("upgrade_guarantee")
    private boolean upgradeGuarantee;

    /**
     * 현재까지 쌓은 스택
     */
    @JsonProperty("upgrade_guarantee_count")
    private int upgradeGuaranteeCount;

    /**
     * 사용 전 소울 잠재능력 옵션
     */
    @JsonProperty("before_soul_potential_option")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<SoulPotentialResultOptionDTO> beforeSoulPotentialOption;

    /**
     * 사용 후 소울 잠재능력 옵션
     */
    @JsonProperty("after_soul_potential_option")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<SoulPotentialResultOptionDTO> afterSoulPotentialOption;

    public ZonedDateTime getDateCreate() {
        return Utils.toZonedDateTime(this.dateCreate);
    }
}
