/**
 * Seed for the `site_content` singleton (docs/product/partners-and-about.md).
 * Copy comes from mockups 2h/3b; the admin edit form arrives with E03/E04.
 */

export interface SiteContentValue {
  titleVi: string;
  titleEn?: string;
  textVi: string;
  textEn?: string;
}

export interface SiteContent {
  storyVi: string;
  storyEn?: string;
  /** Empty until the owner uploads real workshop photos (R2). */
  heroImageUrl: string;
  values: SiteContentValue[];
}

export const siteContent: SiteContent = {
  storyVi:
    "Bắt đầu từ một cửa hàng photocopy nhỏ, Hoàng Dung nay phục vụ hàng trăm doanh nghiệp với đủ dịch vụ in offset, in nhanh và gia công sau in. Chúng tôi tin chất lượng nằm ở từng chi tiết nhỏ.",
  storyEn:
    "From a small photocopy shop, Hoang Dung now serves hundreds of businesses with offset printing, quick printing, and post-press finishing. We believe quality lives in the small details.",
  heroImageUrl: "",
  values: [
    {
      titleVi: "Tư vấn thật",
      titleEn: "Honest advice",
      textVi: "Nói rõ chất liệu nào đáng tiền, chất liệu nào không cần thiết.",
      textEn: "We tell you which materials are worth it and which are not.",
    },
    {
      titleVi: "Giao đúng hẹn",
      titleEn: "On-time delivery",
      textVi: "Cam kết tiến độ ngay khi chốt đơn, báo sớm nếu có thay đổi.",
      textEn: "Timelines committed at order time; early notice of any change.",
    },
    {
      titleVi: "Đồng hành lâu dài",
      titleEn: "Long-term partner",
      textVi: "Lưu hồ sơ in của từng khách để lần sau đặt lại chỉ mất một tin nhắn.",
      textEn: "We keep each client's print files so reordering takes one message.",
    },
  ],
};

export async function getSiteContent(): Promise<SiteContent> {
  return siteContent;
}
