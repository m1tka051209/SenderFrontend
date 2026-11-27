import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, Check,
  ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Clock3, Command,
  FileText, Filter, LayoutDashboard, Link2, Menu, MessageCircle,
  MoreHorizontal, Plus, Search, Send, Settings2, Sparkles, X,
} from "lucide-react";

type Channel = "telegram" | "vk" | "dzen";
type Post = { id: number; title: string; excerpt: string; channel: Channel; date: string; time: string; status: "Запланирован" | "Черновик" | "Опубликован"; initials: string; color: string };

const initialPosts: Post[] = [
  { id: 1, title: "Как мы работаем над продуктом", excerpt: "Небольшой рассказ о процессе, команде и решениях, которые делают продукт лучше.", channel: "telegram", date: "Сегодня", time: "14:30", status: "Запланирован", initials: "S", color: "violet" },
  { id: 2, title: "5 идей для продуктивной недели", excerpt: "Собрали несколько простых приёмов, которые помогают не терять фокус.", channel: "vk", date: "Сегодня", time: "17:00", status: "Запланирован", initials: "S", color: "blue" },
  { id: 3, title: "Подборка полезных инструментов", excerpt: "Инструменты, которые экономят время и помогают держать всё под контролем.", channel: "dzen", date: "Завтра", time: "10:00", status: "Черновик", initials: "S", color: "orange" },
  { id: 4, title: "Итоги месяца", excerpt: "Главные обновления и планы на следующий месяц.", channel: "telegram", date: "Завтра", time: "12:15", status: "Запланирован", initials: "S", color: "violet" },
];

const channelNames: Record<Channel, string> = { telegram: "Telegram", vk: "ВКонтакте", dzen: "Дзен" };

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [activeNav, setActiveNav] = useState("Обзор");
  const [filter, setFilter] = useState("Все");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftText, setDraftText] = useState("");
  const [draftChannel, setDraftChannel] = useState<Channel>("telegram");
  const [notice, setNotice] = useState("");

  const visiblePosts = useMemo(() => posts.filter((post) => {
    const matchesFilter = filter === "Все" || post.status === filter;
    const matchesQuery = (post.title + " " + post.excerpt).toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  }), [posts, filter, query]);

  function createDraft() {
    if (!draftTitle.trim() || !draftText.trim()) return;
    setPosts((current) => [{ id: Date.now(), title: draftTitle.trim(), excerpt: draftText.trim(), channel: draftChannel, date: "Без даты", time: "—", status: "Черновик", initials: "S", color: draftChannel === "vk" ? "blue" : draftChannel === "dzen" ? "orange" : "violet" }, ...current]);
    setDraftTitle("");
    setDraftText("");
    setModalOpen(false);
    setFilter("Все");
    setNotice("Черновик добавлен в список");
    window.setTimeout(() => setNotice(""), 2800);
  }

  const navItems = [
    { label: "Обзор", icon: LayoutDashboard },
    { label: "Публикации", icon: FileText, count: String(posts.length) },
    { label: "Календарь", icon: CalendarDays },
    { label: "Аналитика", icon: Activity },
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand-row">
          <div className="brand-mark"><Send size={17} strokeWidth={2.5} /></div>
          <span className="brand-name">sender<span>.</span></span>
          <button className="icon-button mobile-close" onClick={() => setMobileMenu(false)} aria-label="Закрыть меню"><X size={18}/></button>
        </div>
        <div className="workspace-switch">
          <div className="workspace-avatar">S</div>
          <div className="workspace-copy"><strong>Мой проект</strong><span>Личный аккаунт</span></div>
          <ChevronDown size={15} className="muted-icon"/>
        </div>
        <div className="nav-caption">РАБОЧЕЕ ПРОСТРАНСТВО</div>
        <nav className="main-nav">
          {navItems.map(({ label, icon: Icon, count }) => (
            <button key={label} className={`nav-item ${activeNav === label ? "active" : ""}`} onClick={() => { setActiveNav(label); setMobileMenu(false); }}>
              <Icon size={17}/><span>{label}</span>{count && <small>{count}</small>}
            </button>
          ))}
        </nav>
        <div className="nav-caption channels-caption">КАНАЛЫ</div>
        <div className="channel-list">
          <div className="channel-entry"><span className="channel-dot telegram-dot">✈</span><span>Telegram</span><span className="connected"><i/>Подключён</span></div>
          <div className="channel-entry"><span className="channel-dot vk-dot">ᴠκ</span><span>ВКонтакте</span><span className="connected"><i/>Подключён</span></div>
          <div className="channel-entry"><span className="channel-dot dzen-dot">Д</span><span>Дзен</span><span className="disconnected">Не подключён</span></div>
        </div>
        <div className="sidebar-bottom">
          <div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={16}/></div><strong>Всё под контролем</strong><p>Планируйте контент в одном месте.</p><button onClick={() => setNotice("Раздел настроек подключений появится позже")}>Настроить каналы <ArrowUpRight size={13}/></button></div>
          <button className="nav-item bottom-nav" onClick={() => setActiveNav("Настройки")}><Settings2 size={17}/>Настройки</button>
          <button className="nav-item bottom-nav" onClick={() => setNotice("Центр помощи скоро появится")}><CircleHelp size={17}/>Помощь</button>
          <div className="profile-row"><div className="profile-avatar">M</div><div className="profile-copy"><strong>Мой аккаунт</strong><span>Бесплатный план</span></div><MoreHorizontal size={18} className="muted-icon"/></div>
        </div>
      </aside>

      {mobileMenu && <button className="mobile-backdrop" onClick={() => setMobileMenu(false)} aria-label="Закрыть меню"/>}
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-button mobile-menu-button" onClick={() => setMobileMenu(true)} aria-label="Открыть меню"><Menu size={19}/></button><div className="breadcrumbs">Рабочее пространство <ChevronRight size={14}/> <strong>{activeNav}</strong></div></div>
          <div className="topbar-actions"><div className="status-pill"><span/>Все системы работают</div><button className="icon-button notification-button" aria-label="Уведомления"><Bell size={18}/><i/></button><div className="top-avatar">M</div></div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div><div className="eyebrow"><span className="eyebrow-line"/>ПОНЕДЕЛЬНИК, 28 НОЯБРЯ</div><h1>Добрый день <span className="wave">✳</span></h1><p className="page-subtitle">Вот что происходит с вашим контентом сегодня.</p></div>
            <button className="primary-button" onClick={() => setModalOpen(true)}><Plus size={17}/>Создать публикацию</button>
          </section>

          <section className="stats-grid">
            <article className="stat-card"><div className="stat-top"><span>Всего публикаций</span><span className="stat-icon purple"><FileText size={17}/></span></div><div className="stat-value">{posts.length}<span className="stat-change"><ArrowUpRight size={13}/>12%</span></div><div className="stat-foot">За всё время</div><div className="sparkline purple-line"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
            <article className="stat-card"><div className="stat-top"><span>Запланировано</span><span className="stat-icon blue"><Clock3 size={17}/></span></div><div className="stat-value">{posts.filter(p => p.status === "Запланирован").length}<span className="stat-neutral">на очереди</span></div><div className="stat-foot">Ожидают публикации</div><div className="sparkline blue-line"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
            <article className="stat-card"><div className="stat-top"><span>Опубликовано</span><span className="stat-icon green"><Check size={17}/></span></div><div className="stat-value">{posts.filter(p => p.status === "Опубликован").length}<span className="stat-change positive"><ArrowUpRight size={13}/>8%</span></div><div className="stat-foot">За последние 30 дней</div><div className="sparkline green-line"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
            <article className="stat-card"><div className="stat-top"><span>Черновики</span><span className="stat-icon orange"><FileText size={17}/></span></div><div className="stat-value">{posts.filter(p => p.status === "Черновик").length}<span className="stat-neutral">не готовы</span></div><div className="stat-foot">Можно доработать</div><div className="sparkline orange-line"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
          </section>

          <section className="content-grid">
            <div className="panel posts-panel">
              <div className="panel-heading"><div><h2>Последние публикации</h2><p>Следите за контентом в одном месте</p></div><button className="text-button" onClick={() => setActiveNav("Публикации")}>Все публикации <ArrowUpRight size={14}/></button></div>
              <div className="toolbar"><div className="filter-tabs">{["Все", "Запланирован", "Черновик"].map(item => <button key={item} className={filter === item ? "selected" : ""} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="search-wrap"><Search size={15}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Поиск"/><button aria-label="Фильтры" onClick={() => setNotice("Дополнительные фильтры скоро появятся")}><Filter size={14}/></button></div></div>
              <div className="post-list">
                {visiblePosts.length ? visiblePosts.map(post => <article className="post-row" key={post.id}><div className={`post-channel-icon ${post.color}`}>{post.channel === "telegram" ? "✈" : post.channel === "vk" ? "ᴠκ" : "Д"}</div><div className="post-main"><div className="post-title-line"><strong>{post.title}</strong><span className={`post-status ${post.status === "Черновик" ? "draft" : post.status === "Опубликован" ? "published" : "scheduled"}`}><i/>{post.status}</span></div><p>{post.excerpt}</p><div className="post-meta"><span>{channelNames[post.channel]}</span><b>·</b><span>{post.date}</span><b>·</b><span>{post.time}</span></div></div><button className="icon-button row-more" aria-label="Действия с публикацией" onClick={() => setNotice("Действия с публикациями подключим вместе с API")}><MoreHorizontal size={18}/></button></article>) : <div className="empty-state"><Search size={22}/><strong>Ничего не найдено</strong><span>Измените запрос или фильтр.</span></div>}
              </div>
              <div className="panel-footer"><span>Показано {visiblePosts.length} из {posts.length}</span><button onClick={() => {setFilter("Все");setQuery("");}}>Сбросить фильтры</button></div>
            </div>

            <div className="right-column">
              <section className="panel calendar-panel"><div className="panel-heading compact"><div><h2>Ближайшие планы</h2><p>28 ноября — 4 декабря</p></div><button className="icon-button" aria-label="Открыть календарь"><CalendarDays size={17}/></button></div><div className="mini-calendar"><div className="calendar-week">{["ПН","ВТ","СР","ЧТ","ПТ","СБ","ВС"].map((day,i)=><span key={day} className={i===0?"today-label":""}>{day}</span>)}</div><div className="calendar-days">{[28,29,30,1,2,3,4].map((day,i)=><button key={i} className={i===0?"today":i===1?"has-event":""}>{day}{(i===0||i===1)&&<i/>}</button>)}</div></div><div className="calendar-note"><span className="calendar-note-dot"/><span>Сегодня</span><strong>2 публикации запланировано</strong></div></section>
              <section className="connect-card"><div className="connect-top"><div className="connect-symbol"><Link2 size={18}/></div><span className="connect-label">ЕЩЁ ОДИН ШАГ</span></div><h3>Подключите свои каналы</h3><p>Объедините площадки, чтобы управлять контентом из одного окна.</p><button onClick={() => setNotice("Подключение аккаунтов появится после настройки OAuth")}>Подключить канал <ArrowUpRight size={14}/></button><div className="connect-decoration"><div/><div/><div/></div></section>
              <section className="tip-card"><div className="tip-icon"><Sparkles size={15}/></div><div><strong>Небольшой совет</strong><p>Планируйте публикации заранее, чтобы сохранять регулярность и не терять идеи.</p></div></section>
            </div>
          </section>
          <footer className="page-footer"><span>© 2026 Sender</span><span>Создано для порядка в контенте <span className="footer-heart">✳</span></span><span>Версия 0.1.0</span></footer>
        </div>
      </main>

      {notice && <div className="toast"><Check size={16}/>{notice}<button onClick={() => setNotice("")} aria-label="Закрыть"><X size={14}/></button></div>}

      {modalOpen && <div className="modal-backdrop" onMouseDown={e => { if(e.target === e.currentTarget) setModalOpen(false); }}><section className="composer-modal"><div className="modal-heading"><div><span className="modal-kicker">НОВАЯ ПУБЛИКАЦИЯ</span><h2>Создать публикацию</h2></div><button className="icon-button" onClick={() => setModalOpen(false)} aria-label="Закрыть"><X size={19}/></button></div><label className="field-label">Название</label><input className="modal-input" value={draftTitle} onChange={e => setDraftTitle(e.target.value)} placeholder="Например, новости недели"/><label className="field-label">Текст публикации</label><textarea className="modal-textarea" value={draftText} onChange={e => setDraftText(e.target.value)} placeholder="Напишите, о чём хотите рассказать..." rows={5}/><label className="field-label">Канал</label><div className="channel-select">{(["telegram","vk","dzen"] as Channel[]).map(channel => <button key={channel} className={draftChannel===channel?"chosen":""} onClick={() => setDraftChannel(channel)}><span className={`channel-dot ${channel}-dot`}>{channel==="telegram"?"✈":channel==="vk"?"ᴠκ":"Д"}</span>{channelNames[channel]}{draftChannel===channel&&<Check size={14}/>}</button>)}</div><div className="modal-footer"><span>Сохранится как черновик</span><button className="primary-button" disabled={!draftTitle.trim()||!draftText.trim()} onClick={createDraft}><Plus size={16}/>Сохранить черновик</button></div></section></div>}
    </div>
  );
}

export default App;
