using NUnit.Framework;
using MapleStory.OpenAPI.KMS;
using MapleStory.OpenAPI.Common;

namespace MapleStory.Test.KMS.History
{
    [TestFixture]
    public class TestGetSoulPotentialHistory
    {
        private static readonly string apiKey = EnvConfig.Get("API_KEY_KMS"); // Your API Key
        private static readonly MapleStoryAPI api = new MapleStoryAPI(apiKey);

        [Test, Description("success: GetSoulPotentialHistory")]
        public async Task GetSoulPotentialHistory()
        {
            int count = 1000;
            var response = await api.GetSoulPotentialHistory(count);
            Console.WriteLine(response.ToJson());
        }

        [Test, Description("success: GetSoulPotentialHistory with date")]
        public async Task GetSoulPotentialHistory_With_Date()
        {
            int count = 1000;
            var date = new DateTime(2026, 9, 17, 0, 0, 0);
            var response = await api.GetSoulPotentialHistory(count, date);
            Console.WriteLine(response.ToJson());
        }

        // TODO 테스트 데이터 확보 후 주석 해제
        // [Test, Description("success: GetSoulPotentialHistory [with cursor]")]
        // public async Task GetSoulPotentialHistory_With_Cursor()
        // {
        //     int count = 10;
        //     var date = new DateTime(2026, 9, 17, 0, 0, 0);
        //     var response = await api.GetSoulPotentialHistory(count, date);
        //     var nextCursor = response.NextCursor;
        //     Assert.That(nextCursor, Is.Not.Null);
        //     var nextResponse = await api.GetSoulPotentialHistory(count, nextCursor);
        //     Console.WriteLine(nextResponse.ToJson());
        // }

        [Test, Description("fail: GetSoulPotentialHistory [throws OPENAPI00003 with invalid cursor]")]
        public void GetSoulPotentialHistory_With_Invalid_Cursor_Throws_OPENAPI00003()
        {
            int count = 1000;
            var invalidCursor = "invalid_cursor_123";
            var e = Assert.ThrowsAsync<MapleStoryAPIException>(async () => await api.GetSoulPotentialHistory(count, invalidCursor));
            Assert.That(e.ErrorCode, Is.EqualTo(MapleStoryAPIErrorCode.OPENAPI00003));
            Console.WriteLine($"{e.ErrorCode} {e.Message}");
        }

        [Test, Description("fail: GetSoulPotentialHistory [throws OPENAPI00004 with excessive count]")]
        public void GetSoulPotentialHistory_With_Excessive_Count_Throws_OPENAPI00004()
        {
            int count = 9999;
            var e = Assert.ThrowsAsync<MapleStoryAPIException>(async () => await api.GetSoulPotentialHistory(count));
            Assert.That(e.ErrorCode, Is.EqualTo(MapleStoryAPIErrorCode.OPENAPI00004));
            Console.WriteLine($"{e.ErrorCode} {e.Message}");
        }
    }
}
