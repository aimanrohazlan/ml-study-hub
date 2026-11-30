/* Chapter 3 lesson: Temporal (date & time) features */
ML.page("c3-temporal", {
 "story": {
  "t": "A date is many features in disguise",
  "html": "<p>\"2026-04-19 09:30\" looks like one value, but it hides year, month, day of week, weekend or not, hour, morning or evening, and festive season or not. Dengue cases rise in the rainy months; pharmacy sales spike before Hari Raya; theme-park visits peak on weekends. Pulling these out is <strong>temporal feature engineering</strong>, and it is often where most of a forecast's accuracy comes from.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Temporal attributes (dates, times, timestamps, plus time zones and DST metadata) are central to time-series problems like stock, commodity and weather forecasting. A single timestamp string contains many independent features.</p>"
  },
  {
   "t": "Date-based features",
   "html": "<pre><code>ts = pd.to_datetime(df[\"Time\"])\ndf[\"Year\"] = ts.dt.year;        df[\"Month\"] = ts.dt.month\ndf[\"Day\"] = ts.dt.day;          df[\"Quarter\"] = ts.dt.quarter\ndf[\"DayOfWeek\"] = ts.dt.dayofweek;  df[\"DayName\"] = ts.dt.day_name()\ndf[\"DayOfYear\"] = ts.dt.dayofyear;  df[\"WeekOfYear\"] = ts.dt.isocalendar().week</code></pre>"
  },
  {
   "t": "Time-based features & binning",
   "html": "<p>Extract hour, minute, second, microsecond, and the UTC offset/time zone. Then <strong>bin hours</strong> into time-of-day behaviour categories:</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Hour range</th><th>Bin</th></tr>\n<tr><td>0–5</td><td>Late Night</td></tr><tr><td>5–11</td><td>Morning</td></tr><tr><td>11–16</td><td>Afternoon</td></tr><tr><td>16–21</td><td>Evening</td></tr><tr><td>21–23</td><td>Night</td></tr></table></div>"
  },
  {
   "t": "Time zones and UTC",
   "html": "<p>The UTC offset shows how far ahead or behind a time is from Coordinated Universal Time. <strong>Convert to UTC first</strong> to normalise global data before deriving other features.</p>"
  },
  {
   "t": "Epoch and Gregorian ordinal: dates as continuous numbers",
   "html": "<div class=\"two\">\n<div class=\"card\"><h5>Epoch</h5><p>Seconds elapsed since <strong>1 January 1970</strong> (midnight UTC).</p></div>\n<div class=\"card\"><h5>Gregorian ordinal</h5><p>Days elapsed, where <strong>1 January of year 1</strong> = 1.</p></div>\n</div>\n<p>These make date arithmetic easy, e.g. time elapsed since now or since a major event.</p>"
  }
 ],
 "widgets": [
  {
   "vis": "datefeat",
   "cap": "Every line in the readout is a candidate feature."
  }
 ],
 "scenarios": [
  {
   "q": "Sales spike every festive season.",
   "ask": "Which feature?",
   "a": "A binary <strong>is_festive_period</strong> flag (date-based), plus month or quarter."
  },
  {
   "q": "Delivery demand peaks at lunch and dinner.",
   "ask": "Which feature?",
   "a": "<strong>Hour</strong> or a binned part-of-day (time-based); possibly cyclical sin/cos encoding of the hour."
  },
  {
   "q": "Data comes from branches in different time zones.",
   "ask": "What must you do first?",
   "a": "Convert all timestamps to <strong>UTC</strong> (or a single local zone) before extracting features."
  }
 ],
 "exam": [
  "Date-based features: year, month, day, day of week, quarter, week of year, weekend, holiday/festive flags.",
  "Time-based features: hour, minute, second, part of day (binned); also elapsed time and lags.",
  "Continuous representations: epoch time and the Gregorian ordinal, so models can compute differences."
 ],
 "checks": [
  {
   "q": "Two events at epoch seconds 1,776,000,000 and 1,776,086,400. How far apart?",
   "a": "86,400 seconds = <strong>1 day</strong>. Epoch representation makes time differences simple subtraction."
  },
  {
   "q": "a purchase at 19:30. Which time-of-day bin?",
   "a": "<p>16–21 gives <strong>Evening</strong>.</p>"
  }
 ]
});
