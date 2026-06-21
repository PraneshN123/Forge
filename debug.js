const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Catch console logs
  page.on('console', msg => console.log('BROWSER CONSOLE:', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('BROWSER ERROR:', err.toString()));

  await page.goto('http://localhost:5500/', { waitUntil: 'networkidle0' });

  const videoStatus = await page.evaluate(() => {
    const video = document.getElementById('hero-3d-video');
    const section = document.querySelector('.hero-video-scroll');
    return {
      videoExists: !!video,
      videoSrc: video ? video.currentSrc : null,
      videoReadyState: video ? video.readyState : null,
      videoDuration: video ? video.duration : null,
      sectionExists: !!section,
      sectionHeight: section ? section.offsetHeight : null,
      scrollY: window.scrollY
    };
  });

  console.log('VIDEO STATUS:', videoStatus);

  await page.evaluate(() => window.scrollBy(0, 500));
  await page.waitForTimeout(1000);

  const afterScroll = await page.evaluate(() => {
    const video = document.getElementById('hero-3d-video');
    return {
      scrollY: window.scrollY,
      videoCurrentTime: video ? video.currentTime : null
    };
  });

  console.log('AFTER SCROLL:', afterScroll);

  await browser.close();
})();
