
import React, { useMemo, useState } from 'react';
import { FaRegCalendarAlt } from 'react-icons/fa';
import { IoKeySharp } from 'react-icons/io5';

const MonthCalendar = ({
  maindatacalender,
  activeMonth,
  onMonthChange,
  academicYear
}) => {

  const [selectedDate, setSelectedDate] = useState(null);
  const [modalData, setModalData] = useState(null);

  // Academic months (April to March)
  const months = useMemo(() => [
    { name: 'April', shortName: 'Apr' },
    { name: 'May', shortName: 'May' },
    { name: 'June', shortName: 'Jun' },
    { name: 'July', shortName: 'Jul' },
    { name: 'August', shortName: 'Aug' },
    { name: 'September', shortName: 'Sep' },
    { name: 'October', shortName: 'Oct' },
    { name: 'November', shortName: 'Nov' },
    { name: 'December', shortName: 'Dec' },
    { name: 'January', shortName: 'Jan' },
    { name: 'February', shortName: 'Feb' },
    { name: 'March', shortName: 'Mar' }
  ], []);

  // Parse date
  const parseDate = (date) => {
    if (!date) return null;

    if (date instanceof Date) {
      return isNaN(date.getTime()) ? null : new Date(date);
    }

    const parsed = new Date(String(date).replace(' ', 'T'));

    return isNaN(parsed.getTime()) ? null : parsed;
  };

  // Get all dates between start and end
  const getDateRange = (start, end) => {
    const dates = [];

    let current = new Date(start);
    const endDate = new Date(end);

    current.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);

    while (current <= endDate) {
      dates.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }

    return dates;
  };

  // Current month data
  const currentMonth = useMemo(() => {

    const monthIndex = (activeMonth + 3) % 12;
    const yearOffset = Math.floor((activeMonth + 3) / 12);
    const year = Number(academicYear) + yearOffset;

    const eventsSource = Array.isArray(maindatacalender)
      ? maindatacalender
      : [];

    const seen = new Set();

    const monthEvents = eventsSource
      .filter(item => {
        const d = parseDate(item.startDate);

        return d &&
          d.getMonth() === monthIndex &&
          d.getFullYear() === year;
      })
      .filter(item => {
        const key = `${(item.eventTitle || '').trim().toLowerCase()}|${item.startDate}`;

        if (seen.has(key)) return false;

        seen.add(key);
        return true;
      })
      .map(item => {
        const d = parseDate(item.startDate);

        return {
          ...item,
          title: item.eventTitle || '',
          dateDisplay: `${d.getDate()} ${d.toLocaleString('en-IN', {
            month: 'short'
          })}`,
          dayNumber: d.getDate(),
          sdgTheme: item.eventType || ''
        };
      })
      .sort((a, b) => {
        if (a.dayNumber !== b.dayNumber) {
          return a.dayNumber - b.dayNumber;
        }

        return a.title.localeCompare(b.title);
      });

    return {
      name: months[activeMonth]?.name || '',
      sdg: `${months[activeMonth]?.name || ''} ${year}`,
      monthEvents,
      monthIndex,
      year
    };

  }, [maindatacalender, activeMonth, academicYear, months]);

  // Event type - original classes preserved
  const getEventType = (event) => {
    const type = event.eventType?.toLowerCase() || '';

    if (type.includes('holiday')) return 'holiday';
    if (type.includes('vacation')) return 'vacation';
    if (type.includes('exam')) return 'exam';
    if (type.includes('activity') || type.includes('ptm')) return 'event';

    return 'event';
  };

  // Calendar grid
  const renderCalendar = () => {

    const { monthIndex, year } = currentMonth;

    const firstDay = new Date(year, monthIndex, 1);
    const lastDay = new Date(year, monthIndex + 1, 0);

    const daysInMonth = lastDay.getDate();
    const startDayOfWeek = firstDay.getDay();

    // Events grouped date-wise
    const eventsByDay = {};

    const eventsSource = Array.isArray(maindatacalender)
      ? maindatacalender
      : [];

    eventsSource.forEach(item => {

      if (!item.startDate) return;

      const start = parseDate(item.startDate);
      const end = parseDate(item.endDate);

      if (!start) return;

      let range;

      if (end && end >= start) {
        range = getDateRange(start, end);
      } else {
        range = [start];
      }

      const titleKey = (item.eventTitle || '').trim().toLowerCase();

      range.forEach(date => {

        if (
          date.getMonth() === monthIndex &&
          date.getFullYear() === year
        ) {

          const day = date.getDate();

          if (!eventsByDay[day]) {
            eventsByDay[day] = [];
          }

          const alreadyExists = eventsByDay[day].some(
            ev =>
              (ev.eventTitle || '').trim().toLowerCase() === titleKey
          );

          if (!alreadyExists) {
            eventsByDay[day].push(item);
          }
        }

      });

    });

    // Build days array
    const days = [];

    for (let i = 0; i < startDayOfWeek; i++) {
      days.push(null);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      days.push(d);
    }

    const weeks = [];

    for (let i = 0; i < days.length; i += 7) {
      weeks.push(days.slice(i, i + 7));
    }

    const isSunday = (day) => {
      return new Date(year, monthIndex, day).getDay() === 0;
    };

    return (
      <table className="calendar-table">

        <thead>
          <tr>
            <th>Sun</th>
            <th>Mon</th>
            <th>Tue</th>
            <th>Wed</th>
            <th>Thu</th>
            <th>Fri</th>
            <th>Sat</th>
          </tr>
        </thead>

        <tbody>

          {weeks.map((week, weekIdx) => (

            <tr key={weekIdx}>

              {week.map((day, dayIdx) => {

                if (day === null) {
                  return (
                    <td
                      key={dayIdx}
                      className="cal-day empty"
                    />
                  );
                }

                const isSun = isSunday(day);
                const events = eventsByDay[day] || [];

                const primaryType = events.length > 0
                  ? getEventType(events[0])
                  : '';

                const isSelected = selectedDate === day;

                return (
                  <td
                    key={dayIdx}
                    className={`cal-day
                      ${isSun ? 'sunday' : ''}
                      ${primaryType}
                      ${isSelected ? 'selected-day' : ''}
                      ${events.length > 0 ? 'has-events' : ''}
                    `}
                    onClick={() => {
                      setSelectedDate(isSelected ? null : day);
                    }}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    aria-label={`View events for ${day} ${currentMonth.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedDate(isSelected ? null : day);
                      }
                    }}
                  >

                    <span className="day-number">
                      {day}
                    </span>

                    {/* Event indicators */}
                    {events.length > 0 && (
                      <div className="day-events">

                        {events.slice(0, 3).map((ev, i) => (
                          <span
                            key={i}
                            className={`event-indicator ${getEventType(ev)}`}
                            title={ev.eventTitle}
                          >
                            {ev.eventTitle}
                          </span>
                        ))}

                        {/* Read More button */}
                        {events.length > 3 && (
                          <button
                            type="button"
                            className="read-more-btn"
                            onClick={(e) => {
                              e.stopPropagation();

                              setModalData({
                                day,
                                month: currentMonth.name,
                                year,
                                events
                              });
                            }}
                          >
                            Read More ({events.length - 3})
                          </button>
                        )}

                      </div>
                    )}

                  </td>
                );

              })}

            </tr>

          ))}

        </tbody>

      </table>
    );
  };

  return (

    <div className="container">

      {/* Calendar Navigation */}
      <div className="cal-nav">

        <div className="sec-head">

          <div className="sec-icon">
            <FaRegCalendarAlt />
          </div>

          <div>
            <h2>{currentMonth.name || 'Calendar'}</h2>
            <p>{currentMonth.sdg || 'Monthly Schedule'}</p>
          </div>

        </div>

        <div className="month-sel">

          {months.map((month, index) => (

            <button
              key={month.name}
              type="button"
              className={`ms-btn ${
                activeMonth === index ? 'active' : ''
              }`}
              onClick={() => {
                onMonthChange(index);
                setSelectedDate(null);
                setModalData(null);
              }}
            >
              {month.shortName}
            </button>

          ))}

        </div>

      </div>

      {/* Calendar Grid */}
      <div className="cal-grid">

        <div className="month-label">

          <span className="mname">
            {currentMonth.name}
          </span>

          <span className="sdg-tag">
            {currentMonth.sdg}
          </span>

        </div>

        <div className="cal-body">
          {renderCalendar()}
        </div>

      </div>

      {/* Monthly Event Listing */}
      <div className="month-events-list">

        <h4>
          📋 Events in {currentMonth.name}
        </h4>

        {currentMonth.monthEvents.length > 0 ? (

          <ul className="month-events-grid">

            {currentMonth.monthEvents.map((event, idx) => (

              <li
                key={idx}
                className="month-event-item"
              >

                {event.dateDisplay && (
                  <span className="me-date-display">
                    {event.dateDisplay}
                  </span>
                )}

                <span className="me-title">
                  {event.title}
                </span>

                {event.sdgTheme && (
                  <span className="me-sdg">
                    {event.sdgTheme}
                  </span>
                )}

              </li>

            ))}

          </ul>

        ) : (

          <p className="no-events">
            No events this month
          </p>

        )}

      </div>

      {/* Calendar Legend */}
      <div className="fnote">

        <div className="icon">
          <IoKeySharp />
        </div>

        <div className="legend-wrap">

          <span className="legend-item">
            <span className="legend-box holiday-box"></span>
            Holiday
          </span>

          <span className="legend-item">
            <span className="legend-box vacation-box"></span>
            Vacation
          </span>

          <span className="legend-item">
            <span className="legend-box exam-box"></span>
            Exam
          </span>

          <span className="legend-item">
            <span className="legend-box sunday-box"></span>
            Sunday
          </span>

          <span className="legend-item">
            <span className="legend-box event-box"></span>
            Event
          </span>

        </div>

      </div>

      {/* Read More Popup */}
      {modalData && (
        <div
          className="calendar-modal-overlay"
          onClick={() => setModalData(null)}
        >
          <div
            className="calendar-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="calendar-modal-title"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="calendar-modal-header">

              <div>
                <h4 id="calendar-modal-title">
                  Event Details 
                </h4>
 <p>
                  {modalData.day} {modalData.month} {modalData.year}
                </p>
               
              </div>

              <button
                type="button"
                className="calendar-modal-close"
                onClick={() => setModalData(null)}
                aria-label="Close popup"
              >
                &times;
              </button>

            </div>

            <div className="calendar-modal-body">

              {modalData.events.map((ev, i) => (

                <div
                  className="expanded-event-item"
                  key={i}
                >
               <div className="expanded-event-content">

                    <span className="expanded-event-title">
                     -  {ev.eventTitle || 'Untitled Event'} ({ev.eventType && (
                      <small>
                        {ev.eventType}
                      </small>
                    )})
                    </span>

                   

                  </div>

                </div>

              ))}

            </div>

          </div>
        </div>
      )}

    </div>

  );

};

export default MonthCalendar;
