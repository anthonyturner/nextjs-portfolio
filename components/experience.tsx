'use client'

import { experiencesData } from '@/lib/data'
import { useSectionInView } from '@/lib/hooks'
import React from 'react'
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component'
import SectionHeading from './section-heading'

import 'react-vertical-timeline-component/style.min.css'

export default function Experience() {
  const { ref } = useSectionInView('Experience', 0.2)

  return (
    <section
      ref={ref}
      id="experience"
      className="mb-10 max-w-[53rem] text-center leading-8 scroll-mt-28 sm:mb-20
        dark:[--line-color:var(--color-gray-700)] dark:[--timeline-card:var(--color-gray-900)]
        dark:[--timeline-border:var(--color-gray-700)] dark:[--timeline-icon:var(--color-gray-800)]
        dark:[&_.vertical-timeline-element-icon]:shadow-[0_0_0_4px_var(--color-gray-700)]"
    >
      <SectionHeading>My experience</SectionHeading>
      <VerticalTimeline>
        {experiencesData.map((exp, index) => (
          <React.Fragment key={index}>
            <VerticalTimelineElement
              contentStyle={{
                background: 'var(--timeline-card, #f3f4f6)',
                boxShadow: 'none',
                border: '1px solid var(--timeline-border, rgba(0,0,0, 0.05))',
                textAlign: 'left',
                padding: '1.3rem 2rem',
              }}
              contentArrowStyle={{
                borderRight: '0.4rem solid var(--timeline-border, #9ca3af)',
              }}
              date={exp.date}
              dateClassName="text-gray-600 dark:text-gray-300 font-medium ml-2 mr-2"
              icon={exp.icon}
              iconStyle={{
                background: 'var(--timeline-icon, white)',
                fontSize: '1.rem',
              }}
            >
              <h3 className="font-semibold capitalize dark:text-gray-100">{exp.title}</h3>
              <p className="font-normal !mt-0 dark:text-gray-300">{exp.location}</p>
              <p className="!mt-1 !font-normal text-gray-700 dark:text-gray-300">{exp.description}</p>
            </VerticalTimelineElement>
          </React.Fragment>
        ))}
      </VerticalTimeline>
    </section>
  )
}
