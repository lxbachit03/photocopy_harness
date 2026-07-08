import type { Post, PostCategory } from "./types";

/**
 * Seed posts standing in for Supabase until E03. Titles, dates, categories,
 * and the first post's body follow mockups 2f/3a/2g. One deliberately
 * unpublished post proves the visibility rule.
 */

export const postCategories: PostCategory[] = [
  { slug: "chat-lieu", labelVi: "Chất liệu", labelEn: "Materials" },
  { slug: "ky-thuat", labelVi: "Kỹ thuật", labelEn: "Techniques" },
  { slug: "quy-trinh", labelVi: "Quy trình", labelEn: "Process" },
];

export const posts: Post[] = [
  {
    id: "post-dinh-luong-giay",
    slugVi: "chon-dinh-luong-giay-cho-danh-thiep",
    titleVi: "Chọn định lượng giấy thế nào cho danh thiếp?",
    titleEn: "How to choose paper weight for business cards?",
    category: "chat-lieu",
    coverImageUrl: "",
    contentVi: [
      {
        type: "paragraph",
        text: "Định lượng (gsm) quyết định độ cứng cáp và cảm giác cầm của danh thiếp. Với đa số doanh nghiệp, 300gsm là điểm cân bằng giữa chi phí và chất lượng.",
      },
      { type: "heading", text: "Khi nào nên lên 350gsm?" },
      {
        type: "paragraph",
        text: "Khi bạn muốn ép kim, dập nổi hoặc cán màng đặc biệt — giấy dày giữ chi tiết gia công tốt hơn hẳn.",
      },
      {
        type: "quote",
        text: "Giấy tốt không cứu được thiết kế xấu, nhưng giấy xấu chắc chắn làm hỏng thiết kế đẹp.",
      },
    ],
    metaDescriptionVi:
      "250, 300 hay 350gsm — mỗi định lượng cho cảm giác cầm khác nhau. Bài viết giúp bạn chọn đúng cho ngân sách.",
    metaDescriptionEn:
      "250, 300 or 350gsm — each weight feels different in hand. This guide helps you pick the right one for your budget.",
    publishedAt: "2026-06-12",
  },
  {
    id: "post-can-mo-can-bong",
    slugVi: "can-mo-hay-can-bong-khi-nao-dung-gi",
    titleVi: "Cán mờ hay cán bóng: khi nào dùng gì?",
    category: "ky-thuat",
    coverImageUrl: "",
    contentVi: [
      {
        type: "paragraph",
        text: "Cán mờ cho cảm giác trầm, sang và hạn chế bám vân tay; cán bóng làm màu rực hơn và chịu ẩm tốt hơn. Lựa chọn phụ thuộc vào ấn phẩm và môi trường sử dụng.",
      },
      { type: "heading", text: "Gợi ý nhanh theo ấn phẩm" },
      {
        type: "paragraph",
        text: "Danh thiếp và bìa catalogue thường hợp cán mờ; tem nhãn, tờ rơi ngoài trời nên cán bóng để bền màu.",
      },
    ],
    metaDescriptionVi:
      "So sánh cán mờ và cán bóng theo cảm giác, độ bền và loại ấn phẩm phù hợp.",
    publishedAt: "2026-06-02",
  },
  {
    id: "post-checklist-file-in",
    slugVi: "chuan-bi-file-in-offset-checklist-5-buoc",
    titleVi: "Chuẩn bị file in offset: checklist 5 bước",
    category: "quy-trinh",
    coverImageUrl: "",
    contentVi: [
      {
        type: "paragraph",
        text: "File chuẩn giúp lên khuôn nhanh và tránh lệch màu. Trước khi gửi in, hãy kiểm tra hệ màu CMYK, tràn lề 2–3mm, font đã convert outline, ảnh đủ 300dpi và trang đúng thứ tự.",
      },
      {
        type: "compare",
        leftTitle: "File chuẩn",
        leftText: "CMYK, tràn lề đủ, font outline, ảnh 300dpi — in đúng hẹn, màu ổn định.",
        rightTitle: "File lỗi",
        rightText: "RGB, thiếu tràn lề, font hệ thống — phải sửa lại, dễ trễ tiến độ.",
      },
    ],
    metaDescriptionVi:
      "Checklist 5 bước kiểm tra file trước khi in offset: hệ màu, tràn lề, font, độ phân giải, thứ tự trang.",
    publishedAt: "2026-05-24",
  },
  {
    id: "post-giay-my-thuat",
    slugVi: "giay-my-thuat-6-loai-pho-bien",
    titleVi: "Giấy mỹ thuật: 6 loại phổ biến ở Việt Nam",
    category: "chat-lieu",
    coverImageUrl: "",
    contentVi: [
      {
        type: "paragraph",
        text: "Giấy mỹ thuật tạo khác biệt ngay từ cái chạm tay đầu tiên. Sáu dòng phổ biến: giấy vân trứng, vân sọc, ánh nhũ, kraft mỹ thuật, giấy bồi và giấy tái chế cao cấp.",
      },
    ],
    metaDescriptionVi:
      "Điểm qua 6 dòng giấy mỹ thuật phổ biến và ấn phẩm phù hợp với từng loại.",
    publishedAt: "2026-05-10",
  },
  {
    // Unpublished on purpose: proves the public visibility rule in tests/E2E.
    id: "post-draft-bao-gia",
    slugVi: "cach-doc-bao-gia-in-an",
    titleVi: "Cách đọc một bảng báo giá in ấn",
    category: "quy-trinh",
    coverImageUrl: "",
    contentVi: [{ type: "paragraph", text: "Bản nháp — chưa đăng." }],
    metaDescriptionVi: "Bản nháp — chưa đăng.",
  },
];
