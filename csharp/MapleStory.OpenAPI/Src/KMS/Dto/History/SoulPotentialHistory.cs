using Newtonsoft.Json;

namespace MapleStory.OpenAPI.KMS.DTO
{
    /// <summary>
    /// 소울 잠재능력 재설정 히스토리
    /// </summary>
    public class SoulPotentialHistoryDTO
    {
        /// <summary>
        /// 소울 잠재능력 재설정 히스토리 식별자
        /// </summary>
        [JsonProperty("id")]
        public string Id { get; set; }

        /// <summary>
        /// 캐릭터 명
        /// </summary>
        [JsonProperty("character_name")]
        public string CharacterName { get; set; }

        /// <summary>
        /// 사용 일시 (KST)
        /// </summary>
        [JsonProperty("date_create")]
        public DateTimeOffset DateCreate
        {
            get
            {
                return _dateCreate.ToOffset(TimeSpan.FromHours(9));
            }
            set
            {
                _dateCreate = value;
            }
        }

        private DateTimeOffset _dateCreate;

        /// <summary>
        /// 사용 결과
        /// </summary>
        [JsonProperty("item_upgrade_result")]
        public string ItemUpgradeResult { get; set; }

        /// <summary>
        /// 미라클 타임 적용 여부
        /// </summary>
        [JsonProperty("miracle_time_flag")]
        public string MiracleTimeFlag { get; set; }

        /// <summary>
        /// 소울 증폭 단계
        /// </summary>
        [JsonProperty("soul_potential_amplified_grade")]
        public long? SoulPotentialAmplifiedGrade { get; set; }

        /// <summary>
        /// 소울 잠재능력 재설정 장비 명
        /// </summary>
        [JsonProperty("target_item")]
        public string TargetItem { get; set; }

        /// <summary>
        /// 소울 잠재능력 등급
        /// </summary>
        [JsonProperty("soul_potential_grade")]
        public string? SoulPotentialGrade { get; set; }

        /// <summary>
        /// 천장에 도달하여 확정 등급 상승한 여부
        /// </summary>
        [JsonProperty("upgrade_guarantee")]
        public bool UpgradeGuarantee { get; set; }

        /// <summary>
        /// 현재까지 쌓은 스택
        /// </summary>
        [JsonProperty("upgrade_guarantee_count")]
        public int UpgradeGuaranteeCount { get; set; }

        /// <summary>
        /// 사용 전 소울 잠재능력 옵션
        /// </summary>
        [JsonProperty("before_soul_potential_option")]
        [JsonConverter(typeof(NullAsEmptyConverter))]
        public List<SoulPotentialResultOptionDTO> BeforeSoulPotentialOption { get; set; } = new();

        /// <summary>
        /// 사용 후 소울 잠재능력 옵션
        /// </summary>
        [JsonProperty("after_soul_potential_option")]
        [JsonConverter(typeof(NullAsEmptyConverter))]
        public List<SoulPotentialResultOptionDTO> AfterSoulPotentialOption { get; set; } = new();
    }

    public class SoulPotentialResultOptionDTO
    {
        /// <summary>
        /// 옵션 명
        /// </summary>
        [JsonProperty("value")]
        public string Value { get; set; }

        /// <summary>
        /// 옵션 등급
        /// </summary>
        [JsonProperty("grade")]
        public string Grade { get; set; }
    }

    public class SoulPotentialHistoryResponseDTO
    {
        /// <summary>
        /// 결과 건 수
        /// </summary>
        [JsonProperty("count")]
        public int Count;

        /// <summary>
        /// 소울 잠재능력 재설정 히스토리
        /// </summary>
        [JsonProperty("soul_potential_history")]
        [JsonConverter(typeof(NullAsEmptyConverter))]
        public List<SoulPotentialHistoryDTO> SoulPotentialHistory = new();

        /// <summary>
        /// 페이징 처리를 위한 cursor
        /// </summary>
        [JsonProperty("next_cursor")]
        public string? NextCursor;
    }
}
