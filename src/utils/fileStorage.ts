import fs from 'fs';
import path from 'path';

// Interface untuk struktur data
export interface ConfigData {
  isOpen: boolean;
  season: string;
  dates: {
    start: string;
    review: string;
    end: string;
  };
  currentStage: 'start' | 'review' | 'end';
  roles: {
    helper: 'OPEN' | 'CLOSED' | 'LIMITED';
    builder: 'OPEN' | 'CLOSED' | 'LIMITED';
    developer: 'OPEN' | 'CLOSED' | 'LIMITED';
  };
}

export interface ApplicationData {
  ign: string;
  discord: string;
  age: number;
  timezone: string;
  role: 'helper' | 'builder' | 'developer';
  experience: string;
  reason: string;
  submittedAt: string;
}

// Default configuration
const defaultConfig: ConfigData = {
  isOpen: true,
  season: "Season 5",
  dates: {
    start: "Feb 14",
    review: "Feb 20",
    end: "Mar 01"
  },
  currentStage: "review",
  roles: {
    helper: "OPEN",
    builder: "OPEN",
    developer: "CLOSED"
  }
};

// Utility functions untuk file operations
export class FileStorage {
  private dataDir: string;
  
  constructor() {
    this.dataDir = path.join(__dirname, '../../data');
    this.ensureDataDirectoryExists();
  }
  
  private ensureDataDirectoryExists(): void {
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }
  }
  
  // ========== CONFIG FILE OPERATIONS ==========
  readConfig(): ConfigData {
    const configPath = path.join(this.dataDir, 'config.json');
    
    try {
      // Jika file tidak ada, buat dengan default config
      if (!fs.existsSync(configPath)) {
        this.writeConfig(defaultConfig);
        return defaultConfig;
      }
      
      const data = fs.readFileSync(configPath, 'utf-8');
      const config = JSON.parse(data);
      
      // Validasi currentStage
      if (!['start', 'review', 'end'].includes(config.currentStage)) {
        config.currentStage = 'review';
      }
      
      // Validasi role status
      const validStatuses = ['OPEN', 'CLOSED', 'LIMITED'];
      Object.keys(config.roles).forEach(role => {
        if (!validStatuses.includes(config.roles[role])) {
          config.roles[role] = 'CLOSED';
        }
      });
      
      return config;
    } catch (error) {
      console.error('Error reading config file:', error);
      return defaultConfig;
    }
  }
  
  writeConfig(config: ConfigData): void {
    const configPath = path.join(this.dataDir, 'config.json');
    
    try {
      // Validasi data sebelum menulis
      const validatedConfig: ConfigData = {
        ...config,
        currentStage: ['start', 'review', 'end'].includes(config.currentStage) 
          ? config.currentStage 
          : 'review',
        roles: {
          helper: ['OPEN', 'CLOSED', 'LIMITED'].includes(config.roles.helper) 
            ? config.roles.helper 
            : 'CLOSED',
          builder: ['OPEN', 'CLOSED', 'LIMITED'].includes(config.roles.builder) 
            ? config.roles.builder 
            : 'CLOSED',
          developer: ['OPEN', 'CLOSED', 'LIMITED'].includes(config.roles.developer) 
            ? config.roles.developer 
            : 'CLOSED'
        }
      };
      
      fs.writeFileSync(configPath, JSON.stringify(validatedConfig, null, 2), 'utf-8');
    } catch (error) {
      console.error('Error writing config file:', error);
      throw new Error('Failed to save configuration');
    }
  }
  
  // ========== APPLICATIONS FILE OPERATIONS ==========
  readApplications(): ApplicationData[] {
    const appsPath = path.join(this.dataDir, 'applications.json');
    
    try {
      // Jika file tidak ada, buat dengan array kosong
      if (!fs.existsSync(appsPath)) {
        this.writeApplications([]);
        return [];
      }
      
      const data = fs.readFileSync(appsPath, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading applications file:', error);
      return [];
    }
  }
  
  writeApplications(applications: ApplicationData[]): void {
    const appsPath = path.join(this.dataDir, 'applications.json');
    
    try {
      fs.writeFileSync(appsPath, JSON.stringify(applications, null, 2), 'utf-8');
    } catch (error) {
      console.error('Error writing applications file:', error);
      throw new Error('Failed to save applications');
    }
  }
  
  addApplication(application: Omit<ApplicationData, 'submittedAt'>): void {
    const applications = this.readApplications();
    
    // Tambahkan timestamp
    const newApplication: ApplicationData = {
      ...application,
      submittedAt: new Date().toISOString()
    };
    
    applications.push(newApplication);
    this.writeApplications(applications);
  }
}