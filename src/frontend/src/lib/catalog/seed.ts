import type { Block, Product, ProductImage, ProductType, SpecField } from "./types";

/**
 * Local seed data standing in for Supabase until the owner provisions it
 * (US-001 human checklist). Copy comes from the design mockups so the UI
 * matches the handoff. The default 5-field spec schema is the one recorded
 * in decision 0010.
 */

const defaultSpecSchema: SpecField[] = [
  { key: "size", labelVi: "Khổ giấy", labelEn: "Size", kind: "text" },
  { key: "material", labelVi: "Chất liệu", labelEn: "Material", kind: "text" },
  { key: "gsm", labelVi: "Định lượng", labelEn: "Paper weight", kind: "number" },
  {
    key: "lamination",
    labelVi: "Cán màng",
    labelEn: "Lamination",
    kind: "select",
    options: ["Không", "Mờ 1 mặt", "Mờ 2 mặt", "Bóng 1 mặt", "Bóng 2 mặt"],
  },
  { key: "moq", labelVi: "Số lượng tối thiểu", labelEn: "Minimum order", kind: "text" },
];

export const productTypes: ProductType[] = [
  { id: "pt-danh-thiep", slug: "danh-thiep", nameVi: "Danh thiếp", nameEn: "Business cards", specSchema: defaultSpecSchema },
  { id: "pt-catalogue", slug: "catalogue", nameVi: "Catalogue", nameEn: "Catalogues", specSchema: defaultSpecSchema },
  { id: "pt-to-roi", slug: "to-roi", nameVi: "Tờ rơi", nameEn: "Flyers", specSchema: defaultSpecSchema },
  { id: "pt-hop-giay", slug: "hop-giay", nameVi: "Hộp giấy", nameEn: "Paper boxes", specSchema: defaultSpecSchema },
  { id: "pt-tui-giay", slug: "tui-giay", nameVi: "Túi giấy", nameEn: "Paper bags", specSchema: defaultSpecSchema },
  { id: "pt-tem-nhan", slug: "tem-nhan", nameVi: "Tem nhãn", nameEn: "Labels", specSchema: defaultSpecSchema },
  { id: "pt-thiep-moi", slug: "thiep-moi", nameVi: "Thiệp mời", nameEn: "Invitation cards", specSchema: defaultSpecSchema },
  { id: "pt-menu", slug: "menu", nameVi: "Menu", nameEn: "Menus", specSchema: defaultSpecSchema },
];

/** Public base for images uploaded to R2 (see scripts/upload-r2.mjs). */
const cdn = "https://cdn.photohoangdung.website";

function placeholderImages(productId: string, count: number, altVi: string): ProductImage[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${productId}-img-${i + 1}`,
    url: "",
    altVi: `${altVi} — ảnh ${i + 1}`,
    sortOrder: i,
  }));
}

const epKimBlocks: Block[] = [
  { type: "heading", text: "Vì sao chọn ép kim?" },
  {
    type: "paragraph",
    text: "Chi tiết ép kim bắt sáng tinh tế, không bong tróc theo thời gian. Chúng tôi cân chỉnh vị trí ép theo từng thiết kế để đường nét luôn sắc gọn.",
  },
  { type: "image", src: "", alt: "Cận cảnh chi tiết ép kim trên danh thiếp" },
  {
    type: "quote",
    text: "Block trích dẫn — cam kết chất lượng hoặc phản hồi khách hàng.",
    source: "Khách hàng doanh nghiệp",
  },
  {
    type: "imageText",
    src: "",
    alt: "Ảnh cận cảnh chất liệu giấy mỹ thuật",
    text: "Block 2 cột: ảnh cận cảnh chất liệu đi kèm chú giải ngắn về kỹ thuật gia công.",
    imageSide: "left",
  },
];

const basicBlocks = (nameVi: string): Block[] => [
  { type: "heading", text: `Về sản phẩm ${nameVi.toLowerCase()}` },
  {
    type: "paragraph",
    text: "Nội dung giới thiệu chi tiết sẽ được đội ngũ cập nhật qua trang quản trị. Liên hệ Zalo để được tư vấn chất liệu và báo giá theo số lượng.",
  },
];

export const products: Product[] = [
  {
    id: "p-danh-thiep-ep-kim",
    typeId: "pt-danh-thiep",
    slug: "danh-thiep-ep-kim",
    nameVi: "Danh thiếp ép kim trên giấy mỹ thuật",
    nameEn: "Foil-stamped business cards on fine art paper",
    shortDescriptionVi:
      "Ép kim vàng/bạc sắc nét trên giấy mỹ thuật nhập khẩu — dành cho doanh nghiệp cần ấn tượng đầu tiên chỉn chu.",
    shortDescriptionEn:
      "Crisp gold/silver foil stamping on imported fine art paper — for businesses that want a polished first impression.",
    cardMetaVi: "350gsm · từ 2 hộp",
    specs: {
      size: "90 × 54 mm",
      material: "Giấy mỹ thuật",
      gsm: "350 gsm",
      lamination: "Mờ 2 mặt",
      moq: "2 hộp (200 chiếc)",
    },
    blocksVi: epKimBlocks,
    featured: true,
    status: "published",
    images: placeholderImages("p-danh-thiep-ep-kim", 5, "Danh thiếp ép kim"),
  },
  {
    id: "p-danh-thiep-can-mo",
    typeId: "pt-danh-thiep",
    slug: "danh-thiep-can-mo-2-mat",
    nameVi: "Danh thiếp cán mờ 2 mặt",
    nameEn: "Matte-laminated business cards",
    shortDescriptionVi:
      "Lựa chọn phổ thông bền đẹp: in offset sắc nét, cán mờ hai mặt chống trầy và bám vân tay.",
    cardMetaVi: "300gsm · từ 2 hộp",
    specs: {
      size: "90 × 54 mm",
      material: "Couché",
      gsm: "300 gsm",
      lamination: "Mờ 2 mặt",
      moq: "2 hộp (200 chiếc)",
    },
    blocksVi: basicBlocks("Danh thiếp cán mờ"),
    featured: true,
    status: "published",
    images: placeholderImages("p-danh-thiep-can-mo", 4, "Danh thiếp cán mờ"),
  },
  {
    id: "p-catalogue-a4",
    typeId: "pt-catalogue",
    slug: "catalogue-a4-keo-gay",
    nameVi: "Catalogue A4 keo gáy",
    nameEn: "A4 perfect-bound catalogue",
    shortDescriptionVi:
      "Catalogue giới thiệu sản phẩm đóng keo gáy chắc chắn, ruột couché in màu sắc trung thực.",
    cardMetaVi: "Couché 150gsm · từ 100 cuốn",
    specs: {
      size: "A4 (210 × 297 mm)",
      material: "Couché",
      gsm: "150 gsm",
      lamination: "Bóng 1 mặt",
      moq: "100 cuốn",
    },
    blocksVi: basicBlocks("Catalogue A4"),
    featured: true,
    status: "published",
    images: placeholderImages("p-catalogue-a4", 4, "Catalogue A4 keo gáy"),
  },
  {
    id: "p-profile-cong-ty",
    typeId: "pt-catalogue",
    slug: "profile-cong-ty-a4",
    nameVi: "Profile công ty A4",
    nameEn: "A4 company profile",
    shortDescriptionVi:
      "Hồ sơ năng lực in trên giấy mỹ thuật định lượng cao, thể hiện sự chuyên nghiệp của doanh nghiệp.",
    cardMetaVi: "Mỹ thuật 250gsm · từ 50 cuốn",
    specs: {
      size: "A4 (210 × 297 mm)",
      material: "Giấy mỹ thuật",
      gsm: "250 gsm",
      lamination: "Không",
      moq: "50 cuốn",
    },
    blocksVi: basicBlocks("Profile công ty"),
    featured: false,
    status: "published",
    images: placeholderImages("p-profile-cong-ty", 3, "Profile công ty A4"),
  },
  {
    id: "p-to-roi-a5",
    typeId: "pt-to-roi",
    slug: "to-roi-a5-hai-mat",
    nameVi: "Tờ rơi A5 hai mặt",
    nameEn: "A5 double-sided flyers",
    shortDescriptionVi:
      "Tờ rơi quảng cáo in nhanh số lượng lớn, màu tươi, chi phí tối ưu cho chiến dịch ngắn ngày.",
    cardMetaVi: "150gsm · từ 500 tờ",
    specs: {
      size: "A5 (148 × 210 mm)",
      material: "Couché",
      gsm: "150 gsm",
      lamination: "Không",
      moq: "500 tờ",
    },
    blocksVi: basicBlocks("Tờ rơi A5"),
    featured: false,
    status: "published",
    images: placeholderImages("p-to-roi-a5", 3, "Tờ rơi A5 hai mặt"),
  },
  {
    id: "p-hop-cung",
    typeId: "pt-hop-giay",
    slug: "hop-cung-nap-am-duong",
    nameVi: "Hộp cứng nắp âm dương",
    nameEn: "Rigid boxes with fitted lids",
    shortDescriptionVi:
      "Hộp cứng bồi carton lạnh, đựng quà tặng và sản phẩm cao cấp, gia công theo kích thước yêu cầu.",
    cardMetaVi: "Bồi carton · theo yêu cầu",
    specs: {
      size: "Theo yêu cầu",
      material: "Carton lạnh bồi giấy mỹ thuật",
      gsm: "1200 gsm",
      lamination: "Mờ 1 mặt",
      moq: "Theo yêu cầu",
    },
    blocksVi: basicBlocks("Hộp cứng"),
    featured: false,
    status: "published",
    images: placeholderImages("p-hop-cung", 4, "Hộp cứng nắp âm dương"),
  },
  {
    id: "p-tui-kraft",
    typeId: "pt-tui-giay",
    slug: "tui-giay-kraft-quai-xoan",
    nameVi: "Túi giấy kraft quai xoắn",
    nameEn: "Kraft paper bags with twisted handles",
    shortDescriptionVi:
      "Túi kraft mộc thân thiện môi trường, in logo 1–2 màu, quai xoắn chắc chắn cho bán lẻ.",
    cardMetaVi: "Kraft 250gsm · từ 300 túi",
    specs: {
      size: "26 × 32 × 10 cm",
      material: "Kraft",
      gsm: "250 gsm",
      lamination: "Không",
      moq: "300 túi",
    },
    blocksVi: basicBlocks("Túi giấy kraft"),
    featured: false,
    status: "published",
    images: placeholderImages("p-tui-kraft", 3, "Túi giấy kraft quai xoắn"),
  },
  {
    id: "p-tem-decal",
    typeId: "pt-tem-nhan",
    slug: "tem-nhan-decal-be-san",
    nameVi: "Tem nhãn decal bế sẵn",
    nameEn: "Die-cut decal labels",
    shortDescriptionVi:
      "Tem decal sữa/decal trong bế sẵn theo khuôn, dán sản phẩm và đóng gói, bám dính tốt.",
    cardMetaVi: "Decal sữa · từ 500 tem",
    specs: {
      size: "Theo khuôn bế",
      material: "Decal sữa",
      gsm: "120 gsm",
      lamination: "Bóng 1 mặt",
      moq: "500 tem",
    },
    blocksVi: basicBlocks("Tem nhãn decal"),
    featured: false,
    status: "published",
    images: placeholderImages("p-tem-decal", 3, "Tem nhãn decal bế sẵn"),
  },
  {
    // First product with real R2 images (US-010) — photos of a delivered job.
    id: "p-thiep-moi-su-kien",
    typeId: "pt-thiep-moi",
    slug: "thiep-moi-su-kien",
    nameVi: "Thiệp mời sự kiện kèm phong bì",
    nameEn: "Event invitation cards with envelope",
    shortDescriptionVi:
      "Thiệp mời in offset màu sắc rực rỡ kèm phong bì in logo — phù hợp lễ hội, hội nghị và sự kiện doanh nghiệp.",
    shortDescriptionEn:
      "Vibrant offset-printed invitation cards with a logo envelope — for festivals, conferences, and corporate events.",
    cardMetaVi: "300gsm · từ 100 chiếc",
    specs: {
      size: "10 × 21 cm",
      material: "Giấy mỹ thuật",
      gsm: "300 gsm",
      lamination: "Mờ 2 mặt",
      moq: "100 chiếc",
    },
    blocksVi: basicBlocks("Thiệp mời sự kiện"),
    featured: false,
    status: "published",
    images: [
      {
        id: "p-thiep-moi-su-kien-img-1",
        url: `${cdn}/sadec_1.webp`,
        altVi: "Thiệp mời chương trình nghệ thuật Sa Đéc — mặt trước",
        altEn: "Sa Dec art program invitation — front",
        sortOrder: 0,
      },
      {
        id: "p-thiep-moi-su-kien-img-2",
        url: `${cdn}/sadec_2.webp`,
        altVi: "Phong bì thiệp mời in logo Sa Đéc",
        altEn: "Invitation envelope with Sa Dec logo",
        sortOrder: 1,
      },
    ],
  },
  {
    // Real R2 images (intake #10) — photos of a delivered laminated menu job.
    id: "p-menu-quan-an",
    typeId: "pt-menu",
    slug: "menu-quan-an-can-mang",
    nameVi: "Menu quán ăn cán màng",
    nameEn: "Laminated restaurant menus",
    shortDescriptionVi:
      "Menu in offset màu sắc bắt mắt, cán màng bóng chống nước và dầu mỡ — bền đẹp cho quán ăn, nhà hàng, quán trà sữa.",
    shortDescriptionEn:
      "Vividly printed offset menus with waterproof gloss lamination — durable for restaurants, eateries, and tea shops.",
    cardMetaVi: "Cán màng bóng · từ 10 tờ",
    specs: {
      size: "A4 / A3",
      material: "Giấy couché",
      gsm: "300 gsm",
      lamination: "Bóng 2 mặt",
      moq: "10 tờ",
    },
    blocksVi: basicBlocks("Menu quán ăn"),
    featured: false,
    status: "published",
    images: [
      {
        id: "p-menu-quan-an-img-1",
        url: `${cdn}/yagami_1.webp`,
        altVi: "Menu món ăn quán mì cay Yagami — cán màng bóng",
        altEn: "Yagami spicy noodle restaurant food menu — gloss laminated",
        sortOrder: 0,
      },
      {
        id: "p-menu-quan-an-img-2",
        url: `${cdn}/yagami_2.webp`,
        altVi: "Trang thức uống menu Yagami — in offset màu",
        altEn: "Yagami menu drinks page — full-color offset print",
        sortOrder: 1,
      },
    ],
  },
  {
    // Draft on purpose: proves the public visibility filter in tests/E2E.
    id: "p-draft-lich-tet",
    typeId: "pt-catalogue",
    slug: "lich-tet-doanh-nghiep",
    nameVi: "Lịch Tết doanh nghiệp",
    shortDescriptionVi: "Bản nháp — chưa công bố.",
    cardMetaVi: "Đang cập nhật",
    specs: {},
    blocksVi: [],
    featured: false,
    status: "draft",
    images: [],
  },
];
