// ===== 多語言支援 (i18n) =====

const LANGS = {
  'zh-TW': { label: '繁體中文', flag: '🇹🇼', native: '中文' },
  'vi':    { label: 'Tiếng Việt', flag: '🇻🇳', native: 'Tiếng Việt' },
  'id':    { label: 'Bahasa Indonesia', flag: '🇮🇩', native: 'Indonesia' },
  'th':    { label: 'ภาษาไทย', flag: '🇹🇭', native: 'ไทย' },
  'en':    { label: 'English', flag: '🌐', native: 'English' },
  'fil':   { label: 'Filipino', flag: '🇵🇭', native: 'Filipino' },
};

// 語言 → 題庫 ID 後綴對應
const LANG_CAT_SUFFIX = {
  'zh-TW': null,       // 顯示全部
  'vi':    '_越南',
  'id':    '_印尼',
  'th':    '_泰國',
  'en':    '_英文',
  'fil':   '_菲律賓',
};

// 職類名稱翻譯
const CAT_NAMES = {
  '堆高機':       { vi: 'Xe nâng', id: 'Forklift', th: 'รถยก', en: 'Forklift' },
  '固定式起重機': { vi: 'Cần trục cố định', id: 'Crane tetap', th: 'เครนชนิดอยู่กับที่', en: 'Fixed Crane' },
  '移動式起重機': { vi: 'Cần trục di động', id: 'Crane bergerak', th: 'เครนเคลื่อนที่', en: 'Mobile Crane' },
  '一壓':         { vi: 'Bình áp lực loại 1', id: 'Bejana tekan tipe 1', th: 'ภาชนะรับแรงดันประเภท 1', en: 'Pressure Vessel Type 1' },
};

// ===== 翻譯字串 =====
const I18N = {
  // ---------- 頁面標題 ----------
  'site.title': {
    'zh-TW': '管理職類暨即測即評電腦化測驗 線上練習',
    vi: 'Luyện tập trực tuyến - Kiểm tra an toàn lao động',
    id: 'Latihan Online - Ujian Keselamatan Kerja',
    th: 'ฝึกฝนออนไลน์ - สอบความปลอดภัยในการทำงาน',
    en: 'Online Practice - Occupational Safety Exam',
  },
  'site.header': {
    'zh-TW': '管理職類測驗 線上練習',
    vi: 'Luyện tập kiểm tra trực tuyến',
    id: 'Latihan Ujian Online',
    th: 'ฝึกฝนสอบออนไลน์',
    en: 'Online Exam Practice',
  },
  'site.subtitle': {
    'zh-TW': '職業安全衛生 — 即測即評',
    vi: 'An toàn & Sức khỏe nghề nghiệp',
    id: 'Keselamatan & Kesehatan Kerja',
    th: 'ความปลอดภัยและอาชีวอนามัย',
    en: 'Occupational Safety & Health',
  },
  'notice.title': {
    'zh-TW': '使用前須知',
    vi: 'Lưu ý trước khi sử dụng',
    id: 'Pemberitahuan Sebelum Digunakan',
    th: 'ข้อควรทราบก่อนใช้งาน',
    en: 'Notice Before Use',
  },
  'notice.move.title': {
    'zh-TW': '網站搬遷公告',
    vi: 'Thông báo chuyển trang web',
    id: 'Pengumuman Pemindahan Situs',
    th: 'ประกาศย้ายเว็บไซต์',
    en: 'Website Move Notice',
    fil: 'Abiso sa Paglipat ng Website',
  },
  'notice.move.intro': {
    'zh-TW': '搬遷日期延後：本練習網預計於 2027 年 1 月中旬搬到新網址，確定日期會在這裡公告。',
    vi: 'Việc chuyển trang đã được hoãn lại: trang luyện thi này dự kiến chuyển sang địa chỉ mới vào giữa tháng 1 năm 2027. Ngày chính xác sẽ được thông báo tại đây.',
    id: 'Pemindahan ditunda: situs latihan ini diperkirakan pindah ke alamat baru pada pertengahan Januari 2027. Tanggal pastinya akan diumumkan di sini.',
    th: 'เลื่อนกำหนดการย้ายออกไป: เว็บไซต์ฝึกทำข้อสอบนี้คาดว่าจะย้ายไปยังที่อยู่ใหม่ในช่วงกลางเดือนมกราคม 2027 วันที่แน่นอนจะประกาศให้ทราบที่นี่',
    en: 'The move has been postponed: this practice site is now expected to move to a new address in mid-January 2027. The exact date will be announced here.',
    fil: 'Ipinagpaliban ang paglipat: inaasahang lilipat ang practice site na ito sa bagong address sa kalagitnaan ng Enero 2027. Iaanunsyo rito ang eksaktong petsa.',
  },
  'notice.move.l1': {
    'zh-TW': '屆時打開現在的網址會自動轉到新站，不用另外記網址。',
    vi: 'Sau khi chuyển trang, mở địa chỉ hiện tại sẽ tự động chuyển sang trang mới, bạn không cần nhớ địa chỉ mới.',
    id: 'Setelah pemindahan, membuka alamat yang sekarang akan otomatis dialihkan ke situs baru. Anda tidak perlu mengingat alamat baru.',
    th: 'หลังการย้าย เมื่อเปิดที่อยู่ปัจจุบัน ระบบจะพาไปยังเว็บไซต์ใหม่โดยอัตโนมัติ ไม่ต้องจำที่อยู่ใหม่',
    en: 'After the move, opening the current address will take you to the new site automatically. You do not need to remember a new address.',
    fil: 'Pagkatapos ng paglipat, kapag binuksan ang kasalukuyang address ay awtomatiko kang dadalhin sa bagong site. Hindi mo na kailangang tandaan ang bagong address.',
  },
  'notice.move.l2': {
    'zh-TW': '已加到手機主畫面的捷徑，屆時請刪除後重新加入。',
    vi: 'Nếu bạn đã thêm lối tắt vào màn hình chính của điện thoại, khi đó vui lòng xóa và thêm lại.',
    id: 'Jika Anda sudah menambahkan pintasan ke layar utama ponsel, silakan hapus lalu tambahkan lagi setelah pemindahan.',
    th: 'หากเคยเพิ่มทางลัดไว้บนหน้าจอหลักของโทรศัพท์ กรุณาลบแล้วเพิ่มใหม่หลังการย้าย',
    en: 'If you added a shortcut to your phone\'s home screen, please delete it and add it again after the move.',
    fil: 'Kung nagdagdag ka ng shortcut sa home screen ng iyong telepono, pakibura ito at idagdag muli pagkatapos ng paglipat.',
  },
  'notice.move.l3': {
    'zh-TW': '作答到一半的卷子不會帶到新站，搬遷前請先交卷。成績紀錄與收藏標記會自動帶過去。',
    vi: 'Bài thi đang làm dở sẽ không được chuyển sang trang mới, vui lòng nộp bài trước khi chuyển trang. Lịch sử điểm và các câu đã đánh dấu sẽ được tự động chuyển sang.',
    id: 'Ujian yang belum selesai tidak akan dipindahkan ke situs baru. Harap kumpulkan sebelum pemindahan. Riwayat nilai dan tanda akan dipindahkan secara otomatis.',
    th: 'ข้อสอบที่ทำค้างไว้จะไม่ถูกย้ายไปยังเว็บไซต์ใหม่ กรุณาส่งข้อสอบก่อนการย้าย ประวัติคะแนนและบุ๊คมาร์กจะถูกย้ายไปโดยอัตโนมัติ',
    en: 'Unfinished tests will not be carried over. Please submit them before the move. Your score records and bookmarks will be carried over automatically.',
    fil: 'Ang mga pagsusulit na hindi pa tapos ay hindi madadala sa bagong site. Pakisumite ang mga ito bago ang paglipat. Awtomatikong madadala ang iyong mga tala ng iskor at mga naka-bookmark.',
  },
  'notice.p1': {
    'zh-TW': '本網站題目僅供參考使用，內容可能因法規更新尚未修正，或題目本身仍有疏漏，請以最新法規為準。',
    vi: 'Các câu hỏi trên trang web này chỉ để tham khảo. Nội dung có thể chưa được cập nhật theo quy định mới nhất.',
    id: 'Soal-soal di situs ini hanya untuk referensi. Konten mungkin belum diperbarui sesuai peraturan terbaru.',
    th: 'คำถามในเว็บไซต์นี้เป็นเพียงข้อมูลอ้างอิง เนื้อหาอาจยังไม่ได้อัปเดตตามกฎระเบียบล่าสุด',
    en: 'Questions on this website are for reference only. Content may not be updated according to the latest regulations.',
  },
  'notice.btn': {
    'zh-TW': '我已了解，開始練習',
    vi: 'Tôi đã hiểu, bắt đầu luyện tập',
    id: 'Saya mengerti, mulai latihan',
    th: 'ฉันเข้าใจแล้ว เริ่มฝึกฝน',
    en: 'I understand, start practicing',
  },
  'preexam.cancel': { 'zh-TW': '取消', vi: 'Hủy', id: 'Batal', th: 'ยกเลิก', en: 'Cancel' },
  'preexam.start': { 'zh-TW': '開始測驗', vi: 'Bắt đầu kiểm tra', id: 'Mulai Ujian', th: 'เริ่มสอบ', en: 'Start Exam' },
  'select.heading': { 'zh-TW': '選擇練習職類', vi: 'Chọn loại hình luyện tập', id: 'Pilih Jenis Latihan', th: 'เลือกประเภทการฝึก', en: 'Select Practice Category' },
  'select.desc': {
    'zh-TW': '從下拉選單選取職類，系統將隨機抽選題目作答，滿分 100 分，60 分及格。',
    vi: 'Chọn loại hình từ danh sách, hệ thống sẽ chọn ngẫu nhiên câu hỏi. Điểm tối đa 100, đạt 60 điểm.',
    id: 'Pilih jenis dari daftar, sistem akan memilih soal secara acak. Skor maksimal 100, lulus 60.',
    th: 'เลือกประเภทจากรายการ ระบบจะสุ่มเลือกคำถาม คะแนนเต็ม 100 ผ่าน 60',
    en: 'Select a category. Questions are randomly selected. Full score 100, passing score 60.',
  },
  // 技檢官方題庫 2027-01-01 換版提醒；外語題庫只有堆高機與固定式起重機
  'select.bank2027': {
    'zh-TW': '堆高機、固定式／移動式起重機、第一種壓力容器、職業安全衛生管理員：2027 年起報名者考新版題庫，本站自 2027 年 1 月 1 日起只提供新版；2026 年底前報名者考舊版，請在 2026 年 12 月 31 日前練習。',
    vi: 'Xe nâng, Cần trục cố định: người đăng ký thi từ năm 2027 sẽ thi theo bộ câu hỏi mới; từ ngày 1 tháng 1 năm 2027, trang này chỉ còn bộ câu hỏi mới. Người đăng ký thi đến hết năm 2026 vẫn thi theo bộ câu hỏi cũ, vui lòng luyện tập chậm nhất là ngày 31 tháng 12 năm 2026.',
    id: 'Forklift, Crane tetap: pendaftar ujian mulai 2027 memakai bank soal baru; mulai 1 Januari 2027 situs ini hanya menyediakan bank soal baru. Pendaftar ujian sampai akhir 2026 tetap memakai bank soal lama; silakan berlatih paling lambat 31 Desember 2026.',
    th: 'รถยก เครนชนิดอยู่กับที่: ผู้สมัครสอบตั้งแต่ปี 2027 ใช้ข้อสอบชุดใหม่ และตั้งแต่วันที่ 1 มกราคม 2027 เว็บไซต์นี้จะมีเฉพาะข้อสอบชุดใหม่ ผู้สมัครสอบภายในสิ้นปี 2026 ยังใช้ข้อสอบชุดเก่า กรุณาฝึกทำภายในวันที่ 31 ธันวาคม 2026',
    en: 'Forklift, Fixed Crane: if you register for the exam in 2027 or later, your exam uses the new question bank. From January 1, 2027, this site has only the new question bank. If you register for the exam by the end of 2026, your exam uses the old one, so practice by December 31, 2026.',
    fil: 'Forklift, Fixed Crane: kung magpaparehistro ka para sa pagsusulit mula 2027, bagong mga tanong ang gagamitin. Simula Enero 1, 2027, bagong mga tanong na lang ang nasa site na ito. Kung nagparehistro ka para sa pagsusulit hanggang katapusan ng 2026, lumang mga tanong pa rin ang gagamitin; mag-practice nang hindi lalampas sa Disyembre 31, 2026.',
  },
  'select.placeholder': { 'zh-TW': '— 請選擇職類 —', vi: '— Vui lòng chọn —', id: '— Silakan pilih —', th: '— กรุณาเลือก —', en: '— Please select —' },
  'select.category': { 'zh-TW': '選擇職類', vi: 'Chọn loại hình', id: 'Pilih Jenis', th: 'เลือกประเภท', en: 'Select Category' },
  'select.mode': { 'zh-TW': '選擇模式', vi: 'Chọn chế độ', id: 'Pilih Mode', th: 'เลือกโหมด', en: 'Select Mode' },
  'select.start': { 'zh-TW': '開始測驗', vi: 'Bắt đầu', id: 'Mulai', th: 'เริ่ม', en: 'Start' },
  'select.loading': { 'zh-TW': '載入職類中…', vi: 'Đang tải...', id: 'Memuat...', th: 'กำลังโหลด...', en: 'Loading...' },
  'mode.normal': { 'zh-TW': '標準模式', vi: 'Chế độ tiêu chuẩn', id: 'Mode Standar', th: 'โหมดมาตรฐาน', en: 'Standard Mode' },
  'mode.speed': { 'zh-TW': '急速模式', vi: 'Chế độ nhanh', id: 'Mode Cepat', th: 'โหมดเร็ว', en: 'Speed Mode' },
  'mode.questions': { 'zh-TW': '題', vi: 'câu', id: 'soal', th: 'ข้อ', en: 'Qs' },
  'mode.minutes': { 'zh-TW': '分鐘', vi: 'phút', id: 'menit', th: 'นาที', en: 'min' },
  'info.timed': { 'zh-TW': '限時作答', vi: 'Giới hạn thời gian', id: 'Waktu Terbatas', th: 'จำกัดเวลา', en: 'Timed Exam' },
  'info.timed.detail': { 'zh-TW': '標準 80 題 / 急速 20 題', vi: 'Tiêu chuẩn 80 câu / Nhanh 20 câu', id: 'Standar 80 soal / Cepat 20 soal', th: 'มาตรฐาน 80 ข้อ / เร็ว 20 ข้อ', en: 'Standard 80 Qs / Speed 20 Qs' },
  'info.instant': { 'zh-TW': '即時作答判斷', vi: 'Kết quả tức thì', id: 'Hasil Langsung', th: 'ผลทันที', en: 'Instant Results' },
  'info.instant.detail': { 'zh-TW': '答完立即顯示對錯', vi: 'Hiển thị đúng/sai ngay', id: 'Tampilkan benar/salah langsung', th: 'แสดงถูก/ผิดทันที', en: 'Shows correct/wrong immediately' },
  'info.feedback': { 'zh-TW': '題目反饋機制', vi: 'Phản hồi câu hỏi', id: 'Umpan Balik Soal', th: 'แจ้งปัญหาคำถาม', en: 'Question Feedback' },
  'info.feedback.detail': { 'zh-TW': '協助維護題庫品質', vi: 'Giúp cải thiện chất lượng', id: 'Bantu tingkatkan kualitas', th: 'ช่วยปรับปรุงคุณภาพ', en: 'Help improve quality' },
  'cat.total.prefix': { 'zh-TW': '題庫共', vi: 'Tổng cộng', id: 'Total', th: 'ทั้งหมด', en: 'Total' },
  'cat.total.suffix': { 'zh-TW': '題，隨機抽選作答', vi: 'câu, chọn ngẫu nhiên', id: 'soal, dipilih acak', th: 'ข้อ สุ่มเลือก', en: 'questions, randomly selected' },
  'exam.title': { 'zh-TW': '作答中 — 管理職類測驗線上練習', vi: 'Đang kiểm tra', id: 'Sedang Ujian', th: 'กำลังสอบ', en: 'Exam in Progress' },
  'exam.loading': { 'zh-TW': '載入題庫中…', vi: 'Đang tải câu hỏi...', id: 'Memuat soal...', th: 'กำลังโหลดคำถาม...', en: 'Loading questions...' },
  'exam.q.prefix': { 'zh-TW': '第 ', vi: 'Câu ', id: 'Soal ', th: 'ข้อ ', en: 'Q' },
  'exam.q.of': { 'zh-TW': ' 題 / 共 ', vi: ' / Tổng ', id: ' / Total ', th: ' / ทั้งหมด ', en: ' of ' },
  'exam.q.unit': { 'zh-TW': ' 題', vi: ' câu', id: ' soal', th: ' ข้อ', en: '' },
  'exam.answered': { 'zh-TW': '已答', vi: 'Đã trả lời', id: 'Dijawab', th: 'ตอบแล้ว', en: 'Answered' },
  'exam.btn.end': { 'zh-TW': '提前結束', vi: 'Kết thúc sớm', id: 'Akhiri', th: 'จบก่อน', en: 'End Early' },
  'exam.btn.prev': { 'zh-TW': '← 上一題', vi: '← Trước', id: '← Sebelumnya', th: '← ก่อนหน้า', en: '← Previous' },
  'exam.btn.next': { 'zh-TW': '下一題 →', vi: 'Tiếp →', id: 'Berikutnya →', th: 'ถัดไป →', en: 'Next →' },
  'exam.btn.finish': { 'zh-TW': '查看成績 →', vi: 'Xem kết quả →', id: 'Lihat Hasil →', th: 'ดูผลสอบ →', en: 'View Results →' },
  'exam.btn.hint': { 'zh-TW': '💡 查看答案', vi: '💡 Xem đáp án', id: '💡 Lihat Jawaban', th: '💡 ดูคำตอบ', en: '💡 Show Answer' },
  'exam.btn.feedback': { 'zh-TW': '💬 反饋', vi: '💬 Phản hồi', id: '💬 Umpan Balik', th: '💬 แจ้งปัญหา', en: '💬 Feedback' },
  'exam.correct': { 'zh-TW': '✅ 答對了！', vi: '✅ Đúng rồi!', id: '✅ Benar!', th: '✅ ถูกต้อง!', en: '✅ Correct!' },
  'exam.wrong.prefix': { 'zh-TW': '❌ 答錯了，正確答案為：', vi: '❌ Sai rồi, đáp án đúng là:', id: '❌ Salah, jawaban benar:', th: '❌ ผิด คำตอบที่ถูกคือ:', en: '❌ Wrong, correct answer:' },
  'exam.hint.prefix': { 'zh-TW': '💡 正確答案為：', vi: '💡 Đáp án đúng là:', id: '💡 Jawaban benar:', th: '💡 คำตอบที่ถูกคือ:', en: '💡 Correct answer:' },
  'exam.hint.suffix': { 'zh-TW': '（已查看答案，此題不列入計分）', vi: '(Đã xem đáp án, không tính điểm)', id: '(Sudah lihat jawaban, tidak dihitung)', th: '(ดูคำตอบแล้ว ไม่นับคะแนน)', en: '(Answer viewed, not scored)' },
  'exam.noscore': { 'zh-TW': '💡 此題不列入計分', vi: '💡 Câu này không tính điểm', id: '💡 Soal ini tidak dihitung', th: '💡 ข้อนี้ไม่นับคะแนน', en: '💡 Not scored' },
  'exam.bookmark.add': { 'zh-TW': '收藏此題', vi: 'Đánh dấu', id: 'Tandai', th: 'บุ๊คมาร์ก', en: 'Bookmark' },
  'exam.bookmark.remove': { 'zh-TW': '取消收藏', vi: 'Bỏ đánh dấu', id: 'Hapus tanda', th: 'ยกเลิกบุ๊คมาร์ก', en: 'Remove bookmark' },
  'exam.timeup': { 'zh-TW': '⏰ 時間到！自動交卷', vi: '⏰ Hết giờ! Tự động nộp bài', id: '⏰ Waktu habis! Otomatis dikumpulkan', th: '⏰ หมดเวลา! ส่งอัตโนมัติ', en: '⏰ Time up! Auto-submitted' },
  'exam.nav.expand': { 'zh-TW': '▼ 展開題目導覽', vi: '▼ Mở danh sách', id: '▼ Buka navigasi', th: '▼ เปิดเมนู', en: '▼ Expand' },
  'exam.nav.collapse': { 'zh-TW': '▲ 收合題目導覽', vi: '▲ Đóng danh sách', id: '▲ Tutup navigasi', th: '▲ ปิดเมนู', en: '▲ Collapse' },
  'exam.review.suffix': { 'zh-TW': '（錯題複習）', vi: '(Ôn tập câu sai)', id: '(Review soal salah)', th: '(ทบทวนข้อผิด)', en: '(Error Review)' },
  'exam.speed.suffix': { 'zh-TW': '（急速模式）', vi: '(Chế độ nhanh)', id: '(Mode Cepat)', th: '(โหมดเร็ว)', en: '(Speed Mode)' },
  'endmodal.title': { 'zh-TW': '確定要提前結束？', vi: 'Bạn muốn kết thúc sớm?', id: 'Yakin ingin mengakhiri?', th: 'แน่ใจว่าจะจบก่อน?', en: 'End exam early?' },
  'endmodal.body': { 'zh-TW': '尚未作答的題目將不計分，確定要結束並查看成績嗎？', vi: 'Các câu chưa trả lời sẽ không được tính điểm. Bạn có chắc chắn?', id: 'Soal yang belum dijawab tidak akan dinilai. Yakin?', th: 'ข้อที่ยังไม่ตอบจะไม่ได้คะแนน แน่ใจหรือไม่?', en: 'Unanswered questions won\'t be scored. Are you sure?' },
  'endmodal.continue': { 'zh-TW': '繼續作答', vi: 'Tiếp tục', id: 'Lanjutkan', th: 'ทำต่อ', en: 'Continue' },
  'endmodal.confirm': { 'zh-TW': '確定結束', vi: 'Kết thúc', id: 'Akhiri', th: 'จบ', en: 'End Exam' },
  'fb.title': { 'zh-TW': '💬 題目反饋', vi: '💬 Phản hồi câu hỏi', id: '💬 Umpan Balik Soal', th: '💬 แจ้งปัญหาคำถาม', en: '💬 Question Feedback' },
  'fb.type': { 'zh-TW': '反饋類型', vi: 'Loại phản hồi', id: 'Jenis', th: 'ประเภท', en: 'Type' },
  'fb.type.q': { 'zh-TW': '題目有誤', vi: 'Câu hỏi sai', id: 'Soal salah', th: 'คำถามผิด', en: 'Wrong question' },
  'fb.type.a': { 'zh-TW': '答案有誤', vi: 'Đáp án sai', id: 'Jawaban salah', th: 'คำตอบผิด', en: 'Wrong answer' },
  'fb.type.o': { 'zh-TW': '選項有誤', vi: 'Lựa chọn sai', id: 'Opsi salah', th: 'ตัวเลือกผิด', en: 'Wrong option' },
  'fb.type.other': { 'zh-TW': '其他', vi: 'Khác', id: 'Lainnya', th: 'อื่นๆ', en: 'Other' },
  'fb.desc': { 'zh-TW': '補充說明（建議填寫）', vi: 'Mô tả thêm (nên điền)', id: 'Keterangan tambahan (disarankan)', th: 'รายละเอียดเพิ่มเติม (แนะนำให้กรอก)', en: 'Additional details (recommended)' },
  'fb.placeholder': { 'zh-TW': '例：缺圖、答案我覺得是 X、選項看不懂…', vi: 'Ví dụ: thiếu hình, đáp án nên là X, không hiểu lựa chọn…', id: 'Contoh: tidak ada gambar, jawaban seharusnya X, opsi tidak jelas…', th: 'ตัวอย่าง: ไม่มีรูป คำตอบควรเป็น X ไม่เข้าใจตัวเลือก…', en: 'Example: missing image, answer should be X, unclear option…' },
  'fb.cancel': { 'zh-TW': '取消', vi: 'Hủy', id: 'Batal', th: 'ยกเลิก', en: 'Cancel' },
  'fb.submit': { 'zh-TW': '送出', vi: 'Gửi', id: 'Kirim', th: 'ส่ง', en: 'Submit' },
  'fb.success': { 'zh-TW': '✅ 反饋已送出，感謝你！', vi: '✅ Đã gửi, cảm ơn bạn!', id: '✅ Terkirim, terima kasih!', th: '✅ ส่งเรียบร้อย ขอบคุณ!', en: '✅ Submitted, thank you!' },
  'fb.error': { 'zh-TW': '⚠️ 反饋送出失敗，請檢查網路連線。', vi: '⚠️ Gửi thất bại, kiểm tra mạng.', id: '⚠️ Gagal mengirim, periksa koneksi.', th: '⚠️ ส่งไม่สำเร็จ ตรวจสอบเครือข่าย', en: '⚠️ Failed to submit, check connection.' },
  'result.title': { 'zh-TW': '測驗成績', vi: 'Kết quả kiểm tra', id: 'Hasil Ujian', th: 'ผลสอบ', en: 'Exam Results' },
  'result.loading': { 'zh-TW': '計算中…', vi: 'Đang tính...', id: 'Menghitung...', th: 'กำลังคำนวณ...', en: 'Calculating...' },
  'result.correct': { 'zh-TW': '答對：', vi: 'Đúng:', id: 'Benar:', th: 'ถูก:', en: 'Correct:' },
  'result.wrong': { 'zh-TW': '答錯：', vi: 'Sai:', id: 'Salah:', th: 'ผิด:', en: 'Wrong:' },
  'result.hinted': { 'zh-TW': '看答案：', vi: 'Xem đáp án:', id: 'Lihat jawaban:', th: 'ดูคำตอบ:', en: 'Viewed:' },
  'result.skipped': { 'zh-TW': '未答：', vi: 'Bỏ qua:', id: 'Dilewati:', th: 'ไม่ตอบ:', en: 'Skipped:' },
  'result.time': { 'zh-TW': '用時：', vi: 'Thời gian:', id: 'Waktu:', th: 'เวลา:', en: 'Time:' },
  'result.disclaimer': { 'zh-TW': '※ 查看答案的題目不列入計分。60 分及格。', vi: '※ Câu đã xem đáp án không tính điểm. Đạt 60.', id: '※ Soal yang dilihat jawabannya tidak dihitung. Lulus 60.', th: '※ ข้อที่ดูคำตอบไม่นับคะแนน ผ่าน 60', en: '※ Viewed answers not scored. Pass: 60.' },
  'result.btn.home': { 'zh-TW': '← 選擇其他職類', vi: '← Chọn loại khác', id: '← Pilih jenis lain', th: '← เลือกประเภทอื่น', en: '← Choose another' },
  'result.btn.retry': { 'zh-TW': '🔄 重新練習', vi: '🔄 Làm lại', id: '🔄 Ulangi', th: '🔄 ทำใหม่', en: '🔄 Retry' },
  'result.btn.review': { 'zh-TW': '📝 練習未掌握', vi: '📝 Ôn câu chưa nắm', id: '📝 Latih yang belum dikuasai', th: '📝 ฝึกข้อที่ยังไม่ผ่าน', en: '📝 Practice unmastered' },
  'result.perfect': { 'zh-TW': '🌟 全部答對！', vi: '🌟 Đúng hết!', id: '🌟 Semua benar!', th: '🌟 ถูกทั้งหมด!', en: '🌟 Perfect score!' },
  'result.pass': { 'zh-TW': '及格', vi: 'Đạt', id: 'Lulus', th: 'ผ่าน', en: 'Pass' },
  'result.fail': { 'zh-TW': '未及格', vi: 'Không đạt', id: 'Tidak lulus', th: 'ไม่ผ่าน', en: 'Fail' },
  'result.score.unit': { 'zh-TW': '分', vi: 'điểm', id: 'poin', th: 'คะแนน', en: 'pts' },
  'result.your.answer': { 'zh-TW': '你的答案：', vi: 'Đáp án của bạn:', id: 'Jawaban Anda:', th: 'คำตอบของคุณ:', en: 'Your answer:' },
  'result.correct.answer': { 'zh-TW': '正確答案：', vi: 'Đáp án đúng:', id: 'Jawaban benar:', th: 'คำตอบที่ถูก:', en: 'Correct answer:' },
  'result.explanation': { 'zh-TW': '📘 解析', vi: '📘 Giải thích', id: '📘 Penjelasan', th: '📘 คำอธิบาย', en: '📘 Explanation' },
  'result.legalBasis': { 'zh-TW': '📜 法規依據（全國法規資料庫）', vi: '📜 Căn cứ pháp luật (CSDL pháp luật quốc gia)', id: '📜 Dasar hukum (Basis Data Hukum Nasional)', th: '📜 กฎหมายอ้างอิง (ฐานข้อมูลกฎหมายแห่งชาติ)', en: '📜 Legal basis (Laws & Regulations Database)' },
  'result.legalBasis.law': { 'zh-TW': '全文', vi: 'Toàn văn', id: 'Teks lengkap', th: 'ฉบับเต็ม', en: 'Full text' },
  'result.explanation.note': {
    'zh-TW': '※ 本解析由 AI 輔助產生，法規內容以全國法規資料庫（law.moj.gov.tw）最新條文為準；如對解析有疑慮，請點選該題「💬 反饋」並選「解析有誤」，由管理者確認後修正。',
    vi: '※ Phần giải thích do AI hỗ trợ tạo ra; nội dung pháp luật lấy theo điều văn mới nhất trên Cơ sở dữ liệu pháp luật quốc gia (law.moj.gov.tw). Nếu có thắc mắc, hãy bấm「💬 Phản hồi」ở câu đó và chọn「Giải thích sai」để quản trị viên kiểm tra và sửa.',
    id: '※ Penjelasan ini dibuat dengan bantuan AI; isi peraturan mengacu pada pasal terbaru di Basis Data Hukum Nasional (law.moj.gov.tw). Jika ragu, klik「💬 Umpan Balik」pada soal tersebut dan pilih「Penjelasan salah」agar admin memeriksa dan memperbaikinya.',
    th: '※ คำอธิบายนี้สร้างโดยมี AI ช่วย เนื้อหากฎหมายให้ยึดตามมาตราล่าสุดในฐานข้อมูลกฎหมายแห่งชาติ (law.moj.gov.tw) หากสงสัย กด「💬 แจ้งปัญหา」ที่ข้อนั้นแล้วเลือก「คำอธิบายผิด」เพื่อให้ผู้ดูแลตรวจสอบและแก้ไข',
    en: '※ Explanations are AI-assisted; for legal content, the latest articles in the Laws & Regulations Database (law.moj.gov.tw) prevail. If in doubt, tap「💬 Feedback」on that question and choose「Wrong explanation」so an administrator can review and correct it.'
  },
  'fb.type.explanation': { 'zh-TW': '解析有誤', vi: 'Giải thích sai', id: 'Penjelasan salah', th: 'คำอธิบายผิด', en: 'Wrong explanation' },
  'result.status.hinted': { 'zh-TW': '（已查看答案）', vi: '(Đã xem đáp án)', id: '(Sudah lihat jawaban)', th: '(ดูคำตอบแล้ว)', en: '(Answer viewed)' },
  'result.status.skipped': { 'zh-TW': '（未作答）', vi: '(Chưa trả lời)', id: '(Belum dijawab)', th: '(ไม่ได้ตอบ)', en: '(Skipped)' },
  'result.status.wrong': { 'zh-TW': '（答錯）', vi: '(Sai)', id: '(Salah)', th: '(ผิด)', en: '(Wrong)' },
  'result.history': { 'zh-TW': '📊 最近成績紀錄', vi: '📊 Lịch sử gần đây', id: '📊 Riwayat terbaru', th: '📊 ประวัติล่าสุด', en: '📊 Recent history' },
  'result.current': { 'zh-TW': '本次', vi: 'Lần này', id: 'Kali ini', th: 'ครั้งนี้', en: 'This time' },
  'history.title': { 'zh-TW': '📊 最近練習紀錄', vi: '📊 Lịch sử luyện tập', id: '📊 Riwayat latihan', th: '📊 ประวัติการฝึก', en: '📊 Practice history' },
  'resume.title': { 'zh-TW': '📂 發現未完成的測驗', vi: '📂 Bài kiểm tra chưa hoàn thành', id: '📂 Ujian belum selesai', th: '📂 พบการสอบที่ยังไม่เสร็จ', en: '📂 Unfinished exam found' },
  'resume.btn': { 'zh-TW': '繼續作答', vi: 'Tiếp tục', id: 'Lanjutkan', th: 'ทำต่อ', en: 'Continue' },
  'resume.discard': { 'zh-TW': '捨棄', vi: 'Hủy bỏ', id: 'Buang', th: 'ลบทิ้ง', en: 'Discard' },
  'resume.discarded': { 'zh-TW': '已捨棄存檔', vi: 'Đã hủy bỏ', id: 'Sudah dihapus', th: 'ลบแล้ว', en: 'Discarded' },
  'resume.restored': { 'zh-TW': '📂 已恢復上次進度', vi: '📂 Đã khôi phục', id: '📂 Dipulihkan', th: '📂 กู้คืนแล้ว', en: '📂 Progress restored' },
  'theme.dark': { 'zh-TW': '切換深色模式', vi: 'Chế độ tối', id: 'Mode Gelap', th: 'โหมดมืด', en: 'Dark Mode' },
  'theme.light': { 'zh-TW': '切換淺色模式', vi: 'Chế độ sáng', id: 'Mode Terang', th: 'โหมดสว่าง', en: 'Light Mode' },
  'error.timeout': { 'zh-TW': '伺服器回應逾時，請稍後再試', vi: 'Máy chủ không phản hồi, thử lại', id: 'Server tidak merespons, coba lagi', th: 'เซิร์ฟเวอร์ไม่ตอบสนอง ลองใหม่', en: 'Server timed out, try again' },
  'error.load': { 'zh-TW': '載入題庫失敗：', vi: 'Tải thất bại:', id: 'Gagal memuat:', th: 'โหลดล้มเหลว:', en: 'Failed to load:' },
  'error.network': { 'zh-TW': '請確認網路連線正常或稍後再試。', vi: 'Kiểm tra kết nối mạng.', id: 'Periksa koneksi internet.', th: 'ตรวจสอบการเชื่อมต่อ', en: 'Check your internet connection.' },
  'load.retry': { 'zh-TW': '重新載入', vi: 'Tải lại', id: 'Muat ulang', th: 'โหลดใหม่', en: 'Reload' },
  'load.backup': { 'zh-TW': '已切換至最近 24 小時內的備援題庫', vi: 'Đang dùng bộ đề dự phòng trong 24 giờ', id: 'Menggunakan bank soal cadangan dalam 24 jam', th: 'ใช้คลังข้อสอบสำรองภายใน 24 ชั่วโมง', en: 'Using a question bank backup from the last 24 hours' },
  'error.back': { 'zh-TW': '← 返回首頁', vi: '← Về trang chủ', id: '← Ke beranda', th: '← กลับหน้าแรก', en: '← Back to home' },
  'image.modal.hint': { 'zh-TW': '點擊任意處關閉', vi: 'Nhấn để đóng', id: 'Klik untuk menutup', th: 'คลิกเพื่อปิด', en: 'Click to close' },
  'nav.exam': { 'zh-TW': '📝 測驗練習', vi: '📝 Luyện tập', id: '📝 Latihan', th: '📝 ฝึกฝน', en: '📝 Practice' },
  'nav.query': { 'zh-TW': '🔍 管理職類查詢', vi: '🔍 Tra cứu lịch thi', id: '🔍 Cari Jadwal', th: '🔍 ค้นหาตารางสอบ', en: '🔍 Exam Schedule' },
  'nav.examQuery': { 'zh-TW': '🛠️ 即測即評查詢', vi: '🛠️ Tra cứu thi ngay', id: '🛠️ Cari Tes Instan', th: '🛠️ ค้นหาทดสอบ', en: '🛠️ Instant Test' },
  'footer.org': { 'zh-TW': '社團法人中華民國工業安全衛生協會附設台中職業訓練中心', vi: 'Trung tâm Đào tạo Nghề Đài Trung', id: 'Pusat Pelatihan Kejuruan Taichung', th: 'ศูนย์ฝึกอาชีพไถจง', en: 'Taichung Vocational Training Center' },
  'footer.system': { 'zh-TW': '管理職類暨即測即評線上練習系統', vi: 'Hệ thống luyện tập trực tuyến', id: 'Sistem Latihan Online', th: 'ระบบฝึกฝนออนไลน์', en: 'Online Practice System' },
  'pwa.title': { 'zh-TW': '加入主畫面，像 App 一樣使用', vi: 'Thêm vào màn hình chính, dùng như ứng dụng', id: 'Tambahkan ke layar utama, gunakan seperti aplikasi', th: 'เพิ่มไปหน้าจอหลัก ใช้งานเหมือนแอป', en: 'Add to Home Screen, use like an app' },
  'pwa.desc': { 'zh-TW': '安裝到手機桌面，隨時開啟練習，支援離線作答。', vi: 'Cài đặt trên điện thoại, luyện tập mọi lúc, hỗ trợ ngoại tuyến.', id: 'Pasang di ponsel, latihan kapan saja, mendukung offline.', th: 'ติดตั้งบนมือถือ ฝึกได้ทุกเวลา รองรับออฟไลน์', en: 'Install on your phone, practice anytime, works offline.' },
  'pwa.ios': { 'zh-TW': 'Safari 點「分享」→「加入主畫面」', vi: 'Safari nhấn "Chia sẻ" → "Thêm vào MH chính"', id: 'Safari ketuk "Bagikan" → "Tambah ke Layar Utama"', th: 'Safari แตะ "แชร์" → "เพิ่มไปหน้าจอหลัก"', en: 'Safari tap "Share" → "Add to Home Screen"' },
  'pwa.android': { 'zh-TW': 'Chrome 點「⋮ 選單」→「加入主畫面」', vi: 'Chrome nhấn "⋮ Menu" → "Thêm vào MH chính"', id: 'Chrome ketuk "⋮ Menu" → "Tambah ke Layar Utama"', th: 'Chrome แตะ "⋮ เมนู" → "เพิ่มไปหน้าจอหลัก"', en: 'Chrome tap "⋮ Menu" → "Add to Home Screen"' },
  'mode.mock': { 'zh-TW': '模擬考', vi: 'Thi thử', id: 'Simulasi Ujian', th: 'สอบจำลอง', en: 'Mock Exam' },
  'fb.queued': { 'zh-TW': '📦 已暫存，上線後自動送出', vi: '📦 Đã lưu, sẽ gửi khi có mạng', id: '📦 Tersimpan, akan dikirim saat online', th: '📦 บันทึกแล้ว จะส่งเมื่อออนไลน์', en: '📦 Saved, will send when online' },
  'result.ratio.op': { 'zh-TW': '操作科目', vi: 'Môn vận hành', id: 'Mata pelajaran operasi', th: 'วิชาปฏิบัติ', en: 'Operation' },
  'result.ratio.cm': { 'zh-TW': '共同科目', vi: 'Môn chung', id: 'Mata pelajaran umum', th: 'วิชาร่วม', en: 'Common' },
  'group.業務主管': { 'zh-TW': '業務主管', vi: 'Quản lý', id: 'Manajer', th: 'ผู้จัดการ', en: 'Manager' },
  'group.作業主管': { 'zh-TW': '作業主管', vi: 'Giám sát', id: 'Supervisor', th: 'หัวหน้างาน', en: 'Supervisor' },
  'group.職護': { 'zh-TW': '職護', vi: 'Y tá', id: 'Perawat K3', th: 'พยาบาล', en: 'Nurse' },
  'group.全國技術士': { 'zh-TW': '全國技術士', vi: 'Kỹ thuật viên quốc gia', id: 'Teknisi Nasional', th: 'ช่างเทคนิคแห่งชาติ', en: 'National Technician' },
  'group.即測即評': { 'zh-TW': '即測即評', vi: 'Đánh giá tức thì', id: 'Penilaian Langsung', th: 'ประเมินทันที', en: 'Instant Assessment' },
  'font.size': {
    'zh-TW': '字體大小', vi: 'Cỡ chữ', id: 'Ukuran teks', th: 'ขนาดตัวอักษร',
    en: 'Text size', fil: 'Laki ng teksto',
  },
  'font.normal': {
    'zh-TW': '標準', vi: 'Bình thường', id: 'Normal', th: 'ปกติ',
    en: 'Normal', fil: 'Karaniwan',
  },
  'font.large': {
    'zh-TW': '大', vi: 'Lớn', id: 'Besar', th: 'ใหญ่', en: 'Large', fil: 'Malaki',
  },
  'font.xlarge': {
    'zh-TW': '特大', vi: 'Rất lớn', id: 'Sangat besar', th: 'ใหญ่มาก',
    en: 'Extra large', fil: 'Napakalaki',
  },
  'font.next': {
    'zh-TW': '切換至', vi: 'Đổi sang', id: 'Ubah ke', th: 'เปลี่ยนเป็น',
    en: 'Switch to', fil: 'Palitan sa',
  },
  'updates.title': {
    'zh-TW': '題庫重大更新', vi: 'Cập nhật quan trọng', id: 'Pembaruan penting',
    th: 'การอัปเดตสำคัญ', en: 'Important question bank updates', fil: 'Mahahalagang update sa mga tanong',
  },
  'exam.home': {
    'zh-TW': '返回首頁', vi: 'Về trang chủ', id: 'Ke beranda', th: 'กลับหน้าแรก',
    en: 'Home', fil: 'Pangunahing pahina',
  },
  'exam.multi': {
    'zh-TW': '複選題', vi: 'Chọn nhiều đáp án', id: 'Pilihan ganda lebih dari satu',
    th: 'เลือกได้หลายคำตอบ', en: 'Multiple answers', fil: 'Maraming sagot',
  },
  'exam.submit.multi': {
    'zh-TW': '送出答案', vi: 'Gửi đáp án', id: 'Kirim jawaban', th: 'ส่งคำตอบ',
    en: 'Submit answer', fil: 'Isumite ang sagot',
  },
  'exam.choices': {
    'zh-TW': '作答選項', vi: 'Các lựa chọn', id: 'Pilihan jawaban', th: 'ตัวเลือกคำตอบ',
    en: 'Answer choices', fil: 'Mga pagpipiliang sagot',
  },
  'exam.image': {
    'zh-TW': '題目圖片', vi: 'Hình câu hỏi', id: 'Gambar soal', th: 'ภาพคำถาม',
    en: 'Question image', fil: 'Larawan ng tanong',
  },
  'exam.option': {
    'zh-TW': '選項', vi: 'Lựa chọn', id: 'Pilihan', th: 'ตัวเลือก',
    en: 'Option', fil: 'Pagpipilian',
  },
  'home.title': {
    'zh-TW': '返回首頁？', vi: 'Về trang chủ?', id: 'Kembali ke beranda?', th: 'กลับหน้าแรกหรือไม่?',
    en: 'Return to home?', fil: 'Bumalik sa pangunahing pahina?',
  },
  'home.body': {
    'zh-TW': '保留目前題目、答案與剩餘時間，暫停測驗並返回首頁。之後可按「繼續作答」恢復，不會交卷或產生成績。',
    vi: 'Lưu câu hỏi, câu trả lời và thời gian còn lại, rồi tạm dừng và về trang chủ. Chọn tiếp tục để làm lại từ đây. Bài chưa được nộp hay chấm điểm.',
    id: 'Simpan soal, jawaban, dan sisa waktu, lalu jeda dan kembali ke beranda. Pilih lanjutkan untuk meneruskan. Ujian tidak dikumpulkan atau dinilai.',
    th: 'บันทึกคำถาม คำตอบ และเวลาที่เหลือ แล้วพักการสอบและกลับหน้าแรก เลือกทำต่อเพื่อกลับมาสอบ โดยยังไม่ส่งข้อสอบหรือให้คะแนน',
    en: 'Save the questions, answers, and remaining time, then pause and return home. Choose Continue to resume. This will not submit or grade the exam.',
    fil: 'I-save ang mga tanong, sagot, at natitirang oras, pagkatapos ay ihinto muna at bumalik sa pangunahing pahina. Piliin ang Magpatuloy upang ituloy. Hindi pa ito isusumite o mamarkahan.',
  },
  'home.review.body': {
    'zh-TW': '返回首頁不會交卷或產生成績。錯題複習的目前進度不會存檔，可從原成績頁重新開始複習。',
    vi: 'Về trang chủ mà không nộp hay chấm điểm. Tiến độ ôn tập này không được lưu; có thể bắt đầu lại từ trang kết quả.',
    id: 'Kembali tanpa mengumpulkan atau menilai. Progres ulasan ini tidak disimpan; mulai lagi dari halaman hasil.',
    th: 'กลับหน้าแรกโดยไม่ส่งข้อสอบหรือให้คะแนน ความคืบหน้าการทบทวนนี้จะไม่ถูกบันทึก เริ่มทบทวนใหม่ได้จากหน้าผลสอบ',
    en: 'Return without submitting or grading. This review progress will not be saved; restart the review from the results page.',
    fil: 'Bumalik nang hindi isinusumite o minamarkahan. Hindi mase-save ang progreso ng pagrepaso; maaari itong simulan muli mula sa pahina ng resulta.',
  },
  'home.cancel': {
    'zh-TW': '繼續作答', vi: 'Tiếp tục làm bài', id: 'Lanjutkan ujian', th: 'ทำข้อสอบต่อ',
    en: 'Keep answering', fil: 'Magpatuloy sa pagsagot',
  },
  'home.save': {
    'zh-TW': '保留進度並返回', vi: 'Lưu và về trang chủ', id: 'Simpan dan kembali', th: 'บันทึกและกลับ',
    en: 'Save and return', fil: 'I-save at bumalik',
  },
  'home.save.error': {
    'zh-TW': '無法儲存進度，尚未離開測驗。請允許瀏覽器儲存資料，或繼續作答後交卷。',
    vi: 'Không thể lưu tiến độ. Bạn vẫn ở trong bài kiểm tra. Cho phép trình duyệt lưu dữ liệu hoặc tiếp tục và nộp bài.',
    id: 'Progres tidak dapat disimpan. Anda masih di ujian. Izinkan penyimpanan browser atau lanjutkan dan kumpulkan.',
    th: 'บันทึกความคืบหน้าไม่ได้ คุณยังอยู่ในการสอบ โปรดอนุญาตให้เบราว์เซอร์บันทึกข้อมูล หรือทำต่อและส่งข้อสอบ',
    en: 'Progress could not be saved. You have not left the exam. Allow browser storage, or keep answering and submit.',
    fil: 'Hindi ma-save ang progreso. Nasa pagsusulit ka pa rin. Payagan ang browser na mag-save ng data, o magpatuloy at isumite.',
  },
  'update.ready': {
    'zh-TW': '網站新版已準備完成，可以重新載入更新。',
    vi: 'Phiên bản mới đã sẵn sàng. Tải lại để cập nhật.',
    id: 'Versi baru siap. Muat ulang untuk memperbarui.',
    th: 'เว็บไซต์เวอร์ชันใหม่พร้อมแล้ว โหลดใหม่เพื่ออัปเดต',
    en: 'A new version is ready. Reload to update.',
    fil: 'Handa na ang bagong bersyon. I-reload upang mag-update.',
  },
  'update.exam': {
    'zh-TW': '網站新版已準備完成。本次作答不會中斷；保留進度返回首頁或交卷後即可使用新版。',
    vi: 'Phiên bản mới đã sẵn sàng. Bài thi không bị gián đoạn; lưu và về trang chủ hoặc nộp bài để dùng phiên bản mới.',
    id: 'Versi baru siap. Ujian tidak terganggu; simpan dan kembali atau kumpulkan untuk menggunakan versi baru.',
    th: 'เวอร์ชันใหม่พร้อมแล้ว การสอบจะไม่ถูกขัดจังหวะ บันทึกและกลับหน้าแรก หรือส่งข้อสอบเพื่อใช้เวอร์ชันใหม่',
    en: 'A new version is ready. Your exam will not be interrupted; save and return home, or submit, to use the new version.',
    fil: 'Handa na ang bagong bersyon. Hindi maaantala ang pagsusulit; i-save at bumalik o isumite upang gamitin ito.',
  },
  'update.reload': {
    'zh-TW': '重新載入更新', vi: 'Tải lại', id: 'Muat ulang', th: 'โหลดใหม่',
    en: 'Reload to update', fil: 'I-reload para mag-update',
  },
};

// ===== 核心函式 =====
var sessionLang = 'zh-TW';
function getLang() {
  var lang = sessionLang;
  try { lang = localStorage.getItem('lang') || sessionLang; } catch (_) {}
  // v1 的 en 實際指向菲律賓題庫；保留既有使用者的選擇，避免升版後被改成英文。
  try {
    if (lang === 'en' && localStorage.getItem('lang_schema') !== '2') {
      lang = 'fil';
      localStorage.setItem('lang', lang);
      localStorage.setItem('lang_schema', '2');
    }
  } catch (_) {}
  sessionLang = LANGS[lang] ? lang : 'zh-TW';
  return sessionLang;
}

function setLang(lang) {
  if (!LANGS[lang]) return;
  sessionLang = lang;
  try {
    localStorage.setItem('lang', lang);
    localStorage.setItem('lang_schema', '2');
  } catch (_) {}
  applyI18n();
  window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

function t(key, fallback) {
  var lang = getLang();
  var entry = I18N[key];
  if (!entry) return fallback || key;
  if (typeof entry[lang] === 'string') return entry[lang];
  if (lang === 'fil' && typeof entry.en === 'string') return entry.en;
  return typeof entry['zh-TW'] === 'string' ? entry['zh-TW'] : fallback || key;
}

function applyI18n() {
  // 替換 data-i18n 元素
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    var text = t(key);
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = text;
    } else if (el.hasAttribute('title')) {
      el.title = text;
    } else {
      el.textContent = text;
    }
  });

  // 更新語言選擇列 active 狀態
  var lang = getLang();
  document.querySelectorAll('.lang-btn').forEach(function(btn) {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.documentElement.lang = lang === 'zh-TW' ? 'zh-Hant' : lang;
}

// 取得職類後綴（過濾用）
function getLangCatSuffix() {
  return LANG_CAT_SUFFIX[getLang()] || null;
}

// 翻譯職類名稱
function translateCatName(catId, catName) {
  var lang = getLang();
  if (lang === 'zh-TW') return catName;
  for (var zhKey in CAT_NAMES) {
    if (catId.indexOf(zhKey) >= 0) {
      return CAT_NAMES[zhKey][lang] || (lang === 'fil' && CAT_NAMES[zhKey].en) || catName;
    }
  }
  return catName;
}

// 頁面載入時自動套用
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', applyI18n);
} else {
  applyI18n();
}
