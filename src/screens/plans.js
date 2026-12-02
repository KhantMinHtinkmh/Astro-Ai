import { el } from '../core/dom.js';
import { t, currentLang } from '../core/i18n.js';
import { get } from '../core/store.js';
import { trialLabel } from '../config/brand.js';
import { features } from '../config/features.js';
import { screenShell } from './shell.js';
import { PlanCard } from '../ui/PlanCard.js';
import { TabStrip } from '../ui/TabStrip.js';
import { Modal } from '../ui/Modal.js';
import { Field } from '../ui/Field.js';
import { Button } from '../ui/Button.js';
import { balanceLine } from '../core/format.js';

export async function mount(root) {
  const { screen, main } = screenShell(t('plans.title'));
  const data = await fetch(`${import.meta.env.BASE_URL}data/plans.json`).then((res) => res.json());
  let tab = data.tabs[0].id;
  const open = new URLSearchParams((location.hash.split('?')[1] || '')).get('topup') === '1';
  main.append(el('h1', { text: t('plans.title') }));
  main.append(el('p', { text: balanceLine(get('wallet')?.balanceMmk ?? 0, currentLang()) }));
  main.append(el('button', { class: 'list-btn', type: 'button', text: t('plans.topup') }));
  main.append(el('p', { class: 'card', text: t('plans.trial', { n: trialLabel(features.trialHours, currentLang()) }) }));
  const list = el('div', { class: 'stack' });
  function paint() {
    list.replaceChildren();
    const group = data.tabs.find((item) => item.id === tab);
    for (const plan of group.plans) list.append(PlanCard({ plan: { ...plan, name: { my: plan.name } } }));
  }
  const tabs = TabStrip({
    tabs: data.tabs.map((item) => ({ id: item.id, label: t(item.labelKey) })),
    active: tab,
    onChange(id) { tab = id; paint(); },
  });
  main.append(tabs, list);
  paint();
  const topupBtn = main.querySelector('button');
  const showTopup = () => {
    const amount = Field({ label: t('topup.amount'), placeholder: t('topup.ph'), type: 'number' });
    const note = el('p', { class: 'note' });
    const body = el('div', { class: 'stack' });
    body.append(amount, Button({
      label: t('topup.buy'),
      onClick: () => {
        const value = Number(amount.input.value);
        note.textContent = value >= 1000 ? t('topup.instruction') : t('topup.min');
      },
    }), note);
    const modal = Modal({ title: t('topup.title'), onClose: () => modal.remove(), children: body });
    document.body.append(modal);
  };
  topupBtn.addEventListener('click', showTopup);
  if (open) showTopup();
  root.append(screen);
  return { unmount() { screen.remove(); } };
}
