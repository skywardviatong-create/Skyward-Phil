import { Question, Result } from '../types';

export const QUESTIONS: Record<string, Question> = {
    '1': {
        id: 1,
        title: "Dấu Hiệu Đầu Tiên",
        icon: "🔮",
        text: "Thôi, kệ những 'lý do logic' - hãy trả lời dựa trên cảm giác thực sự của bạn. Bạn thường cảm thấy cuộc sống hiện tại của bạn bị thiếu một thứ gì đó quan trọng nhất nào dưới đây?",
        answers: [
            { id: 'A', emoji: '💰', text: 'TIỀN BẠC & BẢO MẬT TÀI CHÍNH - Tôi làm việc chăm chỉ nhưng cảm thấy tiền không bao giờ "gắn bó" với tôi...', branch: 'money' },
            { id: 'B', emoji: '💕', text: 'TÌNH CẢM & SỰ KẾT NỐI - Mối quan hệ của tôi đang dần dần "lạnh đi". Tôi cảm thấy như một người máy...', branch: 'love' },
            { id: 'C', emoji: '⚡', text: 'NĂNG LƯỢNG & SỰ BẢO VỆ - Tôi cảm thấy "bị xui xẻo" hoặc "bị hút năng lượng" bởi xung quanh...', branch: 'energy' },
            { id: 'D', emoji: '✨', text: 'TỰ TIN & MỤC ĐÍCH SỐNG - Tôi không chắc chắn "tôi thực sự muốn gì"...', branch: 'purpose' }
        ]
    },
    '2_money': {
        id: 2,
        title: "Nhìn Sâu Vào Nỗi Đau",
        icon: "💰",
        text: "Khi bạn suy nghĩ về việc 'tiền bay mất', bạn hay tự hỏi cách nào nhất dưới đây?",
        answers: [
            { id: 'A', emoji: '🤔', text: '"Tại sao tôi không thể \'giữ\' tiền được như những người khác?"' },
            { id: 'B', emoji: '😟', text: '"Liệu có thứ gì \'không ổn\' với tôi từ lâu?"' },
            { id: 'C', emoji: '🌙', text: '"Có phải tôi bị \'xui\' hoặc \'mệnh không tốt\' không?"' },
            { id: 'D', emoji: '😔', text: '"Giả như tôi từ bỏ cố gắng, chứ làm gì?"' }
        ]
    },
    '2_love': {
        id: 2,
        title: "Nhìn Sâu Vào Nỗi Đau",
        icon: "💕",
        text: "Khi bạn cảm thấy 'mối quan hệ đang lạnh đi', bạn tin rằng nguyên nhân chính là gì?",
        answers: [
            { id: 'A', emoji: '💔', text: '"Tôi đã cho đi quá nhiều của bản thân..."' },
            { id: 'B', emoji: '😢', text: '"Chồng/partner đã thay đổi hoặc không còn quan tâm..."' },
            { id: 'C', emoji: '🎭', text: '"Tôi đã \'mất\' chính mình trong quá trình làm mẹ/vợ..."' },
            { id: 'D', emoji: '🏠', text: '"Chúng tôi chỉ sống cùng nhau, không phải \'sống\' cùng nhau..."' }
        ]
    },
    '2_energy': {
        id: 2,
        title: "Nhìn Sâu Vào Nỗi Đau",
        icon: "⚡",
        text: "Khi bạn cảm thấy 'bị xui xẻo' hoặc 'năng lượng xấu', bạn thường tin là do?",
        answers: [
            { id: 'A', emoji: '👥', text: '"Tôi bị ảnh hưởng bởi năng lượng của những người xung quanh..."' },
            { id: 'B', emoji: '🌑', text: '"Có một \'lực lượng\' ngoài kia không thuận với tôi..."' },
            { id: 'C', emoji: '🧠', text: '"Tôi tự tạo ra nó - tôi suy nghĩ xấu quá nhiều..."' },
            { id: 'D', emoji: '❓', text: '"Tôi không biết - tôi chỉ biết rằng tôi cảm thấy \'nặng nề\'..."' }
        ]
    },
    '2_purpose': {
        id: 2,
        title: "Nhìn Sâu Vào Nỗi Đau",
        icon: "✨",
        text: "Khi bạn suy nghĩ về việc 'không biết tôi muốn gì', bạn cảm thấy như?",
        answers: [
            { id: 'A', emoji: '⏰', text: '"Tôi đã lãng phí thời gian theo những gì người khác mong muốn..."' },
            { id: 'B', emoji: '😰', text: '"Tôi sợ hãi - nếu tôi \'chọn\' cho bản thân, nó có thể sẽ khiến gia đình tôi tổn thương..."' },
            { id: 'C', emoji: '😩', text: '"Tôi quá mệt mỏi để suy nghĩ - tôi chỉ đi theo \'lịch trình\' mỗi ngày..."' },
            { id: 'D', emoji: '🤷', text: '"Tôi không tin vào bản thân rằng tôi có thể \'chọn đúng\'..."' }
        ]
    },
    '3_money': {
        id: 3,
        title: "Hệ Quả Thực Tế",
        icon: "💰",
        text: "Hệ quả trực tiếp của điều bạn chọn ở trên là gì? Bạn đã từng trải qua tình huống nào dưới đây trong 3 tháng gần nhất?",
        answers: [
            { id: 'A', emoji: '😴', text: 'Tôi bị mất ngủ lúc 3 giờ sáng với lo lắng tiền tệ.' },
            { id: 'B', emoji: '😞', text: 'Tôi cảm thấy \'thua cuộc\' khi nghe bạn bè nói về tiết kiệm của họ.' },
            { id: 'C', emoji: '💸', text: 'Tôi có \'quỹ khẩn cấp\' nhưng nó không bao giờ đủ.' },
            { id: 'D', emoji: '😓', text: 'Tôi tự trách mình: \'Tại sao tôi không thể quản lý tốt như người khác?\'' }
        ]
    },
    '3_love': {
        id: 3,
        title: "Hệ Quả Thực Tế",
        icon: "💕",
        text: "Hệ quả trực tiếp của điều bạn chọn ở trên là gì? Bạn đã từng trải qua tình huống nào dưới đây trong 3 tháng gần nhất?",
        answers: [
            { id: 'A', emoji: '👀', text: 'Chồng/partner của tôi không còn "nhìn vào mắt tôi" như lúc mới quen.' },
            { id: 'B', emoji: '🧹', text: 'Tôi cảm thấy như một "người hầu" thay vì một "bạn đời".' },
            { id: 'C', emoji: '🚪', text: 'Tôi cố ý tránh ở nhà hoặc tìm lý do để đi ra ngoài.' },
            { id: 'D', emoji: '💭', text: 'Tôi bắt đầu hình dung một cuộc sống mà không có người này trong đó.' }
        ]
    },
    '3_energy': {
        id: 3,
        title: "Hệ Quả Thực Tế",
        icon: "⚡",
        text: "Hệ quả trực tiếp của điều bạn chọn ở trên là gì? Bạn đã từng trải qua tình huống nào dưới đây trong 3 tháng gần nhất?",
        answers: [
            { id: 'A', emoji: '😴', text: 'Tôi mệt mỏi dù đã ngủ đủ.' },
            { id: 'B', emoji: '🤒', text: 'Tôi hay bị "bắt bệnh" của người khác.' },
            { id: 'C', emoji: '😰', text: 'Tôi giật mình, hay cảm thấy lo lắng mà không có lý do.' },
            { id: 'D', emoji: '🛡️', text: 'Tôi bắt đầu "tìm kiếm" cách để bảo vệ bản thân.' }
        ]
    },
    '3_purpose': {
        id: 3,
        title: "Hệ Quả Thực Tế",
        icon: "✨",
        text: "Hệ quả trực tiếp của điều bạn chọn ở trên là gì? Bạn đã từng trải qua tình huống nào dưới đây trong 3 tháng gần nhất?",
        answers: [
            { id: 'A', emoji: '😐', text: 'Tôi hoàn thành một công việc rồi, nhưng tôi không cảm thấy "hài lòng".' },
            { id: 'B', emoji: '🚫', text: 'Khi tôi có một ý tưởng "của riêng tôi", tôi nhanh chóng loại bỏ nó.' },
            { id: 'C', emoji: '🏃', text: 'Tôi cảm thấy "bị mắc kẹt" - giống như tôi đang chạy trên máy chạy bộ.' },
            { id: 'D', emoji: '📱', text: 'Tôi bắt đầu "trốn tránh" - doomscroll, xem TV, hoặc bận rộn với công việc.' }
        ]
    },
    '4': {
        id: 4,
        title: "Niềm Tin Ẩn",
        icon: "🔍",
        text: "Trong những lúc yếu đuối nhất, bạn có thầm nghĩ điều nào dưới đây không?",
        answers: [
            { id: 'A', emoji: '💔', text: '"Có lẽ TÔI KHÔNG XỨNG ĐÁNG"' },
            { id: 'B', emoji: '👻', text: '"Có lẽ TÔI BỊ MANG THEO \'MỆNH XẤU\'"' },
            { id: 'C', emoji: '⛓️', text: '"Có lẽ TÔI PHẢI HY SINH"' },
            { id: 'D', emoji: '🚪', text: '"Có lẽ TÔI KHÔNG CÓ \'CHÌA KHÓA\'"' }
        ]
    },
    '5': {
        id: 5,
        title: "Sự Sợ Hãi Thực Sự",
        icon: "😰",
        text: "Nỗi sợ nào khiến bạn thức dậy lúc 3 giờ sáng?",
        answers: [
            { id: 'A', emoji: '🔒', text: '"TÔI SẼ MÃI MÃI Ở TRONG TÌNH TRẠNG NÀY"' },
            { id: 'B', emoji: '⏰', text: '"TÔI ĐÃ LÃNG PHÍ THỜI GIAN"' },
            { id: 'C', emoji: '😰', text: '"TÔI SẼ BỊ PHÁN XÉT HOẶC TỪ BỎ"' },
            { id: 'D', emoji: '💔', text: '"NGAY CẢ NẾU TÔI THAY ĐỔI, ĐIỀU ĐÓ SẼ KHÔNG CÓ HIỆU QUẢ"' }
        ]
    },
    '6': {
        id: 6,
        title: "Sự Sẵn Sàng Thay Đổi",
        icon: "🦋",
        text: "Nếu có một giải pháp thực sự có thể giúp bạn, bạn sẽ phản ứng thế nào?",
        answers: [
            { id: 'A', emoji: '🔥', text: '"TÔI ĐÃ CHUẨN BỊ - TÔI SẼ LÀM BẤT CỨ ĐIỀU GÌ CẦN THIẾT"' },
            { id: 'B', emoji: '🤔', text: '"TÔI CÓ NHỮNG NGHI NGỜ, NHƯNG TÔI SẴN SÀNG THỬ XEM"' },
            { id: 'C', emoji: '😟', text: '"TÔI MUỐN THAY ĐỔI NHƯNG SỢ"' },
            { id: 'D', emoji: '😔', text: '"TÔI KHÔNG BIẾT - CÓ LẼ TÔI CHỈ PHẢI CHỊU ĐỰNG"' }
        ]
    },
    '7': {
        id: 7,
        title: "Định Hướng Năng Lượng",
        icon: "🌟",
        text: "Bạn có tin vào sức mạnh của năng lượng và phong thủy không?",
        answers: [
            { id: 'A', emoji: '🧲', text: '"TÔI \'NHẠY CẢM\' ĐỐI VỚI NĂNG LƯỢNG"' },
            { id: 'B', emoji: '🧠', text: '"TÔI KHÔNG CẢM NHẬN ĐƯỢC \'NĂNG LƯỢNG\' THEO CÁCH TINH TẾ"' },
            { id: 'C', emoji: '⚫', text: '"TÔI CẢM NHẬN ĐƯỢC \'NĂNG LƯỢNG XẤU\'"' },
            { id: 'D', emoji: '❓', text: '"TÔI KHÔNG CHẮC"' }
        ]
    },
    '8': {
        id: 8,
        title: "Giá Trị & Sự Đầu Tư",
        icon: "💎",
        text: "Khi nghĩ về việc đầu tư cho sự thay đổi của bản thân, bạn xem đó là?",
        answers: [
            { id: 'A', emoji: '💎', text: '"MỘT ĐẦU TƯ VÀO BẢN THÂN"' },
            { id: 'B', emoji: '⚖️', text: '"MỘT THỬ NGHIỆM HỢP LÝ"' },
            { id: 'C', emoji: '💸', text: '"MỘT RỦI RO LỚN"' },
            { id: 'D', emoji: '🚫', text: '"MỘT LÃNG PHÍ TIỀN"' }
        ]
    },
    '9': {
        id: 9,
        title: "Mục Tiêu Ngắn Hạn",
        icon: "🎯",
        text: "Trong 30 ngày tới, điều gì quan trọng nhất với bạn?",
        answers: [
            { id: 'A', emoji: '🛡️', text: '"TÔI MUỐN CẢM THẤY BẢO VỆ"' },
            { id: 'B', emoji: '🌅', text: '"TÔI MUỐN LẠI THẤY CÓ HY VỌNG"' },
            { id: 'C', emoji: '💪', text: '"TÔI MUỐN QUYẾT ĐỊNH TỐT HƠN"' },
            { id: 'D', emoji: '🎭', text: '"TÔI MUỐN \'KẾT NỐI LẠI\' VỚI BẢN THÂN"' }
        ]
    },
    '10': {
        id: 10,
        title: "Lý Do Sâu Nhất",
        icon: "❤️",
        text: "Tại sao bạn thực sự muốn thay đổi?",
        answers: [
            { id: 'A', emoji: '❤️', text: '"VÌ TÔI - TÌNH YÊU VỚI BẢN THÂN"' },
            { id: 'B', emoji: '👨‍👩‍👧‍👦', text: '"VÌ GIA ĐÌNH TÔI - THỪA KẾ"' },
            { id: 'C', emoji: '⏳', text: '"VÌ TÔI KHÔNG MUỐN HỐI TIẾC"' },
            { id: 'D', emoji: '🔄', text: '"VÌ TÔI \'NỢ\' BẢN THÂN MỘT CỬ CHỈ"' }
        ]
    }
};

export const RESULTS: Record<string, Result> = {
    'result1': {
        id: 'result1',
        type: 'money',
        colorClass: 'gold',
        icon: '💰',
        title: 'Nhà Đầu Tư Bất Học - Tài Lộc Yếu',
        subtitle: 'Năng lượng tài chính của bạn đang bị "kẹt" và cần được giải phóng',
        energyDescription: `
            <p>Bạn là một người làm việc chăm chỉ, nhưng dường như tiền bạc không bao giờ "ở lại" với bạn đủ lâu. Đây không phải là lỗi của bạn - đây là dấu hiệu của <strong>năng lượng tài lộc yếu</strong>.</p>
            <p>Trong phong thủy, điều này thường xảy ra khi đường dẫn năng lượng giữa bạn và sự thịnh vượng bị "đứt gãy" hoặc "bị chặn". Bạn có thể kiếm tiền, nhưng nó "chảy ra" nhanh hơn là "chảy vào".</p>
            <p>Điều quan trọng là bạn đã nhận ra vấn đề này - đây là bước đầu tiên để thay đổi.</p>
        `,
        weaknesses: [
            { emoji: '🔴', text: 'Năng lượng thu hút tiền bạc bị "tắc nghẽn" - bạn làm việc chăm chỉ nhưng không thấy kết quả tương xứng' },
            { emoji: '🔴', text: 'Tâm lý "sợ mất" khiến bạn vô tình "đẩy" tiền ra xa' },
            { emoji: '🔴', text: 'Thiếu sự bảo vệ năng lượng - người khác có thể "hút" tài lộc của bạn' },
            { emoji: '🔴', text: 'Niềm tin ẩn về việc "không xứng đáng" đang cản trở sự thịnh vượng' },
            { emoji: '🔴', text: 'Chu kỳ lo lắng về tiền → quyết định sai → mất tiền đang lặp lại' }
        ],
        consequences: {
            finance: 'Tiếp tục "chạy trên máy chạy bộ" - làm việc nhiều nhưng không tiến lên được về tài chính.',
            psychology: 'Lo lắng mãn tính, mất ngủ, cảm giác "thua cuộc" so với người khác.',
            family: 'Căng thẳng tài chính ảnh hưởng đến mối quan hệ, không thể cho gia đình cuộc sống tốt hơn.',
            luck: 'Tiếp tục bỏ lỡ cơ hội vì năng lượng tài lộc không được kích hoạt.'
        },
        suggestion: `
            <p>Tin tốt là: năng lượng tài lộc có thể được <strong>kích hoạt và tăng cường</strong>. Trong hàng ngàn năm, các nền văn hóa Á Đông đã sử dụng các công cụ phong thủy để "mở khóa" dòng chảy thịnh vượng.</p>
            <p>Vòng Hồ Ly với đá phong thủy được thiết kế đặc biệt để thu hút tài lộc và bảo vệ của cải. Khi bạn đeo nó, bạn đang tạo ra một "trường năng lượng" liên tục thu hút sự thịnh vượng về phía bạn.</p>
        `,
        testimonial: {
            text: '"Tôi đã nghi ngờ lúc đầu, nhưng sau 2 tuần đeo vòng, tôi nhận được một cơ hội làm ăn mà tôi không ngờ tới. Giờ tôi không bao giờ bỏ nó ra."',
            author: '— Chị Lan, 42 tuổi, Doanh nhân'
        },
        cta: {
            headline: '🦊 Vòng Hồ Ly - Công Cụ Tâm Linh Kích Hoạt Tài Lộc',
            benefits: [
                'Thu hút năng lượng thịnh vượng 24/7',
                'Bảo vệ tài lộc khỏi "rò rỉ" năng lượng',
                'Tăng cường tự tin trong quyết định tài chính'
            ],
            urgency: '⏰ CHỈ CÒN 5 VÒNG HỒ LY HÔM NAY',
            button: '🛒 MUA NGAY - CHỈ $99',
            guarantee: '⭐ BẢO HÀNH 30 NGÀY: Nếu bạn không hài lòng, hoàn tiền 100%'
        }
    },
    'result2': {
        id: 'result2',
        type: 'love',
        colorClass: 'rose',
        icon: '💕',
        title: 'Trái Tim Lạnh - Tình Duyên Bất Ổn',
        subtitle: 'Năng lượng tình cảm của bạn đang cần được "sưởi ấm" và kết nối lại',
        energyDescription: `
            <p>Bạn đang cảm thấy mối quan hệ của mình dần dần "lạnh đi" - và điều này đang gây ra một nỗi đau sâu sắc mà bạn có thể không nói ra được. Đây không phải là lỗi của bạn hay của đối tác - đây là dấu hiệu của <strong>năng lượng tình duyên bất ổn</strong>.</p>
            <p>Trong phong thủy, khi năng lượng tình cảm yếu đi, mối quan hệ bắt đầu "khô héo" như một cây thiếu nước. Bạn có thể ở cùng một nhà, nhưng không còn "sống" cùng nhau.</p>
            <p>Việc bạn nhận ra điều này cho thấy bạn vẫn còn quan tâm - và đó là nền tảng để thay đổi.</p>
        `,
        weaknesses: [
            { emoji: '🔴', text: 'Năng lượng kết nối giữa hai người bị "đứt gãy" hoặc yếu đi' },
            { emoji: '🔴', text: 'Bạn đã cho đi quá nhiều mà không nhận lại, gây mất cân bằng' },
            { emoji: '🔴', text: 'Sự "mất bản thân" trong vai trò vợ/mẹ khiến bạn mất đi sức hấp dẫn tự nhiên' },
            { emoji: '🔴', text: 'Thiếu sự bảo vệ năng lượng tình cảm - dễ bị tổn thương bởi năng lượng tiêu cực' },
            { emoji: '🔴', text: 'Giao tiếp trở nên "thực dụng" thay vì chân thành và yêu thương' }
        ],
        consequences: {
            finance: 'Căng thẳng trong mối quan hệ ảnh hưởng đến khả năng tập trung và kiếm tiền.',
            psychology: 'Cô đơn trong chính mối quan hệ, mất tự tin về bản thân, lo lắng về tương lai.',
            family: 'Con cái cảm nhận được sự "lạnh lẽo" giữa cha mẹ, ảnh hưởng đến sự phát triển của chúng.',
            luck: 'Năng lượng tiêu cực trong nhà ảnh hưởng đến mọi khía cạnh của cuộc sống.'
        },
        suggestion: `
            <p>Tin tốt là: năng lượng tình duyên có thể được <strong>khôi phục và tăng cường</strong>. Vòng Hồ Ly với đá hồng ngọc (Rose Quartz) được thiết kế đặc biệt để "sưởi ấm" trái tim và thu hút năng lượng yêu thương.</p>
            <p>Khi bạn đeo nó, bạn đang tái kết nối với chính mình trước - và từ đó, bạn có thể tái kết nối với người khác từ một vị trí mạnh mẽ hơn.</p>
        `,
        testimonial: {
            text: '"Chồng tôi bắt đầu chú ý đến tôi nhiều hơn sau khi tôi đeo vòng được 1 tuần. Anh ấy nói tôi \'tỏa sáng\' khác lạ. Chúng tôi đã có cuộc trò chuyện sâu sắc nhất trong 5 năm qua."',
            author: '— Chị Mai, 38 tuổi, Kế toán'
        },
        cta: {
            headline: '🦊 Vòng Hồ Ly - Công Cụ Tâm Linh Khôi Phục Tình Duyên',
            benefits: [
                'Sưởi ấm năng lượng tình cảm và thu hút sự chú ý',
                'Tái kết nối với bản thân và sự tự tin nữ tính',
                'Bảo vệ mối quan hệ khỏi năng lượng tiêu cực'
            ],
            urgency: '⏰ CHỈ CÒN 5 VÒNG HỒ LY HÔM NAY',
            button: '🛒 MUA NGAY - CHỈ $99',
            guarantee: '⭐ BẢO HÀNH 30 NGÀY: Nếu bạn không hài lòng, hoàn tiền 100%'
        }
    },
    'result3': {
        id: 'result3',
        type: 'energy',
        colorClass: 'purple',
        icon: '⚡',
        title: 'Năng Lượng Bẫy - Áp Lực Và Đấu Tranh Tâm Lý',
        subtitle: 'Năng lượng của bạn đang bị "hút" bởi xung quanh và cần được bảo vệ',
        energyDescription: `
            <p>Bạn là một người <strong>nhạy cảm với năng lượng</strong> - đây vừa là món quà vừa là gánh nặng. Bạn có thể cảm nhận được năng lượng của người khác, của không gian, của tình huống... nhưng điều này cũng có nghĩa là bạn dễ bị "hút" năng lượng.</p>
            <p>Trong phong thủy, những người như bạn cần <strong>sự bảo vệ năng lượng đặc biệt</strong>. Khi không được bảo vệ, bạn trở thành "miếng bọt biển" hấp thụ mọi năng lượng tiêu cực xung quanh.</p>
            <p>Đó là lý do bạn cảm thấy mệt mỏi, xui xẻo, hoặc "nặng nề" mà không có lý do rõ ràng.</p>
        `,
        weaknesses: [
            { emoji: '🔴', text: 'Thiếu "lá chắn" năng lượng - bạn hấp thụ năng lượng tiêu cực của người khác' },
            { emoji: '🔴', text: 'Năng lượng bản thân bị "rò rỉ" ra ngoài, gây mệt mỏi mãn tính' },
            { emoji: '🔴', text: 'Dễ bị ảnh hưởng bởi "mắt xấu" hoặc ghen tị của người khác' },
            { emoji: '🔴', text: 'Không gian sống/làm việc có thể đang tích tụ năng lượng tiêu cực' },
            { emoji: '🔴', text: 'Lo lắng và căng thẳng không rõ nguồn gốc đang tiêu hao năng lượng' }
        ],
        consequences: {
            finance: 'Năng lượng thấp ảnh hưởng đến khả năng làm việc và thu hút cơ hội.',
            psychology: 'Mệt mỏi mãn tính, lo lắng, cảm giác bị "tấn công" bởi cuộc sống.',
            family: 'Năng lượng tiêu cực của bạn ảnh hưởng đến người thân xung quanh.',
            luck: 'Tiếp tục cảm thấy "xui xẻo" vì không có sự bảo vệ năng lượng.'
        },
        suggestion: `
            <p>Tin tốt là: bạn có thể <strong>tạo ra một "lá chắn" năng lượng</strong> xung quanh mình. Vòng Hồ Ly với đá hắc diện thạch (Obsidian) và thạch anh tím (Amethyst) được thiết kế đặc biệt để bảo vệ những người nhạy cảm như bạn.</p>
            <p>Khi đeo vòng, bạn sẽ có một "trường bảo vệ" liên tục, giúp bạn giữ năng lượng của mình và đẩy lùi năng lượng tiêu cực từ bên ngoài.</p>
        `,
        testimonial: {
            text: '"Tôi làm việc trong môi trường nhiều drama và stress. Sau khi đeo vòng, tôi cảm thấy như có một \'lớp áo giáp vô hình\'. Tôi không còn bị ảnh hưởng bởi năng lượng tiêu cực của đồng nghiệp nữa."',
            author: '— Chị Hương, 35 tuổi, Quản lý'
        },
        cta: {
            headline: '🦊 Vòng Hồ Ly - Công Cụ Tâm Linh Bảo Vệ Năng Lượng',
            benefits: [
                'Tạo "lá chắn" năng lượng bảo vệ 24/7',
                'Đẩy lùi năng lượng tiêu cực và "mắt xấu"',
                'Khôi phục và tăng cường năng lượng bản thân'
            ],
            urgency: '⏰ CHỈ CÒN 5 VÒNG HỒ LY HÔM NAY',
            button: '🛒 MUA NGAY - CHỈ $99',
            guarantee: '⭐ BẢO HÀNH 30 NGÀY: Nếu bạn không hài lòng, hoàn tiền 100%'
        }
    },
    'result4': {
        id: 'result4',
        type: 'purpose',
        colorClass: 'lavender',
        icon: '✨',
        title: 'Hạt Nhân Lạc Trong Mây Mù',
        subtitle: 'Bạn đang tìm kiếm mục đích và sự tự tin đã bị che khuất',
        energyDescription: `
            <p>Bạn đang ở trong một "đám mây mù" - bạn biết bạn có tiềm năng, bạn biết bạn có thể làm được nhiều hơn, nhưng bạn không thể nhìn thấy đường đi rõ ràng. Đây là dấu hiệu của <strong>năng lượng mục đích bị che khuất</strong>.</p>
            <p>Trong phong thủy, điều này thường xảy ra khi bạn đã dành quá nhiều thời gian sống theo mong muốn của người khác mà quên mất tiếng nói của chính mình.</p>
            <p>Nhưng "hạt nhân" bên trong bạn - nguồn sáng thực sự của bạn - vẫn còn đó. Nó chỉ cần được tái kích hoạt.</p>
        `,
        weaknesses: [
            { emoji: '🔴', text: 'Mất kết nối với trực giác và tiếng nói bên trong' },
            { emoji: '🔴', text: 'Sống theo "kịch bản" của người khác thay vì viết kịch bản của mình' },
            { emoji: '🔴', text: 'Sợ hãi khi nghĩ đến việc chọn cho bản thân' },
            { emoji: '🔴', text: 'Thiếu tự tin vào khả năng đưa ra quyết định đúng' },
            { emoji: '🔴', text: 'Cảm giác "mắc kẹt" giữa trách nhiệm và mong muốn cá nhân' }
        ],
        consequences: {
            finance: 'Không dám theo đuổi cơ hội vì thiếu tự tin, bỏ lỡ tiềm năng thu nhập.',
            psychology: 'Trống rỗng, mất phương hướng, cảm giác sống mà không sống.',
            family: 'Không thể là hình mẫu tốt cho con cái khi bản thân còn đang lạc lối.',
            luck: 'Không thể thu hút điều tốt đẹp khi không biết mình muốn gì.'
        },
        suggestion: `
            <p>Tin tốt là: bạn có thể <strong>tái kết nối với "hạt nhân" bên trong</strong>. Vòng Hồ Ly với đá mắt hổ (Tiger Eye) và thạch anh vàng (Citrine) được thiết kế đặc biệt để tăng cường tự tin và soi sáng mục đích sống.</p>
            <p>Khi đeo vòng, bạn sẽ dần dần cảm nhận được sự rõ ràng hơn về những gì bạn thực sự muốn - và có can đảm để theo đuổi nó.</p>
        `,
        testimonial: {
            text: '"Tôi đã 45 tuổi mà vẫn không biết mình muốn gì. Sau 3 tuần đeo vòng và suy ngẫm, tôi quyết định mở tiệm bánh - điều tôi đã mơ ước từ 20 năm trước. Giờ tôi hạnh phúc hơn bao giờ hết."',
            author: '— Chị Thảo, 46 tuổi, Chủ tiệm bánh'
        },
        cta: {
            headline: '🦊 Vòng Hồ Ly - Công Cụ Tâm Linh Soi Sáng Mục Đích',
            benefits: [
                'Tái kết nối với trực giác và tiếng nói bên trong',
                'Tăng cường tự tin và can đảm đưa ra quyết định',
                'Soi sáng con đường phù hợp với bạn'
            ],
            urgency: '⏰ CHỈ CÒN 5 VÒNG HỒ LY HÔM NAY',
            button: '🛒 MUA NGAY - CHỈ $99',
            guarantee: '⭐ BẢO HÀNH 30 NGÀY: Nếu bạn không hài lòng, hoàn tiền 100%'
        }
    },
    'result5': {
        id: 'result5',
        type: 'money',
        colorClass: 'gold',
        icon: '💰',
        title: 'Tiền Bạc Yếu - Cần Sự An Tâm',
        subtitle: 'Bạn đang lo lắng về tài chính và cần sự đảm bảo trước khi hành động',
        energyDescription: `
            <p>Bạn đang đối mặt với những lo lắng về tài chính, và điều đó hoàn toàn có thể hiểu được. Sự thận trọng của bạn không phải là điểm yếu - nó cho thấy bạn là người <strong>có trách nhiệm và suy nghĩ kỹ lưỡng</strong>.</p>
            <p>Tuy nhiên, đôi khi sự lo lắng quá mức có thể "đóng băng" chúng ta, khiến ta không dám hành động ngay cả khi cần thiết.</p>
            <p>Điều quan trọng là tìm được sự cân bằng giữa thận trọng và hành động.</p>
        `,
        weaknesses: [
            { emoji: '🔴', text: 'Lo lắng về tài chính chiếm nhiều không gian tinh thần' },
            { emoji: '🔴', text: 'Khó tin tưởng vào các giải pháp mới vì sợ bị lừa' },
            { emoji: '🔴', text: 'Có xu hướng "chờ đợi" thay vì hành động' },
            { emoji: '🔴', text: 'Cần nhiều bằng chứng trước khi tin tưởng' }
        ],
        consequences: {
            finance: 'Sự do dự có thể khiến bạn bỏ lỡ cơ hội.',
            psychology: 'Lo lắng mãn tính ảnh hưởng đến chất lượng cuộc sống.',
            family: 'Căng thẳng của bạn ảnh hưởng đến không khí gia đình.',
            luck: 'Năng lượng lo lắng thu hút thêm điều lo lắng.'
        },
        suggestion: `
            <p>Chúng tôi hiểu sự thận trọng của bạn. Đó là lý do chúng tôi cung cấp <strong>bảo hành hoàn tiền 30 ngày</strong> - bạn có thể trải nghiệm Vòng Hồ Ly mà không có rủi ro.</p>
            <p>Ngoài ra, bạn có thể đọc các câu chuyện thực tế từ hàng ngàn phụ nữ đã trải nghiệm sự thay đổi. Chúng tôi không yêu cầu bạn tin ngay - chúng tôi mời bạn <strong>thử và tự đánh giá</strong>.</p>
        `,
        testimonial: {
            text: '"Tôi cũng rất nghi ngờ lúc đầu. Nhưng với bảo hành 30 ngày, tôi nghĩ \'có gì để mất?\'. Giờ đây, tôi không thể tưởng tượng cuộc sống mà không có vòng."',
            author: '— Chị Nga, 40 tuổi, Giáo viên'
        },
        cta: {
            headline: '🦊 Thử Vòng Hồ Ly - Không Rủi Ro',
            benefits: [
                'Bảo hành hoàn tiền 100% trong 30 ngày',
                'Hỗ trợ trả góp linh hoạt',
                'Đọc hàng trăm đánh giá thực tế'
            ],
            urgency: '💳 HỖ TRỢ TRẢ GÓP - CHỈ $33/THÁNG',
            button: '📖 ĐỌC ĐÁNH GIÁ KHÁCH HÀNG',
            guarantee: '⭐ BẢO HÀNH 30 NGÀY: Nếu bạn không hài lòng, hoàn tiền 100%'
        }
    },
    'result6': {
        id: 'result6',
        type: 'love',
        colorClass: 'rose',
        icon: '💕',
        title: 'Tình Duyên - Cần Sự Đảm Bảo',
        subtitle: 'Bạn đang tìm kiếm sự kết nối nhưng cần thêm sự an tâm',
        energyDescription: `
            <p>Bạn đang khao khát sự kết nối sâu sắc hơn trong mối quan hệ, nhưng cũng có những lo lắng và nghi ngờ. Điều này hoàn toàn bình thường - <strong>bạn chỉ đang bảo vệ trái tim của mình</strong>.</p>
            <p>Sự thận trọng trong tình cảm cho thấy bạn trân trọng mối quan hệ và không muốn đưa ra quyết định vội vàng.</p>
            <p>Tuy nhiên, đôi khi chúng ta cần một bước nhỏ để bắt đầu hành trình thay đổi.</p>
        `,
        weaknesses: [
            { emoji: '🔴', text: 'Lo lắng về việc liệu mọi thứ có thể tốt hơn không' },
            { emoji: '🔴', text: 'Sợ thất vọng nếu cố gắng và không thành công' },
            { emoji: '🔴', text: 'Cần nhiều chứng cứ trước khi tin vào giải pháp' },
            { emoji: '🔴', text: 'Có xu hướng đặt người khác lên trước bản thân' }
        ],
        consequences: {
            finance: 'Căng thẳng trong mối quan hệ ảnh hưởng đến mọi khía cạnh cuộc sống.',
            psychology: 'Cảm giác cô đơn và không được thấu hiểu.',
            family: 'Khoảng cách giữa các thành viên trong gia đình ngày càng lớn.',
            luck: 'Khó thu hút năng lượng tích cực khi trái tim đang nặng nề.'
        },
        suggestion: `
            <p>Chúng tôi muốn bạn cảm thấy an tâm trước khi đưa ra bất kỳ quyết định nào. Đó là lý do chúng tôi chia sẻ <strong>câu chuyện thực tế từ những phụ nữ như bạn</strong> - những người cũng từng nghi ngờ nhưng đã thử và tìm thấy sự thay đổi.</p>
            <p>Bạn có thể đọc các đánh giá, xem video chia sẻ, và quyết định khi bạn sẵn sàng. Không có áp lực.</p>
        `,
        testimonial: {
            text: '"Tôi đã đọc rất nhiều đánh giá trước khi mua. Giờ tôi hiểu tại sao họ viết những điều tốt đẹp như vậy. Mối quan hệ của tôi đã thay đổi theo hướng tích cực."',
            author: '— Chị Linh, 36 tuổi, Nhân viên văn phòng'
        },
        cta: {
            headline: '🦊 Khám Phá Câu Chuyện Thực Tế',
            benefits: [
                'Đọc đánh giá từ hàng trăm khách hàng',
                'Xem video chia sẻ trải nghiệm',
                'Bảo hành hoàn tiền 30 ngày'
            ],
            urgency: '💝 MIỄN PHÍ VẬN CHUYỂN HÔM NAY',
            button: '📖 ĐỌC CÂU CHUYỆN KHÁCH HÀNG',
            guarantee: '⭐ BẢO HÀNH 30 NGÀY: Nếu bạn không hài lòng, hoàn tiền 100%'
        }
    },
    'result7': {
        id: 'result7',
        type: 'energy',
        colorClass: 'purple',
        icon: '⚡',
        title: 'Năng Lượng - Người Tìm Kiếm Sự Thật',
        subtitle: 'Bạn muốn hiểu rõ trước khi tin - và điều đó hoàn toàn hợp lý',
        energyDescription: `
            <p>Bạn là một người <strong>tư duy logic và cần bằng chứng</strong> trước khi tin vào điều gì đó. Đây là một phẩm chất quý giá - nó bảo vệ bạn khỏi những thứ không đáng tin.</p>
            <p>Tuy nhiên, có những điều trong cuộc sống không thể giải thích hoàn toàn bằng logic - và năng lượng là một trong số đó. Nhiều nền văn hóa trên thế giới đã tin vào năng lượng hàng ngàn năm - không phải vì họ thiếu logic, mà vì họ đã <strong>trải nghiệm</strong> nó.</p>
            <p>Có lẽ bạn cũng đã từng cảm nhận được "năng lượng" của một nơi, một người, một tình huống - dù không thể giải thích bằng lời.</p>
        `,
        weaknesses: [
            { emoji: '🔴', text: 'Khó tin vào những gì không thể "chứng minh" bằng khoa học' },
            { emoji: '🔴', text: 'Có xu hướng bỏ qua trực giác vì nó "không logic"' },
            { emoji: '🔴', text: 'Đôi khi sự hoài nghi quá mức cản trở trải nghiệm mới' },
            { emoji: '🔴', text: 'Cảm thấy mâu thuẫn giữa logic và cảm giác' }
        ],
        consequences: {
            finance: 'Sự hoài nghi có thể khiến bạn bỏ lỡ cơ hội.',
            psychology: 'Căng thẳng khi cố gắng giải thích mọi thứ bằng logic.',
            family: 'Khó kết nối với những người tin vào điều khác bạn.',
            luck: 'Đóng cửa với những khả năng mới.'
        },
        suggestion: `
            <p>Chúng tôi tôn trọng sự hoài nghi lành mạnh của bạn. Thay vì yêu cầu bạn "tin ngay", chúng tôi mời bạn <strong>tìm hiểu thêm</strong>.</p>
            <p>Bạn có thể đọc các bài viết về phong thủy và năng lượng, tham gia các buổi hỏi đáp, và tự đưa ra kết luận. Kiến thức là sức mạnh - và chúng tôi muốn bạn có đủ kiến thức để quyết định.</p>
        `,
        testimonial: {
            text: '"Tôi là kỹ sư - tôi tin vào khoa học. Nhưng sau khi đọc về phong thủy và thử đeo vòng, tôi nhận ra có những điều khoa học chưa giải thích được. Và đôi khi, trải nghiệm là bằng chứng tốt nhất."',
            author: '— Anh Minh, 42 tuổi, Kỹ sư'
        },
        cta: {
            headline: '📚 Tìm Hiểu Về Phong Thủy & Năng Lượng',
            benefits: [
                'Đọc bài viết giải thích về phong thủy',
                'Tham gia hỏi đáp với chuyên gia',
                'Xem video giải thích khoa học đằng sau'
            ],
            urgency: '🎓 BÀI HỌC MIỄN PHÍ VỀ PHONG THỦY',
            button: '📖 ĐỌC BÀI VIẾT GIẢI THÍCH',
            guarantee: 'Không cần cam kết - chỉ cần tò mò'
        }
    },
    'result8': {
        id: 'result8',
        type: 'purpose',
        colorClass: 'lavender',
        icon: '✨',
        title: 'Tự Tin & Mục Đích - Người Tìm Cảm Hứng',
        subtitle: 'Bạn đang tìm kiếm nguồn cảm hứng để bắt đầu hành trình',
        energyDescription: `
            <p>Bạn đang ở một ngã tư cuộc đời - bạn biết bạn muốn thay đổi, nhưng chưa tìm được <strong>nguồn cảm hứng</strong> đủ mạnh để bắt đầu. Đây là trạng thái rất phổ biến - và hoàn toàn có thể vượt qua.</p>
            <p>Đôi khi, tất cả những gì chúng ta cần là một câu chuyện - một ví dụ về người khác đã vượt qua tình huống tương tự - để nhận ra rằng "nếu họ làm được, mình cũng có thể".</p>
            <p>Và đôi khi, một bước nhỏ có thể dẫn đến những thay đổi lớn.</p>
        `,
        weaknesses: [
            { emoji: '🔴', text: 'Thiếu động lực và cảm hứng để bắt đầu' },
            { emoji: '🔴', text: 'Cảm giác "mắc kẹt" nhưng không biết bắt đầu từ đâu' },
            { emoji: '🔴', text: 'Cần thấy người khác thành công trước khi tin mình có thể' },
            { emoji: '🔴', text: 'Sợ thất bại nên chọn không hành động' }
        ],
        consequences: {
            finance: 'Tiếp tục ở trong vùng an toàn, bỏ lỡ tiềm năng.',
            psychology: 'Cảm giác trống rỗng và mất phương hướng.',
            family: 'Không thể là nguồn cảm hứng cho người khác.',
            luck: 'Không thể thu hút điều mới khi không mở lòng.'
        },
        suggestion: `
            <p>Chúng tôi muốn chia sẻ với bạn <strong>những câu chuyện thành công thực tế</strong> từ những phụ nữ đã từng ở vị trí của bạn. Họ cũng từng lạc lối, họ cũng từng không biết bắt đầu từ đâu - nhưng họ đã tìm được đường đi của mình.</p>
            <p>Có lẽ câu chuyện của họ sẽ là nguồn cảm hứng bạn đang tìm kiếm.</p>
        `,
        testimonial: {
            text: '"Tôi đã đọc câu chuyện của chị Thảo - người ở tuổi 45 mới mở tiệm bánh. Điều đó truyền cảm hứng cho tôi bắt đầu viết blog - điều tôi đã mơ ước từ lâu. Giờ blog của tôi có 10,000 người theo dõi."',
            author: '— Chị Hà, 38 tuổi, Blogger'
        },
        cta: {
            headline: '💫 Đọc Câu Chuyện Thành Công',
            benefits: [
                'Đọc câu chuyện từ những phụ nữ như bạn',
                'Tìm nguồn cảm hứng để bắt đầu',
                'Tham gia cộng đồng hỗ trợ'
            ],
            urgency: '🌟 THAM GIA CỘNG ĐỒNG MIỄN PHÍ',
            button: '📖 ĐỌC CÂU CHUYỆN THÀNH CÔNG',
            guarantee: 'Cảm hứng là miễn phí - hãy bắt đầu từ đây'
        }
    }
};