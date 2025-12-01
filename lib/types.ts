type StudentType = {
  id: number;
  firstName: string,
  lastName: string
  email: string;
  university: string;
  majorId: number;
  major: string;
  phone: string;
  age: number;
  address: {
    address: string
  };
  company: {
    name: string
  }
  avatar: string;
}

type MajorType = {
  id: number;
  name: string;
  count?: number; 
}

type AppContextType = {
  theme: 'light' | 'dark';
  isLoggedIn: boolean;
  userName: string | null;
  selectedMajor: string | null; 
  toggleTheme: () => void;
  login: (name: string) => void;
  logout: () => void;
  setSelectedMajor: (majorId: string | null) => void;
  THEME_DATA: {
    colors: {
        primary: string,
        secondary: string
    },
    fontColors: {
        primary: string,
        secondary: string,
        content: string
    }
  }
}

export type { StudentType, MajorType, AppContextType }