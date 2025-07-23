import React from 'react';
import { Calendar, Leaf, TrendingUp, Award, FlaskConical, Sprout, X, Share2, BookmarkPlus } from 'lucide-react';
import './News.scss';

interface NewsItem {
  id: number;
  title: string;
  content: string;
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
      title: "Прорыв в применении гумата калия: увеличение урожайности на 40%",
      content: "Новые исследования показали, что правильное применение гумата калия в сочетании с органическими удобрениями может увеличить урожайность зерновых культур до 40%. Эксперты отмечают особую эффективность препарата в засушливых регионах.",
      date: "15 января 2025",
      category: "Исследования",
      image: "https://images.pexels.com/photos/974314/pexels-photo-974314.jpeg?auto=compress&cs=tinysrgb&w=400",
      icon: TrendingUp
    },
    {
      id: 2,
      title: "Гумат калия получил международную сертификацию для органического земледелия",
      content: "Препараты на основе гумата калия успешно прошли сертификацию в ЕС и получили разрешение для использования в органическом сельском хозяйстве. Это открывает новые возможности для экспорта экологически чистой продукции.",
      date: "08 января 2025",
      category: "Сертификация",
      image: "https://images.pexels.com/photos/1126384/pexels-photo-1126384.jpeg?auto=compress&cs=tinysrgb&w=400",
      icon: Award
    },
    {
      id: 3,
      title: "Инновационная технология производства жидкого гумата калия",
      content: "Российские ученые разработали новую технологию производства концентрированного жидкого гумата калия с повышенной биоактивностью. Новый препарат обеспечивает лучшее усвоение растениями и длительное действие.",
      date: "22 декабря 2024",
      category: "Технологии",
      image: "https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=400",
      icon: FlaskConical
    },
    {
      id: 4,
      title: "Гумат калия способствует восстановлению деградированных почв",
      content: "Масштабные испытания показали высокую эффективность гумата калия в восстановлении плодородия истощенных и засоленных почв. Препарат улучшает структуру почвы и активизирует полезную микрофлору.",
      date: "10 декабря 2024",
      category: "Экология",
      image: "https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=400",
      icon: Leaf
    },
    {
      id: 5,
      title: "Применение гумата калия в теплицах показало рекордные результаты",
      content: "Тепличные хозяйства, использующие гумат калия в системах капельного полива, зафиксировали увеличение урожайности томатов на 35% и значительное улучшение качества плодов. Растения стали более устойчивы к болезням.",
      date: "28 ноября 2024",
      category: "Практика",
      image: "https://images.pexels.com/photos/1300510/pexels-photo-1300510.jpeg?auto=compress&cs=tinysrgb&w=400",
      icon: Sprout
    },
    {
      id: 6,
      title: "Государственная поддержка применения гуминовых удобрений",
      content: "Министерство сельского хозяйства РФ включило гумат калия в список приоритетных удобрений для субсидирования. Фермеры смогут получить компенсацию до 50% стоимости препарата при соблюдении агротехнических требований.",
      date: "15 ноября 2024",
      category: "Политика",
      image: "https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=400",
      icon: Award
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
                <div className="modal-actions">
                  <button className="modal-action-btn">
                    <Share2 size={16} />
                    <span>Поделиться</span>
                  </button>
                  <button className="modal-action-btn">
                    <BookmarkPlus size={16} />
                    <span>Сохранить</span>
                  </button>
                </div>
              </div>
              
              <h1 className="modal-title">{selectedNews.title}</h1>
              
              <div className="modal-text">
                <p>{selectedNews.content}</p>
                
                <p>Данное исследование проводилось в течение трех сезонов на различных типах почв и климатических условиях. Результаты показали стабильное улучшение показателей урожайности и качества продукции при использовании гумата калия.</p>
                
                <h3>Основные преимущества применения:</h3>
                <ul>
                  <li>Повышение всхожести семян на 15-25%</li>
                  <li>Улучшение корневой системы растений</li>
                  <li>Увеличение содержания витаминов и минералов в плодах</li>
                  <li>Повышение устойчивости к неблагоприятным погодным условиям</li>
                  <li>Снижение потребности в минеральных удобрениях</li>
                </ul>
                
                <p>Специалисты рекомендуют применять гумат калия в комплексе с другими органическими удобрениями для достижения максимального эффекта. Оптимальные дозировки и схемы применения зависят от типа культуры и почвенно-климатических условий региона.</p>
                
                <blockquote>
                  "Гумат калия - это не просто удобрение, это комплексный биостимулятор, который активизирует все жизненные процессы в растении и почве" - отмечает ведущий агроном-исследователь.
                </blockquote>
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