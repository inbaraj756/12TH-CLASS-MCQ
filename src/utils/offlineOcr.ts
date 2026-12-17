import { createWorker, OEM, Worker } from 'tesseract.js';

let workerPromise: Promise<Worker> | null = null;
let progressListener: ((pct: number, status: string) => void) | null = null;

async function getOfflineWorker(): Promise<Worker> {
  if (!workerPromise) {
    workerPromise = createWorker('eng', OEM.LSTM_ONLY, {
      workerPath: '/ocr/worker.min.js',
      corePath: '/ocr',
      langPath: '/ocr',
      workerBlobURL: false,
      logger: (msg) => {
        if (!progressListener) return;
        const pct = typeof msg.progress === 'number' ? Math.round(msg.progress * 100) : 0;
        progressListener(pct, msg.status || 'Processing');
      },
    }).catch((err) => {
      workerPromise = null;
      throw err;
    });
  }
  return workerPromise;
}

export async function recognizeImageOffline(
  imageCanvas: HTMLCanvasElement,
  onProgress?: (pct: number, status: string) => void
): Promise<string> {
  progressListener = onProgress ?? null;
  try {
    const worker = await getOfflineWorker();
    const result = await worker.recognize(imageCanvas);
    return (result.data.text || '').trim();
  } finally {
    progressListener = null;
  }
}
