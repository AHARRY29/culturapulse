// @ts-nocheck
import sharp from 'sharp';
import { put } from '@vercel/blob';

// Configuration pour l'optimisation d'images globale
export interface ImageOptimizationConfig {
  maxWidth: number;
  maxHeight: number;
  quality: number;
  format: 'webp' | 'avif' | 'jpeg' | 'png';
  progressive: boolean;
  blur?: boolean;
}

// Presets d'optimisation par type de contenu
export const IMAGE_PRESETS = {
  profile: {
    maxWidth: 400,
    maxHeight: 400,
    quality: 85,
    format: 'webp' as const,
    progressive: true
  },
  cover: {
    maxWidth: 1200,
    maxHeight: 600,
    quality: 80,
    format: 'webp' as const,
    progressive: true
  },
  post: {
    maxWidth: 800,
    maxHeight: 800,
    quality: 75,
    format: 'webp' as const,
    progressive: true
  },
  thumbnail: {
    maxWidth: 200,
    maxHeight: 200,
    quality: 70,
    format: 'webp' as const,
    progressive: false
  },
  fashion: {
    maxWidth: 600,
    maxHeight: 900,
    quality: 85,
    format: 'webp' as const,
    progressive: true
  }
} as const;

export class ImageOptimizer {
  private static instance: ImageOptimizer;
  
  public static getInstance(): ImageOptimizer {
    if (!ImageOptimizer.instance) {
      ImageOptimizer.instance = new ImageOptimizer();
    }
    return ImageOptimizer.instance;
  }

  // Optimisation d'image avec multiple formats
  async optimizeImage(
    buffer: Buffer,
    preset: keyof typeof IMAGE_PRESETS,
    customConfig?: Partial<ImageOptimizationConfig>
  ): Promise<{
    webp: Buffer;
    fallback: Buffer;
    metadata: {
      width: number;
      height: number;
      size: number;
      format: string;
    };
  }> {
    const config = { ...IMAGE_PRESETS[preset], ...customConfig };
    
    try {
      // Image principale en WebP
      const webpBuffer = await sharp(buffer)
        .resize(config.maxWidth, config.maxHeight, {
          fit: 'inside',
          withoutEnlargement: true
        })
        .webp({
          quality: config.quality,
          progressive: config.progressive
        })
        .toBuffer();

      // Image de fallback en JPEG
      const fallbackBuffer = await sharp(buffer)
        .resize(config.maxWidth, config.maxHeight, {
          fit: 'inside',
          withoutEnlargement: true
        })
        .jpeg({
          quality: config.quality,
          progressive: config.progressive
        })
        .toBuffer();

      // Métadonnées
      const metadata = await sharp(webpBuffer).metadata();

      return {
        webp: webpBuffer,
        fallback: fallbackBuffer,
        metadata: {
          width: metadata.width || 0,
          height: metadata.height || 0,
          size: webpBuffer.length,
          format: 'webp'
        }
      };
    } catch (error) {
      console.error('Error optimizing image:', error);
      throw new Error('Failed to optimize image');
    }
  }

  // Upload avec optimisation automatique
  async uploadOptimizedImage(
    file: File,
    preset: keyof typeof IMAGE_PRESETS,
    folder: string = 'uploads'
  ): Promise<{
    webpUrl: string;
    fallbackUrl: string;
    metadata: any;
  }> {
    const buffer = Buffer.from(await file.arrayBuffer());
    const optimized = await this.optimizeImage(buffer, preset);
    
    const timestamp = Date.now();
    const baseName = `${folder}/${timestamp}`;
    
    // Upload WebP
    const webpBlob = await put(`${baseName}.webp`, optimized.webp, {
      access: 'public',
      contentType: 'image/webp'
    });
    
    // Upload fallback
    const fallbackBlob = await put(`${baseName}.jpg`, optimized.fallback, {
      access: 'public',
      contentType: 'image/jpeg'
    });

    return {
      webpUrl: webpBlob.url,
      fallbackUrl: fallbackBlob.url,
      metadata: optimized.metadata
    };
  }

  // Génération de placeholder blur
  async generateBlurPlaceholder(buffer: Buffer): Promise<string> {
    try {
      const blurBuffer = await sharp(buffer)
        .resize(20, 20, { fit: 'inside' })
        .blur(2)
        .jpeg({ quality: 20 })
        .toBuffer();
      
      return `data:image/jpeg;base64,${blurBuffer.toString('base64')}`;
    } catch (error) {
      console.error('Error generating blur placeholder:', error);
      return '';
    }
  }

  // Détection de contenu inapproprié (à implémenter avec une API)
  async moderateImage(buffer: Buffer): Promise<{
    isAppropriate: boolean;
    confidence: number;
    categories: string[];
  }> {
    // TODO: Intégrer avec Google Vision API ou AWS Rekognition
    // Pour l'instant, retourne toujours approprié
    return {
      isAppropriate: true,
      confidence: 1.0,
      categories: []
    };
  }

  // Extraction de métadonnées EXIF
  async extractMetadata(buffer: Buffer): Promise<{
    camera?: string;
    location?: { lat: number; lng: number };
    timestamp?: Date;
    colors: string[];
  }> {
    try {
      const metadata = await sharp(buffer).metadata();
      
      // Extraction des couleurs dominantes
      const { dominant } = await sharp(buffer)
        .resize(100, 100)
        .raw()
        .toBuffer({ resolveWithObject: true });
      
      // TODO: Analyser les couleurs dominantes
      const colors = ['#000000']; // Placeholder
      
      return {
        colors,
        // TODO: Extraire les données EXIF si présentes
      };
    } catch (error) {
      console.error('Error extracting metadata:', error);
      return { colors: [] };
    }
  }
}

export const imageOptimizer = ImageOptimizer.getInstance();
