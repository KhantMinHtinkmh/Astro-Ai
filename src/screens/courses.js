import { el } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { BRAND, safeHttp } from '../config/brand.js';
import { screenShell } from './shell.js';
import { TabStrip } from '../ui/TabStrip.js';
import { CourseCard } from '../ui/CourseCard.js';
import { Modal } from '../ui/Modal.js';

export async function mount(root) {
  const { screen, main } = screenShell(t('tile.courses'));
  const data = await fetch(`${import.meta.env.BASE_URL}data/courses.json`).then((res) => res.json());
  let tab = 'traditional';
  const list = el('div', { class: 'stack' });
  main.append(el('h1', { text: t('courses.headline') }));
  function openCourse(course) {
    const body = el('div', { class: 'stack' });
    body.append(el('p', { text: course.body }));
    body.append(el('p', { text: `${t('courses.fee')}: ${course.fee} ကျပ်` }));
    body.append(el('p', { text: t('courses.prereq') }));
    body.append(el('a', { href: safeHttp(BRAND.telegramChannelUrl), target: '_blank', rel: 'noopener', text: t('courses.join') }));
    const modal = Modal({ title: course.title, onClose: () => modal.remove(), children: body });
    document.body.append(modal);
  }
  function paint() {
    list.replaceChildren();
    if (tab === 'traditional') list.append(el('p', { class: 'note', text: t('courses.ebookNote') }));
    for (const course of data[tab]) {
      list.append(CourseCard({
        n: course.n,
        title: course.title,
        level: course.level,
        group: course.group,
        onClick: () => openCourse(course),
      }));
    }
  }
  main.append(TabStrip({
    tabs: [{ id: 'traditional', label: t('courses.tab.my') }, { id: 'kp', label: t('courses.tab.kp') }],
    active: tab,
    onChange(id) { tab = id; paint(); },
  }), list);
  paint();
  root.append(screen);
  return {
    unmount() {
      screen.remove();
      document.querySelectorAll('.scrim').forEach((node) => node.remove());
    },
  };
}
