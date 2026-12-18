const parts = [{"name": "scene-4455ec9af01d-00.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-01.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-02.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-03.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-04.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-05.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-06.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-07.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-08.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-09.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-10.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-11.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-12.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-13.bin", "bytes": 8388608}, {"name": "scene-4455ec9af01d-14.bin", "bytes": 357277}];
const cacheName = 'shangdundu-4455ec9af01d';
const release = '4455ec9af01d';

const enter = document.querySelector('#enter');
const status = document.querySelector('#status');
const progress = document.querySelector('#progress');

async function preparePart(cache, part) {
  const saved = await cache.match(part.name);
  if (saved) return;
  for (let attempt = 0; ; attempt += 1) {
    try {
      const response = await fetch(part.name, { signal: AbortSignal.timeout(75000) });
      if (!response.ok) throw new Error('Download failed');
      const bytes = await response.arrayBuffer();
      if (bytes.byteLength !== part.bytes) throw new Error('Incomplete download');
      await cache.put(part.name, new Response(bytes));
      return;
    } catch (error) {
      if (attempt >= 2) throw error;
      await new Promise(resolve => setTimeout(resolve, 1200));
    }
  }
}

enter.addEventListener('click', async () => {
  enter.disabled = true;
  progress.hidden = false;
  progress.value = 0;
  status.textContent = '正在准备下载。';
  try {
    if (!navigator.serviceWorker || !window.DecompressionStream) {
      status.textContent = '请用新版 Safari 或 Chrome 打开。';
      return;
    }
    await navigator.serviceWorker.register('./offline-game.js', {updateViaCache: 'none'});
    const cache = await caches.open(cacheName);
    const total = parts.reduce((bytes, part) => bytes + part.bytes, 0);
    let received = 0;
    for (const part of parts) {
      await preparePart(cache, part);
      received += part.bytes;
      progress.value = Math.floor(100 * received / total);
      status.textContent = '正在下载场景 · ' + progress.value + '%';
    }
    await navigator.serviceWorker.ready;
    status.textContent = '下载完成，正在启动游戏。';
    location.assign('./?play=' + release);
  } catch (error) {
    status.textContent = '下载中断。点「继续下载」重试，已完成的分片会保留。';
    enter.textContent = '继续下载';
  } finally {
    enter.disabled = false;
  }
});
