export type Lang = "en" | "vi";

export interface ExampleItem {
  num: string;
  img: string;
  alt: string;
  cat: string;
  title: string;
  desc: string;
  ideas: string;
}

export interface HowToStep {
  num: string;
  tag: string;
  text: string;
}

export interface BenefitItem {
  num: string;
  tag: string;
  title: string;
  desc: string;
}

export interface CopyBundle {
  nav_intro: string;
  nav_examples: string;
  nav_howto: string;
  nav_benefits: string;
  hero_kicker: string;
  hero_title_1: string;
  hero_title_2: string;
  hero_scroll: string;
  stmt_1: string;
  stmt_2: string;
  stmt_3: string;
  m1_eyebrow: string;
  m1_quote: string;
  m1_p1: string;
  m1_p2: string;
  m1_p3: string;
  m2_eyebrow: string;
  m2_title: string;
  m2_hint: string;
  ideas_label: string;
  break_eyebrow: string;
  break_line1: string;
  break_line2: string;
  m3_eyebrow: string;
  m3_title: string;
  m3_sub: string;
  scene_3d_sort: string;
  ocean_eyebrow: string;
  ocean_line1: string;
  ocean_line2: string;
  m4_eyebrow: string;
  m4_title: string;
  m4_sub: string;
  scene_3d_earth: string;
  vis_caption: string;
  outro_eyebrow: string;
  outro_l1: string;
  outro_l2: string;
  outro_sub: string;
  finale_badge: string;
  finale_title_1: string;
  finale_title_2: string;
  finale_sub: string;
  pledge_prompt: string;
  pledge_pending: string;
  pledge_done: string;
  credits_label: string;
  back_top: string;
  examples: ExampleItem[];
  steps: HowToStep[];
  benefits: BenefitItem[];
}

export const COPY: Record<Lang, CopyBundle> = {
  en: {
    nav_intro: "Intro",
    nav_examples: "8 Examples",
    nav_howto: "How To",
    nav_benefits: "Benefits",
    hero_kicker: "Protect Our Planet",
    hero_title_1: "Small Actions,",
    hero_title_2: "Big Changes.",
    hero_scroll: "Scroll to explore ↓",
    stmt_1: "RECYCLE",
    stmt_2: "SINGLE-USE",
    stmt_3: "ITEMS",
    m1_eyebrow: "01 / INTRODUCTION",
    m1_quote: "“Make our Earth cleaner and greener — one mindful reuse at a time.”",
    m1_p1: "Hello everyone! Today, our group would like to talk about the topic “Recycle Single-Use Items”.",
    m1_p2:
      "Nowadays, single-use items such as plastic bottles, plastic bags and paper cups are used very often in our daily lives. However, they create a lot of waste and cause environmental pollution. To protect our planet, we should recycle and reuse these items instead of throwing them away.",
    m1_p3: "Let's learn how to recycle single-use items and make our Earth cleaner and greener!",
    m2_eyebrow: "02 / 8 EXAMPLES & REUSE IDEAS",
    m2_title: "Everyday Items, Reimagined",
    m2_hint: "Scroll to browse 01–08 →",
    ideas_label: "Reuse:",
    break_eyebrow: "CIRCULAR MINDSET",
    break_line1: "RETHINK · REDUCE",
    break_line2: "REUSE & RECYCLE.",
    m3_eyebrow: "03 / HOW TO RECYCLE",
    m3_title: "9 Steps for Daily Action",
    m3_sub: "Scroll through each step — watch how sorting, rinsing, and smart reuse keep materials in motion.",
    scene_3d_sort: "3D Scene · Sorting & Separation",
    ocean_eyebrow: "ZERO WASTE HORIZON",
    ocean_line1: "CLEANER OCEANS.",
    ocean_line2: "THRIVING NATURE.",
    m4_eyebrow: "04 / BENEFITS OF RECYCLING",
    m4_title: "Why Every Item Matters",
    m4_sub: "Each small choice protects ecosystems, saves energy, and keeps our living planet resilient.",
    scene_3d_earth: "3D Scene · Living Planet",
    vis_caption: "Living lightly leaves space for nature to flourish.",
    outro_eyebrow: "05 / OUR PROMISE",
    outro_l1: "RECYCLE TODAY",
    outro_l2: "SAVE TOMORROW!",
    outro_sub: "Small Actions, Big Changes!",
    finale_badge: "RECYCLE TODAY — SAVE TOMORROW!",
    finale_title_1: "RECYCLE TODAY.",
    finale_title_2: "SAVE TOMORROW!",
    finale_sub: "Small Actions, Big Changes! · Protect Our Planet!",
    pledge_prompt: "Slide to pledge reuse",
    pledge_pending: "Saving pledge",
    pledge_done: "Pledged",
    credits_label: "GROUP CONTRIBUTORS",
    back_top: "Back to Top ↑",
    examples: [
      {
        num: "01",
        img: "./assets/card-01-bottles.jpg",
        alt: "Plastic bottles upcycled into self-watering herb planters and pencil holder",
        cat: "PET Plastic",
        title: "Plastic Bottles",
        desc: "Empty, rinse, remove caps/labels, and flatten before dropping at recycling bins.",
        ideas: "Planter pots · Pencil holders · Bird feeders · Self-watering planters",
      },
      {
        num: "02",
        img: "./assets/card-02-bags.jpg",
        alt: "Hand-woven tote bag crafted from upcycled plastic-bag yarn",
        cat: "Plastic Film",
        title: "Plastic Bags",
        desc: "Clean, dry, reuse for shopping, or drop off at supermarket film recycling bins.",
        ideas: "Woven tote bags · Jump ropes · Plarn crafts",
      },
      {
        num: "03",
        img: "./assets/card-03-straws.jpg",
        alt: "Colorful plastic straws upcycled into geometric pencil holder and lamp",
        cat: "Polypropylene",
        title: "Plastic Straws",
        desc: "Collect, wash thoroughly, sort into accepted bins, or upcycle into colorful crafts.",
        ideas: "Colorful flowers · Decorative lamps · Wind chimes · Pencil holders",
      },
      {
        num: "04",
        img: "./assets/docx/image3.png",
        alt: "Disposable plastic cups upcycled into wind chimes",
        cat: "Plastic, Paper & Foam",
        title: "Disposable Cups",
        desc: "Wash plastic cups for planters; recycle paper cups and sort foam cups separately.",
        ideas: "Plant pots · Wind chimes · Colorful flowers · Decorative lamps",
      },
      {
        num: "05",
        img: "./assets/card-05-plates.jpg",
        alt: "Paper plates upcycled into handmade flower wall art and seedling pots",
        cat: "Fiber & Compost",
        title: "Paper Plates",
        desc: "Remove scraps, compost uncoated plates, and repurpose clean ones for DIY art.",
        ideas: "Wall decorations · Photo frames · Paper flowers · Seedling pots",
      },
      {
        num: "06",
        img: "./assets/card-06-glass.jpg",
        alt: "Glass bottles repurposed as warm LED fairy-light lamp, flower vase, and terrarium",
        cat: "Glass",
        title: "Glass Bottles",
        desc: "Rinse clean, remove caps, and sort into glass bins or reuse undamaged bottles.",
        ideas: "Flower vases · LED fairy lamps · Mini terrariums · Storage jars",
      },
      {
        num: "07",
        img: "./assets/docx/image8.jpg",
        alt: "Plastic food containers reused as herb planters",
        cat: "Food-Grade Plastic",
        title: "Plastic Food Containers",
        desc: "Wash away oil residue and recycle into durable plastic goods or garden planters.",
        ideas: "Herb & flower pots · Drawer organizers · Storage bins",
      },
      {
        num: "08",
        img: "./assets/docx/image4.jpg",
        alt: "Recycled paper notebooks and paper cups",
        cat: "Cardboard & Kraft",
        title: "Paper Packaging",
        desc: "Flatten cardboard boxes and collect clean paper bags to pulp into new notebooks.",
        ideas: "CupCycled notebooks · Gift wrap · Sketchbooks",
      },
    ],
    steps: [
      { num: "01", tag: "Sorting", text: "Separate waste into different categories." },
      { num: "02", tag: "Prep", text: "Clean recyclable items before recycling." },
      { num: "03", tag: "Disposal", text: "Put rubbish into the correct recycling bins." },
      { num: "04", tag: "Reuse", text: "Reuse some items whenever possible." },
      { num: "05", tag: "Volume", text: "Flatten cardboard boxes and plastic bottles to save space." },
      { num: "06", tag: "Prep", text: "Remove caps, lids, and labels if required." },
      { num: "07", tag: "Purity", text: "Avoid mixing food waste with recyclable materials." },
      { num: "08", tag: "E-Waste", text: "Bring electronic waste or batteries to designated collection points." },
      { num: "09", tag: "Mindset", text: "Choose products made from recycled materials." },
    ],
    benefits: [
      {
        num: "01",
        tag: "Land · Water · Air",
        title: "Reduce environmental pollution",
        desc: "Recycling decreases land, water, and air pollution caused by single-use waste.",
      },
      {
        num: "02",
        tag: "Trees · Minerals",
        title: "Save natural resources",
        desc: "Reusing materials like plastic, paper, and glass helps conserve raw materials such as trees, water, and minerals.",
      },
      {
        num: "03",
        tag: "Landfills · Oceans",
        title: "Reduce the amount of waste",
        desc: "Fewer single-use items end up in landfills and oceans.",
      },
      {
        num: "04",
        tag: "Wildlife · Habitats",
        title: "Protect animals and nature",
        desc: "Keeping habitats clean prevents wildlife from eating or getting trapped in plastic waste.",
      },
      {
        num: "05",
        tag: "Lower Carbon",
        title: "Save energy",
        desc: "Making products from recycled materials uses significantly less energy than producing them from scratch.",
      },
    ],
  },
  vi: {
    nav_intro: "Giới thiệu",
    nav_examples: "8 Ví dụ",
    nav_howto: "Cách tái chế",
    nav_benefits: "Lợi ích",
    hero_kicker: "Bảo Vệ Hành Tinh",
    hero_title_1: "Hành động nhỏ,",
    hero_title_2: "Thay đổi lớn.",
    hero_scroll: "Cuộn để khám phá ↓",
    stmt_1: "TÁI CHẾ",
    stmt_2: "ĐỒ DÙNG",
    stmt_3: "MỘT LẦN",
    m1_eyebrow: "01 / GIỚI THIỆU",
    m1_quote: "“Cùng nhau giúp Trái Đất sạch hơn và xanh hơn — từ từng hành động tái sử dụng.”",
    m1_p1: "Xin chào mọi người! Hôm nay nhóm chúng mình xin chia sẻ chủ đề “Tái chế đồ dùng một lần”.",
    m1_p2:
      "Ngày nay, đồ dùng một lần như chai nhựa, túi nilon và ly giấy xuất hiện rất thường xuyên trong sinh hoạt hằng ngày. Tuy nhiên, chúng tạo ra lượng rác thải lớn và gây ô nhiễm môi trường. Để bảo vệ hành tinh, chúng ta nên tái chế và tái sử dụng thay vì vứt bỏ.",
    m1_p3: "Hãy cùng khám phá cách tái chế đồ dùng một lần để Trái Đất thêm sạch đẹp và xanh tươi!",
    m2_eyebrow: "02 / 8 VÍ DỤ & Ý TƯỞNG REUSE",
    m2_title: "Vòng Đời Mới Cho Đồ Dùng Quen Thuộc",
    m2_hint: "Cuộn để xem 01–08 →",
    ideas_label: "Reuse:",
    break_eyebrow: "TƯ DUY TUẦN HOÀN",
    break_line1: "TÁI TƯ DUY · TIẾT GIẢM",
    break_line2: "TÁI SỬ DỤNG & TÁI CHẾ.",
    m3_eyebrow: "03 / CÁCH TÁI CHẾ",
    m3_title: "9 Bước Hành Động Mỗi Ngày",
    m3_sub: "Cuộn qua từng ý nhỏ — theo dõi cách phân loại, làm sạch và tái sử dụng giữ vòng tuần hoàn vận hành.",
    scene_3d_sort: "Khung cảnh 3D · Phân loại & Sơ chế",
    ocean_eyebrow: "CHÂN TRỜI KHÔNG RÁC THẢI",
    ocean_line1: "ĐẠI DƯƠNG XANH.",
    ocean_line2: "THIÊN NHIÊN BỀN VỮNG.",
    m4_eyebrow: "04 / LỢI ÍCH CỦA VIỆC TÁI CHẾ",
    m4_title: "Giá Trị Của Từng Hành Động",
    m4_sub: "Mỗi hành động nhỏ góp phần bảo vệ hệ sinh thái, tiết kiệm năng lượng và giữ Trái Đất xanh bền vững.",
    scene_3d_earth: "Khung cảnh 3D · Hành tinh xanh",
    vis_caption: "Sống tối giản để thiên nhiên có thêm không gian sinh sôi.",
    outro_eyebrow: "05 / THÔNG ĐIỆP KẾT",
    outro_l1: "TÁI CHẾ HÔM NAY",
    outro_l2: "BẢO VỆ NGÀY MAI!",
    outro_sub: "Small Actions, Big Changes! — Hành động nhỏ, thay đổi lớn!",
    finale_badge: "TÁI CHẾ HÔM NAY — BẢO VỆ NGÀY MAI!",
    finale_title_1: "TÁI CHẾ HÔM NAY.",
    finale_title_2: "BẢO VỆ NGÀY MAI!",
    finale_sub: "Hành động nhỏ, thay đổi lớn! · Bảo vệ hành tinh xanh!",
    pledge_prompt: "Trượt để cam kết tái sử dụng",
    pledge_pending: "Đang lưu cam kết",
    pledge_done: "Đã cam kết",
    credits_label: "THÀNH VIÊN THỰC HIỆN",
    back_top: "Về đầu trang ↑",
    examples: [
      {
        num: "01",
        img: "./assets/card-01-bottles.jpg",
        alt: "Chai nhựa tái chế thành chậu cây tự tưới và ống đựng bút",
        cat: "Nhựa PET",
        title: "Chai nhựa (Plastic Bottles)",
        desc: "Đổ cạn, rửa sạch, tháo nắp/nhãn và ép dẹp trước khi bỏ vào thùng tái chế.",
        ideas: "Chậu cây · Ống đựng bút · Máng ăn cho chim · Chậu tự tưới",
      },
      {
        num: "02",
        img: "./assets/card-02-bags.jpg",
        alt: "Túi tote đan từ sợi túi nilon tái chế",
        cat: "Màng nhựa",
        title: "Túi nilon (Plastic Bags)",
        desc: "Làm sạch, phơi khô để tái sử dụng đi chợ hoặc nộp tại điểm thu gom màng nhựa.",
        ideas: "Túi tote đan tay · Dây nhảy · Sợi đan thủ công (plarn)",
      },
      {
        num: "03",
        img: "./assets/card-03-straws.jpg",
        alt: "Ống hút nhựa tái chế thành ống cắm bút và đèn bàn",
        cat: "Nhựa PP",
        title: "Ống hút nhựa (Plastic Straws)",
        desc: "Thu gom, rửa sạch, phân loại vào thùng phù hợp hoặc làm đồ trang trí DIY.",
        ideas: "Hoa trang trí · Đèn nghệ thuật · Chuông gió · Ống cắm bút",
      },
      {
        num: "04",
        img: "./assets/docx/image3.png",
        alt: "Ly nhựa dùng một lần tái chế thành chuông gió",
        cat: "Nhựa, Giấy & Xốp",
        title: "Ly dùng một lần (Disposable Cups)",
        desc: "Rửa sạch ly nhựa trồng cây; tái chế ly giấy và gom ly xốp về nơi xử lý riêng.",
        ideas: "Chậu cây mini · Chuông gió · Hoa thủ công · Đèn trang trí",
      },
      {
        num: "05",
        img: "./assets/card-05-plates.jpg",
        alt: "Đĩa giấy tái chế thành hoa trang trí và chậu ươm mầm",
        cat: "Sợi giấy & Phân bón",
        title: "Đĩa giấy (Paper Plates)",
        desc: "Gạt thức ăn thừa, ủ phân hữu cơ đĩa không tráng phủ hoặc làm đồ thủ công.",
        ideas: "Vòng hoa treo tường · Khung ảnh · Hoa giấy · Chậu ươm hạt",
      },
      {
        num: "06",
        img: "./assets/card-06-glass.jpg",
        alt: "Chai thủy tinh tái sử dụng thành đèn LED, lọ hoa và terrarium",
        cat: "Thủy tinh",
        title: "Chai thủy tinh (Glass Bottles)",
        desc: "Tráng sạch, tháo nắp và phân loại vào thùng thủy tinh hoặc tái sử dụng tại nhà.",
        ideas: "Lọ cắm hoa · Đèn LED trang trí · Vườn mini · Hũ đựng đồ khô",
      },
      {
        num: "07",
        img: "./assets/docx/image8.jpg",
        alt: "Hộp đựng thức ăn tái sử dụng trồng rau thơm",
        cat: "Nhựa thực phẩm",
        title: "Hộp đựng thức ăn (Food Containers)",
        desc: "Rửa sạch dầu mỡ để tái chế thành đồ nhựa bền vững hoặc tận dụng trồng cây.",
        ideas: "Chậu trồng rau thơm · Khay chia ngăn kéo · Thùng chứa",
      },
      {
        num: "08",
        img: "./assets/docx/image4.jpg",
        alt: "Sổ tay tái chế từ bao bì và ly giấy",
        cat: "Bìa cứng & Kraft",
        title: "Bao bì giấy (Paper Packaging)",
        desc: "Gấp phẳng thùng carton và gom túi giấy sạch để tái chế thành sổ tay mới.",
        ideas: "Sổ tay tái chế · Giấy gói quà · Tập phác thảo",
      },
    ],
    steps: [
      { num: "01", tag: "Phân loại", text: "Phân loại rác thải thành các nhóm khác nhau." },
      { num: "02", tag: "Sơ chế", text: "Làm sạch các vật dụng có thể tái chế trước khi bỏ." },
      { num: "03", tag: "Thu gom", text: "Bỏ rác đúng vào thùng tái chế theo quy định." },
      { num: "04", tag: "Tái sử dụng", text: "Tái sử dụng đồ dùng bất cứ khi nào có thể." },
      { num: "05", tag: "Tiết kiệm", text: "Làm phẳng hộp carton và ép dẹp chai nhựa để tiết kiệm không gian." },
      { num: "06", tag: "Sơ chế", text: "Tháo nắp, vung và nhãn mác nếu được yêu cầu." },
      { num: "07", tag: "Sạch sẽ", text: "Tránh trộn lẫn rác thực phẩm với vật liệu tái chế." },
      { num: "08", tag: "Pin & Điện tử", text: "Mang rác điện tử hoặc pin tới các điểm thu gom chuyên biệt." },
      { num: "09", tag: "Lựa chọn", text: "Ưu tiên chọn mua sản phẩm làm từ vật liệu tái chế." },
    ],
    benefits: [
      {
        num: "01",
        tag: "Đất · Nước · Không khí",
        title: "Giảm ô nhiễm môi trường",
        desc: "Tái chế giúp giảm ô nhiễm đất, nước và không khí do rác thải dùng một lần gây ra.",
      },
      {
        num: "02",
        tag: "Cây xanh · Khoáng sản",
        title: "Tiết kiệm tài nguyên thiên nhiên",
        desc: "Tái sử dụng các vật liệu như nhựa, giấy và thủy tinh giúp bảo tồn nguồn nguyên liệu thô như cây cối, nước và khoáng sản.",
      },
      {
        num: "03",
        tag: "Bãi rác · Đại dương",
        title: "Giảm lượng rác thải",
        desc: "Ít đồ dùng một lần bị đưa ra bãi chôn lấp và đại dương hơn.",
      },
      {
        num: "04",
        tag: "Động vật · Tự nhiên",
        title: "Bảo vệ động vật và thiên nhiên",
        desc: "Giữ môi trường sống sạch sẽ giúp động vật hoang dã không ăn nhầm hoặc mắc kẹt trong rác thải nhựa.",
      },
      {
        num: "05",
        tag: "Giảm phát thải",
        title: "Tiết kiệm năng lượng",
        desc: "Sản xuất đồ dùng từ vật liệu tái chế tiêu tốn ít năng lượng hơn nhiều so với sản xuất mới từ đầu.",
      },
    ],
  },
};
