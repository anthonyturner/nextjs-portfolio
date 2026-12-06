import { codexWorkflowData } from '@/lib/data'
import type { JSX } from 'react'
import SectionHeading from './section-heading'

export default function CodexWorkflow(): JSX.Element {
  const workflow = codexWorkflowData
  const assignmentsHeadingId = `${workflow.sectionId}-assignments`

  return (
    <section
      id={workflow.sectionId}
      aria-label={workflow.heading}
      tabIndex={-1}
      className="@container mb-20 w-full max-w-[53rem] scroll-mt-28 sm:mb-40"
    >
      <SectionHeading>{workflow.heading}</SectionHeading>
      <p className="-mt-4 mb-8 leading-relaxed text-gray-600 dark:text-gray-300">{workflow.intro}</p>

      <ol className="grid list-inside list-decimal gap-4 @min-[36rem]:grid-cols-3">
        {workflow.stages.map((stage) => (
          <li
            key={stage.title}
            className="list-item rounded-lg border border-black/[0.1] dark:border-gray-700 bg-white dark:bg-gray-900 p-4 marker:font-semibold marker:text-amber-800 dark:marker:text-amber-400 sm:p-5"
          >
            <span className="font-semibold text-gray-800 dark:text-gray-100">{stage.title}</span>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{stage.description}</p>
          </li>
        ))}
      </ol>

      <h3 className="mt-8 text-xl font-semibold text-gray-800 dark:text-gray-100">{workflow.selectionHeading}</h3>
      <p className="mt-2 leading-relaxed text-gray-600 dark:text-gray-300">{workflow.selection}</p>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-300">{workflow.escalation}</p>

      <h3 id={assignmentsHeadingId} className="mt-8 text-xl font-semibold text-gray-800 dark:text-gray-100">
        {workflow.assignmentsHeading}
      </h3>
      <p className="mt-2 leading-relaxed text-gray-600 dark:text-gray-300">{workflow.assignmentsIntro}</p>
      <div className="mt-4 overflow-hidden rounded-lg border border-black/[0.1] dark:border-gray-700 bg-white dark:bg-gray-900">
        <table aria-labelledby={assignmentsHeadingId} className="w-full text-left text-sm text-gray-600 dark:text-gray-300">
          <colgroup>
            <col className="w-[48%]" />
            <col />
            <col className="w-px" />
          </colgroup>
          <thead className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100">
            <tr>
              <th scope="col" className="px-1.5 py-3 font-semibold sm:px-4">Role</th>
              <th scope="col" className="px-1.5 py-3 font-semibold sm:px-4">Model</th>
              <th scope="col" className="px-1.5 py-3 font-semibold sm:px-4">Effort</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.1] dark:divide-gray-700 border-t border-black/[0.1] dark:border-gray-700 align-top">
            {workflow.assignments.map(({ role, model, effort }) => (
              <tr key={role}>
                <th scope="row" className="px-1.5 py-3 font-medium wrap-anywhere text-gray-800 dark:text-gray-100 sm:px-4">{role}</th>
                <td className="px-1.5 py-3 wrap-anywhere sm:px-4">{model}</td>
                <td className="px-1.5 py-3 whitespace-nowrap sm:px-4">{effort}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{workflow.routing}</p>
      <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{workflow.status}</p>
    </section>
  )
}
