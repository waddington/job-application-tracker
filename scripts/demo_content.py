"""The words in the demo data, one table per language; `seed_demo.py` builds the same data from any of them.

Every name is invented, every address is on example.com and every phone number is a fake one. The keys
(`contoso`, `alex`, …) are only for the seeding code; the shape of the data (stages, rounds, dates) is in
`seed_demo.py` and is the same in every language. Stage ids and names stay the defaults: the app translates
default stage names itself.
"""

from __future__ import annotations

EN = {
    "currency": "GBP",
    # key -> (name, website)
    "companies": {
        "contoso": ("Contoso", "https://contoso.example.com"),
        "fabrikam": ("Fabrikam", "https://fabrikam.example.com"),
        "tailspin": ("Tailspin Toys", "https://tailspintoys.example.com"),
        "wideworld": ("Wide World Importers", "https://wideworldimporters.example.com"),
        "adventure": ("Adventure Works", "https://adventureworks.example.com"),
        "litware": ("Litware", "https://litware.example.com"),
        "proseware": ("Proseware", "https://proseware.example.com"),
        "northwind": ("Northwind Traders", "https://northwindtraders.example.com"),
        "coho": ("Coho Winery", "https://cohowinery.example.com"),
        "alpine": ("Alpine Ski House", "https://alpineskihouse.example.com"),
        "startup": ("Northwind Pay", "https://pay.northwind.example.com"),
    },
    # key -> (name, email domain under example.com)
    "agencies": {"northwind": ("Northwind Talent", "northwind"), "blue": ("Blue Yonder Recruitment", "blue")},
    # key -> (name, email handle)
    "recruiters": {
        "alex": ("Alex Morgan", "alex.morgan"),
        "sam": ("Sam Patel", "sam.patel"),
        "jordan": ("Jordan Lee", "jordan.lee"),
    },
    "recruiter_title": "Senior Consultant",
    "phone": "+44 7700 900{n:03d}",
    "detail_labels": ("work", "mobile"),  # a recruiter's email and phone (free text, so the demo's words)
    # application key -> (role title, tags)
    "apps": {
        "contoso": ("Senior Backend Engineer", ["python", "fintech"]),
        "fabrikam": ("Staff Platform Engineer", ["kubernetes"]),
        "tailspin": ("Engineering Manager", ["management"]),
        "wideworld": ("Senior Python Developer", ["python", "remote"]),
        "adventure": ("Backend Engineer (Go)", ["go"]),
        "litware": ("Senior Software Engineer", ["python"]),
        "proseware": ("Data Platform Engineer", ["data"]),
        "northwind": ("Lead Engineer", ["leadership"]),
        "coho": ("Full-stack Engineer", ["typescript", "react"]),
        "coho_direct": ("Senior Full-stack Engineer", ["typescript"]),
        "alpine": ("Site Reliability Engineer", ["sre"]),
    },
    "locations": {},  # application key -> where the job is
    "rounds": {
        "screen": "Recruiter screen",
        "interviewing": "Engineering manager chat",
        "final": "Final with the CTO",
        "system_design": "System design test",
    },
    "intro_call": "Intro call with {name}",
    "move_reasons": ("Their manager is away", "A clash with another interview"),
    # (title, body): a call with the first recruiter (linked to their first application) and a plan.
    "notes": [
        (
            "Call with Alex about Contoso",
            "## Role\n\n- Payments platform, **Python + Kafka**\n- Hybrid, 2 days in London\n\n"
            "## Money\n\n| | |\n|---|---|\n| Day rate | £650 |\n| IR35 | Outside |\n\n"
            "- [ ] Send updated CV\n- [x] Confirm availability\n",
        ),
        (
            "Job search plan",
            "Focus on **fintech** and **platform** roles.\n\n1. Five applications a week\n2. Chase after 7 days\n",
        ),
    ],
    # The two offers to compare, a permanent package and a contract; then the two that ended.
    "offer_permanent": dict(
        salary=95_000,
        bonus=9_500,
        equity="Share options, 4-year vest",
        equity_value=4_000,
        pension_percent=6,
        holiday_days=28,
        benefits="Private health, £1,000 learning budget",
    ),
    "offer_contract": dict(day_rate=600, ir35="outside"),
    "offer_declined": dict(salary=88_000, holiday_days=25, notes="Five days in the office"),
    "offer_withdrawn": dict(salary=105_000),
    "catch_up": (
        "Market catch-up",
        "Contract market is picking up. Three roles to look at: **Fabrikam**, **Proseware** and a fintech startup.",
    ),
    # The roles from that call (two still to decide, one passed on), then two more recruiters pitched.
    "role_contract": dict(
        title="Platform Engineer (contract)", employment_type="contract", day_rate=625, ir35="outside"
    ),
    "role_founding": dict(title="Founding Backend Engineer", salary_min=90_000, salary_max=110_000),
    "role_passed": dict(title="Data Engineer", decision_reason="Mostly BI work, not what I'm after"),
    "role_sre": dict(title="Contract SRE", ir35="inside", decision_reason="Inside IR35, and five days in the office"),
    "role_frontend": dict(title="Senior Frontend Engineer"),
    "earlier_catch_up": ("Earlier catch-up", "Introductions; sent over my CV."),
    "new_year": ("Roles for the new year", "- Day rates for platform roles\n- Anything fully remote?"),
    "sam_call": "Contract roles",
    "jordan_call": "Intro",
    "feedback_call": "Feedback on the final",
    "todos": (
        "They messaged me on LinkedIn: reply",
        "See what Northwind Pay actually builds: do I like the product?",
        "Ask who's on the platform team",
        "Update my portfolio site",
    ),
    "cv": ("Backend CV", "v2", "v3 (impact first)", "Leads with results"),
    "letter": ("Short cover letter", "plain"),
    "portfolio": "Portfolio",
    # (file name, the text in its made-up PDF: ASCII, as the PDF's font has no other letters)
    "files": {
        "cv": ("CV 2026.pdf", "CV"),
        "jd": ("Job description.pdf", "Job description"),
        "rates": ("Contract rates.pdf", "Rates"),
    },
    # (url, title) on an application, a role, a company and a person
    "links": (
        ("https://careers.contoso.example.com/jobs/1234", "Job ad"),
        ("https://pay.northwind.example.com/careers", None),
        ("https://contoso.example.com/engineering", "Engineering blog"),
        ("https://northwindtalent.example.com/team/alex-morgan", "Profile"),
    ),
}

# Simplified Chinese, as a software engineer job-hunting in mainland China would write it (terms from the
# glossary, docs/i18n/zh-CN.md). Pay is in CNY a year, as the app stores it: monthly base × 12 as the salary
# and the extra months (a 15-month package) as the bonus.
ZH_CN = {
    "currency": "CNY",
    "companies": {
        "contoso": ("青梧支付", "https://qingwu.example.com"),
        "fabrikam": ("栈桥云", "https://zhanqiao.example.com"),
        "tailspin": ("竹蜻蜓互娱", "https://zhuqingting.example.com"),
        "wideworld": ("远帆跨境", "https://yuanfan.example.com"),
        "adventure": ("野径户外", "https://yejing.example.com"),
        "litware": ("墨砚软件", "https://moyan.example.com"),
        "proseware": ("数川数据", "https://shuchuan.example.com"),
        "northwind": ("北风商贸", "https://beifeng.example.com"),
        "coho": ("柚见生鲜", "https://youjian.example.com"),
        "alpine": ("雪岭滑雪", "https://xueling.example.com"),
        "startup": ("北风支付", "https://pay.beifeng.example.com"),
    },
    "agencies": {"northwind": ("识途猎头", "shitu"), "blue": ("远望人才顾问", "yuanwang")},
    "recruiters": {
        "alex": ("周昕", "zhou.xin"),
        "sam": ("陈思远", "chen.siyuan"),
        "jordan": ("林雨桐", "lin.yutong"),
    },
    "recruiter_title": "资深猎头顾问",
    "phone": "+86 000 0000 {n:04d}",
    "detail_labels": ("工作", "手机"),
    "apps": {
        "contoso": ("高级后端工程师（Python）", ["python", "金融科技"]),
        "fabrikam": ("资深平台工程师", ["kubernetes"]),
        "tailspin": ("研发经理", ["管理"]),
        "wideworld": ("高级 Python 开发工程师", ["python", "远程"]),
        "adventure": ("后端开发工程师（Go）", ["go"]),
        "litware": ("高级软件工程师", ["python"]),
        "proseware": ("数据平台工程师", ["数据"]),
        "northwind": ("技术负责人", ["带团队"]),
        "coho": ("全栈工程师", ["typescript", "react"]),
        "coho_direct": ("高级全栈工程师", ["typescript"]),
        "alpine": ("SRE 工程师", ["sre"]),
    },
    "locations": {
        "contoso": "上海",
        "fabrikam": "杭州",
        "tailspin": "深圳",
        "wideworld": "远程",
        "adventure": "北京",
        "litware": "北京",
        "proseware": "杭州",
        "northwind": "上海",
        "coho": "上海",
        "coho_direct": "上海",
        "alpine": "北京",
    },
    "rounds": {
        "screen": "猎头初筛",
        "interviewing": "用人经理面",
        "final": "CTO 终面",
        "system_design": "系统设计面",
    },
    "intro_call": "和{name}初次沟通",
    "move_reasons": ("对方面试官出差了", "和另一场面试撞时间了"),
    "notes": [
        (
            "和周昕聊青梧支付",
            "## 职位\n\n- 支付平台，**Python + Kafka**\n- 混合办公，每周 2 天去上海办公室\n\n"
            "## 薪资\n\n| | |\n|---|---|\n| 月薪 | 40-50k |\n| 年终 | 3 个月，15 薪 |\n\n"
            "- [ ] 发一份更新后的简历\n- [x] 确认到岗时间\n",
        ),
        (
            "求职计划",
            "重点看 **金融科技** 和 **平台** 方向的职位。\n\n1. 每周投 5 份\n2. 7 天没回复就催问\n",
        ),
    ],
    "offer_permanent": dict(
        salary=540_000,
        bonus=135_000,
        equity="期权，分 4 年归属",
        equity_value=50_000,
        holiday_days=10,
        benefits="五险一金（公积金 12%），补充医疗，每年 5,000 元学习预算",
    ),
    "offer_contract": dict(day_rate=2_500),
    "offer_declined": dict(salary=420_000, holiday_days=5, notes="每周五天坐班，通勤单程一个半小时"),
    "offer_withdrawn": dict(salary=650_000),
    "catch_up": (
        "聊聊最近的行情",
        "合同岗的行情在回暖。有三个职位可以看看：**栈桥云**、**数川数据**，还有一家做支付的创业公司。",
    ),
    "role_contract": dict(title="平台工程师（合同制）", employment_type="contract", day_rate=2_800, currency="CNY"),
    "role_founding": dict(title="创始团队后端工程师", salary_min=500_000, salary_max=700_000, currency="CNY"),
    "role_passed": dict(title="数据工程师", decision_reason="主要是做 BI 报表，不是我想要的方向"),
    "role_sre": dict(title="外包 SRE", decision_reason="外包驻场，而且每周五天坐班"),
    "role_frontend": dict(title="高级前端工程师"),
    "earlier_catch_up": ("第一次沟通", "互相认识了一下，把简历发过去了。"),
    "new_year": ("年后的机会", "- 平台方向合同岗的日薪\n- 有没有完全远程的？"),
    "sam_call": "合同岗机会",
    "jordan_call": "初次沟通",
    "feedback_call": "终面反馈",
    "todos": (
        "对方私信我了：记得回复",
        "看看北风支付到底在做什么产品：我感兴趣吗？",
        "问一下平台团队都有谁",
        "更新个人作品集网站",
    ),
    "cv": ("后端简历", "v2", "v3（突出成果）", "开头先写成果"),
    "letter": ("简短求职信", "简洁版"),
    "portfolio": "作品集",
    "files": {
        "cv": ("简历 2026.pdf", "CV"),
        "jd": ("职位描述.pdf", "Job description"),
        "rates": ("合同岗日薪参考.pdf", "Rates"),
    },
    "links": (
        ("https://careers.qingwu.example.com/jobs/1234", "招聘信息"),
        ("https://pay.beifeng.example.com/careers", None),
        ("https://qingwu.example.com/engineering", "技术博客"),
        ("https://shitu.example.com/team/zhou-xin", "个人主页"),
    ),
}

# Spanish, as a software engineer job-hunting in Mexico would write it, in the glossary's neutral words
# (docs/i18n/es.md) so it reads well anywhere. Pay is in MXN a year, as the app stores it.
ES = {
    "currency": "MXN",
    "companies": {
        "contoso": ("Pagos Jacaranda", "https://jacaranda.example.com"),
        "fabrikam": ("Nube Cenzontle", "https://cenzontle.example.com"),
        "tailspin": ("Juegos Trompo", "https://trompo.example.com"),
        "wideworld": ("Importadora Altamar", "https://altamar.example.com"),
        "adventure": ("Sendero Alto", "https://senderoalto.example.com"),
        "litware": ("Tinta Software", "https://tinta.example.com"),
        "proseware": ("Datos Caudal", "https://caudal.example.com"),
        "northwind": ("Comercial Viento Norte", "https://vientonorte.example.com"),
        "coho": ("Huerto Limonar", "https://limonar.example.com"),
        "alpine": ("Refugio Nevado", "https://nevado.example.com"),
        "startup": ("Viento Norte Pagos", "https://pagos.vientonorte.example.com"),
    },
    "agencies": {"northwind": ("Talento Brújula", "brujula"), "blue": ("Horizonte Selección", "horizonte")},
    "recruiters": {
        "alex": ("Lucía Ferrer", "lucia.ferrer"),
        "sam": ("Mateo Rivas", "mateo.rivas"),
        "jordan": ("Renata Solís", "renata.solis"),
    },
    "recruiter_title": "Especialista sénior",
    "phone": "+52 00 0000 {n:04d}",
    "detail_labels": ("trabajo", "celular"),
    "apps": {
        "contoso": ("Backend sénior (Python)", ["python", "fintech"]),
        "fabrikam": ("Ingeniería de plataforma, nivel staff", ["kubernetes"]),
        "tailspin": ("Gerencia de ingeniería", ["liderazgo"]),
        "wideworld": ("Desarrollo Python sénior", ["python", "remoto"]),
        "adventure": ("Backend (Go)", ["go"]),
        "litware": ("Ingeniería de software sénior", ["python"]),
        "proseware": ("Ingeniería de plataforma de datos", ["datos"]),
        "northwind": ("Liderazgo técnico", ["liderazgo"]),
        "coho": ("Full-stack", ["typescript", "react"]),
        "coho_direct": ("Full-stack sénior", ["typescript"]),
        "alpine": ("Ingeniería de confiabilidad (SRE)", ["sre"]),
    },
    "locations": {
        "contoso": "Ciudad de México",
        "fabrikam": "Guadalajara",
        "tailspin": "Monterrey",
        "wideworld": "Remoto",
        "adventure": "Querétaro",
        "litware": "Ciudad de México",
        "proseware": "Guadalajara",
        "northwind": "Ciudad de México",
        "coho": "Puebla",
        "coho_direct": "Puebla",
        "alpine": "Monterrey",
    },
    "rounds": {
        "screen": "Filtro con la agencia",
        "interviewing": "Charla con la gerencia de ingeniería",
        "final": "Final con el CTO",
        "system_design": "Prueba de diseño de sistemas",
    },
    "intro_call": "Primera llamada con {name}",
    "move_reasons": ("Su gerente está de viaje", "Se cruzaba con otra entrevista"),
    "notes": [
        (
            "Llamada con Lucía sobre Pagos Jacaranda",
            "## Puesto\n\n- Plataforma de pagos, **Python + Kafka**\n- Híbrido, 2 días en Ciudad de México\n\n"
            "## Dinero\n\n| | |\n|---|---|\n| Salario mensual | $85,000 a $95,000 |\n| Aguinaldo | 30 días |\n\n"
            "- [ ] Enviar el CV actualizado\n- [x] Confirmar disponibilidad\n",
        ),
        (
            "Plan de búsqueda",
            "Enfocarme en puestos de **fintech** y de **plataforma**.\n\n"
            "1. Cinco postulaciones por semana\n2. Insistir a los 7 días\n",
        ),
    ],
    "offer_permanent": dict(
        salary=1_140_000,
        bonus=114_000,
        equity="Opciones sobre acciones, a 4 años",
        equity_value=60_000,
        holiday_days=20,
        benefits="Seguro de gastos médicos mayores, vales de despensa, $20,000 al año para cursos",
    ),
    "offer_contract": dict(day_rate=5_500),
    "offer_declined": dict(salary=960_000, holiday_days=12, notes="Cinco días a la semana en la oficina"),
    "offer_withdrawn": dict(salary=1_260_000),
    "catch_up": (
        "Cómo está el mercado",
        "El mercado de contratos se está moviendo. Tres puestos para ver: **Nube Cenzontle**, **Datos Caudal** "
        "y una startup de pagos.",
    ),
    "role_contract": dict(
        title="Ingeniería de plataforma (contrato)", employment_type="contract", day_rate=5_800, currency="MXN"
    ),
    "role_founding": dict(title="Backend, equipo fundador", salary_min=1_000_000, salary_max=1_300_000, currency="MXN"),
    "role_passed": dict(title="Ingeniería de datos", decision_reason="Casi todo es BI, no es lo que busco"),
    "role_sre": dict(title="SRE por contrato", decision_reason="Cinco días a la semana en la oficina del cliente"),
    "role_frontend": dict(title="Frontend sénior"),
    "earlier_catch_up": ("Primera charla", "Nos presentamos y le envié mi CV."),
    "new_year": ("Puestos para el año nuevo", "- Tarifas diarias para puestos de plataforma\n- ¿Algo 100% remoto?"),
    "sam_call": "Puestos por contrato",
    "jordan_call": "Primera llamada",
    "feedback_call": "Feedback de la final",
    "todos": (
        "Me escribieron por LinkedIn: responder",
        "Ver qué hace exactamente Viento Norte Pagos: ¿me gusta el producto?",
        "Preguntar quiénes están en el equipo de plataforma",
        "Actualizar mi portafolio",
    ),
    "cv": ("CV de backend", "v2", "v3 (logros primero)", "Empieza por los resultados"),
    "letter": ("Carta de presentación corta", "sencilla"),
    "portfolio": "Portafolio",
    "files": {
        "cv": ("CV 2026.pdf", "CV"),
        "jd": ("Descripción del puesto.pdf", "Job description"),
        "rates": ("Tarifas por contrato.pdf", "Rates"),
    },
    "links": (
        ("https://careers.jacaranda.example.com/jobs/1234", "Anuncio del puesto"),
        ("https://pagos.vientonorte.example.com/careers", None),
        ("https://jacaranda.example.com/engineering", "Blog de ingeniería"),
        ("https://brujula.example.com/team/lucia-ferrer", "Perfil"),
    ),
}

# Russian, as a software engineer job-hunting in Russia would write it (terms from the glossary,
# docs/i18n/ru.md). Pay is in RUB a year before tax, as the app stores it, though people there name it by the month.
RU = {
    "currency": "RUB",
    "companies": {
        "contoso": ("Снегирь Пэй", "https://snegir.example.com"),
        "fabrikam": ("Кулик Облако", "https://kulik.example.com"),
        "tailspin": ("Волчок Геймс", "https://volchok.example.com"),
        "wideworld": ("Дальний Причал", "https://prichal.example.com"),
        "adventure": ("Высокая Тропа", "https://tropa.example.com"),
        "litware": ("Чернила Софт", "https://chernila.example.com"),
        "proseware": ("Русло Дата", "https://ruslo.example.com"),
        "northwind": ("Сиверко Трейд", "https://siverko.example.com"),
        "coho": ("Сады Мирабели", "https://mirabel.example.com"),
        "alpine": ("Приют Снежный", "https://priyut.example.com"),
        "startup": ("Сиверко Пэй", "https://pay.siverko.example.com"),
    },
    "agencies": {"northwind": ("Маяк Кадры", "mayak"), "blue": ("Горизонт Подбор", "gorizont")},
    "recruiters": {
        "alex": ("Алина Вересова", "alina.veresova"),
        "sam": ("Тимур Лагунов", "timur.lagunov"),
        "jordan": ("Вера Ольхина", "vera.olkhina"),
    },
    "recruiter_title": "Старший консультант",
    "phone": "+7 000 000-00-{n:02d}",
    "detail_labels": ("работа", "мобильный"),
    "apps": {
        "contoso": ("Senior бэкенд-разработчик (Python)", ["python", "финтех"]),
        "fabrikam": ("Staff-инженер платформы", ["kubernetes"]),
        "tailspin": ("Руководитель разработки", ["управление"]),
        "wideworld": ("Senior Python-разработчик", ["python", "удалёнка"]),
        "adventure": ("Бэкенд-разработчик (Go)", ["go"]),
        "litware": ("Старший разработчик", ["python"]),
        "proseware": ("Инженер платформы данных", ["данные"]),
        "northwind": ("Team Lead (бэкенд)", ["лидерство"]),
        "coho": ("Fullstack-разработчик", ["typescript", "react"]),
        "coho_direct": ("Senior Fullstack-разработчик", ["typescript"]),
        "alpine": ("SRE-инженер", ["sre"]),
    },
    "locations": {
        "contoso": "Москва",
        "fabrikam": "Санкт-Петербург",
        "tailspin": "Казань",
        "wideworld": "Удалённо",
        "adventure": "Екатеринбург",
        "litware": "Москва",
        "proseware": "Новосибирск",
        "northwind": "Москва",
        "coho": "Нижний Новгород",
        "coho_direct": "Нижний Новгород",
        "alpine": "Санкт-Петербург",
    },
    "rounds": {
        "screen": "Скрининг с рекрутером",
        "interviewing": "Разговор с руководителем разработки",
        "final": "Финал с CTO",
        "system_design": "Системный дизайн",
    },
    "intro_call": "Первый созвон: {name}",
    "move_reasons": ("Их руководитель в отъезде", "Накладка с другим собеседованием"),
    "notes": [
        (
            "Созвон с Алиной: Снегирь Пэй",
            "## Вакансия\n\n- Платёжная платформа, **Python + Kafka**\n- Гибрид, 2 дня в неделю в офисе в Москве\n\n"
            "## Деньги\n\n| | |\n|---|---|\n| Вилка в месяц | 380 000–430 000 ₽ до налогов |\n"
            "| Премия | Раз в год, до 10% |\n\n"
            "- [ ] Отправить свежее резюме\n- [x] Сказать, когда могу выйти\n",
        ),
        (
            "План поиска",
            "В приоритете **финтех** и **платформенные** команды.\n\n"
            "1. Пять откликов в неделю\n2. Молчат 7 дней: напомнить о себе\n",
        ),
    ],
    "offer_permanent": dict(
        salary=4_800_000,
        bonus=480_000,
        equity="Опционы, вестинг 4 года",
        equity_value=250_000,
        holiday_days=28,
        benefits="ДМС со стоматологией, 60 000 ₽ в год на обучение",
    ),
    "offer_contract": dict(day_rate=25_000),
    "offer_declined": dict(salary=4_200_000, holiday_days=28, notes="Пять дней в неделю в офисе"),
    "offer_withdrawn": dict(salary=5_400_000),
    "catch_up": (
        "Что на рынке",
        "Рынок контрактов оживает. Стоит посмотреть три вакансии: **Кулик Облако**, **Русло Дата** и финтех-стартап.",
    ),
    "role_contract": dict(
        title="Платформенный инженер (контракт)", employment_type="contract", day_rate=27_000, currency="RUB"
    ),
    "role_founding": dict(
        title="Первый бэкенд-разработчик", salary_min=4_500_000, salary_max=5_700_000, currency="RUB"
    ),
    "role_passed": dict(title="Дата-инженер", decision_reason="В основном BI, а я ищу другое"),
    "role_sre": dict(title="SRE на контракт", decision_reason="Пять дней в неделю в офисе заказчика"),
    "role_frontend": dict(title="Senior фронтенд-разработчик"),
    "earlier_catch_up": ("Знакомство", "Познакомились, резюме уже у Алины."),
    "new_year": (
        "Вакансии на новый год",
        "- Дневные ставки для платформенных инженеров\n- Есть что-то полностью на удалёнке?",
    ),
    "sam_call": "Вакансии на контракт",
    "jordan_call": "Знакомство",
    "feedback_call": "Обратная связь по финалу",
    "todos": (
        "Алина написала в Telegram: ответить",
        "Разобраться, что делает Сиверко Пэй: нравится ли мне продукт?",
        "Узнать, кто в платформенной команде",
        "Обновить сайт с портфолио",
    ),
    "cv": ("Резюме (бэкенд)", "v2", "v3 (сначала результаты)", "Достижения в цифрах на первом месте"),
    "letter": ("Короткое сопроводительное письмо", "базовая"),
    "portfolio": "Портфолио",
    "files": {
        "cv": ("Резюме 2026.pdf", "CV"),
        "jd": ("Описание вакансии.pdf", "Job description"),
        "rates": ("Ставки по контрактам.pdf", "Rates"),
    },
    "links": (
        ("https://careers.snegir.example.com/jobs/1234", "Объявление о вакансии"),
        ("https://pay.siverko.example.com/careers", None),
        ("https://snegir.example.com/engineering", "Блог разработчиков"),
        ("https://mayak.example.com/team/alina-veresova", "Профиль"),
    ),
}

CONTENT = {"en": EN, "es": ES, "ru": RU, "zh-CN": ZH_CN}
