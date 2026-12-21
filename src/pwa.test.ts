import { describe, expect, it } from 'vitest';
import manifestText from '../public/manifest.webmanifest?raw';
import swSource from '../public/sw.js?raw';
import indexHtml from '../index.html?raw';
import mainSource from './main.tsx?raw';

const publicFiles = import.meta.glob('../public/**/*', { query: '?url', import: 'default', eager: true });

function publicFileExists(url: string): boolean {
  return Object.keys(publicFiles).some((key) => key.endsWith(`/public${url}`));
}

describe('modo offline (PWA)', () => {
  it('o manifest tem os campos necessários e ícones que existem', () => {
    const manifest = JSON.parse(manifestText) as {
      name?: string;
      short_name?: string;
      start_url?: string;
      display?: string;
      icons?: { src: string; sizes: string; type: string }[];
    };
    expect(manifest.name).toBe('AI Chess Coach');
    expect(manifest.short_name).toBeTruthy();
    expect(manifest.start_url).toBe('/');
    expect(manifest.display).toBe('standalone');
    expect(manifest.icons?.length).toBeGreaterThan(0);
    for (const icon of manifest.icons ?? []) {
      expect(publicFileExists(icon.src)).toBe(true);
    }
  });

  it('o service worker guarda a aplicação e o motor Stockfish, e trata pedidos offline', () => {
    const match = swSource.match(/const PRECACHE_URLS = (\[[^\]]*\]);/s);
    expect(match).not.toBeNull();
    const urls = [...match![1].matchAll(/'([^']+)'/g)].map((item) => item[1]);
    expect(urls).toContain('/');
    expect(urls).toContain('/index.html');
    expect(urls).toContain('/manifest.webmanifest');
    expect(urls).toContain('/engine/stockfish-19-lite-single.js');
    expect(urls).toContain('/engine/stockfish-19-lite-single.wasm');
    expect(urls).toContain('/icon-192.png');
    expect(urls).toContain('/icon-512.png');
    // O index.html é gerado pelo Vite a partir da raiz do projeto; os outros vêm de public/.
    for (const url of urls.filter((item) => item !== '/' && item !== '/index.html')) {
      expect(publicFileExists(url)).toBe(true);
    }
    expect(swSource).toContain("addEventListener('install'");
    expect(swSource).toContain("addEventListener('activate'");
    expect(swSource).toContain("addEventListener('fetch'");
    expect(swSource).toContain("request.mode === 'navigate'");
    expect(swSource).toContain("cache.match('/index.html')");
    // A navegação online atualiza também o index.html guardado para offline.
    expect(swSource).toContain("putInCache('/index.html'");
  });

  it('o deploy no Cloudflare Pages tem fallback SPA e cabeçalhos para o service worker', () => {
    expect(publicFileExists('/_redirects')).toBe(true);
    expect(publicFileExists('/_headers')).toBe(true);
  });

  it('o index.html liga o manifest e o main regista o service worker só em produção', () => {
    expect(indexHtml).toContain('rel="manifest"');
    expect(indexHtml).toContain('href="/manifest.webmanifest"');
    expect(indexHtml).toContain('apple-touch-icon');
    expect(indexHtml).toContain('/icon-180.png');
    expect(mainSource).toContain('import.meta.env.PROD');
    expect(mainSource).toContain('navigator.serviceWorker.register');
    expect(mainSource).toContain('sw.js');
  });

  it('os ficheiros essenciais do motor existem em public', () => {
    expect(publicFileExists('/engine/stockfish-19-lite-single.js')).toBe(true);
    expect(publicFileExists('/engine/stockfish-19-lite-single.wasm')).toBe(true);
    expect(publicFileExists('/icon.svg')).toBe(true);
    expect(publicFileExists('/icon-180.png')).toBe(true);
    expect(publicFileExists('/icon-192.png')).toBe(true);
    expect(publicFileExists('/icon-512.png')).toBe(true);
  });
});
