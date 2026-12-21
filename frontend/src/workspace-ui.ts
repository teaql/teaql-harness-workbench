const paths = {
  overview: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  members: 'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12.5 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM16 3.5a4 4 0 0 1 0 7.5M17 14a5 5 0 0 1 5 5v2',
  billing: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM2 10h20M6 15h4',
  developer: 'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
  audit: 'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l3 2',
  book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  org: 'M3 21h18M5 21V4l10-2v19m0-13h5v13M9 8h2m-2 4h2m-2 4h2',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 5 2.2c-1.2 1-2 1.2-2 2.8m0 3h.01',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  arrowUp: 'M5 19 19 5M6 5h13v13',
  chevrons: 'm7 9 5-5 5 5m-10 6 5 5 5-5',
  down: 'm6 9 6 6 6-6',
  right: 'm9 6 6 6-6 6',
  usage: 'M3 12h4l3-8 4 16 3-8h4',
  stack: 'm2 8 10-5 10 5-10 5L2 8Zm0 4 10 5 10-5M2 16l10 5 10-5',
  shield: 'm12 2 9 4v5q0 7-9 11-9-4-9-11V6zM8 12l3 3 5-6',
  menu: 'M3 5h18M3 12h18M3 19h18',
  person: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0',
};

export type Icon = keyof typeof paths;
export function icon(name: Icon) {
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'icon icon-' + name);
  const path = document.createElementNS(namespace, 'path');
  path.setAttribute('d', paths[name]);
  svg.append(path);
  return svg;
}

export function element<K extends keyof HTMLElementTagNameMap>(tag: K, text = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}

export function link(text: string, url: string, symbol?: Icon) {
  const anchor = element('a', text);
  anchor.href = url;
  if (symbol) anchor.prepend(icon(symbol));
  return anchor;
}

export function brand() {
  const logo = link('TeaQL', '/');
  const mark = element('img');
  mark.src = '/assets/teaql.svg';
  mark.alt = '';
  mark.width = mark.height = 32;
  logo.prepend(mark);
  logo.className = 'brand';
  logo.append(element('span', 'Workbench'));
  return logo;
}

export function initials(name: string, className = 'avatar') {
  const letters = name.split(/[\s-]+/).filter(Boolean).slice(0, 2).map(word => Array.from(word)[0]).join('');
  const avatar = element('span', letters.toUpperCase(), className);
  avatar.setAttribute('aria-hidden', 'true');
  avatar.dataset.tone = String((name.codePointAt(0) ?? 0) % 5);
  return avatar;
}

// A deterministic landscape shared by the sign-in page and organization header.
export function landscape(portrait = false) {
  const canvas = element('canvas', '', 'landscape');
  canvas.setAttribute('aria-hidden', 'true');
  const width = portrait ? 640 : 1200;
  const height = portrait ? 840 : 240;
  canvas.width = width * 2;
  canvas.height = height * 2;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  ctx.scale(2, 2);
  let seed = 347;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const sky = ctx.createLinearGradient(0, 0, 0, height * .7);
  sky.addColorStop(0, '#b5dacf');
  sky.addColorStop(.65, '#f4eacc');
  sky.addColorStop(1, '#fff2cb');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);
  const sunX = width * (portrait ? .62 : .78);
  const sunY = height * (portrait ? .32 : .36);
  ctx.fillStyle = '#ff9a60';
  ctx.beginPath();
  ctx.arc(sunX, sunY, portrait ? 70 : 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = '#375e54';
  for (const [x, y, size] of [[-112, -24, 7], [-82, -42, 5], [-66, -24, 4]]) {
    ctx.beginPath();
    ctx.moveTo(sunX + x - size, sunY + y);
    ctx.quadraticCurveTo(sunX + x, sunY + y + 1, sunX + x, sunY + y + 5);
    ctx.quadraticCurveTo(sunX + x + 1, sunY + y, sunX + x + size, sunY + y - 2);
    ctx.stroke();
  }

  const pine = (x: number, y: number, size: number) => {
    ctx.beginPath();
    ctx.moveTo(x, y - size);
    for (const side of [1, -1]) {
      for (let k = 1; k <= 8; k++) {
        const level = side === 1 ? k : 9 - k;
        const dy = level * size / 9;
        const dx = side * dy * (.13 + random() * .12);
        ctx.lineTo(x + dx, y - size + dy);
        ctx.lineTo(x + dx * .36, y - size + dy + side * size * .012);
      }
      if (side === 1) ctx.lineTo(x, y + 1);
    }
    ctx.fill();
  };

  const tones = ['#a6c5af', '#80b3a2', '#5f9b8e', '#397e72', '#246757', '#144c43', '#0c3935'];
  tones.forEach((tone, layer) => {
    const points: number[] = [];
    let noise = 0;
    const offset = portrait ? 0 : width * .17;
    for (let x = 0; x <= width; x++) {
      const t = (x - offset) / (width - offset);
      const slope = layer % 2 ? t : 1 - t;
      noise = noise * .95 + (random() - .5) * (portrait ? 2.6 : 1.3);
      const peaks = .069 * Math.cos(8 * t + layer * 3) + .029 * Math.sin(19 * t + layer)
        + .011 * Math.sin(52 * t + layer * 5) + .006 * Math.sin(107 * t);
      const y = (.35 + .089 * layer + peaks - .22 * (slope - .5)) * height;
      points.push(y + noise);
    }
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.moveTo(0, height);
    points.forEach((y, x) => ctx.lineTo(x, y));
    ctx.lineTo(width, height);
    ctx.fill();
    if (layer < 2) return;
    const scale = (portrait ? 2.4 : 1) * (layer - 1) ** 2;
    for (let x = 0; x < width; x += 1 + Math.floor(random() * scale * .12)) {
      pine(x, points[x] + 2, 3 + scale * (.22 + random() ** 3 * 1.45));
    }
  });
  if (!portrait) {
    const shade = ctx.createLinearGradient(0, 0, width * .72, 0);
    shade.addColorStop(0, '#0e3935');
    shade.addColorStop(.43, '#103f39fa');
    shade.addColorStop(1, '#113b3100');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, width, height);
  }
  // Fine, static paper grain. No animation or resize work.
  const surface = ctx.getImageData(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < surface.data.length; i += 4) {
    const grain = (random() - .5) * 17;
    for (let c = i; c < i + 3; c++) surface.data[c] += grain;
  }
  ctx.putImageData(surface, 0, 0);
  return canvas;
}
