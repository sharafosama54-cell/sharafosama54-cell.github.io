import { useMemo } from 'react';
import { useLang } from '../i18n/LangContext';
import { site, about, values, contact } from './site';
import { skills } from './skills';
import { projects } from './projects';
import { journey as allJourney } from './journey';
import { achievements as allAchievements } from './achievements';
import { arAbout, arAchievements, arJourney, arProjects, arSite, arSkills, arValues } from './ar';

const visible = <T extends { draft?: boolean }>(items: T[]) =>
  site.showDrafts ? items : items.filter((i) => !i.draft);

/** All site content, in the current language. English is the fallback. */
export function useContent() {
  const { lang } = useLang();

  return useMemo(() => {
    const ar = lang === 'ar';

    const journey = visible(allJourney.map((j, i) => (ar ? { ...j, ...arJourney[i] } : j)));

    const achievements = visible(allAchievements.map((a, i) => (ar ? { ...a, ...arAchievements[i] } : a)))
      .map((a, i) => ({ a, i }))
      .sort((x, y) => {
        const dx = x.a.sortDate ?? '';
        const dy = y.a.sortDate ?? '';
        if (dx === dy) return x.i - y.i;
        if (!dx) return 1;
        if (!dy) return -1;
        return dy.localeCompare(dx);
      })
      .map(({ a }) => a);

    return {
      site: ar ? { ...site, ...arSite } : site,
      contact,
      about: ar ? { ...about, ...arAbout } : about,
      values: ar ? arValues : values,
      skills: ar ? skills.map((s) => ({ ...s, ...arSkills[s.id] })) : skills,
      projects: ar ? projects.map((p) => ({ ...p, ...arProjects[p.slug] })) : projects,
      journey,
      achievements,
    };
  }, [lang]);
}
