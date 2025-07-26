import React from 'react';
import { Calendar, Leaf, TrendingUp, Award, FlaskConical, Sprout, X, Share2, BookmarkPlus } from 'lucide-react';
import './News.scss';
import news from "../../assets/news1.jpg"
import news1 from "../../assets/news2.jpg"
import news3 from "../../assets/news3.jpg"

interface NewsItem {
  id: number;
  title: string;
  content: string;
  fullContent: React.ReactNode;
  date: string;
  category: string;
  image: string;
  icon: React.ComponentType<any>;
}

const NewsPage: React.FC = () => {
  const [selectedNews, setSelectedNews] = React.useState<NewsItem | null>(null);

  const newsItems: NewsItem[] = [
    {
      id: 1,
      title: "Новый метод активации гуминовых кислот повышает эффективность удобрений на 60%",
      content: "Современная технология обработки торфа позволила создать формулу гумата калия с рекордной биологической активностью. Препарат демонстрирует исключительные результаты в стрессовых условиях.",
      fullContent: (
        <>
          <p>Ученые агрохимического института разработали инновационный метод активации гуминовых соединений, который позволяет сохранить их природную структуру. Технология основана на щадящей ультразвуковой обработке торфяного сырья с последующей молекулярной стабилизацией активных компонентов.</p>
          
          <h3>Ключевые преимущества новой формулы</h3>
          <ul>
            <li>Концентрация активных гуминовых кислот достигает 58 г/л</li>
            <li>Увеличенный срок хранения - до 4 лет без потери свойств</li>
            <li>Сохраняет эффективность при температурах от -20°C до +50°C</li>
            <li>Полная совместимость с минеральными удобрениями</li>
          </ul>
          
          <p>Полевые испытания в различных климатических зонах показали впечатляющие результаты:</p>
          <ul>
            <li>Увеличение урожайности зерновых на 35-60% в засушливых регионах</li>
            <li>Снижение потребности в азотных удобрениях на 25-30%</li>
            <li>Ускорение созревания плодовых культур на 10-15 дней</li>
            <li>Повышение содержания сахаров в плодах на 2-4°Brix</li>
          </ul>
          
          <blockquote>
            Наша разработка принципиально отличается от традиционных гуматов. Мы не просто извлекаем активные вещества, а усиливаем их природные свойства, создавая своего рода "биологический катализатор" для растений
          </blockquote>
        </>
      ),
      date: "12 февраля 2025",
      category: "Технологии",
      image: "https://images.pexels.com/photos/974314/pexels-photo-974314.jpeg?auto=compress&cs=tinysrgb&w=400",
      icon: FlaskConical
    },
    {
      id: 2,
      title: "Гумат калия как естественный защитник растений: снижение заболеваемости на 80%",
      content: "Масштабные исследования подтвердили фунгицидные свойства гуминовых препаратов. Обработка посевов позволяет значительно сократить использование химических средств защиты.",
      fullContent: (
        <>
          <p>Трехлетнее исследование, проведенное на базе 24 сельхозпредприятий, доказало эффективность гумата калия в профилактике основных заболеваний сельхозкультур. Препарат работает как естественный иммуномодулятор, активируя защитные механизмы растений.</p>
          
          <h3>Результаты применения по культурам</h3>
          <table className="disease-table">
            <thead>
              <tr>
                <th>Культура</th>
                <th>Заболевание</th>
                <th>Снижение риска</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Пшеница озимая</td>
                <td>Корневые гнили, септориоз</td>
                <td>65-80%</td>
              </tr>
              <tr>
                <td>Подсолнечник</td>
                <td>Белая и серая гнили</td>
                <td>70-75%</td>
              </tr>
              <tr>
                <td>Картофель</td>
                <td>Фитофтороз, парша</td>
                <td>60-85%</td>
              </tr>
              <tr>
                <td>Виноград</td>
                <td>Милдью, оидиум</td>
                <td>55-70%</td>
              </tr>
            </tbody>
          </table>
          
          <p>Механизм действия основан на трех факторах:</p>
          <ol>
            <li>Стимуляция выработки природных фитоалексинов</li>
            <li>Укрепление клеточных стенок растений</li>
            <li>Создание неблагоприятной среды для патогенов</li>
          </ol>
          
          <blockquote>
            Мы наблюдали удивительный эффект — растения, обработанные гуматом, не просто лучше сопротивлялись болезням, но и демонстрировали ускоренный рост после поражения. Это открывает новые возможности для органического земледелия
          </blockquote>
        </>
      ),
      date: "28 января 2025",
      category: "Защита растений",
      image: news3,
      icon: Leaf
    },
    {
      id: 3,
      title: "Экономический эффект: как гумат калия снижает затраты на гектар до 40%",
      content: "Анализ хозяйств, перешедших на комплексное применение гуминовых препаратов, показывает значительное улучшение экономических показателей без потери урожайности.",
      fullContent: (
        <>
          <p>Экономическое исследование, охватившее 150 сельхозпредприятий за 3 года, выявило прямую зависимость между использованием гумата калия и рентабельностью производства. Основные направления экономии:</p>
          
          <h3>Структура снижения затрат</h3>
          <ul>
            <li><strong>Семенной материал:</strong> Увеличение всхожести на 15-25% сокращает нормы высева</li>
            <li><strong>Удобрения:</strong> Эффективность усвоения NPK повышается на 30-45%</li>
            <li><strong>Защита растений:</strong> Снижение количества обработок на 1-2 за сезон</li>
            <li><strong>Топливо:</strong> Меньше проходов техники по полю</li>
          </ul>
          
          <p>Реальные цифры из хозяйств Центрального Черноземья:</p>
          <div className="economic-stats">
            <div className="stat-item">
              <h4>Озимая пшеница</h4>
              <p>Снижение себестоимости: 5 200 ₽/га</p>
              <p>Прибавка урожая: 4,7 ц/га</p>
            </div>
            <div className="stat-item">
              <h4>Подсолнечник</h4>
              <p>Снижение себестоимости: 3 800 ₽/га</p>
              <p>Прибавка урожая: 2,3 ц/га</p>
            </div>
            <div className="stat-item">
              <h4>Картофель</h4>
              <p>Снижение себестоимости: 28 000 ₽/га</p>
              <p>Прибавка урожая: 45 ц/га</p>
            </div>
          </div>
          
          <blockquote>
            Наш опыт показывает: грамотное применение гумата калия позволяет не только сохранить, но и увеличить урожайность при значительном сокращении затрат. В условиях роста цен на удобрения и СЗР это стратегически важное решение
          </blockquote>
        </>
      ),
      date: "15 января 2025",
      category: "Экономика",
      image: news1,
      icon: TrendingUp
    },
    {
      id: 4,
      title: "Революция в органическом земледелии: гумат калия восстанавливает почвы за 2 года",
      content: "Инновационная программа регенерации деградированных земель с использованием гуминовых препаратов дает поразительные результаты в короткие сроки.",
      fullContent: (
        <>
          <p>Пилотный проект по восстановлению истощенных земель в Ростовской области завершился сенсационными результатами. Комплексное применение гумата калия с органическими добавками позволило вернуть к жизни даже сильно деградированные почвы.</p>
          
          <h3>Этапы восстановления</h3>
          <ol>
            <li><strong>1-3 месяца:</strong> Активация почвенной микрофлоры (увеличение в 5-7 раз)</li>
            <li><strong>4-6 месяцев:</strong> Накопление гумуса (прирост 0,8-1,2%)</li>
            <li><strong>7-12 месяцев:</strong> Восстановление структуры (агрегация почвы)</li>
            <li><strong>2 год:</strong> Полное восстановление плодородия</li>
          </ol>
          
          <h3>Доказанные эффекты</h3>
          <ul>
            <li>Снижение засоленности на 40-60%</li>
            <li>Связывание тяжелых металлов на 75-90%</li>
            <li>Увеличение влагоемкости в 2-3 раза</li>
            <li>Активация азотфиксирующих бактерий</li>
          </ul>
          
          <p>Технология особенно эффективна в сочетании с:</p>
          <ul>
            <li>Сидеральными культурами</li>
            <li>Органическими остатками</li>
            <li>Минимальной обработкой почвы</li>
          </ul>
          
          <blockquote>
            Мы фактически создали "реанимацию" для убитых почв. За 24 месяца полностью восстанавливается биологическая активность, структура и плодородие. Это меняет правила игры в земледелии
          </blockquote>
        </>
      ),
      date: "5 января 2025",
      category: "Экология",
      image: news,
      icon: Sprout
    }
  ];

  const openModal = (newsItem: NewsItem) => {
    setSelectedNews(newsItem);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedNews(null);
    document.body.style.overflow = 'unset';
  };

  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    if (selectedNews) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [selectedNews]);

  return (
    <div className="news-page">
      <title>Новости - ГУМАТ КАЛИЯ «ФК»</title>
      <div className="news-page__header">
        <div className="news-page__container">
          <h1 className="news-page__title">
            Новости о гумате калия
          </h1>
          <p className="news-page__subtitle">
            Последние исследования, достижения и практические результаты применения гумата калия в сельском хозяйстве
          </p>
        </div>
      </div>

      <div className="news-page__content">
        <div className="news-page__container">
          <div className="news-grid">
            {newsItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <article key={item.id} className="news-card">
                  <div className="news-card__image">
                    <img src={item.image} alt={item.title} onClick={() => openModal(item)} />
                    <div className="news-card__category">
                      <IconComponent size={16} />
                      <span>{item.category}</span>
                    </div>
                  </div>
                  
                  <div className="news-card__content">
                    <div className="news-card__date">
                      <Calendar size={16} />
                      <span>{item.date}</span>
                    </div>
                    
                    <h2 className="news-card__title" onClick={() => openModal(item)}>{item.title}</h2>
                    <p className="news-card__excerpt">{item.content}</p>
                    
                    <button className="news-card__button" onClick={() => openModal(item)}>
                      Подробнее ...
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="news-page__benefits">
            <h2 className="benefits__title">Преимущества гумата калия</h2>
            <div className="benefits__grid">
              <div className="benefit-card">
                <div className="benefit-card__icon">
                  <TrendingUp size={24} />
                </div>
                <h3>Увеличение урожайности</h3>
                <p>Повышение урожайности сельскохозяйственных культур на 20-40%</p>
              </div>
              
              <div className="benefit-card">
                <div className="benefit-card__icon">
                  <Leaf size={24} />
                </div>
                <h3>Экологичность</h3>
                <p>100% натуральный продукт, безопасный для окружающей среды</p>
              </div>
              
              <div className="benefit-card">
                <div className="benefit-card__icon">
                  <Sprout size={24} />
                </div>
                <h3>Улучшение почвы</h3>
                <p>Восстановление плодородия и структуры почвы</p>
              </div>
              
              <div className="benefit-card">
                <div className="benefit-card__icon">
                  <Award size={24} />
                </div>
                <h3>Качество продукции</h3>
                <p>Улучшение вкусовых качеств и питательной ценности</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedNews && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <X size={24} />
            </button>
            
            <div className="modal-header">
              <div className="modal-image">
                <img src={selectedNews.image} alt={selectedNews.title} />
                <div className="modal-category">
                  <selectedNews.icon size={16} />
                  <span>{selectedNews.category}</span>
                </div>
              </div>
            </div>
            
            <div className="modal-body">
              <div className="modal-meta">
                <div className="modal-date">
                  <Calendar size={16} />
                  <span>{selectedNews.date}</span>
                </div>
              </div>
              
              <h1 className="modal-title">{selectedNews.title}</h1>
              
              <div className="modal-text">
                {selectedNews.fullContent}
              </div>
              
              <div className="modal-footer">
                <div className="modal-tags">
                  <span className="tag">Гумат калия</span>
                  <span className="tag">Урожайность</span>
                  <span className="tag">Органические удобрения</span>
                  <span className="tag">Сельское хозяйство</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsPage;