import { useLanguage } from '../context/LenguageContext'
import { stack } from '../utils/translation'

export function About() {
  const { t } = useLanguage()

  return (
    <section id="sobre" aria-label={`${t.sobre.titulo} · ${t.stack.titulo}`} className="border-t border-line py-14">
      <div className="mx-auto grid max-w-280 gap-14 px-6 md:px-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="mb-6 text-2xl font-semibold tracking-tight text-text">{t.sobre.titulo}</h2>
          <div className="max-w-[60ch] space-y-4.5 text-pretty">
            <p>
              {t.sobre.p1a}
              <span className="font-medium text-text">{t.sobre.p1destaque}</span>
              {t.sobre.p1b}
            </p>
            <p>{t.sobre.p2}</p>
          </div>
        </div>

        <div>
          <h2 className="mb-6 text-2xl font-semibold tracking-tight text-text">{t.stack.titulo}</h2>
          <dl>
            {t.stack.camadas.map((camada, i) => (
              <div
                key={camada}
                className="grid gap-x-5 gap-y-0.5 border-t border-line py-3.5 text-[0.9375rem] last:border-b min-[560px]:grid-cols-[9.5rem_1fr]"
              >
                <dt className="font-medium text-text">{camada}</dt>
                <dd className="dot-list flex flex-wrap">
                  {stack[i].map(tech => (
                    <span key={tech}>{tech}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
