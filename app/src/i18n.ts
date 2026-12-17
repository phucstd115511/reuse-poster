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
    hero_kicker: "Global Warming Solution",
    hero_title_1: "Reuse Today,",
    hero_title_2: "Cool Tomorrow.",
    hero_scroll: "Scroll to explore ↓",
    stmt_1: "RECYCLE",
    stmt_2: "SINGLE-USE",
    stmt_3: "ITEMS",
    m1_eyebrow: "01 / INTRODUCTION",
    m1_quote: "“Reused with care, one single-use item spares our atmosphere from extra carbon.”",
    m1_p1: "Quick question: how many single-use bottles, bags, or cups have you used today?",
    m1_p2:
      "Burning fossil fuels to make single-use plastics, factories release huge amounts of CO₂ that drive global warming.",
    m1_p3: "Recycling and reusing everyday items, we cut greenhouse gas emissions and help cool our planet.",
    m2_eyebrow: "02 / 8 EXAMPLES & REUSE IDEAS",
    m2_title: "Everyday Items, Reimagined",
    m2_hint: "Scroll to browse 01–08 →",
    ideas_label: "Reuse:",
    break_eyebrow: "CIRCULAR MINDSET",
    break_line1: "RETHINK · REDUCE",
    break_line2: "REUSE & RECYCLE.",
    m3_eyebrow: "03 / HOW TO RECYCLE",
    m3_title: "9 Steps for Daily Action",
    m3_sub: "Sorting and rinsing waste properly, we keep reusable materials out of landfills and curb methane.",
    scene_3d_sort: "3D Scene · Sorting & Separation",
    ocean_eyebrow: "ZERO WASTE HORIZON",
    ocean_line1: "CLEANER OCEANS.",
    ocean_line2: "THRIVING NATURE.",
    m4_eyebrow: "04 / BENEFITS OF RECYCLING",
    m4_title: "Why Every Item Matters",
    m4_sub: "Each small choice protects carbon sinks, saves energy, and slows global warming.",
    scene_3d_earth: "3D Scene · Living Planet",
    vis_caption: "Living lightly leaves space for nature to flourish.",
    outro_eyebrow: "05 / OUR PROMISE",
    outro_l1: "RECYCLE TODAY",
    outro_l2: "COOL TOMORROW!",
    outro_sub: "Reuse Today, Cool Tomorrow!",
    finale_badge: "GLOBAL WARMING SOLUTION · REUSE.26",
    finale_title_1: "RECYCLE TODAY.",
    finale_title_2: "COOL TOMORROW!",
    finale_sub: "Ask yourself: which single-use item will you reuse starting today?",
    pledge_prompt: "Slide to pledge cooling Earth",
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
        desc: "Rinsed and flattened, PET bottles need far less energy to recycle than making new plastic from oil.",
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
        desc: "Washed and reused at home, glass bottles replace new factory production and cut heat-trapping CO₂.",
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
        desc: "Pulped into fresh notebooks, clean cardboard and paper bags protect CO₂-absorbing trees.",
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
        tag: "CO₂ & Methane",
        title: "Cut greenhouse gases",
        desc: "Choosing recycled items over virgin plastic, consumers lower factory CO₂ emissions every day.",
      },
      {
        num: "02",
        tag: "Forests · Carbon Sinks",
        title: "Protect natural resources",
        desc: "Saved from logging, healthy forests keep absorbing CO₂ and slowing global warming.",
      },
      {
        num: "03",
        tag: "Landfills · Methane",
        title: "Shrink landfill waste",
        desc: "Dumped in landfills, single-use waste decays and releases methane — a potent heat-trapping gas.",
      },
      {
        num: "04",
        tag: "Oceans · Wildlife",
        title: "Keep oceans healthy",
        desc: "Kept free of plastic waste, marine ecosystems thrive and keep absorbing carbon from the air.",
      },
      {
        num: "05",
        tag: "-70% Energy",
        title: "Save fossil fuel energy",
        desc: "Manufacturing goods from recycled materials, factories burn fewer fossil fuels and use up to 70% less energy.",
      },
    ],
  },
  vi: {
    nav_intro: "Giới thiệu",
    nav_examples: "8 Ví dụ",
    nav_howto: "Cách tái chế",
    nav_benefits: "Lợi ích",
    hero_kicker: "Giải Pháp Giảm Nóng Lên Toàn Cầu",
    hero_title_1: "Tái chế hôm nay,",
    hero_title_2: "Làm mát ngày mai.",
    hero_scroll: "Cuộn để khám phá ↓",
    stmt_1: "TÁI CHẾ",
    stmt_2: "ĐỒ DÙNG",
    stmt_3: "MỘT LẦN",
    m1_eyebrow: "01 / GIỚI THIỆU",
    m1_quote: "“Được tái sử dụng đúng cách, mỗi món đồ dùng một lần giúp giảm bớt lượng khí carbon cho bầu khí quyển.”",
    m1_p1: "Hỏi nhanh cả lớp: hôm nay bạn đã dùng bao nhiêu chai nhựa, túi nilon hay ly một lần rồi?",
    m1_p2:
      "Khi đốt nhiên liệu hóa thạch để sản xuất nhựa dùng một lần, các nhà máy thải ra lượng lớn khí CO₂ làm Trái Đất nóng lên.",
    m1_p3: "Bằng cách tái chế và tái sử dụng đồ dùng hằng ngày, chúng ta cắt giảm khí nhà kính và góp phần hạ nhiệt hành tinh.",
    m2_eyebrow: "02 / 8 VÍ DỤ & Ý TƯỞNG REUSE",
    m2_title: "Vòng Đời Mới Cho Đồ Dùng Quen Thuộc",
    m2_hint: "Cuộn để xem 01–08 →",
    ideas_label: "Reuse:",
    break_eyebrow: "TƯ DUY TUẦN HOÀN",
    break_line1: "TÁI TƯ DUY · TIẾT GIẢM",
    break_line2: "TÁI SỬ DỤNG & TÁI CHẾ.",
    m3_eyebrow: "03 / CÁCH TÁI CHẾ",
    m3_title: "9 Bước Hành Động Mỗi Ngày",
    m3_sub: "Phân loại và làm sạch rác đúng cách giúp giữ vật liệu khỏi bãi chôn lấp và giảm phát thải khí mê-tan.",
    scene_3d_sort: "Khung cảnh 3D · Phân loại & Sơ chế",
    ocean_eyebrow: "CHÂN TRỜI KHÔNG RÁC THẢI",
    ocean_line1: "ĐẠI DƯƠNG XANH.",
    ocean_line2: "THIÊN NHIÊN BỀN VỮNG.",
    m4_eyebrow: "04 / LỢI ÍCH CỦA VIỆC TÁI CHẾ",
    m4_title: "Giá Trị Của Từng Hành Động",
    m4_sub: "Mỗi lựa chọn nhỏ bảo vệ bể chứa carbon, tiết kiệm năng lượng và làm chậm quá trình nóng lên toàn cầu.",
    scene_3d_earth: "Khung cảnh 3D · Hành tinh xanh",
    vis_caption: "Sống tối giản để thiên nhiên có thêm không gian sinh sôi.",
    outro_eyebrow: "05 / THÔNG ĐIỆP KẾT",
    outro_l1: "TÁI CHẾ HÔM NAY",
    outro_l2: "LÀM MÁT NGÀY MAI!",
    outro_sub: "Tái chế hôm nay, làm mát ngày mai!",
    finale_badge: "GIẢI PHÁP GIẢM NÓNG LÊN TOÀN CẦU · REUSE.26",
    finale_title_1: "TÁI CHẾ HÔM NAY.",
    finale_title_2: "LÀM MÁT NGÀY MAI!",
    finale_sub: "Còn bạn thì sao — hôm nay bạn sẽ chọn tái sử dụng món đồ nào đầu tiên?",
    pledge_prompt: "Trượt để cam kết làm mát Trái Đất",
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
        desc: "Được rửa sạch và ép dẹp, chai nhựa PET tốn ít năng lượng tái chế hơn nhiều so với sản xuất mới từ dầu mỏ.",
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
        desc: "Được rửa sạch và dùng lại tại nhà, chai thủy tinh giúp giảm sản xuất mới và cắt giảm CO₂ giữ nhiệt.",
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
        desc: "Khi nghiền thành sổ tay mới, thùng carton và túi giấy sạch giúp bảo vệ rừng cây hấp thụ CO₂.",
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
        tag: "CO₂ & Mê-tan",
        title: "Cắt giảm khí nhà kính",
        desc: "Chọn sản phẩm tái chế thay vì nhựa nguyên sinh giúp giảm lượng khí thải CO₂ từ nhà máy mỗi ngày.",
      },
      {
        num: "02",
        tag: "Rừng · Bể hấp thụ CO₂",
        title: "Bảo vệ tài nguyên thiên nhiên",
        desc: "Được giữ lại khỏi nạn chặt phá, những cánh rừng khỏe mạnh tiếp tục hấp thụ CO₂ và làm chậm nóng lên toàn cầu.",
      },
      {
        num: "03",
        tag: "Bãi rác · Mê-tan",
        title: "Giảm rác thải chôn lấp",
        desc: "Khi bị vứt ra bãi rác, đồ dùng một lần phân hủy và sinh ra khí mê-tan — loại khí gây hiệu ứng nhà kính mạnh.",
      },
      {
        num: "04",
        tag: "Đại dương · Sinh vật",
        title: "Giữ đại dương khỏe mạnh",
        desc: "Không còn rác thải nhựa bủa vây, hệ sinh thái biển phát triển mạnh và tiếp tục hấp thụ carbon từ không khí.",
      },
      {
        num: "05",
        tag: "-70% Năng lượng",
        title: "Tiết kiệm năng lượng hóa thạch",
        desc: "Sản xuất từ vật liệu tái chế giúp nhà máy đốt ít nhiên liệu hóa thạch hơn và tiết kiệm tới 70% năng lượng.",
      },
    ],
  },
};
