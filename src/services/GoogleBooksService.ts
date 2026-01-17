const BASE_URL = 'https://www.googleapis.com/books/v1/volumes';

export interface Article {
  id: string;
  title: string;
  authors: string[];
  pubDate: string;
  url: string;
  journal: string;
}

export const GoogleBooksService = {
  searchArticles: async (query: string): Promise<Article[]> => {
    try {
      console.log(`[GoogleBooks] Поиск: ${query}`);
      
      const encodedQuery = encodeURIComponent(query);
      const url = `${BASE_URL}?q=${encodedQuery}&maxResults=10&printType=all`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`Google API Error: ${response.status}`);
      }

      const data = await response.json();
      const items = data.items || [];

      if (items.length === 0) {
        return [];
      }

      const articles: Article[] = items.map((item: any) => {
        const info = item.volumeInfo;
        
        return {
          id: item.id,
          title: info.title || 'Без названия',
          authors: info.authors || ['Автор не указан'],
          pubDate: info.publishedDate || '-',
          url: info.previewLink || info.infoLink, 
          journal: info.publisher || 'Издание'
        };
      });

      return articles;

    } catch (error) {
      console.error("[GoogleBooks] Ошибка:", error);
      return getMockData(); 
    }
  }
};

const getMockData = (): Article[] => {
  return [
    {
      id: 'mock1',
      title: 'Острый респираторный дистресс-синдром: практическое руководство',
      authors: ['Иванов И.И.', 'Петров П.П.'],
      pubDate: '2023',
      url: 'https://google.com',
      journal: 'Медицинское издательство'
    },
    {
      id: 'mock2',
      title: 'Интенсивная терапия при ОРДС',
      authors: ['Сидоров С.С.'],
      pubDate: '2022',
      url: 'https://google.com',
      journal: 'Вестник анестезиологии'
    }
  ];
};