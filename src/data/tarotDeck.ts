import { JournalEntry, SpreadOption, TarotCard, TopicId } from '../types/tarot';

export const TAROT_CARD_BACK_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCt3ZJcrm-EGuib20TmfXCcYDfRxEZsgXoRpbvSDnadjxNEBNglPO3JD4ys18xcCK3lFzy38U_J4RpLP9q1ELdf3ZNE6-c29n2ZNUcCKXW3iodd8PX5oWdh6Xdnuun_p0hH-ZWBhNH5Ntrzu8GnNBZsmxc6oKz8LmVFmpk6TCOzu1EE1Nbpf5zB8ebdj6Kt0Dx1NrKAqT8EnGrC1ql7EgSKQvT77elXkiNyofbEFy-J9odSXmW_51Kfow';

export const FEATURED_CARD_IMAGES = {
  fool: 'https://lh3.googleusercontent.com/aida/ALJJyrBau77s9gou_HvX5IPPSSPqA6y529ihpU86q9s4LSocMuZh2P8ETeSGqfrPiw1FmLp83eh2Vxwyp_nFR14dahVhplIvfwsTu7hYkh2eDbq7Qd3HE_GgyMasSTTj0gWu6_rxVvkVurn-SqKYcyhy7JAuGQoXAH2hx_6GXgyR4u8vEaEED1NkxenRNBxeRf5QBrjmqq1lr-EWDNTm5sTWk14BFDV43SvkcMs3LK1HttziFTakV9AUdlAt',
  high_priestess:
    'https://lh3.googleusercontent.com/aida/ALJJyrCGUC9UuMXy8Nsu9rvfYUEgd1bieszjL-mHBmUVXSsfS2QwFwndRN4QO1INwk6Sdim0aRYa39YxzsS7S6AdqlRrNg2ldiw1Ve_e05Fq6LqPo0Vrc__c5qsT9rh27k4fNNN57X9QkWg_hKnO7QanGQLo_e0Y7uBQ8yWSYNtuymZbD4O2K-10yiLNMh_sbIz8K_XJm5TQsfQqp7FYIVGtMRkQGELnJvOSHlU4bNN-Ho0r1bQTONTr_VobbZaeuSmbluMZLns',
  lovers:
    'https://lh3.googleusercontent.com/aida/ALJJyrBtDaelW0QSQgWwkx9bK9CdE9OHUXpKwVehkEIhcY1Jzk9aYiZ_-2Q8smWPvcaY5PW-6AI29fOvLTlK_eL92DROQ2ogODB7_chKks0jUjg1__DYZXO1rtM7LzwwC-Fka4XAcQpmFgtYldqgPN8k46vyhH8z9ZnRi3jt4XMu2ak5Y23q_jE85v0hT-eFQdhz1wFdeGHUkr2jeEjEo3U9J3b71JnpULjXu8zBp6XQdzGU5_q3y1F1C0XnKexI',
  star: 'https://lh3.googleusercontent.com/aida/ALJJyrA_kQu1naxMlzpSTqngQgqnfWw55L9pfBal315FP5ivtLy5xTCJiKKvBQ5Hgr2_Hzx5uS2uY_B9gPlvDp_cURKLqhcFIviOUMQDzF895UBPMHf2a6MBpEMwHzVtahU3HPZX8BwwKNON4kob_Ts0bWDjL-eQYYUUgyK11iUh5aVR5fcvGy_peQw_xZ5XXYTJurfLnFALkQp_Dhl2Wb0zfwunlIwGGg94XMmqjTA9q_EzMrf74BY59GDw',
  sun: 'https://lh3.googleusercontent.com/aida/ALJJyrBMMnZ-qhe_LnL_d-Sr-iXdvxg82fXGW5JRImuEc-9y4cXCOKBEjASEzyrz42BHQzT4o0l_LTA4hSbzwfsJfUxkCNZecwUbcq1enffdFiQHQcp2XyGkpt2NFPnfVqYIri1BNfdQ3bkOno7wzTAhz-j9K2_BqG22Zzf6YhqiNmFk-sZ-OcitD4wk3uao6DtdLj8PkOT2iyBkkjHflD6ZllKCZVmBwJHVJiJqTOzRJvd-y0wSz85r90xp',
  ace_cups:
    'https://lh3.googleusercontent.com/aida/ALJJyrAXGl7EONwEY1qz-A4tZiT6_Qs2Xhu3BCezBJfc6tvi1n-9dDFIlauN1nChWIzSahMC9WRy_KotGpXBlvOo9HT0dxuRHNAauA82S1mfiCqXBBNeEq-OmvEdH6k3Q2K7jhIMS33LVtAon9otwtPfYuJswLcLhFVqJgPf6ialqLbwMoklJ_BsN8h-X0gOF-VtCxGbAiU8soR8oouqfK-7On2p_usNIyF8kCwE32z2_XxUvFLGVJ5TmfvxHumCAw',
  queen_wands:
    'https://lh3.googleusercontent.com/aida/ALJJyrDZB23K4jW1ssdCgux-Ki8ClvcxG-Sl2EPV7YyPJKLKNlfjxIuoag6J4EE5g4wNusY7RnP2NrTy8yRMTQ8wEFOqJb0RbmJfy9q1it4l0J_hNLTn20BRo26Ysovd9MJp2P_A81WkMswJWxUj_JQdpltA1Ofv4kMiQspzlH5kTM8vMIJR6yZsFtKFDpR2snAEpS3MNlhVVxDnMiTxEN-49m0sKV-kxj3dLfBkTc2UDS5BZ0l0nDC3CdW-u71GO5W67w',
};

export interface TopicConfig {
  id: TopicId;
  icon: string;
  suggestions: [string, string, string];
}

export const TOPICS: TopicConfig[] = [
  {
    id: 'Tình cảm',
    icon: 'favorite',
    suggestions: [
      'Mối quan hệ này đang đi về đâu?',
      'Mình cần thay đổi điều gì để gắn kết hơn?',
      'Năng lượng tình cảm sắp tới của mình?',
    ],
  },
  {
    id: 'Học tập & Sự nghiệp',
    icon: 'work',
    suggestions: [
      'Hướng đi sự nghiệp sắp tới nên tập trung vào đâu?',
      'Điều gì đang cản trở bước tiến hiện tại của mình?',
      'Cơ hội mới nào đang chờ đón trong công việc?',
    ],
  },
  {
    id: 'Phát triển bản thân',
    icon: 'self_improvement',
    suggestions: [
      'Bài học nội tâm lớn nhất của mình lúc này là gì?',
      'Mình cần buông bỏ điều gì để nhẹ lòng hơn?',
      'Điểm mạnh nào mình đang chưa khai phá hết?',
    ],
  },
  {
    id: 'Thông điệp ngày mới',
    icon: 'wb_twilight',
    suggestions: [
      'Năng lượng chủ đạo dành cho mình hôm nay là gì?',
      'Điều gì mình nên lưu tâm khi bước vào ngày mới?',
      'Lời khuyên dịu dàng vũ trụ gửi tới mình lúc này?',
    ],
  },
];

export const SPREAD_OPTIONS: SpreadOption[] = [
  {
    id: 'one-card',
    count: 1,
    title: '1 Lá - Thông điệp nhanh',
    durationLabel: '1 phút',
    description: 'Tập trung vào một lời khuyên súc tích cho câu hỏi ngay lúc này.',
    positions: ['Thông điệp chính'],
    icon: 'playing_cards',
  },
  {
    id: 'three-timeline',
    count: 3,
    title: '3 Lá - Quá khứ • Hiện tại • Tương lai',
    durationLabel: 'Đang chọn',
    description: 'Nhìn lại cội nguồn, thực tại và hướng chuyển biến tự nhiên phía trước.',
    positions: ['Quá khứ', 'Hiện tại', 'Tương lai'],
    icon: 'view_carousel',
  },
  {
    id: 'three-advice',
    count: 3,
    title: '3 Lá - Tình huống • Trở ngại • Lời khuyên',
    durationLabel: '3 phút',
    description: 'Gỡ rối nút thắt hiện tại và tìm ra bước đi hài hòa nhất cho bạn.',
    positions: ['Tình huống', 'Trở ngại', 'Lời khuyên'],
    icon: 'explore',
  },
];

const MAJOR_ARCANA: TarotCard[] = [
  {
    id: 'fool',
    numeral: '0',
    name: 'The Fool',
    viName: 'Kẻ Khờ',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Khí',
    image: FEATURED_CARD_IMAGES.fool,
    keywords: ['Khởi đầu', 'Tự do', 'Niềm tin'],
    uprightMeaning:
      'Một chương mới tinh khôi đang mở ra trước mắt. Hãy bước đi với tâm thế cởi mở, nhẹ nhõm và tin vào sự dẫn dắt của trực giác.',
    reversedMeaning:
      'Sự do dự hoặc thiếu chuẩn bị khiến bạn chùn bước. Hãy kiểm tra lại nền tảng thực tế trước khi đưa ra quyết định lớn.',
    loveMeaning:
      'Cơ hội cho một kết nối mới mẻ, nhẹ nhàng và không bị ràng buộc bởi định kiến hay vết xước cũ.',
    careerMeaning:
      'Thời điểm phù hợp để thử nghiệm ý tưởng mới, học thêm kỹ năng lạ hoặc dấn thân vào hướng đi chưa từng thử.',
    growthMeaning:
      'Cho phép bản thân được làm người mới bắt đầu, buông bớt nỗi sợ sai để lắng nghe tiếng gọi tò mò bên trong.',
    reflectionPrompt:
      'Nếu không sợ vấp ngã, bước đi đầu tiên bạn muốn thực hiện hôm nay là gì?',
  },
  {
    id: 'magician',
    numeral: 'I',
    name: 'The Magician',
    viName: 'Nhà Ảo Thuật',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Khí',
    keywords: ['Năng lực', 'Chủ động', 'Hiện thực hóa'],
    uprightMeaning:
      'Bạn đã có đủ công cụ, tri thức và nguồn lực trong tay để biến ý định thành hành động rõ ràng.',
    reversedMeaning:
      'Năng lượng bị phân tán hoặc thiếu tự tin vào khả năng của bản thân khiến kế hoạch chậm tiến triển.',
    loveMeaning:
      'Sự thu hút đến từ chân thành và chủ động giao tiếp; hãy bày tỏ điều bạn mong muốn thay vì im lặng chờ đợi.',
    careerMeaning:
      'Đây là lúc trình bày ý tưởng, nắm bắt dự án trọng tâm và thể hiện năng lực chuyên môn sắc bén.',
    growthMeaning:
      'Nhận diện sức mạnh sáng tạo của chính mình và gom sự tập trung về một mục tiêu cụ thể.',
    reflectionPrompt:
      'Nguồn lực sẵn có nào bạn đang bỏ quên mà có thể sử dụng ngay hôm nay?',
  },
  {
    id: 'high_priestess',
    numeral: 'II',
    name: 'The High Priestess',
    viName: 'Nữ Tư Tế',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Nước',
    image: FEATURED_CARD_IMAGES.high_priestess,
    keywords: ['Trực giác', 'Tĩnh lặng', 'Bí ẩn'],
    uprightMeaning:
      'Câu trả lời bạn tìm kiếm không nằm ở sự ồn ào bên ngoài mà ẩn sâu trong khoảng lặng nội tâm và trực giác nhạy bén.',
    reversedMeaning:
      'Bạn đang phớt lờ tiếng nói bên trong hoặc để quá nhiều ý kiến xung quanh làm nhiễu loạn cảm nhận thật.',
    loveMeaning:
      'Cần thêm thời gian quan sát tinh tế và thấu hiểu những cảm xúc chưa thể nói thành lời giữa hai người.',
    careerMeaning:
      'Hãy nghiên cứu kỹ thông tin hậu trường trước khi hành động; chưa cần vội công bố kế hoạch lúc này.',
    growthMeaning:
      'Thực hành tĩnh tâm, viết nhật ký giấc mơ hoặc dành thời gian một mình để kết nối với tri thức sâu thẳm.',
    reflectionPrompt:
      'Điều gì trực giác của bạn đã mách bảo từ lâu nhưng bạn vẫn chưa thừa nhận?',
  },
  {
    id: 'empress',
    numeral: 'III',
    name: 'The Empress',
    viName: 'Nữ Hoàng',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Đất',
    keywords: ['Nuôi dưỡng', 'Trù phú', 'Dịu dàng'],
    uprightMeaning:
      'Giai đoạn sinh sôi, sáng tạo và đón nhận sự chăm sóc dịu dàng cả về tinh thần lẫn đời sống vật chất.',
    reversedMeaning:
      'Bạn đang cho đi quá nhiều mà quên chăm sóc khu vườn tâm hồn của chính mình, dẫn đến cảm giác cạn năng lượng.',
    loveMeaning:
      'Tình cảm ấm áp, ân cần và giàu sự quan tâm chăm chút cho đời sống chung.',
    careerMeaning:
      'Những dự án sáng tạo, nghệ thuật hoặc xây dựng cộng đồng đang bước vào độ chín và nảy nở kết quả.',
    growthMeaning:
      'Đối xử với bản thân bằng sự kiên nhẫn và bao dung như cách chăm một hạt mầm đang lớn.',
    reflectionPrompt:
      'Hôm nay bạn có thể làm điều gì nhỏ bé để nuôi dưỡng lại năng lượng cho chính mình?',
  },
  {
    id: 'emperor',
    numeral: 'IV',
    name: 'The Emperor',
    viName: 'Hoàng Đế',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Lửa',
    keywords: ['Trật tự', 'Vững vàng', 'Ranh giới'],
    uprightMeaning:
      'Sự ổn định đến từ kỷ luật tự giác, tư duy mạch lạc và khả năng thiết lập ranh giới lành mạnh.',
    reversedMeaning:
      'Sự cứng nhắc quá mức hoặc cảm giác mất kiểm soát trước những biến động bất ngờ.',
    loveMeaning:
      'Cần sự tin cậy, cam kết rõ ràng và lắng nghe nhau thay vì giữ cái tôi quá cao.',
    careerMeaning:
      'Hãy hệ thống hóa quy trình làm việc, lập kế hoạch dài hạn và đảm nhận vai trò dẫn dắt một cách điềm tĩnh.',
    growthMeaning:
      'Xây dựng thói quen bền vững để bảo vệ sự bình yên và thời gian quý giá của bạn.',
    reflectionPrompt:
      'Ranh giới nào bạn cần đặt ra rõ ràng hơn để bảo vệ năng lượng của bản thân?',
  },
  {
    id: 'hierophant',
    numeral: 'V',
    name: 'The Hierophant',
    viName: 'Giáo Hoàng',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Đất',
    keywords: ['Tri thức', 'Giá trị', 'Đồng hành'],
    uprightMeaning:
      'Tìm về những giá trị cốt lõi, học hỏi từ người đi trước hoặc xây dựng nền tảng đạo đức vững chắc.',
    reversedMeaning:
      'Đã đến lúc đặt câu hỏi với những khuôn mẫu cũ không còn phù hợp với con người hiện tại của bạn.',
    loveMeaning:
      'Mối quan hệ coi trọng sự đồng điệu về quan điểm sống, niềm tin và sự gắn bó lâu dài.',
    careerMeaning:
      'Học hỏi từ mentor, hoàn thiện chứng chỉ chuyên môn hoặc làm việc theo chuẩn mực uy tín.',
    growthMeaning:
      'Chọn lọc những lời khuyên thực sự có giá trị và tự viết nên nguyên tắc sống của riêng mình.',
    reflectionPrompt:
      'Niềm tin hay giá trị nào là la bàn vững vàng nhất dẫn đường cho bạn lúc này?',
  },
  {
    id: 'lovers',
    numeral: 'VI',
    name: 'The Lovers',
    viName: 'Tình Nhân',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Khí',
    image: FEATURED_CARD_IMAGES.lovers,
    keywords: ['Hòa hợp', 'Lựa chọn', 'Giá trị'],
    uprightMeaning:
      'Sự đồng điệu sâu sắc và một lựa chọn xuất phát từ trái tim chân thành, thống nhất với giá trị bạn theo đuổi.',
    reversedMeaning:
      'Sự chênh vênh giữa lý trí và cảm xúc, hoặc bạn đang đứng trước một lựa chọn chưa thật sự đồng thuận với giá trị cốt lõi của bản thân.',
    loveMeaning:
      'Khoảng lặng giúp cả hai chậm lại, lắng nghe nhu cầu thật và tự hòa giải những hoài nghi bên trong trước khi tìm sự hòa hợp.',
    careerMeaning:
      'Cần đưa ra quyết định hợp tác hoặc hướng đi nghề nghiệp dựa trên điều bạn thực sự coi trọng lâu dài.',
    growthMeaning:
      'Chấp nhận trọn vẹn các mặt sáng tối trong mình để không phải đánh đổi sự chân thật lấy sự vừa lòng tạm thời.',
    reflectionPrompt:
      'Nếu không còn nỗi sợ làm phật lòng người khác, điều trái tim mình thực sự mong muốn lúc này là gì?',
  },
  {
    id: 'chariot',
    numeral: 'VII',
    name: 'The Chariot',
    viName: 'Cỗ Xe',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Nước',
    keywords: ['Ý chí', 'Tiến bước', 'Làm chủ'],
    uprightMeaning:
      'Khi kiểm soát được những xung đột nội tâm, bạn sẽ có đủ động lực và bản lĩnh để bứt phá về phía trước.',
    reversedMeaning:
      'Cảm giác vội vàng, mất phương hướng hoặc cố ép mọi thứ diễn ra khi tâm trí chưa sẵn sàng.',
    loveMeaning:
      'Cả hai cần cùng hướng về một mục tiêu chung thay vì kéo nhau theo hai nhịp độ trái ngược.',
    careerMeaning:
      'Giai đoạn thuận lợi để vượt qua trở ngại cạnh tranh nhờ sự quyết đoán và tập trung cao độ.',
    growthMeaning:
      'Biến cảm xúc mạnh mẽ thành nhiên liệu kỷ luật thay vì để chúng chi phối tay lái cuộc đời.',
    reflectionPrompt:
      'Hai luồng suy nghĩ trái ngược nào trong bạn cần được dung hòa để bạn tiến bước?',
  },
  {
    id: 'strength',
    numeral: 'VIII',
    name: 'Strength',
    viName: 'Sức Mạnh',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Lửa',
    keywords: ['Kiên nhẫn', 'Dịu dàng', 'Bản lĩnh'],
    uprightMeaning:
      'Sức mạnh đích thực không đến từ sự gồng cứng mà từ lòng can đảm mềm mại, sự kiên nhẫn và tự chủ.',
    reversedMeaning:
      'Sự nghi ngờ bản thân hoặc kiệt sức âm thầm khiến bạn dễ phản ứng nóng vội hơn thường lệ.',
    loveMeaning:
      'Sự thấu cảm và kiên nhẫn lắng nghe sẽ hóa giải những bất đồng tưởng chừng khó nói.',
    careerMeaning:
      'Xử lý áp lực bằng thái độ bình tĩnh và bền bỉ sẽ mang lại uy tín bền vững hơn sự vội vã.',
    growthMeaning:
      'Ôm ấp phần mong manh hay nóng nảy của bản thân bằng lòng trắc ẩn thay vì tự phán xét.',
    reflectionPrompt:
      'Tình huống nào hiện tại cần sự mềm mỏng và kiên nhẫn thay vì cố gắng kiểm soát?',
  },
  {
    id: 'hermit',
    numeral: 'IX',
    name: 'The Hermit',
    viName: 'Ẩn Sĩ',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Đất',
    keywords: ['Chiêm nghiệm', 'Độc lập', 'Ánh sáng'],
    uprightMeaning:
      'Tạm lùi một bước khỏi nhịp sống hối hả để soi chiếu nội tâm và tìm thấy ngọn đèn chỉ đường của riêng mình.',
    reversedMeaning:
      'Thu mình quá lâu thành cô lập, hoặc sợ đối diện với khoảng tĩnh lặng cần thiết để chữa lành.',
    loveMeaning:
      'Khoảng không gian riêng tư lành mạnh giúp mỗi người hiểu rõ giá trị mình mang vào mối quan hệ.',
    careerMeaning:
      'Thời điểm tốt để làm việc chuyên sâu, nghiên cứu độc lập và đánh giá lại lộ trình dài hạn.',
    growthMeaning:
      'Đừng ngại những quãng lặng; chính trong cô tịch, tiếng nói minh triết của bạn mới vang lên rõ nhất.',
    reflectionPrompt:
      'Nếu tắt hết tiếng ồn xung quanh trong 30 phút hôm nay, bạn muốn hỏi bản thân điều gì?',
  },
  {
    id: 'wheel_of_fortune',
    numeral: 'X',
    name: 'Wheel of Fortune',
    viName: 'Bánh Xe Số Phận',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Lửa',
    keywords: ['Chuyển giao', 'Chu kỳ', 'Cơ hội'],
    uprightMeaning:
      'Vòng quay đổi thay đang mở ra một bước ngoặt mới. Sự linh hoạt sẽ giúp bạn đón đúng nhịp gió thuận.',
    reversedMeaning:
      'Cảm giác chững lại hoặc níu giữ những thói quen cũ khiến bạn khó thích nghi với chu kỳ mới.',
    loveMeaning:
      'Mối quan hệ bước sang một giai đoạn chuyển mình bất ngờ; hãy cởi mở với sự thay đổi tự nhiên.',
    careerMeaning:
      'Cơ hội bất ngờ xuất hiện thông qua những cuộc gặp gỡ hoặc sự thay đổi bối cảnh bên ngoài.',
    growthMeaning:
      'Chấp nhận tính vô thường của mọi giai đoạn: không có khó khăn nào đứng yên mãi mãi.',
    reflectionPrompt:
      'Sự thay đổi nào đang gõ cửa cuộc sống bạn và bạn muốn đón nhận nó ra sao?',
  },
  {
    id: 'justice',
    numeral: 'XI',
    name: 'Justice',
    viName: 'Công Lý',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Khí',
    keywords: ['Công bằng', 'Minh bạch', 'Trách nhiệm'],
    uprightMeaning:
      'Mọi việc dần trở nên rõ ràng theo đúng quy luật nhân quả. Hãy trung thực với chính mình và cân nhắc công tâm.',
    reversedMeaning:
      'Sự thiên vị, né tránh trách nhiệm hoặc thiếu minh bạch đang tạo ra cảm giác bất an.',
    loveMeaning:
      'Cần sự sòng phẳng về cảm xúc, tôn trọng lẫn nhau và chia sẻ công bằng trong mối quan hệ.',
    careerMeaning:
      'Hợp đồng, thỏa thuận hoặc đánh giá công việc đòi hỏi sự chuẩn xác, rõ ràng từng điều khoản.',
    growthMeaning:
      'Nhìn thẳng vào phần trách nhiệm của bản thân trong mọi tình huống để giành lại quyền chủ động.',
    reflectionPrompt:
      'Đâu là sự thật khách quan nhất mà bạn cần nhìn nhận thẳng thắn vào lúc này?',
  },
  {
    id: 'hanged_man',
    numeral: 'XII',
    name: 'The Hanged Man',
    viName: 'Người Treo Ngược',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Nước',
    keywords: ['Góc nhìn mới', 'Tạm dừng', 'Buông chấp'],
    uprightMeaning:
      'Một khoảng dừng có chủ ý không phải là thụt lùi, mà là cơ hội lật ngược góc nhìn để thấy lối thoát mới.',
    reversedMeaning:
      'Sự trì hoãn kéo dài vô ích hoặc hy sinh quá mức mà không nhận ra mình vẫn có quyền lựa chọn.',
    loveMeaning:
      'Ngưng thúc ép kết quả; hãy thử đặt mình vào góc nhìn của người kia để hiểu điều họ đang trải qua.',
    careerMeaning:
      'Khi dự án gặp nút thắt, hãy tạm lùi lại tìm phương pháp tiếp cận hoàn toàn khác thay vì cố đâm đầu.',
    growthMeaning:
      'Buông bỏ kỳ vọng kiểm soát thời điểm để tâm trí được mở rộng sang những khả năng mới.',
    reflectionPrompt:
      'Nếu nhìn vấn đề hiện tại theo chiều ngược lại, bạn thấy điều gì thay đổi?',
  },
  {
    id: 'death',
    numeral: 'XIII',
    name: 'Death',
    viName: 'Cái Chết — Chuyển Hóa',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Nước',
    keywords: ['Khép lại', 'Tái sinh', 'Chuyển hóa'],
    uprightMeaning:
      'Một chu kỳ cũ đã hoàn thành sứ mệnh và cần được khép lại dứt khoát để nhường chỗ cho sự tái sinh.',
    reversedMeaning:
      'Sự níu kéo quá khứ hoặc nỗi sợ thay đổi đang làm kéo dài quá trình chuyển hóa tự nhiên.',
    loveMeaning:
      'Chuyển từ hình thái cũ sang một trạng thái trưởng thành hơn, hoặc thanh thản rời khỏi điều không còn phù hợp.',
    careerMeaning:
      'Kết thúc một vai trò, thói quen làm việc cũ để mở đường cho hướng phát triển mới mẻ.',
    growthMeaning:
      'Dũng cảm nói lời tạm biệt với phiên bản cũ đã chật chội so với con người bạn hôm nay.',
    reflectionPrompt:
      'Điều gì đã hoàn thành vai trò của nó và sẵn sàng được bạn nhẹ nhàng buông xuống?',
  },
  {
    id: 'temperance',
    numeral: 'XIV',
    name: 'Temperance',
    viName: 'Tiết Độ',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Lửa',
    keywords: ['Cân bằng', 'Hài hòa', 'Chữa lành'],
    uprightMeaning:
      'Nghệ thuật pha trộn những thái cực thành sự bình yên. Mọi thứ đang dần đi vào quỹ đạo điều độ và bền vững.',
    reversedMeaning:
      'Nhịp sống mất cân bằng, thái quá hoặc thiếu kiên nhẫn khiến tâm trí dễ xáo trộn.',
    loveMeaning:
      'Sự dung hòa nhịp điệu giữa hai cá tính khác biệt thông qua đối thoại nhẹ nhàng và tôn trọng.',
    careerMeaning:
      'Phân bổ lại thời gian giữa công việc và nghỉ ngơi, kết hợp hài hòa giữa sáng tạo và kỷ luật.',
    growthMeaning:
      'Tìm lại điểm cân bằng vàng của riêng bạn mà không chạy theo sự cực đoan.',
    reflectionPrompt:
      'Lĩnh vực nào trong cuộc sống của bạn đang cần được điều chỉnh nhẹ lại cho hài hòa?',
  },
  {
    id: 'devil',
    numeral: 'XV',
    name: 'The Devil',
    viName: 'Ác Quỷ — Ràng Buộc',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Đất',
    keywords: ['Ràng buộc', 'Cám dỗ', 'Tỉnh thức'],
    uprightMeaning:
      'Lá bài soi chiếu những thói quen, nỗi sợ hay sự lệ thuộc vô hình đang giữ chân bạn — nhưng sợi xích ấy vốn lỏng lẻo nếu bạn chọn bước ra.',
    reversedMeaning:
      'Khoảnh khắc tỉnh thức và bắt đầu tháo gỡ những ràng buộc cảm xúc hoặc thói quen không lành mạnh.',
    loveMeaning:
      'Nhận diện sự gắn bó vì sợ cô đơn hay kiểm soát nhau thay vì tình yêu tự do và tin tưởng.',
    careerMeaning:
      'Cẩn trọng trước áp lực danh lợi hoặc môi trường làm việc khiến bạn đánh mất ranh giới cá nhân.',
    growthMeaning:
      'Nhìn thẳng vào phần bóng tối và ham muốn của mình mà không trốn chạy để lấy lại tự do nội tâm.',
    reflectionPrompt:
      'Thói quen hoặc nỗi sợ nào đang giữ bạn ở lại trong một tình huống bạn biết mình đã vượt qua?',
  },
  {
    id: 'tower',
    numeral: 'XVI',
    name: 'The Tower',
    viName: 'Tòa Tháp',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Lửa',
    keywords: ['Thức tỉnh', 'Đột phá', 'Sự thật'],
    uprightMeaning:
      'Một sự kiện hoặc nhận thức bất ngờ làm sụp đổ những ảo tưởng mong manh, để lộ nền tảng chân thật hơn.',
    reversedMeaning:
      'Bạn đang cảm nhận sự rung lắc bên trong nhưng vẫn cố gắng trì hoãn một thay đổi tất yếu.',
    loveMeaning:
      'Những điều giấu kín cần được nói ra để mối quan hệ xây lại trên nền tảng thành thật.',
    careerMeaning:
      'Biến động bất ngờ buộc bạn phải thoát khỏi vùng an toàn cũ kỹ và tái cấu trúc kế hoạch.',
    growthMeaning:
      'Sau cơn giông làm sạch bầu trời, bạn được giải phóng khỏi những cấu trúc vốn không bền vững.',
    reflectionPrompt:
      'Ảo tưởng hay vỏ bọc nào nếu rơi xuống lúc này sẽ giúp bạn nhẹ nhõm và thật hơn?',
  },
  {
    id: 'star',
    numeral: 'XVII',
    name: 'The Star',
    viName: 'Ngôi Sao',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Khí',
    image: FEATURED_CARD_IMAGES.star,
    keywords: ['Hy vọng', 'Chữa lành', 'Bình yên'],
    uprightMeaning:
      'Sau những xáo trộn, nguồn năng lượng dịu dàng đang chữa lành và dẫn lối bạn đến sự bình an, niềm tin trong sáng.',
    reversedMeaning:
      'Cảm giác hụt hẫng hoặc tạm thời mất kết nối với niềm hy vọng trước khi ánh sáng trở lại.',
    loveMeaning:
      'Mối quan hệ được nuôi dưỡng bằng sự chân thành, tin tưởng và lòng bao dung tự nhiên.',
    careerMeaning:
      'Cảm hứng sáng tạo và định hướng dài hạn trở nên rõ nét, mang lại niềm tin vào con đường bạn chọn.',
    growthMeaning:
      'Tin vào quá trình hồi phục chậm rãi của chính mình; bạn đang đi đúng hướng dù từng bước còn khẽ.',
    reflectionPrompt:
      'Điều nhỏ bé nào mang lại cho bạn cảm giác bình yên và hy vọng nhất trong tuần này?',
  },
  {
    id: 'moon',
    numeral: 'XVIII',
    name: 'The Moon',
    viName: 'Mặt Trăng',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Nước',
    keywords: ['Tiềm thức', 'Mơ hồ', 'Nhạy cảm'],
    uprightMeaning:
      'Màn sương của cảm xúc và tiềm thức khiến mọi thứ chưa hoàn toàn rõ ràng. Đừng vội kết luận khi tâm trạng đang dao động.',
    reversedMeaning:
      'Những hiểu lầm hoặc nỗi bất an mơ hồ đang dần tan đi, nhường chỗ cho sự sáng tỏ.',
    loveMeaning:
      'Nỗi lo âu từ quá khứ có thể khiến bạn suy diễn nhiều hơn thực tế; hãy chia sẻ nhẹ nhàng thay vì đoán định.',
    careerMeaning:
      'Kiểm chứng kỹ dữ kiện trước khi quyết định, tránh hành động theo nỗi sợ hoặc tin đồn chưa rõ.',
    growthMeaning:
      'Đi qua vùng tối của cảm xúc với sự quan sát bình tĩnh, phân biệt trực giác thật với nỗi lo âu.',
    reflectionPrompt:
      'Nỗi bận tâm hiện tại đến từ thực tế trước mắt hay từ ký ức cũ đang vọng lại?',
  },
  {
    id: 'sun',
    numeral: 'XIX',
    name: 'The Sun',
    viName: 'Mặt Trời',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Lửa',
    image: FEATURED_CARD_IMAGES.sun,
    keywords: ['Rạng rỡ', 'Rõ ràng', 'Thành công'],
    uprightMeaning:
      'Ánh sáng của sự minh bạch, niềm vui thuần khiết và thành quả xứng đáng đang chiếu rọi vào hành trình của bạn.',
    reversedMeaning:
      'Niềm vui bị che mờ bởi sự tự ti hoặc kỳ vọng quá khắt khe vào sự hoàn hảo.',
    loveMeaning:
      'Sự ấm áp, cởi mở và những khoảnh khắc hạnh phúc giản dị, rạng rỡ bên nhau.',
    careerMeaning:
      'Thành tựu được ghi nhận rõ ràng, tinh thần làm việc hứng khởi và tràn đầy sinh lực.',
    growthMeaning:
      'Cho phép bản thân tận hưởng niềm vui hiện tại mà không cần phải phòng thủ quá mức.',
    reflectionPrompt:
      'Bạn có thể chia sẻ nguồn năng lượng tích cực nào cho chính mình và người xung quanh hôm nay?',
  },
  {
    id: 'judgement',
    numeral: 'XX',
    name: 'Judgement',
    viName: 'Phán Xét — Thức Tỉnh',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Lửa',
    keywords: ['Thức tỉnh', 'Tha thứ', 'Tiếng gọi'],
    uprightMeaning:
      'Tiếng gọi nội tâm mời bạn nhìn lại chặng đường đã qua, tha thứ cho bản thân và bước lên một nấc thang mới.',
    reversedMeaning:
      'Sự tự chỉ trích quá gắt gao khiến bạn chần chừ không dám đáp lại tiếng gọi đổi mới.',
    loveMeaning:
      'Cơ hội làm mới cam kết hoặc khép lại những trách móc cũ bằng sự thấu hiểu sâu hơn.',
    careerMeaning:
      'Tìm thấy ý nghĩa thực sự đằng sau công việc hoặc đưa ra quyết định mang tính bước ngoặt.',
    growthMeaning:
      'Rút kinh nghiệm từ quá khứ mà không mang theo gánh nặng tự trách vào tương lai.',
    reflectionPrompt:
      'Điều gì trong quá khứ bạn sẵn sàng tha thứ cho chính mình để nhẹ bước đi tiếp?',
  },
  {
    id: 'world',
    numeral: 'XXI',
    name: 'The World',
    viName: 'Thế Giới',
    suit: 'major',
    suitLabel: 'Bộ Ẩn Chính',
    element: 'Đất',
    keywords: ['Trọn vẹn', 'Hoàn thành', 'Hội nhập'],
    uprightMeaning:
      'Một vòng tròn hành trình khép lại viên mãn. Bạn đã tích hợp đủ bài học để mở ra chân trời rộng lớn hơn.',
    reversedMeaning:
      'Còn một mảnh ghép nhỏ chưa được hoàn tất khiến bạn chưa cảm thấy trọn vẹn để bước sang chương mới.',
    loveMeaning:
      'Cảm giác an yên, đủ đầy và đồng hành sâu sắc như tìm thấy thế giới bình yên bên nhau.',
    careerMeaning:
      'Hoàn thành cột mốc quan trọng, mở rộng tầm nhìn quốc tế hoặc đạt được sự công nhận rộng rãi.',
    growthMeaning:
      'Ăn mừng những bước trưởng thành bạn đã đi qua trước khi bắt đầu chu kỳ tiếp theo.',
    reflectionPrompt:
      'Thành quả hay bài học trọn vẹn nhất bạn muốn ghi nhận cho chính mình từ hành trình vừa qua là gì?',
  },
];

interface MinorTemplate {
  rank: string;
  numeral: string;
  viRank: string;
  keywords: [string, string, string];
  upright: string;
  reversed: string;
  reflection: string;
}

const SUIT_META = {
  wands: {
    suit: 'wands' as const,
    suitLabel: 'Bộ Gậy (Wands)',
    viSuit: 'Gậy',
    element: 'Lửa',
    themeLove: 'nhiệt huyết, sự chủ động và ngọn lửa gắn kết tự nhiên',
    themeCareer: 'đam mê sáng tạo, động lực hành động và tinh thần tiên phong',
    themeGrowth: 'lòng can đảm, nguồn cảm hứng và sức sống bên trong bạn',
  },
  cups: {
    suit: 'cups' as const,
    suitLabel: 'Bộ Cốc (Cups)',
    viSuit: 'Cốc',
    element: 'Nước',
    themeLove: 'cảm xúc chân thành, sự rung động và khả năng lắng nghe trái tim',
    themeCareer: 'sự đồng cảm trong hợp tác, cảm hứng nghệ thuật và niềm vui nghề nghiệp',
    themeGrowth: 'đời sống nội tâm, lòng trắc ẩn và quá trình chữa lành cảm xúc',
  },
  swords: {
    suit: 'swords' as const,
    suitLabel: 'Bộ Kiếm (Swords)',
    viSuit: 'Kiếm',
    element: 'Khí',
    themeLove: 'sự thẳng thắn trong giao tiếp, ranh giới rõ ràng và thấu hiểu lý trí',
    themeCareer: 'tư duy chiến lược, khả năng phân tích sắc bén và quyết định dứt khoát',
    themeGrowth: 'sự tỉnh táo, nhận thức sáng rõ và vượt qua những suy nghĩ rối bời',
  },
  pentacles: {
    suit: 'pentacles' as const,
    suitLabel: 'Bộ Tiền (Pentacles)',
    viSuit: 'Tiền',
    element: 'Đất',
    themeLove: 'sự tin cậy, chăm sóc thiết thực và nền tảng gắn bó bền vững',
    themeCareer: 'năng lực thực tế, thành quả hữu hình, tài chính và sự kiên trì từng bước',
    themeGrowth: 'tính kỷ luật, chăm sóc sức khỏe thể chất và giá trị tự thân vững chãi',
  },
};

const MINOR_TEMPLATES: MinorTemplate[] = [
  {
    rank: 'Ace',
    numeral: 'I',
    viRank: 'Át',
    keywords: ['Khởi nguồn', 'Tinh khiết', 'Tiềm năng'],
    upright: 'Một hạt mầm năng lượng mới vừa nảy nở, mang theo cơ hội thuần khiết và đầy sức sống.',
    reversed: 'Dòng năng lượng mới đang bị nghẽn lại hoặc bạn còn e dè chưa dám đón nhận.',
    reflection: 'Cơ hội mới nào đang gõ cửa mà bạn chỉ cần mở lòng một chút để chạm tới?',
  },
  {
    rank: 'Two',
    numeral: 'II',
    viRank: 'Hai',
    keywords: ['Lựa chọn', 'Cân nhắc', 'Tầm nhìn'],
    upright: 'Bạn đang đứng trước hai hướng đi hoặc tìm kiếm sự phối hợp nhịp nhàng trước khi bước tiếp.',
    reversed: 'Sự lưỡng lự kéo dài khiến bạn bỏ lỡ nhịp thuận hoặc mất cân đối trong ưu tiên.',
    reflection: 'Nếu chọn một hướng đi rõ ràng ngay tuần này, ưu tiên số một của bạn là gì?',
  },
  {
    rank: 'Three',
    numeral: 'III',
    viRank: 'Ba',
    keywords: ['Mở rộng', 'Hợp tác', 'Thành quả đầu'],
    upright: 'Những nỗ lực ban đầu bắt đầu kết nối với xung quanh và cho thấy tín hiệu phát triển tích cực.',
    reversed: 'Thiếu sự đồng bộ trong phối hợp hoặc kỳ vọng chưa khớp với thực tế hiện tại.',
    reflection: 'Ai là người bạn có thể chia sẻ hoặc đồng hành để nhân rộng giá trị này?',
  },
  {
    rank: 'Four',
    numeral: 'IV',
    viRank: 'Bốn',
    keywords: ['Ổn định', 'Nền tảng', 'Nghỉ ngơi'],
    upright: 'Khoảng lặng cần thiết để củng cố nền tảng vững chắc, gìn giữ bình yên và trân trọng điều đang có.',
    reversed: 'Sự bám víu vào vùng an toàn hoặc cảm giác chững lại vì ngại thay đổi.',
    reflection: 'Điều gì tạo nên cảm giác an toàn lành mạnh nhất cho bạn ở thời điểm hiện tại?',
  },
  {
    rank: 'Five',
    numeral: 'V',
    viRank: 'Năm',
    keywords: ['Thử thách', 'Va chạm', 'Trưởng thành'],
    upright: 'Một chút cọ xát hay thử thách xuất hiện để bạn rèn bản lĩnh và nhìn rõ điều gì thực sự quan trọng.',
    reversed: 'Căng thẳng đang dần hạ nhiệt; đây là lúc chọn sự hòa giải thay vì tiếp tục đối đầu.',
    reflection: 'Thử thách này đang giúp bạn rèn luyện phẩm chất quý giá nào ở bản thân?',
  },
  {
    rank: 'Six',
    numeral: 'VI',
    viRank: 'Sáu',
    keywords: ['Hài hòa', 'Chuyển tiếp', 'Sẻ chia'],
    upright: 'Dòng chảy cân bằng trở lại, mang theo sự công nhận, hỗ trợ và bước chuyển êm ái.',
    reversed: 'Cảm giác cho và nhận chưa tương xứng hoặc tâm trí còn vương vấn chuyện đã qua.',
    reflection: 'Bạn muốn trao đi và đón nhận sự tử tế theo cách cân bằng nào hơn?',
  },
  {
    rank: 'Seven',
    numeral: 'VII',
    viRank: 'Bảy',
    keywords: ['Kiên định', 'Đánh giá', 'Chiều sâu'],
    upright: 'Bạn cần giữ vững lập trường, kiên trì chăm chút hoặc nhìn thấu bản chất vấn đề trước khi quyết định.',
    reversed: 'Mất kiên nhẫn, tự nghi ngờ hoặc dễ bị lung lay bởi tác động nhất thời từ bên ngoài.',
    reflection: 'Điều gì xứng đáng để bạn kiên trì bảo vệ dù chưa thấy kết quả ngay lập tức?',
  },
  {
    rank: 'Eight',
    numeral: 'VIII',
    viRank: 'Tám',
    keywords: ['Chuyển động', 'Chuyên tâm', 'Bứt phá'],
    upright: 'Nhịp độ tăng tốc rõ rệt nhờ sự rèn luyện tập trung và khả năng hành động mạch lạc.',
    reversed: 'Cảm giác bị kẹt trong vòng lặp cũ hoặc vội vã đốt cháy giai đoạn.',
    reflection: 'Thói quen nhỏ nào nếu duy trì đều đặn mỗi ngày sẽ tạo ra bước tiến rõ rệt nhất?',
  },
  {
    rank: 'Nine',
    numeral: 'IX',
    viRank: 'Chín',
    keywords: ['Bền bỉ', 'Trưởng thành', 'Gần đích'],
    upright: 'Sau chặng đường dài tích lũy kinh nghiệm, bạn đang đứng rất gần điểm chín của sự việc.',
    reversed: 'Căng thẳng tích tụ hoặc tâm lý phòng vệ quá cao khiến bạn khó tận hưởng thành quả.',
    reflection: 'Bạn có thể tin tưởng vào sức bền của mình và cho phép bản thân thả lỏng một chút không?',
  },
  {
    rank: 'Ten',
    numeral: 'X',
    viRank: 'Mười',
    keywords: ['Hoàn tất', 'Đỉnh chu kỳ', 'Chuyển giao'],
    upright: 'Một chu kỳ chạm tới độ đầy đủ nhất—hoặc đã đến lúc san sẻ gánh nặng để khép lại trọn vẹn.',
    reversed: 'Cảm giác quá tải khi ôm đồm quá nhiều trách nhiệm một mình.',
    reflection: 'Gánh nặng nào không thuộc về mình mà bạn có thể nhẹ nhàng đặt xuống?',
  },
  {
    rank: 'Page',
    numeral: 'P',
    viRank: 'Tiểu Đồng',
    keywords: ['Tò mò', 'Tin tức', 'Học hỏi'],
    upright: 'Tâm thế ham học hỏi, cởi mở đón tin vui và những phát hiện tươi mới đầy hứng thú.',
    reversed: 'Ý tưởng còn non nớt, thiếu tập trung hoặc dễ nản khi gặp chi tiết phức tạp.',
    reflection: 'Điều mới mẻ nào đang khơi gợi sự tò mò hồn nhiên trong bạn lúc này?',
  },
  {
    rank: 'Knight',
    numeral: 'N',
    viRank: 'Kỵ Sĩ',
    keywords: ['Hành động', 'Nhiệt thành', 'Dấn thân'],
    upright: 'Nguồn năng lượng chuyển động mạnh mẽ, sẵn sàng theo đuổi mục tiêu với tinh thần dứt khoát.',
    reversed: 'Sự hấp tấp thiếu cân nhắc hoặc động lực lên xuống thất thường.',
    reflection: 'Bạn cần giữ tốc độ như thế nào để vừa tiến xa vừa không đánh mất sự tỉnh táo?',
  },
  {
    rank: 'Queen',
    numeral: 'Q',
    viRank: 'Hoàng Hậu',
    keywords: ['Tự chủ', 'Sức hút', 'Nuôi dưỡng'],
    upright: 'Sự chín chắn từ bên trong tạo nên sức hút tự nhiên, ấm áp và bản lĩnh làm chủ năng lượng của mình.',
    reversed: 'Mất kết nối với sự tự tin vốn có hoặc dồn quá nhiều cảm xúc vào việc làm hài lòng xung quanh.',
    reflection: 'Điểm mạnh nào của bản thân khiến bạn tự hào nhất khi thể hiện ra ngoài một cách tự nhiên?',
  },
  {
    rank: 'King',
    numeral: 'K',
    viRank: 'Quốc Vương',
    keywords: ['Làm chủ', 'Tầm nhìn', 'Vững chãi'],
    upright: 'Năng lượng lãnh đạo điềm đạm, tầm nhìn xa và khả năng dẫn dắt tình huống bằng kinh nghiệm vững vàng.',
    reversed: 'Áp lực phải luôn mạnh mẽ hoặc xu hướng kiểm soát quá chặt khiến người khác khó lại gần.',
    reflection: 'Nếu hành động như phiên bản trưởng thành và vững vàng nhất của chính mình, bạn sẽ chọn cách nào?',
  },
];

function buildMinorSuit(suitKey: keyof typeof SUIT_META): TarotCard[] {
  const meta = SUIT_META[suitKey];
  return MINOR_TEMPLATES.map((tpl) => {
    const id = `${tpl.rank.toLowerCase()}_${suitKey}`;
    let image: string | undefined;
    if (id === 'ace_cups') image = FEATURED_CARD_IMAGES.ace_cups;
    if (id === 'queen_wands') image = FEATURED_CARD_IMAGES.queen_wands;

    let uprightMeaning = `${tpl.upright} Trong năng lượng của ${meta.suitLabel} (nguyên tố ${meta.element}), lá bài nhấn mạnh ${meta.themeGrowth}.`;
    let reversedMeaning = `${tpl.reversed} Hãy dành thời gian điều hòa lại nhịp độ của yếu tố ${meta.element} trong chính bạn.`;
    let loveMeaning = `Trong tình cảm, lá bài gợi mở về ${meta.themeLove}.`;
    let careerMeaning = `Trong công việc và học tập, lá bài nhấn mạnh ${meta.themeCareer}.`;
    let growthMeaning = `Trên hành trình phát triển bản thân, thông điệp cốt lõi là ${meta.themeGrowth}.`;
    let keywords = tpl.keywords;

    if (id === 'ace_cups') {
      keywords = ['Cảm xúc mới', 'Yêu thương', 'Sáng tạo'];
      uprightMeaning =
        'Một dòng chảy cảm xúc dạt dào, tinh khôi và đầy yêu thương đang chạm ngõ trái tim bạn.';
      reversedMeaning =
        'Cảm xúc đang bị dồn nén hoặc bạn còn e ngại mở lòng vì những tổn thương cũ.';
      loveMeaning =
        'Khởi đầu ngọt ngào hoặc sự hồi sinh cảm xúc yêu thương chân thành trong mối quan hệ.';
    } else if (id === 'queen_wands') {
      keywords = ['Tự tin', 'Sức hút', 'Độc lập'];
      uprightMeaning =
        'Nguồn năng lượng ấm áp, tự tin và bản lĩnh giúp bạn thu hút những cơ hội và kết nối tốt đẹp.';
      reversedMeaning =
        'Sự mệt mỏi hoặc nghi ngờ giá trị bản thân khiến ngọn lửa nhiệt huyết tạm lắng xuống.';
      loveMeaning =
        'Sự thu hút tự nhiên khi bạn biết yêu thương, tự chủ và trân trọng chính mình.';
    }

    return {
      id,
      numeral: tpl.numeral,
      name: `${tpl.rank} of ${suitKey.charAt(0).toUpperCase() + suitKey.slice(1)}`,
      viName: `${tpl.viRank} ${meta.viSuit}`,
      suit: meta.suit,
      suitLabel: meta.suitLabel,
      element: meta.element,
      image,
      keywords,
      uprightMeaning,
      reversedMeaning,
      loveMeaning,
      careerMeaning,
      growthMeaning,
      reflectionPrompt: tpl.reflection,
    };
  });
}

export const TAROT_DECK: TarotCard[] = [
  ...MAJOR_ARCANA,
  ...buildMinorSuit('wands'),
  ...buildMinorSuit('cups'),
  ...buildMinorSuit('swords'),
  ...buildMinorSuit('pentacles'),
];

export const DEFAULT_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'sample-1',
    date: 'Hôm nay • 21:15',
    topic: 'Tình cảm',
    question: 'Mối quan hệ hiện tại của mình đang đi về đâu?',
    cards: [
      { cardId: 'star', label: 'XVII. The Star (Xuôi)', position: 'Quá khứ', isReversed: false },
      { cardId: 'lovers', label: 'VI. The Lovers (Ngược)', position: 'Hiện tại', isReversed: true },
      { cardId: 'sun', label: 'XIX. The Sun (Xuôi)', position: 'Tương lai', isReversed: false },
    ],
    note: 'Nhắc mình chậm lại, lắng nghe cảm xúc thật trước khi đưa ra quyết định.',
  },
];

export function shuffleTarotDeck(deck: TarotCard[]): TarotCard[] {
  const copy = deck.map((c) => ({ ...c }));
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
