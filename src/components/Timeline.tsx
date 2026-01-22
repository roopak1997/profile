'use client';

import { useState } from 'react';
import styles from './Timeline.module.css';

interface SubExperience {
  title: string;
  subtitle: string;
  date: string;
  description: string[];
  titleLink?: string;
}

interface TimelineItem {
  type: 'work' | 'education';
  title: string;
  subtitle: string;
  date: string;
  location?: string;
  color: string;
  description: string[];
  subExperiences?: SubExperience[];
  customClass?: string; // Custom CSS class for themed cards
  icon?: string; // Icon/emoji for the company
  iconImage?: string; // Path to icon image (e.g., /ramaih.png)
  titleClass?: string; // Custom class for title styling
  titleLink?: string; // URL to link the title to (e.g., company website)
}

interface TimelineProps {
  items: TimelineItem[];
}

export default function Timeline({ items }: TimelineProps) {
  const [expandedSubExperiences, setExpandedSubExperiences] = useState<Set<string>>(new Set());

  const toggleSubExperience = (itemIndex: number, subIndex: number) => {
    const key = `${itemIndex}-${subIndex}`;
    setExpandedSubExperiences(prev => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      return newSet;
    });
  };

  return (
    <div className={styles.timeline}>
      {/* Timeline Line */}
      <div className={styles.timelineLine}></div>
      
      <div className="space-y-20">
        {items.map((item, index) => {
          const isLeft = index % 2 === 0;
          const hasSubExperiences = item.subExperiences && item.subExperiences.length > 0;
          
          return (
            <div key={index} className={styles.timelineItem}>
             
              {/* Content Section - separate from timeline and date */}
              <div className={`flex flex-col md:flex-row ${!isLeft ? 'md:flex-row-reverse' : ''} items-start md:items-center gap-4 md:gap-16`}>
                {/* Section Label - Company/Institution Name */}
                <div className={`w-full md:w-5/12 ${isLeft ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'} text-left pl-20 md:pl-0 flex ${isLeft ? 'md:justify-end' : 'md:justify-start'} justify-start items-start`}>
                  {item.titleLink ? (
                    <a href={item.titleLink} target="_blank" rel="noopener noreferrer" className="inline-block hover:opacity-80 transition-opacity">
                      <h3 className={`text-xl md:text-3xl font-bold uppercase brutalist-border bg-white dark:bg-white text-black px-3 md:px-6 py-2 md:py-3 inline-block ${item.titleClass || ''}`}>
                        {item.iconImage ? (
                          <img src={item.iconImage} alt={`${item.title} logo`} className="company-icon" />
                        ) : item.icon ? (
                          <span className="company-icon">{item.icon}</span>
                        ) : null}
                        {item.title}
                      </h3>
                    </a>
                  ) : (
                    <h3 className={`text-xl md:text-3xl font-bold uppercase brutalist-border bg-white dark:bg-white text-black px-3 md:px-6 py-2 md:py-3 inline-block ${item.titleClass || ''}`}>
                      {item.iconImage ? (
                        <img src={item.iconImage} alt={`${item.title} logo`} className="company-icon" />
                      ) : item.icon ? (
                        <span className="company-icon">{item.icon}</span>
                      ) : null}
                      {item.title}
                    </h3>
                  )}
                </div>

                {/* Content Card */}
                <div className="w-full md:w-7/12 pl-0 md:pl-0">
                  <div className={`brutalist-border brutalist-shadow ${item.customClass || item.color} p-4 md:p-6 relative text-black`}>
                    <div className="relative z-10">
                      <p className="text-base md:text-lg font-bold mb-3 md:mb-4">{item.subtitle}</p>
                      {item.location && (
                        <p className="text-xs md:text-sm font-bold mb-3 md:mb-4">{item.location}</p>
                      )}
                      {item.description.length > 0 && (
                        <ul className="space-y-2 mb-4">
                          {item.description.map((desc, i) => (
                            <li key={i} className="flex items-start">
                              <span className="mr-2 font-bold">•</span>
                              <span className="text-xs md:text-sm">{desc}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      
                      {/* Sub-experiences - Each expandable individually */}
                      {hasSubExperiences && (
                        <div className="mt-6 space-y-3">
                          {item.subExperiences!.map((subExp, subIndex) => {
                            const subKey = `${index}-${subIndex}`;
                            const isSubExpanded = expandedSubExperiences.has(subKey);
                            
                            return (
                              <div
                                key={subIndex}
                                className={`${styles.subCard} brutalist-border bg-white bg-opacity-70 ml-2 md:ml-4`}
                              >
                                {/* Clickable header */}
                                <button
                                  onClick={() => toggleSubExperience(index, subIndex)}
                                  className="w-full p-3 md:p-4 text-left hover:bg-gray-100 transition-colors"
                                >
                                  <div className="flex justify-between items-start">
                                    <div className="flex items-start gap-2 flex-1">
                                      <span className="text-sm font-bold mt-1">
                                        {isSubExpanded ? '▼' : '▶'}
                                      </span>
                                      <div className="flex-1">
                                        {subExp.titleLink ? (
                                          <a
                                            href={subExp.titleLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:underline"
                                            onClick={(e) => e.stopPropagation()}
                                          >
                                            <h5 className="text-sm md:text-lg font-bold uppercase">{subExp.title}</h5>
                                          </a>
                                        ) : (
                                          <h5 className="text-sm md:text-lg font-bold uppercase">{subExp.title}</h5>
                                        )}
                                        <p className="text-xs md:text-sm font-bold mt-1">{subExp.subtitle}</p>
                                      </div>
                                    </div>
                                    <span className="text-xs font-bold bg-black text-white px-2 py-1 ml-2">
                                      {subExp.date}
                                    </span>
                                  </div>
                                </button>
                                
                                {/* Expandable content */}
                                {subExp.description.length > 0 && (
                                  <div className={`${styles.subExperienceContent} ${isSubExpanded ? styles.expanded : styles.collapsed}`}>
                                    <div className="px-4 pb-4">
                                      <ul className="space-y-1 ml-6">
                                        {subExp.description.map((desc, i) => (
                                          <li key={i} className="flex items-start">
                                            <span className="mr-2 text-xs">▸</span>
                                            <span className="text-xs">{desc}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>


                 {/* Timeline Checkpoint with Date */}
              <div className={styles.timelineCheckpoint}>
                <div className={`${styles.timelineDot} bg-black dark:bg-white border-white dark:border-black`}></div>
                <div className={`${styles.timelineDate} ${isLeft ? styles.timelineDateLeft : styles.timelineDateRight}`}>
                  <div className="bg-white text-black py-2 brutalist-border font-bold text-xs w-35 text-center">
                    {item.date}
                  </div>
                </div>
              </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}