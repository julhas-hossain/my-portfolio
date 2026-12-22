import { Wifi, Cpu, CircuitBoard, Bot, Code2, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { Reveal } from './Reveal';

const CATEGORY_ICONS = {
  'iot-development': Wifi,
  'embedded-systems': Cpu,
  'hardware-platforms': CircuitBoard,
  robotics: Bot,
  'programming-languages': Code2,
  'tools-frameworks': Wrench,
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-t border-line-subtle bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs text-ink-muted">04 · Technical Skills</p>
          <h2
            id="skills-heading"
            className="mt-3 max-w-xl text-3xl font-medium tracking-[-0.025em] text-ink-primary sm:text-4xl"
          >
            Hardware, firmware, and connected stack
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
            Verified platforms, protocols, languages, and engineering tools used across production IoT deployments, embedded development, and robotics systems.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id] || Cpu;
            return (
              <Reveal
                key={group.id}
                delay={Math.min(idx * 45, 225)}
                className="flex flex-col rounded-2xl border border-line-subtle bg-surface p-6 shadow-card"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-line-subtle bg-subtle text-accent">
                    <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3 className="text-[15px] font-medium text-ink-primary">{group.title}</h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{group.description}</p>

                <ul className="mt-5 flex flex-wrap gap-2 border-t border-line-subtle pt-4" aria-label={group.title}>
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-line-subtle bg-subtle px-2.5 py-1 font-mono text-xs text-ink-primary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
