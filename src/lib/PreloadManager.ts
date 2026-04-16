export interface PreloadProgress {
  loaded: number;
  total: number;
  bytesLoaded: number;
  bytesTotal: number;
  percentage: number;
}

type ProgressCallback = (progress: PreloadProgress) => void;

class PreloadManager {
  private cache: Map<number, HTMLImageElement> = new Map();
  private loading: Set<number> = new Set();
  private progressCallbacks: Set<ProgressCallback> = new Set();
  private totalBytes: number = 0;
  private loadedBytes: number = 0;
  private isLoading: boolean = false;
  private baseUrl: string;
  private totalFrames: number;
  private concurrency: number;
  private fileExtension: string;

  constructor(options: {
    baseUrl?: string;
    totalFrames?: number;
    concurrency?: number;
    fileExtension?: 'png' | 'webp';
  } = {}) {
    this.baseUrl = options.baseUrl ?? '/sequence-webp';
    this.totalFrames = options.totalFrames ?? 192;
    this.concurrency = options.concurrency ?? 10;
    this.fileExtension = options.fileExtension ?? 'webp';
  }

  onProgress(callback: ProgressCallback): () => void {
    this.progressCallbacks.add(callback);
    return () => this.progressCallbacks.delete(callback);
  }

  private notifyProgress(progress: PreloadProgress): void {
    this.progressCallbacks.forEach(cb => cb(progress));
  }

  private getEstimatedSizes(): Map<number, number> {
    const sizes = new Map<number, number>();
    for (let i = 0; i < this.totalFrames; i++) {
      const position = i / this.totalFrames;
      sizes.set(i, position > 0.3 && position < 0.7 ? 450000 : 350000);
    }
    return sizes;
  }

  private loadImage(index: number): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const frameNumber = String(index + 1).padStart(3, '0');
      const url = `${this.baseUrl}/ezgif-frame-${frameNumber}.${this.fileExtension}`;
      const xhr = new XMLHttpRequest();

      xhr.open('GET', url, true);
      xhr.responseType = 'blob';

      xhr.onprogress = (event) => {
        if (event.lengthComputable && this.totalBytes === 0) {
          const sizes = this.getEstimatedSizes();
          this.totalBytes = Array.from(sizes.values()).reduce((a, b) => a + b, 0);
        }
        if (event.loaded > 0) {
          this.loadedBytes = Math.max(this.loadedBytes, event.loaded);
          const percentage = Math.round((this.loadedBytes / this.totalBytes) * 100);
          this.notifyProgress({
            loaded: this.cache.size,
            total: this.totalFrames,
            bytesLoaded: this.loadedBytes,
            bytesTotal: this.totalBytes,
            percentage: Math.min(percentage, 100)
          });
        }
      };

      xhr.onload = () => {
        if (xhr.status === 200) {
          const blob = xhr.response;
          const img = new Image();
          img.onload = () => {
            this.cache.set(index, img);
            this.loading.delete(index);
            resolve(img);
          };
          img.onerror = () => {
            this.loading.delete(index);
            reject(new Error(`Failed to load image ${index}`));
          };
          img.src = URL.createObjectURL(blob);
        } else {
          this.loading.delete(index);
          reject(new Error(`HTTP ${xhr.status} for image ${index}`));
        }
      };

      xhr.onerror = () => {
        this.loading.delete(index);
        reject(new Error(`Network error loading image ${index}`));
      };

      this.loading.add(index);
      xhr.send();
    });
  }

  async preloadAll(): Promise<Map<number, HTMLImageElement>> {
    if (this.isLoading) throw new Error('PreloadManager is already loading');
    this.isLoading = true;
    this.cache.clear();
    this.loading.clear();
    this.loadedBytes = 0;

    const sizes = this.getEstimatedSizes();
    this.totalBytes = Array.from(sizes.values()).reduce((a, b) => a + b, 0);

    this.notifyProgress({
      loaded: 0, total: this.totalFrames, bytesLoaded: 0, bytesTotal: this.totalBytes, percentage: 0
    });

    const indices = Array.from({ length: this.totalFrames }, (_, i) => i);
    const queue = [...indices];
    const workers: Promise<void>[] = [];

    const worker = async () => {
      while (queue.length > 0) {
        const index = queue.shift();
        if (index === undefined) break;
        try {
          await this.loadImage(index);
        } catch (error) {
          console.error(`Error loading frame ${index}:`, error);
        }
        this.notifyProgress({
          loaded: this.cache.size,
          total: this.totalFrames,
          bytesLoaded: this.loadedBytes,
          bytesTotal: this.totalBytes,
          percentage: Math.round((this.cache.size / this.totalFrames) * 100)
        });
      }
    };

    for (let i = 0; i < this.concurrency; i++) {
      workers.push(worker());
    }

    await Promise.all(workers);
    this.isLoading = false;
    return this.cache;
  }

  getImage(index: number): HTMLImageElement | undefined {
    return this.cache.get(index);
  }

  isReady(): boolean {
    return this.cache.size === this.totalFrames;
  }

  getCacheSize(): number {
    return this.cache.size;
  }

  getCache(): Map<number, HTMLImageElement> {
    return this.cache;
  }
}

let managerInstance: PreloadManager | null = null;

export function getPreloadManager(options?: {
  baseUrl?: string;
  totalFrames?: number;
  concurrency?: number;
  fileExtension?: 'png' | 'webp';
}): PreloadManager {
  if (!managerInstance) {
    managerInstance = new PreloadManager(options);
  }
  return managerInstance;
}