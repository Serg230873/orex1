import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, ArrowRight, Check, ChevronDown, MessageCircle, Send, Star, 
  LayoutDashboard, ImageIcon, FileText, ShieldAlert, LifeBuoy, Settings, 
  Calculator, LogOut, Plus, Edit2, Trash2, CheckCircle2, AlertCircle,
  Hand, TreePine, Paintbrush2, ShieldCheck, Leaf, Instagram, Youtube, Hash
} from 'lucide-react';

// --- НАЧАЛЬНЫЕ ДАННЫЕ (ГЛОБАЛЬНОЕ СОСТОЯНИЕ) ---
const initialWoods = [
  { id: 1, name: 'Дуб', multiplier: 1.0, color: '#A47551' },
  { id: 2, name: 'Орех', multiplier: 1.5, color: '#5c4033' },
  { id: 3, name: 'Бук', multiplier: 0.9, color: '#D2B48C' },
];

const initialSizes = [
  { id: 1, name: 'S', label: '20x30', multiplier: 1.0 },
  { id: 2, name: 'M', label: '25x35', multiplier: 1.3 },
  { id: 3, name: 'L', label: '30x40', multiplier: 1.7 },
];

const initialThicknesses = [
  { id: 1, name: '2 см', multiplier: 1.0 },
  { id: 2, name: '3 см', multiplier: 1.2 },
  { id: 3, name: '4 см', multiplier: 1.5 },
];

const initialGallery = [
  { id: 1, url: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600', title: 'Торцевая доска "Шеф"', desc: 'Американский орех, клен. Идеальна для профессиональных ножей.', price: 7500 },
  { id: 2, url: 'https://images.unsplash.com/photo-1584043753556-9ce28a0cc30c?w=600', title: 'Магнитная подставка', desc: 'Массив дуба, неодимовые магниты. Вмещает до 8 ножей.', price: 12000 },
  { id: 3, url: 'https://images.unsplash.com/photo-1596433800254-8e11894d3a24?w=600', title: 'Доска "Рустик"', desc: 'Спил карагача с живым краем. Покрытие маслом Borma.', price: 4200 },
  { id: 4, url: 'https://images.unsplash.com/photo-1620063223049-366a7b293dcb?w=600', title: 'Разделочная доска "Классика"', desc: 'Массив бука. Универсальная доска на каждый день.', price: 3500 },
  { id: 5, url: 'https://images.unsplash.com/photo-1502014822147-1aedaf3f47ce?w=600', title: 'Поднос для завтрака', desc: 'Ясень, ручная работа. Удобные интегрированные ручки.', price: 5600 },
  { id: 6, url: 'https://images.unsplash.com/photo-1611078449453-9dc5e5108602?w=600', title: 'Менажница "Лес"', desc: 'Дуб, 4 секции для закусок и орехов.', price: 4800 },
];

// Хук для плавной анимации появления элементов
const FadeIn = ({ children, delay = 0, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(domRef.current);
        }
      });
    }, { threshold: 0.1 });
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={domRef} 
      className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`} 
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// Хук для анимации цифр цены
const useAnimatedPrice = (price) => {
  const [displayPrice, setDisplayPrice] = useState(price);
  
  useEffect(() => {
    let startTimestamp = null;
    const duration = 300;
    const startValue = displayPrice;
    
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setDisplayPrice(Math.floor(progress * (price - startValue) + startValue));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [price]);
  
  return displayPrice.toLocaleString('ru-RU');
};

// ==========================================
// ОСНОВНОЙ КОМПОНЕНТ САЙТА (LANDING PAGE)
// ==========================================
const LandingPage = ({ woods, sizes, thicknesses, basePrice, gallery }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCatalogModalOpen, setIsCatalogModalOpen] = useState(false);
  
  // Состояния конструктора
  const [selWood, setSelWood] = useState(woods[0]?.id || 1);
  const [selSize, setSelSize] = useState(sizes[1]?.id || 2);
  const [selThick, setSelThick] = useState(thicknesses[0]?.id || 1);
  const [engraving, setEngraving] = useState(false);

  // Расчет цены
  const currentWood = woods.find(w => w.id === selWood) || woods[0];
  const currentSize = sizes.find(s => s.id === selSize) || sizes[0];
  const currentThick = thicknesses.find(t => t.id === selThick) || thicknesses[0];
  
  const rawPrice = currentWood && currentSize && currentThick 
    ? Math.round(basePrice * currentWood.multiplier * currentSize.multiplier * currentThick.multiplier + (engraving ? 1000 : 0))
    : basePrice;
    
  const animatedPrice = useAnimatedPrice(rawPrice);

  const toggleCatalog = (e) => {
    e?.preventDefault();
    setIsCatalogModalOpen(!isCatalogModalOpen);
    document.body.style.overflow = isCatalogModalOpen ? '' : 'hidden';
  };

  const closeCatalogAndScroll = () => {
    setIsCatalogModalOpen(false);
    document.body.style.overflow = '';
    const contactsSection = document.getElementById('contacts');
    if(contactsSection) contactsSection.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F5F0E6] text-[#2C1E16] font-sans antialiased overflow-x-hidden selection:bg-[#A47551] selection:text-white">
      
      {/* Навигация */}
      <nav className="fixed w-full z-50 transition-all duration-300 bg-[#F5F0E6]/90 backdrop-blur-md border-b border-[#E6D5C3]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
                <div className="flex-shrink-0 flex items-center">
                    <a href="#" className="font-serif text-xl md:text-2xl font-bold tracking-wide uppercase">А. Кирьянов</a>
                </div>
                
                <div className="hidden md:flex space-x-8 items-center">
                    <a href="#catalog" className="text-sm font-medium hover:text-[#A47551] transition-colors">Каталог</a>
                    <a href="#constructor" className="text-sm font-medium hover:text-[#A47551] transition-colors">На заказ</a>
                    <a href="#about" className="text-sm font-medium hover:text-[#A47551] transition-colors">О мастере</a>
                    <a href="#reviews" className="text-sm font-medium hover:text-[#A47551] transition-colors">Отзывы</a>
                    <a href="tel:+79991234567" className="font-semibold text-lg hover:text-[#A47551] transition-colors">+7 (999) 123-45-67</a>
                    <a href="#contacts" className="bg-[#2C1E16] text-white px-6 py-2.5 rounded-full hover:bg-[#4A3525] transition-colors text-sm uppercase tracking-wider">Связаться</a>
                </div>

                <div className="md:hidden flex items-center">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="hover:text-[#A47551] p-2">
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
        </div>

        {/* Мобильное меню */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#F5F0E6] border-t border-[#E6D5C3] absolute w-full shadow-lg rounded-b-3xl pb-6">
              <div className="px-4 pt-2 pb-6 space-y-1 text-center flex flex-col">
                  <a href="#catalog" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-base font-medium hover:bg-[#E6D5C3] transition-colors border-b border-[#E6D5C3]/50">Каталог</a>
                  <a href="#constructor" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-base font-medium hover:bg-[#E6D5C3] transition-colors border-b border-[#E6D5C3]/50">На заказ</a>
                  <a href="#about" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-base font-medium hover:bg-[#E6D5C3] transition-colors border-b border-[#E6D5C3]/50">О мастере</a>
                  <a href="#reviews" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-base font-medium hover:bg-[#E6D5C3] transition-colors border-b border-[#E6D5C3]/50">Отзывы</a>
                  <a href="tel:+79991234567" className="block px-3 py-4 text-lg font-bold text-[#A47551]">8 (999) 123-45-67</a>
                  <a href="#contacts" onClick={() => setIsMenuOpen(false)} className="inline-block mt-4 bg-[#2C1E16] text-white px-6 py-3 uppercase tracking-wider text-sm w-full rounded-full">Оставить заявку</a>
              </div>
          </div>
        )}
      </nav>

      {/* Главный экран */}
      <header className="relative h-screen min-h-[600px] flex items-center justify-center pt-20">
          <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-[#2C1E16]">
              <img src="https://images.unsplash.com/photo-1540304453527-62f0ceca26ab?auto=format&fit=crop&w=2000&q=80" alt="Процесс работы с деревом" className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay scale-105 animate-[pulse_20s_ease-in-out_infinite] origin-center" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#2C1E16]/60 via-[#2C1E16]/40 to-[#F5F0E6]"></div>
          </div>

          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
              <FadeIn><span className="text-[#E6D5C3] text-sm md:text-base tracking-[0.2em] uppercase mb-4 block">Столярная мастерская</span></FadeIn>
              <FadeIn delay={100}>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 leading-tight">
                    Премиальные изделия <br/><span className="italic text-[#E6D5C3]">из ценных пород дерева</span>
                </h1>
              </FadeIn>
              <FadeIn delay={200}>
                <p className="text-lg md:text-xl text-[#F5F0E6] mb-10 font-light max-w-2xl">
                    Ручная работа. Индивидуальные заказы. Доставка по всей стране. Каждое изделие уникально, как отпечаток пальца.
                </p>
              </FadeIn>
              
              <FadeIn delay={300} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                  <button onClick={toggleCatalog} className="w-full sm:w-auto bg-[#A47551] text-white px-10 py-4 text-sm md:text-base uppercase tracking-wider hover:bg-[#4A3525] transition-colors text-center shadow-lg rounded-full">Смотреть каталог</button>
                  <a href="#constructor" className="w-full sm:w-auto border border-[#E6D5C3] text-white px-10 py-4 text-sm md:text-base uppercase tracking-wider hover:bg-white hover:text-[#2C1E16] transition-colors text-center backdrop-blur-sm rounded-full">Рассчитать стоимость</a>
              </FadeIn>
          </div>
      </header>

      {/* Преимущества */}
      <section className="py-16 md:py-24 bg-[#F5F0E6] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4 text-center divide-x-0 md:divide-x divide-[#E6D5C3]">
                {[
                  { icon: Hand, t: 'Ручная работа', d: 'Внимание к деталям' },
                  { icon: TreePine, t: 'Ценные породы', d: 'Отборный массив' },
                  { icon: Paintbrush2, t: 'На заказ', d: 'Любые ваши идеи' },
                  { icon: ShieldCheck, t: 'Долговечность', d: 'Служат десятилетиями' },
                  { icon: Leaf, t: 'Экологичность', d: 'Натуральные масла' }
                ].map((f, i) => (
                  <FadeIn key={i} delay={i * 100} className="px-2 col-span-1">
                      <f.icon size={32} className="mx-auto text-[#A47551] mb-4" />
                      <h3 className="font-serif text-lg font-semibold mb-2">{f.t}</h3>
                      <p className="text-sm text-[#4A3525]/70">{f.d}</p>
                  </FadeIn>
                ))}
            </div>
        </div>
      </section>

      {/* Каталог превью (Показываем только первые 3 изделия) */}
      <section id="catalog" className="py-20 md:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <FadeIn className="text-center mb-16">
                  <span className="text-[#A47551] text-sm tracking-[0.2em] uppercase mb-2 block">Коллекция</span>
                  <h2 className="text-3xl md:text-5xl font-serif text-[#2C1E16]">Популярные изделия</h2>
              </FadeIn>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {gallery.slice(0, 3).map((item, i) => (
                    <FadeIn key={item.id} delay={i * 100} className="group cursor-pointer" onClick={toggleCatalog}>
                        <div className="relative overflow-hidden mb-6 bg-[#F5F0E6] aspect-[4/5] rounded-3xl">
                            <img src={item.url} alt={item.title} className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
                            {i === 0 && <div className="absolute top-4 left-4 bg-[#A47551] text-white text-xs px-4 py-1.5 uppercase tracking-wider rounded-full">Хит продаж</div>}
                            {i === 2 && <div className="absolute top-4 left-4 bg-[#2C1E16] text-white text-xs px-4 py-1.5 uppercase tracking-wider rounded-full">Новинка</div>}
                            <div className="absolute inset-0 bg-[#2C1E16]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6">
                                <button className="bg-white text-[#2C1E16] px-8 py-3.5 uppercase text-xs tracking-wider hover:bg-[#F5F0E6] rounded-full w-full font-bold">Быстрый заказ</button>
                            </div>
                        </div>
                        <div className="px-2">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-serif text-xl text-[#2C1E16]">{item.title}</h3>
                                <span className="font-semibold text-lg whitespace-nowrap ml-2">{(Number(item.price) || 0).toLocaleString('ru-RU')} ₽</span>
                            </div>
                            <p className="text-sm text-[#4A3525]/70 mb-4 line-clamp-2">{item.desc}</p>
                            <span className="text-[#A47551] text-sm uppercase tracking-wider font-bold hover:text-[#2C1E16] transition-colors flex items-center">
                              Заказать <ArrowRight size={14} className="ml-2" />
                            </span>
                        </div>
                    </FadeIn>
                  ))}
              </div>
              
              <FadeIn className="text-center mt-16">
                  <button onClick={toggleCatalog} className="inline-block border-2 border-[#2C1E16] text-[#2C1E16] px-10 py-3.5 text-sm uppercase tracking-wider hover:bg-[#2C1E16] hover:text-white transition-colors rounded-full font-bold cursor-pointer">
                    Смотреть весь каталог
                  </button>
              </FadeIn>
          </div>
      </section>

      {/* Конструктор заказа */}
      <section id="constructor" className="py-20 md:py-32 bg-[#F5F0E6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <FadeIn className="relative order-2 lg:order-1">
                      <img src="https://images.unsplash.com/photo-1620063223049-366a7b293dcb?w=800&q=80" alt="Конструктор" className="relative z-10 w-full h-auto object-cover rounded-3xl shadow-premium" />
                      
                      <div className="absolute bottom-8 -right-4 md:-right-8 bg-white p-8 shadow-premium z-20 w-64 border border-[#F5F0E6] rounded-3xl">
                          <span className="text-xs text-[#A47551] uppercase tracking-wider block mb-1 font-bold">Ориентировочно</span>
                          <div className="text-3xl font-serif text-[#2C1E16] mb-6"><span>{animatedPrice}</span> ₽</div>
                          <a href="#contacts" className="block text-center w-full bg-[#2C1E16] text-white py-4 text-sm uppercase tracking-wider hover:bg-[#4A3525] transition rounded-full shadow-lg font-bold">Заказать</a>
                      </div>
                  </FadeIn>

                  <FadeIn className="order-1 lg:order-2">
                      <span className="text-[#A47551] text-sm tracking-[0.2em] uppercase mb-2 block">Индивидуальный заказ</span>
                      <h2 className="text-3xl md:text-4xl font-serif text-[#2C1E16] mb-8">Создайте идеальную доску</h2>
                      
                      <div className="space-y-10">
                          {/* Дерево */}
                          <div>
                              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#2C1E16] mb-5">Порода дерева</label>
                              <div className="grid grid-cols-3 gap-4">
                                  {woods.map(wood => (
                                    <label key={wood.id} className="cursor-pointer group">
                                        <input type="radio" name="wood_type" value={wood.id} checked={selWood === wood.id} onChange={() => setSelWood(wood.id)} className="peer sr-only" />
                                        <div className="text-center p-4 border-2 border-[#E6D5C3] rounded-2xl peer-checked:border-[#2C1E16] peer-checked:bg-white hover:border-[#A47551] transition-all duration-300">
                                            <div className="w-10 h-10 mx-auto mb-3 rounded-full shadow-inner border border-black/5" style={{ backgroundColor: wood.color || '#A47551' }}></div>
                                            <span className="text-[10px] font-bold uppercase tracking-tight">{wood.name}</span>
                                        </div>
                                    </label>
                                  ))}
                              </div>
                          </div>

                          {/* Размер */}
                          <div>
                              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#2C1E16] mb-5">Размер изделия</label>
                              <div className="flex bg-[#E6D5C3]/50 p-1.5 rounded-full border border-[#E6D5C3]">
                                  {sizes.map(size => (
                                    <label key={size.id} className="flex-1 cursor-pointer">
                                        <input type="radio" name="size" value={size.id} checked={selSize === size.id} onChange={() => setSelSize(size.id)} className="peer sr-only" />
                                        <div className="text-center py-2.5 text-xs font-semibold uppercase tracking-wider peer-checked:bg-[#2C1E16] peer-checked:text-white rounded-full transition-all duration-300">
                                          {size.name}
                                        </div>
                                    </label>
                                  ))}
                              </div>
                          </div>

                          {/* Толщина */}
                          <div>
                              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#2C1E16] mb-5">Толщина доски</label>
                              <div className="flex bg-[#E6D5C3]/50 p-1.5 rounded-full border border-[#E6D5C3]">
                                  {thicknesses.map(thick => (
                                    <label key={thick.id} className="flex-1 cursor-pointer">
                                        <input type="radio" name="thickness" value={thick.id} checked={selThick === thick.id} onChange={() => setSelThick(thick.id)} className="peer sr-only" />
                                        <div className="text-center py-2.5 text-xs font-semibold uppercase tracking-wider peer-checked:bg-[#2C1E16] peer-checked:text-white rounded-full transition-all duration-300">
                                          {thick.name}
                                        </div>
                                    </label>
                                  ))}
                              </div>
                          </div>

                          {/* Гравировка */}
                          <div>
                              <label className="flex items-center cursor-pointer group">
                                  <div className="relative">
                                      <input type="checkbox" checked={engraving} onChange={(e) => setEngraving(e.target.checked)} className="sr-only peer" />
                                      <div className="w-6 h-6 border-2 border-[#E6D5C3] rounded-lg peer-checked:bg-[#2C1E16] peer-checked:border-[#2C1E16] transition flex items-center justify-center">
                                          <Check size={14} className="text-white opacity-0 peer-checked:opacity-100" />
                                      </div>
                                  </div>
                                  <span className="ml-4 text-xs font-bold text-[#2C1E16] uppercase tracking-widest group-hover:text-[#A47551] transition">Добавить гравировку (+1000 ₽)</span>
                              </label>
                          </div>
                      </div>
                  </FadeIn>
              </div>
          </div>
      </section>

      {/* О Мастере */}
      <section id="about" className="py-20 md:py-32 bg-[#2C1E16] text-white overflow-hidden mx-4 md:mx-8 lg:mx-auto max-w-7xl my-10 rounded-[3rem] shadow-premium">
          <div className="px-4 sm:px-6 lg:px-12 py-4">
              <div className="flex flex-col lg:flex-row items-center gap-16">
                  <FadeIn className="w-full lg:w-1/2 relative">
                      <div className="aspect-[3/4] overflow-hidden rounded-3xl">
                          <img src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&q=80" alt="Александр Кирьянов - столяр" className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition duration-700" />
                      </div>
                      <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-[#A47551] p-6 flex-col justify-center text-center hidden md:flex rounded-full border-8 border-[#F5F0E6]">
                          <span className="text-4xl font-serif mb-1 text-white">15+</span>
                          <span className="text-[10px] uppercase tracking-widest text-white/90">лет опыта<br/>работы с массивом</span>
                      </div>
                  </FadeIn>
                  
                  <FadeIn className="w-full lg:w-1/2">
                      <span className="text-[#A47551] text-xs tracking-[0.2em] uppercase mb-4 block font-bold">Основатель</span>
                      <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight">Дерево не терпит суеты. <br/>Оно требует уважения.</h2>
                      
                      <div className="space-y-6 text-[#E6D5C3]/80 font-light text-lg mb-10 leading-relaxed">
                          <p>«Меня зовут Александр. Мой дед был плотником, отец резал по дереву. Для меня запах древесной стружки — это запах дома.»</p>
                          <p>Я не использую конвейер. Я сам отбираю слэбы на пилораме, сам выявляю уникальный рисунок волокон и покрываю дерево составами, безопасными для еды.</p>
                      </div>
                  </FadeIn>
              </div>
          </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <FadeIn className="text-center mb-16">
                  <span className="text-[#A47551] text-sm tracking-[0.2em] uppercase mb-2 block">Вопросы</span>
                  <h2 className="text-3xl md:text-5xl font-serif text-[#2C1E16]">Частые вопросы</h2>
              </FadeIn>

              <FadeIn className="space-y-6">
                  <details className="group bg-[#F5F0E6] p-7 cursor-pointer rounded-3xl">
                      <summary className="flex justify-between items-center font-serif text-lg text-[#2C1E16] list-none outline-none">
                          Можно ли мыть в посудомойке?
                          <ChevronDown size={20} className="text-[#A47551] transition group-open:rotate-180" />
                      </summary>
                      <div className="text-[#4A3525]/80 mt-5 text-sm leading-relaxed">
                          Категорически нет. Рекомендуется только ручная мойка и сушка полотенцем.
                      </div>
                  </details>

                  <details className="group bg-[#F5F0E6] p-7 cursor-pointer rounded-3xl">
                      <summary className="flex justify-between items-center font-serif text-lg text-[#2C1E16] list-none outline-none">
                          Почему такая стоимость?
                          <ChevronDown size={20} className="text-[#A47551] transition group-open:rotate-180" />
                      </summary>
                      <div className="text-[#4A3525]/80 mt-5 text-sm leading-relaxed">
                          Мы используем ценные породы камерной сушки. Весь цикл - кропотливая ручная работа.
                      </div>
                  </details>
              </FadeIn>
          </div>
      </section>

      {/* Финальный CTA */}
      <section id="contacts" className="py-24 md:py-32 bg-[#F5F0E6] text-center px-4 relative overflow-hidden">
          <FadeIn className="max-w-3xl mx-auto relative z-10 bg-white p-12 md:p-20 rounded-[3rem] shadow-premium border border-[#E6D5C3]">
              <h2 className="text-4xl md:text-5xl font-serif text-[#2C1E16] mb-8 leading-tight">Обсудим <br/>ваш заказ?</h2>
              <p className="text-lg text-[#4A3525]/80 mb-12 max-w-lg mx-auto leading-relaxed">
                  Напишите мне в удобный мессенджер. Я помогу с выбором и рассчитаю точную стоимость.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-5">
                  <a href="https://wa.me/79138904731" target="_blank" rel="noreferrer" className="bg-[#25D366] text-white px-10 py-5 uppercase text-xs tracking-widest font-bold hover:bg-[#1DA851] transition flex items-center justify-center gap-3 rounded-full shadow-lg">
                      <MessageCircle size={20} /> Написать в MAX
                  </a>
                  <a href="https://t.me/+79138904731" target="_blank" rel="noreferrer" className="bg-[#0088cc] text-white px-10 py-5 uppercase text-xs tracking-widest font-bold hover:bg-[#0077b3] transition flex items-center justify-center gap-3 rounded-full shadow-lg">
                      <Send size={20} /> Написать в Telegram
                  </a>
              </div>
          </FadeIn>
      </section>

      {/* Футер */}
      <footer className="bg-[#2C1E16] text-[#E6D5C3] py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                  <div className="col-span-1 md:col-span-2">
                      <a href="#" className="font-serif text-2xl text-white tracking-wide uppercase block mb-6">А. Кирьянов</a>
                      <p className="text-sm text-[#A47551] font-light max-w-xs mb-8 leading-relaxed">Премиальные изделия из ценных пород дерева ручной работы. Качество, проверенное временем.</p>
                      <div className="flex space-x-4">
                          <a href="#" className="w-12 h-12 rounded-full bg-[#4A3525] flex items-center justify-center hover:bg-[#A47551] transition border border-white/5"><Instagram size={20} /></a>
                          <a href="#" className="w-12 h-12 rounded-full bg-[#4A3525] flex items-center justify-center hover:bg-[#A47551] transition border border-white/5"><Hash size={20} /></a>
                          <a href="#" className="w-12 h-12 rounded-full bg-[#4A3525] flex items-center justify-center hover:bg-[#A47551] transition border border-white/5"><Youtube size={20} /></a>
                      </div>
                  </div>
                  
                  <div>
                      <h4 className="text-white font-bold uppercase text-[10px] tracking-widest mb-6">Навигация</h4>
                      <ul className="space-y-4 text-sm font-light">
                          <li><a href="#catalog" className="hover:text-white transition">Каталог</a></li>
                          <li><a href="#constructor" className="hover:text-white transition">Заказ</a></li>
                          <li><a href="#about" className="hover:text-white transition">О мастере</a></li>
                      </ul>
                  </div>

                  <div>
                      <h4 className="text-white font-bold uppercase text-[10px] tracking-widest mb-6">Контакты</h4>
                      <ul className="space-y-4 text-sm font-light">
                          <li><a href="tel:+79991234567" className="hover:text-white transition font-medium">+7 (999) 123-45-67</a></li>
                          <li className="text-[#A47551] leading-relaxed">Москва, Электрозаводская, 21<br/>По записи.</li>
                      </ul>
                  </div>
              </div>
              
              <div className="mt-20 pt-10 border-t border-white/5 text-[10px] text-[#A47551] flex flex-col md:flex-row justify-between items-center tracking-widest uppercase font-bold relative">
                  <p>&copy; 2024 Столярная мастерская. Все права защищены.</p>
                  <div className="space-x-8 mt-6 md:mt-0 flex items-center">
                      <a href="#admin" className="opacity-30 hover:opacity-100 transition duration-300">Админ-панель</a>
                  </div>
              </div>
          </div>
      </footer>

      {/* МОДАЛЬНОЕ ОКНО ПОЛНОГО КАТАЛОГА (ДИНАМИЧЕСКИЙ ВЫВОД ИЗ GALLERY) */}
      <div className={`fixed inset-0 bg-[#2C1E16] z-[100] transform transition-transform duration-700 ease-in-out flex flex-col h-screen ${isCatalogModalOpen ? 'translate-y-0' : 'translate-y-full'}`}>
          <div className="flex justify-between items-center p-6 md:px-12 md:py-8 border-b border-white/10 sticky top-0 bg-[#2C1E16]/90 backdrop-blur-md z-10">
              <div>
                  <span className="text-[#A47551] text-[10px] tracking-widest uppercase mb-1 block font-bold">Полный ассортимент</span>
                  <h2 className="text-2xl md:text-4xl font-serif text-white">Коллекция изделий</h2>
              </div>
              <button onClick={toggleCatalog} className="w-12 h-12 bg-white/10 text-white rounded-full hover:bg-white hover:text-[#2C1E16] transition flex items-center justify-center cursor-pointer">
                  <X size={24} />
              </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 dark-scrollbar">
              <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6 max-w-[1600px] mx-auto">
                  {gallery.length === 0 ? (
                      <p className="text-white/50 text-center w-full py-20 col-span-full">Галерея пока пуста. Добавьте изделия в админ-панели.</p>
                  ) : (
                    gallery.map((item, i) => {
                        const heights = [600, 750, 900, 500, 850];
                        const itemHeight = heights[i % heights.length];
                        
                        return (
                            <div key={item.id} className="break-inside-avoid relative group rounded-3xl overflow-hidden shadow-lg border border-white/5 cursor-pointer bg-[#2C1E16]">
                                <img src={item.url} 
                                     alt={item.title} 
                                     className="w-full h-auto object-cover transform group-hover:scale-110 transition duration-700 opacity-90 group-hover:opacity-100"
                                     style={{ minHeight: `${itemHeight}px` }} />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 md:p-8">
                                    <span className="text-[#A47551] font-bold tracking-widest text-[10px] uppercase mb-2">Арт. {(i+1).toString().padStart(3, '0')}</span>
                                    <h3 className="text-white font-serif text-xl md:text-2xl mb-2">{item.title}</h3>
                                    <p className="text-white/70 text-xs leading-relaxed mb-4">{item.desc}</p>
                                    <div className="flex justify-between items-center mt-auto pt-4 border-t border-white/20">
                                        <span className="text-white font-semibold">{(Number(item.price) || 0).toLocaleString('ru-RU')} ₽</span>
                                        <button onClick={(e) => { e.stopPropagation(); closeCatalogAndScroll(); }} className="text-[#A47551] text-xs font-bold uppercase tracking-wider hover:text-white transition flex items-center">Заказать <ArrowRight size={14} className="ml-2"/></button>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                  )}
              </div>
          </div>
      </div>
      
      {/* Стили для скроллбаров вынесены сюда для автономности файла */}
      <style>{`
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #F5F0E6; }
        ::-webkit-scrollbar-thumb { background: #A47551; border-radius: 10px; }
        .dark-scrollbar::-webkit-scrollbar-track { background: #2C1E16; }
        .dark-scrollbar::-webkit-scrollbar-thumb { background: #4A3525; }
        .dark-scrollbar::-webkit-scrollbar-thumb:hover { background: #A47551; }
      `}</style>
    </div>
  );
};

// ==========================================
// КОМПОНЕНТ АДМИН-ПАНЕЛИ
// ==========================================
const AdminPanel = ({ 
  woods, setWoods, sizes, setSizes, thicknesses, setThicknesses, basePrice, setBasePrice,
  gallery, setGallery
}) => {
  const [user, setUser] = useState(null);
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ visible: true, message, type });
    setTimeout(() => setToast({ visible: false, message: '', type: 'success' }), 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginPassword === 'орех') {
      setUser({ role: 'admin', name: 'Александр (Админ)' });
      setLoginError('');
      showToast('Успешный вход');
    } else {
      setLoginError('Неверный пароль');
    }
  };

  const CalculatorSettings = () => {
    const [newWood, setNewWood] = useState({ name: '', multiplier: 1, color: '#A47551' });
    const [newThick, setNewThick] = useState({ name: '', multiplier: 1 });

    const addWood = () => {
      if (!newWood.name) return;
      setWoods([...woods, { id: Date.now(), ...newWood }]);
      setNewWood({ name: '', multiplier: 1, color: '#A47551' });
      showToast('Порода дерева добавлена');
    };

    const addThick = () => {
      if (!newThick.name) return;
      setThicknesses([...thicknesses, { id: Date.now(), ...newThick }]);
      setNewThick({ name: '', multiplier: 1 });
      showToast('Вариант толщины добавлен');
    };

    return (
      <div className="space-y-8 animate-in fade-in duration-300">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Настройки конструктора</h2>
          <button onClick={() => {
            showToast('Настройки сохранены и применены на сайте!');
            window.location.hash = '#landing';
          }} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-medium flex gap-2 items-center">
            <CheckCircle2 size={18}/> Перейти на сайт
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Базовая цена и Формула</h3>
          <div className="bg-gray-50 p-4 rounded-xl mb-6 font-mono text-sm text-gray-600 border border-gray-200">
            Итоговая цена = (Базовая цена × Порода × Размер × Толщина) + Доп. опции
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Базовая цена (₽)</label>
            <input type="number" value={basePrice} onChange={(e) => setBasePrice(e.target.value)}
              className="w-full md:w-1/3 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Настройки дерева */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Породы дерева</h3>
            <div className="space-y-3 mb-6">
              {woods.map(wood => (
                <div key={wood.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{backgroundColor: wood.color || '#A47551'}}></div>
                    <span className="font-medium text-sm">{wood.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-gray-500 font-mono text-sm">x {wood.multiplier}</span>
                    <button onClick={() => setWoods(woods.filter(w => w.id !== wood.id))} className="text-red-500 hover:text-red-700"><Trash2 size={16}/></button>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" placeholder="Порода" value={newWood.name} onChange={e => setNewWood({...newWood, name: e.target.value})} className="flex-1 px-3 py-2 border rounded-lg text-sm outline-none focus:border-blue-500"/>
              <input type="number" step="0.1" placeholder="Множ." value={newWood.multiplier} onChange={e => setNewWood({...newWood, multiplier: parseFloat(e.target.value)})} className="w-20 px-3 py-2 border rounded-lg text-sm outline-none focus:border-blue-500"/>
              <button onClick={addWood} className="bg-gray-800 text-white p-2 rounded-lg hover:bg-gray-700"><Plus size={20}/></button>
            </div>
          </div>

          {/* Настройки толщины */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Варианты толщины</h3>
            <div className="space-y-3 mb-6">
              {thicknesses.map(thick => (
                <div key={thick.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200">
                  <span className="font-medium text-sm">{thick.name}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-gray-500 font-mono text-sm">x {thick.multiplier}</span>
                    <button onClick={() => setThicknesses(thicknesses.filter(t => t.id !== thick.id))} className="text-red-500 hover:text-red-700"><Trash2 size={16}/></button>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" placeholder="Толщина" value={newThick.name} onChange={e => setNewThick({...newThick, name: e.target.value})} className="flex-1 px-3 py-2 border rounded-lg text-sm outline-none focus:border-blue-500"/>
              <input type="number" step="0.1" placeholder="Множ." value={newThick.multiplier} onChange={e => setNewThick({...newThick, multiplier: parseFloat(e.target.value)})} className="w-20 px-3 py-2 border rounded-lg text-sm outline-none focus:border-blue-500"/>
              <button onClick={addThick} className="bg-gray-800 text-white p-2 rounded-lg hover:bg-gray-700"><Plus size={20}/></button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const GallerySettings = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({ url: '', title: '', desc: '', price: '' });

    const openModal = (item = null) => {
      setEditingItem(item);
      setFormData(item ? { ...item } : { url: '', title: '', desc: '', price: '' });
      setIsModalOpen(true);
    };

    const handleSave = () => {
      if (!formData.url || !formData.title) {
        showToast('Заполните URL и название', 'error');
        return;
      }
      if (editingItem) {
        setGallery(gallery.map(i => i.id === editingItem.id ? { ...formData, id: editingItem.id } : i));
        showToast('Изделие обновлено');
      } else {
        setGallery([...gallery, { ...formData, id: Date.now() }]);
        showToast('Изделие добавлено');
      }
      setIsModalOpen(false);
    };

    const handleDelete = (id) => {
      if(window.confirm('Вы точно хотите удалить это изделие из коллекции?')) {
        setGallery(gallery.filter(i => i.id !== id));
        showToast('Изделие удалено', 'info');
      }
    };

    return (
      <div className="space-y-6 animate-in fade-in duration-300">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Управление коллекцией</h2>
          <button onClick={() => openModal()} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium flex gap-2 items-center">
            <Plus size={18}/> Добавить фото
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map(item => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group flex flex-col">
              <div className="h-48 overflow-hidden relative">
                <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button onClick={() => openModal(item)} className="bg-white text-gray-900 p-2 rounded-full hover:bg-blue-50 transition" title="Редактировать"><Edit2 size={16}/></button>
                  <button onClick={() => handleDelete(item.id)} className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition" title="Удалить"><Trash2 size={16}/></button>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-gray-800 line-clamp-1">{item.title}</h4>
                  <span className="text-sm font-semibold text-blue-600 whitespace-nowrap ml-2">{(Number(item.price) || 0).toLocaleString('ru-RU')} ₽</span>
                </div>
                <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Модальное окно редактирования/создания карточки изделия */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-gray-900/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-lg font-bold text-gray-900">{editingItem ? 'Редактировать изделие' : 'Добавить в коллекцию'}</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-700"><X size={20}/></button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">URL фотографии (ссылка)</label>
                  <input type="text" value={formData.url} onChange={e => setFormData({...formData, url: e.target.value})} placeholder="https://ссылка-на-ваше-фото.jpg" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Название изделия</label>
                  <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="Например: Торцевая доска Шеф..." className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Стоимость (₽)</label>
                  <input type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} placeholder="Например: 5000" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Краткое описание</label>
                  <textarea value={formData.desc} onChange={e => setFormData({...formData, desc: e.target.value})} rows="3" placeholder="Описание материалов и особенностей..." className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm resize-none"></textarea>
                </div>
              </div>
              <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 rounded-lg transition">Отмена</button>
                <button onClick={handleSave} className="px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition">Сохранить</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const PlaceholderView = ({ title, icon: Icon }) => (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
      <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-gray-400"><Icon size={40} /></div>
      <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
      <p className="text-gray-500 max-w-md">Модуль находится в разработке</p>
    </div>
  );

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-serif font-bold text-gray-900">А. Кирьянов</h1>
            <p className="mt-2 text-sm text-gray-600">Панель управления</p>
          </div>
          <div className="bg-white py-8 px-4 shadow sm:rounded-2xl sm:px-10 border border-gray-100">
            <form className="space-y-6" onSubmit={handleLogin}>
              <div>
                <label className="block text-sm font-medium text-gray-700">Пароль</label>
                <input type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                {loginError && <p className="mt-2 text-sm text-red-600">{loginError}</p>}
              </div>
              <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-gray-900 hover:bg-gray-800">Войти</button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'dashboard', label: 'Дашборд', icon: LayoutDashboard },
    { id: 'calculator', label: 'Калькулятор (Live)', icon: Calculator },
    { id: 'gallery', label: 'Галерея (Live)', icon: ImageIcon },
    { id: 'settings', label: 'Настройки', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-gray-900">
      <div className={`fixed bottom-4 right-4 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-lg transition-all duration-300 transform ${toast.visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} ${toast.type === 'info' ? 'bg-blue-600 text-white' : 'bg-gray-900 text-white'}`}>
        <CheckCircle2 size={20} /> <p className="text-sm font-medium">{toast.message}</p>
      </div>

      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 flex flex-col ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static`}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-100">
          <span className="font-serif text-xl font-bold">AdminPanel</span>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-gray-500"><X size={24} /></button>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button key={tab.id} onClick={() => { setCurrentTab(tab.id); setIsSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}>
                <Icon size={18} className={isActive ? 'text-blue-700' : 'text-gray-400'} /> {tab.label}
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-gray-100">
          <button onClick={() => { setUser(null); window.location.hash = '#landing'; }} className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-xl transition">
            <LogOut size={16} /> Выйти на сайт
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <button onClick={() => setIsSidebarOpen(true)} className="md:hidden text-gray-500 mr-4"><Menu size={24} /></button>
            <h1 className="text-lg font-semibold capitalize">{tabs.find(t => t.id === currentTab)?.label}</h1>
          </div>
          <a href="#landing" className="text-sm font-medium text-blue-600 hover:text-blue-800">Перейти на сайт &rarr;</a>
        </header>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-5xl mx-auto">
            {currentTab === 'calculator' && <CalculatorSettings />}
            {currentTab === 'dashboard' && <PlaceholderView title="Дашборд" icon={LayoutDashboard} />}
            {currentTab === 'gallery' && <GallerySettings />}
            {currentTab === 'settings' && <PlaceholderView title="Настройки" icon={Settings} />}
          </div>
        </div>
      </main>
    </div>
  );
};

// ==========================================
// КОРНЕВОЙ РОУТЕР И ХРАНИЛИЩЕ
// ==========================================
export default function App() {
  const [currentRoute, setCurrentRoute] = useState(window.location.hash === '#admin' ? 'admin' : 'landing');
  
  // Общие данные для сайта и админки
  const [woods, setWoods] = useState(initialWoods);
  const [sizes, setSizes] = useState(initialSizes);
  const [thicknesses, setThicknesses] = useState(initialThicknesses);
  const [basePrice, setBasePrice] = useState(4000);
  const [gallery, setGallery] = useState(initialGallery);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(window.location.hash === '#admin' ? 'admin' : 'landing');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return currentRoute === 'admin' ? (
    <AdminPanel 
      woods={woods} setWoods={setWoods}
      sizes={sizes} setSizes={setSizes}
      thicknesses={thicknesses} setThicknesses={setThicknesses}
      basePrice={basePrice} setBasePrice={setBasePrice}
      gallery={gallery} setGallery={setGallery}
    />
  ) : (
    <LandingPage 
      woods={woods} 
      sizes={sizes} 
      thicknesses={thicknesses} 
      basePrice={basePrice} 
      gallery={gallery}
    />
  );
}