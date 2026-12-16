(() => {
  "use strict";

  const UI_TEXT = {
    vi: {
      nav_original: "Ảnh Menu Gốc",
      nav_menu: "Xem Menu",
      hero_desc:
        "Tinh hoa thịt bò, sườn cừu & thịt heo ủ rượu vang chuẩn vị Hàn Quốc. Thưởng thức ngay Lunch Menu 150,000đ hoặc gọi món thịt chính kèm Quầy Salad & nước ngọt miễn phí.",
      hero_festive: "Merry Christmas 2026 · Giáng Sinh An Lành · Đặt bàn tiệc cuối năm",
      visit_festive: "⛄ Merry Christmas 2026",
      hero_lunch_deal: "Menu Trưa chỉ 150,000đ · Chọn 1 trong 9 món + Miễn phí Quầy Salad Bar →",
      hero_cta_flip: "Lật Menu Ngay",
      hero_cta_menu: "Xem Danh Sách Món",
      flip_badge: "MENU LẬT TRANG",
      flip_zoom: "Phóng to ⛶",
      flip_hint: "Kéo hoặc chạm để lật sách ↻",
      flip_open_hint: "Mở trang bên phải để xem menu →",
      flip_restart: "↺ Lật lại từ bìa",
      flip_prev: "Trước",
      flip_next: "Sau",
      chap_cover: "01 Bìa",
      chap_lunch: "02 Lunch 150K",
      chap_salad: "03 Salad Free",
      chap_beef: "04 Bò & Cừu",
      chap_pork: "08 Đuôi Bò & Heo",
      chap_crab: "11 Ghẹ Cay",
      chap_sides: "12 Món Phụ",
      chap_drinks: "13 Đồ Uống",
      perk_1: "Thịt ủ rượu vang nhiệt độ thấp",
      perk_2: "Quầy Salad 10 món & Soda Refill miễn phí",
      perk_3: "Ghẹ sống sốt cay 500g mang về",
      maps_rating_label: "Đánh giá Google Maps",
      maps_view_reviews: "Xem đánh giá",
      maps_reviews_unit: "đánh giá",
      visit_hours: "Giờ mở cửa: 11:00 – 15:00 & 17:00 – 22:00 (hằng ngày)",
      cta_book_zalo: "Đặt Bàn Zalo (0905888584)",
      cta_book_fanpage: "Đặt Bàn (Fanpage)",
      cta_google_map: "Chỉ Đường (Google Maps)",
      visit_eyebrow: "ĐẶT BÀN & CHỈ ĐƯỜNG",
      visit_title: "Đặt Bàn Tại Yukmi Bonga BBQ Đà Nẵng",
      visit_sub: "Nhắn Zalo 0905888584 hoặc Fanpage để giữ bàn nhanh, hoặc mở Google Maps để xem đường đi tới nhà hàng.",
      visit_btn_zalo: "Đặt Bàn Zalo (0905888584)",
      visit_btn_book: "Đặt Bàn Qua Fanpage",
      visit_btn_map: "Xem Đường Đi (Google Maps)",
      footer_zalo: "Zalo Đặt Bàn (0905888584)",
      footer_fanpage: "Fanpage Đặt Bàn",
      footer_map: "Google Maps",
      menu_eyebrow: "THỰC ĐƠN CHÍNH THỨC",
      menu_title: "Menu Yukmibonga",
      search_placeholder: "Tìm món ăn (VD: cơm trưa, sườn bò, mỳ lạnh...)",
      tab_all: "Tất cả",
      tab_lunch: "Lunch 150K",
      tab_beef_lamb: "Bò & Cừu Cao Cấp",
      tab_oxtail_pork: "Đuôi Bò & Thịt Heo",
      tab_crab: "Ghẹ Sốt Cay",
      tab_salad: "Quầy Salad Miễn Phí",
      tab_sides: "Món Phụ",
      tab_drinks: "Đồ Uống",
      orig_eyebrow: "PHIÊN BẢN MENU ẢNH GỐC",
      orig_title: "Xem Trực Tiếp Từng Trang Menu Thiết Kế",
      orig_sub: "Nhấn vào bất kỳ trang nào để phóng to và lật xem toàn bộ menu gốc của nhà hàng.",
      orig_open_viewer: "Mở Trình Xem Toàn Màn Hình",
      tray_btn: "Món đã chọn",
      tray_title: "Danh Sách Món Dự Kiến",
      tray_sub: "Ghi chú nhanh để gọi món tại bàn (chưa bao gồm VAT)",
      tray_est_total: "Tạm tính",
      tray_clear: "Xóa hết",
      tray_copy: "Sao chép danh sách",
      tray_copied: "Đã sao chép!",
      vat_short: "Giá tại Yukmibonga chưa bao gồm thuế VAT.",
      vat_full: "Giá tại Yukmibonga chưa bao gồm thuế VAT. Rất mong quý khách thông cảm. Xin cảm ơn!",
      back_top: "Lên đầu trang ↑",
      add_btn: "+ Chọn món",
      sold_out: "Tạm hết",
      empty_search: "Không tìm thấy món phù hợp. Thử từ khóa khác hoặc bấm \"Tất cả\".",
      cat_lunch: "Lunch Menu · Chỉ 150,000đ",
      cat_lunch_sub: "Chọn 1 trong 9 món trưa · Miễn phí sử dụng Quầy Salad khi gọi Món Trưa",
      lunch_choose_1: "Chọn 1 trong các món · 150,000đ",
      lunch_free_salad: "Miễn phí sử dụng Quầy Salad khi gọi Món Trưa · 샐러드 바 무료이용",
      cat_beef_lamb: "Thịt Bò & Sườn Cừu Cao Cấp",
      cat_beef_lamb_sub: "Tuyển chọn thịt bò & sườn cừu New Zealand ủ vang hoặc sốt bí truyền",
      cat_oxtail_pork: "Đuôi Bò & Thịt Heo Nướng",
      cat_oxtail_pork_sub: "Đuôi bò nướng lửa than & thịt heo ủ vang, sốt Gochujang",
      cat_crab: "Đặc Sản Ghẹ Sống Sốt Cay",
      cat_crab_sub: "Kẻ trộm cơm chính hiệu · Có phục vụ tại bàn & đóng hộp mang về",
      cat_salad: "Cấu Trúc Quầy Salad Miễn Phí",
      cat_salad_sub: "Miễn phí quầy salad khi gọi món thịt chính",
      cat_soda: "Nước ngọt refill không giới hạn",
      cat_soda_sub: "Miễn phí kèm bữa nướng tại nhà hàng",
      cat_sides: "Món Phụ Hàn Quốc",
      cat_sides_sub: "Mỳ lạnh, cơm trộn nồi đá & súp nóng dùng kèm thịt nướng",
      cat_drinks: "Đồ Uống & Rượu Vang",
      cat_drinks_sub: "Sangria đặc trưng, Soju Hàn Quốc, Bia & Sapporo Draft"
    },
    kr: {
      nav_original: "원본 메뉴판",
      nav_menu: "메뉴 보기",
      hero_desc:
        "가성비 좋은 150,000đ 점심 특선(샐러드바 무료)부터 저온 와인 숙성 소갈비살, 양갈비 프렌치랙까지. 메인 고기 주문 시 샐러드바 & 탄산음료가 무료입니다.",
      hero_festive: "Merry Christmas 2026 · 메리 크리스마스 · 연말 모임 예약",
      visit_festive: "⛄ Merry Christmas 2026",
      hero_lunch_deal: "런치 메뉴 단돈 150,000đ · 9종 중 1개 선택 + 샐러드바 무료이용 →",
      hero_cta_flip: "메뉴 바로 넘기기",
      hero_cta_menu: "상세 메뉴 목록 보기",
      flip_badge: "플립북 메뉴",
      flip_zoom: "크게 보기 ⛶",
      flip_hint: "밀거나 눌러서 책 넘기기 ↻",
      flip_open_hint: "오른쪽 페이지를 넘겨 메뉴를 보세요 →",
      flip_restart: "↺ 표지부터 다시 보기",
      flip_prev: "이전",
      flip_next: "다음",
      chap_cover: "01 표지",
      chap_lunch: "02 런치 150K",
      chap_salad: "03 샐러드바",
      chap_beef: "04 소·양갈비",
      chap_pork: "08 소꼬리·돼지",
      chap_crab: "11 양념게장",
      chap_sides: "12 사이드",
      chap_drinks: "13 음료·주류",
      perk_1: "저온냉장 와인 숙성 프리미엄 고기",
      perk_2: "샐러드바 10종 & 무제한 탄산음료 무료",
      perk_3: "양념게장 500g 포장 판매",
      maps_rating_label: "구글 지도 평점",
      maps_view_reviews: "리뷰 보기",
      maps_reviews_unit: "개 리뷰",
      visit_hours: "영업시간: 매일 11:00 – 15:00 & 17:00 – 22:00",
      cta_book_zalo: "Zalo 예약 (0905888584)",
      cta_book_fanpage: "예약하기 (페이스북)",
      cta_google_map: "오시는 길 (구글 지도)",
      visit_eyebrow: "RESERVATION & DIRECTIONS",
      visit_title: "육미본가 다낭 테이블 예약 및 위치",
      visit_sub: "Zalo(0905888584) 또는 페이스북 메시지로 빠르게 예약하거나 구글 지도에서 위치를 확인하세요.",
      visit_btn_zalo: "Zalo 예약 (0905888584)",
      visit_btn_book: "페이스북으로 예약",
      visit_btn_map: "구글 지도 열기",
      footer_zalo: "Zalo 예약 (0905888584)",
      footer_fanpage: "페이스북 예약",
      footer_map: "구글 지도",
      menu_eyebrow: "OFFICIAL MENU",
      menu_title: "육미본가 메뉴",
      search_placeholder: "메뉴 검색 (예: 점심, 갈비살, 냉면...)",
      tab_all: "전체",
      tab_lunch: "런치 150K",
      tab_beef_lamb: "소고기 & 양갈비",
      tab_oxtail_pork: "소꼬리 & 돼지고기",
      tab_crab: "양념게장",
      tab_salad: "무료 샐러드바",
      tab_sides: "사이드 메뉴",
      tab_drinks: "주류 & 음료",
      orig_eyebrow: "ORIGINAL MENU PAGES",
      orig_title: "원본 메뉴판 이미지 보기",
      orig_sub: "이미지를 클릭하면 전체 화면으로 크게 넘겨보실 수 있습니다.",
      orig_open_viewer: "전체 화면으로 보기",
      tray_btn: "선택한 메뉴",
      tray_title: "테이블 주문 메모",
      tray_sub: "직원에게 보여주기 편한 예상 주문 목록 (VAT 별도)",
      tray_est_total: "예상 합계",
      tray_clear: "전체 삭제",
      tray_copy: "목록 복사",
      tray_copied: "복사 완료!",
      vat_short: "육미본가의 모든 가격은 VAT 별도입니다.",
      vat_full: "Giá tại Yukmibonga chưa bao gồm thuế VAT. Rất mong quý khách thông cảm. Xin cảm ơn!",
      back_top: "맨 위로 ↑",
      add_btn: "+ 담기",
      sold_out: "품절 (SOLD OUT)",
      empty_search: "검색 결과가 없습니다. 다른 키워드를 입력하거나 '전체'를 눌러주세요.",
      cat_lunch: "런치 메뉴 · 단돈 150,000đ",
      cat_lunch_sub: "9종 중 1개 선택 · 점심메뉴 주문 시 샐러드 바 무료이용",
      lunch_choose_1: "1개 선택 · 150,000đ",
      lunch_free_salad: "점심메뉴 주문 시 샐러드 바 무료이용",
      cat_beef_lamb: "프리미엄 소고기 & 양갈비",
      cat_beef_lamb_sub: "와인 저온 숙성 소갈비살, 우삼겹 & 뉴질랜드산 프렌치랙",
      cat_oxtail_pork: "소꼬리 & 돼지고기 구이",
      cat_oxtail_pork_sub: "참숯 소꼬리 구이 & 와인 숙성 삼겹살·목살·항정살",
      cat_crab: "특선 양념게장",
      cat_crab_sub: "최고의 밥도둑! 추가 주문 및 500g 포장 가능",
      cat_salad: "샐러드바 이용구성",
      cat_salad_sub: "메인 고기 주문 시 샐러드바 무료이용",
      cat_soda: "무제한 탄산음료",
      cat_soda_sub: "메인 고기 주문 시 무료 리필 제공",
      cat_sides: "사이드 메뉴 (Side Dishes)",
      cat_sides_sub: "물냉면, 비빔냉면, 돌솥비빔밥 & 해물라면",
      cat_drinks: "주류 & 음료 (Drinks)",
      cat_drinks_sub: "시그니처 샹그리아, 한국 소주, 맥주 & 삿포로 생맥주"
    },
    en: {
      nav_original: "Original Pages",
      nav_menu: "View Menu",
      hero_desc:
        "Great-value 150,000đ Lunch Menu (with Free Salad Bar), wine-aged beef ribs, and New Zealand lamb French racks. Enjoy Free Salad Bar & Soda Refills with any main meat order.",
      hero_festive: "Merry Christmas 2026 · Book your festive BBQ table",
      visit_festive: "⛄ Merry Christmas 2026",
      hero_lunch_deal: "Lunch Menu only 150,000đ · Choose 1 of 9 dishes + Free Salad Bar →",
      hero_cta_flip: "Flip Menu Now",
      hero_cta_menu: "Browse Dish List",
      flip_badge: "FLIPBOOK MENU",
      flip_zoom: "Zoom ⛶",
      flip_hint: "Drag or tap to turn page ↻",
      flip_open_hint: "Turn the right page to open menu →",
      flip_restart: "↺ Back to Cover",
      flip_prev: "Prev",
      flip_next: "Next",
      chap_cover: "01 Cover",
      chap_lunch: "02 Lunch 150K",
      chap_salad: "03 Free Salad",
      chap_beef: "04 Beef & Lamb",
      chap_pork: "08 Oxtail & Pork",
      chap_crab: "11 Raw Crab",
      chap_sides: "12 Sides",
      chap_drinks: "13 Drinks",
      perk_1: "Low-temperature wine-aged meats",
      perk_2: "Free 10-item Salad Bar & Soda Refills",
      perk_3: "Spicy Marinated Raw Crab takeout (500g)",
      maps_rating_label: "Google Maps Rating",
      maps_view_reviews: "Read reviews",
      maps_reviews_unit: "reviews",
      visit_hours: "Open daily: 11:00 – 15:00 & 17:00 – 22:00",
      cta_book_zalo: "Book via Zalo (0905888584)",
      cta_book_fanpage: "Book Table (Fanpage)",
      cta_google_map: "Directions (Google Maps)",
      visit_eyebrow: "RESERVATIONS & DIRECTIONS",
      visit_title: "Book a Table at Yukmi Bonga BBQ Da Nang",
      visit_sub: "Message Zalo (0905888584) or our Facebook Fanpage to reserve your table, or open Google Maps for directions.",
      visit_btn_zalo: "Book via Zalo (0905888584)",
      visit_btn_book: "Book via Fanpage",
      visit_btn_map: "Open Google Maps",
      footer_zalo: "Zalo Booking (0905888584)",
      footer_fanpage: "Fanpage Booking",
      footer_map: "Google Maps",
      menu_eyebrow: "OFFICIAL MENU",
      menu_title: "Yukmibonga Menu",
      search_placeholder: "Search dishes (lunch, rib, noodles...)",
      tab_all: "All",
      tab_lunch: "Lunch 150K",
      tab_beef_lamb: "Beef & Lamb",
      tab_oxtail_pork: "Oxtail & Pork",
      tab_crab: "Spicy Raw Crab",
      tab_salad: "Free Salad Bar",
      tab_sides: "Side Dishes",
      tab_drinks: "Drinks",
      orig_eyebrow: "ORIGINAL MENU DESIGN",
      orig_title: "Browse Original Menu Pages",
      orig_sub: "Click any page below to zoom in and flip through the full designer menu.",
      orig_open_viewer: "Open Fullscreen Viewer",
      tray_btn: "Selected",
      tray_title: "Table Selection Note",
      tray_sub: "Quick dish checklist for your table (prices exclude VAT)",
      tray_est_total: "Estimated Total",
      tray_clear: "Clear All",
      tray_copy: "Copy List",
      tray_copied: "Copied!",
      vat_short: "Prices do not include VAT.",
      vat_full: "Prices do not include VAT. Thank you for your understanding!",
      back_top: "Back to Top ↑",
      add_btn: "+ Add",
      sold_out: "SOLD OUT",
      empty_search: "No matching dishes found. Try another keyword or click \"All\".",
      cat_lunch: "Lunch Menu · Only 150,000đ",
      cat_lunch_sub: "Choose 1 of 9 dishes · Free Salad Bar with any Lunch Menu",
      lunch_choose_1: "Choose 1 · 150,000đ",
      lunch_free_salad: "Free Salad Bar with any Lunch Menu",
      cat_beef_lamb: "Premium Beef & Lamb Cuts",
      cat_beef_lamb_sub: "Low-temperature wine-aged beef & prime New Zealand lamb racks",
      cat_oxtail_pork: "Oxtail & Pork BBQ",
      cat_oxtail_pork_sub: "Flame-grilled oxtail & wine-marinated or Gochujang pork cuts",
      cat_crab: "Spicy Marinated Raw Crab",
      cat_crab_sub: "The Ultimate Rice Thief · Dine-in add-on & 500g takeout box",
      cat_salad: "Free Salad Bar",
      cat_salad_sub: "Free Salad Bar with any main meat order",
      cat_soda: "Free Soda Refills",
      cat_soda_sub: "Unlimited fountain soda refills with your BBQ",
      cat_sides: "Side Dishes",
      cat_sides_sub: "Cold buckwheat noodles, stone pot bibimbap & spicy ramen",
      cat_drinks: "Drinks / Soft Drinks",
      cat_drinks_sub: "Signature Sangria, Korean Soju, Beer & Sapporo Draft"
    }
  };

  const MEATS = [
    {
      id: "wine-beef-rib",
      category: "beef-lamb",
      image: "./assets/dishes/wine-beef-rib.jpg",
      badge: "PREMIUM",
      soldOut: false,
      price: 360000,
      priceLabel: "360,000đ",
      weight: "(180g)",
      kr: "와인숙성 프리미엄 소갈비살",
      vi: "Dẻ Sườn Bò Cao Cấp Ủ Rượu Vang",
      en: "Premium Wine-Aged Beef Rib Meat",
      desc: {
        vi: "Sườn bò được ủ rượu vang ở nhiệt độ thấp, giữ trọn hương vị tự nhiên và lớp vân mỡ tươi ngon, thượng hạng.",
        kr: "소갈비에 와인으로 저온냉장 숙성하여 본연의 맛을 느끼면서 신선한 마블링을 맛볼 수 있습니다.",
        en: "You can enjoy the natural flavor and fresh marbling of our beef short ribs, which are low-temperature refrigerated and aged with wine."
      }
    },
    {
      id: "garlic-soy-beef-rib",
      category: "beef-lamb",
      image: "./assets/dishes/garlic-soy-beef-rib.jpg",
      badge: null,
      soldOut: false,
      price: 380000,
      priceLabel: "380,000đ",
      weight: "(180g)",
      kr: "마늘듬뿍 간장양념 소갈비살",
      vi: "Dẻ Sườn Bò Ướp Sốt Tương Tỏi",
      en: "Garlic Soy-Marinated Beef Rib Fingers",
      desc: {
        vi: "Chuẩn vị nướng Hàn Quốc! Sườn bò rút xương cao cấp ủ tỏi cùng nước sốt tương trái cây bí truyền.",
        kr: "진한 간장과 야채 과일로 비법소스를 만들어 마늘과 함께 숙성시킨 프리미엄 오리지널 한국의 양념 소갈비살을 느껴보세요.",
        en: "Taste the authentic Korean BBQ! Premium beef short ribs aged with garlic and our secret fruit-infused soy sauce."
      }
    },
    {
      id: "beef-short-plate",
      category: "beef-lamb",
      image: "./assets/dishes/beef-short-plate.jpg",
      badge: null,
      soldOut: false,
      price: 240000,
      priceLabel: "240,000đ",
      weight: "(180g)",
      kr: "우삼겹",
      vi: "Ba chỉ bò thái mỏng",
      en: "Beef Short Plate",
      desc: {
        vi: "Ba chỉ bò Mỹ ủ vang, giữ trọn hương vị tự nhiên và mang lại độ mềm mại tuyệt hảo.",
        kr: "미국산 우삼겹살을 와인에 숙성시켜 본연의 맛은 살리고 육질은 더욱더 부드럽게 숙성한 우삼겹살 입니다.",
        en: "Wine-aged US beef short plate, specially marinated to enhance its natural flavor and ultimate tenderness."
      }
    },
    {
      id: "lamb-french-rack",
      category: "beef-lamb",
      image: "./assets/dishes/lamb-french-rack.jpg",
      badge: "PREMIUM",
      soldOut: false,
      price: 480000,
      priceLabel: "480,000đ",
      weight: "(200g)",
      kr: "최고급 양갈비 프렌치랙",
      vi: "Sườn Cừu Cắt Pháp Thượng Hạng",
      en: "Premium Lamb French Racks",
      desc: {
        vi: "Sườn cừu cắt Pháp New Zealand là phần thịt cao cấp được cắt từ xương sườn số 5 đến số 12 của phần thăn lưng. Đây được coi là phần ngon nhất của sườn cừu, nổi tiếng với độ mềm mại tuyệt hảo và kết cấu như tan trong miệng.",
        kr: "뉴질랜드산 프렌치랙은 양의 등 부위에서 갈비뼈 5번부터 12번까지의 최고급 부위로서 연하고 부드러운 식감으로 양갈비중의 최고급 부위입니다.",
        en: "Premium New Zealand lamb French racks are sourced from the 5th to 12th ribs of the loin. Widely considered the finest cut of lamb, celebrated for its exceptional tenderness and melt-in-your-mouth texture."
      }
    },
    {
      id: "oxtail-garlic",
      category: "oxtail-pork",
      image: "./assets/dishes/oxtail-garlic.jpg",
      badge: null,
      soldOut: false,
      price: 370000,
      priceLabel: "370,000đ",
      weight: "(180g)",
      kr: "마늘간장 소꼬리",
      vi: "Đuôi bò nướng sốt tương tỏi",
      en: "Garlic Soy Sauce Grilled Oxtail",
      desc: {
        vi: "Món đuôi bò giàu dinh dưỡng được nướng xém cạnh, thấm đượm nước sốt tương tỏi đặc chế, mang lại hương vị thơm ngon, đậm đà khó quên.",
        kr: "영양가 풍부한 소꼬리를 노릇하게 구워 특제 마늘간장 소스를 입힌 깊고 진한 풍미의 요리입니다.",
        en: "Tender ox tail grilled to perfection and tossed in a savory garlic soy sauce. A delightful balance of sweet, salty, and rich flavors."
      }
    },
    {
      id: "pork-belly-wine",
      category: "oxtail-pork",
      image: "./assets/dishes/pork-belly-wine.jpg",
      badge: null,
      soldOut: false,
      price: 220000,
      priceLabel: "220,000đ",
      weight: "(180g)",
      kr: "와인숙성 삼겹살",
      vi: "Thịt Ba Chỉ Heo Ủ Vang",
      en: "Wine-Aged Pork Belly",
      desc: {
        vi: "Cảm nhận vị ngon chiều sâu của thịt ba chỉ ủ vang: thớ thịt mềm mại vị thanh nhẹ nhưng đậm đà khó cưỡng.",
        kr: "와인으로 부드러운 육질을 살려 담백하고 감칠맛을 더한 고기의 깊은 맛을 느껴보세요.",
        en: "Experience the deep savory flavor of tender pork belly meticulously aged in wine for a clean and rich taste."
      }
    },
    {
      id: "pork-belly-gochujang",
      category: "oxtail-pork",
      image: "./assets/dishes/pork-belly-gochujang.jpg",
      badge: null,
      soldOut: false,
      price: 220000,
      priceLabel: "220,000đ",
      weight: "(150g)",
      kr: "고추장 양념 삼겹살",
      vi: "Ba chỉ nướng sốt Gochujang",
      en: "Gochujang Pork Belly",
      desc: {
        vi: "Thịt ba chỉ heo kiểu Hàn Quốc được ướp và ủ trong sốt Gochujang vị cay ngọt đậm đà.",
        kr: "고추장의 매콤달콤한 소스를 재워 숙성시킨 한국식 고추장 삼겹살.",
        en: "Korean-style pork belly marinated and aged in a spicy and sweet Gochujang sauce."
      }
    },
    {
      id: "pork-neck-wine",
      category: "oxtail-pork",
      image: "./assets/dishes/pork-neck-wine.jpg",
      badge: null,
      soldOut: false,
      price: 220000,
      priceLabel: "220,000đ",
      weight: "(180g)",
      kr: "와인숙성 목살",
      vi: "Nạc Vai Heo Ủ Vang",
      en: "Wine-Marinated Pork Neck",
      desc: {
        vi: "Tạm biệt mùi tanh! Khám phá vị mềm mọng nước và hương thơm đậm đà đặc trưng từ nạc vai heo ủ rượu vang cao cấp.",
        kr: "잡내 없이 깔끔하게! 와인이 선사하는 최고의 부드러움과 육즙 가득한 깊은 풍미를 경험해 보세요.",
        en: "Say goodbye to gamey odors! Experience ultimate tenderness and rich, juicy flavor infused with fine wine."
      }
    },
    {
      id: "pork-jowl-wine",
      category: "oxtail-pork",
      image: "./assets/dishes/pork-jowl-wine.jpg",
      badge: null,
      soldOut: false,
      price: 220000,
      priceLabel: "220,000đ",
      weight: "(150g)",
      kr: "와인숙성 항정살",
      vi: "Nạc Nọng Heo Ủ Vang",
      en: "Wine-Marinated Pork Jowl",
      desc: {
        vi: "Khám phá sự kết hợp hoàn hảo giữa vị béo ngậy thơm ngon và độ giòn sần sật đặc trưng được ủ mềm tinh tế với rượu vang. Đặt ngay cho bữa tiệc nướng của bạn!",
        kr: "기름지고 쫀득한 육질 와사비에 찍어 드시면 더욱더 풍미가 느껴집니다.",
        en: "Experience the ultimate pairing of rich, savory flavor and a uniquely crunchy texture, beautifully enhanced with fine wine. Add it to your grill now!"
      }
    }
  ];

  const CRAB = {
    id: "spicy-raw-crab",
    image: "./assets/dishes/spicy-raw-crab.jpg",
    kr: "양념게장",
    vi: "Ghẹ Sống Sốt Cay Kiểu Hàn",
    en: "Spicy marinated raw crab",
    desc: {
      vi: "Kẻ trộm cơm chính hiệu! Ghẹ sống sốt cay gây nghiện.",
      kr: "최고의 밥도둑! 중독성 강한 매콤한 양념게장.",
      en: "The Ultimate Rice Thief! Highly Addictive Spicy Raw Crab."
    },
    tiers: [
      {
        id: "crab-addon",
        price: 100000,
        priceLabel: "100,000đ",
        label: {
          vi: "Khi gọi thêm món",
          kr: "추가 주문 시",
          en: "For Additional Orders"
        }
      },
      {
        id: "crab-takeout",
        price: 350000,
        priceLabel: "350,000đ (500g)",
        label: {
          vi: "Ghẹ ngâm sốt cay có bán mang về",
          kr: "양념게장 포장 / 테이크아웃 판매 (500g)",
          en: "Available for takeout / to-go"
        }
      }
    ]
  };

  const SALAD_BAR = [
    { image: "./assets/dishes/salad-corn-pizza.jpg", vi: "Pizza Bắp Phô Mai", kr: "콘치즈피자", en: "Corn Cheese Pizza" },
    { image: "./assets/dishes/salad-chicken.jpg", vi: "Gà Rán", kr: "치킨", en: "Chicken" },
    { image: "./assets/dishes/salad-japchae.jpg", vi: "Miến Trộn Hàn Quốc", kr: "잡채", en: "Japchae" },
    { image: "./assets/dishes/salad-cajun.jpg", vi: "Salad Gà Cajun", kr: "케이준 샐러드", en: "Cajun Chicken Salad" },
    { image: "./assets/dishes/salad-fruit.jpg", vi: "Trái Cây", kr: "열대과일", en: "Fruit" },
    { image: "./assets/dishes/salad-kimchi-stew.jpg", vi: "Canh Kim Chi", kr: "김치찌개", en: "Kimchi Stew" },
    { image: "./assets/dishes/salad-soybean-stew.jpg", vi: "Canh Tương Đậu", kr: "된장찌개", en: "Soybean Paste Stew" },
    {
      image: "./assets/dishes/salad-steamed-egg.jpg",
      vi: "Trứng Hấp Hàn Quốc",
      kr: "계란찜",
      en: "Korean Steamed Egg",
      note: {
        vi: "Phục vụ 1 lần cho mỗi bàn",
        kr: "고기 주문 시 제공 (테이블당 1회)",
        en: "One serving per table"
      }
    },
    { image: "./assets/dishes/salad-kimchi-rice.jpg", vi: "Cơm Chiên Kim Chi", kr: "김치볶음밥", en: "Kimchi Fried Rice" },
    { image: "./assets/dishes/salad-egg-rice.jpg", vi: "Cơm Chiên Trứng", kr: "계란볶음밥", en: "Egg Fried Rice" }
  ];

  const SIDES = [
    { id: "side-mul-naengmyeon", image: "./assets/dishes/side-mul-naengmyeon.jpg", kr: "물냉면", vi: "Mỳ Lạnh Nước", en: "Cold Buckwheat Noodles", price: 100000, priceLabel: "100,000đ" },
    { id: "side-bibim-naengmyeon", image: "./assets/dishes/side-bibim-naengmyeon.jpg", kr: "비빔냉면", vi: "Mỳ Lạnh Trộn Cay", en: "Spicy Cold Buckwheat Noodles", price: 100000, priceLabel: "100,000đ" },
    { id: "side-bulgogi-bibimbap", image: "./assets/dishes/side-bulgogi-bibimbap.jpg", kr: "돌솥 불고기 비빔밥", vi: "Cơm Trộn Bulgogi Nồi Đá", en: "Hot Stone Pot Bulgogi Bibimbap", price: 100000, priceLabel: "100,000đ" },
    { id: "side-kimchi-noodles", image: "./assets/dishes/side-kimchi-noodles.jpg", kr: "김치말이 국수", vi: "Mỳ Nước Kimchi Lạnh", en: "Cold Noodles in Kimchi Broth", price: 100000, priceLabel: "100,000đ" },
    { id: "side-nurungji", image: "./assets/dishes/side-nurungji.jpg", kr: "누룽지", vi: "Súp Cơm Cháy", en: "Scorched Rice Soup", price: 60000, priceLabel: "60,000đ" },
    { id: "side-seafood-ramen", image: "./assets/dishes/side-seafood-ramen.jpg", kr: "해물라면", vi: "Mì hải sản chua cay", en: "Spicy seafood ramen", price: 130000, priceLabel: "130,000đ" },
    { id: "side-flying-fish-roe", image: "./assets/dishes/side-flying-fish-roe.jpg", kr: "돌솥 날치 알밥", vi: "Cơm Trộn Trứng Cá Chuồn Nồi Đá", en: "Hot Stone Pot Rice with Flying Fish Roe", price: 100000, priceLabel: "100,000đ" }
  ];

  const DRINKS = [
    { id: "drink-sangria-pitcher", image: "./assets/dishes/drink-sangria-pitcher.jpg", vi: "Rượu vang Signature · Sangria Đặc Trưng", kr: "시그니처 샹그리아 (1.3L)", en: "Signature Sangria (Pitcher 1.3L)", sub: "Bình 1.3L", price: 120000, priceLabel: "120,000đ" },
    { id: "drink-sangria-glass", image: "./assets/dishes/drink-sangria-glass.jpg", vi: "Một Ly Sangria", kr: "샹그리아 1잔", en: "A Glass of Sangria", sub: "A Glass of Sangria", price: 60000, priceLabel: "60,000đ" },
    { id: "drink-soju", image: "./assets/dishes/drink-soju.jpg", vi: "Korean Soju", kr: "한국 소주", en: "Korean Soju", sub: "한국의 소주", price: 120000, priceLabel: "120,000đ" },
    { id: "drink-beer", image: "./assets/dishes/drink-beer.jpg", vi: "Beer", kr: "맥주", en: "Beer", sub: "Bia Việt Nam", price: 30000, priceLabel: "30,000đ" },
    { id: "drink-sapporo", image: "./assets/dishes/drink-sapporo.jpg", vi: "Sapporo Draft", kr: "삿포로 생맥주", en: "Sapporo Draft", sub: "Draft Beer", price: 50000, priceLabel: "50,000đ" }
  ];

  const LUNCH_MENU = [
    { id: "lunch-flying-fish-roe", image: "./assets/dishes/lunch-flying-fish-roe.jpg", kr: "돌솥 날치알밥", vi: "Cơm Trộn Trứng Cá Chuồn Nồi Đá", en: "Hot Stone Pot Rice with Flying Fish Roe", price: 150000 },
    { id: "lunch-bulgogi-bibimbap", image: "./assets/dishes/lunch-bulgogi-bibimbap.jpg", kr: "돌솥 불고기 비빔밥", vi: "Cơm Trộn Bulgogi Nồi Đá", en: "Hot Stone Pot Bulgogi Bibimbap", price: 150000 },
    { id: "lunch-spicy-pork", image: "./assets/dishes/lunch-spicy-pork.jpg", kr: "돌솥 제육 덮밥", vi: "Cơm Thịt Heo Xào Cay", en: "Hot Stone Spicy Pork Rice", price: 150000 },
    { id: "lunch-teriyaki-chicken", image: "./assets/dishes/lunch-teriyaki-chicken.jpg", kr: "돌솥 데리야키 치킨덮밥", vi: "Cơm Gà Teriyaki Nồi Đá Nóng", en: "Hot Stone Teriyaki Chicken Rice", price: 150000 },
    { id: "lunch-tuna-mayo", image: "./assets/dishes/lunch-tuna-mayo.jpg", kr: "돌솥 김치참치마요", vi: "Cơm Cá Ngừ Kimchi Sốt Mayo Thố Đá", en: "Hot Stone Kimchi Tuna Mayo Rice", price: 150000 },
    { id: "lunch-seafood-ramen", image: "./assets/dishes/lunch-seafood-ramen.jpg", kr: "해물라면", vi: "Mì hải sản cay", en: "Spicy seafood ramen", price: 150000 },
    { id: "lunch-mul-naengmyeon", image: "./assets/dishes/lunch-mul-naengmyeon.jpg", kr: "물냉면", vi: "Mỳ Lạnh Nước", en: "Cold Buckwheat Noodles", price: 150000 },
    { id: "lunch-bibim-naengmyeon", image: "./assets/dishes/lunch-bibim-naengmyeon.jpg", kr: "비빔냉면", vi: "Mỳ Lạnh Trộn Cay", en: "Spicy Cold Buckwheat Noodles", price: 150000 },
    { id: "lunch-kimchi-noodles", image: "./assets/dishes/lunch-kimchi-noodles.jpg", kr: "김치말이 국수", vi: "Mỳ Nước Kimchi Lạnh", en: "Cold Noodles in Kimchi Broth", price: 150000 }
  ];

  const ORIGINAL_PAGES = [
    { src: "./assets/menu-pages/page-00-cover.jpg", vi: "01 · Bìa Menu (Cover)", kr: "01 · 메뉴 표지 (Cover)", en: "01 · Menu Cover" },
    { src: "./assets/menu-pages/page-lunch-menu.jpg", vi: "02 · Lunch Menu 150,000đ", kr: "02 · 런치 메뉴 150,000đ", en: "02 · Lunch Menu 150,000đ" },
    { src: "./assets/menu-pages/page-01-salad-bar.jpg", vi: "03 · Quầy Salad Miễn Phí", kr: "03 · 무료 샐러드바", en: "03 · Free Salad Bar" },
    { src: "./assets/menu-pages/page-02-wine-beef-rib.jpg", vi: "04 · Dẻ Sườn Bò Ủ Vang", kr: "04 · 와인숙성 소갈비살", en: "04 · Wine-Aged Beef Rib" },
    { src: "./assets/menu-pages/page-03-garlic-soy-rib.jpg", vi: "05 · Dẻ Sườn Bò Sốt Tương Tỏi", kr: "05 · 마늘간장 소갈비살", en: "05 · Garlic Soy Beef Rib" },
    { src: "./assets/menu-pages/page-04-beef-short-plate.jpg", vi: "06 · Ba Chỉ Bò Thái Mỏng", kr: "06 · 우삼겹", en: "06 · Beef Short Plate" },
    { src: "./assets/menu-pages/page-05-lamb-french-rack.jpg", vi: "07 · Sườn Cừu Cắt Pháp", kr: "07 · 양갈비 프렌치랙", en: "07 · Lamb French Racks" },
    { src: "./assets/menu-pages/page-06-oxtail.jpg?v=2", vi: "08 · Đuôi Bò Nướng", kr: "08 · 소꼬리 구이", en: "08 · Grilled Oxtail" },
    { src: "./assets/menu-pages/page-07-pork-belly.jpg", vi: "09 · Ba Chỉ Heo", kr: "09 · 삼겹살", en: "09 · Pork Belly" },
    { src: "./assets/menu-pages/page-08-pork-neck-jowl.jpg", vi: "10 · Nạc Vai & Nạc Nọng", kr: "10 · 목살 & 항정살", en: "10 · Pork Neck & Jowl" },
    { src: "./assets/menu-pages/page-09-spicy-raw-crab.jpg", vi: "11 · Ghẹ Sống Sốt Cay", kr: "11 · 양념게장", en: "11 · Spicy Raw Crab" },
    { src: "./assets/menu-pages/page-10-side-dishes.jpg", vi: "12 · Món Phụ (Side Dishes)", kr: "12 · 사이드 메뉴", en: "12 · Side Dishes" },
    { src: "./assets/menu-pages/page-11-drinks.jpg", vi: "13 · Đồ Uống (Drinks)", kr: "13 · 음료 & 주류", en: "13 · Drinks" }
  ];

  const pageLabel = (page) => page[currentLang] || page.vi;

  // State
  const urlParams = new URLSearchParams(window.location.search);
  const queryLang = urlParams.get("lang");
  const docDefaultLang = document.documentElement.dataset.defaultLang;
  const resolveInitialLang = () => {
    const candidate = queryLang || docDefaultLang || "vi";
    return UI_TEXT[candidate] ? candidate : "vi";
  };

  let currentLang = resolveInitialLang();
  let activeCategory = "all";
  let searchQuery = "";
  let lightboxIndex = 0;
  let flipPos = 0; // spread index (0..6) on desktop, page index (0..11) on mobile
  let flipAnimTimer = null;
  let wasSpreadMode = window.innerWidth > 768;
  let mapsReviewData = {
    rating: 5.0,
    reviewCount: 85,
    mapUrl: "https://maps.app.goo.gl/twR6SVk91pJfp7eDA"
  };
  const tray = new Map(); // id -> { id, name, price, priceLabel, qty }

  // DOM refs
  const mapsRatingBanner = document.getElementById("mapsRatingBanner");
  const mapsScoreVal = document.getElementById("mapsScoreVal");
  const mapsCountText = document.getElementById("mapsCountText");
  const flipbookBook = document.getElementById("flipbookBook");
  const flipLeftImg = document.getElementById("flipLeftImg");
  const flipLeftEndpaper = document.getElementById("flipLeftEndpaper");
  const flipRightImg = document.getElementById("flipRightImg");
  const flipRightEndpaper = document.getElementById("flipRightEndpaper");
  const flipLeaf = document.getElementById("flipLeaf");
  const flipLeafFrontImg = document.getElementById("flipLeafFrontImg");
  const flipLeafBackImg = document.getElementById("flipLeafBackImg");
  const flipLeafBackFallback = document.getElementById("flipLeafBackFallback");
  const flipSheenFront = document.getElementById("flipSheenFront");
  const flipSheenBack = document.getElementById("flipSheenBack");
  const flipCounter = document.getElementById("flipCounter");
  const flipTitle = document.getElementById("flipTitle");
  const flipCornerHint = document.getElementById("flipCornerHint");
  const flipChapters = document.getElementById("flipChapters");
  const flipbookStage = document.getElementById("flipbookStage");

  const menuContainer = document.getElementById("menuContainer");
  const searchInput = document.getElementById("menuSearchInput");
  const originalPagesGrid = document.getElementById("originalPagesGrid");
  const trayToggleBtn = document.getElementById("trayToggleBtn");
  const trayCountBadge = document.getElementById("trayCountBadge");
  const trayTotalBadge = document.getElementById("trayTotalBadge");
  const trayDrawer = document.getElementById("trayDrawer");
  const trayItemsList = document.getElementById("trayItemsList");
  const trayPanelTotal = document.getElementById("trayPanelTotal");
  const trayCopyBtn = document.getElementById("trayCopyBtn");

  const lightbox = document.getElementById("menuLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxThumbs = document.getElementById("lightboxThumbs");

  const formatVnd = (n) => n.toLocaleString("en-US") + "đ";
  const t = (key) => (UI_TEXT[currentLang] && UI_TEXT[currentLang][key]) || UI_TEXT.vi[key] || key;

  function dishName(item) {
    if (currentLang === "kr") return item.kr;
    if (currentLang === "en") return item.en;
    return item.vi;
  }

  function dishSecondary(item) {
    if (currentLang === "kr") return item.vi;
    return item.kr;
  }

  function matchesSearch(fields) {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    return fields.some((f) => (f || "").toLowerCase().includes(q));
  }

  function applyStaticI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    if (searchInput) {
      searchInput.placeholder = t("search_placeholder");
    }
  }

  function renderMeatGroup(catId, titleKey, krTitle, subKey, items) {
    const filtered = items.filter((item) =>
      matchesSearch([item.vi, item.kr, item.en, item.desc.vi, item.desc.en, item.desc.kr])
    );
    if (!filtered.length) return "";

    const cardsHtml = filtered
      .map((item) => {
        const badgeHtml = item.soldOut
          ? `<span class="dish-badge dish-badge-soldout">SOLD OUT</span>`
          : item.badge
          ? `<span class="dish-badge dish-badge-premium">${item.badge}</span>`
          : "";

        return `
          <article class="dish-card ${item.soldOut ? "is-sold-out" : ""}">
            <div class="dish-media">
              <img src="${item.image}" alt="${item.vi}" loading="lazy" />
              ${badgeHtml}
            </div>
            <div class="dish-body">
              <div class="dish-kr">${dishSecondary(item)}</div>
              <h4 class="dish-title">${dishName(item)}</h4>
              <p class="dish-desc">${item.desc[currentLang]}</p>
              <div class="dish-footer">
                <div class="dish-price-wrap">
                  <span class="dish-price">${item.priceLabel}</span>
                  <span class="dish-weight">${item.weight}</span>
                </div>
                <button
                  type="button"
                  class="btn-add"
                  data-add-id="${item.id}"
                  data-add-name="${escapeAttr(dishName(item) + " " + item.weight)}"
                  data-add-price="${item.price}"
                  ${item.soldOut ? "disabled" : ""}
                >
                  ${item.soldOut ? t("sold_out") : t("add_btn")}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    return `
      <section class="menu-group" id="${catId}">
        <div class="menu-group-header">
          <div>
            <h3 class="menu-group-title">${t(titleKey)} <span class="menu-group-kr">${krTitle}</span></h3>
            <p class="menu-group-sub">${t(subKey)}</p>
          </div>
        </div>
        <div class="meat-grid">${cardsHtml}</div>
      </section>
    `;
  }

  function renderCrabSection() {
    if (
      !matchesSearch([
        CRAB.vi,
        CRAB.kr,
        CRAB.en,
        CRAB.desc.vi,
        CRAB.desc.en,
        CRAB.desc.kr
      ])
    ) {
      return "";
    }

    const tiersHtml = CRAB.tiers
      .map(
        (tier) => `
        <div class="crab-tier">
          <div class="crab-tier-info">
            <strong>${tier.priceLabel}</strong>
            <span>${tier.label[currentLang]}</span>
          </div>
          <button
            type="button"
            class="btn-add"
            data-add-id="${tier.id}"
            data-add-name="${escapeAttr(dishName(CRAB) + " — " + tier.label[currentLang])}"
            data-add-price="${tier.price}"
          >
            ${t("add_btn")}
          </button>
        </div>
      `
      )
      .join("");

    return `
      <section class="menu-group" id="cat-crab">
        <div class="menu-group-header">
          <div>
            <h3 class="menu-group-title">${t("cat_crab")} <span class="menu-group-kr">${CRAB.kr}</span></h3>
            <p class="menu-group-sub">${t("cat_crab_sub")}</p>
          </div>
        </div>
        <div class="crab-spotlight">
          <div class="crab-media">
            <img src="${CRAB.image}" alt="${CRAB.vi}" loading="lazy" />
            <span class="crab-stamp">양념게장</span>
          </div>
          <div class="crab-body">
            <div>
              <div class="dish-kr">${dishSecondary(CRAB)} · ${CRAB.en}</div>
              <h4 class="dish-title">${dishName(CRAB)}</h4>
              <p class="dish-desc" style="margin-bottom:0">${CRAB.desc[currentLang]}</p>
            </div>
            <div class="crab-tiers">${tiersHtml}</div>
          </div>
        </div>
      </section>
    `;
  }

  function renderSaladSection() {
    const filtered = SALAD_BAR.filter((item) => matchesSearch([item.vi, item.kr, item.en]));
    if (!filtered.length) return "";

    const itemsHtml = filtered
      .map(
        (item) => `
        <div class="salad-item">
          <div class="salad-thumb">
            <img src="${item.image}" alt="${item.vi}" loading="lazy" />
          </div>
          <h4>${dishName(item)}</h4>
          <div class="salad-kr">${dishSecondary(item)}</div>
          ${item.note ? `<div class="salad-note">${item.note[currentLang]}</div>` : ""}
        </div>
      `
      )
      .join("");

    return `
      <section class="menu-group" id="cat-salad-bar">
        <div class="salad-banner">
          <div class="salad-banner-head">
            <div>
              <h3 class="menu-group-title">${t("cat_salad")} <span class="menu-group-kr">샐러드바 이용구성</span></h3>
              <p class="menu-group-sub">${t("cat_salad_sub")}</p>
            </div>
            <span class="free-pill">FREE SALAD BAR</span>
          </div>
          <div class="salad-grid">${itemsHtml}</div>
          <div class="soda-refill-bar">
            <div class="soda-text">
              <strong>${t("cat_soda")} · 무제한 탄산음료</strong>
              <span>${t("cat_soda_sub")}</span>
            </div>
            <span class="free-pill">FREE REFILL</span>
          </div>
        </div>
      </section>
    `;
  }

  function renderSidesSection() {
    const filtered = SIDES.filter((item) => matchesSearch([item.vi, item.kr, item.en]));
    if (!filtered.length) return "";

    const rowsHtml = filtered
      .map(
        (item) => `
        <div class="side-row">
          <div class="side-thumb">
            <img src="${item.image}" alt="${item.vi}" loading="lazy" />
          </div>
          <div class="side-info">
            <div class="dish-kr">${dishSecondary(item)}</div>
            <h4>${dishName(item)}</h4>
            <div class="side-sub">${currentLang === "en" ? item.vi : item.en}</div>
          </div>
          <div class="side-action">
            <span class="side-price">${item.priceLabel}</span>
            <button
              type="button"
              class="btn-add"
              data-add-id="${item.id}"
              data-add-name="${escapeAttr(dishName(item))}"
              data-add-price="${item.price}"
            >
              ${t("add_btn")}
            </button>
          </div>
        </div>
      `
      )
      .join("");

    return `
      <section class="menu-group" id="cat-sides">
        <div class="menu-group-header">
          <div>
            <h3 class="menu-group-title">${t("cat_sides")} <span class="menu-group-kr">사이드 메뉴</span></h3>
            <p class="menu-group-sub">${t("cat_sides_sub")}</p>
          </div>
        </div>
        <div class="sides-grid">${rowsHtml}</div>
      </section>
    `;
  }

  function renderDrinksSection() {
    const filtered = DRINKS.filter((item) => matchesSearch([item.vi, item.kr, item.en, item.sub]));
    if (!filtered.length) return "";

    const cardsHtml = filtered
      .map(
        (item) => `
        <article class="drink-card">
          <div class="drink-thumb">
            <img src="${item.image}" alt="${item.vi}" loading="lazy" />
          </div>
          <h4>${dishName(item)}</h4>
          <div class="drink-sub">${item.sub}</div>
          <div class="drink-price">${item.priceLabel}</div>
          <button
            type="button"
            class="btn-add"
            data-add-id="${item.id}"
            data-add-name="${escapeAttr(dishName(item))}"
            data-add-price="${item.price}"
          >
            ${t("add_btn")}
          </button>
        </article>
      `
      )
      .join("");

    return `
      <section class="menu-group" id="cat-drinks">
        <div class="menu-group-header">
          <div>
            <h3 class="menu-group-title">${t("cat_drinks")} <span class="menu-group-kr">음료 &amp; 주류</span></h3>
            <p class="menu-group-sub">${t("cat_drinks_sub")}</p>
          </div>
        </div>
        <div class="drinks-grid">${cardsHtml}</div>
      </section>
    `;
  }

  function renderLunchSection() {
    const filtered = LUNCH_MENU.filter((item) => matchesSearch([item.vi, item.kr, item.en, "lunch", "trưa", "150"]));
    if (!filtered.length) return "";

    const cardsHtml = filtered
      .map(
        (item) => `
        <article class="lunch-card">
          <div class="lunch-thumb">
            <img src="${item.image}" alt="${item.vi}" loading="lazy" />
          </div>
          <div class="lunch-info">
            <div class="dish-kr">${dishSecondary(item)}</div>
            <h4>${dishName(item)}</h4>
            <button
              type="button"
              class="btn-add"
              data-add-id="${item.id}"
              data-add-name="${escapeAttr("Lunch: " + dishName(item))}"
              data-add-price="${item.price}"
            >
              ${t("add_btn")} · 150,000đ
            </button>
          </div>
        </article>
      `
      )
      .join("");

    return `
      <section class="menu-group" id="cat-lunch">
        <div class="lunch-banner">
          <div class="lunch-banner-head">
            <div>
              <h3 class="menu-group-title">${t("cat_lunch")} <span class="menu-group-kr">점심 메뉴</span></h3>
              <p class="menu-group-sub">${t("cat_lunch_sub")}</p>
            </div>
            <div class="lunch-price-badge">
              <strong>150,000đ</strong>
              <span>${t("lunch_choose_1")}</span>
            </div>
          </div>
          <div class="lunch-grid">${cardsHtml}</div>
          <div class="lunch-footer-bar">
            <span class="lunch-free-note">${t("lunch_free_salad")}</span>
            <span class="free-pill">FREE SALAD BAR</span>
          </div>
        </div>
      </section>
    `;
  }

  function renderMenu() {
    const sections = [];

    if (activeCategory === "all" || activeCategory === "lunch") {
      sections.push(renderLunchSection());
    }

    if (activeCategory === "all" || activeCategory === "beef-lamb") {
      sections.push(
        renderMeatGroup(
          "cat-beef-lamb",
          "cat_beef_lamb",
          "소고기 & 양갈비",
          "cat_beef_lamb_sub",
          MEATS.filter((m) => m.category === "beef-lamb")
        )
      );
    }

    if (activeCategory === "all" || activeCategory === "oxtail-pork") {
      sections.push(
        renderMeatGroup(
          "cat-oxtail-pork",
          "cat_oxtail_pork",
          "소꼬리 & 돼지고기",
          "cat_oxtail_pork_sub",
          MEATS.filter((m) => m.category === "oxtail-pork")
        )
      );
    }

    if (activeCategory === "all" || activeCategory === "crab") {
      sections.push(renderCrabSection());
    }

    if (activeCategory === "all" || activeCategory === "salad-bar") {
      sections.push(renderSaladSection());
    }

    if (activeCategory === "all" || activeCategory === "sides") {
      sections.push(renderSidesSection());
    }

    if (activeCategory === "all" || activeCategory === "drinks") {
      sections.push(renderDrinksSection());
    }

    const html = sections.filter(Boolean).join("");
    menuContainer.innerHTML = html || `<div class="empty-state">${t("empty_search")}</div>`;
  }

  function renderOriginalPagesStrip() {
    originalPagesGrid.innerHTML = ORIGINAL_PAGES.map(
      (page, idx) => `
      <button type="button" class="page-thumb-btn" data-page-idx="${idx}">
        <img src="${page.src}" alt="${pageLabel(page)}" loading="lazy" />
        <span class="page-thumb-label">${pageLabel(page)}</span>
      </button>
    `
    ).join("");

    lightboxThumbs.innerHTML = ORIGINAL_PAGES.map(
      (page, idx) => `
      <button type="button" class="lightbox-thumb" data-lb-idx="${idx}" aria-label="${pageLabel(page)}">
        <img src="${page.src}" alt="${pageLabel(page)}" />
      </button>
    `
    ).join("");
  }

  function openLightbox(idx = 0) {
    lightboxIndex = (idx + ORIGINAL_PAGES.length) % ORIGINAL_PAGES.length;
    updateLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function updateLightbox() {
    const page = ORIGINAL_PAGES[lightboxIndex];
    const lbl = pageLabel(page);
    lightboxImg.src = page.src;
    lightboxImg.alt = lbl;
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${ORIGINAL_PAGES.length}`;
    lightboxCaption.textContent = lbl;
    lightboxThumbs.querySelectorAll(".lightbox-thumb").forEach((el, i) => {
      el.classList.toggle("active", i === lightboxIndex);
      if (i === lightboxIndex) {
        el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  }

  function renderTray() {
    let totalCount = 0;
    let totalPrice = 0;
    tray.forEach((entry) => {
      totalCount += entry.qty;
      totalPrice += entry.price * entry.qty;
    });

    trayCountBadge.textContent = String(totalCount);
    trayTotalBadge.textContent = formatVnd(totalPrice);
    trayPanelTotal.textContent = formatVnd(totalPrice);
    trayToggleBtn.classList.toggle("hidden", totalCount === 0);

    if (totalCount === 0) {
      trayItemsList.innerHTML = `<div class="empty-state">${t("tray_sub")}</div>`;
      return;
    }

    trayItemsList.innerHTML = Array.from(tray.values())
      .map(
        (entry) => `
      <div class="tray-item-row">
        <div>
          <div class="tray-item-name">${entry.name}</div>
          <div class="tray-item-price">${formatVnd(entry.price)} × ${entry.qty}</div>
        </div>
        <div class="tray-qty">
          <button type="button" class="qty-btn" data-qty-delta="-1" data-qty-id="${entry.id}">−</button>
          <span>${entry.qty}</span>
          <button type="button" class="qty-btn" data-qty-delta="1" data-qty-id="${entry.id}">+</button>
        </div>
      </div>
    `
      )
      .join("");
  }

  function addToTray(id, name, price) {
    const existing = tray.get(id);
    if (existing) {
      existing.qty += 1;
    } else {
      tray.set(id, { id, name, price: Number(price), qty: 1 });
    }
    renderTray();
  }

  function openTray() {
    trayDrawer.classList.add("open");
    trayDrawer.setAttribute("aria-hidden", "false");
  }

  function closeTray() {
    trayDrawer.classList.remove("open");
    trayDrawer.setAttribute("aria-hidden", "true");
  }

  function escapeAttr(str) {
    return String(str).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  }

  function renderMapsRating() {
    if (!mapsRatingBanner) return;
    const count = Number(mapsReviewData.reviewCount || 0);
    const rating = Number(mapsReviewData.rating || 0);

    // Always show when there are reviews (> 0); hide when 0
    if (count > 0 && rating > 0) {
      mapsRatingBanner.classList.remove("hidden");
      if (mapsScoreVal) mapsScoreVal.textContent = rating.toFixed(1);
      if (mapsCountText) mapsCountText.textContent = `${count} ${t("maps_reviews_unit")}`;
      if (mapsReviewData.mapUrl) mapsRatingBanner.href = mapsReviewData.mapUrl;
    } else {
      mapsRatingBanner.classList.add("hidden");
    }
  }

  async function loadMapsReviews() {
    renderMapsRating();
    try {
      const res = await fetch("./reviews.json", { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      if (json && typeof json.reviewCount === "number") {
        mapsReviewData = { ...mapsReviewData, ...json };
        renderMapsRating();
      }
      if (json && json.apiEndpoint) {
        const liveRes = await fetch(json.apiEndpoint, { cache: "no-store" });
        if (liveRes.ok) {
          const liveJson = await liveRes.json();
          if (liveJson && typeof liveJson.reviewCount === "number") {
            mapsReviewData = { ...mapsReviewData, ...liveJson };
            renderMapsRating();
          }
        }
      }
    } catch {
      // Fallback data already rendered when running on file:// or offline
    }
  }

  function syncLangUI() {
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === currentLang);
    });
    document.querySelectorAll("[data-lang-link]").forEach((a) => {
      a.classList.toggle("active", a.dataset.langLink === currentLang);
    });
    document.documentElement.lang = currentLang === "kr" ? "ko" : currentLang;
  }

  // Event listeners
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLang = btn.dataset.lang;
      syncLangUI();
      applyStaticI18n();
      renderMapsRating();
      updateFlipUI();
      renderMenu();
      renderOriginalPagesStrip();
    });
  });

  document.querySelectorAll(".cat-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCategory = tab.dataset.category;
      document.querySelectorAll(".cat-tab").forEach((b) => b.classList.toggle("active", b === tab));
      renderMenu();
      const menuEl = document.getElementById("menu");
      if (menuEl) {
        const y = menuEl.getBoundingClientRect().top + window.scrollY - 68;
        if (window.scrollY > y) {
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }
    });
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderMenu();
  });

  menuContainer.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-id]");
    if (!addBtn || addBtn.disabled) return;
    addToTray(addBtn.dataset.addId, addBtn.dataset.addName, addBtn.dataset.addPrice);
  });

  originalPagesGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-page-idx]");
    if (!btn) return;
    openLightbox(Number(btn.dataset.pageIdx));
  });

  lightboxThumbs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-lb-idx]");
    if (!btn) return;
    lightboxIndex = Number(btn.dataset.lbIdx);
    updateLightbox();
  });

  const isSpreadMode = () => window.innerWidth > 768;
  const maxFlipPos = () => (isSpreadMode() ? 6 : ORIGINAL_PAGES.length - 1);

  function getSpreadPages(pos) {
    if (!isSpreadMode()) {
      return { left: null, right: pos };
    }
    if (pos === 0) return { left: null, right: 0 };
    return { left: pos * 2 - 1, right: pos * 2 };
  }

  function currentLeadPageIndex() {
    const { left, right } = getSpreadPages(flipPos);
    return right !== null ? right : left;
  }

  function pageToPos(pageIdx) {
    if (!isSpreadMode()) return pageIdx;
    if (pageIdx <= 0) return 0;
    return Math.min(6, Math.ceil(pageIdx / 2));
  }

  function preloadAround(pos) {
    [pos - 1, pos, pos + 1].forEach((p) => {
      if (p < 0 || p > maxFlipPos()) return;
      const { left, right } = getSpreadPages(p);
      [left, right].forEach((idx) => {
        if (idx !== null && ORIGINAL_PAGES[idx]) {
          const img = new Image();
          img.src = ORIGINAL_PAGES[idx].src;
        }
      });
    });
  }

  function applyStaticSlots(pos) {
    const { left, right } = getSpreadPages(pos);

    if (left !== null) {
      flipLeftImg.src = ORIGINAL_PAGES[left].src;
      flipLeftImg.alt = pageLabel(ORIGINAL_PAGES[left]);
      flipLeftEndpaper.classList.add("hidden");
    } else {
      flipLeftEndpaper.classList.remove("hidden");
    }

    if (right !== null) {
      flipRightImg.src = ORIGINAL_PAGES[right].src;
      flipRightImg.alt = pageLabel(ORIGINAL_PAGES[right]);
      flipRightEndpaper.classList.add("hidden");
    } else {
      flipRightEndpaper.classList.remove("hidden");
    }
  }

  function updateFlipUI() {
    const { left, right } = getSpreadPages(flipPos);

    if (isSpreadMode()) {
      if (left !== null && right !== null) {
        flipCounter.textContent = `${left + 1}–${right + 1} / ${ORIGINAL_PAGES.length}`;
        flipTitle.textContent = `${pageLabel(ORIGINAL_PAGES[left])}  |  ${pageLabel(ORIGINAL_PAGES[right])}`;
      } else if (right !== null) {
        flipCounter.textContent = `${right + 1} / ${ORIGINAL_PAGES.length}`;
        flipTitle.textContent = pageLabel(ORIGINAL_PAGES[right]);
      } else {
        flipCounter.textContent = `${left + 1} / ${ORIGINAL_PAGES.length}`;
        flipTitle.textContent = pageLabel(ORIGINAL_PAGES[left]);
      }
    } else {
      flipCounter.textContent = `${flipPos + 1} / ${ORIGINAL_PAGES.length}`;
      flipTitle.textContent = pageLabel(ORIGINAL_PAGES[flipPos]);
    }

    if (flipCornerHint) {
      flipCornerHint.classList.toggle("is-hidden", flipPos !== 0);
    }

    const activePageIdx = left !== null && right !== null ? right : (right !== null ? right : left);
    const chapBtns = Array.from(flipChapters.querySelectorAll(".flip-chap"));
    let activeChap = chapBtns[0];
    chapBtns.forEach((btn) => {
      const targetPage = Number(btn.dataset.flipTo);
      if (activePageIdx >= targetPage || (left !== null && left >= targetPage)) {
        activeChap = btn;
      }
    });
    chapBtns.forEach((btn) => btn.classList.toggle("active", btn === activeChap));
    preloadAround(flipPos);
  }

  function finishLeafTurn(commitPos) {
    if (flipAnimTimer) {
      clearTimeout(flipAnimTimer);
      flipAnimTimer = null;
    }
    flipLeaf.classList.remove("is-visible", "is-animating");
    flipLeaf.style.transform = "";
    flipPos = commitPos;
    applyStaticSlots(flipPos);
    updateFlipUI();
  }

  function setupTurnLeaf(fromPos, toPos) {
    const isForward = toPos > fromPos;
    const fromPages = getSpreadPages(fromPos);
    const toPages = getSpreadPages(toPos);

    if (isSpreadMode()) {
      if (isForward) {
        // Left stays fromPages.left; Right immediately becomes toPages.right underneath
        if (fromPages.left !== null) {
          flipLeftImg.src = ORIGINAL_PAGES[fromPages.left].src;
          flipLeftEndpaper.classList.add("hidden");
        } else {
          flipLeftEndpaper.classList.remove("hidden");
        }
        if (toPages.right !== null) {
          flipRightImg.src = ORIGINAL_PAGES[toPages.right].src;
          flipRightEndpaper.classList.add("hidden");
        } else {
          flipRightEndpaper.classList.remove("hidden");
        }
        flipLeafFrontImg.src = ORIGINAL_PAGES[fromPages.right].src;
        flipLeafBackImg.src = ORIGINAL_PAGES[toPages.left].src;
        flipLeafBackImg.classList.remove("hidden");
        flipLeafBackFallback.classList.add("hidden");
      } else {
        // Backward: Left immediately becomes toPages.left; Right stays fromPages.right
        if (toPages.left !== null) {
          flipLeftImg.src = ORIGINAL_PAGES[toPages.left].src;
          flipLeftEndpaper.classList.add("hidden");
        } else {
          flipLeftEndpaper.classList.remove("hidden");
        }
        if (fromPages.right !== null) {
          flipRightImg.src = ORIGINAL_PAGES[fromPages.right].src;
          flipRightEndpaper.classList.add("hidden");
        } else {
          flipRightEndpaper.classList.remove("hidden");
        }
        flipLeafFrontImg.src = ORIGINAL_PAGES[toPages.right].src;
        flipLeafBackImg.src = ORIGINAL_PAGES[fromPages.left].src;
        flipLeafBackImg.classList.remove("hidden");
        flipLeafBackFallback.classList.add("hidden");
      }
    } else {
      // Mobile single-page book flip
      flipLeafBackImg.classList.add("hidden");
      flipLeafBackFallback.classList.remove("hidden");
      if (isForward) {
        flipRightImg.src = ORIGINAL_PAGES[toPos].src;
        flipRightEndpaper.classList.add("hidden");
        flipLeafFrontImg.src = ORIGINAL_PAGES[fromPos].src;
      } else {
        flipRightImg.src = ORIGINAL_PAGES[fromPos].src;
        flipRightEndpaper.classList.add("hidden");
        flipLeafFrontImg.src = ORIGINAL_PAGES[toPos].src;
      }
    }
  }

  function flipToPos(targetPos, wrapAround = false) {
    const maxP = maxFlipPos();
    let nextPos = targetPos;
    if (wrapAround) {
      nextPos = (targetPos + maxP + 1) % (maxP + 1);
    } else {
      nextPos = Math.max(0, Math.min(maxP, targetPos));
    }

    if (flipAnimTimer) {
      finishLeafTurn(flipPos);
    }
    if (nextPos === flipPos) return;

    const fromPos = flipPos;
    const isForward = nextPos > fromPos;
    setupTurnLeaf(fromPos, nextPos);

    flipLeaf.classList.remove("is-animating");
    flipLeaf.style.transform = isForward ? "rotateY(0deg)" : "rotateY(-180deg)";
    flipLeaf.classList.add("is-visible");
    void flipLeaf.offsetWidth;

    flipPos = nextPos;
    updateFlipUI();

    flipLeaf.classList.add("is-animating");
    flipLeaf.style.transform = isForward ? "rotateY(-180deg)" : "rotateY(0deg)";

    flipAnimTimer = setTimeout(() => {
      finishLeafTurn(nextPos);
    }, 640);
  }

  // Interactive Pointer Drag-to-Flip (Mouse & Touch)
  let dragState = null;

  flipbookBook.addEventListener("pointerdown", (e) => {
    if (e.target.closest("#flipRestartBtn") || e.target.closest(".flip-zone")) return;
    if (flipAnimTimer) finishLeafTurn(flipPos);

    const rect = flipbookBook.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const preferNext = relX >= rect.width * 0.5;

    dragState = {
      pointerId: e.pointerId,
      startX: e.clientX,
      rectWidth: rect.width,
      preferNext,
      active: false,
      fromPos: flipPos,
      toPos: flipPos,
      progress: 0
    };
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    const dx = e.clientX - dragState.startX;

    if (!dragState.active) {
      if (Math.abs(dx) < 8) return;
      const isForward = dx < 0;
      const target = isForward ? dragState.fromPos + 1 : dragState.fromPos - 1;
      if (target < 0 || target > maxFlipPos()) {
        dragState = null;
        return;
      }
      dragState.active = true;
      dragState.isForward = isForward;
      dragState.toPos = target;
      setupTurnLeaf(dragState.fromPos, dragState.toPos);
      flipLeaf.classList.remove("is-animating");
      flipLeaf.classList.add("is-visible");
    }

    const span = Math.max(140, dragState.rectWidth * (isSpreadMode() ? 0.45 : 0.75));
    const raw = dragState.isForward ? -dx / span : dx / span;
    const progress = Math.max(0, Math.min(1, raw));
    dragState.progress = progress;

    const angle = dragState.isForward ? -progress * 180 : -180 + progress * 180;
    flipLeaf.style.transform = `rotateY(${angle.toFixed(1)}deg)`;
    const sheenAlpha = (0.18 + 0.58 * Math.sin(progress * Math.PI)).toFixed(2);
    flipSheenFront.style.opacity = sheenAlpha;
    flipSheenBack.style.opacity = sheenAlpha;
  });

  function endDrag(e) {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    const state = dragState;
    dragState = null;

    if (!state.active) {
      // Tap/click on book body without dragging
      if (Math.abs(e.clientX - state.startX) < 8) {
        if (state.preferNext && state.fromPos < maxFlipPos()) {
          flipToPos(state.fromPos + 1);
        } else if (!state.preferNext && state.fromPos > 0) {
          flipToPos(state.fromPos - 1);
        }
      }
      return;
    }

    const shouldCommit = state.progress >= 0.22;
    const finalPos = shouldCommit ? state.toPos : state.fromPos;
    const targetAngle =
      state.isForward
        ? (shouldCommit ? -180 : 0)
        : (shouldCommit ? 0 : -180);

    flipLeaf.classList.add("is-animating");
    flipLeaf.style.transform = `rotateY(${targetAngle}deg)`;
    flipSheenFront.style.opacity = "";
    flipSheenBack.style.opacity = "";

    flipPos = finalPos;
    updateFlipUI();

    flipAnimTimer = setTimeout(() => {
      finishLeafTurn(finalPos);
    }, 640);
  }

  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  window.addEventListener("resize", () => {
    const nowSpread = isSpreadMode();
    if (nowSpread !== wasSpreadMode) {
      if (flipAnimTimer) finishLeafTurn(flipPos);
      const lead = wasSpreadMode
        ? (flipPos === 0 ? 0 : flipPos * 2 - 1)
        : flipPos;
      wasSpreadMode = nowSpread;
      flipPos = pageToPos(lead);
      applyStaticSlots(flipPos);
      updateFlipUI();
    }
  });

  document.getElementById("openOriginalMenuBtn").addEventListener("click", () => openLightbox(currentLeadPageIndex()));
  document.getElementById("heroOriginalBtn").addEventListener("click", () => openLightbox(currentLeadPageIndex()));
  const heroLunchDeal = document.getElementById("heroLunchDeal");
  if (heroLunchDeal) {
    heroLunchDeal.addEventListener("click", () => {
      activeCategory = "lunch";
      document.querySelectorAll(".cat-tab").forEach((b) => b.classList.toggle("active", b.dataset.category === "lunch"));
      renderMenu();
    });
  }
  document.getElementById("heroFlipStartBtn").addEventListener("click", () => {
    const flipEl = document.getElementById("topFlipbook");
    if (flipEl) {
      flipEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    flipToPos(flipPos === 0 ? 1 : flipPos + 1, true);
  });

  document.getElementById("flipRestartBtn").addEventListener("click", () => flipToPos(0));
  document.getElementById("flipPrevBtn").addEventListener("click", () => flipToPos(flipPos - 1, true));
  document.getElementById("flipNextBtn").addEventListener("click", () => flipToPos(flipPos + 1, true));
  document.getElementById("flipZonePrev").addEventListener("click", () => flipToPos(flipPos - 1, true));
  document.getElementById("flipZoneNext").addEventListener("click", () => flipToPos(flipPos + 1, true));

  flipChapters.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-flip-to]");
    if (!btn) return;
    flipToPos(pageToPos(Number(btn.dataset.flipTo)));
  });

  flipbookStage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      flipToPos(flipPos - 1, true);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      flipToPos(flipPos + 1, true);
    }
  });

  document.getElementById("stripOpenAllBtn").addEventListener("click", () => openLightbox(0));
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxBackdrop").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => {
    lightboxIndex = (lightboxIndex - 1 + ORIGINAL_PAGES.length) % ORIGINAL_PAGES.length;
    updateLightbox();
  });
  document.getElementById("lightboxNext").addEventListener("click", () => {
    lightboxIndex = (lightboxIndex + 1) % ORIGINAL_PAGES.length;
    updateLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") {
      lightboxIndex = (lightboxIndex - 1 + ORIGINAL_PAGES.length) % ORIGINAL_PAGES.length;
      updateLightbox();
    }
    if (e.key === "ArrowRight") {
      lightboxIndex = (lightboxIndex + 1) % ORIGINAL_PAGES.length;
      updateLightbox();
    }
  });

  trayToggleBtn.addEventListener("click", openTray);
  document.getElementById("trayCloseBtn").addEventListener("click", closeTray);
  document.getElementById("trayBackdrop").addEventListener("click", closeTray);
  document.getElementById("trayClearBtn").addEventListener("click", () => {
    tray.clear();
    renderTray();
    closeTray();
  });

  trayItemsList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-qty-id]");
    if (!btn) return;
    const entry = tray.get(btn.dataset.qtyId);
    if (!entry) return;
    entry.qty += Number(btn.dataset.qtyDelta);
    if (entry.qty <= 0) tray.delete(entry.id);
    renderTray();
  });

  trayCopyBtn.addEventListener("click", async () => {
    if (tray.size === 0) return;
    let total = 0;
    const lines = ["YUKMIBONGA (육미본가) — Menu Selection:"];
    tray.forEach((entry) => {
      total += entry.price * entry.qty;
      lines.push(`- ${entry.name} x${entry.qty} (${formatVnd(entry.price * entry.qty)})`);
    });
    lines.push(`Total (excl. VAT): ${formatVnd(total)}`);
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      const orig = trayCopyBtn.textContent;
      trayCopyBtn.textContent = t("tray_copied");
      setTimeout(() => {
        trayCopyBtn.textContent = orig;
      }, 1600);
    } catch {
      // Clipboard may be restricted on some contexts; ignore gracefully
    }
  });

  function initFestiveSnow() {
    const canvas = document.getElementById("snowCanvas");
    if (!canvas) return;
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speedScale = reduceMotion ? 0.5 : 1;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes = [];
    let rafId = null;

    function buildFlakes() {
      const count = width < 640 ? 36 : 68;
      flakes = Array.from({ length: count }, (_, i) => {
        const layer = i % 3; // 0: soft far bokeh, 1: mid bokeh, 2: realistic branched dendrite / gold sparkle
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: layer === 0 ? 2.2 + Math.random() * 2.0 : layer === 1 ? 3.5 + Math.random() * 2.6 : 6.0 + Math.random() * 4.5,
          vy: layer === 0 ? 0.42 + Math.random() * 0.35 : layer === 1 ? 0.72 + Math.random() * 0.55 : 0.95 + Math.random() * 0.65,
          phase: Math.random() * Math.PI * 2,
          sway: 0.35 + Math.random() * 0.8,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.018,
          alpha: layer === 0 ? 0.35 + Math.random() * 0.25 : 0.6 + Math.random() * 0.32,
          isGold: i % 11 === 0,
          isCrystal: layer === 2 && i % 11 !== 0
        };
      });
    }

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildFlakes();
    }

    function drawSoftBokeh(x, y, radius, alpha, isGold) {
      const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
      if (isGold) {
        grad.addColorStop(0, `rgba(255, 224, 140, ${alpha})`);
        grad.addColorStop(0.5, `rgba(229, 190, 109, ${alpha * 0.45})`);
        grad.addColorStop(1, "rgba(229, 190, 109, 0)");
      } else {
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        grad.addColorStop(0.45, `rgba(226, 244, 255, ${alpha * 0.5})`);
        grad.addColorStop(1, "rgba(226, 244, 255, 0)");
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawDendriteCrystal(x, y, radius, rot, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);

      // Subtle icy halo behind crystal
      const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 1.15);
      halo.addColorStop(0, `rgba(235, 248, 255, ${alpha * 0.28})`);
      halo.addColorStop(1, "rgba(235, 248, 255, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(255, 253, 250, ${alpha})`;
      ctx.lineWidth = Math.max(0.9, radius * 0.11);
      ctx.lineCap = "round";

      for (let k = 0; k < 6; k++) {
        ctx.save();
        ctx.rotate((k * Math.PI) / 3);
        ctx.beginPath();
        // Main stem
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -radius);
        // Inner V-branches
        const b1Y = -radius * 0.45;
        const b1Len = radius * 0.28;
        ctx.moveTo(0, b1Y);
        ctx.lineTo(-b1Len * 0.75, b1Y - b1Len * 0.65);
        ctx.moveTo(0, b1Y);
        ctx.lineTo(b1Len * 0.75, b1Y - b1Len * 0.65);
        // Outer V-branches
        const b2Y = -radius * 0.75;
        const b2Len = radius * 0.2;
        ctx.moveTo(0, b2Y);
        ctx.lineTo(-b2Len * 0.75, b2Y - b2Len * 0.65);
        ctx.moveTo(0, b2Y);
        ctx.lineTo(b2Len * 0.75, b2Y - b2Len * 0.65);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    let tick = 0;
    function frame() {
      if (document.hidden) {
        rafId = requestAnimationFrame(frame);
        return;
      }
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * speedScale;
        f.x += Math.sin(tick + f.phase) * f.sway * speedScale;
        f.rot += f.vRot * speedScale;

        if (f.y > height + 16) {
          f.y = -16;
          f.x = Math.random() * width;
        }
        if (f.x > width + 16) f.x = -16;
        else if (f.x < -16) f.x = width + 16;

        if (f.isCrystal) {
          drawDendriteCrystal(f.x, f.y, f.r, f.rot, f.alpha);
        } else {
          drawSoftBokeh(f.x, f.y, f.r, f.alpha, f.isGold);
        }
      }

      rafId = requestAnimationFrame(frame);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    rafId = requestAnimationFrame(frame);
  }

  // Initial render
  syncLangUI();
  applyStaticI18n();
  loadMapsReviews();
  applyStaticSlots(flipPos);
  updateFlipUI();
  renderMenu();
  renderOriginalPagesStrip();
  renderTray();
  initFestiveSnow();
})();
