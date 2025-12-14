import express, { Request, Response, Application } from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { FileStorage, ConfigData, ApplicationData } from './utils/fileStorage';

// Inisialisasi Express
const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  optionsSuccessStatus: 200
}));
app.use(bodyParser.json());

// Inisialisasi file storage
const fileStorage = new FileStorage();

// ========== API ENDPOINTS ==========

// GET /api/config - Mendapatkan konfigurasi
app.get('/api/config', (_req: Request, res: Response) => {
  try {
    const config = fileStorage.readConfig();
    res.json(config);
  } catch (error) {
    console.error('Error getting config:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to retrieve configuration' 
    });
  }
});

// POST /api/admin/config - Mengupdate konfigurasi (admin)
app.post('/api/admin/config', (req: Request, res: Response) => {
  try {
    const newConfig: ConfigData = req.body;
    
    // Validasi minimal
    if (!newConfig || typeof newConfig.isOpen !== 'boolean') {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid configuration data' 
      });
    }
    
    fileStorage.writeConfig(newConfig);
    res.json({
      success: true,
      message: 'Configuration updated successfully',
      config: newConfig
    });
  } catch (error) {
    console.error('Error updating config:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to update configuration' 
    });
  }
});

// POST /api/applications - Menerima aplikasi baru
app.post('/api/applications', (req: Request, res: Response) => {
  try {
    const { ign, discord, age, timezone, role, experience, reason } = req.body;
    
    // Validasi input
    const errors: string[] = [];
    
    if (!ign || ign.trim().length === 0) errors.push('IGN is required');
    if (!discord || discord.trim().length === 0) errors.push('Discord username is required');
    if (!age || age < 13 || age > 100) errors.push('Age must be between 13 and 100');
    if (!timezone || timezone.trim().length === 0) errors.push('Timezone is required');
    if (!['helper', 'builder', 'developer'].includes(role)) errors.push('Invalid role selected');
    if (!experience || experience.trim().length === 0) errors.push('Experience is required');
    if (!reason || reason.trim().length === 0) errors.push('Reason is required');
    
    if (errors.length > 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Validation failed',
        errors 
      });
    }
    
    // Cek status pendaftan berdasarkan config
    const config = fileStorage.readConfig();
    
    if (!config.isOpen) {
      return res.status(400).json({ 
        success: false, 
        message: 'Applications are currently closed' 
      });
    }
    
    // Cek status role
    if (config.roles[role] !== 'OPEN') {
      return res.status(400).json({ 
        success: false, 
        message: `Applications for ${role} role are currently closed` 
      });
    }
    
    // Simpan aplikasi
    fileStorage.addApplication({
      ign: ign.trim(),
      discord: discord.trim(),
      age: parseInt(age, 10),
      timezone: timezone.trim(),
      role: role as 'helper' | 'builder' | 'developer',
      experience: experience.trim(),
      reason: reason.trim()
    });
    
    res.json({ 
      success: true, 
      message: 'Application received successfully' 
    });
  } catch (error) {
    console.error('Error submitting application:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to submit application' 
    });
  }
});

// Endpoint health check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Minecraft Staff Registration Backend'
  });
});

// Handle 404
app.use('*', (_req: Request, res: Response) => {
  res.status(404).json({ 
    success: false, 
    message: 'Endpoint not found' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
  console.log(`📁 Data disimpan di folder: ./data/`);
  console.log(`🌐 CORS diizinkan untuk origin: http://localhost:5173`);
});

export default app;